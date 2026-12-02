// Turns a 32 kHz mono 16-bit WAV into an Earmuff sound file (audio/<id>.mp3, 48 kbps) and prints its
// QH_AUDIO_META entry. Make the WAV first: afconvert -f WAVE -d LEI16@32000 -c 1 source.mp3 source.wav
//   Loop:  node make-sound.mjs in.wav out.mp3 loop --from 10 --len 24 [--db -24] [--shots 12:20,40:8]
//          A seamless loop of --len seconds starting at --from, with 0.25 s of wrapped padding each side.
//          --shots (times in the source) also lets it play now and then from the same file.
//          --soft rounds off sharp peaks instead of lowering the whole sound for them.
//   Shots: node make-sound.mjs in.wav out.mp3 shots --segs 4:10,25.5:5 [--db -26]
//          The chosen pieces, joined with 0.3 s of silence, for sounds that only play now and then.
import { readFileSync, writeFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { createRequire } from 'node:module';
// lamejs's Node entry point is broken (MPEGMode is not defined); its standalone build works.
const lameCtx = createContext({});
runInContext(readFileSync(createRequire(import.meta.url).resolve('lamejs/lame.min.js'), 'utf8'), lameCtx);
const lamejs = lameCtx.lamejs;

const [input, output, mode, ...rest] = process.argv.slice(2);
const opt = {};
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '')] = rest[i + 1];
const SR = 32000, PAD = 0.25, XF = 1.0;

function readWav(file) {
  const b = readFileSync(file);
  let p = 12, data = null, fmt = null;
  while (p < b.length) {
    const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === 'fmt ') fmt = { ch: b.readUInt16LE(p + 10), sr: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) };
    if (id === 'data') data = b.subarray(p + 8, p + 8 + size);
    p += 8 + size + (size % 2);
  }
  if (!fmt || fmt.ch !== 1 || fmt.sr !== SR || fmt.bits !== 16) throw new Error('need 32 kHz mono 16-bit WAV');
  const out = new Float32Array(data.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = data.readInt16LE(2 * i) / 32768;
  return out;
}
const rmsDb = (a) => { let s = 0; for (const v of a) s += v * v; return 10 * Math.log10(s / a.length + 1e-12); };
const peak = (a) => a.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
const parsePairs = (s) => s.split(',').map((x) => x.split(':').map(Number));

const src = readWav(input);
let out, meta;
if (mode === 'loop') {
  const from = Math.round(+opt.from * SR), L = Math.round(+opt.len * SR), P = Math.round(PAD * SR), C = Math.round(XF * SR);
  if (from < C || from + L > src.length) throw new Error('loop does not fit in the source');
  // Body: the last second crossfades (equal power) into what comes just before the start, so the seam is smooth.
  const body = new Float32Array(L);
  for (let i = 0; i < L; i++) {
    const k = i - (L - C);
    body[i] = k < 0 ? src[from + i] : src[from + i] * Math.cos((k / C) * Math.PI / 2) + src[from + i - L] * Math.sin((k / C) * Math.PI / 2);
  }
  out = new Float32Array(L + 2 * P);
  out.set(body.subarray(L - P), 0);
  out.set(body, P);
  out.set(body.subarray(0, P), P + L);
  meta = { mode: 'loop', pad: PAD, len: +opt.len };
  if (opt.shots) meta.shots = parsePairs(opt.shots).map(([t, d]) => [+(t - +opt.from + PAD).toFixed(2), d]);
} else if (mode === 'shots') {
  const gap = Math.round(0.3 * SR), parts = parsePairs(opt.segs);
  const len = parts.reduce((n, [, d]) => n + Math.round(d * SR) + gap, 0);
  out = new Float32Array(len);
  meta = { mode: 'shots', segs: [] };
  let at = 0;
  for (const [t, d] of parts) {
    const a = Math.round(t * SR), n = Math.round(d * SR), f = Math.round(0.04 * SR);
    for (let i = 0; i < n; i++) out[at + i] = src[a + i] * Math.min(1, i / f, (n - i) / f);
    meta.segs.push([+(at / SR).toFixed(2), d]);
    at += n + gap;
  }
} else throw new Error('mode is loop or shots');

// Loudness: aim for --db (RMS of the sounding parts), but keep peaks at or below -1 dBFS.
const target = +(opt.db || -24);
const sounding = out.filter((v, i) => mode !== 'shots' || Math.abs(v) > 1e-4);
let gain = Math.pow(10, (target - rmsDb(sounding)) / 20);
// --soft rounds off sharp transients (raindrops on fabric) instead of turning the whole sound down for them.
const soft = 'soft' in opt;
if (!soft) gain = Math.min(gain, 0.891 / peak(out));
const shape = (v) => (soft ? 0.891 * Math.tanh((v * gain) / 0.891) : v * gain);
const pcm = new Int16Array(out.length);
for (let i = 0; i < out.length; i++) pcm[i] = Math.max(-32767, Math.min(32767, Math.round(shape(out[i]) * 32767)));

const enc = new lamejs.Mp3Encoder(1, SR, 48), chunks = [];
for (let i = 0; i < pcm.length; i += 1152) {
  const c = enc.encodeBuffer(pcm.subarray(i, i + 1152));
  if (c.length) chunks.push(Buffer.from(c));
}
chunks.push(Buffer.from(enc.flush()));
writeFileSync(output, Buffer.concat(chunks));
meta.sr = SR;
meta.n = out.length;
const reached = rmsDb(Array.from(sounding, shape));
console.log(JSON.stringify({ file: output, bytes: Buffer.concat(chunks).length, rmsDb: +reached.toFixed(1), meta }));
