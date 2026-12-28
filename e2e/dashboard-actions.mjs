/**
 * Browser-level coverage for the dashboard CV cards and "Create CV".
 *
 * Nothing else drove these in a real browser: rename (typing, Enter, Escape,
 * whitespace-only), clone, share toggle, delete (confirm and dismiss), and
 * creating a CV then typing into it. Each action must reach the backend
 * exactly once, update the card, and leave no console errors behind.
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

const cvs = async () => (await fetch(`${MOCK}/__cvs`)).json();
const patches = async () => (await fetch(`${MOCK}/__patches`)).json();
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

async function poll(fn, until, tries = 120) {
  let value = await fn();
  for (let i = 0; i < tries && !until(value); i += 1) {
    await page.waitForTimeout(250);
    value = await fn();
  }
  return value;
}

const card = (title) => page.locator('article').filter({ has: page.getByRole('button', { name: title, exact: true }) });

await page.goto(`${BASE}/dashboard`, { waitUntil: 'domcontentloaded' });
const seeded = card('QA Test CV');
await waitHydrated(seeded.getByRole('button', { name: 'Rename', exact: true }));
check('dashboard lists the seeded CV', (await seeded.count()) === 1);

// --- rename: typing, Escape, whitespace-only, Enter ---
await seeded.getByRole('button', { name: 'Rename', exact: true }).click();
let titleBox = page.getByRole('textbox', { name: 'CV title' });
check('rename box takes focus', await titleBox.evaluate((el) => el === document.activeElement));
await titleBox.press('End');
await titleBox.pressSequentially(' draft', { delay: 15 });
check('rename box accepts typing', (await titleBox.inputValue()) === 'QA Test CV draft', await titleBox.inputValue());
await titleBox.press('Escape');
check('Escape cancels the rename', (await card('QA Test CV').count()) === 1 && (await page.getByRole('textbox', { name: 'CV title' }).count()) === 0);

const patchesBefore = (await patches()).length;
await card('QA Test CV').getByRole('button', { name: 'Rename', exact: true }).click();
titleBox = page.getByRole('textbox', { name: 'CV title' });
await titleBox.fill('   ');
await titleBox.press('Enter');
await page.waitForTimeout(400);
check('a whitespace-only title is refused without a request', (await patches()).length === patchesBefore);
check('a whitespace-only title explains why', (await page.getByText('Add a title before saving.').count()) === 1);

const newTitle = "Asha's CV — Café ✨ \"Senior\"";
await titleBox.fill('');
await titleBox.pressSequentially(newTitle, { delay: 10 });
check('rename box keeps unicode, quotes and apostrophes', (await titleBox.inputValue()) === newTitle, await titleBox.inputValue());
await titleBox.press('Enter');
await page.getByText('CV renamed.').waitFor();
const renamed = await poll(cvs, (state) => state.primary?.title === newTitle);
check('rename is stored', renamed.primary?.title === newTitle, JSON.stringify(renamed.primary?.title));
check('renamed card shows the new title', (await card(newTitle).count()) === 1);
const renamePatches = (await patches()).slice(patchesBefore).filter((patch) => 'title' in (patch.body ?? {}));
check('rename sends exactly one request', renamePatches.length === 1, String(renamePatches.length));

// --- share toggle ---
const main = card(newTitle);
await main.getByRole('button', { name: 'Share', exact: true }).click();
await page.getByText('Share link enabled.').waitFor();
check('share toggle publishes the CV', (await cvs()).primary?.is_public === true);
await main.getByRole('button', { name: 'Public', exact: true }).click();
await page.getByText('Share link disabled.').waitFor();
check('share toggle unpublishes the CV', (await cvs()).primary?.is_public === false);

// --- clone: a quick double click must create one copy ---
await main.getByRole('button', { name: 'Clone', exact: true }).dblclick();
const afterClone = await poll(cvs, (state) => state.inserts.length >= 1);
await page.waitForTimeout(800);
const clones = (await cvs()).inserts;
check('clone creates exactly one copy on a double click', clones.length === 1, String(clones.length));
const cloneTitle = clones[0]?.title;
check('clone is titled as a copy', typeof cloneTitle === 'string' && cloneTitle.endsWith(' copy'), String(cloneTitle));
check('clone copies the CV content', clones[0]?.data?.personal?.name === afterClone.primary?.data?.personal?.name);
await card(cloneTitle).first().waitFor();
check('cloned card appears on the dashboard', (await card(cloneTitle).count()) === 1);

// --- delete: dismissing the confirm keeps the CV; accepting removes it ---
page.once('dialog', (dialog) => dialog.dismiss());
await card(cloneTitle).getByRole('button', { name: 'Delete', exact: true }).click();
await page.waitForTimeout(500);
check('dismissing the delete confirm keeps the CV', (await cvs()).deletes.length === 0 && (await card(cloneTitle).count()) === 1);
page.once('dialog', (dialog) => dialog.accept());
await card(cloneTitle).getByRole('button', { name: 'Delete', exact: true }).click();
await poll(async () => card(cloneTitle).count(), (count) => count === 0);
const afterDelete = await cvs();
check('delete removes the right CV', afterDelete.deletes.length === 1 && afterDelete.extra.length === 0 && afterDelete.primary !== null);
check('deleted card leaves the dashboard', (await card(cloneTitle).count()) === 0);
check('the other CV is untouched by the delete', (await card(newTitle).count()) === 1);

// --- mobile: no horizontal overflow, actions reachable ---
await page.setViewportSize({ width: 375, height: 812 });
await page.waitForTimeout(300);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check('dashboard has no horizontal overflow at 375px', overflow <= 1, `${overflow}px`);
const deleteBox = await card(newTitle).getByRole('button', { name: 'Delete', exact: true }).boundingBox();
check('card actions stay on screen at 375px', deleteBox !== null && deleteBox.x >= 0 && deleteBox.x + deleteBox.width <= 375, JSON.stringify(deleteBox));
await page.setViewportSize({ width: 1280, height: 800 });

// --- create: one CV per double click, opens in the editor, accepts typing ---
const insertsBefore = (await cvs()).inserts.length;
const create = page.getByRole('button', { name: 'Create CV', exact: true }).first();
await create.dblclick();
await page.waitForURL(/\/editor\/[0-9a-f-]{36}$/, { timeout: 180_000 });
await page.waitForTimeout(800);
const created = (await cvs()).inserts.slice(insertsBefore);
check('Create CV makes exactly one CV on a double click', created.length === 1, String(created.length));
check('Create CV opens the new CV', created[0] !== undefined && page.url().endsWith(`/editor/${created[0].id}`), page.url());
const nameField = page.locator('#personal-name');
await waitHydrated(nameField);
await nameField.click();
await nameField.pressSequentially('Ravi Kumar', { delay: 15 });
check('a new CV accepts typing in the name field', (await nameField.inputValue()).endsWith('Ravi Kumar'), await nameField.inputValue());

// Checkout also returns here after a failed or cancelled payment.
await page.goto(`${BASE}/dashboard?payment=pending`, { waitUntil: 'domcontentloaded' });
check(
  'an unconfirmed payment is not announced as received',
  (await page.getByText('We could not confirm your payment yet').isVisible()) &&
    !(await page.getByText(/Payment received/).isVisible()),
);

check('no uncaught errors during the run', pageErrors.length === 0, JSON.stringify(pageErrors).slice(0, 800));
check('no console errors or React warnings during the run', consoleErrors.length === 0, JSON.stringify(consoleErrors).slice(0, 1200));

await browser.close();
await fetch(`${MOCK}/__reset?seed=1`);
const failed = results.filter((result) => !result.pass);
process.stdout.write(`\n${results.length - failed.length}/${results.length} dashboard checks passed\n`);
process.exit(failed.length ? 1 : 0);
