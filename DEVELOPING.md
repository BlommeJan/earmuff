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
- **Group D (steps 8, 9, 10): first pass committed on `step-9-scenes` (1060b57) and merged into `dev`.**
  - Step 8: 11 CC0 sounds from Freesound: tinroof, umbrella, snowsteps (now and then), cicadas, blizzard, hotspring, pencil, espresso (now and then), fan, dryer, passtrain (three-state). Made from the public preview MP3s with `tools/make-sound.mjs` (loops crossfaded, loudness matched, 48 kbps, 32 kHz mono). Credited in Settings > About, README and humans.txt.
  - Tests: Chrome's audio focus is turned off in the test browser (`--disable-features=AudioFocusEnforcement,MediaSessionService`); otherwise Chrome pauses one test page when another plays.
- **Earmuff 2.0 round 2 (the user's second brief: redo 2 scenes, 7 new scenes, 4 moods).** Rules: one item at a time, show it, wait for approval; scenes are shown as the compare sheet, music as a clip beside the closest original; keep the old version until the new one is approved.
  1. Train station redrawn at late dusk (deep blue sky, warm canopy lamps and pools, lit shelter and windows, warm waiting-room light reflected in the glass, natural people, lit passing train timed to the passtrain sound). **Approved by the user.** Branch `step-9-station-dusk`.
  After item 1 the user said to continue with all remaining items and present them together. All of the following are drawn or composed, in the working tree on `step-9-station-dusk`, **not committed and waiting for the user's review**. Comparison sheets and clips: `tests/screenshots/round2/` (git-ignored). Each scene was also saved as a git tree (no commit) so it can become its own commit.
  2. Snowy forest walk redone at golden late afternoon (three tree depths, warm fog, a trodden path, snow banks round the trunks; footsteps in snow now and then).
  3. Greenhouse in the rain (Rain group; lamp among plants, rain on the panes, a blurred cottage outside).
  4. Mountain hut (Indoors; log room, candle and fire light, pink dusk peaks in the window; music Snowfall).
  5. Harbour at dawn (Water; pink-blue sky, hill town, boats with reflections, jetty and lantern).
  6. Attic in a storm (Rain; round window under sloping rafters, rain and rare lightning, lamp, candle and cat; music Library strings).
  7. Autumn porch (Nature; golden back-lit porch, rocking chair with blanket, tea, pumpkins, sun stripes through the railing, falling leaves).
  8. Hot spring at night (Water; rock-lined pool in snow, stone lantern, rising steam, stars, owl now and then).
  9. Rooftop at dusk (Sky; graded dusk sky, string lights, a skyline whose windows switch on one by one over five minutes; music Midnight synth).
  10. Snowfall music redone (felt piano rolling the chords, warm bass, soft pad, music box, hushed brush and kick mid-form). The old version is in commit 1060b57 and as `round2/music/10a-snowfall-OLD.m4a`.
  11. Warm guitar: composed (2026-12-04), waiting for the user's ear. The user approved the download and the raw tone. `audio/guitar.mp3` (249 KB, 13 notes E2 to E5 a minor third apart, from the FreePats Spanish classical guitar, CC0, levelled to equal peaks, made with `tools/make-sound.mjs ... shots`); its `QH_AUDIO_META.guitar` entry has `notes` (MIDI) beside `segs`. The mood loads it only when it starts (`samples: "guitar"`); "Save all sounds" includes it because it lists every `QH_AUDIO_META` file. Voice `gtr` picks the nearest note and re-pitches by at most 1.5 semitones; comp `fingerpick` (thumb bass, finger pattern, skips, timing and loudness drift, a slow roll every 8 bars). Credited in About, README, humans.txt and llms-full.txt. Mapped to Autumn porch. If the file cannot load the mood stays silent.
  12. Library strings (synthesized quartet: cello root and fifth, inner voices, sparse first violin; no percussion). If the user finds it fake, look for CC0 string samples (VCSL has none).
  13. Midnight synth (soft synthwave: pad, filtered arpeggio that comes and goes, pulsing bass, soft kick and snare, lead with late vibrato).
  - Also: README gallery shows all nine round 2 scenes; `tools/build.mjs` now counts scenes (not sounds) in README's "There are N of them" under Find your spot, and keeps the badge alt texts in step.
  - Next: the user reviews sheets and clips; then guitar; then one commit per approved item.
  - Committed (with the user's approval to commit to dev, 2026-12-04, review of the art and music still to come): one commit per item on `step-9-station-dusk`, fast-forwarded into `dev`. Not on master.
- **Group E (step 11): clock styles and position. Done on `step-11-clock-styles` (from `dev`), not committed, waiting for the user's approval.**
  - Settings › Appearance (the clock switches moved there from On screen): Always show the clock, Show the date, 24-hour clock (digital only, hidden for analog), Clock (Digital, Analog), Clock style (Classic default, Clean, Italic, Stacked; or analog Minimal, Dots, Numerals, Ring as inline SVG without a second hand), Clock position (Top left default, Top centre, Top right, Centre, Bottom left, Bottom right). Saved as `set.clockType`, `set.digital`, `set.analog`, `set.clockPos`; unknown saved values fall back to the defaults.
  - `clockPlace()` in `src/earmuff.src.js` positions `#clock` with a transform inside the free space (safe areas, above the bar, beside or above an open panel, clear of the intro box). It shrinks the clock down to 55 % if needed and hides it only when nothing fits (on phones, behind a tall open panel). A timer pill sharing the clock's corner moves below it; a toast that would cover the clock shows below it. The default (Classic, top left) sits exactly where it did before.
  - Test: "clock styles and positions never overlap" checks all 8 styles x 6 positions, timer off and on, panel closed and open, at 1440x900, 1280x600, 390x844 and 844x390 by comparing rectangles, plus the intro box and a toast. `QHAPP.applySettings()` exists for it.
- **Exam environment (the user's request of 2026-12-04), in progress on `dev`, not committed.**
  - Scenes Classroom (`classroom`) and Exam hall (`examhall`) are drawn (Indoors, after Library nook), with pages, images and sitemap entries; waiting for the user's review. Classroom: a seat in the middle of the room, second row; sun from tall windows on the left; a live wall clock. Exam hall: a seat in the left block on the aisle; tiered rows to a low stage; an invigilator walks along the front now and then (`ehWalker`).
  - Sounds (user approved the raw recordings, 2026-12-04): `roomtone` "Quiet classroom" (loop), and now and then `cough` "Coughs" (9 coughs), `pendrop` "Pen drop" (2), `steps` "Footsteps" (2 walks), `chair` "Chair creak" (5). Made from the CC0 Freesound previews with `tools/make-sound.mjs` (pieces levelled to equal peaks, short fades); 528 KB in all; icons school, head-side-cough, pen, person-walking, chair. Credited in About, README and humans.txt. The "Exam" mix is fifth in the mixes (after the goal starters), so number keys 5 to 9 moved one place. Both scenes start with these sounds.
  - Sounds panel: the grid is split into labelled groups (`SOUND_GROUPS` in the source: Rain; Wind and fire; Wildlife; Rivers and sea; Under water; Café and study; Exam room; At home; Travel; Noise). A category chip shows only its groups. The panel test now counts rows of tiles in view, not tiles, because a group's last row can be short. Not committed, waiting for approval.
  - `tests/screenshots/listen/index.html`: a page to hear every sound and music mood and see every scene, split into v1 (master) and v2 (dev).

Known, not fixed (outside step 0): the About card's "How to use it" still says the café scene is where you start, but new visitors now start on Mountain lake.
