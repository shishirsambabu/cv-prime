/**
 * Browser-level coverage for /settings: the OpenRouter key form, the email
 * preference toggles and the setup guide.
 *
 * The key and preference endpoints are answered in the browser (route
 * fulfil) so every server outcome the UI must handle can be produced on
 * demand without a real OpenRouter key or a service-role database.
 *
 * Run it with `npm run test:e2e` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const BASE = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3002';
const MOCK = process.env.E2E_MOCK_URL ?? 'http://127.0.0.1:54321';
const USER_ID = '11111111-1111-4111-8111-111111111111';

const results = [];
function check(name, pass, detail = '') {
  results.push({ name, pass, detail });
  process.stdout.write(`${pass ? 'ok  ' : 'FAIL'} ${name}${pass || !detail ? '' : `\n     ${detail}`}\n`);
}

function sessionCookie(host) {
  const session = {
    access_token: 'mock-access-token',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: 'mock-refresh-token',
    user: {
      id: USER_ID,
      aud: 'authenticated',
      role: 'authenticated',
      email: 'qa@cv-prime.test',
      app_metadata: { provider: 'email', providers: ['email'] },
      user_metadata: {},
      created_at: '2024-01-01T00:00:00Z',
    },
  };
  return {
    name: `sb-${new URL(MOCK).hostname.split('.')[0]}-auth-token`,
    value: 'base64-' + Buffer.from(JSON.stringify(session), 'utf8').toString('base64url'),
    domain: host,
    path: '/',
    httpOnly: false,
    secure: false,
    sameSite: 'Lax',
  };
}

await fetch(`${MOCK}/__reset?seed=1`);

const browser = await chromium.launch();
const context = await browser.newContext();
await context.addCookies([sessionCookie(new URL(BASE).hostname)]);
const page = await context.newPage();
page.setDefaultTimeout(60_000);
page.setDefaultNavigationTimeout(180_000);
await context.route('**/*', (route) =>
  route.request().url().startsWith(BASE) || route.request().url().startsWith(MOCK)
    ? route.continue()
    : route.fulfill({ status: 204, body: '' }),
);

const pageErrors = [];
const consoleErrors = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));
page.on('console', (message) => {
  if (message.type() !== 'error' && message.type() !== 'warning') return;
  if (/cashfree|posthog|ERR_TUNNEL|ERR_INTERNET|ERR_FAILED/i.test(message.text())) return;
  // next dev only: its cache-busted layout.css (?v=<timestamp>) is sometimes
  // reported as preloaded-but-unused after a client navigation. Production
  // builds serve hashed CSS without that query and do not log it.
  if (/_next\/static\/css\/.*\?v=\d+ was preloaded using link preload but not used/.test(message.text())) return;
  consoleErrors.push(`${message.type()}: ${message.text().slice(0, 300)}`);
});

async function waitHydrated(locator) {
  await locator.waitFor({ timeout: 120_000 });
  await locator.evaluate(
    (element) =>
      new Promise((resolve) => {
        const ready = () => Object.keys(element).some((key) => key.startsWith('__reactFiber'));
        const tick = () => (ready() ? resolve(true) : setTimeout(tick, 50));
        tick();
      }),
  );
}

// --- scripted answers for the settings endpoints ---
let keySaveCalls = 0;
let keySaveMode = 'invalid';
await page.route('**/api/keys/save', async (route) => {
  keySaveCalls += 1;
  if (keySaveMode === 'network') return route.abort('internetdisconnected');
  if (keySaveMode === 'slow-invalid') await new Promise((resolve) => setTimeout(resolve, 800));
  if (keySaveMode === 'success') {
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, hint: '...WXYZ' }) });
  }
  return route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ error: 'KEY_INVALID' }) });
});

let prefsLoadMode = 'ok';
let prefsSaveMode = 'ok';
const prefsSaves = [];
await page.route('**/api/account/email-preferences', async (route) => {
  if (route.request().method() === 'GET') {
    if (prefsLoadMode === 'fail') return route.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"LOAD_FAILED"}' });
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ prefs: { career_tips: true, product_updates: false, offers: false, newsletter: true }, newsletterStatus: 'subscribed' }),
    });
  }
  prefsSaves.push(route.request().postDataJSON());
  if (prefsSaveMode === 'fail') return route.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"SAVE_FAILED"}' });
  return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
});

await page.goto(`${BASE}/settings`, { waitUntil: 'domcontentloaded' });
const keyInput = page.locator('#openrouter-key');
await waitHydrated(keyInput);
check('settings shows "No key connected" when none is saved', (await page.getByText('No key connected').count()) === 1);

// --- key field: typing, paste, validation ---
await keyInput.click();
await keyInput.pressSequentially('sk-or-v1-short', { delay: 10 });
check('key field accepts typing', (await keyInput.inputValue()) === 'sk-or-v1-short', await keyInput.inputValue());
check('key field is masked', (await keyInput.getAttribute('type')) === 'password');
await page.getByRole('button', { name: 'Save key' }).click();
await page.getByText('Enter a complete OpenRouter API key.').waitFor();
check('a short key is refused before any request', keySaveCalls === 0, String(keySaveCalls));

const fakeKey = 'sk-or-v1-0123456789abcdef0123456789abcdefWXYZ';
await keyInput.fill('');
await keyInput.evaluate((el, value) => {
  const data = new DataTransfer();
  data.setData('text/plain', value);
  el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
}, fakeKey);
// A synthetic paste event does not insert text; insertText does what the browser does on Ctrl+V.
if ((await keyInput.inputValue()) === '') await page.keyboard.insertText(`  ${fakeKey}  `);
check('key field accepts a pasted key', (await keyInput.inputValue()).trim() === fakeKey, await keyInput.inputValue());

// --- rejected key: error shown, button usable again, one request per click ---
keySaveMode = 'slow-invalid';
const saveButton = page.getByRole('button', { name: /Save key|Checking/ });
await saveButton.click();
await page.getByRole('button', { name: 'Checking...' }).waitFor({ timeout: 5_000 }).catch(() => {});
check('Save shows a checking state and is disabled while validating', await page.getByRole('button', { name: 'Checking...' }).isDisabled().catch(() => false));
await saveButton.click({ force: true, timeout: 1_000 }).catch(() => {});
await page.getByText('OpenRouter rejected this key.', { exact: false }).waitFor();
check('a rejected key is explained', true);
check('a double click while checking sends one request', keySaveCalls === 1, String(keySaveCalls));
check('Save is usable again after a rejection', await page.getByRole('button', { name: 'Save key' }).isEnabled());
check('the key stays in the field after a rejection', (await keyInput.inputValue()).trim() === fakeKey);

// --- network failure ---
keySaveMode = 'network';
await page.getByRole('button', { name: 'Save key' }).click();
await page.getByText('Could not reach the server.', { exact: false }).waitFor();
check('a network failure is explained', true);
check('Save is usable again after a network failure', await page.getByRole('button', { name: 'Save key' }).isEnabled());

// --- email preferences: load, toggle, save, failure ---
const newsletter = page.getByRole('switch', { name: 'Weekly newsletter' });
await newsletter.waitFor();
await page.waitForFunction(() => !document.querySelector('[role="switch"][disabled]'));
check('saved preferences are shown', (await newsletter.getAttribute('aria-checked')) === 'true' &&
  (await page.getByRole('switch', { name: 'Career tips' }).getAttribute('aria-checked')) === 'true' &&
  (await page.getByRole('switch', { name: 'Offers & promotions' }).getAttribute('aria-checked')) === 'false');
await page.getByRole('switch', { name: 'Offers & promotions' }).click();
await newsletter.focus();
await page.keyboard.press('Space');
check('toggles respond to click and keyboard', (await newsletter.getAttribute('aria-checked')) === 'false' &&
  (await page.getByRole('switch', { name: 'Offers & promotions' }).getAttribute('aria-checked')) === 'true');
await page.getByRole('button', { name: 'Save preferences' }).click();
await page.getByText('Saved', { exact: true }).waitFor();
check('preferences save the toggled values', JSON.stringify(prefsSaves.at(-1)) === JSON.stringify({ career_tips: true, product_updates: false, offers: true, newsletter: false }), JSON.stringify(prefsSaves.at(-1)));

prefsSaveMode = 'fail';
await page.getByRole('switch', { name: 'Product updates' }).click();
check('changing a toggle clears the old "Saved" note', (await page.getByText('Saved', { exact: true }).count()) === 0);
await page.getByRole('button', { name: 'Save preferences' }).click();
await page.getByText('Could not save. Please try again.').waitFor();
check('a failed preference save is reported', true);

// --- setup guide toggle ---
const guide = page.getByRole('button', { name: /How to get a safe OpenRouter key/ });
// Match the step by its stable fragment so copy tweaks do not break the spec.
const guideStep = page.getByText(/Keys and click Create Key/);
check('the key guide starts open', (await guide.getAttribute('aria-expanded')) === 'true' && (await guideStep.count()) === 1);
await guide.click();
check('the key guide can be hidden', (await guideStep.count()) === 0 && (await guide.getAttribute('aria-expanded')) === 'false');
await guide.press('Enter');
check('the key guide can be reopened from the keyboard', (await guideStep.count()) === 1 && (await guide.getAttribute('aria-expanded')) === 'true');

// --- a failed preference load must not allow saving placeholders ---
prefsLoadMode = 'fail';
await page.reload({ waitUntil: 'domcontentloaded' });
await page.getByText('Could not load your preferences.').waitFor();
check('after a failed load, Save preferences is disabled', await page.getByRole('button', { name: 'Save preferences' }).isDisabled());
prefsLoadMode = 'ok';
await page.getByRole('button', { name: 'Retry' }).click();
await page.waitForFunction(() => !document.querySelector('[role="switch"][disabled]'));
check('Retry loads the preferences', (await page.getByRole('switch', { name: 'Weekly newsletter' }).getAttribute('aria-checked')) === 'true');

// --- mobile ---
await page.setViewportSize({ width: 375, height: 812 });
await page.waitForTimeout(300);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check('settings has no horizontal overflow at 375px', overflow <= 1, `${overflow}px`);
await keyInput.click();
await keyInput.fill('');
await keyInput.pressSequentially('sk-or-mobile', { delay: 10 });
check('key field accepts typing at 375px', (await keyInput.inputValue()) === 'sk-or-mobile');
await page.setViewportSize({ width: 1280, height: 800 });

// --- a saved key moves on to the AI tools ---
keySaveMode = 'success';
await keyInput.fill(fakeKey);
await page.getByRole('button', { name: 'Save key' }).click();
await page.waitForURL(/\/ai-cv$/, { timeout: 180_000 });
check('a saved key moves on to the AI CV page', page.url().endsWith('/ai-cv'), page.url());

check('no uncaught errors during the run', pageErrors.length === 0, JSON.stringify(pageErrors).slice(0, 800));
check('no console errors or React warnings during the run', consoleErrors.filter((e) => !/internetdisconnected|ERR_INTERNET_DISCONNECTED|status of 500|status of 401/i.test(e)).length === 0, JSON.stringify(consoleErrors).slice(0, 1200));

await browser.close();
const failed = results.filter((result) => !result.pass);
process.stdout.write(`\n${results.length - failed.length}/${results.length} settings checks passed\n`);
process.exit(failed.length ? 1 : 0);
