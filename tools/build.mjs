// Earmuff build. Run from the repo root: node tools/build.mjs
// 1. Minifies src/earmuff.src.js into js/earmuff.js.
// 2. Builds index.html, 404.html and every scene page (<slug>/index.html) from src/page.html and src/pages.json.
// 3. Versions the js/css URLs in the pages and in sw.js by content hash, so a new page never runs old cached code.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildSync } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = root;
buildSync({ entryPoints: [join(root, 'src/earmuff.src.js')], outfile: join(root, 'js/earmuff.js'), minify: true, legalComments: 'inline', logLevel: 'warning' });
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const jsv = hash(readFileSync(join(root, 'js/earmuff.js'))), cssv = hash(readFileSync(join(root, 'css/earmuff.css')));
const swPath = join(root, 'sw.js');
writeFileSync(swPath, readFileSync(swPath, 'utf8')
  .replace(/const V = 'qh-\w+'/, `const V = 'qh-${hash(jsv + cssv)}'`)
  .replace(/"css\/earmuff\.css[^"]*"/, `"css/earmuff.css?v=${cssv}"`)
  .replace(/"js\/earmuff\.js[^"]*"/, `"js/earmuff.js?v=${jsv}"`));
const SITE = 'https://earmuff.xyz/';
const tpl = readFileSync(join(root, 'src/page.html'), 'utf8');
const data = JSON.parse(readFileSync(join(root, 'src/pages.json'), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const soundCount = data.soundGroups.reduce((n, g) => n + g.sounds.length, 0);
const soundsList = '<ul>' + data.soundGroups.map((g) => `<li><strong>${g.name}:</strong> ${g.sounds.join(', ')}</li>`).join('') + '</ul>';
// Scene links grouped; the current scene (if any) is plain text.
const scenesList = (base, current) => '<ul>' + data.groups.map((g) => `<li><strong>${g}:</strong> ` +
  data.scenes.filter((s) => s.group === g).map((s) => s.slug === current ? esc(s.name) : `<a href="${base}${s.slug}/">${esc(s.name)}</a>`).join(', ') + '</li>').join('') + '</ul>';
const homeAbout = (base) => [data.home.aboutIntro,
  `<h3>${soundCount} sounds you can mix</h3>${soundsList}`, data.home.music,
  `<h3>${data.scenes.length} scenes</h3>${scenesList(base)}`].join('\n');

function render(v) {
  const html = tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    if (!(k in v)) throw new Error('missing ' + k);
    return v[k];
  });
  // Drop the line a blank aboutEnd leaves behind.
  return html.replace('\n\n</article></div>', '\n</article></div>');
}
function write(file, html) {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), html);
}

const home = { jsv, cssv, attrs: '', description: esc(data.home.description), title: esc(data.home.title), robots: 'index, follow, max-image-preview:large',
  url: SITE, image: SITE + 'og/default.jpg', imageAlt: esc(data.home.imageAlt), ldPrefix: '', introText: data.home.introText, aboutEnd: '' };
write('index.html', render({ ...home, base: '', about: homeAbout('') }));
write('404.html', render({ ...home, base: '/', about: homeAbout('/'), title: esc(data.notFound.title + ' | Earmuff'),
  robots: 'noindex, follow', imageAlt: 'Earmuff', introText: data.notFound.introText }));

for (const s of data.scenes) {
  const url = SITE + s.slug + '/', image = SITE + 'og/' + s.slug + '.jpg';
  const ld = [{ '@type': 'WebPage', '@id': url, url, name: s.title, description: s.description, inLanguage: 'en',
    isPartOf: { '@id': SITE + '#site' }, about: { '@id': SITE + '#app' }, primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 } },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Earmuff', item: SITE },
    { '@type': 'ListItem', position: 2, name: s.name, item: url }] }];
  write(s.slug + '/index.html', render({ ...home, base: '../', attrs: ` data-scene="${esc(s.id)}" data-line="${esc(s.line)}"`,
    description: esc(s.description), title: esc(s.title + ' | Earmuff'), url, image, imageAlt: esc(`Earmuff: ${s.name}. ${s.line}.`),
    ldPrefix: JSON.stringify(ld).slice(1, -1) + ',',
    about: [`<h2>${esc(s.name)}</h2>`, `<p>${s.text}</p>`,
      `<p>This scene starts with ${s.starts}. Open <em>Sounds</em> to change the mix, add lo-fi music, or switch on the Pomodoro focus timer.</p>`,
      `<h3>More places to study</h3>${scenesList('../', s.slug)}`, `<h3>All sounds</h3>${soundsList}`].join('\n'),
    aboutEnd: '<p><a href="../">Earmuff home</a></p>' }));
}
console.log(`built index.html, 404.html and ${data.scenes.length} scene pages`);

// Keep the text files in step with src/pages.json: scene and sound counts, and one entry per scene
// in llms.txt and llms-full.txt (a new scene goes right after the scene before it in the list).
const edit = (file, fn) => {
  const path = join(root, file), before = readFileSync(path, 'utf8'), after = fn(before);
  if (after !== before) writeFileSync(path, after);
};
const counted = (t) => t
  .replace(/\b\d+( living scenes| animated scenes)/g, `${data.scenes.length}$1`)
  .replace(/badge\/scenes-\d+-/g, `badge/scenes-${data.scenes.length}-`)
  .replace(/\b\d+( mixable ambient sounds)/g, `${soundCount}$1`)
  .replace(/badge\/sounds-\d+-/g, `badge/sounds-${soundCount}-`)
  .replace(/alt="\d+ scenes"/g, `alt="${data.scenes.length} scenes"`)
  .replace(/alt="\d+ sounds"/g, `alt="${soundCount} sounds"`)
  // README: the first "There are N of them" counts scenes (Find your spot), the second sounds.
  .replace(/(drift past in the deep sea\. There are )\d+( of them)/g, `$1${data.scenes.length}$2`)
  .replace(/(mixed your way\.\*\* There are )\d+( of them)/g, `$1${soundCount}$2`);
for (const f of ['README.md', 'llms.txt', 'llms-full.txt', 'manifest.webmanifest', 'src/page.html', 'src/pages.json']) edit(f, counted);
const plainText = (s) => s.replace(/<[^>]+>/g, '');
edit('llms.txt', (t) => {
  data.scenes.forEach((s, i) => {
    const url = SITE + s.slug + '/';
    if (t.includes('](' + url + ')')) return;
    const prev = SITE + data.scenes[i - 1].slug + '/', at = t.indexOf('\n', t.indexOf('](' + prev + ')')) + 1;
    t = t.slice(0, at) + `- [${s.name}](${url}): ${s.description}\n` + t.slice(at);
  });
  return t;
});
edit('llms-full.txt', (t) => {
  data.scenes.forEach((s, i) => {
    const url = 'URL: ' + SITE + s.slug + '/';
    if (t.includes(url + '\n')) return;
    const prev = 'URL: ' + SITE + data.scenes[i - 1].slug + '/\n', p = t.indexOf(prev), next = t.indexOf('\n### ', p);
    t = t.slice(0, next + 1) + `### ${s.name} (${s.group})\n\n${url}\n\n${plainText(s.text)} Starts with: ${s.starts}.\n\n` + t.slice(next + 1);
  });
  return t;
});
