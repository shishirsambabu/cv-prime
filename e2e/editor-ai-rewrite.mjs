/**
 * The editor's AI bullet rewrite (Pro), end to end in a real browser: the
 * AIAssistPanel had jsdom coverage only, so nothing proved that applying an
 * AI suggestion lands in the right bullet *and* leaves the bullets field
 * typeable — the "can't type in a box after AI inserted text" class of bug.
 *
 * /api/ai-suggest is answered in the browser (no OpenRouter call). Covers:
 *   - failures (malformed 200, 500, network drop, NO_KEY, KEY_INVALID,
 *     RATE_LIMITED) each show their own message and never touch the CV,
 *   - a double click on Generate sends one request,
 *   - Apply replaces exactly the chosen bullet, preview follows,
 *   - typing (end, mid-string, Enter) keeps working in that bullets field
 *     right after the AI insertion,
 *   - editing the bullet after generating refuses a stale Apply,
 *   - the applied + typed text is what autosave sends, and survives reload.
 *
 * Run it with `npm run test:e2e` (see e2e/README.md).
 */

import { createRequire } from 'node:module';

// Resolved with require(), not `import`: a globally installed Playwright is
// found through NODE_PATH, which ESM `import` ignores.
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

const ORIGINAL = 'Built a ledger service handling 4k TPS.';
const ALTERNATIVES = [
  'Architected a double-entry ledger processing 4,000 TPS with zero reconciliation drift.',
  'Scaled the payments ledger to 4k TPS while cutting p99 latency by 38%.',
  'Owned the ledger service end to end, sustaining 4k TPS through Diwali peak traffic.',
];

await fetch(`${MOCK}/__reset?seed=1`);
await fetch(`${MOCK}/__set_plan?plan=pro`);

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
await context.addCookies([sessionCookie(new URL(BASE).hostname)]);
const page = await context.newPage();
page.setDefaultTimeout(60_000);
page.setDefaultNavigationTimeout(180_000);

await context.route('**/*', (route) =>
  route.request().url().startsWith(BASE) || route.request().url().startsWith(MOCK)
    ? route.continue()
    : route.fulfill({ status: 204, body: '' }),
);

// What the next /api/ai-suggest call answers with.
let aiReply = { status: 200, body: { alternatives: ALTERNATIVES }, delay: 0 };
const aiRequests = [];
await page.route('**/api/ai-suggest', async (route) => {
  aiRequests.push(JSON.parse(route.request().postData() ?? '{}'));
  if (aiReply.delay) await new Promise((resolve) => setTimeout(resolve, aiReply.delay));
  if (aiReply.abort) return route.abort('failed');
  return route.fulfill({
    status: aiReply.status,
    contentType: 'application/json',
    body: typeof aiReply.body === 'string' ? aiReply.body : JSON.stringify(aiReply.body),
  });
});

const pageErrors = [];
const consoleErrors = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));
page.on('console', (message) => {
  if (message.type() !== 'error' && message.type() !== 'warning') return;
  // The stubbed 4xx/5xx answers and the aborted request log as resource
  // failures; those are the point of the test, not defects.
  if (/cashfree|ERR_TUNNEL|ERR_INTERNET|ERR_FAILED|Failed to load resource/i.test(message.text())) return;
  consoleErrors.push(`${message.type()}: ${message.text().slice(0, 300)}`);
});

await page.goto(`${BASE}/editor/${CV_ID}`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#personal-name', { timeout: 120_000 });

const bullets = page.locator('[id^="experience-"][id$="-bullets"]').first();
const generate = page.getByRole('button', { name: /Generate alternatives|Writing/ });
const panel = page.locator('section', { has: page.getByRole('heading', { name: 'Rewrite weak bullets' }) });

check('Pro account sees the AI rewrite panel, not the upgrade gate', await page.getByLabel('Bullet to rewrite').isVisible());
check('the bullet to rewrite is the CV bullet', (await panel.innerText()).includes(ORIGINAL));

async function failWith(label, reply, expectText) {
  aiReply = reply;
  await generate.click();
  await panel.getByText(expectText).first().waitFor({ timeout: 15_000 }).catch(() => {});
  const text = await panel.innerText();
  check(`${label}: says so`, text.includes(expectText), text.slice(0, 400));
  check(`${label}: offers no Apply button`, (await panel.getByRole('button', { name: 'Apply this bullet' }).count()) === 0);
  check(`${label}: CV bullet untouched`, (await bullets.inputValue()) === ORIGINAL, await bullets.inputValue());
  check(`${label}: Generate is usable again`, await generate.isEnabled());
}

await failWith('malformed 200 (no alternatives)', { status: 200, body: { alternatives: ['', '  '] } }, 'Something went wrong');
await failWith('non-JSON 500', { status: 500, body: '<html>Internal Server Error</html>' }, 'Something went wrong');
await failWith('network drop', { abort: true }, 'Could not reach the AI service');
await failWith('NO_KEY', { status: 400, body: { error: 'NO_KEY' } }, 'Connect your OpenRouter key');
await failWith('KEY_INVALID', { status: 401, body: { error: 'KEY_INVALID' } }, 'Update your OpenRouter key');
check('KEY_INVALID replaces the NO_KEY prompt instead of stacking on it', !(await panel.innerText()).includes('Connect your OpenRouter key'));
await failWith('RATE_LIMITED', { status: 429, body: { error: 'RATE_LIMITED' } }, 'Too many AI requests');

// --- double click sends one request ---
aiReply = { status: 200, body: { alternatives: ALTERNATIVES }, delay: 800 };
const before = aiRequests.length;
await generate.dblclick();
await panel.getByRole('button', { name: 'Apply this bullet' }).first().waitFor({ timeout: 15_000 });
check('a double click on Generate sends one request', aiRequests.length - before === 1, `${aiRequests.length - before} requests`);
check('the request carries the bullet, role and company', aiRequests.at(-1)?.bullet === ORIGINAL && aiRequests.at(-1)?.company === 'Paytm', JSON.stringify(aiRequests.at(-1)));
check('three alternatives are offered', (await panel.getByRole('button', { name: 'Apply this bullet' }).count()) === 3);

// --- stale apply is refused ---
await bullets.click();
await bullets.press('End');
await page.keyboard.type(' Edited');
await panel.getByRole('button', { name: 'Apply this bullet' }).nth(1).click();
check('Apply after the bullet was edited is refused', (await panel.innerText()).includes('This bullet changed'), (await panel.innerText()).slice(0, 300));
check('the refused Apply left the edited bullet alone', (await bullets.inputValue()) === `${ORIGINAL} Edited`, await bullets.inputValue());

// Put the original text back and generate again for the real apply.
await bullets.fill(ORIGINAL);
aiReply = { status: 200, body: { alternatives: ALTERNATIVES }, delay: 0 };
await generate.click();
await panel.getByRole('button', { name: 'Apply this bullet' }).first().waitFor({ timeout: 15_000 });

// --- apply ---
await panel.getByRole('button', { name: 'Apply this bullet' }).nth(1).click();
await page.waitForFunction(
  (expected) => document.querySelector('[id^="experience-"][id$="-bullets"]')?.value === expected,
  ALTERNATIVES[1],
  { timeout: 5_000 },
).catch(() => {});
check('Apply puts the chosen alternative into the bullets field', (await bullets.inputValue()) === ALTERNATIVES[1], await bullets.inputValue());
check('the alternatives close after Apply', (await panel.getByRole('button', { name: 'Apply this bullet' }).count()) === 0);
check('the preview shows the applied bullet', (await page.evaluate(() => document.body.innerText)).includes('cutting p99 latency by 38%'));

// --- typing right after the AI insertion ---
await bullets.click();
await bullets.press('Control+End');
await page.keyboard.type(' Led on-call for 6 engineers.', { delay: 15 });
check('typing at the end of the AI-inserted bullet works', (await bullets.inputValue()) === `${ALTERNATIVES[1]} Led on-call for 6 engineers.`, JSON.stringify(await bullets.inputValue()));
check('the bullets field kept focus while typing', await bullets.evaluate((el) => el === document.activeElement));

await bullets.evaluate((el) => el.setSelectionRange(7, 7)); // after "Scaled "
await page.keyboard.type('and hardened ', { delay: 15 });
const midValue = await bullets.inputValue();
check('typing mid-string in the AI-inserted bullet keeps the caret in place', midValue.startsWith('Scaled and hardened the payments ledger'), JSON.stringify(midValue));

await bullets.press('Control+End');
await page.keyboard.press('Enter');
await page.keyboard.type('Mentored 4 engineers to promotion.', { delay: 15 });
const typed = await bullets.inputValue();
check('Enter after the AI-inserted bullet starts a new line', typed.split('\n').length === 2 && typed.endsWith('\nMentored 4 engineers to promotion.'), JSON.stringify(typed));

// The new line is a new bullet the AI panel can now target.
const options = await page.getByLabel('Bullet to rewrite').locator('option').allInnerTexts();
check('the AI panel lists the new bullet as a target', options.length === 2, JSON.stringify(options));

// --- autosave carries it ---
const expectedBullets = [
  'Scaled and hardened the payments ledger to 4k TPS while cutting p99 latency by 38%. Led on-call for 6 engineers.',
  'Mentored 4 engineers to promotion.',
];
await page.waitForResponse(
  (response) => response.request().method() === 'PATCH' && response.url().includes(`/api/cvs/${CV_ID}`),
  { timeout: 45_000 },
).catch(() => {});
await page.waitForTimeout(500);
const patches = await (await fetch(`${MOCK}/__patches`)).json();
const saved = patches.at(-1)?.body?.data;
check('autosave sends the AI-applied and typed bullets', JSON.stringify(saved?.experience?.[0]?.bullets) === JSON.stringify(expectedBullets), JSON.stringify(saved?.experience?.[0]?.bullets));
check('autosave leaves the rest of the role alone', saved?.experience?.[0]?.company === 'Paytm' && saved?.experience?.length === 1, JSON.stringify(saved?.experience));

await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('#personal-name', { timeout: 120_000 });
check('reload brings back the AI-applied and typed bullets', (await bullets.inputValue()) === expectedBullets.join('\n'), JSON.stringify(await bullets.inputValue()));

check('no uncaught errors during the whole run', pageErrors.length === 0, JSON.stringify(pageErrors).slice(0, 800));
check('no React warnings or console errors during the whole run', consoleErrors.length === 0, JSON.stringify(consoleErrors).slice(0, 1200));

await browser.close();
await fetch(`${MOCK}/__reset?seed=1`);

const failed = results.filter((result) => !result.pass);
process.stdout.write(`\n${results.length - failed.length}/${results.length} checks passed\n`);
process.exit(failed.length === 0 ? 0 : 1);
