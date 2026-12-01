// Capture a company's OWN header logo exactly as rendered on its official website, at 4x (never redraw logos).
// node kit/tools/fetch_logos.mjs <outDir> [logos.json]   logos.json = [["name","https://official.site/", cx, cy], ...]
// cx,cy = approx logo centre in CSS px at 1440px width (check <name>_raw.png; adjust and re-run if it misses).
// Writes <name>_raw.png + <name>_source.txt (provenance). Show logos on their native background tile.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const OUT = process.argv[2] || 'sources/logos'; fs.mkdirSync(OUT, { recursive: true });
const sites = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8').replace(/^[^\[]*/, '')) : [
  ['razorpay', 'https://razorpay.com/', 178, 102],
  ['cashfree', 'https://www.cashfree.com/', 155, 36],
  ['payu', 'https://payu.in/', 129, 41],
  ['stripe', 'https://stripe.com/', 134, 75],
];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
for (const [name, url, cx, cy] of sites) {
  const page = await browser.newPage(); await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 4 });
  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    await new Promise((r) => setTimeout(r, 3000));
    const box = await page.evaluate((x, y) => {
      let el = document.elementFromPoint(x, y);
      let best = null;
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const r = e.getBoundingClientRect();
        if (r.width >= 40 && r.width <= 320 && r.height >= 14 && r.height <= 90) best = r;
        if (r.width > 340) break;
      }
      return best && { x: best.x, y: best.y, w: best.width, h: best.height };
    }, cx, cy);
    if (!box) throw new Error('logo box not found');
    const pad = 6;
    await page.screenshot({ path: `${OUT}/${name}_raw.png`, clip: { x: box.x - pad, y: box.y - pad, width: box.w + 2 * pad, height: box.h + 2 * pad } });
    fs.writeFileSync(`${OUT}/${name}_source.txt`, `Captured from ${url} (official site header) on ${new Date().toISOString()}\nbox ${JSON.stringify(box)}\n`);
    console.log(name, Math.round(box.w), 'x', Math.round(box.h));
  } catch (e) { console.log(name, 'FAILED', e.message); }
  await page.close();
}
await browser.close();
