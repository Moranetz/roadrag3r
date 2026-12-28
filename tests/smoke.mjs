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
await page.evaluate(() => launch());

let failed = 0;
const check = (name, ok) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); if (!ok) failed++; };

if (!process.env.SKIP_CURSE) for (const [txt, want] of [['hello there', false], ['nice class', false], ['shell game', false],
                            ['damn it', true], ['WTF was that', true]]) {
  check(`curse tax: "${txt}" -> ${want}`, (await page.evaluate(t => hasCurse(t), txt)) === want);
}

await page.click("[onclick^=\"tab('chat'\"]");
const payload = '<img src=x onerror="window.__pwned=1">';
await page.fill('#inp', payload);
await page.evaluate(() => send());
await page.waitForTimeout(300);
check('a message is shown as text, not run as HTML', (await page.evaluate(() => window.__pwned)) === undefined);
check('the bubble shows the exact text typed', (await page.evaluate(() => [...document.querySelectorAll('.msg.out .bubble')].pop().textContent)) === payload);
const counts = () => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.report-row')].map(r => [r.firstChild.textContent, r.lastChild.textContent])));
await page.evaluate(() => { Math.random = () => 0.5; });   // every message gets a reply, always from the same car
for (const t of ['damn it', 'hello there', 'wtf']) { await page.fill('#inp', t); await page.evaluate(() => send()); }
await page.evaluate(() => honkBomb({ currentTarget: document.body }));
await page.waitForTimeout(1500);
const got = await counts();
check(`the report counts what happened: ${JSON.stringify(got)}`, got['Curses sent'] === '2' && got['Donated to EV infrastructure'] === '$2' && got['Honk bombs fired'] === '1' && got['Cars chatted'] === '1');
check('no page errors', errors.length === 0);

const manifest = JSON.parse(fs.readFileSync('web/manifest.json', 'utf8'));
for (const ic of manifest.icons) check(`manifest icon ${ic.src} exists`, fs.existsSync(path.join('web', ic.src)));

await browser.close();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
