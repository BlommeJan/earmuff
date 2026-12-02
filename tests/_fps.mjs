import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const srv = await serve('..', 8098);
const b = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-position=-2000,0'] });
for (const scene of process.argv.slice(2)) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:8098/?scene=${scene}`);
  await p.evaluate(() => document.querySelector('#intro').classList.add('gone'));
  await p.waitForTimeout(scene === 'station' ? 9000 : 2000);
  const r = await p.evaluate(() => new Promise((ok) => { let n = 0, worst = 0, last = performance.now(); const t0 = last;
    const f = (t) => { n++; worst = Math.max(worst, t - last); last = t; t - t0 < 4000 ? requestAnimationFrame(f) : ok({ fps: n / 4, worst: Math.round(worst) }); }; requestAnimationFrame(f); }));
  console.log(scene, JSON.stringify(r));
  await ctx.close();
}
await b.close(); srv.close();
