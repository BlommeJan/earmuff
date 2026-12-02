// Tiny static server that behaves like the Netlify deploy: files as they are,
// Cache-Control from _headers, 404.html for missing paths.
// Usage: node serve.mjs <rootDir> <port>   or   import { serve } from './serve.mjs'
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4' };

// Netlify _headers: "/path/*" lines followed by indented "Name: value" lines.
function headerRules(root) {
  const rules = []; let cur;
  for (const line of readFileSync(join(root, '_headers'), 'utf8').split('\n')) {
    if (/^\//.test(line)) rules.push(cur = { re: new RegExp('^' + line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'), h: {} });
    else if (cur && /^\s+\S+:/.test(line)) { const [k, ...v] = line.trim().split(':'); cur.h[k] = v.join(':').trim(); }
  }
  return rules;
}

// Netlify _redirects, only the forced "404!" rules Earmuff uses.
function hidden(root) {
  try { return readFileSync(join(root, '_redirects'), 'utf8').split('\n').filter((l) => / 404!$/.test(l.trim()))
    .map((l) => new RegExp('^' + l.trim().split(/\s+/)[0].replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$')); }
  catch { return []; }
}

export function serve(root, port) {
  const rules = headerRules(root), hide = hidden(root);
  const server = createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = normalize(join(root, path));
    if (!file.startsWith(normalize(root))) { res.writeHead(403); return res.end(); }
    let status = 200;
    try {
      if (hide.some((re) => re.test(path))) throw 0;
      if (statSync(file).isDirectory()) { file = join(file, 'index.html'); path = path.replace(/\/?$/, '/index.html'); }
      statSync(file);
    }
    catch { status = 404; file = join(root, '404.html'); path = '/404.html'; }
    const body = readFileSync(file);
    const headers = { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Content-Length': body.length };
    for (const r of rules) if (r.re.test(path)) Object.assign(headers, r.h);
    res.writeHead(status, headers);
    res.end(req.method === 'HEAD' ? undefined : body);
  });
  return new Promise((ok) => server.listen(port, '127.0.0.1', () => ok(server)));
}

if (process.argv[1] && process.argv[1].endsWith('serve.mjs')) {
  const [root = '..', port = '8080'] = process.argv.slice(2);
  serve(root, +port).then(() => console.log(`serving ${root} on http://localhost:${port}`));
}
