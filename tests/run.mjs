// Earmuff browser tests. Drives the installed Google Chrome (no browser download).
//   node run.mjs                       test the working tree, screenshots in screenshots/after
//   node run.mjs --root DIR --label L  test another copy of the site (e.g. the deployed version)
//   node run.mjs --grep panels         run only the checks whose name contains "panels"
// The update test serves origin/master first, then the working tree on the same origin.
import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import { readFileSync, mkdirSync, mkdtempSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = resolve(arg('--root', repo));
const LABEL = arg('--label', 'after');
const SHOTS = join(here, 'screenshots', LABEL);
const PORT = 8090, BASE = `http://127.0.0.1:${PORT}`;
const VIEWPORTS = [[1440, 900], [1280, 600], [390, 844]];
const PANELS = ['sounds', 'music', 'focus', 'scenes', 'settings'];
const scenes = JSON.parse(readFileSync(join(repo, 'src/pages.json'), 'utf8')).scenes;
const sha = (b) => createHash('sha256').update(b).digest('hex');
mkdirSync(SHOTS, { recursive: true });

const results = [], GREP = arg('--grep', '');
async function check(name, fn) {
  if (!name.includes(GREP)) return;
  try { await fn(); results.push([true, name]); console.log('  ok  ', name); }
  catch (e) { results.push([false, name, e.message]); console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); }
}
const assert = (c, msg) => { if (!c) throw new Error(msg); };
const OFFLINE_NOISE = /ERR_INTERNET_DISCONNECTED|Failed to fetch|Failed to load resource|NetworkError/;
function watch(page, ignore) {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && !(ignore && ignore.test(m.text())) && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}
async function start(page) {
  await page.click('#startBtn');
  await page.waitForSelector('#intro.gone');
}
const swReady = (page) => page.evaluate(async () => {
  await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) await new Promise((ok) => navigator.serviceWorker.addEventListener('controllerchange', ok, { once: true }));
  return true;
});

const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
let server = await serve(ROOT, PORT);
console.log(`Testing ${ROOT} as "${LABEL}"`);

for (const [w, h] of VIEWPORTS) {
  await check(`panels open without console errors at ${w}x${h}`, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const page = await ctx.newPage(); const errors = watch(page);
    await page.goto(BASE + '/');
    await page.screenshot({ path: join(SHOTS, `${w}x${h}-0-intro.png`) });
    await start(page);
    await page.waitForTimeout(600);
    await page.screenshot({ path: join(SHOTS, `${w}x${h}-1-main.png`) });
    for (const p of PANELS) {
      const btn = page.locator(`[data-panel="${p}"]`);
      // On phones the Scenes button is hidden; the scene name pill opens Scenes there.
      await ((await btn.isVisible()) ? btn : page.locator('#scenePill')).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: join(SHOTS, `${w}x${h}-2-${p}.png`) });
      if (p === 'sounds') {
        if (await page.locator('#playStrip').count()) await page.locator('#playStrip').click();
        await page.locator('#panelBody').evaluate((b) => (b.scrollTop = b.scrollHeight));
        await page.waitForTimeout(300);
        await page.screenshot({ path: join(SHOTS, `${w}x${h}-3-sounds-end.png`) });
      }
      if (p === 'settings') {
        await page.locator('#panelBody [data-about]').scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        await page.screenshot({ path: join(SHOTS, `${w}x${h}-3-settings-about.png`) });
      }
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
    }
    await ctx.close();
    assert(!errors.length, errors.join('\n'));
  });
}

await check('every sound tile switches on', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/'); await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(400);
  const ids = await page.$$eval('#panelBody [data-tile]', (b) => b.map((x) => x.dataset.tile));
  assert(ids.length >= 30, `only ${ids.length} tiles`);
  const off = [];
  for (const id of ids) {
    const t = page.locator(`#panelBody [data-tile="${id}"]`);
    if ((await t.getAttribute('aria-pressed')) !== 'true') await t.click();
    if ((await t.getAttribute('aria-pressed')) !== 'true') off.push(id);
  }
  await page.waitForTimeout(1500);
  await ctx.close();
  assert(!off.length, 'did not switch on: ' + off.join(', '));
  assert(!errors.length, errors.join('\n'));
});

await check('every audio file loads and decodes', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage();
  await page.goto(BASE + '/');
  const bad = await page.evaluate(async () => {
    const bad = [];
    for (const id of Object.keys(window.QH_AUDIO_META)) {
      try {
        const r = await fetch(window.QH_AUDIO_BASE + id + '.mp3');
        if (!r.ok) throw new Error(r.status);
        await new OfflineAudioContext(1, 1, 32000).decodeAudioData(await r.arrayBuffer());
      } catch (e) { bad.push(id + ': ' + e.message); }
    }
    return bad;
  });
  const files = readdirSync(join(ROOT, 'audio')).filter((f) => f.endsWith('.mp3')).length;
  const meta = await page.evaluate(() => Object.keys(window.QH_AUDIO_META).length);
  await ctx.close();
  assert(!bad.length, bad.join(', '));
  assert(files === meta, `${files} mp3 files but ${meta} metadata entries`);
});

await check('home page starts new visitors on Mountain lake', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage();
  await page.goto(BASE + '/'); await page.waitForTimeout(300);
  const id = await page.evaluate(() => window.QHAPP.scene.id || window.QHAPP.scene);
  await ctx.close();
  assert(id === 'mountain-lake', 'scene is ' + id);
});

await check(`all ${scenes.length} scene pages draw their scene`, async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  const wrong = [];
  for (const s of scenes) {
    const res = await page.goto(`${BASE}/${s.slug}/`);
    await page.waitForTimeout(400);
    const got = await page.evaluate(() => {
      const c = document.querySelector('canvas#stage'), t = document.createElement('canvas');
      t.width = 64; t.height = 36; const x = t.getContext('2d'); x.drawImage(c, 0, 0, 64, 36);
      const d = x.getImageData(0, 0, 64, 36).data, colors = new Set();
      for (let i = 0; i < d.length; i += 4) colors.add(d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3);
      return { id: window.QHAPP.scene.id || window.QHAPP.scene, colors: colors.size, title: document.title };
    });
    if (res.status() !== 200 || got.id !== s.id || got.colors < 20) wrong.push(`${s.slug}: status ${res.status()}, scene ${got.id}, ${got.colors} colours`);
  }
  await ctx.close();
  assert(!wrong.length, wrong.join('; '));
  assert(!errors.length, errors.join('\n'));
});

await check('sitemap URLs, sitemap images and og:images resolve; dev files are hidden', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const xml = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
  const urls = new Set([...xml.matchAll(/<(?:loc|image:loc)>([^<]+)</g)].map((m) => m[1]));
  for (const f of ['index.html', '404.html', ...scenes.map((s) => s.slug + '/index.html')])
    for (const m of readFileSync(join(ROOT, f), 'utf8').matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]+)"/g)) urls.add(m[1]);
  const bad = [];
  for (const u of urls) {
    const r = await ctx.request.get(u.replace('https://earmuff.xyz', BASE));
    if (r.status() !== 200) bad.push(`${u} ${r.status()}`);
  }
  for (const u of ['/src/page.html', '/tools/build.mjs', '/tests/run.mjs', '/DEVELOPING.md']) {
    const r = await ctx.request.get(BASE + u);
    if (r.status() !== 404) bad.push(`${u} should be hidden but is ${r.status()}`);
  }
  await ctx.close();
  assert(urls.size > 40, `only ${urls.size} urls`);
  assert(!bad.length, bad.join(', '));
});

await check('404 page has status 404 and runs', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page, /status of 404/);
  const res = await page.goto(BASE + '/no/such/page/');
  assert(res.status() === 404, 'status ' + res.status());
  assert((await page.title()).includes('Page not found'), 'title ' + (await page.title()));
  await start(page); await page.waitForTimeout(500);
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('offline reload works; played sounds play offline, unplayed do not', async () => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage(); const errors = watch(page, OFFLINE_NOISE);
  await page.goto(BASE + '/'); await swReady(page);
  await page.reload(); await start(page);
  // Mountain lake plays forest birds, wind and stream; wait until they are in the audio cache.
  await page.waitForFunction(async () => (await (await caches.open('qh-audio')).keys()).length >= 3, null, { timeout: 15000 });
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector('#startBtn');
  await start(page); await page.waitForTimeout(800);
  const r = await page.evaluate(async () => {
    const cached = (await (await caches.open('qh-audio')).keys()).map((q) => q.url.split('/').pop());
    const get = (f) => fetch(window.QH_AUDIO_BASE + f).then((x) => x.ok, () => false);
    return { cached, played: await get(cached[0]), unplayed: await get('owl.mp3'), scene: window.QHAPP.scene.id };
  });
  await ctx.close();
  assert(r.scene === 'mountain-lake', 'offline scene ' + r.scene);
  assert(r.played, 'played sound not available offline: ' + r.cached[0]);
  assert(!r.unplayed, 'unplayed owl.mp3 unexpectedly available offline');
  assert(!errors.length, errors.join('\n'));
});

if (ROOT === repo) await check('update from the deployed version (origin/master) gets the new code', async () => {
  const old = mkdtempSync(join(tmpdir(), 'earmuff-old-'));
  execSync(`git -C "${repo}" archive origin/master | tar -x -C "${old}"`);
  const newJs = sha(readFileSync(join(repo, 'js/earmuff.js'))), oldJs = sha(readFileSync(join(old, 'js/earmuff.js')));
  server.close(); server = await serve(old, PORT);
  const ctx = await browser.newContext();
  const page = await ctx.newPage(); const errors = watch(page);
  const scripts = [];
  page.on('response', async (r) => { if (r.url().includes('/js/earmuff.js')) scripts.push({ url: r.url(), hash: sha(await r.body().catch(() => '')) }); });
  // A returning visitor of the old version: service worker installed, a sound switched on and a mix saved.
  await page.goto(BASE + '/'); await swReady(page); await page.reload();
  await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  await page.click('#panelBody [data-tile="rain"]'); await page.waitForTimeout(300);
  const before = await page.evaluate(() => localStorage.getItem('quiet-hours:v2'));
  assert(scripts.at(-1).hash === oldJs, 'old site did not run old js');
  // Deploy: the same origin now serves the working tree.
  server.close(); server = await serve(repo, PORT);
  scripts.length = 0;
  await page.reload(); await page.waitForTimeout(500);
  assert(scripts.length && scripts.at(-1).hash === newJs, 'first load after deploy ran stale js: ' + JSON.stringify(scripts));
  const v = await page.evaluate(() => document.querySelector('script[src*="earmuff.js"]').src);
  assert(/\?v=\w+/.test(v), 'script url has no version: ' + v);
  // The new service worker takes over and drops the old shell cache.
  const sw = readFileSync(join(repo, 'sw.js'), 'utf8').match(/const V = '([^']+)'/)[1];
  await page.waitForFunction(async (v) => { const k = await caches.keys(); return k.includes(v) && k.length === 2; }, sw, { timeout: 20000 })
    .catch(async () => { throw new Error('new shell cache not in place: ' + (await page.evaluate(() => caches.keys()))); });
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('quiet-hours:v2')));
  assert(after.mix && after.mix.rain > 0, 'saved mix lost after update: ' + before);
  scripts.length = 0;
  await ctx.setOffline(true);
  await page.reload(); await start(page); await page.waitForTimeout(500);
  assert(scripts.at(-1).hash === newJs, 'offline reload after update ran stale js');
  await ctx.close();
  assert(!errors.filter((e) => !OFFLINE_NOISE.test(e)).length, errors.join('\n'));
});

server.close();
await browser.close();
const failed = results.filter((r) => !r[0]);
console.log(`\n${results.length - failed.length}/${results.length} passed. Screenshots: ${SHOTS}`);
process.exit(failed.length ? 1 : 0);
