// Capture PUBLIC web pages (no sign-in, no form submission) as source footage, desktop @2x + mobile @3x,
// viewport + full-page. node kit/tools/capture_web.mjs <outDir> [pages.json]
//   pages.json = [["home","https://site.com/"], ["login","https://site.com/login"]]   (default: PayXa example list)
//   env WAIT=8000 lets intro animations settle (default 2500); ONLY=home,login limits the run
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const OUT = path.resolve(process.argv[2] || 'captures');
fs.mkdirSync(OUT, { recursive: true });
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const pages0 = [
  ['home', 'https://payxa.in/'], ['login', 'https://payxa.in/login'], ['register', 'https://payxa.in/register'],
  ['developers', 'https://payxa.in/developers'], ['integrations', 'https://payxa.in/integrations'],
  ['how', 'https://payxa.in/how-it-works'], ['docs', 'https://payxa.in/docs'], ['download', 'https://payxa.in/download'],
  ['checkout_home', 'https://checkout.payxa.in/'], ['dash', 'https://dash.payxa.in/'],
];
const list = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8').replace(/^\s+/, '').replace(/^[^\[]*/, '')) : pages0;
const pages = ONLY ? list.filter(([n]) => ONLY.includes(n)) : list;
const views = { desk: { width: 1440, height: 900, deviceScaleFactor: 2 }, mob: { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true } };
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const log = [];
for (const [name, url] of pages) {
  for (const [vn, vp] of Object.entries(views)) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 45000 });
      await new Promise((r) => setTimeout(r, +(process.env.WAIT||2500)));
      await page.screenshot({ path: path.join(OUT, `${name}_${vn}.png`) });
      await page.screenshot({ path: path.join(OUT, `${name}_${vn}_full.png`), fullPage: true });
      log.push(`${name} ${vn} -> ${page.url()}  "${await page.title()}"`);
    } catch (e) { log.push(`${name} ${vn} FAILED ${e.message}`); }
    await page.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(OUT, 'captures.txt'), log.join('\n'));
console.log(log.join('\n'));

