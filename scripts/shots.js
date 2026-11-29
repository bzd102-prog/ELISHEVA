// Visual check: screenshots of the Hebrew and English pages at phone, tablet and desktop widths.
// Usage: node scripts/shots.js [baseUrl]   (default: starts server.js on a free port)
// Output: shots/<page>-<width>.png  (+ console errors and horizontal-overflow warnings)
// Uses the project's playwright if installed, else the copy preinstalled in Claude cloud sessions.
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node-tools/node_modules/playwright'); }
const { chromium } = playwright;
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const SIZES = [[390, 844], [820, 1180], [1440, 900]];
const PAGES = [['he', '/'], ['en', '/en']];
const OUT = path.join(__dirname, '..', 'shots');

async function waitFor(url, ms = 15000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error(`Server did not answer at ${url}`);
}

(async () => {
  let base = process.argv[2];
  let server;
  if (!base) {
    const port = 3900 + Math.floor(Math.random() * 90);
    server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
      env: { ...process.env, PORT: String(port) }, stdio: 'ignore'
    });
    base = `http://localhost:${port}`;
    await waitFor(base);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  let problems = 0;
  try {
    for (const [name, route] of PAGES) {
      for (const [w, h] of SIZES) {
        const page = await browser.newPage({ viewport: { width: w, height: h } });
        page.on('console', m => { if (m.type() === 'error') { problems++; console.log(`[${name} ${w}] console error: ${m.text()}`); } });
        page.on('pageerror', e => { problems++; console.log(`[${name} ${w}] page error: ${e.message}`); });
        await page.goto(base + route, { waitUntil: 'networkidle' });
        await page.waitForTimeout(800);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 0) { problems++; console.log(`[${name} ${w}] horizontal overflow: ${overflow}px`); }
        const file = path.join(OUT, `${name}-${w}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log(`saved ${path.relative(process.cwd(), file)}`);
        await page.close();
      }
    }
  } finally {
    await browser.close();
    if (server) server.kill();
  }
  console.log(problems ? `${problems} problem(s) found` : 'no console errors or overflow');
  process.exitCode = problems ? 1 : 0;
})();
