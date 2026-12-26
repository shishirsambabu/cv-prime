/**
 * Dialogs must stay usable on short screens. The upgrade dialog was centred in
 * a fixed overlay that could not scroll, so on a 360x640 phone its close button
 * was above the screen and in landscape the buy button was below it.
 *
 * Run it with `npm run test:e2e` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const BASE = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3002';
const MOCK = process.env.E2E_MOCK_URL ?? 'http://127.0.0.1:54321';
const USER_ID = '11111111-1111-4111-8111-111111111111';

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

let passed = 0;
let total = 0;
function check(name, pass) {
  total += 1;
  if (pass) passed += 1;
  process.stdout.write(`${pass ? 'ok  ' : 'FAIL'} ${name}\n`);
}

/** Can the pointer actually reach the control, scrolling the dialog if needed? */
async function reachable(locator) {
  try {
    await locator.click({ trial: true, timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

await fetch(`${MOCK}/__reset?seed=1`);
const browser = await chromium.launch();

for (const [width, height] of [[360, 640], [740, 360]]) {
  const context = await browser.newContext({ viewport: { width, height } });
  await context.addCookies([sessionCookie(new URL(BASE).hostname)]);
  const page = await context.newPage();
  page.setDefaultTimeout(60_000);
  page.setDefaultNavigationTimeout(180_000);
  const size = `${width}x${height}`;

  await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Upgrade to Pro' }).first().click();
  const upgrade = page.getByRole('dialog', { name: /Pay once/ });
  check(`${size} upgrade dialog: buy button reachable`, await reachable(upgrade.getByRole('button', { name: /Get lifetime access/ })));
  const close = upgrade.getByRole('button', { name: 'Close upgrade modal' });
  check(`${size} upgrade dialog: close button reachable`, await reachable(close));

  // "Tailor for role" opens its own dialog only for Pro accounts.
  await fetch(`${MOCK}/__set_plan?plan=pro`);
  await page.goto(`${BASE}/dashboard`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Tailor for role' }).first().click();
  const tailor = page.getByRole('dialog', { name: /Tailor for a role/ });
  check(`${size} tailor dialog: submit reachable`, await reachable(tailor.getByRole('button', { name: 'Create role version' })));
  check(`${size} tailor dialog: close button reachable`, await reachable(tailor.getByRole('button', { name: 'Close' })));

  await context.close();
  await fetch(`${MOCK}/__reset?seed=1`);
}

await browser.close();
process.stdout.write(`\n${passed}/${total} modal-viewport checks passed\n`);
process.exit(passed === total ? 0 : 1);
