/**
 * Free tools and the editor's sign-in-again path, in a real browser:
 *
 * 1. Every /tools page fits a 360px phone and logs no page errors.
 * 2. The bullet analyser keeps the number a bullet opens with.
 * 3. A refused clipboard write is reported, never shown as "Copied".
 * 4. After a 401 stopped autosave, returning to the tab signed in saves the
 *    edit and clears the notice without another keystroke.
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
page.on('pageerror', (error) => pageErrors.push(`${page.url()}: ${String(error)}`));
page.on('console', (message) => {
  if (message.type() === 'error' && !/Failed to load resource/.test(message.text())) {
    pageErrors.push(`${page.url()}: ${message.text()}`);
  }
});

async function waitForHydration(locator) {
  await locator.waitFor();
  await page.waitForFunction(
    (el) => Object.keys(el).some((key) => key.startsWith('__reactFiber')),
    await locator.elementHandle(),
    { timeout: 120_000 },
  );
}

const TOOLS = [
  'ai-ats-score', 'ai-bullet-rewriter', 'ai-cover-letter', 'ai-cv-roast', 'ai-interview-questions',
  'ai-jd-decoder', 'ai-jd-generator', 'ai-linkedin', 'ai-outreach-email', 'ai-role-fit',
  'ai-salary-negotiation', 'ai-skills-gap', 'ats-keyword-matcher', 'cgpa-to-percentage',
  'cover-letter-checker', 'linkedin-character-counter', 'notice-period-calculator',
  'resume-bullet-analyzer', 'resume-strength-analyzer',
];
await page.setViewportSize({ width: 360, height: 740 });
const overflowing = [];
const notTypeable = [];
for (const tool of TOOLS) {
  await page.goto(`${BASE}/tools/${tool}`, { waitUntil: 'domcontentloaded' });
  const field = page.locator('main textarea, main input[type="number"], main input[type="text"], main input:not([type])').first();
  await waitForHydration(field);
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  if (width > 360) overflowing.push(`${tool} ${width}`);
  await field.click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.type('75');
  if ((await field.inputValue()) !== '75') notTypeable.push(tool);
}
check('no tool page scrolls sideways at 360px', overflowing.length === 0, overflowing.join(', '));
check('the first field of every tool accepts typing on a phone', notTypeable.length === 0, notTypeable.join(', '));

await page.setViewportSize({ width: 1280, height: 900 });
await page.goto(`${BASE}/tools/resume-bullet-analyzer`, { waitUntil: 'domcontentloaded' });
const bullets = page.locator('#rba');
await waitForHydration(bullets);
await bullets.fill('40% reduction in support tickets after rebuilding the help centre\n1. Built an onboarding flow for new merchants');
await page.getByRole('button', { name: /Analyse bullets/ }).click();
const analysed = await page.locator('#rba-result').innerText();
check('a bullet keeps the number it opens with', analysed.includes('40% reduction in support tickets'), analysed.slice(0, 300));
check('list numbering is removed', analysed.includes('\nBuilt an onboarding flow'), analysed.slice(0, 500));

await page.route('**/api/tools/cover-letter', (route) =>
  route.fulfill({ contentType: 'application/json', body: JSON.stringify({ coverLetter: 'Dear team, hello.' }) }),
);
await page.goto(`${BASE}/tools/ai-cover-letter`, { waitUntil: 'domcontentloaded' });
await waitForHydration(page.locator('main textarea').first());
for (const area of await page.locator('main textarea').all()) {
  await area.fill('Senior engineer with ten years building payment systems at scale for Indian banks and fintechs.');
}
await page.getByRole('button', { name: /Write my cover letter/ }).click();
const copyButton = page.getByRole('button', { name: 'Copy', exact: true });
await copyButton.waitFor();
await page.evaluate(() => {
  navigator.clipboard.writeText = () => Promise.reject(new Error('denied'));
  document.execCommand = () => false;
});
await copyButton.click();
await page.getByText('Copy failed. Select the text instead.').waitFor({ timeout: 5000 }).catch(() => undefined);
check('a refused copy is reported', await page.getByText('Copy failed. Select the text instead.').isVisible());
check('a refused copy never says Copied', (await page.getByText('Copied', { exact: true }).count()) === 0);

let signedOut = true;
const saves = [];
await page.route('**/api/cvs/*', async (route) => {
  if (route.request().method() !== 'PATCH') return route.continue();
  saves.push(signedOut ? 401 : 200);
  return signedOut
    ? route.fulfill({ status: 401, contentType: 'application/json', body: '{"error":"Unauthorized"}' })
    : route.continue();
});
await page.goto(`${BASE}/editor/${CV_ID}`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#personal-name', { timeout: 120_000 });
await page.locator('#personal-name').fill('Signed Out Edit');
const notice = page.getByText(/Your session expired, so your latest edits/);
await notice.waitFor({ timeout: 45_000 }).catch(() => undefined);
check('the editor says the session expired', await notice.isVisible());
signedOut = false;
await page.evaluate(() => window.dispatchEvent(new Event('focus')));
await notice.waitFor({ state: 'detached', timeout: 10_000 }).catch(() => undefined);
check('coming back signed in saves the edit and clears the notice', (await notice.count()) === 0 && saves.at(-1) === 200, JSON.stringify(saves));
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('#personal-name', { timeout: 120_000 });
check('the edit survives a reload', (await page.locator('#personal-name').inputValue()) === 'Signed Out Edit');

check('no page or console errors', pageErrors.length === 0, JSON.stringify(pageErrors).slice(0, 1500));

await browser.close();
await fetch(`${MOCK}/__reset?seed=1`);

const failed = results.filter((r) => !r.pass).length;
process.stdout.write(`\n${results.length - failed}/${results.length} free-tools checks passed\n`);
process.exit(failed === 0 ? 0 : 1);
