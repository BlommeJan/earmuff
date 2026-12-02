# Developing Earmuff

Earmuff is a static site. Everything in the repo root is served as it is (Netlify). Pushing to `master` deploys to earmuff.xyz right away.

## Branches

- `master`: live site. Push only with explicit approval.
- `dev`: integration branch. Feature branches are merged into it.
- `step-N-<name>`: one branch per roadmap step, cut from `dev`. Kept after merging.

## Layout

| Path | What |
|---|---|
| `src/earmuff.src.js` | Readable source of the app, with section comments. Edit this, never `js/earmuff.js`. |
| `src/page.html` | The one HTML template for `index.html`, `404.html` and every scene page. |
| `src/pages.json` | Scene list (slug, id, group, name, line, title, description, about text, starting sounds), sound list for the About card, home and 404 text. |
| `tools/build.mjs` | The build (see below). |
| `tests/` | Playwright tests and a static server that applies `_headers` and `_redirects` like Netlify. |
| `_redirects` | Answers 404 for `src/`, `tools/`, `tests/` and this file, so dev files are not part of the live site (same rule in `.htaccess`). |
| `js/earmuff.js`, `*/index.html`, `index.html`, `404.html` | Build output. Committed, because the site is served as it is. |

## Build

```bash
cd tools && npm install && npm run build
```

`tools/build.mjs`:
1. minifies `src/earmuff.src.js` into `js/earmuff.js` (esbuild);
2. writes `index.html`, `404.html` and `<slug>/index.html` for every scene from `src/page.html` + `src/pages.json`;
3. puts content hashes on the js/css URLs (`js/earmuff.js?v=…`) in every page and in `sw.js` (`SHELL` and the cache name `V`).

Always run the build after changing `src/`, `css/earmuff.css` or `sw.js`, and commit the output with the source.

Why the hashes: `_headers` caches `/js/*` and `/css/*` for 30 days. Without a versioned URL, new HTML could run old JS from the HTTP cache. `sw.js` also fetches the shell with `cache: 'reload'` for the same reason.

To reformat the source after editing: `cd tools && npm run format`.

## Test

```bash
cd tests && npm install && npm test
```

Uses the installed Google Chrome (`channel: 'chrome'`); no browser download (`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install` if it tries). It covers: console errors on every panel at 1440x900, 1280x600, 390x844; every sound tile; every audio file decodes; Mountain lake as the default scene; every scene page draws its scene; sitemap and og image URLs; the 404 page; offline reload with played vs unplayed sounds; and an update from `origin/master` to the working tree on the same origin (new JS runs, new service worker cache, saved mix kept).

Screenshots go to `tests/screenshots/<label>/` (git-ignored). For a before/after, test the deployed version too:

```bash
git archive origin/master | tar -x -C /tmp/earmuff-before
```

```bash
cd tests && node run.mjs --root /tmp/earmuff-before --label before
```

Not covered: real iPhone Safari, and how anything sounds.

## Add a scene

1. In `src/earmuff.src.js`, add an entry to `QH.SCENES` (section "Scenes"): `{id, name, group, accent, music, sounds, layers}`. Reuse existing layers where possible; new layer painters go in the matching layer section.
2. Add the scene to `src/pages.json` `scenes`, in its group's position (`slug` is the URL, `id` the internal id).
3. Add `og/<slug>.jpg` (1200x630), a sitemap entry in `sitemap.xml`, a README thumbnail in `readme/scenes/`.
4. Update the counts (see below), run the build, run the tests.

## Add a sound

1. Only CC0 or equivalent recordings. Credit them in Settings > About (in `src/earmuff.src.js`), `README.md` and `humans.txt`.
2. Audio: `audio/<id>.mp3`, 32 kHz mono, matched in length, loop padding and loudness to the existing files. Add its entry to `window.QH_AUDIO_META` (top of the source): `mode: "loop"` with `pad`/`len`, or `mode: "shots"` with `segs`.
3. Add it to the sounds list (section "Sounds list"): `{id, n, c, i, g}`. A new icon must also go into the SVG sprite in `src/page.html`.
   - `every: [min, max]`: the sound only plays now and then (two-state: now and then, off). Its file is `mode: "shots"`.
   - `nt: [min, max]`: a three-state sound (continuous, now and then, off). Its loop entry in `QH_AUDIO_META` also needs `shots: [[start, duration], ...]`, slices cut at quiet gaps. To make them: `afconvert -f WAVE -d LEI16 audio/<id>.mp3 <id>.wav`, then find quiet gaps in the RMS envelope (20 ms frames). Listen to every slice before shipping.
   - Modes live in state as `modes: {id: "t"}` (only "now and then" is stored). Scenes and mixes may carry `modes` too; no `modes` means each sound's default (continuous).
4. Add its name to `soundGroups` in `src/pages.json`, update the counts, build, test.

## Icons

Icons are Font Awesome Free (CC BY 4.0), as inline `<symbol id="i-<name>">` entries in the sprite in `src/page.html`. To add one, copy the `viewBox` and path from `tools/node_modules/@fortawesome/fontawesome-free/svgs/solid/<name>.svg` (installed with `cd tools && npm install`) into a new symbol, then build. Use it in the source with `o("<name>")`.

## Share links

`#scene=<scene id>&sounds=<id>.<level 0-100>[t],...&music=<mood id>.<volume 0-100>|off`, for example `#scene=mountain-lake&sounds=birds.32t,wind.14&music=lofi.45` (`t` = now and then). Opening one is untrusted input: unknown ids and malformed parts are ignored, numbers are clamped, a link with no valid part changes nothing. It replaces the current mix only, never saved mixes, then the hash is removed from the address bar. `#about` keeps opening About.

## Counts

When the number of scenes, sounds or music moods changes, update: `README.md`, the About text, `llms.txt`, `llms-full.txt`, `manifest.webmanifest`, the descriptions and JSON-LD feature list in `src/page.html` / `src/pages.json`. The "N sounds" and "N scenes" headings in the About card are counted by the build.

## Status

- **Step 0 (foundation): done, committed on `step-0-foundation` and merged into `dev`. Not on master (not deployed).** Readable source and build, page generator (output was byte-identical to the old pages before the cache fix), cache fix, tests, About link in brand amber.
- **Group B (steps 1, 4, 5, 6): done. One commit per step on `step-1-sounds-panel`, `step-4-three-state-sounds`, `step-5-sleep-timer`, `step-6-honest-offline`, merged into `dev`. Not on master (not deployed).** The step 1 to 5 commits carry their code; all new tests are in the step 6 commit.
  - Step 1: Sounds panel, in this order since the user's review: Volume, one-line "Playing" strip (Edit levels folds the per-sound sliders open, closed by default), Mixes row, icon actions, categories, sound grid. On opening: 9 tiles at 1440x900, 9 on a 390x844 phone, the grid starts in view at 1280x600 (the brief's "first ~12 tiles" gave way to mixes and actions on top). On phones the open panel keeps a 14 px gap above the bottom bar.
  - Step 4: three-state sounds (now-and-then tiles: dashed outline and a light gray "now and then" label above the name (the "~" badge was dropped on request); gulls, birds, frogs, crickets, chimes, cat, drips, boat, keyboard), 61 slices in `QH_AUDIO_META` `shots`. Slices to veto by ear: `tests/slices/index.html` (git-ignored, rebuild from the shots list if needed).
  - Step 5: moon action in Sounds and Music sharing "Stop all sound after"; fades over the last minute; the main-screen sleep chip is no longer shown (time left only in panels).
  - Step 6: offline tiles dimmed with "Needs a connection"; Settings › Offline › Save all sounds for offline (real size from Content-Length). "Support Earmuff" link at the end of Settings › About and the README.
- **Group C (steps 2, 3, 7): done. One commit per step on `step-2-share-link`, `step-3-search`, `step-7-goal-starters`, then the review tweaks on `sounds-panel-order`; all merged into `dev`. Not on master (not deployed).**
  - Step 2: Copy link (link icon in the Sounds actions row) and opening links, see "Share links". Opening a link shows "A mix shared with you is ready: …" on the start screen, no popup.
  - Step 3: Search: "/" or the magnifier in every panel header opens a Search view; grouped results (the group with the best match first), mood words (study, sleep, cozy, relax…), Enter plays the first, arrows move, Esc closes. "?" opens Settings at the Keyboard list, which now lists / and ?.
  - Step 7: goal starters Study, Deep work, Sleep, Unwind are the first four mixes (each with a music mood; Unwind has chimes now and then). The old "Deep work" mix (brown 45 %, rain 22 %) became the gentler starter; the other mixes are unchanged. Keys 1 to 9 follow the new order.
- **Group D (steps 8, 9, 10): in progress on `step-9-scenes`, not committed.**
  - Step 8: 11 CC0 sounds from Freesound added (approved by the user): tinroof, umbrella, snowsteps (now and then), cicadas, blizzard, hotspring, pencil, espresso (now and then), fan, dryer, passtrain (three-state). Made from the public preview MP3s with `tools/make-sound.mjs` (loops crossfaded, loudness matched, 48 kbps, 32 kHz mono). Credited in Settings > About, README and humans.txt. Listen page: `tests/screenshots/listen-new-sounds.html` (git-ignored). Waiting for the user's ears.
  - Tests: Chrome's audio focus is turned off in the test browser (`--disable-features=AudioFocusEnforcement,MediaSessionService`); otherwise Chrome pauses one test page when another plays.
  - Step 9: Train station (`train-station`, id `station`) built from the user's photo, waiting for feedback. The user will do a polish pass after more scenes exist. Its default sounds are light rain and distant city until the passing-train sound lands; then it gets passing train in "now and then". `QH.stationTrain()` starts a visible pass, ready to be called when the sound plays. Page, sitemap, og image, README thumbnail and counts are done (`tests/make-images.mjs <slug>` makes the images; the build keeps counts and llms entries in sync).
  - Step 9: Snowy forest walk (`snowy-forest-walk`, id `snow-walk`, Nature) built from shared painters plus `trail` and `snowShade` (section "More scene layers"), waiting for the user's batch polish.
  - Step 10: Snowfall approved by ear ("okay"). Warm guitar was tried (synthesized plucked string) and removed: the user found it awful. Do not try a synthesized guitar again. Library strings and Midnight synth are on hold.
- **On hold by the user:** the other seven scenes (Greenhouse in the rain, Mountain hut, Harbour at dawn, Attic in a storm, Autumn porch, Hot spring at night, Rooftop at dusk), the two remaining moods, and the polish pass on Train station and Snowy forest walk. Do not start them until the user asks.
- Remaining after that: step 11.

Known, not fixed (outside step 0): the About card's "How to use it" still says the café scene is where you start, but new visitors now start on Mountain lake.
