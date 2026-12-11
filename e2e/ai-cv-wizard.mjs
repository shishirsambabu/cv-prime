/**
 * The AI CV wizard at /ai-cv, driven like a user would: paste a job
 * description, paste a CV, generate, pick a template on the finished CV, and
 * survive the ways generation fails.
 *
 * The route itself runs for the input checks (an over-long paste must reach
 * the key check, not be refused with "Please try again"). The model call
 * cannot run here, so successful and failing generations are stubbed at the
 * browser's network layer; the template save after generation goes to the
 * real PATCH route and mock backend.
 *
 * Run it with `npm run test:e2e` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const BASE = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3002';
const MOCK = process.env.E2E_MOCK_URL ?? 'http://127.0.0.1:54321';
const CV_ID = '22222222-2222-4222-8222-222222222222';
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

const JD =
  'Senior backend engineer to build payment systems in Go and Postgres. You will own ledger services, payouts and reconciliation. ';
const LONG_JD = JD.repeat(170); // ~21,000 characters, over the 15,000 limit
const CV_TEXT =
  'Asha Rao — backend engineer, six years building ledger and payout services in Go. Led the reconciliation rewrite at Paytrail. ';
// An academic CV with a publication list easily passes 25,000 characters.
const LONG_CV = CV_TEXT.repeat(260);

const SUCCESS = {
  cvId: CV_ID,
  title: 'Senior Backend Engineer — Payments',
  score: 82,
  suggestions: ['Quantify the reconciliation rewrite.'],
  missingKeywords: ['Kafka'],
  presentKeywords: ['Go', 'Postgres'],
};

await fetch(`${MOCK}/__reset?seed=1`);
await fetch(`${MOCK}/__set_key?hint=sk-or-...7f3a`);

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
const generateStatuses = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('response', (response) => {
  if (response.url().includes('/api/ai-generate-cv')) generateStatuses.push(response.status());
});

async function waitForHydration(locator) {
  await locator.waitFor();
  await page.waitForFunction(
    (el) => Object.keys(el).some((key) => key.startsWith('__reactFiber')),
    await locator.elementHandle(),
    { timeout: 120_000 },
  );
}

const bodyText = () => page.evaluate(() => document.body.innerText);
const generateButton = () => page.getByRole('button', { name: 'Generate tailored CV' }).first();

async function waitForText(pattern) {
  await page
    .waitForFunction((source) => new RegExp(source).test(document.body.innerText), pattern.source, { timeout: 60_000 })
    .catch(() => undefined);
}

await page.goto(`${BASE}/ai-cv`, { waitUntil: 'domcontentloaded' });
const jdBox = page.getByLabel('Paste the job description');
const cvBox = page.getByLabel('CV text (optional fallback if you cannot upload a file)');
await waitForHydration(jdBox);

check('the saved key unlocks step 1', (await bodyText()).includes('OpenRouter key connected'));
check('generate starts disabled with empty inputs', await generateButton().isDisabled());

// --- typing into both boxes ----------------------------------------------
await jdBox.click();
await page.keyboard.type('Backend role');
await page.keyboard.press('Home');
await page.keyboard.type('Senior ');
check('typing and mid-string insertion work in the JD box', (await jdBox.inputValue()) === 'Senior Backend role');
await jdBox.fill('');

await cvBox.click();
await page.keyboard.type('Asha Rao, engineer. ');
await page.keyboard.press('Backspace');
check('typing and Backspace work in the CV text box', (await cvBox.inputValue()) === 'Asha Rao, engineer.');

// --- over-long pastes -----------------------------------------------------
await jdBox.fill(LONG_JD);
const kept = (await jdBox.inputValue()).length;
check('the JD box keeps at most 15,000 characters', kept === 15000, String(kept));
check('the user is told the JD was trimmed', (await bodyText()).includes('Only the first 15,000 characters are used'));

await cvBox.fill(LONG_CV);
check('a long pasted CV is kept whole in the box', (await cvBox.inputValue()).length === LONG_CV.length);
check('generate is enabled once JD and CV are in', await generateButton().isEnabled());

// The real route runs: the paste must pass validation and stop at the key
// (the mock account's key hint has no decryptable key behind it).
await generateButton().click();
await waitForText(/Connect your OpenRouter key before generating|Could not generate/);
let text = await bodyText();
check(
  'an over-long CV paste reaches the key check instead of a generic failure',
  text.includes('Connect your OpenRouter key before generating a CV.') && !text.includes('Could not generate'),
  `${JSON.stringify(generateStatuses)} ${text.slice(0, 300)}`,
);

// --- failing generations ------------------------------------------------
await jdBox.fill(JD.repeat(3));
await cvBox.fill(CV_TEXT.repeat(3));

await page.route('**/api/ai-generate-cv', (route) =>
  route.fulfill({ status: 504, contentType: 'text/html', body: '<html>An error occurred with your deployment</html>' }),
);
await generateButton().click();
await waitForText(/The AI server timed out or returned a gateway error \(HTTP 504\)/);
check('a gateway timeout shows a retryable error', (await bodyText()).includes('The AI server timed out or returned a gateway error (HTTP 504)'));
check('generate is usable again after a timeout', await generateButton().isEnabled());
await page.unroute('**/api/ai-generate-cv');

await page.route('**/api/ai-generate-cv', (route) => route.abort('internetdisconnected'));
await generateButton().click();
await waitForText(/Could not reach the AI service/);
check('a dropped connection says so', (await bodyText()).includes('Could not reach the AI service'));
check('generate is usable again after a dropped connection', await generateButton().isEnabled());
await page.unroute('**/api/ai-generate-cv');

// --- a successful generation, requested with a double click ---------------
let stubbedCalls = 0;
await page.route('**/api/ai-generate-cv', async (route) => {
  stubbedCalls += 1;
  await new Promise((resolve) => setTimeout(resolve, 800));
  await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(SUCCESS) });
});
await generateButton().dblclick();
await waitForText(/82\/100/);
text = await bodyText();
check('a double click sends one generation', stubbedCalls === 1, String(stubbedCalls));
check('the result shows score and title', text.includes('82/100') && text.includes(SUCCESS.title));
check('the earlier error is cleared', !text.includes('Could not reach the AI service'));
check('the inputs survive generation', (await jdBox.inputValue()) === JD.repeat(3));
const editorLink = page.locator(`a[href="/editor/${CV_ID}"]`);
check('the result links to the generated CV in the editor', (await editorLink.count()) > 0);

// --- picking a template on the finished CV saves it -------------------------
const patchesBefore = (await (await fetch(`${MOCK}/__patches`)).json()).length;
await page.getByRole('button', { name: 'Minimal template', exact: true }).click();
await page.waitForFunction(
  () => document.querySelector('button[aria-label="Minimal template"]')?.getAttribute('aria-pressed') === 'true',
);
await page.waitForTimeout(1500);
const patches = await (await fetch(`${MOCK}/__patches`)).json();
const templatePatch = patches.slice(patchesBefore).find((p) => p.body?.template_id === 'minimal');
check('choosing a template after generation saves it to the CV', Boolean(templatePatch), JSON.stringify(patches.slice(patchesBefore)));
check('no template save error shown', !(await bodyText()).includes('Could not save that template'));

// A Pro template on the free plan opens the upgrade prompt and keeps the choice.
await page.getByRole('button', { name: 'Executive template - Pro' }).click();
await page.waitForTimeout(500);
check(
  'a Pro template on the free plan keeps the current template',
  (await page.locator('button[aria-label="Minimal template"]').getAttribute('aria-pressed')) === 'true',
);
await page.keyboard.press('Escape');

// --- phone width -----------------------------------------------------------
await page.setViewportSize({ width: 375, height: 800 });
await page.waitForTimeout(300);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('no horizontal overflow at 375px', overflow <= 1, `${overflow}px`);

check('no uncaught errors during the run', pageErrors.length === 0, JSON.stringify(pageErrors).slice(0, 800));
const unexpectedConsole = consoleErrors.filter(
  (line) => !/status of (400|504)|ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(line),
);
check('no unexpected console errors', unexpectedConsole.length === 0, JSON.stringify(unexpectedConsole).slice(0, 800));

await browser.close();
await fetch(`${MOCK}/__reset?seed=1`);

const failed = results.filter((r) => !r.pass).length;
process.stdout.write(`\n${results.length - failed}/${results.length} ai-cv-wizard checks passed\n`);
process.exit(failed === 0 ? 0 : 1);
