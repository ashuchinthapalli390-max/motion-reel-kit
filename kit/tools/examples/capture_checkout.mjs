// Capture the real PayXa Checkout UI (running locally against mock_api.mjs) in several states.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const OUT = 'sources/checkout'; fs.mkdirSync(OUT, { recursive: true });
const URL = 'http://127.0.0.1:3460/c/cs_demo_reel02';
const views = { desk: { width: 1440, height: 900, deviceScaleFactor: 2 }, mob: { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true } };
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
for (const state of ['CHECKOUT_ACTIVE', 'PAYMENT_DETECTED', 'NEEDS_REVIEW', 'VERIFYING']) {
  await fetch('http://127.0.0.1:4799/__state/' + state);
  for (const [vn, vp] of Object.entries(views)) {
    const page = await browser.newPage(); await page.setViewport(vp);
    await page.goto(URL, { waitUntil: 'networkidle2', timeout: 90000 });
    await new Promise((r) => setTimeout(r, 6000));
    await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' });
    if (vn === 'mob' && state === 'CHECKOUT_ACTIVE') {
      await page.screenshot({ path: `${OUT}/${state}_${vn}_collapsed.png` });
      await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /Show QR Code/i.test(x.textContent)); b && b.click(); });
      await new Promise((r) => setTimeout(r, 1500));
    }
    await page.screenshot({ path: `${OUT}/${state}_${vn}.png` });
    await page.screenshot({ path: `${OUT}/${state}_${vn}_full.png`, fullPage: true });
    console.log(state, vn, 'ok');
    await page.close();
  }
}
await fetch('http://127.0.0.1:4799/__state/CHECKOUT_ACTIVE');
await browser.close();
