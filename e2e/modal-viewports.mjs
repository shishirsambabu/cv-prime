/**
 * Dialogs must stay usable on short screens. The upgrade dialog was centred in
 * a fixed overlay that could not scroll, so on a 360x640 phone its close button
 * was above the screen and in landscape the buy button was below it. The ATS
 * before/after dialog sat under the analytics consent banner, so its Export,
 * Revert and Close buttons could not be clicked at any size, and phones cut its
 * CV pages off at both edges. The phone menu could not scroll in landscape.
 *
 * Run it with `npm run test:e2e` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const BASE = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3002';
const MOCK = process.env.E2E_MOCK_URL ?? 'http://127.0.0.1:54321';
const USER_ID = '11111111-1111-4111-8111-111111111111';
const CV_ID = '22222222-2222-4222-8222-222222222222';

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

/** The form follows the store a render later, so give the value a moment. */
async function waitForValue(locator, matches) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (matches(await locator.inputValue())) return true;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return false;
}

await fetch(`${MOCK}/__reset?seed=1`);
const browser = await chromium.launch();

for (const [width, height] of [[360, 640], [740, 360], [1280, 800]]) {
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

  await tailor.getByRole('button', { name: 'Close' }).click();

  if (width < 1024) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Dashboard navigation' });
    const items = await menu.getByRole('link').all();
    const reached = await Promise.all(items.map(reachable));
    check(`${size} phone menu: all ${items.length} links reachable`, items.length > 0 && reached.every(Boolean));
    check(`${size} phone menu: sign out reachable`, await reachable(menu.getByRole('button', { name: /(sign|log) ?out/i })));
  }

  // The dialog opens on its own once the AI fix arrives; both AI calls are
  // answered here. The consent banner is still unanswered, as for a new user.
  await page.route('**/api/ats-score', (route) =>
    route.fulfill({
      json: { score: 60, missingKeywords: ['kafka'], presentKeywords: ['go'], suggestions: ['Add Kafka'], history: [] },
    }),
  );
  await page.route('**/api/ats-fix', (route) => {
    const { cvData } = route.request().postDataJSON();
    cvData.personal.summary = 'Backend engineer who builds payment systems with Go and Kafka.';
    return route.fulfill({ json: { cvData, changes: ['Tightened the summary'] } });
  });
  await page.goto(`${BASE}/editor/${CV_ID}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#personal-name');
  const originalSummary = await page.locator('#personal-summary').inputValue();
  await page
    .getByLabel('Job description to score this CV against')
    .fill('We are hiring a senior backend engineer to build payment systems in Go and Kafka on AWS.');
  await page.getByRole('button', { name: 'Check ATS score' }).click();
  await page.getByRole('button', { name: /fix/i }).first().click();
  const comparison = page.getByRole('dialog', { name: /Before & After/ });
  await comparison.waitFor();
  check(`${size} ATS comparison: takes focus when it opens`, await comparison.evaluate((el) => el.contains(document.activeElement)));
  for (const name of ['Close comparison', 'Revert changes', 'Close']) {
    check(`${size} ATS comparison: "${name}" reachable`, await reachable(comparison.getByRole('button', { name, exact: true })));
  }
  check(
    `${size} ATS comparison: page buttons are named`,
    (await comparison.getByRole('button', { name: /^(Previous|Next) page of the/ }).count()) === 4,
  );
  check(
    `${size} ATS comparison: nothing cut off sideways`,
    await comparison.evaluate((el) => el.parentElement.scrollWidth <= el.parentElement.clientWidth),
  );
  const summary = page.locator('#personal-summary');
  const fixed = await waitForValue(summary, (value) => value.includes('Kafka'));
  await comparison.getByRole('button', { name: 'Revert changes' }).click();
  await comparison.waitFor({ state: 'hidden' });
  check(
    `${size} ATS comparison: Revert restores the summary`,
    fixed && (await waitForValue(summary, (value) => value === originalSummary)),
  );

  await context.close();
  await fetch(`${MOCK}/__reset?seed=1`);
}

await browser.close();
process.stdout.write(`\n${passed}/${total} modal-viewport checks passed\n`);
process.exit(passed === total ? 0 : 1);
