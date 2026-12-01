// Render a motion project to JPEG frames with headless Edge/Chrome (deterministic seek(t) per frame).
//   node kit/tools/render.mjs --project projects/<name> [--out dir] [--start s] [--end s] [--workers 6] [--q 93]
//   node kit/tools/render.mjs --project projects/<name> --times 1.2,3.4 --out stills   (single stills for review)
// Size, fps and duration come from <project>/config.json. Frames are resumable (existing files skipped).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
if (!args.project) { console.error('usage: --project projects/<name>'); process.exit(1); }
const PROJ = path.resolve(REPO, args.project);
const cfg = JSON.parse(fs.readFileSync(path.join(PROJ, 'config.json'), 'utf8').replace(/^\uFEFF/, ''));
const W = cfg.width || 1080, H = cfg.height || 1920, FPS = +(args.fps || cfg.fps || 30);
const START = +(args.start || 0), END = +(args.end || cfg.duration);
const OUT = path.resolve(args.out || path.join(PROJ, 'renders', 'frames'));
const WORKERS = +(args.workers || 6), Q = +(args.q || 93);
fs.mkdirSync(OUT, { recursive: true });

const BROWSERS = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/microsoft-edge'].filter(Boolean);
const executablePath = BROWSERS.find((p) => fs.existsSync(p));
if (!executablePath) { console.error('No Chrome/Edge found. Set BROWSER_PATH.'); process.exit(1); }

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(REPO, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(REPO) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(+(args.port || 0), '127.0.0.1', r));
const rel = path.relative(REPO, PROJ).split(path.sep).join('/');
const PAGE_URL = `http://127.0.0.1:${server.address().port}/${rel}/motion/index.html`;
if (args.serve !== undefined) { console.log('preview:', PAGE_URL + '?t=0'); await new Promise(() => {}); }

let jobs;
if (args.times) jobs = args.times.split(',').map((s) => ({ t: +s, name: `t_${(+s).toFixed(2).padStart(7, '0')}.jpg` }));
else {
  jobs = [];
  for (let f = Math.round(START * FPS); f < Math.round(END * FPS); f++) jobs.push({ t: f / FPS, name: `f_${String(f).padStart(5, '0')}.jpg` });
  jobs = jobs.filter((j) => !fs.existsSync(path.join(OUT, j.name)));
}
const browser = await puppeteer.launch({ executablePath, headless: true,
  args: ['--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu-vsync', '--run-all-compositor-stages-before-draw'],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 } });
const t0 = Date.now(); let done = 0;
async function worker(list) {
  if (!list.length) return;
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
  await page.goto(PAGE_URL, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForFunction('window.READY === true', { timeout: 120000 });
  const cdp = await page.createCDPSession();
  for (const j of list) {
    await page.evaluate((t) => seek(t), j.t);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: Q, optimizeForSpeed: true });
    fs.writeFileSync(path.join(OUT, j.name), Buffer.from(data, 'base64'));
    if (++done % 200 === 0) console.log(`${done}/${jobs.length}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await page.close();
}
// interleave so every worker gets a mix of heavy and light scenes
const lists = Array.from({ length: WORKERS }, (_, i) => jobs.filter((_, k) => k % WORKERS === i));
await Promise.all(lists.map(worker));
console.log(`rendered ${jobs.length} frames (${W}x${H} @${FPS}) in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${OUT}`);
await browser.close(); server.close();
