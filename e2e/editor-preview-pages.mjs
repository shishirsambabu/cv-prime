/**
 * Browser-level coverage for the editor live preview on CVs longer than one
 * A4 page. The preview frame used to be clipped to exactly one page, so
 * anything that flowed onto page two or later (a long summary, a fourth job)
 * was invisible while editing even though the exported PDF contained it.
 *
 * Run it with `npm run test:e2e` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

// Resolved with require(), not `import`: a globally installed Playwright is
// found through NODE_PATH, which ESM `import` ignores. run.mjs already checks
// resolvability this way, so the specs must load it the same way.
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
const context = await browser.newContext();
await context.addCookies([sessionCookie(new URL(BASE).hostname)]);
const page = await context.newPage();
page.setDefaultTimeout(60_000);
page.setDefaultNavigationTimeout(180_000);

// Keep the run hermetic: third-party scripts have no offline fallback and
// would otherwise hold navigations open. Answered empty rather than aborted,
// so a blocked third party does not look like a console error of our own.
const stubThirdParty = (route) =>
  route.request().url().startsWith(BASE) || route.request().url().startsWith(MOCK)
    ? route.continue()
    : route.fulfill({ status: 204, body: '' });
await context.route('**/*', stubThirdParty);

const pageErrors = [];
const consoleErrors = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));
page.on('console', (message) => {
  if (message.type() !== 'error' && message.type() !== 'warning') return;
  // Third-party scripts are stubbed out above; ignore what they say about it.
  if (/cashfree|ERR_TUNNEL|ERR_INTERNET|ERR_FAILED/i.test(message.text())) return;
  consoleErrors.push(`${message.type()}: ${message.text().slice(0, 300)}`);
});


await fetch(`${MOCK}/__reset?seed=1`);
await page.goto(`${BASE}/editor/${CV_ID}`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#personal-summary', { timeout: 120_000 });

const frame = page.getByTestId('preview-frame');
const pageCount = async () => (await page.getByTestId('preview-page-count').textContent())?.trim() ?? '';
const breaks = () => page.getByTestId('preview-page-break').count();

// A frame that clips the template is shorter (in scaled px) than the template.
async function clippedPx() {
  return frame.evaluate((el) => {
    const content = el.firstElementChild;
    const scale = el.getBoundingClientRect().width / 794;
    return Math.round(content.offsetHeight * scale - el.getBoundingClientRect().height);
  });
}

check('the seeded CV previews without clipping', (await clippedPx()) <= 1, `${await clippedPx()}px hidden`);

const marker = 'ENDOFLONGSUMMARY';
const paragraph = 'Led cross-functional delivery of payments features for 40 million users across India. ';
const longSummary = paragraph.repeat(60) + marker;
await page.locator('#personal-summary').fill(longSummary);
await page.waitForFunction(
  () => document.querySelectorAll('[data-testid="preview-page-break"]').length > 0,
  null,
  { timeout: 10_000 },
).catch(() => {});

check('a long CV is shown as more than one page', /[2-9] pages|\d{2} pages/.test(await pageCount()), await pageCount());
check('page-break markers are drawn between pages', (await breaks()) >= 1, String(await breaks()));
check('nothing past page one is clipped out of the preview', (await clippedPx()) <= 1, `${await clippedPx()}px hidden`);

const markerVisible = await frame.evaluate((el, text) => {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const index = node.textContent.indexOf(text);
    if (index === -1) continue;
    const range = document.createRange();
    range.setStart(node, index);
    range.setEnd(node, index + text.length);
    const box = range.getBoundingClientRect();
    const frameBox = el.getBoundingClientRect();
    return box.height > 0 && box.bottom <= frameBox.bottom + 1;
  }
  return false;
}, marker);
check('the last words of the long summary are visible in the preview', markerVisible);

check('the summary field kept every character typed', (await page.locator('#personal-summary').inputValue()) === longSummary);

// Shrinking the CV back to one page removes the extra pages again.
await page.locator('#personal-summary').fill('Short summary that fits easily on one page.');
await page.waitForFunction(
  () => document.querySelectorAll('[data-testid="preview-page-break"]').length === 0,
  null,
  { timeout: 10_000 },
).catch(() => {});
check('shortening the CV returns the preview to one page', (await pageCount()).includes('1 page'), await pageCount());

// Switching template must re-measure: every template has a different height.
await page.locator('#personal-summary').fill(longSummary);
await page.waitForTimeout(300);
for (const name of ['Modern', 'Minimal', 'Classic']) {
  const button = page.getByRole('button', { name: new RegExp(`^${name}\\b`) }).and(page.locator('[aria-pressed]')).first();
  if ((await button.count()) === 0) {
    check(`template "${name}" button exists`, false);
    continue;
  }
  await button.click();
  await page.waitForTimeout(400);
  check(`after switching to ${name} the long CV is still fully visible`, (await clippedPx()) <= 1, `${await clippedPx()}px hidden`);
}
check('template switches did not touch the summary', (await page.locator('#personal-summary').inputValue()) === longSummary);

check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));

await browser.close();
const failed = results.filter((result) => !result.pass).length;
process.stdout.write(`\n${results.length - failed}/${results.length} preview-pages checks passed\n`);
process.exit(failed === 0 ? 0 : 1);
