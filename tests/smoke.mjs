// Loads the PWA in headless Chromium and checks the chat behaviour that matters.
// CI: npm ci && npx playwright install --with-deps chromium && npm test
// Local: CHROME=/path/to/Chrome PW=/path/to/playwright-core node tests/smoke.mjs
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW || 'playwright');

const page_url = pathToFileURL(path.resolve(process.env.PAGE || 'web/index.html')).href;
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(page_url);

let failed = 0;
const check = (name, ok) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); if (!ok) failed++; };

if (!process.env.SKIP_CURSE) for (const [txt, want] of [['hello there', false], ['nice class', false], ['shell game', false],
                            ['damn it', true], ['WTF was that', true], ['are you fucking kidding', true]]) {
  check(`curse tax: "${txt}" -> ${want}`, (await page.evaluate(t => hasCurse(t), txt)) === want);
}

const say = async t => { await page.fill('#inp', t); await page.press('#inp', 'Enter'); };
const payload = '<img src=x onerror="window.__pwned=1">';
await page.evaluate(() => { Math.random = () => 0; });   // no reply to this one: it would land later and count as another car
await say(payload);
await page.waitForTimeout(300);
check('a message is shown as text, not run as HTML', (await page.evaluate(() => window.__pwned)) === undefined);
check('the bubble shows the exact text typed', (await page.evaluate(() => [...document.querySelectorAll('.msg.me p')].pop().textContent)) === payload);
await page.evaluate(() => { Math.random = () => 0.5; });   // every message gets a reply, always from the same car
for (const t of ['damn it', 'hello there', 'wtf <b>x</b>']) await say(t);
await page.click('#honk');
await page.waitForTimeout(1500);
check('a coin for each curse, none for anything else', (await page.locator('.coin').count()) === 2 && (await page.textContent('#owed')) === '$2');
await page.click('#receipt-open');
const got = await page.evaluate(() => [...document.querySelectorAll('#receipt .row')].map(r => r.textContent));
check(`the receipt lists what happened: ${JSON.stringify(got)}`, JSON.stringify(got) === JSON.stringify(['“damn it”$1.00', '“wtf <b>x</b>”$1.00', '1 honk bombfree', 'Chatted with 1 carfree', 'You owe$2.00']));
await page.click('#receipt-close');
check('no page errors', errors.length === 0);

const manifest = JSON.parse(fs.readFileSync('web/manifest.json', 'utf8'));
for (const ic of manifest.icons) check(`manifest icon ${ic.src} exists`, fs.existsSync(path.join('web', ic.src)));

await browser.close();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
