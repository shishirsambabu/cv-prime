/**
 * Section reordering by touch in the CV editor.
 *
 * Regression: on a phone or tablet, dragging a section's grip handle scrolled
 * the page instead of moving the section. The handle kept the default
 * `touch-action: auto`, so the browser claimed the gesture for scrolling and
 * fired `pointercancel`, and dnd-kit's PointerSensor never activated. The only
 * way to reorder sections on a touch screen was a hardware keyboard.
 *
 * Real touch input is sent through CDP (Input.dispatchTouchEvent) because the
 * browser's own touch-action handling — the part that broke — only runs for
 * genuine touch events, not synthetic pointer events.
 *
 * Run it with `npm run test:e2e editor-touch-reorder.mjs` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

const { chromium, devices } = createRequire(import.meta.url)('playwright');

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

await fetch(`${MOCK}/__reset?seed=1`);

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices['iPhone 13'] });
await context.addCookies([sessionCookie(new URL(BASE).hostname)]);
await context.route('**/*', (route) =>
  route.request().url().startsWith(BASE) || route.request().url().startsWith(MOCK)
    ? route.continue()
    : route.fulfill({ status: 204, body: '' }),
);
const page = await context.newPage();
page.setDefaultTimeout(60_000);
page.setDefaultNavigationTimeout(180_000);

const pageErrors = [];
const consoleErrors = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));
page.on('console', (message) => {
  if (message.type() !== 'error') return;
  if (/cashfree|ERR_TUNNEL|ERR_INTERNET|ERR_FAILED/i.test(message.text())) return;
  consoleErrors.push(message.text().slice(0, 300));
});

await page.goto(`${BASE}/editor/${CV_ID}`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#personal-name', { timeout: 120_000 });
await page.waitForTimeout(1000);

const order = () =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll('button[aria-label^="Drag "]')).map((b) =>
      b.getAttribute('aria-label').slice('Drag '.length),
    ),
  );

const before = await order();
check('Awards is last before the drag', before.at(-1) === 'Awards' && before.at(-2) === 'Certifications', before.join(', '));

const handle = page.getByRole('button', { name: 'Drag Awards' });
await handle.scrollIntoViewIfNeeded();
const from = await handle.boundingBox();
const target = await page.getByRole('button', { name: 'Drag Certifications' }).boundingBox();

await page.evaluate(() => {
  window.__pointerCancels = 0;
  document.addEventListener('pointercancel', () => {
    window.__pointerCancels += 1;
  }, true);
});

const cdp = await context.newCDPSession(page);
const x = from.x + from.width / 2;
const y0 = from.y + from.height / 2;
const y1 = target.y - 40;
const steps = 25;
const scrollBefore = await page.evaluate(() => window.scrollY);
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y0 }] });
for (let i = 1; i <= steps; i += 1) {
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ x, y: y0 + ((y1 - y0) * i) / steps }],
  });
  await page.waitForTimeout(16);
}
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await page.waitForTimeout(500);

const after = await order();
check('the browser did not cancel the touch drag', (await page.evaluate(() => window.__pointerCancels)) === 0);
check(
  'dragging the handle did not scroll the page instead',
  Math.abs((await page.evaluate(() => window.scrollY)) - scrollBefore) < Math.abs(y1 - y0) / 2,
);
check(
  'a touch drag moves Awards above Certifications',
  after.indexOf('Awards') === after.indexOf('Certifications') - 1,
  after.join(', '),
);
check('no other section moved', JSON.stringify(after.filter((s) => s !== 'Awards')) === JSON.stringify(before.filter((s) => s !== 'Awards')));

// (The handle order above is rendered straight from the store's sectionOrder,
// so it already proves the move reached the CV data, not just the DOM.)

// Text fields must still accept typing normally after a touch drag.
await page.locator('#personal-name').tap();
await page.locator('#personal-name').fill('Touch Typist');
check('fields still accept typing after a touch drag', (await page.locator('#personal-name').inputValue()) === 'Touch Typist');

check('no uncaught errors during the run', pageErrors.length === 0, pageErrors.join('\n     '));
check('no console errors', consoleErrors.length === 0, consoleErrors.join('\n     '));

await browser.close();
const failed = results.filter((r) => !r.pass);
process.stdout.write(`\n${results.length - failed.length}/${results.length} touch-reorder checks passed\n`);
process.exit(failed.length > 0 ? 1 : 0);
