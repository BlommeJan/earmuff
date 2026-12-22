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

// Chrome moves audio focus between pages and pauses the older one through its media session;
// in a test run that pauses Earmuff for reasons that have nothing to do with the app.
const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=AudioFocusEnforcement,MediaSessionService'] });
// Every check starts as a visitor who already closed the 2.0 card, except the card's own check.
const freshContext = browser.newContext.bind(browser);
browser.newContext = async (opts) => {
  const c = await freshContext(opts);
  await c.addInitScript(() => { try { localStorage.setItem('earmuff-new', '2.0'); } catch {} }); // about:blank has no storage
  return c;
};
let server = await serve(ROOT, PORT);
console.log(`Testing ${ROOT} as "${LABEL}"`);

await check('the 2.0 card shows once, closes, and stays closed', async () => {
  const ctx = await freshContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/');
  await page.click('#whatsNew button');
  await page.reload(); await page.waitForSelector('#startBtn');
  assert(!(await page.isVisible('#whatsNew')), 'card came back after a reload');
  assert(!errors.length, errors.join('\n'));
  await ctx.close();
});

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
        await page.waitForTimeout(300);
        await page.screenshot({ path: join(SHOTS, `${w}x${h}-3-sounds-levels-open.png`) });
        await page.locator('#panelBody').evaluate((b) => (b.scrollTop = b.scrollHeight));
        await page.waitForTimeout(1000);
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

for (const [w, h] of VIEWPORTS) {
  await check(`sounds panel is grid first at ${w}x${h}`, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const page = await ctx.newPage(); const errors = watch(page);
    await page.goto(BASE + '/'); await start(page);
    await page.click('[data-panel="sounds"]'); await page.waitForTimeout(600);
    const r = await page.evaluate(() => {
      const body = document.querySelector('#panelBody').getBoundingClientRect();
      const ids = ['masterVol', 'playStrip', 'mixChips', 'useScene', 'catChips', 'tiles'].map((i) => document.getElementById(i));
      const ordered = ids.every((el, i) => el && (!i || ids[i - 1].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
      const shown = [...document.querySelectorAll('#tiles .tile')].filter((t) => { const b = t.getBoundingClientRect(); return b.top >= body.top && b.bottom <= body.bottom; });
      // The grid is split into labelled groups, so a group's last row may hold a single tile: count rows.
      const visible = shown.length, rows = new Set(shown.map((t) => Math.round(t.getBoundingClientRect().top))).size;
      const gridInView = document.querySelector('#tiles').getBoundingClientRect().top < body.bottom - 20;
      const tops = new Set([...document.querySelectorAll('#mixChips .pill')].map((p) => p.offsetTop));
      const strip = document.querySelector('#playStrip');
      return { ordered, visible, rows, gridInView, mixRows: tops.size, stripH: strip.offsetHeight, names: document.querySelector('#playNames').textContent, levelsHidden: document.querySelector('#mixList').hidden };
    });
    await page.click('#playStrip');
    const opened = await page.evaluate(() => !document.querySelector('#mixList').hidden && document.querySelectorAll('#mixList [data-lv]').length);
    await ctx.close();
    assert(r.ordered, 'panel order is not volume, playing strip, mixes, actions, categories, grid');
    console.log(`        ${w}x${h}: ${r.visible} tiles in ${r.rows} rows visible on opening`);
    // Laptop: at least three rows; phone: the first row; 1280x600: the grid starts in view.
    const need = w === 1440 ? 3 : w === 390 ? 1 : 0;
    assert(r.rows >= need && r.gridInView, `${r.rows} rows of tiles visible on opening (want ${need}), grid in view: ${r.gridInView}`);
    assert(r.mixRows === 1, `mixes wrap onto ${r.mixRows} rows`);
    assert(r.stripH < 60 && r.names.includes(' · '), `playing strip: ${r.stripH}px "${r.names}"`);
    assert(r.levelsHidden && opened === 3, 'Edit levels does not open the per-sound sliders');
    assert(!errors.length, errors.join('\n'));
  });
}

await check('three-state sounds cycle continuous, now and then, off; modes are saved', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/'); await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  const tile = (id) => page.locator(`#panelBody [data-tile="${id}"]`);
  const state = (id) => page.evaluate((id) => { const t = document.querySelector(`[data-tile="${id}"]`); return (t.getAttribute('aria-pressed') === 'true' ? 'on' : 'off') + (t.classList.contains('nt') ? '~' : '') + (window.AUDIO.getMode(id) === 't' ? 'T' : ''); }, id);
  const seen = [await state('birds')];
  for (let i = 0; i < 3; i++) { await tile('birds').click(); seen.push(await state('birds')); }
  assert(seen.join() === 'on,on~T,off,on', 'birds cycle: ' + seen.join());
  const owl = [];
  for (let i = 0; i < 2; i++) { await tile('owl').click(); owl.push(await state('owl')); }
  assert(owl.join() === 'on~,off', 'owl cycle: ' + owl.join());
  for (const id of ['rain', 'heavyrain', 'waves', 'brown']) {
    await tile(id).click(); if (await state(id) !== 'on') throw new Error(id + ' first tap: ' + await state(id));
    await tile(id).click(); if (await state(id) !== 'off') throw new Error(id + ' should be two-state: ' + await state(id));
  }
  assert(await tile('birds').getAttribute('aria-label') === 'Forest birds', 'continuous label');
  await tile('birds').click();
  assert((await tile('birds').getAttribute('aria-label')) === 'Forest birds, now and then', 'now and then label');
  assert(await page.locator('[data-tile=birds] .ntl').isVisible() && !(await page.locator('[data-tile=crickets] .ntl').isVisible()), 'visible "now and then" text');
  // the engine plays whole slices from the list (start, duration) instead of the loop
  await page.evaluate(() => { window._starts = []; const o = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (w, off, dur) { window._starts.push([off, dur]); return o.apply(this, arguments); }; });
  await tile('birds').click(); await tile('birds').click(); await tile('birds').click();
  await page.waitForFunction(() => window._starts.some((s) => s[1] !== undefined), null, { timeout: 8000 });
  const sliced = await page.evaluate(() => window._starts.filter((s) => s[1] !== undefined).every((s) => window.QH_AUDIO_META.birds.shots.some((x) => x[0] === s[0] && x[1] === s[1])));
  assert(sliced, 'now and then did not play listed slices: ' + JSON.stringify(await page.evaluate(() => window._starts)));
  // saved mix keeps the mode
  await page.click('#saveMix'); await page.fill('#mixName', 'Test nt'); await page.click('#mixNameOk');
  await page.click('#clearMix'); await page.waitForTimeout(300);
  await page.click('#mixChips [data-my]:last-child'); await page.waitForTimeout(300);
  assert(await state('birds') === 'on~T', 'mix did not restore now and then: ' + await state('birds'));
  await page.waitForTimeout(400);
  await page.reload(); await start(page);
  assert(await page.evaluate(() => window.AUDIO.getMode('birds')) === 't', 'mode lost after reload');
  // an old save without modes: every sound plays its default (continuous) behaviour
  await page.evaluate(() => localStorage.setItem('quiet-hours:v2', JSON.stringify({ scene: 'forest-rain', mix: { birds: 0.3, rain: 0.4 }, master: 0.7, mixes: [{ n: 'Old mix', mix: { gulls: 0.3 } }], visited: true })));
  await page.reload(); await start(page);
  const old = await page.evaluate(() => ({ b: window.AUDIO.getMode('birds'), lv: window.AUDIO.getLevel('rain'), scene: window.QHAPP.scene.id }));
  assert(old.b === '' && old.lv === 0.4 && old.scene === 'forest-rain', 'old save: ' + JSON.stringify(old));
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  await page.click('#mixChips [data-my]'); await page.waitForTimeout(200);
  assert(await state('gulls') === 'on', 'old mix should play continuous: ' + await state('gulls'));
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('sleep timer: moon in Sounds and Music, fades over the last minute, time left only in panels', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.clock.install();
  await page.goto(BASE + '/'); await start(page);
  await page.evaluate(() => { window._m = []; const o = window.AUDIO.setMaster; window.AUDIO.setMaster = (v) => (window._m.push(+v.toFixed(3)), o(v)); });
  await page.click('[data-panel="sounds"]'); await page.clock.runFor(500);
  await page.click('#panelBody .sleepbtn');
  await page.click('#sleepOpts [data-sleep="15"]');
  assert((await page.textContent('#panelBody [data-sleep-left]')) === 'Stops in 15 min', 'sounds panel time left');
  assert(!(await page.locator('#sleepChip').isVisible()), 'sleep chip shows on the main screen');
  await page.click('[data-panel="music"]'); await page.clock.runFor(500);
  assert((await page.textContent('#panelBody [data-sleep-left]')) === 'Stops in 15 min', 'music panel time left');
  await page.click('[data-panel="settings"]'); await page.clock.runFor(500);
  assert((await page.getAttribute('#panelBody [data-sleep="15"]', 'aria-pressed')) === 'true', 'settings does not show the same timer');
  await page.keyboard.press('Escape');
  await page.clock.runFor(13 * 60e3);
  assert(await page.evaluate(() => window._m.length === 0), 'volume changed before the last minute');
  await page.clock.runFor(2 * 60e3 + 5e3);
  const r = await page.evaluate(() => ({ m: window._m, playing: window.AUDIO.isPlaying() }));
  const fade = r.m.slice(0, -1);
  assert(fade.length >= 50 && fade.every((v, i) => !i || v <= fade[i - 1]), 'no steady fade: ' + r.m.length + ' ' + r.m.slice(-6));
  assert(!r.playing, 'still playing after the timer ended');
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('offline: unsaved sounds are dimmed and cannot switch on; Save all sounds works', async () => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage(); const errors = watch(page, OFFLINE_NOISE);
  await page.goto(BASE + '/'); await swReady(page); await page.reload(); await start(page);
  await page.waitForFunction(async () => (await (await caches.open('qh-audio')).keys()).length >= 3, null, { timeout: 15000 });
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  assert(!(await page.locator('#panelBody .tile.nonet').count()), 'tiles dimmed while online');
  await ctx.setOffline(true); await page.waitForTimeout(500);
  const dim = await page.evaluate(() => ({ owl: document.querySelector('[data-tile=owl]').classList.contains('nonet'), birds: document.querySelector('[data-tile=birds]').classList.contains('nonet'), brown: document.querySelector('[data-tile=brown]').classList.contains('nonet'), label: getComputedStyle(document.querySelector('[data-tile=owl] .net')).display }));
  assert(dim.owl && !dim.birds && !dim.brown && dim.label !== 'none', 'offline tiles: ' + JSON.stringify(dim));
  await page.click('#panelBody [data-tile="owl"]', { force: true }); await page.waitForTimeout(300);
  assert((await page.getAttribute('[data-tile=owl]', 'aria-pressed')) === 'false', 'unsaved sound switched on offline');
  assert((await page.textContent('#toast')).includes('needs a connection'), 'no message for unsaved sound');
  await ctx.setOffline(false); await page.waitForTimeout(300);
  assert(!(await page.locator('#panelBody .tile.nonet').count()), 'tiles still dimmed after coming back online');
  await page.click('[data-panel="settings"]');
  await page.waitForFunction(() => /MB/.test(document.querySelector('#offInfo').textContent), null, { timeout: 10000 });
  const size = await page.textContent('#offInfo');
  const link = await page.evaluate(() => { const a = [...document.querySelectorAll('#panelBody a')].pop(); return [a.textContent, a.href, a.target, a.rel].join('|'); });
  await page.click('#offSave');
  await page.waitForFunction(() => /^Done/.test(document.querySelector('#offInfo').textContent), null, { timeout: 60000 });
  await ctx.setOffline(true); await page.reload(); await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(500);
  const left = await page.locator('#panelBody .tile.nonet').count();
  await page.click('#panelBody [data-tile="owl"]'); await page.waitForTimeout(1500);
  const owlOn = await page.getAttribute('[data-tile=owl]', 'aria-pressed');
  await ctx.close();
  console.log('        size shown:', size);
  assert(link === 'Support Earmuff|https://buymeacoffee.com/JanBlomme|_blank|noopener', 'support link: ' + link);
  assert(left === 0 && owlOn === 'true', `after Save all, offline: ${left} dimmed tiles, owl ${owlOn}`);
  assert(!errors.length, errors.join('\n'));
});

if (ROOT === repo) for (const [w, h] of VIEWPORTS) await check(`screenshots of the new states at ${w}x${h}`, async () => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage(); const errors = watch(page, OFFLINE_NOISE);
  await page.goto(BASE + '/'); await swReady(page); await page.reload(); await start(page);
  await page.waitForFunction(async () => (await (await caches.open('qh-audio')).keys()).length >= 3, null, { timeout: 15000 });
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  await page.click('#panelBody [data-tile="birds"]'); await page.waitForTimeout(300);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-4-sounds-now-and-then.png`) });
  await page.locator('#panelBody .sleepbtn').scrollIntoViewIfNeeded(); await page.click('#panelBody .sleepbtn');
  await page.click('#sleepOpts [data-sleep="30"]'); await page.waitForTimeout(300);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-4-sounds-sleep.png`) });
  await page.click('[data-panel="music"]'); await page.waitForTimeout(500);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-4-music-sleep.png`) });
  await ctx.setOffline(true); await page.click('[data-panel="sounds"]'); await page.waitForTimeout(600);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-4-sounds-offline.png`) });
  await ctx.setOffline(false); await page.click('[data-panel="settings"]');
  await page.waitForFunction(() => /MB/.test(document.querySelector('#offInfo').textContent), null, { timeout: 10000 });
  await page.locator('#offSave').scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-4-settings-offline.png`) });
  await page.locator('#panelBody .credits a[target]').scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-4-settings-support.png`) });
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('share: Copy link puts scene, sounds, levels, modes and music in the URL', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/'); await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  await page.click('#panelBody [data-tile="birds"]');
  await page.click('#shareMix'); await page.waitForTimeout(300);
  await page.locator('#shareMix').scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
  await page.screenshot({ path: join(SHOTS, '1280x720-6-share-copied.png') });
  const url = await page.evaluate(() => navigator.clipboard.readText());
  const msg = await page.textContent('#shareMsg');
  await ctx.close();
  assert(url === BASE + '/#scene=mountain-lake&sounds=birds.32t,wind.14,stream.14&music=lofi.45', 'link: ' + url);
  assert(msg === 'Link copied', 'feedback: ' + msg);
  assert(!errors.length, errors.join('\n'));
});

await check('share: opening a link restores the mix quietly, ignores junk and keeps saved mixes', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  page.on('dialog', (d) => { errors.push('dialog: ' + d.message()); d.dismiss(); });
  await page.goto(BASE + '/');
  await page.evaluate(() => localStorage.setItem('quiet-hours:v2', JSON.stringify({ scene: 'fireplace', mix: { fire: 0.5 }, mixes: [{ n: 'Mine', mix: { cafe: 0.3 } }], visited: true })));
  await page.goto('about:blank');
  await page.goto(BASE + '/#scene=forest-rain&sounds=rain.40,birds.25t,rain2.50,owl.900,wind.abc,waves.0,keyboard.20x&music=jazz.30');
  const intro = await page.textContent('#introText');
  await page.waitForTimeout(500); await page.screenshot({ path: join(SHOTS, '1280x720-6-share-opened.png') });
  const hash = await page.evaluate(() => location.hash);
  await start(page); await page.waitForTimeout(300);
  const r = await page.evaluate(() => ({ scene: window.QHAPP.scene.id, lv: window.AUDIO.levels(), birds: window.AUDIO.getMode('birds'), music: window.QHAPP.st.music, mixes: window.QHAPP.st.mixes.map((m) => m.n) }));
  assert(intro.startsWith('A mix shared with you is ready: light rain, forest birds, owl, in forest rain.'), 'intro: ' + intro);
  assert(hash === '', 'hash left in the address bar: ' + hash);
  assert(r.scene === 'forest-rain', 'scene ' + r.scene);
  assert(JSON.stringify(Object.keys(r.lv).filter((k) => r.lv[k] > 0).sort()) === '["birds","owl","rain"]', 'sounds ' + JSON.stringify(r.lv));
  assert(r.lv.rain === 0.4 && r.lv.birds === 0.25 && r.lv.owl === 1 && r.birds === 't', 'levels/modes ' + JSON.stringify(r.lv) + r.birds);
  assert(r.music.on && r.music.mood === 'jazz' && r.music.vol === 0.3, 'music ' + JSON.stringify(r.music));
  assert(r.mixes.join() === 'Mine', 'saved mixes changed: ' + r.mixes);
  // hostile values do nothing
  await page.goto('about:blank');
  await page.goto(BASE + '/#scene=%3Cscript%3E&sounds=rain.50%22%3E%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E&music=evil.99');
  await page.waitForTimeout(300);
  const bad = await page.evaluate(() => ({ imgs: document.querySelectorAll('img[src="x"]').length, scene: window.QHAPP.scene.id, intro: document.querySelector('#introText').textContent }));
  assert(!bad.imgs && bad.scene === 'forest-rain' && !bad.intro.startsWith('A mix shared'), 'hostile link: ' + JSON.stringify(bad));
  // #about still opens About
  await page.goto('about:blank');
  await page.goto(BASE + '/#about'); await page.waitForTimeout(300);
  assert(await page.evaluate(() => document.querySelector('#about').classList.contains('on')), '#about did not open');
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('share: a link on a scene page, and a link opened while playing', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/night-train/#sounds=rain.30');
  await start(page); await page.waitForTimeout(300);
  let r = await page.evaluate(() => ({ scene: window.QHAPP.scene.id, lv: window.AUDIO.active() }));
  assert(r.scene === 'train' && r.lv.join() === 'rain', 'scene page link: ' + JSON.stringify(r));
  await page.evaluate(() => (location.hash = '#scene=campfire&sounds=fire.50,crickets.20t&music=off'));
  await page.waitForTimeout(1500);
  r = await page.evaluate(() => ({ scene: window.QHAPP.scene.id, lv: window.AUDIO.levels(), cr: window.AUDIO.getMode('crickets'), playing: window.AUDIO.isPlaying(), music: window.AUDIO.music.on, hash: location.hash }));
  await ctx.close();
  assert(r.scene === 'campfire' && r.lv.fire === 0.5 && r.cr === 't' && r.playing && !r.music && r.hash === '', 'live link: ' + JSON.stringify(r));
  assert(!errors.length, errors.join('\n'));
});

await check('search: / opens it, grouped results, mood words, Enter applies, Esc closes, ? shows shortcuts', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/'); await start(page);
  await page.keyboard.press('/'); await page.waitForTimeout(300);
  assert(await page.evaluate(() => document.activeElement.id === 'q' && document.querySelector('#panelTitle').textContent === 'Search'), '/ did not open and focus search');
  const groups = async (q) => { await page.fill('#q', q); await page.waitForTimeout(100); return page.evaluate(() => [...document.querySelectorAll('#qResults .sec')].map((s) => s.querySelector('h3').textContent + ':' + [...s.querySelectorAll('.qres b')].map((b) => b.textContent).join('|'))); };
  const rain = await groups('rain');
  assert(rain[0].startsWith('Sounds:') && rain[0].includes('Light rain') && rain[0].includes('Heavy rain') && rain.some((g) => g.startsWith('Scenes:') && g.includes('Forest rain')) && rain.some((g) => g.startsWith('Mixes:')), 'rain: ' + rain.join(' / '));
  const cafe = await groups('cafe');
  assert(cafe.some((g) => g.includes('Café chatter')) && cafe.some((g) => g.startsWith('Music:') && g.includes('Café piano')), 'cafe without accent: ' + cafe.join(' / '));
  const study = await groups('study');
  assert(study.some((g) => g.includes('Library hush')) && study.some((g) => g.includes('Deep focus')), 'mood word study: ' + study.join(' / '));
  const sleep = await groups('sleep');
  assert(sleep.some((g) => g.startsWith('Music:') && g.includes('Night drift')), 'mood word sleep: ' + sleep.join(' / '));
  assert((await groups('zzqx')).length === 0 && (await page.textContent('#qStatus')).startsWith('Nothing found'), 'no-result message');
  // Enter plays the first result and keeps the panel open
  await page.fill('#q', 'owl'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  assert(await page.evaluate(() => window.AUDIO.getLevel('owl') > 0) && (await page.textContent('#qStatus')) === 'Owl is on', 'Enter on owl');
  // arrows move through results, Enter on a result applies it
  await page.fill('#q', 'night drift'); await page.waitForTimeout(100);
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  assert(await page.evaluate(() => window.QHAPP.st.music.mood === 'sleep' && window.QHAPP.st.music.on), 'arrow + Enter on Night drift');
  await page.fill('#q', 'campfire'); await page.click('#qResults [data-k="scene"]'); await page.waitForTimeout(300);
  assert(await page.evaluate(() => window.QHAPP.scene.id === 'campfire'), 'scene from search');
  await page.fill('#q', 'ocean calm'); await page.click('#qResults [data-k="mix"]'); await page.waitForTimeout(300);
  assert(await page.evaluate(() => window.AUDIO.getLevel('waves') === 0.55), 'mix from search');
  assert(await page.evaluate(() => document.querySelector('#q').getAttribute('aria-label') && document.querySelector('#qStatus').getAttribute('role') === 'status'), 'labels for screen readers');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  assert(await page.evaluate(() => !document.body.classList.contains('panel-open')), 'Esc did not close');
  await page.keyboard.press('?'); await page.waitForTimeout(500);
  const kbd = await page.evaluate(() => { const k = document.querySelector('#kbdSec'), b = document.querySelector('#panelBody').getBoundingClientRect(), r = k.getBoundingClientRect(); return { inView: r.top >= b.top - 2 && r.top < b.bottom, text: k.textContent }; });
  assert(kbd.inView && kbd.text.includes('/Search') && kbd.text.includes('?This list'), '? shortcut list: ' + JSON.stringify(kbd));
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

for (const [w, h] of VIEWPORTS) await check(`search screenshots at ${w}x${h}`, async () => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/'); await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  await page.click('#searchBtn'); await page.waitForTimeout(400);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-5-search-empty.png`) });
  await page.fill('#q', 'rain'); await page.waitForTimeout(300);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-5-search-rain.png`) });
  await page.keyboard.press('Escape'); await page.keyboard.press('?'); await page.waitForTimeout(500);
  await page.screenshot({ path: join(SHOTS, `${w}x${h}-5-shortcuts.png`) });
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('goal starters Study, Deep work, Sleep, Unwind come first, gentle, other mixes kept', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/'); await start(page);
  await page.click('[data-panel="sounds"]'); await page.waitForTimeout(300);
  const names = await page.$$eval('#mixChips [data-pre]', (b) => b.map((x) => x.textContent));
  assert(names.join('|') === 'Study|Deep work|Sleep|Unwind|Exam|Study session|Rainy library|Cozy fire|Night storm|Café corner|Forest walk|Ocean calm|Under water|Sleepy train', 'mixes: ' + names.join('|'));
  const want = { Study: 'lofi', 'Deep work': 'focus', Sleep: 'sleep', Unwind: 'cafe' };
  for (let i = 0; i < 4; i++) {
    await page.click(`#mixChips [data-pre="${i}"]`); await page.waitForTimeout(200);
    const r = await page.evaluate(() => ({ lv: window.AUDIO.levels(), music: window.QHAPP.st.music, chimes: window.AUDIO.getMode('chimes') }));
    const on = Object.values(r.lv).filter((v) => v > 0);
    assert(on.length >= 2 && Math.max(...on) <= 0.35, `${names[i]} levels not gentle: ${JSON.stringify(r.lv)}`);
    assert(r.music.on && r.music.mood === want[names[i]], `${names[i]} music: ${r.music.mood}`);
    if (names[i] === 'Unwind') assert(r.chimes === 't', 'Unwind chimes should be now and then');
  }
  await page.keyboard.press('Escape'); await page.keyboard.press('1'); await page.waitForTimeout(200);
  assert(await page.evaluate(() => window.AUDIO.getLevel('library') === 0.2), 'key 1 should play Study');
  await ctx.close();
  assert(!errors.length, errors.join('\n'));
});

await check('train station: passing train plays now and then and cues the visible train', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errors = watch(page);
  // Count cues even when the scene is rebuilt (which assigns a new QH.stationTrain).
  await page.addInitScript(() => {
    window._cues = 0;
    let fn;
    const QH = (window.QH = window.QH || {});
    Object.defineProperty(QH, 'stationTrain', { configurable: true, get: () => fn, set: (f) => (fn = () => (window._cues++, f())) });
  });
  await page.goto(BASE + '/train-station/');
  await start(page);
  const r0 = await page.evaluate(() => ({ lv: window.AUDIO.getLevel('passtrain'), mode: window.AUDIO.getMode('passtrain') }));
  await page.waitForFunction(() => window._cues > 0, null, { timeout: 15000 });
  await ctx.close();
  assert(r0.lv === 0.42 && r0.mode === 't', 'station default: ' + JSON.stringify(r0));
  assert(!errors.length, errors.join('\n'));
});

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

// Step 11: every clock style in every position, with the timer pill off and on and a panel closed
// and open, at three sizes plus a phone held sideways. Overlaps are found by comparing rectangles.
const CLOCK_STYLES = [['digital', 'classic'], ['digital', 'clean'], ['digital', 'italic'], ['digital', 'stacked'],
  ['analog', 'minimal'], ['analog', 'dots'], ['analog', 'numerals'], ['analog', 'ring']];
const CLOCK_POS = ['tl', 'tc', 'tr', 'c', 'bl', 'br'];
for (const [w, h] of [...VIEWPORTS, [844, 390]]) {
  await check(`clock styles and positions never overlap at ${w}x${h}`, async () => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const page = await ctx.newPage(); const errors = watch(page);
    await page.goto(BASE + '/');
    await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
    // The intro box first: a clock that would cover it hides until the intro is gone.
    const introBad = await page.evaluate(([styles, poses]) => {
      const bad = [], box = (s) => document.querySelector(s).getBoundingClientRect();
      const over = (a, b) => a.width && b.width && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      for (const [type, style] of styles) for (const pos of poses) {
        Object.assign(window.QHAPP.st.set, { clockType: type, [type]: style, clockPos: pos });
        window.QHAPP.applySettings();
        const ck = document.querySelector('#clock');
        if (!ck.classList.contains('nofit') && over(box('#clock'), box('#intro .box'))) bad.push(type + ' ' + style + ' ' + pos);
      }
      return bad;
    }, [CLOCK_STYLES, CLOCK_POS]);
    assert(!introBad.length, 'clock covers the intro: ' + introBad.slice(0, 5).join(', '));
    await start(page);
    const run = () => page.evaluate(([styles, poses]) => {
      const bad = [], hidden = [], app = window.QHAPP;
      const over = (a, b) => a.width && b.width && a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
      const visible = (el) => getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
      for (const panel of [false, true]) {
        panel ? app.openPanel('settings') : app.closePanel();
        for (const [type, style] of styles) for (const pos of poses) {
          Object.assign(app.st.set, { clockType: type, [type]: style, clockPos: pos });
          app.applySettings();
          const ck = document.querySelector('#clock'), c = ck.getBoundingClientRect(), tag = `${type} ${style} ${pos}${panel ? ' +panel' : ''}`;
          if (ck.classList.contains('nofit')) { hidden.push(tag); continue; }
          if (c.left < 0 || c.top < 0 || c.right > innerWidth || c.bottom > innerHeight) bad.push(tag + ' off screen');
          const others = [['bar', document.querySelector('#dock')], ...[...document.querySelectorAll('#chips .chip')].filter(visible).map((e) => ['timer pill', e])];
          if (panel) others.push(['panel', document.querySelector('#panel')]);
          for (const [n, el] of others) if (over(c, el.getBoundingClientRect())) bad.push(tag + ' overlaps the ' + n);
        }
      }
      app.closePanel();
      return { bad, hidden };
    }, [CLOCK_STYLES, CLOCK_POS]);
    const off = await run();
    // Start the focus timer so its pill shows, then check everything again.
    await page.evaluate(() => window.QHAPP.openPanel('focus')); await page.click('#tGo'); await page.evaluate(() => window.QHAPP.closePanel());
    assert(await page.evaluate(() => getComputedStyle(document.querySelector('#timerChip')).display !== 'none'), 'timer pill did not show');
    const on = await run();
    // A toast shown with the clock at top centre must not cover it.
    const toast = await page.evaluate(async () => {
      Object.assign(window.QHAPP.st.set, { clockType: 'digital', digital: 'classic', clockPos: 'tc' });
      window.QHAPP.applySettings(); window.QHAPP.step(1);
      const c = document.querySelector('#clock').getBoundingClientRect(), t = document.querySelector('#toast').getBoundingClientRect();
      return document.querySelector('#clock').classList.contains('nofit') || !(c.left < t.right && t.left < c.right && c.top < t.bottom && t.top < c.bottom);
    });
    await page.screenshot({ path: join(SHOTS, `clock-tc-toast-${w}x${h}.png`) });
    await ctx.close();
    const bad = [...off.bad, ...on.bad];
    assert(!bad.length, bad.length + ' overlaps, e.g. ' + bad.slice(0, 6).join('; '));
    // With no panel open there is always room: the clock may only hide behind an open panel.
    const hiddenClosed = [...off.hidden, ...on.hidden].filter((x) => !x.includes('+panel'));
    assert(!hiddenClosed.length, 'clock hidden with no panel open: ' + hiddenClosed.slice(0, 6).join('; '));
    assert(toast, 'toast covers the clock at top centre');
    assert(!errors.length, errors.join('\n'));
    console.log(`        ${w}x${h}: hidden only behind an open panel in ${[...off.hidden, ...on.hidden].length} of 192 cases`);
  });
}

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
