/**
 * Browser-level regression coverage for pages shown out of date after a change.
 *
 * Next 14's client router reuses a page visited in the last 30 seconds, so a
 * job moved to "Interview" was back on its old stage after a visit to another
 * page, a deleted job reappeared, and a user who had just saved an API key was
 * returned to a wizard that still said no key was connected.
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

/**
 * @supabase/ssr stores the session in a `sb-<first URL label>-auth-token`
 * cookie as `base64-` + base64url(JSON). Setting it by hand is what lets the
 * real, auth-gated editor page render against the stand-in backend.
 */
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

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await context.addCookies([sessionCookie(new URL(BASE).hostname)]);
const page = await context.newPage();
page.setDefaultTimeout(60_000);
const pageErrors = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));
page.on('dialog', (dialog) => dialog.accept());

const jobRows = async () => (await (await fetch(`${MOCK}/__jobs`)).json()).rows;
const settled = () => page.waitForLoadState('networkidle');
async function follow(name, path) {
  await page.getByRole('link', { name }).first().click();
  await page.waitForURL(`**${path}`);
  await settled();
}
async function until(read, expected) {
  let value = await read();
  for (let i = 0; i < 50 && value !== expected; i += 1) {
    await page.waitForTimeout(100);
    value = await read();
  }
  return value;
}

try {
  // --- job tracker ---
  await fetch(`${MOCK}/__reset`);
  await fetch(`${MOCK}/__jobs?seed=1`);
  await page.goto(`${BASE}/job-tracker`);
  await settled();
  const stage = page.getByLabel('Stage for Product manager at Acme');
  const storedStage = async () => (await jobRows()).find((row) => row.company === 'Acme')?.status;

  await stage.selectOption('interview');
  await until(storedStage, 'interview');
  await settled();
  await follow('Workspace', '/dashboard');
  await follow('Job tracker', '/job-tracker');
  check('a moved job is on its new stage after visiting another page', (await until(() => stage.inputValue(), 'interview')) === 'interview', await stage.inputValue());

  await stage.selectOption('offer');
  // Leave as soon as the move is stored: the refresh that follows it is still
  // in flight, and the router drops it.
  await until(storedStage, 'offer');
  await follow('Workspace', '/dashboard');
  await page.goBack();
  await page.waitForURL('**/job-tracker');
  check('and after browser Back', (await until(() => stage.inputValue(), 'offer')) === 'offer', await stage.inputValue());

  await page.getByRole('button', { name: 'Delete Product manager at Acme', exact: true }).click();
  await until(storedStage, undefined);
  await settled();
  await follow('Workspace', '/dashboard');
  await follow('Job tracker', '/job-tracker');
  check('a deleted job does not reappear', (await until(() => stage.count(), 0)) === 0);

  // --- saved API key ---
  await fetch(`${MOCK}/__set_key?hint=`);
  await page.goto(`${BASE}/ai-cv`);
  await settled();
  const connected = page.getByText('OpenRouter key connected');
  check('the wizard starts without a key', (await connected.count()) === 0);
  await follow('Settings', '/settings');
  // The real route checks the key with OpenRouter, which specs never contact.
  await page.route('**/api/keys/save', async (route) => {
    await fetch(`${MOCK}/__set_key?hint=...abcd`);
    await route.fulfill({ json: { success: true, hint: '...abcd' } });
  });
  await page.getByLabel('New OpenRouter key').fill('sk-or-v1-aaaaaaaaaaaaaaaaaaaaaa');
  await page.getByRole('button', { name: 'Save key' }).click();
  await page.waitForURL('**/ai-cv');
  check('the wizard sees the key as soon as it is saved', (await until(() => connected.count(), 1)) === 1);
  await settled();
  await follow('Settings', '/settings');
  check('settings shows the saved key when reopened', (await until(() => page.getByText('Connected ...abcd').count(), 1)) === 1);

  check('no uncaught errors during the run', pageErrors.length === 0, pageErrors.join(' | '));
} finally {
  await browser.close();
}

const failed = results.filter((result) => !result.pass);
process.stdout.write(`\n${results.length - failed.length}/${results.length} fresh-navigation checks passed\n`);
process.exit(failed.length === 0 ? 0 : 1);
