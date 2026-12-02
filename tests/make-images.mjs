// Renders the README thumbnail (readme/scenes/<slug>.jpg, 800x500) and the share image
// (og/<slug>.jpg, 1200x630, scene plus the Earmuff text overlay) for one or more scenes.
//   node make-images.mjs train-station [more slugs]      write into the repo
//   node make-images.mjs --out DIR night-train            write somewhere else (to compare)
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const outAt = args.indexOf('--out');
const out = outAt >= 0 ? resolve(args.splice(outAt, 2)[1]) : repo;
const scenes = JSON.parse(readFileSync(join(repo, 'src/pages.json'), 'utf8')).scenes;
const PORT = 8096;
const server = await serve(repo, PORT);
const browser = await chromium.launch({ channel: 'chrome' });
mkdirSync(join(out, 'og'), { recursive: true });
mkdirSync(join(out, 'readme/scenes'), { recursive: true });

async function shot(slug, width, height, overlay) {
  const s = scenes.find((x) => x.slug === slug);
  if (!s) throw new Error('unknown scene ' + slug);
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/${slug}/`);
  // Only the painted scene: hide every control.
  await page.addStyleTag({ content: 'body > *:not(#stage){display:none!important}' });
  if (overlay) {
    const accent = '#ffb86b'; // brand amber, as on every share image
    await page.evaluate(([s, accent]) => {
      const d = document.createElement('div');
      d.id = 'og';
      d.innerHTML = `<div class="shade"></div><div class="pill"><i></i>Welcome to ${s.name.toLowerCase()}</div>
        <h1>Earmuff</h1><p class="line">${s.line}</p><p class="tag">Background sounds without the feed. Free, no sign-up.</p><p class="url">earmuff.xyz</p>`;
      const st = document.createElement('style');
      st.textContent = `body > div#og{position:fixed;inset:0;display:block!important;color:#f6f0e8;font-family:"Instrument Sans",sans-serif}
        #og .shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,11,9,.62),rgba(14,11,9,.25) 60%,rgba(14,11,9,.1)),linear-gradient(0deg,rgba(14,11,9,.7),rgba(14,11,9,0) 55%)}
        #og .pill{position:absolute;left:72px;top:60px;height:34px;padding:0 16px;display:flex;align-items:center;gap:12px;font-size:18px;border-radius:999px;background:rgba(22,18,16,.55);border:1px solid rgba(255,240,222,.14)}
        #og .pill i{width:10px;height:10px;border-radius:50%;background:${accent}}
        #og h1{position:absolute;left:66px;top:318px;margin:0;font:300 128px/1 Fraunces,serif;letter-spacing:-.01em}
        #og .line{position:absolute;left:74px;top:466px;margin:0;font:italic 400 34px/1.1 Fraunces,serif;color:${accent}}
        #og .tag{position:absolute;left:74px;top:536px;margin:0;font-size:19px;color:rgba(246,240,232,.82)}
        #og .url{position:absolute;right:72px;top:555px;margin:0;font-size:21px;font-weight:500;color:${accent}}`;
      document.head.appendChild(st);
      document.body.appendChild(d);
    }, [s, accent]);
    await page.evaluate(() => document.fonts.ready);
  }
  await page.waitForTimeout(1500);
  const file = overlay ? join(out, 'og', slug + '.jpg') : join(out, 'readme/scenes', slug + '.jpg');
  await page.screenshot({ path: file, type: 'jpeg', quality: 86 });
  await ctx.close();
  console.log('wrote', file);
}

for (const slug of args) {
  await shot(slug, 800, 500, false);
  await shot(slug, 1200, 630, true);
}
await browser.close();
server.close();
