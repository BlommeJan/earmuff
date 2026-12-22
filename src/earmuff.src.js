/*! Earmuff. Icons: Font Awesome Free (CC BY 4.0). Fonts: SIL OFL 1.1. */
// == Audio file metadata: one entry per audio/<id>.mp3. mode loop = seamless loop with pad seconds of crossfade; mode shots = segs[] played now and then.
((window.QH_AUDIO_META = {
  // Added in Earmuff 2.0 (CC0 recordings from Freesound, credited in Settings > About).
  tinroof: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  umbrella: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  snowsteps: {
    mode: "shots",
    segs: [
      [0, 10],
      [10.3, 5],
      [15.6, 5],
      [20.9, 9],
      [30.2, 9],
    ],
    sr: 32000,
    n: 1264000,
  },
  cicadas: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  // Exam sounds (CC0 from Freesound, credited in Settings > About): a classroom room tone, and coughs,
  // pen drops, footsteps and a chair played now and then. Pieces levelled to equal peaks.
  roomtone: { mode: "loop", pad: 0.25, len: 28, sr: 32000, n: 912000 },
  cough: {
    mode: "shots",
    segs: [
      [0, 0.898],
      [1.2, 0.87],
      [2.37, 1.73],
      [4.4, 0.91],
      [5.61, 0.85],
      [6.76, 0.83],
      [7.89, 2.13],
      [10.32, 1.81],
      [12.43, 0.87],
    ],
    sr: 32000,
    n: 435136,
  },
  pendrop: {
    mode: "shots",
    segs: [
      [0, 2.39],
      [2.69, 2.2],
    ],
    sr: 32000,
    n: 166080,
  },
  steps: {
    mode: "shots",
    segs: [
      [0, 18.15],
      [18.45, 10.05],
    ],
    sr: 32000,
    n: 921600,
  },
  chair: {
    mode: "shots",
    segs: [
      [0, 2.73],
      [3.03, 2.77],
      [6.1, 2.35],
      [8.75, 1.07],
      [10.12, 1.25],
    ],
    sr: 32000,
    n: 373440,
  },
  // Warm guitar music: 13 single notes (MIDI pitch in notes[], same order as segs) from the FreePats
  // Spanish classical guitar (CC0), levelled to equal peaks. Loaded only when that mood plays.
  guitar: {
    mode: "shots",
    notes: [40, 43, 47, 50, 53, 56, 59, 62, 65, 67, 70, 73, 76],
    segs: [
      [0, 3.6],
      [3.9, 3.6],
      [7.8, 3.6],
      [11.7, 3.6],
      [15.6, 3.6],
      [19.5, 3.339],
      [23.14, 2.263],
      [25.7, 3.058],
      [29.06, 3.11],
      [32.47, 2.379],
      [35.15, 2.367],
      [37.82, 1.747],
      [39.86, 1.327],
    ],
    sr: 32000,
    n: 1327680,
  },
  blizzard: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  hotspring: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  pencil: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  espresso: {
    mode: "shots",
    segs: [
      [0, 22],
      [22.3, 4.5],
      [27.1, 7],
      [34.4, 4],
    ],
    sr: 32000,
    n: 1238400,
  },
  fan: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  dryer: { mode: "loop", pad: 0.25, len: 24, sr: 32000, n: 784000 },
  passtrain: {
    mode: "loop",
    pad: 0.25,
    len: 46,
    shots: [[17.25, 27]],
    sr: 32000,
    n: 1488000,
  },
  rain: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  heavyrain: { mode: "loop", pad: 0.25, len: 17, sr: 32e3, n: 56e4 },
  window: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  tent: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  wind: { mode: "loop", pad: 0.25, len: 26, sr: 32e3, n: 848e3 },
  trees: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  birds: {
    mode: "loop",
    pad: 0.25,
    len: 32,
    sr: 32e3,
    n: 104e4,
    shots: [
      [0.44, 1.44],
      [3.86, 1.18],
      [5.66, 3.2],
      [11.72, 1.1],
      [13.34, 2.6],
      [20.16, 4.2],
      [26.22, 1.52],
      [27.92, 3.82],
    ],
  },
  crickets: {
    mode: "loop",
    pad: 0.25,
    len: 26,
    sr: 32e3,
    n: 848e3,
    shots: [
      [6.78, 1.54],
      [10.02, 1.1],
      [12.0, 0.88],
      [14.16, 1.62],
      [15.82, 0.94],
      [17.58, 0.9],
      [18.88, 1.68],
      [23.04, 0.86],
    ],
  },
  frogs: {
    mode: "loop",
    pad: 0.25,
    len: 28,
    sr: 32e3,
    n: 912e3,
    shots: [
      [0.92, 1.26],
      [3.34, 1.22],
      [4.6, 1.3],
      [5.92, 1.72],
      [7.78, 1.18],
      [13.32, 1.18],
      [23.44, 1.18],
    ],
  },
  stream: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  waterfall: { mode: "loop", pad: 0.25, len: 18, sr: 32e3, n: 592e3 },
  waves: { mode: "loop", pad: 0.25, len: 30, sr: 32e3, n: 976e3 },
  gulls: {
    mode: "loop",
    pad: 0.25,
    len: 28,
    sr: 32e3,
    n: 912e3,
    shots: [
      [2.18, 1.14],
      [16.64, 1.22],
      [17.96, 1.26],
      [19.2, 2.02],
      [21.66, 1.66],
    ],
  },
  drips: {
    mode: "loop",
    pad: 0.25,
    len: 28,
    sr: 32e3,
    n: 912e3,
    shots: [
      [3.6, 0.52],
      [4.44, 0.84],
      [6.14, 0.52],
      [14.64, 0.54],
      [15.48, 0.84],
      [22.28, 0.84],
      [24.9, 0.5],
      [26.58, 0.54],
    ],
  },
  underwater: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  bubbles: { mode: "loop", pad: 0.25, len: 5, sr: 32e3, n: 176e3 },
  fire: { mode: "loop", pad: 0.25, len: 28, sr: 32e3, n: 912e3 },
  cafe: { mode: "loop", pad: 0.25, len: 30, sr: 32e3, n: 976e3 },
  library: { mode: "loop", pad: 0.25, len: 28, sr: 32e3, n: 912e3 },
  keyboard: {
    mode: "loop",
    pad: 0.25,
    len: 10,
    sr: 32e3,
    n: 336e3,
    shots: [
      [1.12, 1.2],
      [2.46, 1.14],
      [3.8, 1.66],
      [5.44, 0.92],
      [6.54, 1.28],
    ],
  },
  cat: {
    mode: "loop",
    pad: 0.25,
    len: 20,
    sr: 32e3,
    n: 656e3,
    shots: [
      [0.6, 5.2],
      [5.8, 3.8],
      [9.6, 3.9],
      [13.5, 5.18],
    ],
  },
  chimes: {
    mode: "loop",
    pad: 0.25,
    len: 28,
    sr: 32e3,
    n: 912e3,
    shots: [
      [3.08, 1.96],
      [5.62, 1.6],
      [9.8, 0.82],
      [11.56, 1.04],
      [15.4, 1.14],
      [18.06, 1.32],
      [19.62, 2.88],
      [25.92, 1.8],
    ],
  },
  vinyl: { mode: "loop", pad: 0.25, len: 22, sr: 32e3, n: 72e4 },
  train: { mode: "loop", pad: 0.25, len: 30, sr: 32e3, n: 976e3 },
  plane: { mode: "loop", pad: 0.25, len: 24, sr: 32e3, n: 784e3 },
  city: { mode: "loop", pad: 0.25, len: 28, sr: 32e3, n: 912e3 },
  boat: {
    mode: "loop",
    pad: 0.25,
    len: 30,
    sr: 32e3,
    n: 976e3,
    shots: [
      [5.16, 2.52],
      [8.82, 1.88],
      [11.0, 0.86],
      [11.86, 3.82],
      [15.66, 3.4],
      [21.28, 3.2],
      [25.42, 2.66],
      [28.2, 1.3],
    ],
  },
  clock: { mode: "loop", pad: 0.25, len: 8, sr: 32e3, n: 272e3 },
  thunder: {
    mode: "shots",
    segs: [
      [0, 9.9],
      [10.2, 10.7],
      [21.2, 14],
    ],
    sr: 32e3,
    n: 1136e3,
  },
  owl: {
    mode: "shots",
    segs: [
      [0, 2.55],
      [2.85, 2.8],
    ],
    sr: 32e3,
    n: 190400,
  },
  bowl: { mode: "shots", segs: [[0, 18]], sr: 32e3, n: 585600 },
  pages: {
    mode: "shots",
    segs: [
      [0, 0.85],
      [1.15, 0.8],
      [2.25, 0.8],
      [3.35, 0.8],
    ],
    sr: 32e3,
    n: 142400,
  },
  whale: {
    mode: "shots",
    segs: [
      [0, 6.1],
      [6.4, 6],
    ],
    sr: 32e3,
    n: 406400,
  },
}),
  // == Core canvas helpers (window.QH): math, colour, noise, sprite baking. BAKE = static layers drawn once, LIVE = animated layers drawn every frame.
  (function () {
    "use strict";
    const e = (window.QH = window.QH || {}),
      t = 2 * Math.PI,
      a = (e, t, a) => (e < t ? t : e > a ? a : e),
      l = (e, t, a) => e + (t - e) * a,
      o = (e) => e * e * (3 - 2 * e);
    function n(e) {
      let t = (2654435761 * e) >>> 0;
      return function () {
        t = (t + 1831565813) | 0;
        let e = Math.imul(t ^ (t >>> 15), 1 | t);
        return (
          (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
          ((e ^ (e >>> 14)) >>> 0) / 4294967296
        );
      };
    }
    function i(e) {
      let t = 2166136261;
      for (let a = 0; a < e.length; a++)
        ((t ^= e.charCodeAt(a)), (t = Math.imul(t, 16777619)));
      return t >>> 0;
    }
    const s = {};
    function r(e) {
      if (Array.isArray(e)) return e;
      let t = s[e];
      if (t) return t;
      let a = e.replace("#", "");
      return (
        3 === a.length && (a = a[0] + a[0] + a[1] + a[1] + a[2] + a[2]),
        (t = [
          parseInt(a.slice(0, 2), 16),
          parseInt(a.slice(2, 4), 16),
          parseInt(a.slice(4, 6), 16),
        ]),
        (s[e] = t),
        t
      );
    }
    function c(e, t) {
      const a = r(e);
      return (
        "rgba(" +
        a[0] +
        "," +
        a[1] +
        "," +
        a[2] +
        "," +
        (null == t ? 1 : +t.toFixed(4)) +
        ")"
      );
    }
    function f(e, t, o) {
      const n = r(e),
        i = r(t);
      let s = "#";
      for (let e = 0; e < 3; e++) {
        const t = Math.round(l(n[e], i[e], a(o, 0, 1)));
        s += (t < 16 ? "0" : "") + t.toString(16);
      }
      return s;
    }
    function d(e, t) {
      const a = document.createElement("canvas");
      return (
        (a.width = Math.max(1, Math.ceil(e))),
        (a.height = Math.max(1, Math.ceil(t))),
        a
      );
    }
    function h(e, t, l, o, n, i, s, r) {
      const f = e.createRadialGradient(
        t,
        l,
        o,
        null == s ? t : s,
        null == r ? l : r,
        Math.max(0.01, n),
      );
      for (const e of i)
        f.addColorStop(a(e[0], 0, 1), c(e[1], null == e[2] ? 1 : e[2]));
      return f;
    }
    let u = null;
    function m() {
      if (u) return u;
      const e = 256,
        t = d(e, e),
        i = t.getContext("2d"),
        s = i.createImageData(e, e),
        r = n(11),
        c = [4, 8, 16, 32, 64, 128].map((e) => {
          const t = new Float32Array(e * e);
          for (let e = 0; e < t.length; e++) t[e] = r();
          return [e, t];
        });
      for (let t = 0; t < e; t++)
        for (let n = 0; n < e; n++) {
          let i = 0,
            r = 0.5,
            f = 0;
          for (const [a, s] of c) {
            const c = (n / e) * a,
              d = (t / e) * a,
              h = Math.floor(c),
              u = Math.floor(d),
              m = o(c - h),
              p = o(d - u),
              y = h % a,
              g = (h + 1) % a,
              b = u % a,
              v = (u + 1) % a,
              w = l(s[b * a + y], s[b * a + g], m),
              k = l(s[v * a + y], s[v * a + g], m);
            ((i += l(w, k, p) * r), (f += r), (r *= 0.55));
          }
          i /= f;
          const d = 4 * (t * e + n),
            h = 255 * a(2.2 * (i - 0.5) + 0.5, 0, 1);
          ((s.data[d] = s.data[d + 1] = s.data[d + 2] = h),
            (s.data[d + 3] = 255));
        }
      return (i.putImageData(s, 0, 0), (u = t));
    }
    let p = null;
    const y = {},
      g = (e.BAKE = {}),
      b = (e.LIVE = {});
    function v(e, t) {
      t &&
        (e.beginPath(),
        t.path ? t.path(e) : e.rect(t.x, t.y, t.w, t.h),
        e.clip());
    }
    const w = new WeakMap();
    ((e.flashLevel = 0),
      (e.flash = (t) => {
        e.flashLevel = Math.max(e.flashLevel, t);
      }),
      Object.assign(e, {
        TAU: t,
        clamp: a,
        lerp: l,
        smooth: o,
        rng: n,
        hashStr: i,
        rgbOf: r,
        rgba: c,
        mix: f,
        shade: (e, t) => (t > 0 ? f(e, "#ffffff", t) : f(e, "#000000", -t)),
        cv: d,
        lin: function (e, t, l, o, n, i) {
          const s = e.createLinearGradient(t, l, o, n);
          for (const e of i)
            s.addColorStop(
              a(e[0], 0, 1),
              "string" == typeof e[1] && "#" !== e[1][0]
                ? e[1]
                : c(e[1], null == e[2] ? 1 : e[2]),
            );
          return s;
        },
        rad: h,
        noiseTex: m,
        texture: function (e, t, a, l) {
          const o = e.createPattern(m(), "repeat");
          (o.setTransform &&
            "undefined" != typeof DOMMatrix &&
            o.setTransform(new DOMMatrix().scale(a || 1)),
            e.save(),
            (e.globalCompositeOperation = l || "overlay"),
            (e.globalAlpha = t),
            (e.fillStyle = o),
            e.fill(),
            e.restore());
        },
        blurred: function (e, t) {
          const a = d(e.width, e.height),
            l = a.getContext("2d");
          if (t < 0.6) return (l.drawImage(e, 0, 0), a);
          if (
            (function () {
              if (null !== p) return p;
              try {
                const e = d(8, 8).getContext("2d");
                ((e.filter = "blur(2px)"),
                  (e.fillStyle = "#fff"),
                  e.fillRect(3, 3, 2, 2),
                  (p =
                    "blur(2px)" === e.filter &&
                    e.getImageData(1, 3, 1, 1).data[3] > 0));
              } catch (e) {
                p = !1;
              }
              return p;
            })()
          )
            return (
              (l.filter = "blur(" + t.toFixed(1) + "px)"),
              l.drawImage(e, 0, 0),
              (l.filter = "none"),
              a
            );
          const o = Math.max(2, 1.1 * t);
          let n = Math.max(1, Math.round(e.width / o)),
            i = Math.max(1, Math.round(e.height / o)),
            s = d(n, i),
            r = s.getContext("2d");
          for (
            r.imageSmoothingQuality = "high", r.drawImage(e, 0, 0, n, i);
            2 * n < e.width;
          ) {
            const e = 2 * n,
              t = 2 * i,
              a = d(e, t),
              l = a.getContext("2d");
            ((l.imageSmoothingQuality = "high"),
              l.drawImage(s, 0, 0, e, t),
              (s = a),
              (n = e),
              (i = t));
          }
          return (
            (l.imageSmoothingQuality = "high"),
            l.drawImage(s, 0, 0, e.width, e.height),
            a
          );
        },
        glow: function (e, t) {
          const a = e + (t || 0);
          if (y[a]) return y[a];
          const l = 128,
            o = d(l, l),
            n = o.getContext("2d");
          return (
            (n.fillStyle = h(
              n,
              64,
              64,
              0,
              64,
              t
                ? [
                    [0, e, 1],
                    [t, e, 0.6],
                    [1, e, 0],
                  ]
                : [
                    [0, e, 1],
                    [0.25, e, 0.45],
                    [0.6, e, 0.12],
                    [1, e, 0],
                  ],
            )),
            n.fillRect(0, 0, l, l),
            (y[a] = o)
          );
        },
        dot: function (e, t, a, l, o, n) {
          n <= 0 ||
            ((e.globalAlpha = n), e.drawImage(t, a - o, l - o, 2 * o, 2 * o));
        },
        ridge: function (e, a, l, o) {
          const n = [],
            i = [];
          for (let a = 0; a < l; a++)
            (n.push(e() * t), i.push((1 + 1.7 * a) * (0.7 + 0.6 * e())));
          const s = new Float32Array(a + 1);
          for (let e = 0; e <= a; e++) {
            const r = e / a;
            let c = 0,
              f = 1,
              d = 0;
            for (let e = 0; e < l; e++) {
              let a = Math.sin(r * t * i[e] + n[e]);
              (o && (a = 1 - 2 * Math.abs(a) * o - ((1 - o) * (1 - a)) / 2),
                (c += a * f),
                (d += f),
                (f *= 0.52));
            }
            s[e] = c / d;
          }
          let r = 1 / 0,
            c = -1 / 0;
          for (const e of s) ((r = Math.min(r, e)), (c = Math.max(c, e)));
          for (let e = 0; e <= a; e++) s[e] = (s[e] - r) / (c - r || 1);
          return s;
        },
        clipRect: v,
        build: function (t, a, l, o) {
          o = o || {};
          const s = Math.min(a, l) / 100,
            r = {
              scene: t,
              W: a,
              H: l,
              U: s,
              portrait: l > 1.05 * a,
              mx: o.thumb ? 0 : 0.028,
              my: o.thumb ? 0 : 0.018,
              light: t.light || { x: -0.4 },
              thumb: !!o.thumb,
              store: {},
              density: o.density || 1,
            };
          r.room = e.roomLayout ? e.roomLayout(a, l, t.room) : null;
          const c = [];
          let f = null,
            h = 0;
          t.layers.forEach((e, t) => {
            const a = e[0],
              l = e[1] || {};
            if (!(
              ("land" === l.only && r.portrait) ||
              ("port" === l.only && !r.portrait) ||
              ("full" === l.only && r.thumb)
            ))
              if (g[a]) {
                const e = null != l.d ? l.d : h;
                ((f && f.d === e) ||
                  ((f = { kind: "plate", d: e, layers: [] }), c.push(f)),
                  f.layers.push([a, l, t]),
                  (h = e));
              } else if (b[a]) {
                const e = null != l.d ? l.d : h;
                ((f = null),
                  (h = e),
                  c.push({ kind: "live", type: a, p: l, d: e, i: t }));
              } else
                "undefined" != typeof console &&
                  console.warn("unknown layer", a);
          });
          const u = a * (1 + 2 * r.mx),
            m = l * (1 + 2 * r.my);
          for (const e of c) {
            if ("plate" !== e.kind) continue;
            e.canvas = d(u, m);
            const o = e.canvas.getContext("2d");
            o.translate(r.mx * a, r.my * l);
            for (const [s, c, f] of e.layers)
              (o.save(),
                c.clip && r.room && v(o, r.room[c.clip]),
                g[s](o, a, l, c, r, n(i(t.id + s + f) + (c.seed || 0))),
                o.restore());
          }
          return (
            c.forEach((e, a) => {
              if ("live" === e.kind) {
                const l = b[e.type];
                if (e.p.region && r.room) {
                  const t = r.room[e.p.region];
                  ((e.R = t),
                    (e.S = Object.assign({}, r, {
                      W: t.w,
                      H: t.h,
                      portrait: t.h > t.w,
                    })));
                }
                e.st =
                  (l.init &&
                    l.init(
                      e.p,
                      e.S || r,
                      n(i(t.id + e.type + e.i) + (e.p.seed || 0)),
                      c.slice(0, a),
                    )) ||
                  {};
              }
            }),
            { S: r, items: c }
          );
        },
        render: function (e, t, a, l, o) {
          const n = e.S,
            i = n.W,
            s = n.H;
          o = o || { x: 0, y: 0 };
          for (const r of e.items) {
            const e = o.x * r.d * n.mx * i * 0.9,
              c = o.y * r.d * n.my * s * 0.9;
            "plate" === r.kind
              ? t.drawImage(r.canvas, -n.mx * i + e, -n.my * s + c)
              : (t.save(),
                t.translate(e, c),
                r.p.clip && n.room && v(t, n.room[r.p.clip]),
                r.R
                  ? (v(t, r.R),
                    t.translate(r.R.x, r.R.y),
                    b[r.type].draw(t, r.R.w, r.R.h, r.p, r.st, a, l, r.S))
                  : b[r.type].draw(t, i, s, r.p, r.st, a, l, n),
                t.restore(),
                (t.globalAlpha = 1),
                (t.globalCompositeOperation = "source-over"));
          }
        },
        finish: function (e, t, a, l) {
          let o = w.get(e);
          if (!o || o.W !== t || o.H !== a) {
            const l = d(t, a),
              i = l.getContext("2d");
            ((i.fillStyle = h(
              i,
              t / 2,
              0.46 * a,
              0.25 * Math.min(t, a),
              0.62 * Math.hypot(t, a),
              [
                [0, "#000", 0],
                [0.55, "#000", 0.12],
                [1, "#000", 0.62],
              ],
            )),
              i.fillRect(0, 0, t, a));
            const s = [];
            for (let t = 0; t < 3; t++) {
              const a = d(160, 160),
                l = a.getContext("2d"),
                o = l.createImageData(160, 160),
                i = n(90 + t);
              for (let e = 0; e < o.data.length; e += 4) {
                const t = 255 * i();
                ((o.data[e] = o.data[e + 1] = o.data[e + 2] = t),
                  (o.data[e + 3] = 255));
              }
              (l.putImageData(o, 0, 0), s.push(e.createPattern(a, "repeat")));
            }
            ((o = { W: t, H: a, v: l, pats: s, k: 0 }), w.set(e, o));
          }
          (l.vignette &&
            ((e.globalAlpha = l.vignette),
            e.drawImage(o.v, 0, 0),
            (e.globalAlpha = 1)),
            l.flash > 0.005 &&
              ((e.fillStyle = c(
                l.flashCol || "#dfe8ff",
                Math.min(0.55, l.flash),
              )),
              e.fillRect(0, 0, t, a)),
            l.grain &&
              ((o.k = (o.k + 1) % 3),
              e.save(),
              (e.globalCompositeOperation = "overlay"),
              (e.globalAlpha = l.grain),
              (e.fillStyle = o.pats[o.k]),
              e.translate((160 * Math.random()) | 0, (160 * Math.random()) | 0),
              e.fillRect(-160, -160, t + 160, a + 160),
              e.restore()));
        },
        SCENES: [],
      }));
  })(),
  // == Sky and land layers: glow, sun, moon, stars, milky way, mountains, ground, grass, trees, city.
  (function () {
    "use strict";
    const e = window.QH,
      t = e.BAKE,
      {
        TAU: a,
        clamp: l,
        lerp: o,
        rgba: n,
        mix: i,
        shade: s,
        lin: r,
        rad: c,
        glow: f,
        dot: d,
        ridge: h,
        texture: u,
        cv: m,
        blurred: p,
      } = e,
      y = (e) => 0.06 * -e,
      g = (e) => 1.06 * e;
    function b(e, t, a, l) {
      const n = a.n || 160,
        i = h(l, n, a.oct || 5, a.sharp || 0),
        s = Math.max(g(e) - y(e), 1.3 * t),
        r = e / 2 - s / 2,
        c = e / 2 + s / 2,
        f = a.y * t,
        d = (a.h || 0.15) * t,
        u = [];
      for (let e = 0; e <= n; e++) {
        let t = i[e];
        if (a.peak) {
          const l = Math.abs(e / n - a.peak[0]);
          t = t * (1 - a.peak[1]) + a.peak[1] * Math.max(0, 1 - l / a.peak[2]);
        }
        u.push([o(r, c, e / n), f + (1 - t) * d]);
      }
      return u;
    }
    function v(e, t, a) {
      (e.beginPath(), e.moveTo(t[0][0], a));
      for (const a of t) e.lineTo(a[0], a[1]);
      (e.lineTo(t[t.length - 1][0], a), e.closePath());
    }
    function w(e, t, a, l, n, i, s, c, f, d, h) {
      const u = 5 + ((4 * d()) | 0),
        m = [];
      e.beginPath();
      for (let i = 0; i < u; i++) {
        const s = (i + 1.35) / u,
          r = a - l + l * (i / u) * 0.92,
          c = a - l + l * Math.min(1, s) * 0.92,
          f = (n * (0.18 + 0.82 * Math.min(1, s)) * (0.85 + 0.3 * d())) / 2,
          h = 0.025 * l;
        (e.moveTo(t, r),
          e.lineTo(t - 0.55 * f, o(r, c, 0.6)),
          e.lineTo(t - 0.35 * f, o(r, c, 0.62)),
          e.lineTo(t - f, c + h * (0.5 + d())),
          e.lineTo(t + f, c + h * (0.5 + d())),
          e.lineTo(t + 0.35 * f, o(r, c, 0.62)),
          e.lineTo(t + 0.55 * f, o(r, c, 0.6)),
          e.closePath(),
          m.push([r, c, f]));
      }
      if (
        (e.rect(t - 0.035 * n, a - 0.1 * l, 0.07 * n, 0.12 * l),
        (e.fillStyle = i),
        e.fill(),
        s &&
          (e.save(),
          e.clip(),
          (e.fillStyle = r(
            e,
            t - 0.5 * n * Math.sign(f || -1),
            0,
            t + 0.1 * n * Math.sign(f || -1),
            0,
            [
              [0, s, 0.55],
              [1, s, 0],
            ],
          )),
          e.fillRect(t - n, a - l, 2 * n, l),
          c &&
            ((e.fillStyle = r(e, 0, a - 0.3 * l, 0, a, [
              [0, c, 0],
              [1, c, 0.5],
            ])),
            e.fillRect(t - n, a - l, 2 * n, l)),
          e.restore()),
        h)
      ) {
        e.fillStyle = h;
        for (const [a, n, i] of m) {
          const s = 0.28 + 0.14 * d();
          ((e.globalAlpha = 0.85),
            e.beginPath(),
            e.moveTo(t, a - 0.004 * l),
            e.lineTo(t - i * s, o(a, n, s) + 0.01 * l),
            e.quadraticCurveTo(
              t - i * s * 0.5,
              o(a, n, 0.75 * s),
              t,
              o(a, n, 0.82 * s),
            ),
            e.quadraticCurveTo(
              t + i * s * 0.5,
              o(a, n, 0.7 * s),
              t + i * s,
              o(a, n, s) + 0.01 * l,
            ),
            e.closePath(),
            e.fill(),
            (e.globalAlpha = 1));
        }
      }
    }
    function k(e, t, l, o, n, i, f, d, h, u, m, p) {
      const y = 0.32 * o,
        g = l - y - 0.45 * (o - y),
        b = 0.5 * n,
        v = 0.55 * (o - y);
      ((e.fillStyle = m || s(i, -0.45)),
        e.beginPath(),
        e.moveTo(t - 0.05 * n, l),
        e.lineTo(t - 0.025 * n, g),
        e.lineTo(t + 0.025 * n, g),
        e.lineTo(t + 0.05 * n, l),
        e.fill());
      const w = [],
        k = 6 + ((6 * u()) | 0);
      for (let e = 0; e < k; e++) {
        const e = u() * a,
          l = Math.sqrt(u());
        w.push([
          t + Math.cos(e) * b * 0.65 * l,
          g + Math.sin(e) * v * 0.6 * l,
          (0.35 + 0.3 * u()) * Math.min(b, 1.2 * v),
        ]);
      }
      (w.push([t, g, 0.75 * Math.min(b, v)]), e.beginPath());
      for (const t of w)
        (e.moveTo(t[0] + t[2], t[1]), e.arc(t[0], t[1], t[2], 0, a));
      if (
        ((e.fillStyle = i),
        e.fill(),
        e.save(),
        e.clip(),
        d &&
          ((e.fillStyle = r(e, 0, g - 0.2 * v, 0, g + v, [
            [0, d, 0],
            [1, d, 0.65],
          ])),
          e.fillRect(t - n, g - 1.5 * v, 2 * n, 3 * v)),
        f)
      ) {
        const t = Math.sign(h || -1);
        for (const l of w)
          ((e.fillStyle = c(
            e,
            l[0] + t * l[2] * 0.35,
            l[1] - 0.4 * l[2],
            0,
            1.1 * l[2],
            [
              [0, f, 0.55],
              [1, f, 0],
            ],
          )),
            e.beginPath(),
            e.arc(l[0], l[1], l[2], 0, a),
            e.fill());
      }
      (p && p(w), e.restore());
    }
    function x(e, t, a, l, o, c, f, d, h, u) {
      const m = 6 + ((5 * u()) | 0),
        p = (u() - 0.5) * o * 3,
        y = 0.16 * o;
      for (let h = 0; h < m; h++) {
        const g = h / m,
          b = (h + 1) / m,
          v = a - l * g,
          w = a - l * b + 0.4 * y,
          k = t + p * g * g,
          x = t + p * b * b;
        if (
          ((e.fillStyle = r(e, k - y, 0, k + y, 0, [
            [0, d || s(c, -0.3)],
            [0.35, f || s(c, 0.2)],
            [1, c],
          ])),
          e.beginPath(),
          e.moveTo(k - y / 2, v),
          e.lineTo(x - (y / 2) * 0.9, w),
          e.lineTo(x + (y / 2) * 0.9, w),
          e.lineTo(k + y / 2, v),
          e.fill(),
          (e.fillStyle = n(s(c, -0.4), 0.8)),
          e.fillRect(x - 0.6 * y, w - 0.12 * y, 1.2 * y, 0.24 * y),
          h > 0.4 * m && u() < 0.7)
        ) {
          const t = u() < 0.5 ? -1 : 1;
          for (let a = 0; a < 3; a++) {
            const a = o * (1.8 + 1.6 * u()),
              l = t * (0.5 + 0.6 * u()) + 0.4 * (u() - 0.5);
            (e.save(),
              e.translate(x, w),
              e.rotate(l + (Math.PI / 2) * -t * 0.2),
              (e.fillStyle = n(i(c, f || c, u()), 0.95)),
              e.beginPath(),
              e.moveTo(0, 0),
              e.quadraticCurveTo(0.5 * a * t, 0.18 * -a, a * t, 0.12 * a),
              e.quadraticCurveTo(0.5 * a * t, 0.08 * a, 0, 0),
              e.fill(),
              e.restore());
          }
        }
      }
    }
    function S(e, t, a, l, n, i, s, r, c, f) {
      const d = t + (f() - 0.5) * n * 1.6,
        h = a - l;
      ((e.strokeStyle = i), (e.lineCap = "round"));
      for (let l = 0; l < 12; l++) {
        const i = l / 12,
          s = (l + 1) / 12;
        ((e.lineWidth = 0.11 * n * (1 - 0.45 * i)),
          e.beginPath(),
          e.moveTo(o(t, d, i * i), o(a, h, i)),
          e.lineTo(o(t, d, s * s), o(a, h, s)),
          e.stroke());
      }
      e.fillStyle = i;
      for (let t = 0; t < 8; t++) {
        const a = -Math.PI / 2 + 0.42 * (t - 3.5) + 0.2 * (f() - 0.5),
          l = n * (1.5 + 0.6 * f());
        (e.save(),
          e.translate(d, h),
          e.rotate(a),
          e.beginPath(),
          e.moveTo(0, 0));
        for (let t = 0; t <= 10; t++) {
          const o = t / 10,
            n = l * o,
            i = 0.45 * l * o * o * Math.abs(Math.cos(a)) + 0.25 * l * o * o;
          e.lineTo(n, i - 0.05 * l * Math.sin(o * Math.PI));
        }
        for (let t = 10; t >= 0; t--) {
          const o = t / 10,
            n = l * o,
            i = 0.45 * l * o * o * Math.abs(Math.cos(a)) + 0.25 * l * o * o;
          e.lineTo(n, i + 0.07 * l * Math.sin(o * Math.PI));
        }
        (e.fill(), e.restore());
      }
    }
    function M(e, t, a, l, o, n, i) {
      ((e.strokeStyle = n), (e.lineCap = "round"));
      const s = (t, a, l, o, n, r) => {
        const c = t + Math.cos(l) * o,
          f = a + Math.sin(l) * o;
        if (
          ((e.lineWidth = n),
          e.beginPath(),
          e.moveTo(t, a),
          e.lineTo(c, f),
          e.stroke(),
          r > 0)
        ) {
          const e = 2 + (i() < 0.4);
          for (let t = 0; t < e; t++)
            s(
              c,
              f,
              l + 1.3 * (i() - 0.5),
              o * (0.62 + 0.2 * i()),
              0.66 * n,
              r - 1,
            );
        }
      };
      s(t, a, -Math.PI / 2 + 0.15 * (i() - 0.5), 0.36 * l, 0.09 * o, 5);
    }
    ((t.sky = (e, t, a, l) => {
      ((e.fillStyle = r(
        e,
        0,
        0,
        0,
        a,
        l.stops.map((e) => [e[0], e[1]]),
      )),
        e.fillRect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a));
    }),
      (t.glow = (e, t, a, l) => {
        const o = (l.r || 0.5) * Math.max(t, a);
        ((e.globalCompositeOperation = l.mode || "screen"),
          (e.fillStyle = c(e, l.x * t, l.y * a, 0, o, [
            [0, l.col, null == l.a ? 0.5 : l.a],
            [0.35, l.col, 0.35 * (null == l.a ? 0.5 : l.a)],
            [1, l.col, 0],
          ])),
          e.fillRect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a));
      }),
      (t.sun = (e, t, l, o, n) => {
        const i = o.x * t,
          r = o.y * l,
          h = (o.r || 4) * n.U;
        ((e.globalCompositeOperation = "screen"),
          d(
            e,
            f(o.halo || o.col),
            i,
            r,
            h * (o.bloom || 9),
            null == o.ha ? 0.55 : o.ha,
          ),
          d(e, f(o.col), i, r, 2.6 * h, 0.7),
          (e.globalAlpha = 1),
          (e.globalCompositeOperation = "source-over"),
          (e.fillStyle = c(e, i, r, 0, h, [
            [0, s(o.col, 0.6)],
            [0.7, o.col],
            [1, o.col, null == o.edge ? 1 : o.edge],
          ])),
          e.beginPath(),
          e.arc(i, r, h, 0, a),
          e.fill());
      }),
      (t.moon = (e, t, l, o, i, r) => {
        const h = o.x * t,
          u = o.y * l,
          m = (o.r || 3.4) * i.U,
          p = o.col || "#f3ecd8";
        ((e.globalCompositeOperation = "screen"),
          d(
            e,
            f(o.halo || p),
            h,
            u,
            m * (o.bloom || 10),
            null == o.ha ? 0.22 : o.ha,
          ),
          d(e, f(p), h, u, 2.4 * m, 0.35),
          (e.globalCompositeOperation = "source-over"),
          e.save(),
          e.beginPath(),
          e.arc(h, u, m, 0, a),
          e.clip(),
          (e.fillStyle = c(e, h - 0.3 * m, u - 0.3 * m, 0, 1.3 * m, [
            [0, s(p, 0.4)],
            [0.6, p],
            [1, s(p, -0.18)],
          ])),
          e.fillRect(h - m, u - m, 2 * m, 2 * m));
        for (let t = 0; t < 9; t++) {
          const t = r() * a,
            l = Math.sqrt(r()) * m * 0.75,
            o = m * (0.08 + 0.22 * r());
          ((e.fillStyle = n(s(p, -0.35), 0.18 + 0.12 * r())),
            e.beginPath(),
            e.arc(h + Math.cos(t) * l, u + Math.sin(t) * l, o, 0, a),
            e.fill());
        }
        (o.phase &&
          ((e.globalCompositeOperation = "destination-out"),
          (e.fillStyle = "rgba(0,0,0,0.93)"),
          e.beginPath(),
          e.arc(h + m * o.phase, u - 0.12 * m, 1.02 * m, 0, a),
          e.fill()),
          e.restore());
      }),
      (t.stars = (e, t, a, l, o, n) => {
        const i = Math.round(
            (((l.n || 300) * (t * a)) / (o.U * o.U * 1e4)) * o.density,
          ),
          s = (l.y0 || 0) * a,
          r = (null == l.y1 ? 0.7 : l.y1) * a,
          c = null == l.a ? 1 : l.a,
          h = l.cols || ["#ffffff", "#dfe8ff", "#fff1d6", "#cfe0ff"];
        for (let a = 0; a < i; a++) {
          const a = y(t) + n() * (g(t) - y(t)),
            i = s + Math.pow(n(), l.fall || 1.25) * (r - s),
            u = 1 - ((i - s) / (r - s + 1)) * (null == l.fade ? 0.7 : l.fade),
            m = n() < 0.04,
            p = (m ? 0.22 + 0.2 * n() : 0.06 + 0.12 * n()) * o.U,
            b = h[(n() * h.length) | 0];
          ((e.globalAlpha = c * u * (0.35 + 0.65 * n())),
            m &&
              (d(e, f(b), a, i, 5 * p, c * u * 0.5), (e.globalAlpha = c * u)),
            (e.fillStyle = b),
            e.fillRect(a - p / 2, i - p / 2, p, p));
        }
        e.globalAlpha = 1;
      }),
      (t.milkyway = (e, t, a, l, n, i) => {
        const s = l.x0 * t,
          r = l.y0 * a,
          c = l.x1 * t,
          h = l.y1 * a,
          u = Math.hypot(c - s, h - r),
          m = -(h - r) / u,
          p = (c - s) / u,
          y = (l.w || 0.12) * Math.max(t, a),
          g = () => (i() + i() + i() - 1.5) / 1.5;
        e.globalCompositeOperation = "screen";
        const b = l.cols || ["#6a5a9a", "#3d5c8f", "#a08770", "#7a6fa8"];
        for (let t = 0; t < 160; t++) {
          const a = i(),
            l = g() * y * 0.8,
            n = o(s, c, a) + m * l,
            u = o(r, h, a) + p * l;
          d(
            e,
            f(b[t % b.length]),
            n,
            u,
            y * (0.3 + 0.5 * i()),
            0.05 + 0.05 * i(),
          );
        }
        const v = null == l.core ? 0.55 : l.core;
        (d(e, f("#e9d5b6"), o(s, c, v), o(r, h, v), 1.3 * y, 0.12),
          (e.globalCompositeOperation = "source-over"));
        for (let t = 0; t < 90; t++) {
          const t = i(),
            a = g() * y * 0.25,
            n = o(s, c, t) + m * a,
            u = o(r, h, t) + p * a;
          d(
            e,
            f(l.dust || "#0b0d1c"),
            n,
            u,
            y * (0.08 + 0.2 * i()),
            0.16 + 0.12 * i(),
          );
        }
        const w = Math.round((2600 * n.density * (t * a)) / (n.U * n.U * 16e3));
        for (let t = 0; t < w; t++) {
          const t = i(),
            a = g() * y * 0.7,
            l = o(s, c, t) + m * a,
            f = o(r, h, t) + p * a,
            d = (0.04 + 0.09 * i()) * n.U;
          ((e.globalAlpha = 0.25 + 0.6 * i()),
            (e.fillStyle = i() < 0.3 ? "#ffe9cf" : "#eef2ff"),
            e.fillRect(l, f, d, d));
        }
        e.globalAlpha = 1;
      }),
      (t.band = (e, t, a, l) => {
        const o = l.y * a,
          n = (l.h || 0.1) * a,
          i = null == l.a ? 0.5 : l.a;
        ((e.globalCompositeOperation = l.mode || "source-over"),
          (e.fillStyle = r(e, 0, o - n, 0, o + n, [
            [0, l.col, 0],
            [0.5, l.col, i],
            [1, l.col, null == l.under ? 0 : l.under * i],
          ])),
          e.fillRect(0.1 * -t, o - n, 1.2 * t, l.under ? 2 * a : 2 * n));
      }),
      (t.wisps = (e, t, a, l, o, n) => {
        e.globalCompositeOperation = l.mode || "source-over";
        const i = l.n || 30;
        for (let o = 0; o < i; o++) {
          const o = y(t) + n() * (g(t) - y(t)),
            i = (l.y + (n() - 0.5) * (l.h || 0.1)) * a,
            s = (l.w || 0.2) * t * (0.5 + n());
          (e.save(),
            e.translate(o, i),
            e.scale(1, l.flat || 0.18),
            d(e, f(l.col), 0, 0, s, (l.a || 0.15) * (0.5 + 0.5 * n())),
            e.restore());
        }
        e.globalAlpha = 1;
      }),
      (t.mountains = (e, t, a, i, c, f) => {
        const d = b(t, a, i, f),
          h = (i.base || 1.08) * a,
          m = i.y * a,
          p = (i.h || 0.15) * a,
          w = i.col,
          k = i.top || s(w, 0.08),
          x = i.haze || w;
        (v(e, d, h),
          (e.fillStyle = r(e, 0, m, 0, h, [
            [0, k],
            [Math.min(0.9, (p / (h - m)) * 1.1), w],
            [1, x],
          ])),
          e.fill(),
          e.save(),
          e.clip());
        const S = null != i.lx ? i.lx : c.light.x,
          M = p * (i.facet || 0.9);
        if (!1 !== i.facets) {
          const t = d.length,
            a = new Float32Array(t),
            n = new Float32Array(t),
            f = Math.sign(S || 1);
          for (let e = 0; e < t - 1; e++)
            a[e] = l(
              (-(d[e + 1][1] - d[e][1]) / (d[e + 1][0] - d[e][0])) * f * 1.8,
              -1,
              1,
            );
          a[t - 1] = a[t - 2];
          const h = i.sharp > 0.6 ? 0 : 2;
          for (let e = 0; e < t; e++) {
            let o = 0,
              i = 0;
            for (let n = -h; n <= h; n++) ((o += a[l(e + n, 0, t - 1)]), i++);
            n[e] = o / i;
          }
          const u = Math.max(1, 0.18 * c.U),
            m = i.lit || s(w, 0.35),
            p = i.dark || s(w, -0.35);
          let y = 0;
          for (let a = d[0][0]; a < d[t - 1][0]; a += u) {
            for (; y < t - 2 && d[y + 1][0] < a;) y++;
            const l = (a - d[y][0]) / (d[y + 1][0] - d[y][0]),
              s = o(d[y][1], d[y + 1][1], l),
              c = o(n[y], n[y + 1], l),
              f = c > 0 ? c * (i.la || 0.32) : -c * (i.da || 0.3);
            f < 0.01 ||
              ((e.fillStyle = r(e, 0, s, 0, s + M, [
                [0, c > 0 ? m : p, f],
                [1, c > 0 ? m : p, 0],
              ])),
              e.fillRect(a, s - 1, u + 0.5, M));
          }
        }
        if (i.snow) {
          const t = m + p * i.snow;
          (e.beginPath(), e.moveTo(d[0][0], d[0][1]));
          for (const t of d) e.lineTo(t[0], t[1]);
          for (let a = d.length - 1; a >= 0; a--) {
            const l = d[a],
              o = t - l[1],
              n =
                o > 0
                  ? l[1] + o * (0.4 + 0.6 * f()) + (f() - 0.5) * p * 0.06
                  : l[1];
            e.lineTo(l[0], n);
          }
          (e.closePath(),
            (e.fillStyle = r(e, 0, m, 0, t, [
              [0, i.snowCol || "#f4f6fb", 0.95],
              [1, i.snowCol || "#f4f6fb", 0.55],
            ])),
            e.fill());
        }
        (!1 !== i.tex &&
          (v(e, d, h), u(e, i.tex || 0.16, ((i.texScale || 1.6) * c.U) / 9)),
          i.mist &&
            ((e.fillStyle = r(e, 0, m + 0.3 * p, 0, h, [
              [0, i.mistCol || x, 0],
              [1, i.mistCol || x, i.mist],
            ])),
            e.fillRect(y(t), m, g(t) - y(t), h - m)),
          e.restore(),
          i.rim &&
            ((e.strokeStyle = n(i.rim, i.rimA || 0.5)),
            (e.lineWidth = 0.18 * c.U),
            e.beginPath(),
            d.forEach((t, a) =>
              a ? e.lineTo(t[0], t[1]) : e.moveTo(t[0], t[1]),
            ),
            e.stroke()),
          (c.store.ridges = c.store.ridges || {}),
          i.name && (c.store.ridges[i.name] = d));
      }),
      (t.ground = (e, t, a, l, o, n) => {
        const i = l.y * a;
        (e.beginPath(),
          l.wave
            ? v(
                e,
                b(t, a, { y: l.y - l.wave, h: l.wave, oct: 3, n: 80 }, n),
                1.1 * a,
              )
            : e.rect(0.1 * -t, i, 1.2 * t, 1.1 * a - i),
          (e.fillStyle = r(e, 0, i - (l.wave || 0) * a, 0, a, [
            [0, l.col],
            [1, l.col2 || s(l.col, -0.3)],
          ])),
          e.fill(),
          !1 !== l.tex && u(e, l.tex || 0.18, (1.5 * o.U) / 9));
      }),
      (t.grass = (e, t, a, l, o, s) => {
        const r = Math.round(((l.n || 300) * t) / (100 * o.U)),
          c = l.y * a;
        e.lineCap = "round";
        for (let f = 0; f < r; f++) {
          const r = y(t) + s() * (g(t) - y(t)),
            f = c + (s() - 0.3) * (l.yj || 0.02) * a,
            d = (l.h || 2.5) * o.U * (0.4 + 0.9 * s()),
            h = (s() - 0.5) * d * 0.6;
          ((e.strokeStyle = n(i(l.col, l.col2 || l.col, s()), 0.9)),
            (e.lineWidth = o.U * (0.12 + 0.16 * s())),
            e.beginPath(),
            e.moveTo(r, f),
            e.quadraticCurveTo(r + 0.3 * h, f - 0.6 * d, r + h, f - d),
            e.stroke());
        }
      }),
      (t.rocks = (e, t, a, l, o, n) => {
        for (const n of l.list) {
          const i = n[0] * t,
            c = n[1] * a,
            f = n[2] * o.U,
            d = f * (n[3] || 0.55);
          ((e.fillStyle = r(e, i, c - d, i, c + d, [
            [0, l.lit || s(l.col, 0.25)],
            [0.6, l.col],
            [1, s(l.col, -0.35)],
          ])),
            e.beginPath(),
            e.ellipse(i, c, f, d, 0, Math.PI, 0),
            e.lineTo(i + f, c + 0.15 * d),
            e.ellipse(i, c + 0.15 * d, f, 0.25 * d, 0, 0, Math.PI),
            e.fill(),
            u(e, 0.25, o.U / 9));
        }
      }),
      (t.trees = (e, t, l, i, c, f) => {
        const d = i.kind || "pine",
          h = i.count || Math.round(((i.n || 30) * t) / (100 * c.U)),
          u = null != i.lx ? i.lx : c.light.x,
          m = [];
        for (let e = 0; e < h; e++) {
          const e =
              null != i.x0
                ? o(i.x0, i.x1, f()) * t
                : y(t) + f() * (g(t) - y(t)),
            a = (f() - 0.5) * (i.yj || 0.02) * l,
            n = Math.pow(f(), i.pow || 1.4);
          let s = o(i.h[0], i.h[1], n) * c.U;
          (i.avoid &&
            Math.abs(e / t - i.avoid[0]) < i.avoid[1] &&
            (s *= null == i.avoid[2] ? 0.35 : i.avoid[2]),
            m.push([e, i.y * l + a, s]));
        }
        m.sort((e, t) => e[1] - t[1]);
        const p = i.cols || [i.col];
        for (const [t, l, o] of m) {
          const r =
              o *
              (i.w ||
                ("pine" === d
                  ? 0.38
                  : "bamboo" === d
                    ? 0.08
                    : "palm" === d
                      ? 0.5
                      : 0.65)) *
              (0.85 + 0.3 * f()),
            c = p[(f() * p.length) | 0],
            h = !1 === i.lit ? null : i.lit || s(c, 0.28),
            m = !1 === i.dark ? null : i.dark || s(c, -0.35);
          "pine" === d
            ? w(e, t, l, o, r, c, h, m, u, f, i.snow)
            : "bamboo" === d
              ? x(e, t, l, o, r, c, h, m, 0, f)
              : "palm" === d
                ? S(e, t, l, o, r, c, 0, 0, 0, f)
                : "bare" === d
                  ? M(e, t, l, o, r, c, f)
                  : k(
                      e,
                      t,
                      l,
                      o,
                      r,
                      c,
                      h,
                      m,
                      u,
                      f,
                      i.trunk,
                      "blossom" === d
                        ? (t) => {
                            for (const l of t)
                              for (let t = 0; t < 10; t++) {
                                const t = f() * a,
                                  o = Math.sqrt(f()) * l[2];
                                ((e.fillStyle = n(
                                  f() < 0.5 ? "#fff4f7" : "#f7b3c8",
                                  0.75,
                                )),
                                  e.beginPath(),
                                  e.arc(
                                    l[0] + Math.cos(t) * o,
                                    l[1] + Math.sin(t) * o,
                                    0.012 * r + f() * r * 0.012,
                                    0,
                                    a,
                                  ),
                                  e.fill());
                              }
                          }
                        : null,
                    );
        }
        (i.fill &&
          ((e.fillStyle = r(e, 0, i.y * l, 0, l, [
            [0, i.fill],
            [1, i.fill2 || s(i.fill, -0.2)],
          ])),
          e.fillRect(
            0.1 * -t,
            i.y * l + (i.yj || 0.02) * l * 0.25,
            1.2 * t,
            l,
          )),
          i.haze &&
            ((e.globalCompositeOperation = "source-atop"),
            (e.fillStyle = r(e, 0, i.y * l - i.h[1] * c.U, 0, i.y * l, [
              [0, i.haze, i.hazeTop || 0],
              [1, i.haze, i.hazeA || 0.5],
            ])),
            e.fillRect(0.1 * -t, 0, 1.2 * t, 1.1 * l)));
      }),
      (t.city = (e, t, a, l, s, c) => {
        const h = l.y * a,
          u = s.U;
        let m = y(t);
        const p = [];
        for (; m < g(t);) {
          const t = o(l.w[0], l.w[1], c()) * u,
            s = o(l.h[0], l.h[1], Math.pow(c(), 1.3)) * u,
            r = h - s,
            f = i(l.col, l.col2 || l.col, c());
          ((e.fillStyle = f),
            e.fillRect(m, r, t, s + a),
            c() < 0.35 &&
              e.fillRect(m + 0.4 * t, r - 0.08 * s, 0.08 * t, 0.08 * s),
            c() < 0.2 &&
              e.fillRect(m + 0.15 * t, r - 1.2 * u, 0.5 * t, 1.2 * u),
            (e.fillStyle = n("#000", 0.18)),
            e.fillRect(m + 0.88 * t, r, 0.12 * t, s));
          const d = (l.ws || 1) * u * 0.7,
            y = 1.9 * d,
            g = 2.3 * d;
          for (let a = r + 0.8 * g; a < h - 0.5 * g; a += g)
            for (let o = m + 0.6 * y; o < m + t - 1.2 * d; o += y)
              if (c() < (l.lit || 0.35)) {
                const e = (l.wins || [
                  "#ffd89a",
                  "#ffc76e",
                  "#fff0c4",
                  "#bfd8ff",
                ])[(4 * c()) | 0];
                p.push([o, a, d, e]);
              } else
                l.dim &&
                  ((e.fillStyle = n(l.dim, 0.5)), e.fillRect(o, a, d, 1.2 * d));
          m += t + (c() < 0.3 ? c() * u * 2 : 0);
        }
        e.globalCompositeOperation = "source-over";
        for (const [t, a, l, o] of p)
          ((e.globalAlpha = 0.45 + 0.55 * c()),
            (e.fillStyle = o),
            e.fillRect(t, a, l, 1.2 * l));
        if (l.glowWins) {
          e.globalCompositeOperation = "screen";
          for (const [t, a, l, o] of p)
            c() < 0.4 && d(e, f(o), t + l / 2, a + l / 2, 3 * l, 0.12);
        }
        ((e.globalAlpha = 1),
          (e.globalCompositeOperation = "source-over"),
          l.haze &&
            ((e.fillStyle = r(e, 0, h - l.h[1] * u, 0, h, [
              [0, l.haze, 0],
              [1, l.haze, l.hazeA || 0.45],
            ])),
            e.fillRect(0.1 * -t, h - l.h[1] * u, 1.2 * t, l.h[1] * u)),
          (s.store.cityWins = (s.store.cityWins || []).concat(
            p.filter(() => c() < 0.12),
          )));
      }));
  })(),
  // == Weather and light layers: snow, fireflies, aurora, clouds, fog, rays, sea, birds, lightning, lanterns.
  (function () {
    "use strict";
    const e = window.QH,
      t = e.LIVE,
      {
        TAU: a,
        clamp: l,
        lerp: o,
        rgba: n,
        mix: i,
        shade: s,
        lin: r,
        rad: c,
        glow: f,
        dot: d,
        cv: h,
        blurred: u,
      } = e,
      m = (e, t) => ((e.W * e.H) / (e.U * e.U * 1e4)) * (t || 1) * e.density,
      p = Math.random;
    ((t.rain = {
      init(e, t) {
        const a = [],
          l = m(t, e.n || 300),
          o = [0.5, 0.32, 0.18];
        for (let e = 0; e < 3; e++) {
          const n = Math.round(l * o[e]),
            i = [];
          for (let e = 0; e < n; e++)
            i.push([p() * t.W * 1.3 - 0.15 * t.W, p() * t.H, 0.8 + 0.4 * p()]);
          a.push(i);
        }
        return { layers: a, splash: [] };
      },
      draw(e, t, l, o, i, s, r, c) {
        const f = c.U,
          d = o.wind || 0.12,
          h = o.col || "#c9d6e6",
          u = null == o.a ? 0.5 : o.a,
          m = (o.y1 || 1.05) * l;
        e.lineCap = "round";
        for (let a = 0; a < 3; a++) {
          const s = f * (0.05 + 0.055 * a) * (o.thick || 1),
            c = f * (1.4 + 2.2 * a) * (o.len || 1),
            y = l * (0.85 + 0.55 * a) * (o.speed || 1);
          ((e.strokeStyle = n(h, u * (0.22 + 0.3 * a))),
            (e.lineWidth = s),
            e.beginPath());
          for (const o of i.layers[a])
            ((o[1] += y * o[2] * r),
              (o[0] += d * y * o[2] * r),
              o[1] - c > m &&
                ((o[1] = -c - p() * l * 0.2),
                (o[0] = p() * t * 1.3 - 0.15 * t - d * l * 0.5)),
              o[0] > 1.2 * t && (o[0] -= 1.35 * t),
              e.moveTo(o[0], Math.min(o[1], m)),
              e.lineTo(o[0] - d * c, Math.min(o[1] - c, m)));
          e.stroke();
        }
        if (o.splash) {
          const s = (((o.splashN || 60) * t) / (100 * f)) * r;
          for (let e = 0; e < s + (p() < s % 1 ? 1 : 0); e++)
            i.splash.push([
              p() * t,
              (o.splash + p() * (o.splashH || 0.06)) * l,
              0,
            ]);
          ((e.strokeStyle = n(h, 0.7 * u)),
            (e.lineWidth = 0.08 * f),
            e.beginPath());
          for (let t = i.splash.length - 1; t >= 0; t--) {
            const n = i.splash[t];
            if (((n[2] += r), n[2] > 0.28)) {
              i.splash.splice(t, 1);
              continue;
            }
            const s =
              f *
              (0.2 + (n[2] / 0.28) * 0.9) *
              (0.5 + 6 * (n[1] / l - o.splash));
            (e.moveTo(n[0] + s, n[1]),
              e.ellipse(n[0], n[1], s, 0.28 * s, 0, 0, a));
          }
          e.stroke();
        }
      },
    }),
      (t.snow = {
        init(e, t) {
          const l = [],
            o = m(t, e.n || 160),
            n = [0.5, 0.33, 0.17];
          for (let e = 0; e < 3; e++) {
            const i = [];
            for (let l = 0; l < Math.round(o * n[e]); l++)
              i.push([p() * t.W, p() * t.H, p() * a, 0.7 + 0.6 * p()]);
            l.push(i);
          }
          return { layers: l };
        },
        draw(e, t, l, o, i, s, r, c) {
          const f = c.U,
            d = o.col || "#ffffff",
            h = o.wind || 0.05;
          for (let c = 0; c < 3; c++) {
            const u = f * (0.13 + 0.17 * c) * (o.size || 1),
              m = l * (0.04 + 0.04 * c) * (o.speed || 1);
            ((e.fillStyle = n(d, (o.a || 0.85) * (0.35 + 0.3 * c))),
              e.beginPath());
            for (const o of i.layers[c])
              ((o[1] += m * o[3] * r),
                (o[0] += (h * m * 2 + Math.sin(0.8 * s + o[2]) * f * 1.2) * r),
                o[1] > l + u && ((o[1] = -u), (o[0] = p() * t)),
                o[0] > t + u && (o[0] -= t + 2 * u),
                o[0] < -u && (o[0] += t + 2 * u),
                e.moveTo(o[0] + u, o[1]),
                e.arc(o[0], o[1], u * o[3], 0, a));
            e.fill();
          }
        },
      }));
    const y = {
      petal: {
        v: [0.04, 0.05],
        cols: ["#ffd1dc", "#f8b4c8", "#fff0f4"],
        s: 0.55,
        spin: 1.6,
      },
      leaf: {
        v: [0.05, 0.06],
        cols: ["#e07a3c", "#c9502e", "#e8a33d", "#a8432a", "#d9b44a"],
        s: 0.75,
        spin: 2.2,
      },
      dust: { v: [0.006, 0.004], cols: ["#fff3d6"], s: 0.14, glow: !0 },
      ember: {
        v: [0, -0.12],
        cols: ["#ffb347", "#ff8a3d", "#ffd27a"],
        s: 0.16,
        glow: !0,
        add: !0,
      },
      marine: { v: [0.004, 0.012], cols: ["#d8ecf5", "#a9d5e6"], s: 0.12 },
      bubble: { v: [0, -0.07], cols: ["#d4f3ff"], s: 0.35, bubble: !0 },
      pollen: {
        v: [0.01, -0.004],
        cols: ["#fff6c2", "#f7f0d0"],
        s: 0.12,
        glow: !0,
      },
      spark: {
        v: [0, -0.02],
        cols: ["#bff6ff", "#8fe9ff"],
        s: 0.14,
        glow: !0,
        add: !0,
      },
    };
    function g(e, t, l) {
      const o = 0.42 * e,
        n = h(e, o),
        i = n.getContext("2d"),
        s = 0.78 * o,
        f = [],
        d = 9 + ((7 * l()) | 0);
      for (let t = 0; t < d; t++) {
        const t = 0.12 + 0.76 * l(),
          a = 1 - 2 * Math.abs(t - 0.5),
          n = o * (0.14 + 0.2 * l()) * (0.55 + 0.6 * a);
        f.push([t * e, s - 0.6 * n - a * o * 0.22 * l(), n]);
      }
      i.beginPath();
      for (const e of f)
        (i.moveTo(e[0] + e[2], e[1]), i.arc(e[0], e[1], e[2], 0, a));
      (i.rect(0.14 * e, s - 0.12 * o, 0.72 * e, 0.12 * o),
        (i.fillStyle = r(i, 0, 0.15 * o, 0, s, [
          [0, t.lit || "#ffffff"],
          [0.55, t.col || "#e8edf5"],
          [1, t.dark || "#b9c3d3"],
        ])),
        i.fill(),
        i.save(),
        i.clip());
      for (const e of f)
        ((i.fillStyle = c(
          i,
          e[0] + (t.lx || -0.4) * e[2] * 0.6,
          e[1] - 0.5 * e[2],
          0,
          e[2],
          [
            [0, t.lit || "#ffffff", 0.7],
            [1, t.lit || "#ffffff", 0],
          ],
        )),
          i.fillRect(e[0] - e[2], e[1] - e[2], 2 * e[2], 2 * e[2]));
      return (i.restore(), u(n, Math.max(1, e * (t.soft || 0.012))));
    }
    ((t.drift = {
      init(e, t) {
        const l = y[e.kind],
          o = Math.max(1, Math.round(m(t, e.n || 40))),
          n = [];
        for (let t = 0; t < o; t++)
          n.push({
            x: p(),
            y: p(),
            ph: p() * a,
            rot: p() * a,
            s: 0.6 + 0.8 * p(),
            z: p(),
            col: (e.cols || l.cols)[(p() * (e.cols || l.cols).length) | 0],
            life: p(),
          });
        return { a: n, K: l };
      },
      draw(e, t, l, o, n, i, s, r) {
        const c = n.K,
          h = r.U,
          u = o.x0 || 0,
          m = null == o.x1 ? 1 : o.x1,
          y = o.y0 || 0,
          g = null == o.y1 ? 1 : o.y1,
          b = null != o.vx ? o.vx : c.v[0],
          v = null != o.vy ? o.vy : c.v[1];
        c.add && (e.globalCompositeOperation = "lighter");
        for (const r of n.a) {
          const n = 0.5 + r.z;
          ((r.x +=
            (b * n + 0.01 * Math.sin(0.7 * i + r.ph)) * s * (o.speed || 1)),
            (r.y +=
              (v * n + 0.004 * Math.cos(0.5 * i + r.ph)) *
              s *
              (o.speed || 1) *
              (t / l)),
            (r.rot += (c.spin || 0) * s * (r.s - 0.9)),
            r.y > 1.05 && ((r.y = -0.05), (r.x = p())),
            r.y < -0.05 && ((r.y = 1.05), (r.x = p())),
            r.x > 1.05 && (r.x = -0.05),
            r.x < -0.05 && (r.x = 1.05));
          const w = (u + r.x * (m - u)) * t,
            k = (y + r.y * (g - y)) * l,
            x = c.s * h * r.s * (0.6 + 0.8 * r.z) * (o.size || 1);
          let S = (o.a || 0.8) * (0.4 + 0.6 * r.z);
          (o.fadeEdge && (S *= Math.min(1, 6 * r.y, 6 * (1 - r.y))),
            c.glow
              ? ("ember" === o.kind &&
                  (S *= 0.5 + 0.5 * Math.sin(9 * i + r.ph)),
                d(e, f(r.col), w, k, 4 * x, 0.55 * S),
                (e.globalAlpha = S),
                (e.fillStyle = r.col),
                e.fillRect(w - x / 2, k - x / 2, x, x))
              : c.bubble
                ? ((e.globalAlpha = 0.7 * S),
                  (e.strokeStyle = r.col),
                  (e.lineWidth = 0.06 * h),
                  e.beginPath(),
                  e.arc(w, k, x, 0, a),
                  e.stroke(),
                  (e.globalAlpha = S),
                  (e.fillStyle = "#ffffff"),
                  e.fillRect(w - 0.45 * x, k - 0.5 * x, 0.25 * x, 0.25 * x))
                : "marine" === o.kind
                  ? ((e.globalAlpha = 0.6 * S),
                    (e.fillStyle = r.col),
                    e.fillRect(w, k, x, x))
                  : (e.save(),
                    e.translate(w, k),
                    e.rotate(r.rot),
                    e.scale(
                      1,
                      0.8 * Math.abs(Math.cos(0.7 * r.rot + r.ph)) + 0.2,
                    ),
                    (e.globalAlpha = S),
                    (e.fillStyle = r.col),
                    e.beginPath(),
                    "leaf" === o.kind
                      ? (e.moveTo(-x, 0),
                        e.quadraticCurveTo(0, 0.7 * -x, x, 0),
                        e.quadraticCurveTo(0, 0.7 * x, -x, 0))
                      : (e.moveTo(0, 0.5 * -x),
                        e.bezierCurveTo(
                          0.9 * x,
                          0.9 * -x,
                          0.9 * x,
                          0.5 * x,
                          0,
                          0.6 * x,
                        ),
                        e.bezierCurveTo(
                          0.9 * -x,
                          0.5 * x,
                          0.9 * -x,
                          0.9 * -x,
                          0,
                          0.5 * -x,
                        )),
                    e.fill(),
                    e.restore()));
        }
        ((e.globalAlpha = 1), (e.globalCompositeOperation = "source-over"));
      },
    }),
      (t.fireflies = {
        init(e, t) {
          const l = Math.round(m(t, e.n || 30)),
            o = [];
          for (let e = 0; e < l; e++)
            o.push([p(), p(), p() * a, 0.3 + 0.8 * p(), p() * a, 0.5 + p()]);
          return { a: o };
        },
        draw(e, t, a, l, o, n, i, s) {
          const r = l.col || "#e9ff8f",
            c = s.U,
            h = l.y0 || 0.4,
            u = l.y1 || 0.95;
          e.globalCompositeOperation = "lighter";
          for (const i of o.a) {
            const o =
                (i[0] +
                  0.05 * Math.sin(0.13 * n * i[3] + i[2]) +
                  0.02 * Math.sin(0.31 * n + i[4])) *
                t,
              s =
                (h + (u - h) * i[1] + 0.03 * Math.cos(0.17 * n * i[3] + i[2])) *
                a,
              m = Math.pow(Math.max(0, Math.sin(0.9 * n * i[5] + i[4])), 3),
              p = c * (0.4 + 0.6 * i[1]) * (l.size || 1);
            (d(e, f(r), o, s, 6 * p, 0.5 * m),
              d(e, f("#ffffff"), o, s, 1.2 * p, 0.9 * m));
          }
          ((e.globalAlpha = 1), (e.globalCompositeOperation = "source-over"));
        },
      }),
      (t.twinkle = {
        init(e, t) {
          const l = Math.round(m(t, e.n || 40)),
            o = [];
          for (let t = 0; t < l; t++)
            o.push([
              p(),
              Math.pow(p(), 1.3) * (e.y1 || 0.6),
              p() * a,
              0.6 + 2 * p(),
            ]);
          return { a: o, next: 4 + 8 * p(), shoot: null };
        },
        draw(e, t, a, l, o, n, i, s) {
          const c = s.U;
          e.globalCompositeOperation = "screen";
          for (const l of o.a) {
            const o = 0.55 + 0.45 * Math.sin(n * l[3] + l[2]);
            (d(e, f("#e8eeff"), l[0] * t, l[1] * a, 0.9 * c * o, 0.7 * o),
              (e.globalAlpha = o),
              (e.fillStyle = "#fff"),
              e.fillRect(
                l[0] * t - 0.08 * c,
                l[1] * a - 0.08 * c,
                0.16 * c,
                0.16 * c,
              ));
          }
          if (
            !1 !== l.shooting &&
            ((o.next -= i),
            o.next < 0 &&
              !o.shoot &&
              ((o.shoot = {
                x: 0.7 * p() + 0.15,
                y: 0.3 * p(),
                a: 0.35 + 0.4 * p(),
                k: 0,
              }),
              (o.next = 7 + 16 * p())),
            o.shoot)
          ) {
            const l = o.shoot;
            l.k += i / 0.9;
            const n = 0.16 * t,
              s = l.x * t + Math.cos(l.a) * n * l.k,
              f = l.y * a + Math.sin(l.a) * n * l.k,
              d = Math.sin(Math.min(1, l.k) * Math.PI);
            ((e.globalAlpha = 1),
              (e.strokeStyle = r(
                e,
                s,
                f,
                s - Math.cos(l.a) * n * 0.5,
                f - Math.sin(l.a) * n * 0.5,
                [
                  [0, "#ffffff", d],
                  [1, "#ffffff", 0],
                ],
              )),
              (e.lineWidth = 0.14 * c),
              e.beginPath(),
              e.moveTo(s, f),
              e.lineTo(
                s - Math.cos(l.a) * n * 0.5,
                f - Math.sin(l.a) * n * 0.5,
              ),
              e.stroke(),
              l.k > 1 && (o.shoot = null));
          }
          ((e.globalAlpha = 1), (e.globalCompositeOperation = "source-over"));
        },
      }),
      (t.aurora = {
        init(e, t) {
          if (e.mirror) return {};
          const l = (
            e.ribbons || [
              {
                y: 0.25,
                amp: 0.06,
                h: 0.22,
                c1: "#5dffb4",
                c2: "#3aa0ff",
                sp: 0.12,
              },
              {
                y: 0.18,
                amp: 0.05,
                h: 0.16,
                c1: "#b48bff",
                c2: "#ff7ad9",
                sp: -0.08,
              },
            ]
          ).map((e) => {
            const t = h(4, 160),
              l = t.getContext("2d");
            return (
              (l.fillStyle = r(l, 0, 160, 0, 0, [
                [0, e.c1, 0],
                [0.04, e.c1, 0.95],
                [0.25, e.c1, 0.55],
                [0.7, e.c2, 0.18],
                [1, e.c2, 0],
              ])),
              l.fillRect(0, 0, 4, 160),
              Object.assign({ spr: t, ph: p() * a }, e)
            );
          });
          return (t.store.aurora = { ribbons: l });
        },
        draw(e, t, a, l, o, n, i, s) {
          if ((l.mirror && (o = s.store.aurora), !o)) return;
          const r = (t / 150) * 2.6;
          e.globalCompositeOperation = "screen";
          const c = (i) => {
            for (const s of o.ribbons)
              for (let o = -2; o <= 152; o++) {
                const c = o / 150,
                  f = c * t,
                  d =
                    (s.y +
                      Math.sin(5.2 * c + n * s.sp + s.ph) * s.amp +
                      Math.sin(13 * c - n * s.sp * 1.7) * s.amp * 0.3) *
                    a,
                  h =
                    s.h * a * (0.65 + 0.35 * Math.sin(7 * c + 0.21 * n + s.ph)),
                  u =
                    0.55 *
                    (l.a || 0.6) *
                    (0.35 +
                      0.65 *
                        Math.pow(
                          0.5 + 0.5 * Math.sin(9 * c - 0.35 * n + s.ph),
                          2,
                        )) *
                    (0.85 + 0.15 * Math.sin(61 * c + 0.4 * n));
                if (((e.globalAlpha = u * (i ? 0.28 : 1)), i)) {
                  const t = l.mirror * a;
                  e.drawImage(s.spr, f, t + (t - d), r, 0.6 * h);
                } else e.drawImage(s.spr, f, d - h, r, h);
              }
          };
          (l.mirror
            ? (e.save(),
              e.beginPath(),
              e.rect(0, l.mirror * a, t, a),
              e.clip(),
              c(!0),
              e.restore())
            : c(!1),
            (e.globalAlpha = 1),
            (e.globalCompositeOperation = "source-over"));
        },
      }),
      (t.clouds = {
        init(e, t, a) {
          const l = e.n || 6,
            n = [];
          for (let i = 0; i < l; i++) {
            const l =
              (e.w || 0.32) * t.W * (0.6 + 0.8 * a()) * (t.portrait ? 1.6 : 1);
            n.push({
              spr: g(l, e, a),
              x: a() * (t.W + l) - l,
              y: o(e.y0 || 0.05, e.y1 || 0.35, a()) * t.H,
              z: a(),
            });
          }
          return (n.sort((e, t) => e.z - t.z), { a: n });
        },
        draw(e, t, a, l, o, n, i) {
          for (const a of o.a) {
            a.x += t * (l.speed || 0.004) * (0.5 + a.z) * i;
            const o = a.spr.width;
            (a.x > t + 0.1 * o && (a.x = -o),
              (e.globalAlpha = (l.a || 0.9) * (0.55 + 0.45 * a.z)),
              e.drawImage(a.spr, a.x, a.y - 0.7 * a.spr.height));
          }
          e.globalAlpha = 1;
        },
      }),
      (t.fog = {
        init: (e, t, a) => ({
          bands: (
            e.bands || [
              {
                y: e.y || 0.7,
                h: e.h || 0.12,
                a: e.a || 0.35,
                sp: e.sp || 0.01,
              },
            ]
          ).map((l) => {
            const o = 1.5 * t.W,
              n = l.h * t.H * 2.4,
              i = h(o, n),
              s = i.getContext("2d");
            for (let t = 0; t < 26; t++) {
              const t = a() * o,
                l = n * (0.35 + 0.3 * a()),
                i = o * (0.08 + 0.14 * a());
              (s.save(),
                s.translate(t, l),
                s.scale(1, 0.32),
                d(s, f(e.col || "#ffffff"), 0, 0, i, 0.25 + 0.35 * a()),
                d(s, f(e.col || "#ffffff"), t > o / 2 ? -o : o, 0, i, 0.25),
                s.restore());
            }
            return Object.assign({ spr: i, off: a() * o }, l);
          }),
        }),
        draw(e, t, a, l, o, n, i) {
          for (const l of o.bands) {
            l.off = (l.off + t * l.sp * i) % l.spr.width;
            const o = l.y * a - l.spr.height / 2;
            ((e.globalAlpha =
              l.a * (0.85 + 0.15 * Math.sin(0.1 * n + 9 * l.y))),
              e.drawImage(l.spr, l.off - l.spr.width, o),
              e.drawImage(l.spr, l.off, o));
          }
          e.globalAlpha = 1;
        },
      }),
      (t.rays = {
        init(e, t, a) {
          const l = t.W,
            o = t.H,
            n = h(l, o),
            i = n.getContext("2d"),
            s = e.x * l,
            c = (e.y || -0.1) * o,
            f = e.n || 9;
          for (let t = 0; t < f; t++) {
            const n =
                (e.a0 || 0.1) +
                (t - f / 2) * (e.spread || 0.09) +
                0.04 * (a() - 0.5),
              d = l * (0.015 + 0.04 * a()),
              h = 1.6 * o,
              u = s + Math.sin(n) * h,
              m = c + Math.cos(n) * h;
            ((i.fillStyle = r(i, s, c, u, m, [
              [0, e.col || "#fff6dc", (e.i || 0.25) * (0.5 + 0.5 * a())],
              [0.75, e.col || "#fff6dc", 0],
            ])),
              i.beginPath(),
              i.moveTo(s - 0.1 * d, c),
              i.lineTo(s + 0.1 * d, c),
              i.lineTo(u + 2.2 * d, m),
              i.lineTo(u - 2.2 * d, m),
              i.fill());
          }
          return { spr: u(n, 1.2 * t.U) };
        },
        draw(e, t, a, l, o, n) {
          ((e.globalCompositeOperation = "screen"),
            (e.globalAlpha =
              0.65 + 0.35 * Math.sin(0.23 * n) * Math.sin(0.11 * n + 1)),
            e.drawImage(o.spr, Math.sin(0.07 * n) * t * 0.01, 0),
            (e.globalAlpha = 1),
            (e.globalCompositeOperation = "source-over"));
        },
      }));
    let b = null;
    function v() {
      if (b) return b;
      const t = 160,
        a = h(t, t),
        o = a.getContext("2d"),
        n = o.createImageData(t, t),
        i = e.rng(5),
        s = [];
      for (let e = 0; e < 18; e++) s.push([i() * t, i() * t]);
      for (let e = 0; e < t; e++)
        for (let a = 0; a < t; a++) {
          let o = 1e9,
            i = 1e9;
          for (const l of s)
            for (let n = -1; n <= 1; n++)
              for (let s = -1; s <= 1; s++) {
                const r = Math.hypot(a - l[0] - n * t, e - l[1] - s * t);
                r < o ? ((i = o), (o = r)) : r < i && (i = r);
              }
          const r = 255 * Math.pow(l(1 - (i - o) / 7, 0, 1), 2.2),
            c = 4 * (e * t + a);
          ((n.data[c] = n.data[c + 1] = n.data[c + 2] = 255),
            (n.data[c + 3] = r));
        }
      return (o.putImageData(n, 0, 0), (b = u(a, 1.2)));
    }
    ((t.caustics = {
      init: (e, t) => ({ tile: v() }),
      draw(e, t, a, l, o, n, i, s) {
        const r = (l.scale || 1) * s.U * 0.22,
          c = (l.y0 || 0) * a;
        (e.save(),
          (e.globalCompositeOperation = "screen"),
          e.beginPath(),
          e.rect(0, c, t, a - c),
          e.clip());
        for (let i = 0; i < 2; i++) {
          const s = e.createPattern(o.tile, "repeat"),
            f = new DOMMatrix()
              .translate(
                80 * Math.sin(0.05 * n + i) * r + n * (i ? -6 : 9) * r,
                n * (i ? 4 : -3) * r,
              )
              .scale(r * (i ? 1.3 : 1));
          (s.setTransform && s.setTransform(f),
            (e.globalAlpha = (l.a || 0.12) * (i ? 0.7 : 1)),
            (e.fillStyle = s),
            e.fillRect(0, c, t, a - c));
        }
        e.restore();
      },
    }),
      (t.reflect = {
        init(e, t, a, l) {
          const o = t.W,
            n = t.H,
            i = Math.round(e.y * n),
            s = h(o, i + 2),
            r = s.getContext("2d");
          for (const e of l)
            "plate" === e.kind && r.drawImage(e.canvas, -t.mx * o, -t.my * n);
          const c = h(o, n - i),
            f = c.getContext("2d");
          if (
            (f.save(),
            f.translate(0, i),
            f.scale(1, -1),
            f.drawImage(u(s, t.U * (null == e.blur ? 0.25 : e.blur)), 0, 0),
            f.restore(),
            e.k && 1 !== e.k)
          ) {
            const t = h(o, n - i);
            return (
              t.getContext("2d").drawImage(c, 0, 0, o, (n - i) * e.k),
              { m: t, hy: i }
            );
          }
          return { m: c, hy: i };
        },
        draw(e, t, a, l, o, i, s, c) {
          const f = o.hy,
            d = Math.max(2, Math.round(0.35 * c.U)),
            h = (l.amp || 0.5) * c.U,
            u = o.m.height;
          for (let a = 0; a < u; a += d) {
            const l = a / u,
              n =
                Math.sin(((0.09 * a) / c.U) * 9 + 1.3 * i) *
                  h *
                  (0.3 + 1.4 * l) +
                Math.sin(((0.031 * a) / c.U) * 9 - 0.7 * i) * h * 0.6;
            e.drawImage(o.m, 0, a, t, d, n, f + a, t, d);
          }
          if (
            ((e.fillStyle = r(e, 0, f, 0, a, [
              [0, l.col || "#0b1a2b", null == l.a0 ? 0.25 : l.a0],
              [1, l.col || "#0b1a2b", null == l.a1 ? 0.75 : l.a1],
            ])),
            e.fillRect(0.05 * -t, f, 1.1 * t, a - f),
            !1 !== l.lines)
          ) {
            ((e.strokeStyle = n(l.lineCol || "#ffffff", l.lineA || 0.08)),
              (e.lineWidth = 0.08 * c.U),
              e.beginPath());
            for (let l = 0; l < 26; l++) {
              const o =
                  f + Math.pow((0.618 * l + 0.012 * i) % 1, 1.8) * (a - f),
                n =
                  t *
                  (0.04 + ((0.37 * l) % 1) * 0.1) *
                  (0.4 + (o - f) / (a - f)),
                s = ((((0.381 * l + Math.sin(0.05 * i + l)) % 1) + 1) % 1) * t;
              (e.moveTo(s, o), e.lineTo(s + n, o));
            }
            e.stroke();
          }
        },
      }),
      (t.sea = {
        init(e, t) {
          const l = [];
          for (let e = 0; e < Math.round(m(t, 120)); e++)
            l.push([p(), p(), p() * a, 1 + 3 * p()]);
          return { g: l };
        },
        draw(e, t, a, l, o, i, s, c) {
          const f = l.y * a,
            d = c.U,
            h = (null == l.lx ? 0.5 : l.lx) * t,
            u = l.shore ? l.shore * a : 1.1 * a;
          e.globalCompositeOperation = "screen";
          for (const a of o.g) {
            const o = Math.pow(a[1], 1.6),
              n = f + o * (u - f),
              s = t * (0.015 + 0.16 * o) * (l.spread || 1),
              r =
                h +
                2 * (a[0] - 0.5) * s * (0.4 + 0.6 * Math.abs(Math.sin(a[2]))),
              c =
                Math.max(0, Math.sin(i * a[3] + a[2]) - 0.35) *
                (1 - (Math.abs(r - h) / s) * 0.8);
            c <= 0 ||
              ((e.globalAlpha = c * (l.ga || 0.8)),
              (e.fillStyle = l.glint || "#fff3d8"),
              e.fillRect(r, n, d * (0.4 + 2.4 * o), d * (0.06 + 0.14 * o)));
          }
          ((e.globalAlpha = 1),
            (e.globalCompositeOperation = "source-over"),
            (e.strokeStyle = n(l.line || "#ffffff", l.la || 0.07)),
            (e.lineWidth = 0.1 * d),
            e.beginPath());
          for (let a = 0; a < 40; a++) {
            const l = Math.pow((0.618 * a) % 1, 1.7),
              o = f + l * (u - f) + Math.sin(0.6 * i + a) * d * 0.2 * l,
              n = t * (0.03 + 0.12 * l),
              s =
                ((((0.37 * a + 0.006 * i * (a % 2 ? 1 : -1)) % 1) + 1) % 1) *
                  t *
                  1.2 -
                0.1 * t;
            (e.moveTo(s, o),
              e.quadraticCurveTo(s + n / 2, o - 0.15 * d * l, s + n, o));
          }
          if ((e.stroke(), l.shore)) {
            const o = 0.5 * Math.sin(0.45 * i) + 0.5,
              n = u + o * (l.surge || 0.06) * a;
            ((e.fillStyle = r(e, 0, u, 0, n + 2 * d, [
              [0, l.wet || "#000000", 0],
              [1, l.wet || "#000000", 0.25],
            ])),
              e.fillRect(0, u, t, n - u + 2 * d),
              e.beginPath(),
              e.moveTo(-10, n - 3 * d));
            for (let a = 0; a <= t + 20; a += t / 40)
              e.lineTo(
                a,
                n +
                  Math.sin((a / t) * 23 + 0.9 * i) * d * 0.6 +
                  Math.sin((a / t) * 61 - i) * d * 0.3,
              );
            (e.lineTo(t + 20, n - 4 * d),
              e.closePath(),
              (e.fillStyle = r(e, 0, n - 4 * d, 0, n + d, [
                [0, l.foam || "#ffffff", 0],
                [0.8, l.foam || "#ffffff", 0.22 * (0.5 + 0.5 * o)],
                [1, l.foam || "#ffffff", 0.5],
              ])),
              e.fill());
          }
        },
      }),
      (t.birds = {
        init: () => ({ flock: null, next: 3 + 10 * p() }),
        draw(e, t, l, n, i, s, r, c) {
          if (((i.next -= r), !i.flock && i.next < 0)) {
            const e = p() < 0.5 ? 1 : -1,
              t = 4 + ((6 * p()) | 0),
              s = o(n.y0 || 0.12, n.y1 || 0.35, p()) * l,
              r = [];
            for (let l = 0; l < t; l++)
              r.push([
                0.025 * -l * e + 0.01 * (p() - 0.5),
                (l % 2 ? 1 : -1) * Math.ceil(l / 2) * 0.012 +
                  0.01 * (p() - 0.5),
                p() * a,
              ]);
            ((i.flock = {
              dir: e,
              y: s,
              x: e > 0 ? -0.05 : 1.05,
              b: r,
              s: 0.6 + 0.6 * p(),
            }),
              (i.next = 16 + 26 * p()));
          }
          if (!i.flock) return;
          const f = i.flock;
          ((f.x += 0.035 * f.dir * r),
            (e.strokeStyle = n.col || "#1b1d26"),
            (e.lineWidth = 0.16 * c.U),
            (e.lineCap = "round"),
            e.beginPath());
          for (const a of f.b) {
            const o = (f.x + a[0]) * t,
              n = f.y + a[1] * l + Math.sin(0.8 * s + a[2]) * c.U * 0.4,
              i = 0.9 * c.U * f.s,
              r = Math.sin(7 * s + a[2]) * i * 0.55;
            (e.moveTo(o - i, n - r),
              e.quadraticCurveTo(o - 0.4 * i, n - 0.2 * i, o, n),
              e.quadraticCurveTo(o + 0.4 * i, n - 0.2 * i, o + i, n - r));
          }
          (e.stroke(),
            ((f.dir > 0 && f.x > 1.2) || (f.dir < 0 && f.x < -0.2)) &&
              (i.flock = null));
        },
      }),
      (t.lightning = {
        init: () => ({ next: 6 + 10 * p(), bolt: null, k: 0 }),
        draw(t, a, l, o, i, s, r, c) {
          if (((i.next -= r), i.next < 0)) {
            i.next = (o.every || 14) * (0.5 + p());
            const t = [];
            let n = (0.15 + 0.7 * p()) * a,
              s = 0;
            const r = (o.y || 0.6) * l;
            for (; s < r;)
              (t.push([n, s]),
                (s += l * (0.02 + 0.04 * p())),
                (n += (p() - 0.5) * a * 0.05));
            ((i.bolt = t), (i.k = 0), e.flash(o.flash || 0.35));
          }
          if (i.bolt) {
            i.k += r;
            const e =
              i.k < 0.08
                ? 1
                : i.k < 0.16
                  ? 0.25
                  : i.k < 0.24
                    ? 0.9
                    : Math.max(0, 1 - 4 * (i.k - 0.24));
            if (e <= 0) return void (i.bolt = null);
            t.globalCompositeOperation = "lighter";
            for (const [a, l] of [
              [1.6, 0.18],
              [0.35, 0.9],
            ])
              ((t.strokeStyle = n("#e6ecff", e * l)),
                (t.lineWidth = c.U * a),
                (t.lineJoin = "round"),
                t.beginPath(),
                i.bolt.forEach((e, a) =>
                  a ? t.lineTo(e[0], e[1]) : t.moveTo(e[0], e[1]),
                ),
                t.stroke());
            t.globalCompositeOperation = "source-over";
          }
        },
      }),
      (t.lights = {
        init: (e, t) => ({
          ph: (("function" == typeof e.list ? e.list(t) : e.list) || []).map(
            () => 100 * p(),
          ),
        }),
        draw(e, t, a, l, o, n, i, s) {
          ((e.globalCompositeOperation = l.mode || "screen"),
            ("function" == typeof l.list ? l.list(s) : l.list).forEach(
              (l, i) => {
                const r = o.ph[i] || 0,
                  c = l.f
                    ? (0.4 * Math.sin(7.3 * n + r) +
                        0.35 * Math.sin(13.1 * n + 2 * r) +
                        0.25 * Math.sin(2.1 * n + r)) *
                      l.f
                    : 0,
                  h = l.b ? 0.15 * Math.sin(n * l.b + r) : 0;
                d(
                  e,
                  f(l.col),
                  l.x * t,
                  l.y * a,
                  l.r * (l.ru ? s.U : Math.max(t, a)) * (1 + 0.08 * c),
                  (l.a || 0.5) * (1 + 0.25 * c + h),
                );
              },
            ),
            (e.globalAlpha = 1),
            (e.globalCompositeOperation = "source-over"));
        },
      }));
    let w = null;
    ((t.fire = {
      init: (e) => ({ f: [], e: [], acc: 0 }),
      draw(e, t, l, o, n, i, s, r) {
        const u = r.U,
          m = o.from ? r.store[o.from] : o,
          y = m.x * t,
          g = m.y * l,
          b = (m.w || 8) * u,
          v = (m.h || 10) * u,
          k = (function () {
            if (w) return w;
            const e = h(64, 128),
              t = e.getContext("2d");
            return (
              t.save(),
              t.translate(32, 80),
              t.scale(1, 1.9),
              (t.fillStyle = c(t, 0, 0, 0, 30, [
                [0, "#ffffff", 1],
                [0.2, "#fff1b8", 0.9],
                [0.5, "#ffb347", 0.45],
                [1, "#ff6a1a", 0],
              ])),
              t.beginPath(),
              t.arc(0, 0, 30, 0, a),
              t.fill(),
              t.restore(),
              (w = e)
            );
          })();
        for (n.acc += s * (o.rate || 90); n.acc > 1;)
          (n.acc--,
            n.f.push([
              y + (p() - 0.5) * b * (0.4 + 0.6 * p()),
              g,
              0,
              0.6 + 0.7 * p(),
              (p() - 0.5) * u * 3,
            ]));
        (p() < s * (o.sparks || 4) &&
          n.e.push([
            y + (p() - 0.5) * b * 0.5,
            g - 0.3 * v,
            (p() - 0.5) * u * 6,
            -u * (10 + 14 * p()),
            0,
          ]),
          (e.globalCompositeOperation = "lighter"),
          d(
            e,
            f("#ff9a3c"),
            y,
            g - 0.3 * v,
            1.6 * v * (1 + 0.04 * Math.sin(9 * i)),
            0.18,
          ));
        for (let t = n.f.length - 1; t >= 0; t--) {
          const a = n.f[t];
          if (((a[2] += s / a[3]), a[2] >= 1)) {
            n.f.splice(t, 1);
            continue;
          }
          const l = a[2],
            o = 0.36 * b * (1 - 0.75 * l),
            r =
              a[0] +
              Math.sin(6 * i + 10 * a[3]) * u * 0.5 * l +
              a[4] * l +
              (y - a[0]) * l * 0.6,
            c = g - l * v;
          ((e.globalAlpha = (1 - l) * (l < 0.1 ? 10 * l : 1) * 0.55),
            e.drawImage(k, r - o / 2, c - 1.25 * o, o, 2 * o));
        }
        e.fillStyle = "#ffd27a";
        for (let t = n.e.length - 1; t >= 0; t--) {
          const a = n.e[t];
          ((a[4] += s),
            a[4] > 1.6
              ? n.e.splice(t, 1)
              : ((a[0] += a[2] * s + Math.sin(5 * i + t) * u * 0.1),
                (a[1] += a[3] * s),
                (a[3] *= 0.99),
                (e.globalAlpha = 0.9 * (1 - a[4] / 1.6)),
                e.fillRect(a[0], a[1], 0.18 * u, 0.18 * u)));
        }
        ((e.globalAlpha = 1), (e.globalCompositeOperation = "source-over"));
      },
    }),
      (t.smoke = {
        init: () => ({ a: [], acc: 0 }),
        draw(e, t, l, o, n, i, s, r) {
          const c = r.U;
          let h = o.from ? r.store[o.from] : [o];
          if (!h) return;
          for (
            Array.isArray(h) || (h = [h]),
              n.acc += s * (o.rate || 3) * h.length;
            n.acc > 1;
          )
            (n.acc--,
              n.a.push([0, p() * a, 0.8 + 0.6 * p(), (p() * h.length) | 0]));
          const u = o.life || 5,
            m = (o.rise || 14) * c,
            y = (o.size || 2) * c;
          e.globalCompositeOperation = o.mode || "screen";
          for (let a = n.a.length - 1; a >= 0; a--) {
            const r = n.a[a];
            if (((r[0] += s / u), r[0] >= 1)) {
              n.a.splice(a, 1);
              continue;
            }
            const p = h[r[3] % h.length],
              g = r[0],
              b =
                p.x * t +
                Math.sin(5 * g + r[1] + 0.6 * i) * c * (o.wobble || 1.2) * g +
                (o.wind || 0) * c * 20 * g * g,
              v = p.y * l - g * m;
            d(
              e,
              f(o.col || "#ffffff"),
              b,
              v,
              y * (0.6 + 2.4 * g) * r[2],
              (o.a || 0.18) * Math.sin(g * Math.PI) * (1 - 0.4 * g),
            );
          }
          ((e.globalAlpha = 1), (e.globalCompositeOperation = "source-over"));
        },
      }));
    let k = null;
    function x() {
      if (k) return k;
      const e = h(64, 64),
        t = e.getContext("2d");
      return (
        (t.fillStyle = c(t, 32, 32, 0, 32, [
          [0, "#ffffff", 0.1],
          [0.72, "#ffffff", 0.16],
          [0.86, "#0a0f18", 0.35],
          [1, "#0a0f18", 0],
        ])),
        t.beginPath(),
        t.arc(32, 32, 32, 0, a),
        t.fill(),
        (t.fillStyle = c(t, 24.32, 21.76, 0, 10.24, [
          [0, "#ffffff", 0.9],
          [1, "#ffffff", 0],
        ])),
        t.beginPath(),
        t.arc(24.32, 21.76, 10.24, 0, a),
        t.fill(),
        (t.fillStyle = c(t, 35.2, 49.92, 0, 10.24, [
          [0, "#ffffff", 0.45],
          [1, "#ffffff", 0],
        ])),
        t.beginPath(),
        t.arc(35.2, 49.92, 10.24, 0, a),
        t.fill(),
        (k = e)
      );
    }
    function S(e, t, a) {
      return {
        x: p() * e.w,
        y: a ? p() * e.h : 2 * -t,
        r: t * (0.45 + 0.55 * p()),
        v: 0,
        ph: 9 * p(),
        wait: a ? 6 * p() : 4 * p(),
        trail: [],
      };
    }
    ((t.glass = {
      init(e, t, a) {
        const l =
            e.clip && t.room ? t.room[e.clip] : { x: 0, y: 0, w: t.W, h: t.H },
          o = h(l.w, l.h),
          n = o.getContext("2d"),
          i = x(),
          s = t.U,
          r = Math.round(
            ((l.w * l.h) / (s * s)) * 0.16 * (e.n || 1) * t.density,
          );
        for (let e = 0; e < r; e++) {
          const e = Math.pow(a(), 3),
            t = s * (0.1 + 0.6 * e);
          ((n.globalAlpha = 0.12 + 0.75 * e),
            n.drawImage(
              i,
              a() * l.w - t,
              a() * l.h - t,
              2 * t,
              2 * t * (0.9 + 0.25 * a()),
            ));
        }
        const c = [];
        for (let t = 0; t < Math.round((l.w / (6 * s)) * (e.run || 1)); t++)
          c.push(S(l, s, !0));
        return { st: o, run: c, rect: l };
      },
      draw(e, t, a, l, o, n, i, s) {
        const { rect: r } = o,
          c = s.U,
          f = x();
        e.drawImage(o.st, r.x, r.y);
        for (const t of o.run) {
          ((t.wait -= i),
            t.wait < 0 &&
              ((t.v =
                t.v > 0
                  ? p() < 0.8 * i
                    ? 0
                    : t.v
                  : p() < 1.5 * i
                    ? c * (4 + 26 * p())
                    : 0),
              (t.y += t.v * i),
              (t.x += Math.sin(0.05 * t.y + t.ph) * c * 0.02),
              t.v > 0 &&
                (0 === t.trail.length ||
                  t.y - t.trail[t.trail.length - 1][1] > 0.7 * c) &&
                t.trail.push([
                  t.x + (p() - 0.5) * c * 0.2,
                  t.y,
                  t.r * (0.25 + 0.25 * p()),
                  0,
                ])));
          for (let a = t.trail.length - 1; a >= 0; a--) {
            const l = t.trail[a];
            ((l[3] += i),
              l[3] > 14
                ? t.trail.splice(a, 1)
                : ((e.globalAlpha = 1 - l[3] / 14),
                  e.drawImage(
                    f,
                    r.x + l[0] - l[2],
                    r.y + l[1] - l[2],
                    2 * l[2],
                    2 * l[2],
                  )));
          }
          ((e.globalAlpha = 1),
            e.drawImage(
              f,
              r.x + t.x - t.r,
              r.y + t.y - 1.2 * t.r,
              2 * t.r,
              2.5 * t.r,
            ),
            t.y > r.h + t.r &&
              Object.assign(t, S(r, c, !1), { trail: t.trail }));
        }
      },
    }),
      (t.lanterns = {
        init(e, t) {
          const l = [];
          for (let o = 0; o < Math.round(m(t, e.n || 14)); o++)
            l.push([p(), p(), p() * a, 0.3 + 0.9 * p()]);
          return { a: l };
        },
        draw(e, t, a, l, i, s, c, h) {
          const u = h.U,
            m = (l.water || 1.2) * a;
          for (const h of i.a) {
            ((h[1] -= 0.006 * c * (0.5 + h[3])),
              h[1] < -0.1 && ((h[1] = 1), (h[0] = p())));
            const i = (h[0] + 0.02 * Math.sin(0.2 * s + h[2])) * t,
              y = o(0.05, l.y1 || 0.75, h[1]) * a,
              g = u * (0.8 + 1.4 * h[3]) * (0.6 + 0.6 * h[1]),
              b = 0.85 + 0.08 * Math.sin(6 * s + h[2]);
            if (
              ((e.globalCompositeOperation = "screen"),
              d(e, f("#ffb24a"), i, y, 5 * g, 0.28 * b),
              (e.globalCompositeOperation = "source-over"),
              (e.fillStyle = r(e, 0, y - g, 0, y + g, [
                [0, "#ffd27a"],
                [1, "#ff8a2a"],
              ])),
              e.beginPath(),
              e.moveTo(i - 0.55 * g, y - g),
              e.lineTo(i + 0.55 * g, y - g),
              e.lineTo(i + 0.42 * g, y + 0.7 * g),
              e.lineTo(i - 0.42 * g, y + 0.7 * g),
              e.fill(),
              (e.fillStyle = n("#fff4c9", 0.9 * b)),
              e.fillRect(i - 0.18 * g, y + 0.2 * g, 0.36 * g, 0.4 * g),
              y < m)
            ) {
              const t = m + 0.9 * (m - y);
              t < a &&
                ((e.globalCompositeOperation = "screen"),
                d(
                  e,
                  f("#ffb24a"),
                  i + Math.sin(1.4 * s + h[2]) * u * 0.3,
                  t,
                  2.2 * g,
                  0.35 * b,
                ),
                (e.globalCompositeOperation = "source-over"));
            }
          }
          e.globalAlpha = 1;
        },
      }),
      (t.butterflies = {
        init(e) {
          const t = [];
          for (let l = 0; l < (e.n || 5); l++)
            t.push([
              p(),
              p(),
              p() * a,
              ["#fff6b0", "#ffffff", "#ffc4e1", "#c9e7ff"][l % 4],
            ]);
          return { a: t };
        },
        draw(e, t, l, o, n, i, s, r) {
          const c = r.U;
          for (const s of n.a) {
            const n = (s[0] + 0.18 * Math.sin(0.17 * i + s[2])) * t,
              r =
                ((o.y0 || 0.55) +
                  s[1] * ((o.y1 || 0.85) - (o.y0 || 0.55)) +
                  0.02 * Math.sin(0.9 * i + 3 * s[2])) *
                l,
              f = Math.abs(Math.sin(11 * i + s[2])),
              d = 0.7 * c;
            ((e.fillStyle = s[3]),
              e.beginPath(),
              e.ellipse(
                n - 0.45 * d * f,
                r,
                0.5 * d * f + 0.5,
                0.4 * d,
                -0.3,
                0,
                a,
              ),
              e.ellipse(
                n + 0.45 * d * f,
                r,
                0.5 * d * f + 0.5,
                0.4 * d,
                0.3,
                0,
                a,
              ),
              e.fill());
          }
        },
      }));
  })(),
  // == Water life layers: corals, kelp, jellyfish, whale, koi pond.
  (function () {
    "use strict";
    const e = window.QH,
      t = e.BAKE,
      a = e.LIVE,
      {
        TAU: l,
        clamp: o,
        lerp: n,
        rgba: i,
        mix: s,
        shade: r,
        lin: c,
        rad: f,
        glow: d,
        dot: h,
        ridge: u,
        texture: m,
        cv: p,
        blurred: y,
      } = e,
      g = Math.random;
    function b(e, t, a, l, o, n, i, s, r) {
      const c = t + Math.cos(l) * o,
        f = a + Math.sin(l) * o;
      if (
        ((e.strokeStyle = r),
        (e.lineWidth = n),
        (e.lineCap = "round"),
        e.beginPath(),
        e.moveTo(t, a),
        e.quadraticCurveTo(
          t + Math.cos(l + 0.3) * o * 0.5,
          a + Math.sin(l + 0.3) * o * 0.5,
          c,
          f,
        ),
        e.stroke(),
        i > 0)
      )
        for (let t = 0; t < 2; t++)
          b(
            e,
            c,
            f,
            l + (t ? 0.45 : -0.45) + 0.4 * (s() - 0.5),
            o * (0.68 + 0.15 * s()),
            0.72 * n,
            i - 1,
            s,
            r,
          );
    }
    ((t.seabed = (e, t, a, o, s, f) => {
      const d = o.y * a,
        h = u(f, 60, 3, 0);
      (e.beginPath(), e.moveTo(0.1 * -t, 1.1 * a));
      for (let l = 0; l <= 60; l++)
        e.lineTo(n(0.1 * -t, 1.1 * t, l / 60), d - h[l] * (o.h || 0.05) * a);
      (e.lineTo(1.1 * t, 1.1 * a),
        e.closePath(),
        (e.fillStyle = c(e, 0, d - (o.h || 0.05) * a, 0, a, [
          [0, o.col || "#c9b48a"],
          [1, o.col2 || "#6d5c45"],
        ])),
        e.fill(),
        m(e, 0.3, s.U / 7));
      for (let n = 0; n < (70 * t) / (100 * s.U); n++) {
        const n = f() * t,
          c = d + f() * (a - d),
          h = s.U * (0.15 + 0.4 * f()) * (0.5 + (c - d) / (a - d));
        ((e.fillStyle = i(
          f() < 0.5 ? r(o.col || "#c9b48a", 0.25) : r(o.col || "#c9b48a", -0.3),
          0.5,
        )),
          e.beginPath(),
          e.ellipse(n, c, h, 0.5 * h, 0, 0, l),
          e.fill());
      }
    }),
      (t.corals = (e, t, a, o, n, d) => {
        const h = n.U,
          u = Math.round(((o.n || 14) * t) / (100 * h)),
          m = o.cols || [
            "#ff7a8a",
            "#ffb05c",
            "#c97bff",
            "#ff5e8f",
            "#5ee0c9",
            "#ffd35c",
          ],
          p = [];
        for (let e = 0; e < u; e++)
          p.push([
            d() * t * 1.1 - 0.05 * t,
            o.y * a + d() * (o.yj || 0.08) * a,
            d(),
          ]);
        p.sort((e, t) => e[1] - t[1]);
        for (const [t, n, u] of p) {
          const u = s(
              m[(d() * m.length) | 0],
              o.haze || "#1d4f6e",
              (1 - (n / a - o.y) / (o.yj || 0.08)) * (o.hazeA || 0.35),
            ),
            p = h * (2.5 + 4 * d()) * (o.size || 1),
            y = d();
          if (y < 0.3)
            for (let a = 0; a < 3; a++)
              b(
                e,
                t + (a - 1) * p * 0.3,
                n,
                -Math.PI / 2 + 0.5 * (a - 1),
                0.9 * p,
                0.16 * p,
                4,
                d,
                u,
              );
          else if (y < 0.5) {
            (e.save(),
              e.translate(t, n),
              (e.strokeStyle = i(u, 0.85)),
              (e.lineWidth = 0.12 * h));
            for (let t = 0; t < 22; t++) {
              const a = -Math.PI / 2 + 1.6 * (t / 21 - 0.5);
              (e.beginPath(),
                e.moveTo(0, 0),
                e.quadraticCurveTo(
                  Math.cos(a) * p * 0.9,
                  Math.sin(a) * p * 0.9,
                  Math.cos(a) * p * 1.6,
                  Math.sin(a) * p * 1.6,
                ),
                e.stroke());
            }
            ((e.fillStyle = i(u, 0.35)),
              e.beginPath(),
              e.moveTo(0, 0),
              e.arc(0, 0, 1.6 * p, -Math.PI / 2 - 0.85, -Math.PI / 2 + 0.85),
              e.fill(),
              e.restore());
          } else if (y < 0.72) {
            ((e.fillStyle = f(e, t - 0.3 * p, n - 0.6 * p, 0, 1.2 * p, [
              [0, r(u, 0.25)],
              [1, r(u, -0.25)],
            ])),
              e.beginPath(),
              e.ellipse(t, n, 1.1 * p, 0.75 * p, 0, Math.PI, 0),
              e.fill(),
              (e.strokeStyle = i(r(u, -0.4), 0.5)),
              (e.lineWidth = 0.1 * h));
            for (let a = 0; a < 6; a++)
              (e.beginPath(),
                e.ellipse(
                  t,
                  n,
                  p * (1 - 0.15 * a),
                  0.7 * p * (1 - 0.15 * a),
                  0,
                  1.1 * Math.PI,
                  1.9 * Math.PI,
                ),
                e.stroke());
          } else if (y < 0.88)
            for (let a = 0; a < 4; a++) {
              const o = t + (a - 1.5) * p * 0.32,
                i = p * (0.8 + 1.1 * d()),
                s = 0.22 * p;
              ((e.fillStyle = c(e, o - s, 0, o + s, 0, [
                [0, r(u, -0.25)],
                [0.4, r(u, 0.2)],
                [1, u],
              ])),
                e.fillRect(o - s / 2, n - i, s, i),
                (e.fillStyle = r(u, -0.5)),
                e.beginPath(),
                e.ellipse(o, n - i, s / 2, 0.2 * s, 0, 0, l),
                e.fill());
            }
          else
            for (let a = 0; a < 14; a++) {
              const a = -Math.PI / 2 + 2 * (d() - 0.5),
                o = p * (0.5 + 0.5 * d());
              ((e.strokeStyle = i(r(u, 0.15), 0.9)),
                (e.lineWidth = 0.2 * h),
                e.beginPath(),
                e.moveTo(t, n),
                e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o),
                e.stroke(),
                (e.fillStyle = r(u, 0.45)),
                e.beginPath(),
                e.arc(t + Math.cos(a) * o, n + Math.sin(a) * o, 0.18 * h, 0, l),
                e.fill());
            }
        }
      }),
      (a.kelp = {
        init(e, t, a) {
          const o = Math.round(((e.n || 12) * t.W) / (100 * t.U)),
            i = [];
          for (let t = 0; t < o; t++)
            i.push({
              x: 1.1 * a() - 0.05,
              h: n(e.h[0], e.h[1], a()),
              ph: a() * l,
              w: 0.6 + 0.8 * a(),
              z: a(),
              y: (e.y || 1.02) + (a() - 0.5) * (e.yj || 0),
            });
          return (i.sort((e, t) => e.z - t.z), { a: i });
        },
        draw(e, t, a, o, n, f, d, h) {
          const u = h.U,
            m = o.segs || 14;
          for (const d of n.a) {
            const n = s(o.col, o.far || o.col, 1 - d.z),
              h = o.lit || r(o.col, 0.3),
              p = [];
            let y = d.x * t,
              g = d.y * a,
              b = -Math.PI / 2;
            const v = (d.h * a) / m;
            for (let e = 0; e <= m; e++)
              (p.push([y, g]),
                (b =
                  -Math.PI / 2 +
                  Math.sin(f * (o.speed || 0.6) + d.ph + 0.35 * e) *
                    (o.sway || 0.05) *
                    (1 + 0.25 * e) +
                  (o.lean || 0) * e * 0.03),
                (y += Math.cos(b) * v),
                (g += Math.sin(b) * v));
            const w = u * (o.w || 1) * d.w;
            e.beginPath();
            for (let t = 0; t <= m; t++) {
              const a = w * (1 - (t / m) * 0.75);
              e.lineTo(p[t][0] - a / 2, p[t][1]);
            }
            for (let t = m; t >= 0; t--) {
              const a = w * (1 - (t / m) * 0.75);
              e.lineTo(p[t][0] + a / 2, p[t][1]);
            }
            if (
              ((e.fillStyle = c(e, 0, d.y * a, 0, d.y * a - d.h * a, [
                [0, r(n, -0.25)],
                [1, s(n, h, 0.5)],
              ])),
              e.fill(),
              !1 !== o.leaves)
            ) {
              e.fillStyle = i(s(n, h, 0.3), 0.9);
              for (let t = 2; t < m; t += 2) {
                const [a, o] = p[t],
                  n = t % 4 ? 1 : -1,
                  i = 2.4 * w;
                (e.save(),
                  e.translate(a, o),
                  e.rotate(n * (0.9 + 0.15 * Math.sin(f + t + d.ph))),
                  e.beginPath(),
                  e.ellipse(0, -i / 2, 0.45 * w, i / 2, 0, 0, l),
                  e.fill(),
                  e.restore());
              }
            }
          }
        },
      }));
    const v = {
      tang: { c: "#2f6fd6", b: "#7fb2ff", f: "#ffd23f", h: 0.48 },
      clown: {
        c: "#ff7a2c",
        b: "#ffb06a",
        f: "#ff7a2c",
        h: 0.42,
        stripes: "#ffffff",
      },
      yellow: { c: "#ffcf2e", b: "#fff1a0", f: "#ffcf2e", h: 0.62 },
      neon: { c: "#2bd3ff", b: "#ff4f6e", f: "#a7f1ff", h: 0.32 },
      angel: {
        c: "#e9eef5",
        b: "#ffffff",
        f: "#f2c94c",
        h: 0.95,
        stripes: "#2b2b33",
      },
      silver: { c: "#9fb3c6", b: "#e6eef6", f: "#9fb3c6", h: 0.3 },
      red: { c: "#e5484d", b: "#ff9a9e", f: "#e5484d", h: 0.45 },
      purple: { c: "#8a5cf6", b: "#ffcf4a", f: "#8a5cf6", h: 0.45 },
    };
    function w(e, t, a, o, n, f, d, h, u) {
      const m = o * f.h,
        p = s(f.c, h, u),
        y = s(f.b, h, u),
        g = s(f.f, h, u);
      if (
        (e.save(),
        e.translate(t, a),
        e.scale(n, 1),
        (e.fillStyle = g),
        e.beginPath(),
        e.moveTo(0.3 * -o, 0),
        e.lineTo(0.55 * -o, 0.5 * -m + d * m * 0.3),
        e.lineTo(0.48 * -o, d * m * 0.2),
        e.lineTo(0.55 * -o, 0.5 * m + d * m * 0.3),
        e.closePath(),
        e.fill(),
        f.h > 0.8 &&
          (e.beginPath(),
          e.moveTo(0.1 * -o, 0.3 * -m),
          e.quadraticCurveTo(0, 1.2 * -m, 0.12 * o, 0.35 * -m),
          e.fill(),
          e.beginPath(),
          e.moveTo(0.1 * -o, 0.3 * m),
          e.quadraticCurveTo(0, 1.2 * m, 0.12 * o, 0.35 * m),
          e.fill()),
        e.beginPath(),
        e.moveTo(0.5 * o, 0),
        e.bezierCurveTo(
          0.35 * o,
          0.62 * -m,
          0.15 * -o,
          0.55 * -m,
          0.33 * -o,
          0,
        ),
        e.bezierCurveTo(0.15 * -o, 0.55 * m, 0.35 * o, 0.62 * m, 0.5 * o, 0),
        (e.fillStyle = c(e, 0, -m / 2, 0, m / 2, [
          [0, r(p, -0.15)],
          [0.55, p],
          [1, y],
        ])),
        e.fill(),
        f.stripes)
      ) {
        (e.save(), e.clip(), (e.fillStyle = s(f.stripes, h, u)));
        for (const t of [0.22, -0.05, -0.27])
          e.fillRect(o * t - 0.04 * o, -m, 0.08 * o, 2 * m);
        e.restore();
      }
      ((e.fillStyle = i(g, 0.8)),
        e.beginPath(),
        e.moveTo(0.1 * o, 0.05 * m),
        e.quadraticCurveTo(
          0.02 * -o,
          0.35 * m + d * m * 0.2,
          0.08 * -o,
          0.12 * m,
        ),
        e.fill(),
        (e.fillStyle = "#ffffff"),
        e.beginPath(),
        e.arc(0.32 * o, 0.1 * -m, 0.055 * o, 0, l),
        e.fill(),
        (e.fillStyle = "#10141c"),
        e.beginPath(),
        e.arc(0.335 * o, 0.1 * -m, 0.033 * o, 0, l),
        e.fill(),
        e.restore());
    }
    ((a.fish = {
      init(e, t) {
        const a = e.kinds || ["tang", "clown", "yellow", "neon", "red"],
          o = Math.round((e.n || 14) * (t.portrait ? 0.8 : 1)),
          i = [];
        for (let t = 0; t < o; t++)
          (e.school && g(),
            i.push({
              x: g(),
              y: n(e.y0 || 0.2, e.y1 || 0.8, g()),
              z: g(),
              dir: g() < 0.5 ? 1 : -1,
              sp: 0.6 + 0.8 * g(),
              ph: g() * l,
              k: v[a[(g() * a.length) | 0]],
              turn: 0,
            }));
        if (e.school) {
          const t = { x: g(), y: n(e.y0 || 0.2, e.y1 || 0.8, g()) };
          for (let a = 0; a < (e.school || 0); a++)
            i.push({
              x: t.x + 0.12 * (g() - 0.5),
              y: t.y + 0.08 * (g() - 0.5),
              z: 0.3 + 0.3 * g(),
              dir: 1,
              sp: 1,
              ph: g() * l,
              k: v[e.schoolKind || "silver"],
              school: !0,
              small: 0.55,
            });
        }
        return (i.sort((e, t) => e.z - t.z), { a: i });
      },
      draw(e, t, a, l, o, n, i, s) {
        const r = s.U,
          c = l.haze || "#1a4a68";
        for (const s of o.a) {
          const o = (0.012 + 0.02 * s.z) * s.sp * (l.speed || 1);
          s.school
            ? ((s.x += o * i * (t > a ? 1 : 1.6)), s.x > 1.15 && (s.x = -0.15))
            : ((s.x += s.dir * o * i * (t > a ? 1 : 1.6)),
              ((s.x > 1.1 && s.dir > 0) ||
                (s.x < -0.1 && s.dir < 0) ||
                g() < 0.015 * i) &&
                (s.dir *= -1));
          const f = r * (2 + 4.5 * s.z) * (s.small || 1) * (l.size || 1);
          w(
            e,
            s.x * t,
            s.y * a + Math.sin(0.7 * n + s.ph) * r * 0.8,
            f,
            s.school ? 1 : s.dir,
            s.k,
            Math.sin(7 * n * s.sp + s.ph),
            c,
            (1 - s.z) * (l.hazeA || 0.55),
          );
        }
      },
    }),
      (a.jelly = {
        init(e, t) {
          const a = [];
          for (let t = 0; t < (e.n || 6); t++)
            a.push({
              x: g(),
              y: g(),
              z: g(),
              ph: g() * l,
              col: (e.cols || ["#ff9de2", "#b39dff", "#8fe9ff", "#ffc4a8"])[
                t % 4
              ],
            });
          return (a.sort((e, t) => e.z - t.z), { a: a });
        },
        draw(e, t, a, l, o, n, s, r) {
          const c = r.U;
          for (const r of o.a) {
            const o = Math.sin(1.4 * n + r.ph),
              u = c * (3 + 5 * r.z) * (l.size || 1);
            ((r.y -= s * (0.004 + 0.01 * Math.max(0, o)) * (0.5 + r.z)),
              (r.x += Math.sin(0.1 * n + r.ph) * s * 0.003),
              r.y < -0.15 && ((r.y = 1.15), (r.x = g())));
            const m = r.x * t,
              p = r.y * a,
              y = u * (1 + 0.12 * o),
              b = u * (0.75 - 0.1 * o);
            ((e.globalCompositeOperation = "lighter"),
              h(e, d(r.col), m, p, 4 * u, 0.2 + 0.2 * r.z),
              (e.globalCompositeOperation = "source-over"),
              (e.strokeStyle = i(r.col, 0.35 + 0.3 * r.z)),
              (e.lineWidth = 0.08 * c));
            for (let t = 0; t < 7; t++) {
              const a = m + (t / 6 - 0.5) * y * 1.4;
              (e.beginPath(), e.moveTo(a, p));
              for (let l = 1; l <= 10; l++)
                e.lineTo(
                  a + (Math.sin(2 * n + 0.6 * l + t + r.ph) * c * 0.5 * l) / 10,
                  p + l * u * 0.32,
                );
              e.stroke();
            }
            ((e.fillStyle = f(e, m, p - 0.4 * b, 0, y, [
              [0, "#ffffff", 0.55],
              [0.5, r.col, 0.45],
              [1, r.col, 0.12],
            ])),
              e.beginPath(),
              e.ellipse(m, p, y, b, 0, Math.PI, 0),
              e.quadraticCurveTo(m, p + 0.3 * b, m - y, p),
              e.fill());
          }
        },
      }),
      (a.whale = {
        init: () => ({ x: -0.5, next: 8 + 20 * g() }),
        draw(e, t, a, l, o, n, s, r) {
          if (((o.next -= s), o.next > 0 && o.x < -0.4)) return;
          if ((o.x < -0.4 && (o.x = -0.4), (o.x += 0.012 * s), o.x > 1.5))
            return ((o.x = -0.5), void (o.next = 50 + 60 * g()));
          const c = 0.42 * Math.max(t, a),
            f = o.x * t,
            d = (l.y || 0.38) * a + Math.sin(0.2 * n) * r.U * 2;
          (e.save(),
            e.translate(f, d),
            e.rotate(0.03 * Math.sin(0.2 * n)),
            (e.fillStyle = i(l.col || "#06121c", l.a || 0.55)),
            e.beginPath(),
            e.moveTo(0.5 * c, 0),
            e.bezierCurveTo(
              0.45 * c,
              0.13 * -c,
              0.05 * c,
              0.16 * -c,
              0.35 * -c,
              0.04 * -c,
            ));
          const h = Math.sin(0.8 * n) * c * 0.05;
          (e.lineTo(0.5 * -c, 0.1 * -c + h),
            e.lineTo(0.46 * -c, 0.5 * h),
            e.lineTo(0.52 * -c, 0.07 * c + h),
            e.lineTo(0.35 * -c, 0.02 * c),
            e.bezierCurveTo(0.05 * c, 0.12 * c, 0.4 * c, 0.1 * c, 0.5 * c, 0),
            e.fill(),
            e.beginPath(),
            e.moveTo(0.15 * c, 0.06 * c),
            e.quadraticCurveTo(0.02 * c, 0.2 * c, 0.04 * -c, 0.2 * c),
            e.quadraticCurveTo(0.05 * c, 0.1 * c, 0.08 * c, 0.05 * c),
            e.fill(),
            e.restore());
        },
      }),
      (t.pond = (e, t, a, o, n, s) => {
        const r = n.U;
        ((e.fillStyle = f(e, 0.5 * t, 0.5 * a, 0, 0.6 * Math.hypot(t, a), [
          [0, o.col || "#1f5a52"],
          [0.7, o.col2 || "#123b38"],
          [1, o.edge || "#0a221f"],
        ])),
          e.fillRect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a));
        for (let o = 0; o < (400 * t * a) / (r * r * 16e3); o++) {
          const o = s() * t,
            n = s() * a,
            c = r * (0.4 + 1.4 * s());
          ((e.fillStyle = i(s() < 0.5 ? "#3c6b5f" : "#0d2a27", 0.18)),
            e.beginPath(),
            e.ellipse(o, n, c, c * (0.6 + 0.3 * s()), 3 * s(), 0, l),
            e.fill());
        }
        (e.beginPath(),
          e.rect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a),
          m(e, 0.18, r / 6));
      }),
      (t.pondStones = (e, t, a, o, n, s) => {
        const c = n.U,
          d = ["#7d8079", "#9a9b93", "#6b6e68", "#8c8a80"],
          h = (t, a, o, n) => {
            for (let h = 0; h < o; h++) {
              const o = c * n * (0.6 + 0.8 * s()),
                h = t + (s() - 0.5) * c * 10,
                u = a + (s() - 0.5) * c * 10,
                m = d[(4 * s()) | 0];
              ((e.fillStyle = i("#000", 0.35)),
                e.beginPath(),
                e.ellipse(h + 0.15 * o, u + 0.2 * o, o, 0.8 * o, 0, 0, l),
                e.fill(),
                (e.fillStyle = f(e, h - 0.3 * o, u - 0.3 * o, 0, 1.2 * o, [
                  [0, r(m, 0.3)],
                  [1, r(m, -0.25)],
                ])),
                e.beginPath(),
                e.ellipse(h, u, o, 0.8 * o, s(), 0, l),
                e.fill());
            }
          };
        for (let e = 0; e < 14; e++) h(2 * -c, (e / 13) * a, 3, 4);
        for (let e = 0; e < 6; e++) h((e / 5) * t * 0.35, a + c, 3, 4);
        for (let e = 0; e < 7; e++) h(t + c, (e / 6) * a * 0.6, 3, 4);
      }),
      (t.lilies = (e, t, a, o, n, s) => {
        const r = n.U,
          c = o.list || [];
        for (const o of c) {
          const n = o[0] * t,
            c = o[1] * a,
            d = o[2] * r;
          ((e.fillStyle = i("#000", 0.3)),
            e.beginPath(),
            e.ellipse(n + 0.12 * d, c + 0.15 * d, d, 0.92 * d, 0, 0, l),
            e.fill());
          const h = s() * l;
          ((e.fillStyle = f(e, n - 0.3 * d, c - 0.3 * d, 0, 1.3 * d, [
            [0, "#7fbf5a"],
            [1, "#2f6b35"],
          ])),
            e.beginPath(),
            e.moveTo(n, c),
            e.arc(n, c, d, h + 0.25, h + l - 0.05),
            e.closePath(),
            e.fill(),
            (e.strokeStyle = i("#24502a", 0.5)),
            (e.lineWidth = 0.08 * r));
          for (let t = 0; t < 9; t++) {
            const a = h + 0.3 + 0.68 * t;
            (e.beginPath(),
              e.moveTo(n, c),
              e.lineTo(n + Math.cos(a) * d * 0.9, c + Math.sin(a) * d * 0.9),
              e.stroke());
          }
          if (o[3]) {
            for (let t = 0; t < 10; t++) {
              const a = (t / 10) * l + 0.2 * s(),
                o = 0.42 * d;
              ((e.fillStyle = t % 2 ? "#ffd6e6" : "#ffffff"),
                e.save(),
                e.translate(n + 0.1 * d, c - 0.1 * d),
                e.rotate(a),
                e.beginPath(),
                e.ellipse(0.55 * o, 0, 0.55 * o, 0.22 * o, 0, 0, l),
                e.fill(),
                e.restore());
            }
            ((e.fillStyle = "#ffd34f"),
              e.beginPath(),
              e.arc(n + 0.1 * d, c - 0.1 * d, 0.12 * d, 0, l),
              e.fill());
          }
        }
      }),
      (a.koi = {
        init(e, t) {
          const a = [],
            o = [
              ["#ffffff", "#ff6a2a"],
              ["#ff7a2c", "#ffffff"],
              ["#ffffff", "#1c1c1c"],
              ["#f2c14e", "#ffffff"],
              ["#ff5a36", "#1c1c1c"],
              ["#ffffff", "#ff4d2a"],
            ];
          for (let n = 0; n < (e.n || 7); n++) {
            const e = [],
              i = g() * t.W,
              s = g() * t.H;
            for (let t = 0; t < 14; t++) e.push([i, s]);
            const r = [];
            for (let e = 0; e < 5; e++)
              r.push([2 + 9 * g(), 0.8 * (g() - 0.5), 0.4 + 0.6 * g()]);
            a.push({
              seg: e,
              h: g() * l,
              sp: 0.5 + 0.6 * g(),
              ph: g() * l,
              pat: o[n % o.length],
              spots: r,
              size: 0.8 + 0.5 * g(),
            });
          }
          return { a: a };
        },
        draw(e, t, a, o, n, s, r, c) {
          const f = c.U;
          for (const o of n.a) {
            const n = (13 * f * o.size) / 13;
            o.h +=
              (0.6 * Math.sin(0.3 * s * o.sp + o.ph) +
                0.4 * Math.sin(0.11 * s + 2 * o.ph)) *
              r *
              0.8;
            const c = o.seg[0],
              d = 6 * f;
            c[0] < d &&
              (o.h +=
                (Math.sin(o.h) > 0 ? -1 : 1) *
                r *
                2 *
                (Math.cos(o.h) < 0 ? 1 : 0));
            const h = t / 2 - c[0],
              u = a / 2 - c[1];
            if (c[0] < -d || c[0] > t + d || c[1] < -d || c[1] > a + d) {
              const e = Math.atan2(u, h);
              o.h += Math.sin(e - o.h) * r * 2;
            }
            const m = 5 * f * o.sp;
            ((c[0] += Math.cos(o.h) * m * r), (c[1] += Math.sin(o.h) * m * r));
            for (let e = 1; e < o.seg.length; e++) {
              const t = o.seg[e - 1],
                a = o.seg[e],
                l = a[0] - t[0],
                i = a[1] - t[1],
                s = Math.hypot(l, i) || 1;
              ((a[0] = t[0] + (l / s) * n), (a[1] = t[1] + (i / s) * n));
            }
            const p = (e) =>
              1.8 *
              f *
              o.size *
              Math.sin(Math.min(1, (e + 1.5) / 14) * Math.PI * 0.95) *
              (e < 3 ? 0.9 : 1);
            ((e.fillStyle = "rgba(0,0,0,0.22)"), e.beginPath());
            for (let t = 0; t < 14; t += 2) {
              const a = o.seg[t];
              (e.moveTo(a[0] + 1.2 * f + p(t), a[1] + 1.5 * f),
                e.arc(a[0] + 1.2 * f, a[1] + 1.5 * f, p(t), 0, l));
            }
            e.fill();
            const y = o.seg[0],
              g = o.seg[2],
              b = Math.atan2(y[1] - g[1], y[0] - g[0]);
            e.fillStyle = i(o.pat[0], 0.55);
            for (const t of [-1, 1]) {
              const a = o.seg[3],
                n = b + t * (1.9 + 0.2 * Math.sin(3 * s + o.ph));
              (e.beginPath(),
                e.ellipse(
                  a[0] + Math.cos(n) * f * 1.2,
                  a[1] + Math.sin(n) * f * 1.2,
                  1.1 * f * o.size,
                  0.5 * f * o.size,
                  n,
                  0,
                  l,
                ),
                e.fill());
            }
            const v = o.seg[13],
              w = o.seg[11],
              k =
                Math.atan2(v[1] - w[1], v[0] - w[0]) +
                0.4 * Math.sin(4 * s + o.ph);
            (e.beginPath(),
              e.moveTo(v[0], v[1]),
              e.lineTo(
                v[0] + Math.cos(k - 0.5) * f * 2 * o.size,
                v[1] + Math.sin(k - 0.5) * f * 2 * o.size,
              ),
              e.lineTo(
                v[0] + Math.cos(k + 0.5) * f * 2 * o.size,
                v[1] + Math.sin(k + 0.5) * f * 2 * o.size,
              ),
              e.fill(),
              (e.fillStyle = o.pat[0]),
              e.beginPath());
            for (let t = 0; t < 14; t++) {
              const a = o.seg[t],
                n = p(t);
              (e.moveTo(a[0] + n, a[1]), e.arc(a[0], a[1], n, 0, l));
            }
            (e.fill(), (e.fillStyle = o.pat[1]), e.beginPath());
            for (const t of o.spots) {
              const a = Math.min(12, 0 | t[0]),
                n = o.seg[a],
                i = o.seg[a + 1],
                s = Math.atan2(n[1] - i[1], n[0] - i[0]) + Math.PI / 2,
                r = p(a) * t[1];
              (e.moveTo(
                n[0] + Math.cos(s) * r + p(a) * t[2],
                n[1] + Math.sin(s) * r,
              ),
                e.arc(
                  n[0] + Math.cos(s) * r,
                  n[1] + Math.sin(s) * r,
                  p(a) * t[2],
                  0,
                  l,
                ));
            }
            (e.fill(), (e.fillStyle = "rgba(255,255,255,0.25)"), e.beginPath());
            for (let t = 1; t < 10; t += 2) {
              const a = o.seg[t];
              (e.moveTo(a[0] + 0.3 * p(t), a[1]),
                e.arc(a[0] - 0.2 * p(t), a[1] - 0.2 * p(t), 0.35 * p(t), 0, l));
            }
            e.fill();
          }
        },
      }),
      (a.ripples = {
        init: () => ({ a: [], next: 0.5 }),
        draw(e, t, a, o, n, s, r, c) {
          ((n.next -= r),
            n.next < 0 &&
              (n.a.push([g() * t, g() * a, 0]),
              (n.next = (o.every || 1.6) * (0.4 + g()))),
            (e.lineWidth = 0.12 * c.U));
          for (let t = n.a.length - 1; t >= 0; t--) {
            const a = n.a[t];
            if (((a[2] += r / 3.5), a[2] > 1)) n.a.splice(t, 1);
            else
              for (let t = 0; t < 3; t++) {
                const n = a[2] - 0.12 * t;
                n <= 0 ||
                  ((e.strokeStyle = i(o.col || "#d9f3ec", 0.35 * (1 - n))),
                  e.beginPath(),
                  e.ellipse(
                    a[0],
                    a[1],
                    9 * c.U * n,
                    9 * c.U * n * (o.squash || 1),
                    0,
                    0,
                    l,
                  ),
                  e.stroke());
              }
          }
        },
      }));
  })(),
  // == Room layers for indoor scenes ("room"/"view" setup): wall, window view, frame, desk, shelves, hearth, armchair, tank, tent.
  (function () {
    "use strict";
    const e = window.QH,
      t = e.BAKE,
      a = e.LIVE,
      {
        TAU: l,
        clamp: o,
        lerp: n,
        rgba: i,
        mix: s,
        shade: r,
        lin: c,
        rad: f,
        glow: d,
        dot: h,
        texture: u,
        cv: m,
        blurred: p,
        rng: y,
      } = e,
      g = Math.random;
    function b(e, t, a, l, o, n) {
      ((n = Math.min(n, l / 2, o / 2)),
        e.moveTo(t + n, a),
        e.arcTo(t + l, a, t + l, a + o, n),
        e.arcTo(t + l, a + o, t, a + o, n),
        e.arcTo(t, a + o, t, a, n),
        e.arcTo(t, a, t + l, a, n),
        e.closePath());
    }
    ((e.roundRect = b),
      (e.roomLayout = (e, t, a) => {
        a = a || {};
        const l = Math.min(e, t) / 100,
          o = e >= 1.05 * t,
          n = a.win || { w: 0.6, h: 0.5, y: 0.1 };
        let i, s, r;
        o
          ? ((i = Math.min(e * n.w, t * n.w * 1.65)),
            (s = t * n.h),
            (r = t * n.y))
          : ((i = e * Math.min(0.9, 1.45 * n.w)),
            (s = Math.min(t * n.h * 0.82, 1.5 * i)),
            (r = t * (n.y + 0.06)));
        const c = (e - i) / 2 + (a.dx || 0) * i;
        "oval" !== a.shape || o || (r = 0.4 * (t - s));
        const f = { x: c, y: r, w: i, h: s };
        ("arch" === a.shape &&
          (f.path = (e) => {
            const t = i / 2;
            (e.moveTo(c, r + t),
              e.arc(c + t, r + t, t, Math.PI, 0),
              e.lineTo(c + i, r + s),
              e.lineTo(c, r + s),
              e.closePath());
          }),
          "round" === a.shape &&
            (f.path = (e) =>
              b(e, c, r, i, s, Math.min(i, s) * (a.radius || 0.12))),
          "oval" === a.shape &&
            (f.path = (e) => b(e, c, r, i, s, 0.48 * Math.min(i, s))));
        const d = Math.min(
            0.94 * t,
            r + s + t * (null != a.desk ? a.desk : 0.06),
          ),
          h = o ? Math.min(0.64 * e, 1.15 * t) : 0.92 * e,
          u = o ? 0.56 * h : 0.86 * h,
          m = { x: (e - h) / 2, y: t * (o ? 0.47 : 0.43) - u / 2, w: h, h: u },
          p = Math.min(0.4 * e, 0.42 * t),
          y = e / 2,
          g = 0.1 * t,
          v = 0.88 * t;
        return {
          land: o,
          win: f,
          deskY: d,
          tank: m,
          door: {
            x: y - p,
            y: g,
            w: 2 * p,
            h: v - g,
            path: (e) => {
              (e.moveTo(y, g),
                e.quadraticCurveTo(y - 0.35 * p, g + 0.5 * (v - g), y - p, v),
                e.lineTo(y + p, v),
                e.quadraticCurveTo(y + 0.35 * p, g + 0.5 * (v - g), y, g),
                e.closePath());
            },
          },
          U: l,
          W: e,
          H: t,
          full: { x: 0, y: 0, w: e, h: t },
        };
      }),
      (t.wall = (e, t, a, l, o, n) => {
        if (
          ((e.fillStyle = c(e, 0, 0, 0, a, [
            [0, l.top || r(l.col, -0.15)],
            [0.6, l.col],
            [1, l.bottom || r(l.col, -0.25)],
          ])),
          e.fillRect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a),
          l.stripes)
        ) {
          e.fillStyle = i(l.stripes.col, l.stripes.a || 0.06);
          const n = o.U * (l.stripes.w || 3);
          for (let l = 0.1 * -t; l < 1.1 * t; l += 2 * n)
            e.fillRect(l, 0.1 * -a, n, 1.2 * a);
        }
        if (l.planks) {
          ((e.strokeStyle = i("#000", 0.22)), (e.lineWidth = 0.15 * o.U));
          const n = o.U * (l.planks || 7);
          for (let l = 0.1 * -t; l < 1.1 * t; l += n)
            (e.beginPath(),
              e.moveTo(l, 0.1 * -a),
              e.lineTo(l, 1.1 * a),
              e.stroke());
        }
        if (l.logs) {
          const n = o.U * l.logs;
          for (let o = -n; o < 1.1 * a; o += n)
            ((e.fillStyle = c(e, 0, o, 0, o + n, [
              [0, r(l.col, 0.12)],
              [0.5, l.col],
              [1, r(l.col, -0.35)],
            ])),
              e.fillRect(0.1 * -t, o, 1.2 * t, n));
        }
        if (
          (e.beginPath(),
          e.rect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a),
          u(e, l.tex || 0.14, o.U / 8),
          l.wainscot)
        ) {
          const n = l.wainscot * a;
          ((e.fillStyle = c(e, 0, n, 0, a, [
            [0, l.wcol || r(l.col, -0.2)],
            [1, r(l.wcol || l.col, -0.4)],
          ])),
            e.fillRect(0.1 * -t, n, 1.2 * t, a),
            (e.fillStyle = i("#ffffff", 0.08)),
            e.fillRect(0.1 * -t, n, 1.2 * t, 0.3 * o.U),
            (e.fillStyle = i("#000", 0.25)),
            e.fillRect(0.1 * -t, n + 0.3 * o.U, 1.2 * t, 0.25 * o.U));
        }
      }),
      (t.pool = (e, t, a, l, o) => {
        const n = "function" == typeof l.list ? l.list(o) : l.list;
        e.globalCompositeOperation = l.mode || "screen";
        for (const l of n) {
          (e.save(), e.translate(l.x * t, l.y * a), e.scale(1, l.sy || 1));
          const n = l.r * (l.ru ? o.U : Math.max(t, a));
          ((e.fillStyle = f(e, 0, 0, 0, n, [
            [0, l.col, l.a || 0.4],
            [0.4, l.col, 0.4 * (l.a || 0.4)],
            [1, l.col, 0],
          ])),
            e.fillRect(-n, -n, 2 * n, 2 * n),
            e.restore());
        }
      }),
      (t.shadowCorners = (e, t, a, l) => {
        ((e.fillStyle = f(
          e,
          t / 2,
          0.45 * a,
          0.2 * Math.min(t, a),
          0.6 * Math.hypot(t, a),
          [
            [0, "#000", 0],
            [1, "#000", l.a || 0.55],
          ],
        )),
          e.fillRect(0.1 * -t, 0.1 * -a, 1.2 * t, 1.2 * a));
      }),
      (t.view = (a, l, o, n, i) => {
        const s = i.room[n.rect || "win"];
        (a.save(),
          a.beginPath(),
          s.path ? s.path(a) : a.rect(s.x, s.y, s.w, s.h),
          a.clip(),
          a.translate(s.x - (n.pad || 0) * s.w, s.y - (n.pad || 0) * s.h));
        const r = s.w * (1 + 2 * (n.pad || 0)),
          c = s.h * (1 + 2 * (n.pad || 0)),
          f = Object.assign({}, i, {
            W: r,
            H: c,
            U: (Math.min(r, c) / 100) * (n.u || 1),
            store: {},
            portrait: !1,
          });
        if (
          (n.layers.forEach((l, o) => {
            (a.save(),
              t[l[0]](
                a,
                r,
                c,
                l[1] || {},
                f,
                y(e.hashStr(i.scene.id + "view" + o)),
              ),
              a.restore());
          }),
          a.restore(),
          n.blur)
        ) {
          const e = m(s.w, s.h);
          e.getContext("2d").drawImage(
            a.canvas,
            -(s.x + i.mx * i.W),
            -(s.y + i.my * i.H),
          );
          const t = p(e, i.U * n.blur);
          (a.save(),
            a.beginPath(),
            s.path ? s.path(a) : a.rect(s.x, s.y, s.w, s.h),
            a.clip(),
            a.drawImage(t, s.x, s.y),
            a.restore());
        }
      }),
      (t.frame = (e, t, a, l, o) => {
        const n = o.room[l.rect || "win"],
          s = o.U,
          f = (l.t || 2.2) * s,
          d = l.col || "#3a2a20";
        if (
          ((e.fillStyle = c(e, 0, n.y + 0.2 * n.h, 0, n.y + n.h, [
            [0, "#000", 0],
            [1, "#000", l.inner || 0.25],
          ])),
          e.save(),
          e.beginPath(),
          n.path ? n.path(e) : e.rect(n.x, n.y, n.w, n.h),
          e.clip(),
          e.fillRect(n.x, n.y, n.w, n.h),
          (e.fillStyle = c(e, n.x, n.y, n.x + 0.6 * n.w, n.y + n.h, [
            [0, "#ffffff", 0],
            [0.45, "#ffffff", l.sheen || 0.05],
            [0.55, "#ffffff", 0],
            [1, "#ffffff", 0],
          ])),
          e.fillRect(n.x, n.y, n.w, n.h),
          (e.strokeStyle = i("#000", 0.45)),
          (e.lineWidth = 0.9 * f),
          e.stroke(),
          l.bars)
        ) {
          const [t, a] = l.bars,
            o = 0.42 * f;
          e.fillStyle = r(d, 0.05);
          for (let a = 1; a < t; a++) {
            const l = n.x + (n.w * a) / t;
            ((e.fillStyle = c(e, l - o, 0, l + o, 0, [
              [0, r(d, 0.15)],
              [1, r(d, -0.25)],
            ])),
              e.fillRect(l - o / 2, n.y, o, n.h));
          }
          for (let t = 1; t < a; t++) {
            const l = n.y + (n.h * t) / a;
            ((e.fillStyle = c(e, 0, l - o, 0, l + o, [
              [0, r(d, 0.2)],
              [1, r(d, -0.25)],
            ])),
              e.fillRect(n.x, l - o / 2, n.w, o));
          }
        }
        if (
          (e.restore(),
          e.beginPath(),
          n.path
            ? (e.save(),
              (e.lineWidth = 2 * f),
              (e.strokeStyle = c(e, n.x, n.y, n.x + n.w, n.y + n.h, [
                [0, r(d, 0.12)],
                [1, r(d, -0.2)],
              ])),
              e.beginPath(),
              n.path(e),
              e.stroke(),
              (e.lineWidth = 0.25 * f),
              (e.strokeStyle = i("#ffffff", 0.08)),
              e.beginPath(),
              n.path(e),
              e.stroke(),
              e.restore())
            : (e.rect(n.x - f, n.y - f, n.w + 2 * f, n.h + 2 * f),
              e.rect(n.x + n.w, n.y, -n.w, n.h),
              (e.fillStyle = c(e, n.x, n.y, n.x + n.w, n.y + n.h, [
                [0, r(d, 0.12)],
                [1, r(d, -0.18)],
              ])),
              e.fill("evenodd"),
              u(e, 0.2, s / 8),
              (e.fillStyle = i("#ffffff", 0.07)),
              e.fillRect(n.x - f, n.y - f, n.w + 2 * f, 0.25 * s)),
          !1 !== l.sill)
        ) {
          const t = n.y + n.h + (n.path ? 0.6 * f : f),
            a = (l.sill || 2) * s;
          ((e.fillStyle = c(e, 0, t, 0, t + a, [
            [0, r(d, 0.22)],
            [1, r(d, 0.05)],
          ])),
            e.fillRect(n.x - 2 * f, t - 0.3 * s, n.w + 4 * f, a),
            (e.fillStyle = r(d, -0.3)),
            e.fillRect(n.x - 2 * f, t + a - 0.3 * s, n.w + 4 * f, 1.1 * s),
            (e.fillStyle = i("#000", 0.3)),
            e.fillRect(n.x - 1.6 * f, t + a + 0.8 * s, n.w + 3.2 * f, 0.8 * s),
            (o.store.sill = t));
        }
        if (l.curtains) {
          const t = Math.max(0.16 * n.w, 8 * s),
            o = n.y - 3 * f,
            i = l.curtainTo ? l.curtainTo * a : n.y + n.h + 6 * f;
          for (const a of [-1, 1]) {
            const d = a < 0 ? n.x - f - 0.7 * t : n.x + n.w + f - 0.3 * t,
              h = 6;
            for (let n = 0; n < h; n++) {
              const s = d + (t * n) / h,
                f = t / h;
              ((e.fillStyle = c(e, s, 0, s + f, 0, [
                [0, r(l.curtains, -0.25)],
                [0.5, r(l.curtains, 0.12)],
                [1, r(l.curtains, -0.2)],
              ])),
                e.beginPath(),
                e.moveTo(s, o),
                e.lineTo(s + f, o),
                e.lineTo(s + f + a * f * 0.4 * (n / h), i),
                e.lineTo(s + a * f * 0.4 * (n / h), i),
                e.fill());
            }
            ((e.fillStyle = c(e, 0, i - 6 * s, 0, i, [
              [0, "#000", 0],
              [1, "#000", 0.3],
            ])),
              e.fillRect(d - s, i - 6 * s, t + 2 * s, 6 * s));
          }
          ((e.fillStyle = r(d, -0.2)),
            e.fillRect(n.x - t - f, o - 0.8 * s, n.w + 2 * t + 2 * f, 0.8 * s));
        }
      }),
      (t.desk = (e, t, a, l, o) => {
        const n = l.y ? l.y * a : o.room.deskY,
          s = l.col || "#5a3b28";
        ((e.fillStyle = c(e, 0, n, 0, a, [
          [0, r(s, 0.12)],
          [0.15, s],
          [1, r(s, -0.35)],
        ])),
          e.fillRect(0.1 * -t, n, 1.2 * t, 1.1 * a - n),
          e.beginPath(),
          e.rect(0.1 * -t, n, 1.2 * t, 1.1 * a - n),
          u(e, 0.22, o.U / 5),
          (e.strokeStyle = i(r(s, -0.5), 0.25)),
          (e.lineWidth = 0.1 * o.U));
        for (let l = 0; l < 9; l++) {
          const i = n + (a - n) * Math.pow(l / 9, 1.4);
          (e.beginPath(),
            e.moveTo(0.1 * -t, i),
            e.bezierCurveTo(
              0.3 * t,
              i + 0.4 * o.U,
              0.6 * t,
              i - 0.4 * o.U,
              1.1 * t,
              i,
            ),
            e.stroke());
        }
        ((e.fillStyle = i("#ffffff", 0.12)),
          e.fillRect(0.1 * -t, n, 1.2 * t, 0.2 * o.U),
          (e.fillStyle = c(e, 0, n, 0, n + 3 * o.U, [
            [0, "#000", 0.25],
            [1, "#000", 0],
          ])),
          e.fillRect(0.1 * -t, n, 1.2 * t, 3 * o.U));
      }));
    const v = {
      lamp(e, t, a, o, n, i) {
        const s = n.dir || -1;
        ((e.fillStyle = c(e, t - 3 * o, 0, t + 3 * o, 0, [
          [0, "#1d1d22"],
          [0.5, "#3b3b44"],
          [1, "#18181c"],
        ])),
          e.beginPath(),
          e.ellipse(t, a, 3.2 * o, 0.8 * o, 0, 0, l),
          e.fill(),
          (e.strokeStyle = "#2a2a31"),
          (e.lineWidth = 0.5 * o),
          (e.lineCap = "round"));
        const d = t + s * o * 1.5,
          h = a - 11 * o,
          u = t + s * o * 6.5,
          m = a - 14 * o;
        (e.beginPath(),
          e.moveTo(t, a - 0.4 * o),
          e.lineTo(d, h),
          e.lineTo(u, m),
          e.stroke(),
          (e.fillStyle = "#2f2f37"),
          e.beginPath(),
          e.arc(d, h, 0.6 * o, 0, l),
          e.fill(),
          e.save(),
          e.translate(u, m),
          e.rotate(0.35 * s),
          (e.fillStyle = c(e, 3 * -o, 0, 3 * o, 0, [
            [0, n.shade || "#2b5a47"],
            [0.4, r(n.shade || "#2b5a47", 0.3)],
            [1, r(n.shade || "#2b5a47", -0.3)],
          ])),
          e.beginPath(),
          e.moveTo(1.2 * -o, 1.4 * -o),
          e.lineTo(1.2 * o, 1.4 * -o),
          e.lineTo(3.2 * o, 2.4 * o),
          e.lineTo(3.2 * -o, 2.4 * o),
          e.closePath(),
          e.fill(),
          (e.fillStyle = "#fff3c9"),
          e.beginPath(),
          e.ellipse(0, 2.4 * o, 3.1 * o, 0.6 * o, 0, 0, l),
          e.fill(),
          e.restore(),
          (i.store.lamp = {
            x: (u + s * o * 0.9) / i.W,
            y: (m + 2.6 * o) / i.H,
            s: o,
          }),
          (e.globalCompositeOperation = "screen"),
          e.save(),
          e.translate(u + s * o, a),
          e.scale(1, 0.32),
          (e.fillStyle = f(e, 0, 0, 0, 20 * o, [
            [0, "#ffcf7a", 0.55],
            [0.5, "#ffb04a", 0.18],
            [1, "#ffb04a", 0],
          ])),
          e.fillRect(20 * -o, 20 * -o, 40 * o, 40 * o),
          e.restore(),
          (e.globalCompositeOperation = "source-over"));
      },
      mug(e, t, a, o, n, s) {
        const f = 3 * o,
          d = 3.6 * o,
          h = n.col || "#d9cbb8";
        ((e.fillStyle = i("#000", 0.3)),
          e.beginPath(),
          e.ellipse(t + 0.6 * o, a, 0.75 * f, 0.6 * o, 0, 0, l),
          e.fill(),
          (e.strokeStyle = r(h, -0.15)),
          (e.lineWidth = 0.55 * o),
          e.beginPath(),
          e.arc(t + 0.5 * f, a - 0.55 * d, 1.05 * o, -Math.PI / 2, Math.PI / 2),
          e.stroke(),
          (e.fillStyle = c(e, t - f / 2, 0, t + f / 2, 0, [
            [0, r(h, -0.3)],
            [0.35, r(h, 0.15)],
            [1, r(h, -0.35)],
          ])),
          e.beginPath(),
          e.moveTo(t - f / 2, a - d),
          e.lineTo(t + f / 2, a - d),
          e.lineTo(t + f / 2, a - 0.4 * o),
          e.quadraticCurveTo(t + f / 2, a, t, a),
          e.quadraticCurveTo(t - f / 2, a, t - f / 2, a - 0.4 * o),
          e.closePath(),
          e.fill(),
          (e.fillStyle = r(h, -0.2)),
          e.beginPath(),
          e.ellipse(t, a - d, f / 2, 0.55 * o, 0, 0, l),
          e.fill(),
          (e.fillStyle = "#3b2416"),
          e.beginPath(),
          e.ellipse(t, a - d + 0.08 * o, f / 2 - 0.25 * o, 0.4 * o, 0, 0, l),
          e.fill(),
          (s.store.mug = { x: t / s.W, y: (a - d) / s.H }));
      },
      books(e, t, a, l, o, n, s) {
        const r = o.n || 4,
          c = [
            "#7b3b2f",
            "#2f4f6b",
            "#6b5a2f",
            "#3f5f3f",
            "#8a6d3b",
            "#4b3b5b",
            "#a35d3c",
            "#2e3e4e",
            "#c9a46b",
          ];
        let f = a;
        for (let a = 0; a < r; a++) {
          const a = l * (7 + 3 * s()),
            o = l * (1 + 0.6 * s()),
            n = (s() - 0.5) * l * 1.5,
            r = c[(s() * c.length) | 0];
          ((e.fillStyle = r),
            e.fillRect(t - a / 2 + n, f - o, a, o),
            (e.fillStyle = "#efe6d2"),
            e.fillRect(
              t - a / 2 + n + 0.03 * a,
              f - o + 0.15 * o,
              0.02 * a,
              0.7 * o,
            ),
            (e.fillStyle = i("#ffffff", 0.18)),
            e.fillRect(t - a / 2 + n, f - o, a, 0.2 * l),
            (e.fillStyle = i("#000", 0.25)),
            e.fillRect(t - a / 2 + n, f - 0.15 * l, a, 0.15 * l),
            (e.fillStyle = i("#e8d29a", 0.6)),
            e.fillRect(t + n + 0.1 * a, f - 0.6 * o, 0.2 * a, 0.15 * o),
            (f -= o));
        }
      },
      upright(e, t, a, l, o, n, s) {
        const f = o.n || 6,
          d = [
            "#7b3b2f",
            "#2f4f6b",
            "#6b5a2f",
            "#3f5f3f",
            "#8a6d3b",
            "#4b3b5b",
            "#a35d3c",
            "#2e3e4e",
          ];
        let h = t;
        for (let t = 0; t < f; t++) {
          const o = l * (1 + 0.8 * s()),
            n = l * (6 + 3.5 * s()),
            u = d[(s() * d.length) | 0],
            m = t === f - 1 ? 0.18 : 0;
          (e.save(),
            e.translate(h, a),
            e.rotate(m),
            (e.fillStyle = c(e, 0, 0, o, 0, [
              [0, r(u, 0.15)],
              [1, r(u, -0.25)],
            ])),
            e.fillRect(0, -n, o, n),
            (e.fillStyle = i("#e8d29a", 0.55)),
            e.fillRect(0, 0.82 * -n, o, 0.25 * l),
            e.fillRect(0, 0.22 * -n, o, 0.25 * l),
            e.restore(),
            (h += o + 0.08 * l));
        }
      },
      plant(e, t, a, o, n, s, f) {
        const d = 3.2 * o,
          h = 3 * o;
        ((e.fillStyle = i("#000", 0.3)),
          e.beginPath(),
          e.ellipse(t + 0.5 * o, a, 0.7 * d, 0.5 * o, 0, 0, l),
          e.fill());
        const u = n.leaf || "#3f7d4a";
        for (let s = 0; s < (n.n || 11); s++) {
          const n = -Math.PI / 2 + 2.4 * (f() - 0.5),
            s = o * (4 + 4.5 * f()),
            d = t + Math.cos(n) * s,
            m = a - h + Math.sin(n) * s;
          ((e.strokeStyle = r(u, -0.2)),
            (e.lineWidth = 0.18 * o),
            e.beginPath(),
            e.moveTo(t, a - h),
            e.quadraticCurveTo(
              t + Math.cos(n) * s * 0.4,
              a - h - 0.4 * s,
              d,
              m,
            ),
            e.stroke(),
            e.save(),
            e.translate(d, m),
            e.rotate(n + Math.PI / 2 + 0.6 * (f() - 0.5)),
            (e.fillStyle = c(e, 2 * -o, 0, 2 * o, 0, [
              [0, r(u, 0.25)],
              [1, r(u, -0.2)],
            ])),
            e.beginPath(),
            e.ellipse(
              0,
              0,
              o * (1.2 + 0.6 * f()),
              o * (2 + 0.8 * f()),
              0,
              0,
              l,
            ),
            e.fill(),
            (e.strokeStyle = i(r(u, -0.35), 0.6)),
            (e.lineWidth = 0.1 * o),
            e.beginPath(),
            e.moveTo(0, 1.8 * -o),
            e.lineTo(0, 1.8 * o),
            e.stroke(),
            e.restore());
        }
        if (n.trail)
          for (let n = 0; n < 2; n++) {
            const i = n ? 1 : -1;
            for (let n = 0; n < 8; n++) {
              const s = t + i * d * 0.45 + i * o * n * 0.3,
                c = a - h + o * n * 1.1;
              ((e.fillStyle = r(u, n % 2 ? 0.15 : -0.05)),
                e.beginPath(),
                e.ellipse(s, c, 0.8 * o, 0.55 * o, 0.6 * i, 0, l),
                e.fill());
            }
          }
        ((e.fillStyle = c(e, t - d / 2, 0, t + d / 2, 0, [
          [0, r(n.pot || "#b86b45", -0.25)],
          [0.4, r(n.pot || "#b86b45", 0.15)],
          [1, r(n.pot || "#b86b45", -0.35)],
        ])),
          e.beginPath(),
          e.moveTo(t - d / 2, a - h),
          e.lineTo(t + d / 2, a - h),
          e.lineTo(t + 0.38 * d, a),
          e.lineTo(t - 0.38 * d, a),
          e.closePath(),
          e.fill(),
          (e.fillStyle = r(n.pot || "#b86b45", 0.05)),
          e.fillRect(
            t - d / 2 - 0.2 * o,
            a - h - 0.6 * o,
            d + 0.4 * o,
            0.8 * o,
          ));
      },
      notebook(e, t, a, l, o) {
        (e.save(),
          e.translate(t, a - 1.5 * l),
          e.transform(1, 0, -0.35, 0.42, 0, 0),
          (e.fillStyle = i("#000", 0.35)),
          e.fillRect(6 * -l + l, 4 * -l + l, 12 * l, 8 * l),
          (e.fillStyle = "#efe7d6"),
          e.fillRect(6 * -l, 4 * -l, 6 * l, 8 * l),
          (e.fillStyle = "#f6f0e3"),
          e.fillRect(0, 4 * -l, 6 * l, 8 * l),
          (e.strokeStyle = i("#7f93b5", 0.5)),
          (e.lineWidth = 0.12 * l));
        for (let t = 1; t < 9; t++)
          (e.beginPath(),
            e.moveTo(5.4 * -l, 4 * -l + t * l * 0.85),
            e.lineTo(0.4 * -l, 4 * -l + t * l * 0.85),
            e.moveTo(0.4 * l, 4 * -l + t * l * 0.85),
            e.lineTo(5.4 * l, 4 * -l + t * l * 0.85),
            e.stroke());
        ((e.strokeStyle = i("#3b3b4a", 0.55)), (e.lineWidth = 0.18 * l));
        for (let t = 1; t < 5; t++)
          (e.beginPath(),
            e.moveTo(0.8 * l, 4 * -l + t * l * 0.85 - 0.1 * l),
            e.lineTo(
              l * (2 + 2 * Math.sin(7 * t) + 2),
              4 * -l + t * l * 0.85 - 0.1 * l,
            ),
            e.stroke());
        ((e.fillStyle = i("#000", 0.15)),
          e.fillRect(0.2 * -l, 4 * -l, 0.4 * l, 8 * l),
          e.restore(),
          (e.strokeStyle = "#c9a44a"),
          (e.lineWidth = 0.45 * l),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(t + 3 * l, a - 0.4 * l),
          e.lineTo(t + 7.5 * l, a - 2.2 * l),
          e.stroke());
      },
      candle(e, t, a, o, n, i) {
        const s = 1.8 * o,
          r = o * (n.h || 4.5);
        ((e.fillStyle = c(e, t - s / 2, 0, t + s / 2, 0, [
          [0, "#d9cdb5"],
          [0.4, "#fff6e2"],
          [1, "#c7b89a"],
        ])),
          e.fillRect(t - s / 2, a - r, s, r),
          (e.fillStyle = "#efe4cc"),
          e.beginPath(),
          e.ellipse(t, a - r, s / 2, 0.35 * o, 0, 0, l),
          e.fill(),
          (e.fillStyle = "#2b2b2b"),
          e.fillRect(t - 0.06 * o, a - r - 0.5 * o, 0.12 * o, 0.5 * o),
          (i.store.candles = i.store.candles || []).push({
            x: t / i.W,
            y: (a - r - 1.3 * o) / i.H,
            s: o,
          }));
      },
      cat(e, t, a, o, n) {
        const s = n.col || "#1d1b22";
        ((e.fillStyle = s),
          e.beginPath(),
          e.ellipse(t, a - 2.2 * o, 5.2 * o, 2.4 * o, 0, Math.PI, 0),
          e.lineTo(t + 5.2 * o, a),
          e.lineTo(t - 5.2 * o, a),
          e.fill(),
          e.beginPath(),
          e.ellipse(t - 4.4 * o, a - 2.2 * o, 2 * o, 1.8 * o, 0, 0, l),
          e.fill(),
          e.beginPath(),
          e.moveTo(t - 5.8 * o, a - 3.5 * o),
          e.lineTo(t - 5.5 * o, a - 5 * o),
          e.lineTo(t - 4.7 * o, a - 3.9 * o),
          e.fill(),
          e.beginPath(),
          e.moveTo(t - 4 * o, a - 3.8 * o),
          e.lineTo(t - 3.3 * o, a - 5.1 * o),
          e.lineTo(t - 2.9 * o, a - 3.6 * o),
          e.fill(),
          (e.strokeStyle = s),
          (e.lineWidth = 1.1 * o),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(t + 4.8 * o, a - 0.5 * o),
          e.quadraticCurveTo(t + 7.5 * o, a - 0.2 * o, t + 6.5 * o, a - 3 * o),
          e.stroke(),
          n.rim &&
            ((e.strokeStyle = i(n.rim, 0.45)),
            (e.lineWidth = 0.25 * o),
            e.beginPath(),
            e.ellipse(
              t,
              a - 2.2 * o,
              5.1 * o,
              2.3 * o,
              0,
              1.05 * Math.PI,
              1.6 * Math.PI,
            ),
            e.stroke()));
      },
      cup(e, t, a, o, n, s) {
        ((e.fillStyle = i("#000", 0.3)),
          e.beginPath(),
          e.ellipse(t + 0.4 * o, a + 0.2 * o, 4.4 * o, 1.1 * o, 0, 0, l),
          e.fill(),
          (e.fillStyle = "#efe9df"),
          e.beginPath(),
          e.ellipse(t, a, 4.2 * o, 1 * o, 0, 0, l),
          e.fill(),
          v.mug(e, t, a - 0.3 * o, 0.85 * o, { col: n.col || "#f2ece2" }, s));
      },
      croissant(e, t, a, o) {
        ((e.fillStyle = i("#000", 0.25)),
          e.beginPath(),
          e.ellipse(t, a + 0.2 * o, 4 * o, 0.9 * o, 0, 0, l),
          e.fill());
        for (let n = -2; n <= 2; n++)
          ((e.fillStyle = c(e, 0, a - 2.2 * o, 0, a, [
            [0, "#e8b46a"],
            [1, "#a8662c"],
          ])),
            e.beginPath(),
            e.ellipse(
              t + n * o * 1.15,
              a - o * (1.2 - 0.2 * Math.abs(n)),
              1.1 * o,
              o * (1.3 - 0.25 * Math.abs(n)),
              0.3 * n,
              0,
              l,
            ),
            e.fill());
      },
      glasses(e, t, a, o) {
        ((e.strokeStyle = "#1b1b1f"),
          (e.lineWidth = 0.3 * o),
          e.beginPath(),
          e.ellipse(t - 1.5 * o, a - 0.5 * o, 1.2 * o, 0.6 * o, 0, 0, l),
          e.moveTo(t + 2.7 * o, a - 0.5 * o),
          e.ellipse(t + 1.5 * o, a - 0.5 * o, 1.2 * o, 0.6 * o, 0, 0, l),
          e.moveTo(t - 0.3 * o, a - 0.6 * o),
          e.lineTo(t + 0.3 * o, a - 0.6 * o),
          e.stroke());
      },
      frame(e, t, a, l, o, n, s) {
        const r = l * (o.w || 8),
          f = l * (o.h || 10);
        ((e.fillStyle = i("#000", 0.35)),
          e.fillRect(t - r / 2 + 0.5 * l, a - f + 0.6 * l, r, f),
          (e.fillStyle = o.col || "#6b4a2f"),
          e.fillRect(t - r / 2, a - f, r, f),
          (e.fillStyle = c(e, 0, a - f, 0, a, [
            [0, o.sky || "#f0b07a"],
            [1, o.sea || "#3c5a7a"],
          ])),
          e.fillRect(
            t - r / 2 + 0.8 * l,
            a - f + 0.8 * l,
            r - 1.6 * l,
            f - 1.6 * l,
          ),
          (e.fillStyle = i("#1d2b3a", 0.7)),
          e.beginPath(),
          e.moveTo(t - r / 2 + 0.8 * l, a - 0.8 * l),
          e.lineTo(t - 0.1 * r, a - 0.55 * f),
          e.lineTo(t + 0.2 * r, a - 0.35 * f),
          e.lineTo(t + r / 2 - 0.8 * l, a - 0.5 * f),
          e.lineTo(t + r / 2 - 0.8 * l, a - 0.8 * l),
          e.fill());
      },
    };
    ((t.props = (e, t, a, l, o, n) => {
      const i = o.room.win,
        s = o.U;
      for (const r of l.list) {
        const l = null != r.ax ? r.ax * t : i.x + r.x * i.w,
          c =
            "sill" === r.y
              ? (o.store.sill || i.y + i.h) + 0.2 * s
              : null != r.y
                ? r.y * a
                : o.room.deskY + (r.dy || 0.02) * a;
        v[r.k](
          e,
          l,
          c,
          1.5 * s * (r.s || 1) * (o.room.land ? 1 : 1.1),
          r,
          o,
          n,
        );
      }
    }),
      (t.shelves = (e, t, a, l, o, n) => {
        const f = o.U,
          d = "function" == typeof l.x0 ? l.x0(o) : l.x0 * t,
          h = "function" == typeof l.x1 ? l.x1(o) : l.x1 * t,
          m = l.y0 * a,
          p = l.y1 * a,
          y = l.col || "#4a3020",
          g = l.rows || 5,
          b = (p - m) / g,
          v = 1.4 * f;
        ((e.fillStyle = r(y, -0.45)), e.fillRect(d, m, h - d, p - m));
        const w = l.pal || [
          "#7b3b2f",
          "#2f4f6b",
          "#6b5a2f",
          "#3f5f3f",
          "#8a6d3b",
          "#4b3b5b",
          "#a35d3c",
          "#2e3e4e",
          "#5b6b3b",
          "#7a4b5a",
          "#c9a46b",
          "#3b4b6b",
        ];
        for (let t = 0; t < g; t++) {
          const a = m + b * (t + 1) - 0.9 * f;
          let l = d + v;
          for (; l < h - v - f;) {
            if (n() < 0.05) {
              l += f * (2 + 4 * n());
              continue;
            }
            const t = f * (0.7 + 1.1 * n()),
              o = b * (0.6 + 0.32 * n()),
              d = s(w[(n() * w.length) | 0], "#000000", 0.25 * n());
            if (l + t > h - v) break;
            const u = n() < 0.06 ? 0.12 : 0;
            (e.save(),
              e.translate(l, a),
              e.rotate(u),
              (e.fillStyle = c(e, 0, 0, t, 0, [
                [0, r(d, 0.18)],
                [0.5, d],
                [1, r(d, -0.3)],
              ])),
              e.fillRect(0, -o, t, o),
              n() < 0.6 &&
                ((e.fillStyle = i("#e8d29a", 0.5)),
                e.fillRect(0, 0.85 * -o, t, 0.18 * f),
                e.fillRect(0, 0.18 * -o, t, 0.18 * f)),
              e.restore(),
              (l += t + 0.05 * f + (u ? 0.6 * f : 0)));
          }
          ((e.fillStyle = c(e, 0, a, 0, a + 0.9 * f, [
            [0, r(y, 0.15)],
            [1, r(y, -0.15)],
          ])),
            e.fillRect(d, a, h - d, 0.9 * f),
            (e.fillStyle = c(e, 0, a + 0.9 * f, 0, a + 3 * f, [
              [0, "#000", 0.35],
              [1, "#000", 0],
            ])),
            e.fillRect(d + v, a + 0.9 * f, h - d - 2 * v, 2.1 * f));
        }
        ((e.fillStyle = c(e, d, 0, d + v, 0, [
          [0, r(y, 0.1)],
          [1, r(y, -0.2)],
        ])),
          e.fillRect(d, m - f, v, p - m + f),
          (e.fillStyle = c(e, h - v, 0, h, 0, [
            [0, r(y, -0.2)],
            [1, r(y, 0.05)],
          ])),
          e.fillRect(h - v, m - f, v, p - m + f),
          (e.fillStyle = r(y, 0.05)),
          e.fillRect(d - 0.5 * f, m - 1.6 * f, h - d + f, 1.6 * f),
          e.beginPath(),
          e.rect(d - f, m - 2 * f, h - d + 2 * f, p - m + 2 * f),
          u(e, 0.15, f / 8));
      }),
      (t.hearth = (t, a, o, n, d, h) => {
        const m = d.U,
          p = Math.min(a * (d.portrait ? 0.92 : 0.56), 0.95 * o),
          y = a / 2,
          g = o * (d.portrait ? 0.8 : 0.84),
          b = 0.62 * p,
          w = g - b,
          k = 0.56 * p,
          x = 0.6 * b,
          S = n.stone || "#6e6359";
        ((t.fillStyle = c(t, 0, g, 0, o, [
          [0, n.floor || "#3a2619"],
          [1, r(n.floor || "#3a2619", -0.4)],
        ])),
          t.fillRect(0.1 * -a, g, 1.2 * a, o),
          t.beginPath(),
          t.rect(0.1 * -a, g, 1.2 * a, o),
          u(t, 0.25, m / 6),
          (t.fillStyle = i("#7a2f2a", 0.85)),
          t.beginPath(),
          t.ellipse(y, g + 0.55 * (o - g), 0.75 * p, 0.45 * (o - g), 0, 0, l),
          t.fill(),
          (t.strokeStyle = i("#d9a35a", 0.35)),
          (t.lineWidth = 0.4 * m),
          t.beginPath(),
          t.ellipse(y, g + 0.55 * (o - g), 0.68 * p, 0.38 * (o - g), 0, 0, l),
          t.stroke());
        for (let a = w; a < g; a += 2.6 * m)
          for (
            let l = y - p / 2 - (((a - w) / (2.6 * m)) % 2 ? 2.4 * m : 0);
            l < y + p / 2;
            l += 4.8 * m
          ) {
            const o = s(S, h() < 0.5 ? "#8a7d70" : "#4e443c", 0.6 * h());
            ((t.fillStyle = o),
              t.beginPath(),
              e.roundRect(
                t,
                Math.max(l, y - p / 2),
                a,
                Math.min(4.6 * m, y + p / 2 - Math.max(l, y - p / 2)),
                2.4 * m,
                0.5 * m,
              ),
              t.fill());
          }
        (t.beginPath(),
          t.rect(y - p / 2, w, p, b),
          u(t, 0.25, m / 7),
          (t.fillStyle = c(t, 0, w - 3 * m, 0, w, [
            [0, "#5a3a24"],
            [1, "#2e1d12"],
          ])),
          t.fillRect(y - p / 2 - 3 * m, w - 3 * m, p + 6 * m, 3.2 * m),
          (t.fillStyle = i("#ffffff", 0.08)),
          t.fillRect(y - p / 2 - 3 * m, w - 3 * m, p + 6 * m, 0.4 * m));
        const M = g - x;
        ((t.fillStyle = "#0d0907"),
          t.beginPath(),
          t.moveTo(y - k / 2, g),
          t.lineTo(y - k / 2, M + 0.2 * k),
          t.quadraticCurveTo(y, M - 0.12 * k, y + k / 2, M + 0.2 * k),
          t.lineTo(y + k / 2, g),
          t.fill(),
          (t.fillStyle = f(t, y, g - 0.2 * x, 0, 0.6 * k, [
            [0, "#7a3416", 0.6],
            [1, "#2a120a", 0],
          ])),
          t.fill(),
          (t.fillStyle = "#4a2c1c"));
        for (const [a, o] of [
          [-0.18, -0.12],
          [0.16, 0.14],
          [0, 0],
        ])
          (t.save(),
            t.translate(y + a * k, g - 2.4 * m),
            t.rotate(o),
            (t.fillStyle = c(t, 0, 1.3 * -m, 0, 1.3 * m, [
              [0, "#6b4a33"],
              [1, "#2b1a10"],
            ])),
            t.beginPath(),
            e.roundRect(t, 0.22 * -k, 1.3 * -m, 0.44 * k, 2.6 * m, 1.2 * m),
            t.fill(),
            (t.fillStyle = "#c98a4f"),
            t.beginPath(),
            t.ellipse(0.22 * k, 0, 0.7 * m, 1.25 * m, 0, 0, l),
            t.fill(),
            t.restore());
        ((t.fillStyle = i("#ff7a2a", 0.6)),
          t.fillRect(y - 0.32 * k, g - 1.2 * m, 0.64 * k, 0.6 * m),
          (d.store.fire = {
            x: y / a,
            y: (g - 3 * m) / o,
            w: (0.5 * k) / m,
            h: (0.9 * x) / m,
            top: w / o,
            fw: p / a,
          }));
        for (const [e, a] of [
          [-0.38, 5],
          [-0.3, 3.5],
          [0.34, 4],
        ])
          v.candle(t, y + e * p, w - 3 * m, 0.55 * m, { h: a }, d);
        (v.frame(
          t,
          y,
          w - 3 * m,
          0.7 * m,
          { w: 14, h: 11, sky: "#d99a6a", sea: "#2d4b6b" },
          d,
          h,
        ),
          v.plant(
            t,
            y + 0.2 * p,
            w - 3 * m,
            0.4 * m,
            { leaf: "#3d6b45" },
            d,
            h,
          ));
      }),
      (t.armchair = (t, a, l, o, n) => {
        const s = n.U,
          f = o.x * a,
          d = o.y * l,
          h = s * (o.s || 1) * (n.portrait ? 0.8 : 1),
          u = o.col || "#5a2a2a";
        ((t.fillStyle = r(u, -0.45)),
          t.beginPath(),
          e.roundRect(t, f - 12 * h, d - 26 * h, 24 * h, 22 * h, 6 * h),
          t.fill(),
          (t.fillStyle = c(t, 0, d - 26 * h, 0, d, [
            [0, r(u, -0.2)],
            [1, r(u, -0.55)],
          ])),
          t.beginPath(),
          e.roundRect(t, f - 11 * h, d - 25 * h, 22 * h, 20 * h, 5 * h),
          t.fill(),
          (t.fillStyle = r(u, -0.35)),
          t.beginPath(),
          e.roundRect(t, f - 15 * h, d - 13 * h, 7 * h, 13 * h, 3 * h),
          e.roundRect(t, f + 8 * h, d - 13 * h, 7 * h, 13 * h, 3 * h),
          t.fill(),
          (t.fillStyle = r(u, -0.25)),
          t.beginPath(),
          e.roundRect(t, f - 10 * h, d - 9 * h, 20 * h, 6 * h, 2 * h),
          t.fill(),
          o.rim &&
            ((t.strokeStyle = i(o.rim, 0.35)),
            (t.lineWidth = 0.6 * h),
            t.beginPath(),
            e.roundRect(t, f - 11 * h, d - 25 * h, 22 * h, 20 * h, 5 * h),
            t.stroke()));
      }),
      (t.tank = (e, a, l, o, n, s) => {
        const d = n.room.tank,
          h = n.U;
        ((e.fillStyle = c(e, 0, d.y + d.h, 0, l, [
          [0, "#2a1f19"],
          [1, "#120c09"],
        ])),
          e.fillRect(d.x - 2 * h, d.y + d.h, d.w + 4 * h, l),
          (e.fillStyle = i("#ffffff", 0.05)),
          e.fillRect(d.x - 2 * h, d.y + d.h + 1.4 * h, d.w + 4 * h, 0.3 * h),
          (e.strokeStyle = i("#000", 0.4)),
          (e.lineWidth = 0.2 * h),
          e.beginPath(),
          e.moveTo(d.x + d.w / 2, d.y + d.h + 2 * h),
          e.lineTo(d.x + d.w / 2, l),
          e.stroke(),
          (e.fillStyle = c(e, 0, d.y, 0, d.y + d.h, [
            [0, o.top || "#2a8fa8"],
            [0.55, o.mid || "#145a73"],
            [1, o.bot || "#0b3347"],
          ])),
          e.fillRect(d.x, d.y, d.w, d.h),
          e.save(),
          e.beginPath(),
          e.rect(d.x, d.y, d.w, d.h),
          e.clip());
        const u = Object.assign({}, n, { W: d.w, H: d.h });
        (e.translate(d.x, d.y), (e.fillStyle = i("#063042", 0.6)));
        for (let t = 0; t < 9; t++) {
          const t = s() * d.w,
            a = d.h * (0.3 + 0.5 * s());
          (e.beginPath(),
            e.moveTo(t - h, d.h),
            e.quadraticCurveTo(
              t + (s() - 0.5) * h * 6,
              d.h - 0.6 * a,
              t + (s() - 0.5) * h * 3,
              d.h - a,
            ),
            e.quadraticCurveTo(t + 2 * h, d.h - 0.5 * a, t + h, d.h),
            e.fill());
        }
        t.seabed(
          e,
          d.w,
          d.h,
          { y: 0.86, h: 0.05, col: "#b7a07a", col2: "#5d4c38" },
          u,
          s,
        );
        for (const [t, a, l] of [
          [0.15, 5, "#5b6670"],
          [0.24, 3, "#6d757d"],
          [0.78, 6, "#4f5962"],
          [0.88, 3.5, "#6a737b"],
        ])
          ((e.fillStyle = f(
            e,
            t * d.w - a * h * 0.3,
            0.86 * d.h - a * h * 0.5,
            0,
            a * h * 1.4,
            [
              [0, r(l, 0.25)],
              [1, r(l, -0.35)],
            ],
          )),
            e.beginPath(),
            e.ellipse(t * d.w, 0.9 * d.h, a * h, a * h * 0.75, 0, Math.PI, 0),
            e.fill());
        ((e.strokeStyle = "#4a3322"),
          (e.lineWidth = 1.2 * h),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(0.45 * d.w, 0.92 * d.h),
          e.quadraticCurveTo(0.55 * d.w, 0.75 * d.h, 0.62 * d.w, 0.66 * d.h),
          e.moveTo(0.53 * d.w, 0.8 * d.h),
          e.lineTo(0.5 * d.w, 0.68 * d.h),
          e.stroke(),
          (e.fillStyle = f(e, 0.5 * d.w, 0, 0, 0.6 * d.w, [
            [0, "#dff8ff", 0.25],
            [1, "#dff8ff", 0],
          ])),
          e.fillRect(0, 0, d.w, d.h),
          e.restore(),
          (n.store.tank = d));
      }),
      (t.tankGlass = (e, t, a, l, o) => {
        const n = o.room.tank,
          s = o.U;
        ((e.fillStyle = c(e, n.x, 0, n.x + n.w, 0, [
          [0, "#ffffff", 0.08],
          [0.06, "#ffffff", 0],
          [0.94, "#ffffff", 0],
          [1, "#ffffff", 0.06],
        ])),
          e.fillRect(n.x, n.y, n.w, n.h),
          (e.fillStyle = c(e, n.x, n.y, n.x + 0.5 * n.w, n.y + n.h, [
            [0, "#ffffff", 0],
            [0.4, "#ffffff", 0.04],
            [0.5, "#ffffff", 0],
            [1, "#ffffff", 0],
          ])),
          e.fillRect(n.x, n.y, n.w, n.h),
          (e.fillStyle = "#121216"),
          e.fillRect(n.x - 0.6 * s, n.y - 2.2 * s, n.w + 1.2 * s, 2.2 * s),
          e.fillRect(n.x - 0.6 * s, n.y + n.h, n.w + 1.2 * s, 1.4 * s),
          (e.fillStyle = i("#ffffff", 0.12)),
          e.fillRect(n.x - 0.6 * s, n.y - 2.2 * s, n.w + 1.2 * s, 0.25 * s),
          (e.fillStyle = i("#9fe6ff", 0.25)),
          e.fillRect(n.x, n.y + 0.4 * s, n.w, 0.3 * s),
          (e.strokeStyle = i("#000", 0.6)),
          (e.lineWidth = 0.4 * s),
          e.strokeRect(n.x, n.y, n.w, n.h),
          (e.globalCompositeOperation = "screen"),
          e.save(),
          e.translate(n.x + n.w / 2, n.y + n.h + 1.6 * s),
          e.scale(1, 0.18),
          (e.fillStyle = f(e, 0, 0, 0, 0.6 * n.w, [
            [0, "#4fc6e0", 0.35],
            [1, "#4fc6e0", 0],
          ])),
          e.fillRect(-n.w, -n.w, 2 * n.w, 2 * n.w),
          e.restore(),
          e.save(),
          e.translate(n.x + n.w / 2, n.y + 0.5 * n.h),
          e.scale(1, 0.75),
          (e.fillStyle = f(e, 0, 0, 0.45 * n.w, 1.1 * n.w, [
            [0, "#2aa3c4", 0.18],
            [1, "#2aa3c4", 0],
          ])),
          e.fillRect(1.2 * -n.w, 1.2 * -n.w, 2.4 * n.w, 2.4 * n.w),
          e.restore());
      }),
      (a.bubbler = {
        init: () => ({ a: [] }),
        draw(e, t, a, o, n, s, r, c) {
          const f = c.room[o.region || "tank"],
            d = c.U,
            h = f.x + f.w * (o.x || 0.82),
            u = f.y + 0.9 * f.h;
          (g() < 14 * r &&
            n.a.push([
              h + (g() - 0.5) * d,
              u,
              d * (0.15 + 0.35 * g()),
              g() * l,
            ]),
            (e.strokeStyle = i("#e4fbff", 0.6)),
            (e.lineWidth = 0.08 * d),
            (e.fillStyle = "rgba(255,255,255,0.8)"));
          for (let t = n.a.length - 1; t >= 0; t--) {
            const a = n.a[t];
            a[1] -= r * d * (8 + (a[2] / d) * 10);
            const o = a[0] + Math.sin(4 * s + a[3]) * d * 0.4;
            a[1] < f.y + 0.6 * d
              ? n.a.splice(t, 1)
              : (e.beginPath(),
                e.arc(o, a[1], a[2], 0, l),
                e.stroke(),
                e.fillRect(
                  o - 0.4 * a[2],
                  a[1] - 0.5 * a[2],
                  0.3 * a[2],
                  0.3 * a[2],
                ));
          }
        },
      }),
      (t.tent = (t, a, l, o, s, d) => {
        const h = s.room.door,
          m = s.U,
          p = o.col || "#b5672f",
          y = a / 2,
          g = h.y;
        (t.save(),
          t.beginPath(),
          t.rect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          h.path(t),
          t.clip("evenodd"),
          (t.fillStyle = f(t, y, g + 0.3 * l, 0, 0.9 * Math.max(a, l), [
            [0, r(p, 0.05)],
            [0.6, r(p, -0.35)],
            [1, r(p, -0.7)],
          ])),
          t.fillRect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l));
        for (let e = 0; e < 18; e++) {
          const o = Math.PI * (e / 17),
            s = y + Math.cos(o) * a * 1.2,
            r = g + Math.sin(o) * l * 1.4;
          ((t.strokeStyle = i(
            e % 2 ? "#000000" : "#ffd9a8",
            e % 2 ? 0.16 : 0.06,
          )),
            (t.lineWidth = m * (2 + 3 * d())),
            t.beginPath(),
            t.moveTo(y, g),
            t.quadraticCurveTo(
              n(y, s, 0.5) + (d() - 0.5) * m * 8,
              n(g, r, 0.5),
              s,
              r,
            ),
            t.stroke());
        }
        ((t.strokeStyle = i("#000", 0.3)), (t.lineWidth = 0.3 * m));
        for (const e of [-1, 1])
          (t.beginPath(),
            t.moveTo(y, g),
            t.quadraticCurveTo(
              y + e * a * 0.3,
              0.4 * l,
              y + e * a * 0.7,
              1.1 * l,
            ),
            t.stroke());
        (t.beginPath(),
          t.rect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          u(t, 0.18, m / 6),
          t.restore());
        const b = h.y + h.h;
        for (const e of [-1, 1])
          ((t.fillStyle = c(
            t,
            y + e * h.w * 0.5 - 2 * m,
            0,
            y + e * h.w * 0.5 + 2 * m,
            0,
            [
              [0, r(p, -0.3)],
              [0.5, r(p, 0.1)],
              [1, r(p, -0.4)],
            ],
          )),
            t.beginPath(),
            t.moveTo(y, g),
            t.quadraticCurveTo(
              y + e * h.w * 0.175,
              g + 0.5 * h.h,
              y + e * h.w * 0.5,
              b,
            ),
            t.lineTo(y + e * (0.5 * h.w + 3.5 * m), b),
            t.quadraticCurveTo(
              y + e * (0.175 * h.w + 3 * m),
              g + 0.5 * h.h,
              y + e * m * 1.5,
              g - 0.5 * m,
            ),
            t.fill(),
            (t.strokeStyle = i("#e6c9a0", 0.5)),
            (t.lineWidth = 0.18 * m),
            t.setLineDash([0.6 * m, 0.5 * m]),
            t.beginPath(),
            t.moveTo(y + e * m * 0.6, g + m),
            t.quadraticCurveTo(
              y + e * (0.175 * h.w + 1.2 * m),
              g + 0.5 * h.h,
              y + e * (0.5 * h.w + 1.5 * m),
              b,
            ),
            t.stroke(),
            t.setLineDash([]));
        ((t.fillStyle = c(t, 0, b - 2 * m, 0, l, [
          [0, "#3b4a5a"],
          [1, "#1d2530"],
        ])),
          t.beginPath(),
          e.roundRect(t, 0.05 * -a, b - 3 * m, 1.1 * a, l, 4 * m),
          t.fill(),
          (t.strokeStyle = i("#000", 0.25)),
          (t.lineWidth = 0.3 * m));
        for (let e = 0; e < a; e += 8 * m)
          (t.beginPath(), t.moveTo(e, b), t.lineTo(e + 3 * m, l), t.stroke());
        ((t.fillStyle = c(t, 0, b - 5 * m, 0, b, [
          [0, "#d9cbb3"],
          [1, "#a8987e"],
        ])),
          t.beginPath(),
          e.roundRect(
            t,
            0.06 * a,
            b - 6 * m,
            Math.min(0.3 * a, 30 * m),
            6.5 * m,
            3 * m,
          ),
          t.fill(),
          v.mug(t, 0.8 * a, b + 1.5 * m, 0.6 * m, { col: "#5b7c99" }, s));
        const w = y,
          k = g + 0.18 * l;
        ((t.strokeStyle = "#2a2a2a"),
          (t.lineWidth = 0.2 * m),
          t.beginPath(),
          t.moveTo(y, g),
          t.lineTo(w, k - 3 * m),
          t.stroke(),
          (t.fillStyle = "#2f2f33"),
          t.beginPath(),
          t.arc(w, k - 3 * m, 1.2 * m, Math.PI, 0),
          t.fill(),
          (t.fillStyle = i("#ffe2a6", 0.9)),
          t.beginPath(),
          e.roundRect(t, w - 1.1 * m, k - 3 * m, 2.2 * m, 3.4 * m, 0.6 * m),
          t.fill(),
          (t.fillStyle = "#2f2f33"),
          t.fillRect(w - 1.3 * m, k + 0.3 * m, 2.6 * m, 0.6 * m),
          (s.store.lantern = { x: w / a, y: (k - 1.4 * m) / l }));
      }),
      (t.cabin = (t, a, l, o, n) => {
        const s = n.room.win,
          r = n.U;
        (t.save(), t.beginPath(), t.rect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l));
        const d = 4.5 * r;
        (e.roundRect(
          t,
          s.x - d,
          s.y - d,
          s.w + 2 * d,
          s.h + 2 * d,
          0.5 * Math.min(s.w, s.h) + d,
        ),
          t.clip("evenodd"),
          (t.fillStyle = c(t, 0, 0, a, 0, [
            [0, "#c9c4bc"],
            [0.5, "#e8e4dd"],
            [1, "#bdb8b0"],
          ])),
          t.fillRect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          (t.fillStyle = f(
            t,
            s.x + s.w / 2,
            s.y + s.h / 2,
            0.6 * Math.min(s.w, s.h),
            0.8 * Math.max(a, l),
            [
              [0, "#ffffff", 0.12],
              [1, "#000000", 0.35],
            ],
          )),
          t.fillRect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          t.restore(),
          t.save(),
          t.beginPath(),
          e.roundRect(
            t,
            s.x - d,
            s.y - d,
            s.w + 2 * d,
            s.h + 2 * d,
            0.5 * Math.min(s.w, s.h) + d,
          ),
          e.roundRect(t, s.x, s.y, s.w, s.h, 0.48 * Math.min(s.w, s.h)),
          (t.fillStyle = c(t, s.x - d, s.y - d, s.x + s.w, s.y + s.h + d, [
            [0, "#f4f1ec"],
            [0.5, "#d5d0c8"],
            [1, "#a9a49c"],
          ])),
          t.fill("evenodd"),
          t.restore(),
          (t.fillStyle = c(t, 0, s.y - d, 0, s.y + 3 * r, [
            [0, "#d8d3cb"],
            [1, "#bab5ad"],
          ])),
          t.beginPath(),
          e.roundRect(
            t,
            s.x - 0.6 * d,
            s.y - 0.5 * d,
            s.w + 1.2 * d,
            Math.max(6 * r, 0.16 * s.h),
            3 * r,
          ),
          t.fill(),
          (t.strokeStyle = i("#000", 0.2)),
          (t.lineWidth = 0.3 * r),
          t.beginPath(),
          e.roundRect(t, s.x, s.y, s.w, s.h, 0.48 * Math.min(s.w, s.h)),
          t.stroke());
      }),
      (a.cloudsea = {
        init(e, t, a) {
          const o = t.room ? t.room[e.clip || "win"] : t.room.full;
          return {
            layers: [0, 1, 2].map((n) => {
              const i = 1.2 * Math.max(t.W, o.w),
                r = o.h * (0.3 + 0.12 * n),
                d = m(i, r),
                h = d.getContext("2d");
              for (let t = 0; t < 14 + 4 * n; t++) {
                const t = i * (0.18 + 0.16 * a()),
                  o = a() * i,
                  c = r * (0.35 + 0.35 * a()),
                  d = 0.22 * t;
                for (let r = 0; r < 8; r++) {
                  const r = o + (a() - 0.5) * t,
                    u = c + (a() - 0.3) * d,
                    m = d * (0.6 + 0.8 * a());
                  for (const t of [-i, 0, i])
                    ((h.fillStyle = f(
                      h,
                      r + t - 0.3 * m,
                      u - 0.4 * m,
                      0,
                      1.2 * m,
                      [
                        [
                          0,
                          s(e.lit || "#fff2e0", e.col || "#f7d9c4", 0.25 * n),
                        ],
                        [
                          0.6,
                          s(e.col || "#f2c8b2", e.dark || "#b49fb0", 0.3 * n),
                        ],
                        [1, e.dark || "#a991a8", 0],
                      ],
                    )),
                      h.beginPath(),
                      h.arc(r + t, u, m, 0, l),
                      h.fill());
                }
              }
              return (
                (h.fillStyle = c(h, 0, 0.5 * r, 0, r, [
                  [0, e.dark || "#a991a8", 0],
                  [1, e.dark || "#a991a8", 0.9],
                ])),
                h.fillRect(0, 0.5 * r, i, r),
                {
                  cvs: d,
                  off: a() * i,
                  y: o.y + o.h * (0.52 + 0.14 * n),
                  sp: 0.006 + 0.01 * n,
                }
              );
            }),
          };
        },
        draw(e, t, a, l, o, n, i, s) {
          for (const t of o.layers)
            ((t.off = (t.off + s.W * t.sp * i * (l.speed || 1)) % t.cvs.width),
              e.drawImage(t.cvs, -t.off, t.y - 0.4 * t.cvs.height),
              e.drawImage(
                t.cvs,
                t.cvs.width - t.off,
                t.y - 0.4 * t.cvs.height,
              ));
        },
      }),
      (t.carriage = (t, a, l, o, n) => {
        const s = n.room.win,
          r = n.U,
          f = 0.08 * Math.min(s.w, s.h);
        (t.save(),
          t.beginPath(),
          t.rect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          e.roundRect(t, s.x, s.y, s.w, s.h, f),
          t.clip("evenodd"),
          (t.fillStyle = c(t, 0, 0, 0, l, [
            [0, "#3a2d26"],
            [0.5, "#4b3a2f"],
            [1, "#2a201b"],
          ])),
          t.fillRect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          (t.strokeStyle = i("#000", 0.25)),
          (t.lineWidth = 0.2 * r));
        for (let e = 0.1 * -a; e < 1.1 * a; e += 5 * r)
          (t.beginPath(),
            t.moveTo(e, 0.1 * -l),
            t.lineTo(e, 1.1 * l),
            t.stroke());
        (t.beginPath(),
          t.rect(0.1 * -a, 0.1 * -l, 1.2 * a, 1.2 * l),
          u(t, 0.15, r / 7),
          t.restore(),
          (t.lineWidth = 2.4 * r),
          (t.strokeStyle = c(t, s.x, s.y, s.x + s.w, s.y + s.h, [
            [0, "#8a8d93"],
            [1, "#4d5056"],
          ])),
          t.beginPath(),
          e.roundRect(t, s.x, s.y, s.w, s.h, f),
          t.stroke(),
          (t.fillStyle = "#5a5d63"),
          t.fillRect(
            s.x - r,
            s.y + 0.18 * s.h - 0.3 * r,
            s.w + 2 * r,
            0.8 * r,
          ));
        const d = n.room.deskY;
        ((t.fillStyle = c(t, 0, d, 0, d + 3 * r, [
          [0, "#d6d2c9"],
          [1, "#9a958c"],
        ])),
          t.fillRect(s.x - 4 * r, d, s.w + 8 * r, 2.6 * r),
          (t.fillStyle = "#2f2a27"),
          t.fillRect(s.x + 0.48 * s.w, d + 2.6 * r, 2 * r, l),
          (t.fillStyle = c(t, 0, d + 2.6 * r, 0, l, [
            [0, "#000", 0.5],
            [1, "#000", 0.2],
          ])),
          t.fillRect(0.1 * -a, d + 2.6 * r, 1.2 * a, l),
          (t.fillStyle = c(t, 0, d + 6 * r, 0, l, [
            [0, "#6b2f2f"],
            [1, "#3a1818"],
          ])),
          t.beginPath(),
          e.roundRect(t, 0.05 * -a, d + 8 * r, 0.36 * a, l, 3 * r),
          e.roundRect(t, 0.69 * a, d + 8 * r, 0.36 * a, l, 3 * r),
          t.fill());
      }),
      (a.passing = {
        init(t, a, l) {
          const o = a.room.win,
            n = (n, s) => {
              const r = 2 * o.w,
                c = m(r, o.h),
                f = c.getContext("2d");
              if (0 === s) {
                const n = e.ridge(l, 60, 4, 0);
                ((f.fillStyle = t.far || "#1a2236"),
                  f.beginPath(),
                  f.moveTo(0, o.h));
                for (let e = 0; e <= 60; e++)
                  f.lineTo((r * e) / 60, o.h * (0.62 - 0.12 * n[e % 60]));
                (f.lineTo(r, o.h), f.fill());
                for (let e = 0; e < 18; e++) {
                  const e = l() * r,
                    t = o.h * (0.6 + 0.08 * l());
                  (h(f, d("#ffcf8a"), e, t, 1.2 * a.U, 0.8),
                    (f.globalAlpha = 1),
                    (f.fillStyle = "#ffe2b0"),
                    f.fillRect(e, t, 0.25 * a.U, 0.25 * a.U));
                }
              } else if (1 === s) {
                f.fillStyle = t.mid || "#0d131f";
                for (let e = 0; e < r; e += a.U * (2 + 4 * l())) {
                  const t = o.h * (0.18 + 0.2 * l());
                  (f.beginPath(),
                    f.moveTo(e, 0.82 * o.h),
                    f.lineTo(e + 1.5 * a.U, 0.82 * o.h - t),
                    f.lineTo(e + 3 * a.U, 0.82 * o.h),
                    f.fill());
                }
                f.fillRect(0, 0.8 * o.h, r, o.h);
              } else {
                f.fillStyle = "#05070b";
                for (let e = 6 * a.U; e < r; e += r / 3)
                  (f.fillRect(e, 0.1 * o.h, 0.9 * a.U, o.h),
                    f.fillRect(e - 2 * a.U, 0.16 * o.h, 5 * a.U, 0.5 * a.U));
                ((f.strokeStyle = i("#05070b", 0.8)),
                  (f.lineWidth = 0.15 * a.U),
                  f.beginPath(),
                  f.moveTo(0, 0.19 * o.h));
                for (let e = 0; e <= r; e += r / 3)
                  f.quadraticCurveTo(
                    e + r / 6,
                    0.24 * o.h,
                    e + r / 3,
                    0.19 * o.h,
                  );
                (f.stroke(), f.fillRect(0, 0.9 * o.h, r, o.h));
              }
              return { cvs: c, off: l() * r, sp: n };
            };
          return { L: [n(0.01, 0), n(0.09, 1), n(0.32, 2)] };
        },
        draw(e, t, a, l, o, n, i, s) {
          const r = s.room.win;
          for (const t of o.L)
            ((t.off = (t.off + r.w * t.sp * i) % t.cvs.width),
              e.drawImage(t.cvs, r.x - t.off, r.y),
              e.drawImage(t.cvs, r.x - t.off + t.cvs.width, r.y));
        },
      }));
  })(),
  // == Buildings and playful layers: neon, hut, pagoda, lighthouse, cabin, village, blocky clouds, synth sun, islands.
  (function () {
    "use strict";
    const e = window.QH,
      t = e.BAKE,
      a = e.LIVE,
      {
        TAU: l,
        clamp: o,
        lerp: n,
        rgba: i,
        mix: s,
        shade: r,
        lin: c,
        rad: f,
        glow: d,
        dot: h,
        ridge: u,
        texture: m,
        cv: p,
        blurred: y,
        rng: g,
      } = e,
      b = Math.random;
    ((t.street = (e, t, a, l, o, r) => {
      const f = o.U,
        d = 0.5 * t,
        h = a * (o.portrait ? 0.5 : 0.46),
        u = t * (o.portrait ? 0.62 : 0.32),
        g = t * (o.portrait ? 0.3 : 0.16);
      ((e.fillStyle = c(e, 0, h, 0, a, [
        [0, "#191b26"],
        [1, "#0b0c12"],
      ])),
        e.beginPath(),
        e.moveTo(d - 0.5 * f, h),
        e.lineTo(d + 0.5 * f, h),
        e.lineTo(d + u, a),
        e.lineTo(d - u, a),
        e.fill(),
        (e.fillStyle = c(e, 0, h, 0, a, [
          [0, "#1d1f2a"],
          [1, "#2a2b33"],
        ])));
      for (const t of [-1, 1])
        (e.beginPath(),
          e.moveTo(d + t * f * 0.5, h),
          e.lineTo(d + t * f * 1.4, h),
          e.lineTo(d + t * (u + g), a),
          e.lineTo(d + t * u, a),
          e.fill());
      ((e.strokeStyle = i("#d9d2b8", 0.35)), (e.lineWidth = 0.25 * f));
      for (let t = 0; t < 14; t++) {
        const l = Math.pow(t / 14, 2),
          o = Math.pow((t + 0.5) / 14, 2);
        ((e.lineWidth = f * (0.05 + 0.8 * l)),
          e.beginPath(),
          e.moveTo(d, n(h, a, l)),
          e.lineTo(d, n(h, a, o)),
          e.stroke());
      }
      const b = [
          "#ff4fa3",
          "#39e0ff",
          "#ffb347",
          "#a77bff",
          "#ff6b6b",
          "#5cffb0",
        ],
        v = [];
      for (const t of [-1, 1]) {
        let l = 0.04;
        for (; l < 1;) {
          const o = Math.min(1, l + 0.12 + 0.16 * r()),
            c = Math.pow(1 - l, 2.2),
            m = Math.pow(1 - o, 2.2),
            p = d + t * (1.4 * f + (u + g - 1.4 * f) * c),
            y = d + t * (1.4 * f + (u + g - 1.4 * f) * m),
            w = n(h, a, c),
            k = n(h, a, m),
            x = a * (0.5 + 0.6 * r()),
            S = w - x * c * 1.4 - 0.04 * a * (1 - c),
            M = k - x * m * 1.4 - 0.04 * a * (1 - m),
            T = s("#1a1c27", "#2b2533", r());
          ((e.fillStyle = T),
            e.beginPath(),
            e.moveTo(p, w),
            e.lineTo(y, k),
            e.lineTo(y, M),
            e.lineTo(p, S),
            e.fill(),
            (e.fillStyle = i("#000", 0.25 + 0.2 * r())),
            e.beginPath(),
            e.moveTo(p, S),
            e.lineTo(y, M),
            e.lineTo(y, M + 0.05 * (k - M)),
            e.lineTo(p, S + 0.05 * (w - S)),
            e.fill());
          const P = 4 + ((6 * r()) | 0),
            C = 2 + ((3 * r()) | 0);
          for (let t = 0; t < C; t++)
            for (let a = 1; a < P; a++) {
              if (r() > 0.45) continue;
              const l = (t + 0.25) / C,
                o = (t + 0.7) / C,
                s = a / P,
                c = (a + 0.45) / P,
                f = (e, t) => {
                  const a = n(p, y, e),
                    l = n(S, M, e),
                    o = n(w, k, e);
                  return [a, n(l, 0.9 * o + 0.1 * l, t)];
                },
                d = f(l, s),
                h = f(o, s),
                u = f(o, c),
                m = f(l, c);
              ((e.fillStyle = i(
                ["#ffd89a", "#ffc76e", "#bcd4ff", "#ffe9c4"][(4 * r()) | 0],
                0.5 + 0.4 * r(),
              )),
                e.beginPath(),
                e.moveTo(d[0], d[1]),
                e.lineTo(h[0], h[1]),
                e.lineTo(u[0], u[1]),
                e.lineTo(m[0], m[1]),
                e.fill());
            }
          if (r() < 0.75) {
            const e = 0.3 + 0.4 * r(),
              a = n(p, y, e),
              l = n(w, k, e),
              o = n(S, M, e),
              i = 0.2 * Math.abs(y - p) + 0.6 * f,
              s = n(o, l, 0.55 + 0.2 * r()),
              c = b[(r() * b.length) | 0];
            v.push({
              x: a,
              y: s,
              w: 0.5 * i,
              h: i * (1.5 + 1.5 * r()),
              col: c,
              g: l,
              s: t,
            });
          }
          l = o;
        }
      }
      for (let t = 0; t < 6; t++) {
        const t = f * (2 + 4 * r()),
          l = a * (0.15 + 0.25 * r());
        ((e.fillStyle = s("#1d2030", "#2a2c3e", r())),
          e.fillRect(d - 10 * f + r() * f * 20, h - l, t, l + f));
      }
      const w = p(t, a),
        k = w.getContext("2d");
      k.globalCompositeOperation = "screen";
      for (const e of v) {
        const t = 1.1 * e.w,
          l = n(d, e.x, 0.9),
          o = d + 1.5 * (l - d);
        ((k.fillStyle = c(k, 0, e.g, 0, a, [
          [0, e.col, 0.42],
          [0.6, e.col, 0.16],
          [1, e.col, 0.04],
        ])),
          k.beginPath(),
          k.moveTo(l - t, e.g),
          k.lineTo(l + t, e.g),
          k.lineTo(o + 2 * t, a),
          k.lineTo(o - 2 * t, a),
          k.fill());
      }
      (e.save(),
        (e.globalCompositeOperation = "screen"),
        e.drawImage(y(w, 1.4 * f), 0, 0),
        e.restore(),
        (e.globalCompositeOperation = "source-over"));
      const x = [];
      for (const l of [-1, 1])
        for (const o of [0.22, 0.5, 0.72]) {
          const i = Math.pow(1 - o, 2.2),
            s = d + l * (1.4 * f + (u - 1.4 * f) * i + g * i * 0.15),
            r = n(h, a, i),
            c = 0.42 * a * i + 2 * f;
          ((e.strokeStyle = "#0a0b10"),
            (e.lineWidth = f * (0.15 + 0.7 * i)),
            e.beginPath(),
            e.moveTo(s, r),
            e.lineTo(s, r - c),
            e.lineTo(s - l * c * 0.18, r - c),
            e.stroke(),
            x.push({
              x: (s - l * c * 0.18) / t,
              y: (r - c + 0.4 * f) / a,
              r: 1 + 9 * i,
              g: r / a,
            }));
        }
      (e.beginPath(),
        e.rect(0.1 * -t, h, 1.2 * t, a),
        m(e, 0.12, f / 7),
        (o.store.signs = v.map((e) => ({
          x: e.x / t,
          y: e.y / a,
          w: e.w / f,
          h: e.h / f,
          col: e.col,
        }))),
        (o.store.lamps = x));
    }),
      (a.neon = {
        init: (e, t) => ({
          ph: (t.store.signs || []).map(() => 100 * b()),
          off: (t.store.signs || []).map(() => 0),
        }),
        draw(e, t, a, l, o, n, s, c) {
          const f = c.U;
          ((c.store.signs || []).forEach((l, n) => {
            o.off[n] > 0
              ? (o.off[n] -= s)
              : b() < 0.04 * s && (o.off[n] = 0.08 + 0.25 * b());
            const c = o.off[n] > 0 ? (b() < 0.5 ? 0.15 : 0.6) : 1,
              u = l.x * t,
              m = l.y * a,
              p = l.w * f,
              y = l.h * f;
            ((e.globalCompositeOperation = "screen"),
              h(e, d(l.col), u, m, 1.6 * y, 0.35 * c),
              (e.globalCompositeOperation = "source-over"),
              (e.fillStyle = "#0b0b10"),
              e.fillRect(u - p / 2, m - y / 2, p, y),
              (e.strokeStyle = i(l.col, 0.95 * c)),
              (e.lineWidth = Math.max(1, 0.2 * f)),
              e.strokeRect(
                u - p / 2 + 0.25 * f,
                m - y / 2 + 0.25 * f,
                p - 0.5 * f,
                y - 0.5 * f,
              ),
              (e.fillStyle = i(r(l.col, 0.5), 0.9 * c)));
            for (let t = 0; t < 3; t++)
              e.fillRect(
                u - 0.2 * p,
                m - 0.32 * y + t * y * 0.26,
                0.4 * p,
                0.12 * y,
              );
          }),
            (c.store.lamps || []).forEach((l) => {
              ((e.globalCompositeOperation = "screen"),
                h(e, d("#ffcf8a"), l.x * t, l.y * a, l.r * f * 2.2, 0.55),
                e.save(),
                e.translate(l.x * t, l.g * a),
                e.scale(1, 0.25),
                h(e, d("#ffb860"), 0, 0, l.r * f * 3, 0.3),
                e.restore(),
                (e.globalCompositeOperation = "source-over"));
            }),
            (e.globalAlpha = 1));
        },
      }),
      (t.bokeh = (e, t, a, o, n, s) => {
        const r = n.U,
          c = o.cols || [
            "#ffcf7a",
            "#ff9f5a",
            "#ffe7b0",
            "#7fb2ff",
            "#ff6b8a",
            "#9fffe0",
          ],
          d = p(t, a),
          h = d.getContext("2d");
        for (let e = 0; e < (o.n || 70); e++) {
          const e = s() * t,
            o = a * (0.3 + 0.65 * Math.pow(s(), 0.8)),
            d = r * (2 + 6 * s()) * (n.portrait ? 1.2 : 1),
            u = c[(s() * c.length) | 0];
          ((h.globalCompositeOperation = "screen"),
            (h.fillStyle = f(h, e, o, 0.7 * d, d, [
              [0, u, 0.35 + 0.25 * s()],
              [1, u, 0],
            ])),
            h.beginPath(),
            h.arc(e, o, d, 0, l),
            h.fill(),
            (h.fillStyle = i(u, 0.08)),
            h.beginPath(),
            h.arc(e, o, 0.75 * d, 0, l),
            h.fill());
        }
        e.drawImage(y(d, 0.3 * r), 0, 0);
      }),
      (t.hut = (e, t, a, l, o) => {
        const n = o.U,
          i = l.x * t,
          s = l.y * a,
          r = n * (l.s || 2);
        ((e.fillStyle = l.col || "#0e1016"),
          e.fillRect(i - 3 * r, s - 3 * r, 6 * r, 3 * r),
          e.beginPath(),
          e.moveTo(i - 3.6 * r, s - 3 * r),
          e.lineTo(i, s - 5.6 * r),
          e.lineTo(i + 3.6 * r, s - 3 * r),
          e.fill(),
          e.fillRect(i + 1.6 * r, s - 5.4 * r, 0.8 * r, 1.6 * r),
          l.win &&
            ((e.fillStyle = l.win),
            e.fillRect(i - 1.8 * r, s - 2.2 * r, 1.1 * r, 1 * r),
            e.fillRect(i + 0.6 * r, s - 2.2 * r, 1.1 * r, 1 * r),
            (e.globalCompositeOperation = "screen"),
            h(e, d(l.win), i, s - 1.7 * r, 4 * r, 0.35),
            (e.globalCompositeOperation = "source-over")));
      }),
      (t.pagoda = (e, t, a, l, o) => {
        const n = o.U,
          i = l.x * t,
          s = l.y * a,
          r = n * (l.s || 1.5);
        e.fillStyle = l.col || "#141018";
        let c = s,
          f = 8 * r;
        for (let t = 0; t < (l.n || 4); t++)
          (e.fillRect(i - 0.32 * f, c - 2.6 * r, 0.64 * f, 2.6 * r),
            e.beginPath(),
            e.moveTo(i - 0.62 * f, c - 2.4 * r),
            e.quadraticCurveTo(i - 0.3 * f, c - 3 * r, i, c - 3.9 * r),
            e.quadraticCurveTo(
              i + 0.3 * f,
              c - 3 * r,
              i + 0.62 * f,
              c - 2.4 * r,
            ),
            e.lineTo(i + 0.55 * f, c - 2.2 * r),
            e.lineTo(i - 0.55 * f, c - 2.2 * r),
            e.fill(),
            l.win &&
              ((e.fillStyle = l.win),
              e.fillRect(i - 0.12 * f, c - 1.9 * r, 0.24 * f, 1.1 * r),
              (e.fillStyle = l.col || "#141018")),
            (c -= 3.6 * r),
            (f *= 0.84));
        e.fillRect(i - 0.15 * r, c - 3 * r, 0.3 * r, 3 * r);
      }),
      (t.lighthouse = (e, t, a, l, o, s) => {
        const r = o.U,
          f = (l.side, t * (o.portrait ? 0.68 : 0.74)),
          d = 0.66 * a,
          h = [];
        for (let e = 0; e <= 40; e++) {
          const l = e / 40;
          h.push([
            n(t * (o.portrait ? 0.3 : 0.48), 1.1 * t, l),
            d +
              Math.pow(1 - l, 2) * a * 0.2 -
              Math.sin(9 * l) * r * 0.6 +
              (s() - 0.5) * r * 0.8,
          ]);
        }
        ((e.fillStyle = c(e, 0, d, 0, a, [
          [0, "#1c2430"],
          [1, "#0a0e14"],
        ])),
          e.beginPath(),
          e.moveTo(h[0][0], 1.1 * a));
        for (const t of h) e.lineTo(t[0], t[1]);
        (e.lineTo(1.1 * t, 1.1 * a),
          e.fill(),
          e.save(),
          e.clip(),
          m(e, 0.3, r / 5),
          (e.fillStyle = i("#8fa4c4", 0.12)));
        for (const t of h) e.fillRect(t[0], t[1], 3 * r, 0.4 * r);
        e.restore();
        const u = a * (o.portrait ? 0.26 : 0.34),
          p = 5.2 * r,
          y = 3.4 * r,
          g = d - u;
        (e.save(),
          e.beginPath(),
          e.moveTo(f - p / 2, d + r),
          e.lineTo(f - y / 2, g),
          e.lineTo(f + y / 2, g),
          e.lineTo(f + p / 2, d + r),
          e.closePath(),
          e.clip(),
          (e.fillStyle = c(e, f - p / 2, 0, f + p / 2, 0, [
            [0, "#cfd6e0"],
            [0.45, "#f4f6fa"],
            [1, "#7c8696"],
          ])),
          e.fillRect(f - p, g, 2 * p, u + r),
          (e.fillStyle = c(e, f - p / 2, 0, f + p / 2, 0, [
            [0, "#8a2f33"],
            [0.45, "#c2464a"],
            [1, "#5a1e22"],
          ])));
        for (let t = 0; t < 4; t++)
          e.fillRect(f - p, g + u * (0.12 + 0.24 * t), 2 * p, 0.11 * u);
        (e.restore(),
          (e.fillStyle = "#1b1e25"),
          e.fillRect(f - 0.75 * y, g - 0.6 * r, 1.5 * y, 0.8 * r),
          (e.fillStyle = i("#ffe7a8", 0.9)),
          e.fillRect(f - 0.45 * y, g - 3.2 * r, 0.9 * y, 2.6 * r),
          (e.strokeStyle = "#1b1e25"),
          (e.lineWidth = 0.25 * r),
          e.strokeRect(f - 0.45 * y, g - 3.2 * r, 0.9 * y, 2.6 * r),
          (e.fillStyle = "#1b1e25"),
          e.beginPath(),
          e.moveTo(f - 0.6 * y, g - 3.2 * r),
          e.lineTo(f, g - 5.2 * r),
          e.lineTo(f + 0.6 * y, g - 3.2 * r),
          e.fill(),
          (e.fillStyle = "#20252f"),
          e.fillRect(f + 0.6 * p, d - 3 * r, 6 * r, 3.2 * r),
          e.beginPath(),
          e.moveTo(f + 0.6 * p - 0.6 * r, d - 3 * r),
          e.lineTo(f + 0.6 * p + 3 * r, d - 5 * r),
          e.lineTo(f + 0.6 * p + 6.6 * r, d - 3 * r),
          e.fill(),
          (e.fillStyle = "#ffd38a"),
          e.fillRect(f + 0.6 * p + 1.2 * r, d - 2.2 * r, 1.2 * r, 1.2 * r),
          (o.store.lamp = { x: f / t, y: (g - 1.9 * r) / a }),
          (o.store.lhwin = {
            x: (f + 0.6 * p + 1.8 * r) / t,
            y: (d - 1.6 * r) / a,
          }));
      }),
      (a.beam = {
        init: () => ({}),
        draw(e, t, a, l, o, n, i, s) {
          const r = s.store.lamp;
          if (!r) return;
          const f = r.x * t,
            u = r.y * a,
            m = n * (l.speed || 0.5),
            p = Math.cos(m),
            y = Math.sin(m),
            g = 0.9 * Math.max(t, a) * Math.abs(p);
          if (((e.globalCompositeOperation = "screen"), Math.abs(p) > 0.05)) {
            const t = Math.sign(p),
              a = s.U * (2 + 10 * Math.abs(p));
            ((e.fillStyle = c(e, f, u, f + t * g, u, [
              [0, "#fff3c4", 0.45 * Math.abs(p)],
              [1, "#fff3c4", 0],
            ])),
              e.beginPath(),
              e.moveTo(f, u - 0.6 * s.U),
              e.lineTo(f + t * g, u - a),
              e.lineTo(f + t * g, u + a),
              e.lineTo(f, u + 0.6 * s.U),
              e.fill());
          }
          const b = Math.max(0, y);
          (h(e, d("#fff2c0"), f, u, s.U * (4 + 16 * b), 0.5 + 0.5 * b),
            (e.globalCompositeOperation = "source-over"));
        },
      }),
      (t.logcabin = (t, a, o, n, i) => {
        const s = i.U,
          r = n.x * a,
          f = n.y * o,
          d = s * (n.s || 1) * (i.portrait ? 0.85 : 1),
          h = 22 * d,
          u = 10 * d;
        for (let a = 0; a < 7; a++)
          ((t.fillStyle = c(
            t,
            0,
            f - u + (a * u) / 7,
            0,
            f - u + ((a + 1) * u) / 7,
            [
              [0, "#6b4a33"],
              [0.5, "#4a3020"],
              [1, "#2e1d12"],
            ],
          )),
            t.beginPath(),
            e.roundRect(
              t,
              r - h / 2 - 0.6 * d,
              f - u + (a * u) / 7,
              h + 1.2 * d,
              u / 7,
              0.6 * d,
            ),
            t.fill());
        const m = [];
        for (const e of [-0.3, 0.22]) {
          const l = 4 * d,
            n = 3.6 * d,
            i = r + h * e - l / 2,
            s = f - 0.72 * u;
          ((t.fillStyle = c(t, 0, s, 0, s + n, [
            [0, "#ffcf7a"],
            [1, "#ff9b42"],
          ])),
            t.fillRect(i, s, l, n),
            (t.fillStyle = "#2a1a10"),
            t.fillRect(i + l / 2 - 0.2 * d, s, 0.4 * d, n),
            t.fillRect(i, s + n / 2 - 0.2 * d, l, 0.4 * d),
            (t.strokeStyle = "#2a1a10"),
            (t.lineWidth = 0.6 * d),
            t.strokeRect(i, s, l, n),
            (t.fillStyle = "#f3f6fb"),
            t.fillRect(i - 0.6 * d, s + n + 0.2 * d, l + 1.2 * d, 0.7 * d),
            m.push({ x: (i + l / 2) / a, y: (s + n / 2) / o }));
        }
        ((t.fillStyle = "#3a2516"),
          t.fillRect(r - 1.8 * d, f - 5.6 * d, 3.6 * d, 5.6 * d),
          (t.fillStyle = "#1e140c"),
          t.fillRect(r - 1.5 * d, f - 5.3 * d, 3 * d, 5.3 * d),
          (t.fillStyle = "#5a4a40"),
          t.fillRect(r + 0.28 * h, f - u - 9 * d, 2.6 * d, 7 * d),
          (t.fillStyle = "#2a1d16"),
          t.beginPath(),
          t.moveTo(r - h / 2 - 3 * d, f - u + 0.5 * d),
          t.lineTo(r, f - u - 9 * d),
          t.lineTo(r + h / 2 + 3 * d, f - u + 0.5 * d),
          t.fill(),
          (t.fillStyle = c(t, 0, f - u - 10 * d, 0, f - u, [
            [0, "#ffffff"],
            [1, "#d6e0ef"],
          ])),
          t.beginPath(),
          t.moveTo(r - h / 2 - 3.4 * d, f - u + 0.8 * d),
          t.lineTo(r, f - u - 9.8 * d),
          t.lineTo(r + h / 2 + 3.4 * d, f - u + 0.8 * d));
        for (let e = 0; e <= 12; e++)
          t.lineTo(
            r + h / 2 + 3.4 * d - ((h + 6.8 * d) * e) / 12,
            f - u + 0.8 * d + Math.sin(1.7 * e) * d * 0.4 + 0.6 * d,
          );
        (t.fill(),
          (t.fillStyle = "#f2f6fc"),
          t.fillRect(r + 0.28 * h - 0.3 * d, f - u - 9.6 * d, 3.2 * d, 1 * d),
          (i.store.chimney = {
            x: (r + 0.28 * h + 1.3 * d) / a,
            y: (f - u - 9.8 * d) / o,
          }),
          (i.store.wins = m),
          (t.fillStyle = c(t, 0, f - d, 0, f + 2 * d, [
            [0, "#e9eff8"],
            [1, "#c7d3e6"],
          ])),
          t.beginPath(),
          t.ellipse(r, f + 0.5 * d, 0.75 * h, 2 * d, 0, 0, l),
          t.fill());
      }),
      (t.village = (t, a, o, s, f, d) => {
        const h = f.U,
          m = 0.62 * o,
          p = (e, l, s, f) => {
            const m = u(d, 50, 2, 0);
            (t.beginPath(), t.moveTo(0.1 * -a, 1.1 * o));
            for (let i = 0; i <= 50; i++)
              t.lineTo(n(0.1 * -a, 1.1 * a, i / 50), e - m[i] * l * o);
            if (
              (t.lineTo(1.1 * a, 1.1 * o),
              t.closePath(),
              (t.fillStyle = c(t, 0, e - l * o, 0, o, [
                [0, r(s, 0.15)],
                [1, r(s, -0.2)],
              ])),
              t.fill(),
              f)
            ) {
              (t.save(), t.clip(), (t.fillStyle = i("#ffffff", 0.07)));
              for (let n = 0.2 * -a; n < 1.2 * a; n += 6 * h)
                (t.beginPath(),
                  t.moveTo(n, e - l * o),
                  t.lineTo(n + 3 * h, e - l * o),
                  t.lineTo(n + 9 * h, o),
                  t.lineTo(n + 6 * h, o),
                  t.fill());
              t.restore();
            }
          };
        (p(0.52 * o, 0.08, "#9fd38a", !1),
          p(0.6 * o, 0.06, "#86c770", !0),
          (t.fillStyle = c(t, 0, m, 0, o, [
            [0, "#e9d9a8"],
            [1, "#d4bf86"],
          ])),
          t.beginPath(),
          t.moveTo(0.46 * a, m + h),
          t.quadraticCurveTo(0.4 * a, 0.8 * o, 0.2 * a, 1.1 * o),
          t.lineTo(0.48 * a, 1.1 * o),
          t.quadraticCurveTo(0.5 * a, 0.8 * o, 0.52 * a, m + h),
          t.fill());
        const y = [],
          g = ["#e06b5b", "#5b8de0", "#f0b84a", "#8a6bd6", "#4fb59a"],
          b = ["#fff4e2", "#ffe9d1", "#f4f0ff", "#fffbe8"],
          v = f.portrait ? 3 : 5;
        for (let e = 0; e < v; e++) {
          const t = a * (0.1 + (0.8 * (e + 0.5)) / v) + (d() - 0.5) * h * 6,
            l = m + h * (2 + 5 * d()),
            o = h * (1.6 + 0.5 * d());
          y.push([t, l, o]);
        }
        y.sort((e, t) => e[1] - t[1]);
        for (const [n, s, r] of y) {
          const c = b[(d() * b.length) | 0],
            h = g[(d() * g.length) | 0];
          ((t.fillStyle = i("#000", 0.15)),
            t.beginPath(),
            t.ellipse(n + r, s + 0.3 * r, 5.5 * r, r, 0, 0, l),
            t.fill(),
            (t.fillStyle = c),
            t.beginPath(),
            e.roundRect(t, n - 4 * r, s - 5 * r, 8 * r, 5 * r, 0.8 * r),
            t.fill(),
            (t.fillStyle = i("#000", 0.08)),
            t.fillRect(n + 1.5 * r, s - 5 * r, 2.5 * r, 5 * r),
            (t.fillStyle = "#8a5a3a"),
            t.beginPath(),
            e.roundRect(t, n - 0.9 * r, s - 3 * r, 1.8 * r, 3 * r, 0.9 * r),
            t.fill(),
            (t.fillStyle = "#9fd8ff"),
            t.beginPath(),
            t.arc(n - 2.6 * r, s - 2.8 * r, 0.8 * r, 0, l),
            t.arc(n + 2.6 * r, s - 2.8 * r, 0.8 * r, 0, l),
            t.fill(),
            (t.fillStyle = h),
            t.beginPath(),
            t.moveTo(n - 5 * r, s - 4.6 * r),
            t.quadraticCurveTo(n - 2 * r, s - 8.5 * r, n, s - 9 * r),
            t.quadraticCurveTo(n + 2 * r, s - 8.5 * r, n + 5 * r, s - 4.6 * r),
            t.quadraticCurveTo(n, s - 5.2 * r, n - 5 * r, s - 4.6 * r),
            t.fill(),
            (t.fillStyle = i("#ffffff", 0.25)),
            t.beginPath(),
            t.moveTo(n - 4 * r, s - 5 * r),
            t.quadraticCurveTo(n - 1.5 * r, s - 8 * r, n, s - 8.6 * r),
            t.quadraticCurveTo(n - 1.2 * r, s - 7 * r, n - 4 * r, s - 5 * r),
            t.fill(),
            (t.fillStyle = "#c9b8a6"),
            t.fillRect(n + 2.2 * r, s - 8 * r, 1.1 * r, 2 * r),
            (f.store.chimneys = f.store.chimneys || []).push({
              x: (n + 2.75 * r) / a,
              y: (s - 8.2 * r) / o,
            }));
        }
        const w = [];
        for (let e = 0; e < (f.portrait ? 8 : 14); e++)
          w.push([d() * a, m + h * (14 * d()) - 2 * h, h * (2 + 1.5 * d())]);
        w.sort((e, t) => e[1] - t[1]);
        for (const [e, a, o] of w) {
          ((t.fillStyle = "#8a5a3a"),
            t.fillRect(e - 0.25 * o, a - 2 * o, 0.5 * o, 2 * o));
          const n = ["#4fae5a", "#5cbf63", "#3f9c52", "#f2a3c0"][
            (d() * (d() < 0.15 ? 4 : 3)) | 0
          ];
          if (
            ((t.fillStyle = n),
            t.beginPath(),
            t.arc(e, a - 3.2 * o, 1.9 * o, 0, l),
            t.arc(e - 1.2 * o, a - 2.4 * o, 1.3 * o, 0, l),
            t.arc(e + 1.2 * o, a - 2.4 * o, 1.3 * o, 0, l),
            t.fill(),
            (t.fillStyle = i("#ffffff", 0.22)),
            t.beginPath(),
            t.arc(e - 0.6 * o, a - 3.9 * o, 0.8 * o, 0, l),
            t.fill(),
            d() < 0.4)
          ) {
            t.fillStyle = "#ff5a5a";
            for (let n = 0; n < 4; n++)
              (t.beginPath(),
                t.arc(
                  e + (d() - 0.5) * o * 2.6,
                  a - o * (2.4 + 1.6 * d()),
                  0.22 * o,
                  0,
                  l,
                ),
                t.fill());
          }
        }
        const k = 0.86 * o;
        t.fillStyle = "#f7f1e3";
        for (let l = -h; l < a + h; l += 4 * h)
          (t.beginPath(),
            e.roundRect(t, l, k - 3.6 * h, 1.1 * h, 3.8 * h, 0.5 * h),
            t.fill());
        (t.fillRect(-h, k - 2.8 * h, a + 2 * h, 0.6 * h),
          t.fillRect(-h, k - 1.5 * h, a + 2 * h, 0.6 * h));
        for (let e = 0; e < (160 * a) / (100 * h); e++) {
          const e = d() * a,
            n = m + 2 * h + d() * (o - m),
            i = ["#ffffff", "#ffd84a", "#ff8fb1", "#a98bff", "#ff6b6b"][
              (5 * d()) | 0
            ],
            s = h * (0.25 + ((n - m) / (o - m)) * 0.35);
          t.fillStyle = i;
          for (let a = 0; a < 5; a++) {
            const o = (a / 5) * l;
            (t.beginPath(),
              t.arc(e + Math.cos(o) * s, n + Math.sin(o) * s, 0.7 * s, 0, l),
              t.fill());
          }
          ((t.fillStyle = "#ffd84a"),
            t.beginPath(),
            t.arc(e, n, 0.55 * s, 0, l),
            t.fill());
        }
      }));
    const v = {};
    function w(e, t, a) {
      const l = e + t + "_" + a;
      if (v[l]) return v[l];
      const o = p(t, t),
        n = o.getContext("2d"),
        i = g(a),
        c = t / 8,
        f = {
          grass: "#5fa83d",
          dirt: "#86603c",
          stone: "#7b7b80",
          deep: "#4c4c55",
          coal: "#7b7b80",
          iron: "#7b7b80",
          gold: "#7b7b80",
          diamond: "#7b7b80",
          red: "#7b7b80",
          wood: "#6b4a2b",
          leaf: "#3f8a35",
          water: "#2f6fd6",
          lava: "#ff7a1a",
          sand: "#dccf98",
          moss: "#5f7a4a",
          bed: "#3a3a40",
        }[e];
      for (let t = 0; t < 8; t++)
        for (let a = 0; a < 8; a++) {
          let l = s(f, i() < 0.5 ? "#ffffff" : "#000000", 0.16 * i());
          ("grass" === e &&
            a > 2 + (i() < 0.4) &&
            (l = s("#86603c", i() < 0.5 ? "#ffffff" : "#000", 0.15 * i())),
            "wood" !== e || (2 !== t && 5 !== t) || (l = r(f, -0.25)),
            (n.fillStyle = l),
            n.fillRect(t * c, a * c, c + 0.5, c + 0.5));
        }
      const d = {
        coal: "#1f1f22",
        iron: "#d8a98a",
        gold: "#f5d042",
        diamond: "#5ff0e6",
        red: "#e0322a",
      }[e];
      if (d)
        for (let e = 0; e < 6; e++) {
          n.fillStyle = d;
          const e = 1 + ((6 * i()) | 0),
            t = 1 + ((6 * i()) | 0);
          n.fillRect(e * c, t * c, 1.4 * c, c);
        }
      return (
        (n.fillStyle = "rgba(255,255,255,0.10)"),
        n.fillRect(0, 0, t, 0.5 * c),
        (n.fillStyle = "rgba(0,0,0,0.18)"),
        n.fillRect(0, t - 0.5 * c, t, 0.5 * c),
        (v[l] = o)
      );
    }
    ((t.voxel = (e, t, a, l, o, n) => {
      const i = o.U,
        s = Math.round(i * (o.portrait ? 6.4 : 5)),
        r = Math.ceil((1.12 * t) / s) + 2,
        c = Math.ceil((1.1 * a) / s) + 1,
        f = 0.06 * -t,
        m = [],
        p = u(n, r, 3, 0);
      for (let e = 0; e < r; e++)
        m.push(Math.round(0.34 * c + p[e] * c * 0.14));
      const y = (e, t) => {
          const a =
            Math.sin(0.35 * e + 1.3) * Math.cos(0.45 * t) +
            0.8 * Math.sin(0.17 * e + 0.31 * t) +
            0.3 * Math.sin(0.9 * t - 0.2 * e);
          return t > m[e] + 3 && t < c - 1 && a > 0.62;
        },
        g = [],
        b = [];
      for (let l = 0; l < r; l++) {
        b[l] = [];
        for (let o = 0; o < c; o++) {
          const i = f + l * s,
            r = o * s;
          if (o < m[l]) {
            b[l][o] = 0;
            continue;
          }
          if (y(l, o)) {
            ((b[l][o] = 0),
              e.drawImage(w("deep", s, (31 * l + 17 * o) % 23), i, r, s, s),
              (e.fillStyle = "rgba(5,6,10,0.55)"),
              e.fillRect(i, r, s, s),
              !y(l, o + 1) &&
                o + 1 < c &&
                n() < 0.12 &&
                g.push({ x: (i + s / 2) / t, y: (r + 0.55 * s) / a }));
            continue;
          }
          b[l][o] = 1;
          const d = o - m[l],
            h = n();
          let u =
            0 === d
              ? "grass"
              : d < 3
                ? "dirt"
                : o > 0.82 * c
                  ? "deep"
                  : "stone";
          (("stone" !== u && "deep" !== u) ||
            (u =
              h < 0.04
                ? "coal"
                : h < 0.06
                  ? "iron"
                  : h < 0.07 && o > 0.6 * c
                    ? "diamond"
                    : h < 0.08 && o > 0.55 * c
                      ? "gold"
                      : h < 0.09 && o > 0.7 * c
                        ? "red"
                        : u),
            e.drawImage(w(u, s, (13 * l + 7 * o) % 19), i, r, s, s),
            d >= 0 &&
              o > 0 &&
              y(l, o - 1) &&
              ((e.fillStyle = "rgba(255,190,110,0.06)"),
              e.fillRect(i, r, s, 0.3 * s)));
        }
      }
      for (let t = 0; t < r; t++)
        for (let a = m[t] + 1; a < c; a++)
          1 === b[t][a] &&
            0 === b[t][a - 1] &&
            a - 1 > m[t] &&
            ((e.fillStyle = "rgba(0,0,0,0.35)"),
            e.fillRect(f + t * s, a * s, s, 0.25 * s));
      for (let t = 0; t < r; t++)
        for (let a = m[t] + 1; a < c; a++)
          0 === b[t][a] &&
            b[t - 1] &&
            1 === b[t - 1][a] &&
            ((e.fillStyle = "rgba(0,0,0,0.28)"),
            e.fillRect(f + t * s, a * s, 0.22 * s, s));
      const v = Math.max(4, Math.round(0.12 * r));
      for (let t = 0; t < 3; t++) {
        const t = 2 + ((n() * (r - 4)) | 0),
          a = m[t],
          l = 4 + ((2 * n()) | 0);
        for (let o = 1; o <= l; o++)
          e.drawImage(w("wood", s, 3), f + t * s, (a - o) * s, s, s);
        for (let o = -2; o <= 2; o++)
          for (let n = l - 1; n <= l + 2; n++)
            (2 === Math.abs(o) && n === l + 2) ||
              (0 === o && n < l) ||
              e.drawImage(
                w("leaf", s, 5 + ((o + n) & 3)),
                f + (t + o) * s,
                (a - n) * s,
                s,
                s,
              );
      }
      for (const l of g.slice(0, v)) {
        const o = l.x * t,
          n = l.y * a;
        ((e.fillStyle = "#6b4a2b"),
          e.fillRect(o - 0.07 * s, n - 0.1 * s, 0.14 * s, 0.45 * s),
          (e.fillStyle = "#ffcf4a"),
          e.fillRect(o - 0.09 * s, n - 0.22 * s, 0.18 * s, 0.16 * s));
      }
      ((o.store.torches = g.slice(0, v).map((e) => ({
        x: e.x,
        y: e.y - 0.012,
        col: "#ffb24a",
        r: 9,
        ru: !0,
        a: 0.5,
        f: 1,
      }))),
        e.save(),
        (e.globalCompositeOperation = "screen"));
      for (const l of g.slice(0, v))
        h(e, d("#ff9a3c"), l.x * t, l.y * a, 4 * s, 0.35);
      e.restore();
    }),
      (a.blockClouds = {
        init(e, t, a) {
          const l = [],
            o = Math.round(t.U * (t.portrait ? 6.4 : 5));
          for (let e = 0; e < 5; e++) {
            const e = [],
              o = 3 + ((5 * a()) | 0);
            for (let t = 0; t < o; t++)
              for (let l = 0; l < 2; l++) a() < 0.85 && e.push([t, l]);
            l.push({ x: a() * t.W, y: (0.05 + 0.15 * a()) * t.H, cells: e });
          }
          return { a: l, s: o };
        },
        draw(e, t, a, l, o, n, s) {
          e.fillStyle = i(l.col || "#e9eef7", l.a || 0.85);
          for (const a of o.a) {
            ((a.x += 0.006 * t * s), a.x > t + 10 * o.s && (a.x = 10 * -o.s));
            for (const [t, l] of a.cells)
              e.fillRect(
                Math.round(a.x / o.s) * o.s + t * o.s * 1.5,
                Math.round(a.y / o.s) * o.s + l * o.s * 0.8,
                1.5 * o.s,
                0.8 * o.s,
              );
          }
        },
      }),
      (t.synthsun = (e, t, a, o, n) => {
        n.U;
        const i = t / 2,
          s = 0.56 * a,
          r = 0.22 * Math.min(t, a);
        ((e.globalCompositeOperation = "screen"),
          h(e, d("#ff4fa3"), i, s - 0.4 * r, 3.4 * r, 0.4),
          (e.globalCompositeOperation = "source-over"),
          e.save(),
          e.beginPath(),
          e.arc(i, s - 0.4 * r, r, 0, l),
          e.clip(),
          (e.fillStyle = c(e, 0, s - 1.4 * r, 0, s + 0.6 * r, [
            [0, "#ffe76a"],
            [0.5, "#ff9a4a"],
            [1, "#ff3d8a"],
          ])),
          e.fillRect(i - r, s - 1.4 * r, 2 * r, 2 * r),
          (e.globalCompositeOperation = "destination-out"));
        for (let t = 0; t < 7; t++) {
          const a = s - 0.6 * r + t * r * 0.16;
          e.fillRect(i - r, a, 2 * r, 0.02 * r + t * r * 0.012);
        }
        e.restore();
      }),
      (a.grid = {
        init: () => ({}),
        draw(e, t, a, l, o, n, s, r) {
          const f = 0.56 * a,
            d = r.U;
          ((e.fillStyle = c(e, 0, f, 0, a, [
            [0, "#1a0b2e"],
            [1, "#07040f"],
          ])),
            e.fillRect(0.05 * -t, f, 1.1 * t, a - f),
            (e.strokeStyle = i("#ff4fd8", 0.55)),
            (e.lineWidth = 0.18 * d),
            e.beginPath());
          for (let l = -24; l <= 24; l++)
            (e.moveTo(t / 2 + l * t * 0.012, f),
              e.lineTo(t / 2 + l * t * 0.16, a));
          const h = (0.35 * n) % 1;
          for (let l = 0; l < 18; l++) {
            const o = f + (1 / (l + 1 - h)) * (a - f) * 0.9;
            o > f && o < a && (e.moveTo(0, o), e.lineTo(t, o));
          }
          (e.stroke(),
            (e.fillStyle = c(e, 0, f, 0, f + 0.08 * a, [
              [0, "#ff4fd8", 0.35],
              [1, "#ff4fd8", 0],
            ])),
            e.fillRect(0, f, t, 0.08 * a));
        },
      }),
      (t.islands = (e, t, a, o, s, r) => {
        const f = s.U,
          d = s.portrait
            ? [
                [0.3, 0.42, 13],
                [0.72, 0.62, 9],
                [0.42, 0.8, 6],
                [0.8, 0.3, 6],
              ]
            : [
                [0.32, 0.5, 15],
                [0.7, 0.36, 10],
                [0.86, 0.66, 7],
                [0.12, 0.3, 6],
                [0.55, 0.74, 5],
              ],
          h = [];
        for (const [o, s, u] of d) {
          const d = o * t,
            p = s * a,
            y = u * f * 1.6,
            g = u * f * 1.3;
          ((e.fillStyle = c(e, 0, p, 0, p + 1.6 * g, [
            [0, "#8b6a4f"],
            [0.5, "#5d4535"],
            [1, "#2f2520"],
          ])),
            e.beginPath(),
            e.moveTo(d - y, p));
          for (let t = 0; t <= 10; t++) {
            const a = t / 10;
            e.lineTo(
              n(d - y, d + y, a),
              p +
                Math.sin(a * Math.PI) * g * (1.1 + 0.5 * r()) +
                (r() - 0.5) * g * 0.25,
            );
          }
          (e.closePath(),
            e.fill(),
            e.save(),
            e.clip(),
            m(e, 0.35, f / 6),
            (e.strokeStyle = i("#000", 0.18)),
            (e.lineWidth = 0.3 * f));
          for (let t = 1; t < 5; t++)
            (e.beginPath(),
              e.moveTo(d - y, p + g * t * 0.22),
              e.quadraticCurveTo(
                d,
                p + g * t * 0.22 + f,
                d + y,
                p + g * t * 0.22,
              ),
              e.stroke());
          (e.restore(),
            (e.fillStyle = c(e, 0, p - 1.5 * f, 0, p + f, [
              [0, "#8fdc6a"],
              [1, "#4f9c3c"],
            ])),
            e.beginPath(),
            e.ellipse(d, p, 1.02 * y, 1.6 * f, 0, 0, l),
            e.fill());
          for (let t = 0; t < Math.max(1, u / 4); t++) {
            const t = d + (r() - 0.5) * y * 1.4,
              a = f * (2 + r() * u * 0.4);
            ((e.fillStyle = "#6b4a33"),
              e.fillRect(t - 0.3 * f, p - a, 0.6 * f, a),
              (e.fillStyle = r() < 0.3 ? "#f4a8c4" : "#5cb85a"),
              e.beginPath(),
              e.arc(t, p - a, 0.45 * a, 0, l),
              e.arc(t - 0.3 * a, p - 0.75 * a, 0.3 * a, 0, l),
              e.arc(t + 0.3 * a, p - 0.75 * a, 0.3 * a, 0, l),
              e.fill());
          }
          if (u > 8) {
            const l = d + 0.2 * y;
            ((e.fillStyle = "#fff4e2"),
              e.fillRect(l - 1.6 * f, p - 3 * f, 3.2 * f, 3 * f),
              (e.fillStyle = "#e06b5b"),
              e.beginPath(),
              e.moveTo(l - 2.2 * f, p - 2.8 * f),
              e.lineTo(l, p - 5 * f),
              e.lineTo(l + 2.2 * f, p - 2.8 * f),
              e.fill(),
              (e.fillStyle = "#ffcf7a"),
              e.fillRect(l - 0.5 * f, p - 2 * f, 1 * f, 1 * f),
              h.push({
                x: (d - 0.6 * y) / t,
                y: (p + 0.6 * f) / a,
                w: (1.6 * f) / t,
                h: (a - p) / a,
              }));
          }
        }
        s.store.falls = h;
      }),
      (a.falls = {
        init(e, t, a) {
          const l = p(64, 256),
            o = l.getContext("2d");
          for (let e = 0; e < 70; e++)
            ((o.fillStyle = i("#ffffff", 0.15 + 0.55 * a())),
              o.fillRect(64 * a(), 256 * a(), 1 + 3 * a(), 20 + 80 * a()),
              o.fillRect(
                64 * a(),
                256 * a() - 256,
                1 + 3 * a(),
                20 + 80 * a(),
              ));
          return { tex: y(l, 1), off: 0 };
        },
        draw(e, t, a, l, o, n, i, s) {
          const r = l.list || s.store.falls || [];
          o.off = (o.off + i * (l.speed || 1) * 420) % 256;
          for (const i of r) {
            const s = i.x * t,
              r = i.y * a,
              f = i.w * t,
              u = i.h * a;
            (e.save(),
              e.beginPath(),
              e.moveTo(s, r),
              e.lineTo(s + f, r),
              e.lineTo(s + f * (1 + (l.spread || 0.25)), r + u),
              e.lineTo(s - f * (l.spread || 0.25), r + u),
              e.clip(),
              (e.fillStyle = c(e, 0, r, 0, r + u, [
                [0, l.col || "#cfe9ff", 0.8],
                [1, l.col || "#cfe9ff", null == l.fade ? 0.05 : l.fade],
              ])),
              e.fillRect(s - f, r, 3 * f, u));
            const m = (f * (1 + 2 * l.spread || 1.5)) / 64;
            e.globalAlpha = l.a || 0.8;
            for (let t = -256 * m + o.off * m; t < u; t += 256 * m)
              e.drawImage(o.tex, s - 0.3 * f, r + t, 1.6 * f, 256 * m);
            (e.restore(),
              l.mist &&
                ((e.globalCompositeOperation = "screen"),
                h(
                  e,
                  d("#ffffff"),
                  s + f / 2,
                  r + u,
                  3 * f * (1 + 0.05 * Math.sin(2 * n)),
                  l.mist,
                ),
                (e.globalCompositeOperation = "source-over")));
          }
          e.globalAlpha = 1;
        },
      }),
      (t.cliffs = (e, t, a, o, s, r) => {
        const f = s.U,
          d = 0.5 * t,
          h = Math.max(0.14 * t, 18 * f),
          u = 0.16 * a,
          p = 0.74 * a;
        for (const o of [-1, 1]) {
          const s = d + o * h * 0.55;
          ((e.fillStyle = c(e, s, 0, s + o * t * 0.4, 0, [
            [0, "#2a2f2b"],
            [0.4, "#3d443c"],
            [1, "#232722"],
          ])),
            e.beginPath(),
            e.moveTo(s, u - 2 * f));
          for (let t = 0; t <= 20; t++) {
            const a = t / 20;
            e.lineTo(
              s + o * (Math.sin(7 * a) * f * 1.6 + r() * f * 1.4 + a * f * 4),
              n(u, p + 3 * f, a),
            );
          }
          (e.lineTo(s + o * t, p + 3 * f),
            e.lineTo(s + o * t, u - 0.4 * a),
            e.lineTo(s, u - 0.4 * a),
            e.closePath(),
            e.fill(),
            e.save(),
            e.clip(),
            m(e, 0.35, f / 4),
            (e.strokeStyle = i("#000", 0.25)),
            (e.lineWidth = 0.4 * f));
          for (let a = 0; a < 14; a++) {
            const a = u + r() * (p - u),
              l = s + o * r() * t * 0.35;
            (e.beginPath(),
              e.moveTo(l, a),
              e.lineTo(l + o * f * (4 + 8 * r()), a + f * (r() - 0.5) * 3),
              e.stroke());
          }
          e.fillStyle = i("#4f7a3c", 0.65);
          for (let a = 0; a < 40; a++) {
            const a = u + Math.pow(r(), 2) * (p - u),
              n = s + o * r() * t * 0.4;
            (e.beginPath(),
              e.ellipse(n, a, f * (1 + 2.5 * r()), f * (0.6 + r()), 0, 0, l),
              e.fill());
          }
          e.restore();
        }
        ((e.fillStyle = c(e, 0, p, 0, a, [
          [0, "#2f6f73"],
          [1, "#14363b"],
        ])),
          e.fillRect(0.1 * -t, p, 1.2 * t, a),
          (s.store.falls = [
            {
              x: (d - h / 2) / t,
              y: (u - 2 * f) / a,
              w: h / t,
              h: (p - u + 2 * f) / a,
            },
          ]),
          (s.store.pool = p / a));
      }),
      (t.campfire = (t, a, o, n, i, s) => {
        const r = i.U,
          u = n.x * a,
          m = n.y * o,
          p = r * (n.s || 1);
        ((t.globalCompositeOperation = "screen"),
          t.save(),
          t.translate(u, m),
          t.scale(1, 0.35),
          h(t, d("#ff8a3c"), 0, 0, 30 * p, 0.45),
          t.restore(),
          (t.globalCompositeOperation = "source-over"));
        for (const [a, l] of [
          [-2.5, -0.5],
          [2.5, 0.5],
          [0, 0.05],
        ])
          (t.save(),
            t.translate(u + a * p, m - 0.8 * p),
            t.rotate(l),
            (t.fillStyle = c(t, 0, -p, 0, p, [
              [0, "#7a5236"],
              [1, "#2e1b10"],
            ])),
            t.beginPath(),
            e.roundRect(t, 4 * -p, 0.8 * -p, 8 * p, 1.6 * p, 0.8 * p),
            t.fill(),
            t.restore());
        for (let e = 0; e < 11; e++) {
          const a = (e / 11) * l,
            o = u + Math.cos(a) * p * 6.5,
            n = m + Math.sin(a) * p * 2;
          ((t.fillStyle = f(t, o - 0.4 * p, n - 0.6 * p, 0, 1.8 * p, [
            [0, "#9a8a7c"],
            [1, "#3a332e"],
          ])),
            t.beginPath(),
            t.ellipse(o, n, 1.5 * p, 1 * p, 0, 0, l),
            t.fill());
        }
        for (const a of [-1, 1]) {
          const o = u + a * p * 18,
            n = m + 4 * p;
          ((t.fillStyle = c(t, 0, n - 2 * p, 0, n + 2 * p, [
            [0, "#5a3a24"],
            [1, "#22140b"],
          ])),
            t.beginPath(),
            e.roundRect(t, o - 7 * p, n - 2 * p, 14 * p, 3.6 * p, 1.8 * p),
            t.fill(),
            (t.fillStyle = "#b9895a"),
            t.beginPath(),
            t.ellipse(o + a * p * 7, n - 0.2 * p, 1 * p, 1.8 * p, 0, 0, l),
            t.fill());
        }
      }));
  })(),
  // == Train station layers: a glass waiting room at late dusk, looking out over the tracks.
  // One light story: a deep blue sky outside, warm lamps under the platform canopy, a lit shelter and
  // lit windows across the tracks, and the waiting room's own warm ceiling lights, which fall on the
  // floor and benches and come back as reflections in the glass.
  // The view is laid out on a virtual landscape frame (at least 1.5 x the height wide), so phones
  // show the middle of it (shelter, bin, benches) instead of a squeezed station.
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      LIVE = QH.LIVE,
      { lin, rad, rgba, texture, glow, dot } = QH,
      TAU = QH.TAU,
      // roundRect only adds to the current path; rr starts a fresh one.
      rr = (ctx, ...a) => {
        ctx.beginPath();
        QH.roundRect(ctx, ...a);
      };
    // Virtual frame: width w, height h, unit u, and the x offset that keeps the middle in view.
    function frame(W, H) {
      const w = Math.max(W, 1.5 * H);
      return { w, h: H, u: H / 100, ox: (W - w) * 0.42 };
    }
    function enter(ctx, W, H) {
      const f = frame(W, H);
      ctx.translate(f.ox, 0);
      return f;
    }
    // Blue dusk air between the planes.
    const AIR = "#3b4877";
    const WARM = "#ffcf8a";
    // Geometry shared by the layers (fractions of the virtual frame).
    const G = {
      canopyY: 0.262,
      fasciaY: 0.302,
      platY: 0.505,
      edgeY: 0.548,
      farTrackY: 0.47,
      baseY: 0.69,
      floorY: 0.918,
      mullions: [0.022, 0.342, 0.664, 0.786],
      // Strip lights under the canopy (left edge of each, as a fraction of the frame width).
      lamps: [0.07, 0.24, 0.41, 0.565, 0.68],
    };
    function haze(ctx, w, y0, y1, a) {
      ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [
        [0, AIR, 0],
        [0.5, AIR, a],
        [1, AIR, a * 0.6],
      ]);
      ctx.fillRect(-0.1 * w, y0, 1.2 * w, y1 - y0);
    }
    // QH.dot leaves globalAlpha changed, so it is wrapped in save/restore.
    function screenDot(ctx, col, x, y, r, a) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      dot(ctx, glow(col), x, y, r, a);
      ctx.restore();
    }
    // A flattened warm pool of light on a floor or platform.
    function pool(ctx, x, y, r, sy, col, a) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(x, y);
      ctx.scale(1, sy);
      ctx.fillStyle = rad(ctx, 0, 0, 0, r, [
        [0, col, a],
        [0.5, col, a * 0.45],
        [1, col, 0],
      ]);
      ctx.fillRect(-r, -r, 2 * r, 2 * r);
      ctx.restore();
    }
    // A train carriage side at dusk: blue-grey body lit from above, warm lit windows with seat backs
    // and the odd passenger, door panels. opt.dim fades the interior light (far train).
    function carriage(ctx, x, top, len, height, u, opt) {
      const bot = top + height,
        dim = opt.dim == null ? 1 : opt.dim;
      ctx.fillStyle = lin(ctx, 0, top, 0, bot, [
        [0, "#a3a8b3"],
        [0.5, "#838894"],
        [1, "#4f535e"],
      ]);
      ctx.fillRect(x, top, len, height);
      const winH = 0.3 * height,
        winY = top + 0.18 * height,
        winW = 0.32 * height * 1.6;
      let i = 0;
      for (
        let wx = x + 0.06 * height;
        wx < x + len - winW;
        wx += winW + 0.12 * height, i++
      ) {
        if (opt.door && ((wx - x) / len) % 0.5 > 0.4) continue;
        rr(ctx, wx, winY, winW, winH, 0.22 * winH);
        ctx.fillStyle = lin(ctx, 0, winY, 0, winY + winH, [
          [0, "#fff1cf"],
          [0.6, "#f6c983"],
          [1, "#d99a56"],
        ]);
        ctx.globalAlpha = 0.35 + 0.65 * dim;
        ctx.fill();
        ctx.globalAlpha = 1;
        // Seat backs, and a head in every few windows.
        ctx.fillStyle = rgba("#6b4a33", 0.55);
        ctx.fillRect(wx, winY + 0.64 * winH, winW, 0.36 * winH);
        if (i % 3 === 1) {
          // A passenger: head and shoulders above the seat backs.
          const px = wx + (0.25 + 0.5 * (((i * 7) % 5) / 4)) * winW;
          ctx.fillStyle = rgba("#4a3428", 0.42);
          ctx.beginPath();
          ctx.ellipse(px, winY + 0.5 * winH, 0.1 * winH, 0.13 * winH, 0, 0, TAU);
          ctx.fill();
          rr(ctx, px - 0.24 * winH, winY + 0.62 * winH, 0.48 * winH, 0.3 * winH, 0.12 * winH);
          ctx.fill();
        }
        ctx.fillStyle = rgba("#ffffff", 0.18);
        ctx.fillRect(
          wx + 0.12 * winW,
          winY + 0.12 * winH,
          0.45 * winW,
          0.08 * winH,
        );
      }
      // Window light washing the body just below the windows.
      ctx.fillStyle = lin(ctx, 0, winY + winH, 0, winY + winH + 0.18 * height, [
        [0, WARM, 0.22 * dim],
        [1, WARM, 0],
      ]);
      ctx.fillRect(x, winY + winH, len, 0.18 * height);
      ctx.fillStyle = rgba("#1a1d24", 0.6);
      ctx.fillRect(x, top + 0.58 * height, len, 0.035 * height);
      ctx.fillStyle = rgba("#000", 0.25);
      ctx.fillRect(x, bot - 0.14 * height, len, 0.14 * height);
      ctx.fillStyle = rgba("#ffe7c0", 0.4);
      ctx.fillRect(x, top, len, 0.025 * height);
    }
    // Soft warm glow over a carriage's windows (screen), kept separate so a clipped train can use it.
    function carriageGlow(ctx, x, top, len, height, a) {
      const winY = top + 0.18 * height,
        winH = 0.3 * height;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, 0, winY - 0.3 * height, 0, winY + winH + 0.3 * height, [
        [0, WARM, 0],
        [0.5, WARM, a],
        [1, WARM, 0],
      ]);
      ctx.fillRect(x, winY - 0.3 * height, len, winH + 0.6 * height);
      ctx.restore();
    }

    BAKE.stWires = (ctx, W, H) => {
      const { w, h, u } = enter(ctx, W, H);
      ctx.strokeStyle = rgba("#0c1124", 0.6);
      ctx.lineWidth = 0.12 * u;
      for (const [y, sag] of [
        [0.026, 0.5],
        [0.11, 0.7],
      ]) {
        ctx.beginPath();
        ctx.moveTo(-0.1 * w, y * h);
        ctx.quadraticCurveTo(
          0.5 * w,
          y * h + sag * u,
          1.1 * w,
          y * h - 0.3 * u,
        );
        ctx.stroke();
      }
      ctx.lineWidth = 0.08 * u;
      for (const x of [0.255, 0.69]) {
        ctx.beginPath();
        ctx.moveTo(x * w, 0.028 * h);
        ctx.lineTo(x * w, 0.113 * h);
        ctx.stroke();
      }
      // Masts and catenary on the right, dark against the sky.
      for (const [x, top, wd] of [
        [0.955, 0.155, 0.6],
        [0.988, 0.205, 0.75],
        [0.737, 0.33, 0.4],
        [0.83, 0.34, 0.35],
      ]) {
        ctx.fillStyle = lin(ctx, x * w, 0, x * w + wd * u, 0, [
          [0, "#4c556c"],
          [1, "#262c3c"],
        ]);
        ctx.fillRect(x * w, top * h, wd * u, (G.platY - top + 0.02) * h);
      }
      ctx.strokeStyle = rgba("#0e1326", 0.5);
      ctx.lineWidth = 0.1 * u;
      ctx.beginPath();
      ctx.moveTo(0.955 * w, 0.17 * h);
      ctx.lineTo(1.1 * w, 0.24 * h);
      ctx.moveTo(0.988 * w, 0.225 * h);
      ctx.lineTo(0.86 * w, 0.3 * h);
      ctx.moveTo(0.62 * w, 0.372 * h);
      ctx.quadraticCurveTo(0.85 * w, 0.378 * h, 1.1 * w, 0.37 * h);
      ctx.moveTo(0.62 * w, 0.39 * h);
      ctx.quadraticCurveTo(0.85 * w, 0.395 * h, 1.1 * w, 0.388 * h);
      ctx.stroke();
      // A tall platform lamp on the right: a warm head, a halo and a faint cone of light.
      const lx = 0.962 * w + 0.8 * u,
        ly = 0.222 * h;
      ctx.fillStyle = "#2a303e";
      ctx.fillRect(0.972 * w, 0.215 * h, 0.45 * u, 0.3 * h);
      ctx.fillRect(0.962 * w, 0.215 * h, 3 * u, 0.45 * u);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, 0, ly, 0, G.platY * h, [
        [0, "#ffd9a0", 0.16],
        [1, "#ffd9a0", 0],
      ]);
      ctx.beginPath();
      ctx.moveTo(lx - 0.6 * u, ly);
      ctx.lineTo(lx + 0.6 * u, ly);
      ctx.lineTo(lx + 7 * u, G.platY * h);
      ctx.lineTo(lx - 7 * u, G.platY * h);
      ctx.fill();
      ctx.restore();
      screenDot(ctx, "#ffd9a0", lx, ly + 0.3 * u, 7 * u, 0.55);
      screenDot(ctx, "#fff4dc", lx, ly + 0.3 * u, 1.6 * u, 1);
      pool(ctx, lx, G.platY * h + 0.4 * u, 7 * u, 0.2, "#ffd59a", 0.35);
    };

    BAKE.stBuilding = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H);
      const x0 = 0.598 * w,
        y0 = 0.248 * h,
        x1 = 1.1 * w,
        y1 = 0.495 * h;
      ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [
        [0, "#463f55"],
        [1, "#332e40"],
      ]);
      ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      ctx.beginPath();
      ctx.rect(x0, y0, x1 - x0, y1 - y0);
      texture(ctx, 0.14, u / 7);
      // Last of the sky on the roof edge.
      ctx.fillStyle = rgba("#8d8fb8", 0.35);
      ctx.fillRect(x0, y0, x1 - x0, 0.3 * u);
      // Window grid: about a third lit in different warm tints, a few with a curtain half drawn.
      const cw = 1.1 * u,
        ch = 1.9 * u,
        tints = ["#ffd690", "#ffc677", "#f9e2b4", "#ffb868", "#ffd690"];
      for (let y = y0 + 1.4 * u; y < y1 - 6.5 * u; y += 2.9 * u)
        for (let x = x0 + 1 * u; x < x1 - cw; x += 2.15 * u) {
          const r = rnd();
          if (r < 0.34) {
            const c = r < 0.02 ? "#bcd2ff" : tints[(rnd() * tints.length) | 0];
            ctx.fillStyle = c;
            ctx.fillRect(x, y, cw, ch);
            if (rnd() < 0.3) {
              ctx.fillStyle = rgba("#5a3b2c", 0.55);
              ctx.fillRect(x, y, cw * (0.3 + 0.4 * rnd()), ch);
            }
            if (rnd() < 0.45) screenDot(ctx, c, x + cw / 2, y + ch / 2, 2.4 * u, 0.3);
          } else {
            ctx.fillStyle = rgba("#1e1b29", 0.55 + 0.25 * rnd());
            ctx.fillRect(x, y, cw, ch);
            if (r < 0.42) {
              ctx.fillStyle = rgba("#b8643a", 0.55);
              ctx.fillRect(x - 0.2 * u, y, 0.25 * u, ch);
            }
          }
        }
      // Ground floor: a lit glass front that spills light onto the pavement.
      ctx.fillStyle = "#2c2b38";
      ctx.fillRect(x0, y1 - 5.6 * u, x1 - x0, 5.6 * u);
      for (let x = x0 + 3 * u; x < x1; x += 7.5 * u) {
        const lit = rnd() < 0.65;
        ctx.fillStyle = lin(ctx, 0, y1 - 4.3 * u, 0, y1 - 1.4 * u, lit
          ? [
              [0, "#ffe2a6"],
              [1, "#f0b56c"],
            ]
          : [
              [0, "#2a2a36"],
              [1, "#22222c"],
            ]);
        ctx.fillRect(x, y1 - 4.3 * u, 4 * u, 2.9 * u);
        if (lit) {
          screenDot(ctx, "#ffcf8a", x + 2 * u, y1 - 2.9 * u, 5 * u, 0.4);
          pool(ctx, x + 2 * u, y1 + 0.2 * u, 4 * u, 0.25, "#ffcf8a", 0.3);
        }
      }
      haze(ctx, w, y0 - 2 * u, y1, 0.28);
    };

    // Far track with a train standing at the far platform, its windows lit.
    BAKE.stFarTrain = (ctx, W, H) => {
      const { w, h, u } = enter(ctx, W, H);
      const top = 0.392 * h,
        bot = G.farTrackY * h,
        end = 0.605 * w;
      ctx.fillStyle = "#26262f";
      ctx.fillRect(-0.1 * w, bot - 0.3 * u, 1.2 * w, 1.4 * u);
      ctx.save();
      rr(ctx, -0.1 * w, top, end + 0.1 * w, bot - top, 1.4 * u);
      ctx.clip();
      carriage(ctx, -0.1 * w, top, end + 0.1 * w, bot - top, u, { dim: 0.7 });
      ctx.fillStyle = rgba("#22262e", 0.7);
      for (let x = 0.15 * w; x < end; x += 0.22 * w)
        ctx.fillRect(x, top, 0.25 * u, bot - top);
      ctx.restore();
      carriageGlow(ctx, -0.1 * w, top, end + 0.1 * w, bot - top, 0.12);
      // Rounded cab at its right end, with a headlight.
      ctx.fillStyle = lin(ctx, end - 4 * u, 0, end + 2.5 * u, 0, [
        [0, "#a7acb5"],
        [1, "#757a84"],
      ]);
      ctx.beginPath();
      ctx.moveTo(end - 4 * u, top);
      ctx.bezierCurveTo(
        end + 1 * u,
        top,
        end + 2.4 * u,
        top + 2 * u,
        end + 2.6 * u,
        bot,
      );
      ctx.lineTo(end - 4 * u, bot);
      ctx.fill();
      rr(ctx, end - 2.6 * u, top + 1.3 * u, 3 * u, 2.2 * u, 0.6 * u);
      ctx.fillStyle = "#1d2229";
      ctx.fill();
      screenDot(ctx, "#fff1d0", end + 1.6 * u, bot - 1.6 * u, 2.4 * u, 0.7);
      haze(ctx, w, top - 2 * u, bot + 1 * u, 0.16);
    };

    // A seated figure, front-on: head, neck, coat with shoulders, knees and shoes on the floor.
    function sitter(ctx, bx, by, u, s, c, lean, extra) {
      const k = u * s;
      ctx.fillStyle = c;
      // Legs and shoes below the seat.
      ctx.fillRect(bx - 1.05 * k, by - 0.2 * k, 0.8 * k, 2.1 * k);
      ctx.fillRect(bx + 0.25 * k, by - 0.2 * k, 0.8 * k, 2.1 * k);
      ctx.beginPath();
      ctx.ellipse(bx - 0.7 * k, by + 1.9 * k, 0.6 * k, 0.28 * k, 0, 0, TAU);
      ctx.ellipse(bx + 0.7 * k, by + 1.9 * k, 0.6 * k, 0.28 * k, 0, 0, TAU);
      ctx.fill();
      // Coat: rounded shoulders, narrowing a little to the lap.
      ctx.beginPath();
      ctx.moveTo(bx - 1.35 * k, by + 0.2 * k);
      ctx.lineTo(bx - 1.45 * k, by - 2.6 * k);
      ctx.quadraticCurveTo(
        bx - 1.45 * k + lean * 0.3 * k,
        by - 3.7 * k,
        bx + lean * 0.5 * k,
        by - 3.75 * k,
      );
      ctx.quadraticCurveTo(
        bx + 1.45 * k + lean * 0.3 * k,
        by - 3.7 * k,
        bx + 1.45 * k,
        by - 2.6 * k,
      );
      ctx.lineTo(bx + 1.35 * k, by + 0.2 * k);
      ctx.closePath();
      ctx.fill();
      // Neck and head, tipped forward by lean.
      const hx = bx + lean * 0.7 * k,
        hy = by - 4.5 * k + Math.abs(lean) * 0.25 * k;
      ctx.fillRect(hx - 0.3 * k, hy + 0.4 * k, 0.6 * k, 0.6 * k);
      ctx.beginPath();
      ctx.ellipse(hx, hy, 0.78 * k, 0.92 * k, lean * 0.15, 0, TAU);
      ctx.fill();
      if (extra === "phone") {
        // Looking down at a phone: a small cool glow at the hands, lighting the face from below.
        ctx.fillStyle = rgba("#cfe4ff", 0.7);
        ctx.fillRect(hx - 0.25 * k, by - 2.15 * k, 0.5 * k, 0.3 * k);
        screenDot(ctx, "#bcd8ff", hx, by - 2.3 * k, 2 * k, 0.35);
      } else if (extra === "bag") {
        ctx.fillStyle = rgba("#000", 0.15);
        rr(ctx, bx + 1.4 * k, by - 1.4 * k, 1.8 * k, 1.6 * k, 0.4 * k);
        ctx.fill();
        ctx.fillStyle = c;
        rr(ctx, bx + 1.3 * k, by - 1.5 * k, 1.8 * k, 1.6 * k, 0.4 * k);
        ctx.fill();
      }
      // The shelter light from above catches the top of the head and the shoulders.
      ctx.fillStyle = rgba("#ffe1a8", 0.28);
      ctx.beginPath();
      ctx.ellipse(hx, hy - 0.62 * k, 0.5 * k, 0.18 * k, 0, 0, TAU);
      ctx.fill();
      ctx.fillRect(bx - 1.2 * k, by - 3.55 * k, 2.4 * k, 0.16 * k);
    }
    // A standing figure in a long coat with a backpack, seen from behind.
    function stander(ctx, bx, by, u, s, c) {
      const k = u * s;
      ctx.fillStyle = c;
      ctx.fillRect(bx - 0.95 * k, by - 3.2 * k, 0.8 * k, 3.2 * k);
      ctx.fillRect(bx + 0.15 * k, by - 3.2 * k, 0.8 * k, 3.2 * k);
      ctx.beginPath();
      ctx.moveTo(bx - 1.35 * k, by - 2.6 * k);
      ctx.lineTo(bx - 1.5 * k, by - 7.6 * k);
      ctx.quadraticCurveTo(bx - 1.55 * k, by - 9.3 * k, bx, by - 9.45 * k);
      ctx.quadraticCurveTo(bx + 1.55 * k, by - 9.3 * k, bx + 1.5 * k, by - 7.6 * k);
      ctx.lineTo(bx + 1.35 * k, by - 2.6 * k);
      ctx.closePath();
      ctx.fill();
      rr(ctx, bx - 1.1 * k, by - 8.9 * k, 2.2 * k, 3 * k, 0.6 * k);
      ctx.fillStyle = rgba("#000", 0.25);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.fillRect(bx - 0.32 * k, by - 10.1 * k, 0.64 * k, 0.8 * k);
      ctx.beginPath();
      ctx.ellipse(bx, by - 10.55 * k, 0.8 * k, 0.95 * k, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba("#ffe1a8", 0.3);
      ctx.beginPath();
      ctx.ellipse(bx, by - 11.15 * k, 0.52 * k, 0.18 * k, 0, 0, TAU);
      ctx.fill();
      ctx.fillRect(bx - 1.3 * k, by - 9.35 * k, 2.6 * k, 0.16 * k);
    }

    // Canopy, pillars, far platform, the lit teal shelter with its people, and the yellow bin.
    BAKE.stCanopy = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H);
      const left = -0.1 * w,
        right = 0.762 * w,
        cy = G.canopyY * h,
        fy = G.fasciaY * h;
      // Platform slab: dusk-blue paving with fine joints, then its front edge wall in shade.
      ctx.fillStyle = lin(ctx, 0, G.platY * h, 0, G.edgeY * h, [
        [0, "#434257"],
        [1, "#38374a"],
      ]);
      ctx.fillRect(-0.1 * w, G.platY * h, 1.2 * w, (G.edgeY - G.platY) * h);
      ctx.strokeStyle = rgba("#22212c", 0.3);
      ctx.lineWidth = 0.08 * u;
      for (let x = -0.1 * w; x < 1.1 * w; x += 2.6 * u) {
        ctx.beginPath();
        ctx.moveTo(x, G.platY * h);
        ctx.lineTo(x - 1.6 * u, G.edgeY * h);
        ctx.stroke();
      }
      for (const y of [0.52, 0.535]) {
        ctx.beginPath();
        ctx.moveTo(-0.1 * w, y * h);
        ctx.lineTo(1.1 * w, y * h);
        ctx.stroke();
      }
      // Lamp light lying on the paving, under each strip light.
      for (const x of G.lamps)
        pool(ctx, (x + 0.03) * w, G.platY * h + 2.4 * u, 0.11 * w, 0.24, "#ffcf8a", 0.65);
      ctx.fillStyle = "#c9b28a";
      ctx.fillRect(-0.1 * w, G.edgeY * h - 0.45 * u, 1.2 * w, 0.45 * u);
      ctx.fillStyle = lin(ctx, 0, G.edgeY * h, 0, 0.6 * h, [
        [0, "#3b3a49"],
        [1, "#2b2a37"],
      ]);
      ctx.fillRect(-0.1 * w, G.edgeY * h, 1.2 * w, 0.6 * h - G.edgeY * h);
      ctx.beginPath();
      ctx.rect(-0.1 * w, G.edgeY * h, 1.2 * w, 0.6 * h - G.edgeY * h);
      texture(ctx, 0.2, u / 7);
      ctx.strokeStyle = rgba("#16151d", 0.4);
      ctx.lineWidth = 0.1 * u;
      for (let x = -0.08 * w; x < 1.1 * w; x += 7.5 * u) {
        ctx.beginPath();
        ctx.moveTo(x, G.edgeY * h);
        ctx.lineTo(x, 0.6 * h);
        ctx.stroke();
      }
      // A small warning plate on the edge wall: a red mark and blank lines, nothing readable.
      const px = 0.592 * w,
        py = 0.557 * h;
      ctx.fillStyle = "#a9a8a6";
      ctx.fillRect(px, py, 4.8 * u, 2.2 * u);
      ctx.fillStyle = rgba("#8d3129", 0.85);
      ctx.beginPath();
      ctx.arc(px + 1 * u, py + 1.1 * u, 0.6 * u, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba("#30343b", 0.35);
      for (let i = 0; i < 4; i++)
        ctx.fillRect(px + 2 * u, py + (0.4 + 0.42 * i) * u, 2.4 * u, 0.14 * u);

      // Pillars: shaded concrete, lit warm near the top by the strip lights.
      for (const x of [0.089, 0.611]) {
        ctx.fillStyle = lin(ctx, x * w, 0, x * w + 2.2 * u, 0, [
          [0, "#4c4b5a"],
          [0.45, "#615f6e"],
          [1, "#36353f"],
        ]);
        ctx.fillRect(x * w, fy, 2.2 * u, G.platY * h - fy + 0.5 * u);
        ctx.fillStyle = lin(ctx, 0, fy, 0, fy + 10 * u, [
          [0, WARM, 0.3],
          [1, WARM, 0],
        ]);
        ctx.fillRect(x * w, fy, 2.2 * u, 10 * u);
        ctx.fillStyle = rgba("#000", 0.2);
        ctx.fillRect(x * w - 0.8 * u, G.platY * h, 3.8 * u, 0.6 * u);
      }

      // Shelter: a teal glass box lit from inside, with pale benches and a few quiet people.
      const sx0 = 0.158 * w,
        sx1 = 0.53 * w,
        sy0 = 0.342 * h,
        sy1 = G.platY * h;
      ctx.fillStyle = lin(ctx, 0, sy0, 0, sy1, [
        [0, "#2f8c84"],
        [0.5, "#4aa89a"],
        [1, "#7dc0ad"],
      ]);
      ctx.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
      // The parked train, seen through the glass.
      ctx.save();
      ctx.beginPath();
      ctx.rect(sx0, sy0, sx1 - sx0, sy1 - sy0);
      ctx.clip();
      ctx.globalAlpha = 0.3;
      carriage(ctx, sx0, 0.392 * h, sx1 - sx0, 0.078 * h, u, { dim: 0.7 });
      ctx.restore();
      ctx.fillStyle = rgba("#2f8c84", 0.3);
      ctx.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
      // Its own warm ceiling light, brightest near the top.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, 0, sy0, 0, sy1, [
        [0, "#ffe2a6", 0.32],
        [0.6, "#ffe2a6", 0.08],
        [1, "#ffe2a6", 0.14],
      ]);
      ctx.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
      ctx.restore();
      ctx.fillStyle = "#fff4d8";
      ctx.fillRect(sx0 + 0.08 * (sx1 - sx0), sy0 + 0.6 * u, 0.84 * (sx1 - sx0), 0.3 * u);
      // Inner benches.
      for (let x = sx0 + 3 * u; x < sx1 - 3 * u; x += 5.6 * u) {
        rr(ctx, x, 0.457 * h, 3.4 * u, 2.6 * u, 0.4 * u);
        ctx.fillStyle = rgba("#f6f1e2", 0.78);
        ctx.fill();
        ctx.fillStyle = rgba("#8fbdb2", 0.6);
        ctx.fillRect(x, 0.457 * h + 2.2 * u, 3.4 * u, 0.4 * u);
      }
      // People: three sitting (one on a phone, one with a bag), one standing with a backpack.
      const by = 0.475 * h;
      sitter(ctx, 0.272 * w, by, u, 1, "#1a2229", -0.4, "phone");
      sitter(ctx, 0.304 * w, by, u, 0.95, "#2a2430", 0.6, "");
      sitter(ctx, 0.487 * w, by, u, 0.95, "#262019", 0.2, "bag");
      stander(ctx, 0.412 * w, 0.503 * h, u, 1.15, "#161c22");
      // Mullions, top rail, a dotted manifestation band, reflections.
      ctx.fillStyle = rgba("#174a48", 0.65);
      for (let i = 0; i <= 8; i++)
        ctx.fillRect(
          sx0 + ((sx1 - sx0) * i) / 8 - 0.12 * u,
          sy0,
          0.24 * u,
          sy1 - sy0,
        );
      ctx.fillRect(sx0, sy0, sx1 - sx0, 0.35 * u);
      ctx.fillStyle = rgba("#ffffff", 0.35);
      for (let x = sx0 + 0.8 * u; x < sx1; x += 1.25 * u)
        ctx.fillRect(x, 0.447 * h, 0.28 * u, 0.28 * u);
      ctx.fillStyle = lin(ctx, sx0, sy0, sx1, sy1, [
        [0, "#ffffff", 0],
        [0.36, "#ffffff", 0.08],
        [0.46, "#ffffff", 0],
        [0.8, "#ffffff", 0.05],
        [1, "#ffffff", 0],
      ]);
      ctx.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
      // The shelter's glow on the platform around it.
      screenDot(ctx, "#7fd0bf", (sx0 + sx1) / 2, sy1 - 3 * u, 0.24 * w, 0.14);
      // Low concrete wall at its foot, lit along the top.
      const wy = 0.483 * h;
      ctx.fillStyle = lin(ctx, 0, wy, 0, sy1 + 0.5 * u, [
        [0, "#77737d"],
        [1, "#4d4a56"],
      ]);
      ctx.fillRect(0.18 * w, wy, 0.333 * w, sy1 - wy + 0.5 * u);
      ctx.beginPath();
      ctx.rect(0.18 * w, wy, 0.333 * w, sy1 - wy + 0.5 * u);
      texture(ctx, 0.22, u / 7);
      ctx.fillStyle = rgba("#ffe2b0", 0.35);
      ctx.fillRect(0.18 * w, wy, 0.333 * w, 0.25 * u);

      // Yellow bin, the one bright object, catching the lamp light.
      const bx = 0.539 * w,
        bby = 0.457 * h,
        bb = G.platY * h;
      ctx.fillStyle = lin(ctx, bx, 0, bx + 4.6 * u, 0, [
        [0, "#ffd93a"],
        [0.6, "#e6bb0c"],
        [1, "#b88d00"],
      ]);
      ctx.beginPath();
      ctx.moveTo(bx + 0.2 * u, bby + 0.6 * u);
      ctx.quadraticCurveTo(
        bx + 0.6 * u,
        bby - 0.6 * u,
        bx + 1.6 * u,
        bby - 0.5 * u,
      );
      ctx.lineTo(bx + 4.5 * u, bby + 1.5 * u);
      ctx.quadraticCurveTo(
        bx + 4.9 * u,
        bby + 2 * u,
        bx + 4.7 * u,
        bby + 2.6 * u,
      );
      ctx.lineTo(bx + 4.2 * u, bb);
      ctx.lineTo(bx + 1 * u, bb);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = rgba("#7d5c00", 0.45);
      for (const y of [3.4, 4.1])
        ctx.fillRect(bx + 1.4 * u, bby + y * u, 2.6 * u, 0.25 * u);
      ctx.fillStyle = rgba("#fff6d0", 0.55);
      ctx.fillRect(bx + 1.6 * u, bby - 0.3 * u, 0.4 * u, 0.25 * u);
      ctx.fillStyle = rgba("#000", 0.22);
      ctx.fillRect(bx + 0.6 * u, bb - 0.15 * u, 4.2 * u, 0.45 * u);

      // Canopy: glass panels on curved struts, lit from below; a dark fascia with pale dots and warm strip lights.
      ctx.fillStyle = lin(ctx, 0, cy - 1 * u, 0, fy, [
        [0, "#40616d", 0.8],
        [1, "#5b7578", 0.92],
      ]);
      ctx.beginPath();
      ctx.moveTo(left, cy);
      ctx.lineTo(right, cy - 0.3 * u);
      ctx.lineTo(right - 1.2 * u, fy);
      ctx.lineTo(left, fy);
      ctx.fill();
      ctx.fillStyle = rgba("#b9c8e6", 0.25);
      ctx.fillRect(left, cy - 0.2 * u, right - left, 0.3 * u);
      for (let x = 0.008 * w; x < right; x += 0.059 * w) {
        ctx.strokeStyle = rgba("#141a22", 0.8);
        ctx.lineWidth = 0.3 * u;
        ctx.beginPath();
        ctx.moveTo(x, cy);
        ctx.quadraticCurveTo(x + 1.2 * u, cy + 2.4 * u, x + 3 * u, fy);
        ctx.stroke();
        ctx.fillStyle = rgba("#ffe2b0", 0.08);
        ctx.fillRect(x + 1 * u, cy + 0.4 * u, 0.04 * w, 0.3 * u);
      }
      ctx.fillStyle = lin(ctx, 0, fy, 0, fy + 2.6 * u, [
        [0, "#23272e"],
        [1, "#171a1f"],
      ]);
      ctx.fillRect(left, fy, right - left + 1 * u, 2.6 * u);
      ctx.fillStyle = "#c9d0d8";
      for (let x = 0.007 * w; x < right; x += 0.031 * w) {
        ctx.beginPath();
        ctx.arc(x, fy + 1.3 * u, 0.55 * u, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = "#2e3238";
      ctx.fillRect(left, fy + 2.6 * u, right - left, 0.7 * u);
      ctx.fillStyle = rgba("#000", 0.16);
      ctx.fillRect(left, fy + 3.3 * u, right - left, 1.4 * u);
      for (const x of G.lamps) {
        ctx.fillStyle = "#fff6dc";
        ctx.fillRect(x * w, fy + 3.1 * u, 0.06 * w, 0.32 * u);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = rad(ctx, (x + 0.03) * w, fy + 3.3 * u, 0, 0.08 * w, [
          [0, "#ffd88a", 0.42],
          [0.4, "#ffd88a", 0.14],
          [1, "#ffd88a", 0],
        ]);
        ctx.fillRect((x - 0.06) * w, fy - 2 * u, 0.18 * w, 0.12 * h);
        ctx.restore();
      }
      // The strip lights warm the top of the shelter too.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, 0, sy0, 0, sy0 + 3 * u, [
        [0, "#ffe2a8", 0.25],
        [1, "#ffe2a8", 0],
      ]);
      ctx.fillRect(sx0, sy0, sx1 - sx0, 3 * u);
      ctx.restore();
      haze(ctx, w, cy - 2 * u, G.edgeY * h, 0.06);
    };

    // Gravel and rails of the near track, and the wet paving of our own platform (seen through the glass).
    BAKE.stNear = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H);
      const y0 = 0.6 * h,
        y1 = 0.688 * h;
      ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [
        [0, "#25242d"],
        [1, "#34323c"],
      ]);
      ctx.fillRect(-0.1 * w, y0, 1.2 * w, y1 - y0);
      for (let i = 0; i < 2600; i++) {
        const x = -0.1 * w + rnd() * 1.2 * w,
          y = y0 + rnd() * (y1 - y0),
          s = (0.12 + 0.2 * rnd()) * u * (0.7 + (y - y0) / (y1 - y0));
        ctx.fillStyle = rgba(rnd() < 0.5 ? "#17161c" : "#6c6a76", 0.45);
        ctx.fillRect(x, y, s * 1.3, s);
      }
      // Sleepers and two rails; the rails catch the lamps as warm glints.
      ctx.fillStyle = rgba("#1a191f", 0.85);
      for (let x = -0.1 * w; x < 1.1 * w; x += 2.3 * u)
        ctx.fillRect(x, 0.636 * h, 1.25 * u, 1.5 * u);
      for (const y of [0.63, 0.649]) {
        ctx.fillStyle = "#2d3039";
        ctx.fillRect(-0.1 * w, y * h, 1.2 * w, 0.5 * u);
        ctx.fillStyle = "#7d8496";
        ctx.fillRect(-0.1 * w, y * h, 1.2 * w, 0.14 * u);
        for (const x of [...G.lamps, 0.97]) {
          const cx = (x + 0.03) * w;
          ctx.fillStyle = lin(ctx, cx - 0.09 * w, 0, cx + 0.09 * w, 0, [
            [0, "#ffd9a0", 0],
            [0.5, "#ffe7c0", 0.9],
            [1, "#ffd9a0", 0],
          ]);
          ctx.fillRect(cx - 0.09 * w, y * h, 0.18 * w, 0.16 * u);
        }
      }
      // Our platform: dark wet paving beyond the floor-to-ceiling glass.
      ctx.fillStyle = lin(ctx, 0, y1, 0, h, [
        [0, "#3a394a"],
        [1, "#22212a"],
      ]);
      ctx.fillRect(-0.1 * w, y1, 1.2 * w, h - y1);
      ctx.fillStyle = "#d8c49a";
      ctx.fillRect(-0.1 * w, y1, 1.2 * w, 0.45 * u);
      ctx.strokeStyle = rgba("#1c1b22", 0.35);
      ctx.lineWidth = 0.09 * u;
      for (let y = y1 + 2.6 * u, gap = 2.6 * u; y < h; y += gap, gap *= 1.12) {
        ctx.beginPath();
        ctx.moveTo(-0.1 * w, y);
        ctx.lineTo(1.1 * w, y);
        ctx.stroke();
      }
      for (let x = 0.5 * w; x < 1.2 * w; x += 6.5 * u) {
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(0.7 * w + (x - 0.7 * w) * 1.6, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.rect(-0.1 * w, y1, 1.2 * w, h - y1);
      texture(ctx, 0.2, u / 7);
      // Wet sheen: the blue sky near the edge, and long soft reflections of the lamps across the tracks.
      ctx.fillStyle = lin(ctx, 0, y1, 0, h, [
        [0, "#7f8fc0", 0.25],
        [0.5, "#7f8fc0", 0.06],
        [1, "#000", 0.1],
      ]);
      ctx.fillRect(-0.1 * w, y1, 1.2 * w, h - y1);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const x of [...G.lamps, 0.95]) {
        // A long, narrow, soft streak under each lamp, as on wet stone.
        const cx = (x + 0.03) * w + (rnd() - 0.5) * u,
          len = (h - y1) * 0.55;
        ctx.save();
        ctx.translate(cx, y1 + 0.6 * u);
        ctx.scale(0.07, 1);
        ctx.fillStyle = rad(ctx, 0, 0, 0, len, [
          [0, "#ffcf8a", 0.6],
          [0.4, "#ffcf8a", 0.2],
          [1, "#ffcf8a", 0],
        ]);
        ctx.fillRect(-len, 0, 2 * len, len);
        ctx.restore();
      }
      // Small broken reflections of the lit windows across the tracks.
      for (let i = 0; i < 11; i++) {
        const rx = (0.7 + 0.4 * rnd()) * w,
          ry = y1 + (0.04 + 0.3 * rnd()) * (h - y1),
          rl = (2 + 5 * rnd()) * u,
          rw = (0.3 + 0.5 * rnd()) * u;
        ctx.fillStyle = lin(ctx, 0, ry, 0, ry + rl, [
          [0, "#ffd18f", 0],
          [0.25, "#ffd18f", 0.18 + 0.14 * rnd()],
          [1, "#ffd18f", 0],
        ]);
        ctx.fillRect(rx, ry, rw, rl);
      }
      ctx.restore();
      for (let i = 0; i < 14; i++) {
        ctx.save();
        ctx.translate(
          (0.62 + 0.4 * rnd()) * w,
          y1 + (0.1 + 0.85 * rnd()) * (h - y1),
        );
        ctx.scale(1, 0.3);
        ctx.fillStyle = rad(ctx, 0, 0, 0, (4 + 8 * rnd()) * u, [
          [0, "#15141a", 0.18],
          [1, "#15141a", 0],
        ]);
        ctx.fillRect(-14 * u, -14 * u, 28 * u, 28 * u);
        ctx.restore();
      }
      // Light from the waiting room falls out onto the paving just beyond the glass.
      ctx.fillStyle = lin(ctx, 0, 0.82 * h, 0, h, [
        [0, WARM, 0],
        [1, WARM, 0.16],
      ]);
      ctx.fillRect(0.66 * w, 0.82 * h, 0.5 * w, 0.18 * h);
      haze(ctx, w, 0.25 * h, y0, 0.05);
    };

    // A train that glides slowly past on the near track now and then.
    // QH.stationTrain() is called when the passing-train sound plays one pass: the train then glides by in
    // step with it (loudest as its middle passes), and the scene's own silent passes pause for a while.
    LIVE.stTrain = {
      init(p, S, rnd) {
        const st = {
          x: null,
          next: p.first || 9,
          len: 2.2,
          rnd,
          quiet: 0,
          cued: !1,
          speed: 0.1,
        };
        QH.stationTrain = () => {
          st.quiet = 400;
          null === st.x && ((st.next = 0), (st.cued = !0));
        };
        return st;
      },
      draw(ctx, W, H, p, st, t, dt, S) {
        if (S.thumb) return;
        const f = frame(W, H),
          { w, h, u } = f;
        st.quiet = Math.max(0, st.quiet - dt);
        if (null === st.x) {
          st.next -= dt;
          if (st.next > 0) return;
          if (st.quiet > 0 && !st.cued) return void (st.next = 20);
          st.x = 1.06;
          // A cued pass is a little quicker so the sound peaks as the middle of the train goes by.
          st.speed = st.cued ? 0.144 : p.speed || 0.1;
          st.cued = !1;
        }
        // Slow, steady speed; a pass takes about half a minute.
        st.x -= st.speed * Math.min(dt, 0.1);
        const head = st.x,
          tail = head + st.len;
        if (tail < -0.06) {
          st.x = null;
          st.next = p.every
            ? p.every[0] + st.rnd() * (p.every[1] - p.every[0])
            : 90;
          return;
        }
        ctx.save();
        ctx.translate(f.ox, 0);
        const top = 0.475 * h,
          height = 0.17 * h,
          bot = top + height,
          x0 = Math.max(head, -0.12) * w,
          x1 = Math.min(tail, 1.12) * w;
        if (x1 > x0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(x0, top - 1 * u, x1 - x0, height + 2 * u);
          ctx.clip();
          carriage(ctx, head * w, top, st.len * w, height, u, {});
          // Gaps between carriages.
          ctx.fillStyle = "#1c1f25";
          for (let cx = head * w + 0.55 * w; cx < tail * w; cx += 0.55 * w)
            ctx.fillRect(cx - 0.3 * u, top, 0.6 * u, height);
          // Roof line.
          ctx.fillStyle = "#1a1c21";
          ctx.fillRect(x0, top - 0.7 * u, x1 - x0, 0.7 * u);
          ctx.restore();
          carriageGlow(ctx, x0, top, x1 - x0, height, 0.14);
          const nx = head * w;
          if (head > -0.1) {
            ctx.strokeStyle = rgba("#1a1c21", 0.9);
            ctx.lineWidth = 0.25 * u;
            ctx.beginPath();
            ctx.moveTo(nx + 0.2 * w, top - 0.6 * u);
            ctx.lineTo(nx + 0.215 * w, top - 4.5 * u);
            ctx.lineTo(nx + 0.23 * w, top - 0.6 * u);
            ctx.stroke();
            // Rounded nose with a headlight, its beam lying on the rails ahead.
            ctx.fillStyle = lin(ctx, nx - 3 * u, 0, nx + 6 * u, 0, [
              [0, "#7b808b"],
              [1, "#a9aeb8"],
            ]);
            ctx.beginPath();
            ctx.moveTo(nx + 6 * u, top);
            ctx.bezierCurveTo(
              nx + 1 * u,
              top,
              nx - 2.4 * u,
              top + 3 * u,
              nx - 2.8 * u,
              bot,
            );
            ctx.lineTo(nx + 6 * u, bot);
            ctx.fill();
            rr(
              ctx,
              nx - 0.4 * u,
              top + 0.16 * height,
              5 * u,
              0.3 * height,
              1 * u,
            );
            ctx.fillStyle = "#1b2027";
            ctx.fill();
            screenDot(ctx, "#fff4d6", nx - 1.4 * u, bot - 0.2 * height, 4 * u, 0.8);
            ctx.save();
            ctx.globalCompositeOperation = "screen";
            ctx.fillStyle = lin(ctx, nx - 1.4 * u, 0, nx - 0.2 * w, 0, [
              [0, "#fff1d0", 0.35],
              [1, "#fff1d0", 0],
            ]);
            ctx.fillRect(nx - 0.2 * w, 0.628 * h, 0.2 * w - 1.4 * u, 2.6 * u);
            ctx.restore();
          }
          // Red tail light on the last car.
          if (tail < 1.1) screenDot(ctx, "#ff5a4a", tail * w - 1 * u, bot - 0.2 * height, 1.8 * u, 0.8);
        }
        ctx.restore();
      },
    };

    // The waiting room: base wall, warm-lit floor tiles, glass with thin black frames and the room's
    // own lights reflected in it.
    BAKE.stRoom = (ctx, W, H) => {
      const { w, h, u } = enter(ctx, W, H);
      const by = G.baseY * h,
        fy = G.floorY * h,
        wallEnd = 0.666 * w;
      // Glass: a faint warm reflection of the lit room, strongest low down where the room is brightest.
      ctx.fillStyle = lin(ctx, 0, 0, 0, fy, [
        [0, "#ffe6c0", 0.02],
        [0.7, "#ffe6c0", 0.05],
        [1, "#ffe6c0", 0.08],
      ]);
      ctx.fillRect(-0.1 * w, -0.1 * h, 1.2 * w, fy + 0.1 * h);
      // Reflections of the ceiling strip lights, warm and soft-edged.
      for (const [x, l] of [
        [0.24, 0.05],
        [0.287, 0.065],
        [0.585, 0.09],
        [0.86, 0.07],
      ]) {
        ctx.fillStyle = rgba("#fff3dc", 0.75);
        ctx.fillRect(x * w, 0.087 * h, l * w, 0.4 * u);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = lin(ctx, 0, 0.087 * h - 1.4 * u, 0, 0.087 * h + 1.8 * u, [
          [0, "#ffdca0", 0],
          [0.5, "#ffdca0", 0.22],
          [1, "#ffdca0", 0],
        ]);
        ctx.fillRect(
          x * w - 1.2 * u,
          0.087 * h - 1.4 * u,
          l * w + 2.4 * u,
          3.2 * u,
        );
        ctx.restore();
      }
      // Soft diagonal glare.
      ctx.fillStyle = lin(ctx, 0.05 * w, 0, 0.18 * w, 0, [
        [0, "#ffffff", 0],
        [0.5, "#ffffff", 0.05],
        [1, "#ffffff", 0],
      ]);
      ctx.beginPath();
      ctx.moveTo(0.11 * w, 0);
      ctx.lineTo(0.19 * w, 0);
      ctx.lineTo(0.08 * w, by);
      ctx.lineTo(0.0, by);
      ctx.fill();
      // Base wall under the glass, its top edge lit.
      ctx.fillStyle = lin(ctx, 0, by, 0, fy, [
        [0, "#2c2626"],
        [1, "#191616"],
      ]);
      ctx.fillRect(-0.1 * w, by, wallEnd + 0.1 * w, fy - by);
      ctx.beginPath();
      ctx.rect(-0.1 * w, by, wallEnd + 0.1 * w, fy - by);
      texture(ctx, 0.14, u / 7);
      ctx.fillStyle = rgba("#ffd9a0", 0.22);
      ctx.fillRect(-0.1 * w, by, wallEnd + 0.1 * w, 0.35 * u);
      ctx.fillStyle = lin(ctx, 0, by, 0, by + 6 * u, [
        [0, WARM, 0.08],
        [1, WARM, 0],
      ]);
      ctx.fillRect(-0.1 * w, by, wallEnd + 0.1 * w, 6 * u);
      ctx.fillStyle = lin(ctx, wallEnd - 1 * u, 0, wallEnd, 0, [
        [0, "#000", 0],
        [1, "#000", 0.35],
      ]);
      ctx.fillRect(wallEnd - 1 * u, by, 1 * u, fy - by);
      // Floor-level glass on the right: a slim dark kick rail.
      ctx.fillStyle = "#1a1a1d";
      ctx.fillRect(wallEnd, fy - 1.6 * u, 1.1 * w - wallEnd, 1.6 * u);
      // Floor tiles, warm under the ceiling lights.
      ctx.fillStyle = lin(ctx, 0, fy, 0, h, [
        [0, "#5a4636"],
        [1, "#2a2019"],
      ]);
      ctx.fillRect(-0.1 * w, fy, 1.2 * w, 1.1 * h - fy);
      ctx.strokeStyle = rgba("#000", 0.32);
      ctx.lineWidth = 0.15 * u;
      for (
        let y = fy + 2.2 * u, gap = 2.2 * u;
        y < 1.1 * h;
        y += gap, gap *= 1.35
      ) {
        ctx.beginPath();
        ctx.moveTo(-0.1 * w, y);
        ctx.lineTo(1.1 * w, y);
        ctx.stroke();
      }
      for (let i = -20; i < 50; i++) {
        const x = 0.45 * w + i * 6 * u;
        ctx.beginPath();
        ctx.moveTo(x, fy);
        ctx.lineTo(0.45 * w + (x - 0.45 * w) * 1.5, 1.1 * h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.rect(-0.1 * w, fy, 1.2 * w, 1.1 * h);
      texture(ctx, 0.18, u / 7);
      pool(ctx, 0.36 * w, fy + 2.5 * u, 0.42 * w, 0.12, "#ffcf8a", 0.3);
      // Thin black frames, with a warm glint where the room light catches them.
      for (const x of G.mullions) {
        ctx.fillStyle = lin(ctx, x * w - 0.3 * u, 0, x * w + 0.3 * u, 0, [
          [0, "#3a3430"],
          [0.5, "#0b0c0e"],
          [1, "#1b1d20"],
        ]);
        ctx.fillRect(
          x * w - 0.3 * u,
          -0.1 * h,
          0.6 * u,
          (x < 0.67 ? by : fy) + 0.1 * h,
        );
      }
      // The corner: glass turns towards us, a slim post and a floor line in perspective.
      ctx.fillStyle = "#121315";
      ctx.fillRect(0.84 * w - 0.25 * u, -0.1 * h, 0.5 * u, fy + 0.1 * h);
      ctx.fillStyle = lin(ctx, 0.84 * w, 0, 1.1 * w, 0, [
        [0, "#ffe6c0", 0.06],
        [1, "#ffe6c0", 0.02],
      ]);
      ctx.fillRect(0.84 * w, -0.1 * h, 0.26 * w, fy + 0.1 * h);
      ctx.strokeStyle = rgba("#0e0f11", 0.9);
      ctx.lineWidth = 0.35 * u;
      ctx.beginPath();
      ctx.moveTo(0.84 * w, fy);
      ctx.lineTo(1.02 * w, 1.1 * h);
      ctx.stroke();
      ctx.strokeStyle = rgba("#ffd9a0", 0.12);
      ctx.lineWidth = 0.15 * u;
      ctx.beginPath();
      ctx.moveTo(0.784 * w, fy);
      ctx.lineTo(0.84 * w, fy);
      ctx.stroke();
    };

    // Three perforated metal benches, fixed to the base wall, lit warm from the ceiling above:
    // bright lips and seats, backs falling into shade.
    BAKE.stBenches = (ctx, W, H) => {
      const { w, h, u } = enter(ctx, W, H);
      for (const bx of [-0.095, 0.075, 0.4]) {
        const x = bx * w,
          bw = 0.172 * w,
          top = 0.585 * h,
          seatY = 0.755 * h,
          seatD = 0.088 * h,
          inset = 0.9 * u;
        // Soft shadow on the wall behind, and on the floor.
        ctx.fillStyle = rgba("#000", 0.32);
        rr(ctx, x + 2 * u, G.baseY * h, bw - 1 * u, seatY - G.baseY * h, 2 * u);
        ctx.fill();
        ctx.fillStyle = rad(
          ctx,
          x + bw / 2,
          G.floorY * h + 1.5 * u,
          0,
          0.6 * bw,
          [
            [0, "#000", 0.42],
            [1, "#000", 0],
          ],
        );
        ctx.fillRect(x - 0.1 * bw, G.floorY * h - 1 * u, 1.2 * bw, 5 * u);
        // A thin bracket down to the wall.
        ctx.fillStyle = "#151517";
        ctx.fillRect(
          x + 0.45 * bw,
          seatY + seatD,
          1.2 * u,
          G.floorY * h - seatY - seatD,
        );
        // Back shell, slightly waisted, with fine perforation.
        const backPath = () => {
          ctx.beginPath();
          ctx.moveTo(x + inset, top + 1.2 * u);
          ctx.lineTo(x + bw - inset, top + 1.2 * u);
          ctx.quadraticCurveTo(
            x + bw - 0.2 * inset,
            0.5 * (top + seatY),
            x + bw - inset * 0.4,
            seatY,
          );
          ctx.lineTo(x + inset * 0.4, seatY);
          ctx.quadraticCurveTo(
            x + 0.2 * inset,
            0.5 * (top + seatY),
            x + inset,
            top + 1.2 * u,
          );
          ctx.closePath();
        };
        backPath();
        ctx.fillStyle = lin(ctx, 0, top, 0, seatY, [
          [0, "#aaa194"],
          [0.5, "#827a70"],
          [1, "#55504a"],
        ]);
        ctx.fill();
        ctx.save();
        backPath();
        ctx.clip();
        // Through the holes: the dark wall and glass behind.
        const hole = 0.55 * u,
          pitch = 1.08 * u;
        for (let yy = top + 2.6 * u; yy < seatY - 1.4 * u; yy += pitch)
          for (let xx = x + 2.4 * u; xx < x + bw - 2.4 * u; xx += pitch) {
            ctx.fillStyle = rgba(yy < G.baseY * h ? "#2b3150" : "#1c1817", 0.7);
            ctx.fillRect(xx, yy, hole, hole);
            ctx.fillStyle = rgba("#ffe9c8", 0.16);
            ctx.fillRect(xx, yy + hole, hole, 0.12 * u);
          }
        ctx.fillStyle = lin(ctx, x, 0, x + bw, 0, [
          [0, "#000", 0.16],
          [0.2, "#ffe9c8", 0.16],
          [0.45, "#ffe9c8", 0],
          [1, "#000", 0.2],
        ]);
        ctx.fillRect(x, top, bw, seatY - top);
        ctx.restore();
        // Curled top lip, catching the light.
        ctx.fillStyle = lin(ctx, 0, top - 0.8 * u, 0, top + 2 * u, [
          [0, "#fff1da"],
          [0.6, "#c9bfb0"],
          [1, "#7a736b"],
        ]);
        rr(ctx, x + 0.3 * u, top - 0.6 * u, bw - 0.6 * u, 2.4 * u, 1.2 * u);
        ctx.fill();
        ctx.fillStyle = rgba("#fff6e4", 0.6);
        ctx.fillRect(x + 1.2 * u, top - 0.3 * u, bw - 2.4 * u, 0.25 * u);
        // Seat, seen slightly from above, with smaller holes in perspective.
        const seatPath = () => {
          ctx.beginPath();
          ctx.moveTo(x + inset * 0.4, seatY);
          ctx.lineTo(x + bw - inset * 0.4, seatY);
          ctx.quadraticCurveTo(
            x + bw + 0.6 * u,
            seatY + 0.4 * seatD,
            x + bw + 2.2 * u,
            seatY + seatD,
          );
          ctx.lineTo(x - 2.2 * u, seatY + seatD);
          ctx.quadraticCurveTo(
            x - 0.6 * u,
            seatY + 0.4 * seatD,
            x + inset * 0.4,
            seatY,
          );
          ctx.closePath();
        };
        seatPath();
        ctx.fillStyle = lin(ctx, 0, seatY, 0, seatY + seatD, [
          [0, "#4e4944"],
          [0.3, "#91897d"],
          [1, "#cdc1ae"],
        ]);
        ctx.fill();
        // Curved join between back and seat.
        ctx.fillStyle = lin(ctx, 0, seatY - 2.4 * u, 0, seatY + 1 * u, [
          [0, "#000", 0],
          [1, "#000", 0.32],
        ]);
        ctx.fillRect(
          x + inset * 0.4,
          seatY - 2.4 * u,
          bw - inset * 0.8,
          3.4 * u,
        );
        ctx.save();
        seatPath();
        ctx.clip();
        for (
          let r = 0, yy = seatY + 1 * u;
          yy < seatY + seatD - 1 * u;
          r++, yy += (0.75 + 0.12 * r) * u
        ) {
          const s = 0.4 + 0.05 * r;
          for (let xx = x + 1.6 * u; xx < x + bw - 1.2 * u; xx += pitch) {
            ctx.fillStyle = rgba("#2a2522", 0.5);
            ctx.fillRect(xx, yy, s * u, 0.6 * s * u);
          }
        }
        ctx.restore();
        // Rounded front lip.
        ctx.fillStyle = lin(
          ctx,
          0,
          seatY + seatD - 0.4 * u,
          0,
          seatY + seatD + 1.8 * u,
          [
            [0, "#fff3de"],
            [0.5, "#c8bdad"],
            [1, "#5e5852"],
          ],
        );
        rr(
          ctx,
          x - 2.4 * u,
          seatY + seatD - 0.4 * u,
          bw + 4.8 * u,
          1.9 * u,
          0.95 * u,
        );
        ctx.fill();
      }
    };
  })(),
  // == More scene layers (Earmuff 2.0): painters used by one new scene each.
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      { lin, rad, rgba, texture } = QH,
      TAU = QH.TAU;

    // Snowy forest walk: a trodden path winding into the trees, with footprints. Light comes from p.light
    // (1 = from the right), so the far edge of the path carries a blue shadow.
    BAKE.trail = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        bez = (t, a, b, c, d) =>
          (1 - t) ** 3 * a +
          3 * (1 - t) ** 2 * t * b +
          3 * (1 - t) * t * t * c +
          t ** 3 * d,
        // Centre line from the bottom edge to the vanishing point; t = 0 near, t = 1 far.
        P = p.path || [
          [0.56, 1.06],
          [0.74, 0.88],
          [0.38, 0.76],
          [0.5, 0.665],
        ],
        at = (t) => [
          bez(t, P[0][0], P[1][0], P[2][0], P[3][0]) * W,
          bez(t, P[0][1], P[1][1], P[2][1], P[3][1]) * H,
        ],
        width = (t) =>
          (p.w || 0.46) * Math.min(W, 1.6 * H) * Math.pow(1 - t, 1.35) +
          0.4 * u,
        N = 80,
        left = [],
        right = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N,
          [x, y] = at(t),
          [x2, y2] = at(Math.min(1, t + 0.01)),
          dx = x2 - x,
          dy = y2 - y,
          len = Math.hypot(dx, dy) || 1,
          // Normal, flattened so the path lies on the ground.
          nx = -dy / len,
          ny = (dx / len) * 0.35,
          half = width(t) / 2;
        left.push([x - nx * half, y - ny * half]);
        right.push([x + nx * half, y + ny * half]);
      }
      const outline = () => {
        ctx.beginPath();
        left.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        for (let i = right.length - 1; i >= 0; i--)
          ctx.lineTo(right[i][0], right[i][1]);
        ctx.closePath();
      };
      // Trodden snow: a little greyer and bluer than the fresh snow around it.
      outline();
      ctx.fillStyle = lin(ctx, 0, 0.66 * H, 0, H, [
        [0, p.far || "#d6dcea"],
        [1, p.near || "#bcc7db"],
      ]);
      ctx.fill();
      texture(ctx, 0.12, u / 6);
      // Blue shadow along the side away from the light, a lit rim on the sunny side.
      ctx.save();
      outline();
      ctx.clip();
      const shadowSide = (p.light || 1) > 0 ? left : right,
        litSide = shadowSide === left ? right : left;
      ctx.lineCap = "round";
      for (let i = 0; i < N; i++) {
        const t = i / N,
          wdt = width(t);
        ctx.strokeStyle = rgba("#7d8db2", 0.15);
        ctx.lineWidth = 0.28 * wdt;
        ctx.beginPath();
        ctx.moveTo(shadowSide[i][0], shadowSide[i][1]);
        ctx.lineTo(shadowSide[i + 1][0], shadowSide[i + 1][1]);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = rgba("#ffffff", 0.55);
      ctx.lineWidth = 0.35 * u;
      ctx.beginPath();
      litSide.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      ctx.strokeStyle = rgba("#6f7fa6", 0.12);
      ctx.lineWidth = 0.5 * u;
      ctx.beginPath();
      shadowSide.forEach(([x, y], i) =>
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y),
      );
      ctx.stroke();
      // Footprints: pairs that shrink and close up with distance, a shade at the back of each one.
      let t = 0.02,
        side = 1;
      while (t < 0.93) {
        const [x, y] = at(t),
          wdt = width(t),
          s = wdt / (p.w || 0.46) / Math.min(W, 1.6 * H),
          fx = x + side * 0.1 * wdt + (rnd() - 0.5) * 0.04 * wdt,
          fw = Math.max(0.22 * u, 0.04 * wdt),
          fh = fw * (0.75 + 0.5 * s);
        ctx.save();
        ctx.translate(fx, y);
        ctx.rotate((rnd() - 0.5) * 0.3);
        ctx.fillStyle = rad(ctx, 0, -0.2 * fh, 0, fw, [
          [0, "#8390ad", 0.38],
          [0.7, "#939fb9", 0.22],
          [1, "#8d99b4", 0],
        ]);
        ctx.beginPath();
        ctx.ellipse(0, 0, fw * 0.55, fh, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = rgba("#ffffff", 0.35);
        ctx.beginPath();
        ctx.ellipse(0, fh * 0.55, fw * 0.45, fh * 0.25, 0, 0, Math.PI);
        ctx.fill();
        ctx.restore();
        side = -side;
        t += 0.009 + 0.032 * (1 - t) * (1 - t);
      }
      // A few lumps of snow along the edges, so it does not read as a cut-out.
      for (let i = 10; i < N - 6; i += 3) {
        for (const edge of [left, right]) {
          if (rnd() < 0.45) continue;
          const [x, y] = edge[i],
            r =
              Math.min(1.8 * u, Math.max(0.4 * u, 0.06 * width(i / N))) *
              (0.6 + 0.6 * rnd());
          ctx.fillStyle = rad(ctx, x, y - 0.3 * r, 0, r, [
            [0, "#f6f8fc", 0.9],
            [1, "#e3e9f3", 0],
          ]);
          ctx.beginPath();
          ctx.ellipse(x, y, r, 0.45 * r, 0, 0, TAU);
          ctx.fill();
        }
      }
    };

    // Snow banked around the foot of placed trees, so trunks sit in the snow: list of [x, y, r] (r in fractions
    // of the width). Lit warm on top from the low sun ahead, blue on the near side.
    BAKE.snowBanks = (ctx, W, H, p) => {
      for (const [x, y, r] of p.list) {
        const cx = x * W,
          cy = y * H,
          R = r * W;
        ctx.save();
        ctx.translate(cx, cy + 0.25 * R);
        ctx.scale(1, 0.25);
        ctx.fillStyle = rad(ctx, 0, 0, 0, 1.6 * R, [
          [0, "#6a77a8", 0.3],
          [1, "#6a77a8", 0],
        ]);
        ctx.fillRect(-1.6 * R, -1.6 * R, 3.2 * R, 3.2 * R);
        ctx.restore();
        // A low drift, tall enough to bury the trunk (which reaches about 0.7 R above the base).
        ctx.fillStyle = lin(ctx, 0, cy - 0.8 * R, 0, cy + 0.35 * R, [
          [0, "#fbf1e6"],
          [0.5, "#e4e5ef"],
          [1, "#bcc5dc"],
        ]);
        ctx.beginPath();
        ctx.moveTo(cx - 1.25 * R, cy + 0.25 * R);
        ctx.bezierCurveTo(cx - 0.9 * R, cy - 0.3 * R, cx - 0.4 * R, cy - 0.82 * R, cx + 0.05 * R, cy - 0.78 * R);
        ctx.bezierCurveTo(cx + 0.55 * R, cy - 0.72 * R, cx + 0.95 * R, cy - 0.25 * R, cx + 1.25 * R, cy + 0.25 * R);
        ctx.quadraticCurveTo(cx, cy + 0.42 * R, cx - 1.25 * R, cy + 0.25 * R);
        ctx.fill();
        ctx.strokeStyle = rgba("#ffffff", 0.65);
        ctx.lineWidth = 0.04 * R;
        ctx.beginPath();
        ctx.moveTo(cx - 0.75 * R, cy - 0.35 * R);
        ctx.quadraticCurveTo(cx - 0.35 * R, cy - 0.8 * R, cx + 0.2 * R, cy - 0.74 * R);
        ctx.stroke();
      }
    };

    // A soft blue shadow cast across the snow by a tree just outside the picture.
    BAKE.snowShade = (ctx, W, H, p) => {
      for (const s of p.list) {
        ctx.save();
        ctx.translate(s.x * W, s.y * H);
        ctx.rotate(s.r || 0);
        ctx.scale(1, s.sy || 0.18);
        const R = s.w * W;
        ctx.fillStyle = rad(ctx, 0, 0, 0, R, [
          [0, p.col || "#6e7fa8", s.a || 0.22],
          [1, p.col || "#6e7fa8", 0],
        ]);
        ctx.fillRect(-R, -R, 2 * R, 2 * R);
        ctx.restore();
      }
    };
  })(),
  // == Round 2 scene layers: one painter per object or plane, for the scenes added after the train station
  // (greenhouse, mountain hut, harbour, attic, autumn porch, hot spring, rooftop). Front-on scenes use a
  // virtual landscape frame (at least 1.5 x the height wide) so phones show its middle.
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      LIVE = QH.LIVE,
      { lin, rad, rgba, texture, glow, dot, mix, shade } = QH,
      TAU = QH.TAU,
      rr = (ctx, ...a) => {
        ctx.beginPath();
        QH.roundRect(ctx, ...a);
      };
    function frame(W, H) {
      const w = Math.max(W, 1.5 * H);
      return { w, h: H, u: H / 100, ox: (W - w) * 0.5 };
    }
    function enter(ctx, W, H) {
      const f = frame(W, H);
      ctx.translate(f.ox, 0);
      return f;
    }
    // QH.dot leaves globalAlpha changed, so it is wrapped in save/restore.
    function glowAt(ctx, col, x, y, r, a) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      dot(ctx, glow(col), x, y, r, a);
      ctx.restore();
    }
    function pool(ctx, x, y, r, sy, col, a) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(x, y);
      ctx.scale(1, sy);
      ctx.fillStyle = rad(ctx, 0, 0, 0, r, [
        [0, col, a],
        [0.5, col, a * 0.45],
        [1, col, 0],
      ]);
      ctx.fillRect(-r, -r, 2 * r, 2 * r);
      ctx.restore();
    }
    QH.R2 = { frame, enter, glowAt, pool, rr };

    // A leaf from (x, y) along angle a: length len, width wd. o.lx, o.ly: where the light is (canvas
    // coordinates), so the side facing it is lit. o.vein draws a midrib, o.cuts gives monstera slits.
    function leaf(ctx, x, y, a, len, wd, col, o) {
      o = o || {};
      const ca = Math.cos(a),
        sa = Math.sin(a),
        tx = x + ca * len,
        ty = y + sa * len,
        nx = -sa,
        ny = ca,
        bend = (o.bend || 0) * len,
        mx = x + ca * len * 0.45 + nx * bend,
        my = y + sa * len * 0.45 + ny * bend;
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(
          mx + nx * wd - ca * len * 0.25,
          my + ny * wd - sa * len * 0.25,
          mx + nx * wd * 0.8 + ca * len * 0.25,
          my + ny * wd * 0.8 + sa * len * 0.25,
          tx,
          ty,
        );
        ctx.bezierCurveTo(
          mx - nx * wd * 0.8 + ca * len * 0.25,
          my - ny * wd * 0.8 + sa * len * 0.25,
          mx - nx * wd - ca * len * 0.25,
          my - ny * wd - sa * len * 0.25,
          x,
          y,
        );
      };
      path();
      const lx = o.lx == null ? x : o.lx,
        ly = o.ly == null ? y - len : o.ly,
        dx = lx - mx,
        dy = ly - my,
        dl = Math.hypot(dx, dy) || 1;
      ctx.fillStyle = lin(
        ctx,
        mx - (dx / dl) * wd,
        my - (dy / dl) * wd,
        mx + (dx / dl) * wd,
        my + (dy / dl) * wd,
        [
          [0, shade(col, -0.25)],
          [0.55, col],
          [1, o.lit || shade(col, 0.25)],
        ],
      );
      ctx.fill();
      if (o.cuts) {
        ctx.save();
        path();
        ctx.clip();
        ctx.globalCompositeOperation = "destination-out";
        ctx.strokeStyle = "#000";
        ctx.lineCap = "round";
        for (let i = 1; i <= o.cuts; i++) {
          const t = 0.18 + (0.7 * i) / (o.cuts + 1),
            px = x + ca * len * t + nx * bend * Math.sin(Math.PI * t),
            py = y + sa * len * t + ny * bend * Math.sin(Math.PI * t);
          for (const s of [-1, 1]) {
            ctx.lineWidth = wd * 0.12;
            ctx.beginPath();
            ctx.moveTo(px + nx * s * wd * 0.45, py + ny * s * wd * 0.45);
            ctx.lineTo(
              px + nx * s * wd * 1.2 + ca * len * 0.06,
              py + ny * s * wd * 1.2 + sa * len * 0.06,
            );
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      if (o.vein !== false) {
        ctx.strokeStyle = rgba(o.lit || shade(col, 0.35), 0.45);
        ctx.lineWidth = Math.max(0.6, wd * 0.05);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(mx, my, tx, ty);
        ctx.stroke();
      }
    }
    // A fern frond: a curved stem with leaflets shrinking to the tip.
    function frond(ctx, x, y, a, len, curl, col, lit, rnd) {
      let px = x,
        py = y,
        ang = a;
      const n = 16;
      for (let i = 0; i < n; i++) {
        const t = i / n,
          step = len / n,
          qx = px + Math.cos(ang) * step,
          qy = py + Math.sin(ang) * step;
        ctx.strokeStyle = col;
        ctx.lineWidth = Math.max(0.6, len * 0.012 * (1 - t));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(qx, qy);
        ctx.stroke();
        const ll = len * 0.17 * (1 - 0.8 * t) * (0.85 + 0.3 * rnd());
        for (const s of [-1, 1])
          leaf(ctx, qx, qy, ang + s * 1.05, ll, ll * 0.22, s < 0 ? lit : col, {
            vein: false,
            bend: 0.1 * s,
          });
        px = qx;
        py = qy;
        ang += curl;
      }
    }
    QH.R2.leaf = leaf;
    QH.R2.frond = frond;

    // ---- Greenhouse in the rain ----
    // Geometry: glass end wall with a gable, a low brick wall, a potting bench, a stone floor.
    const GH = { eave: 0.16, sill: 0.64, bench: 0.705, floor: 0.88, lampX: 0.6, lampY: 0.33 };

    // What lies outside the glass: a rainy dusk garden, blurred, with one lit window far off.
    BAKE.ghOutside = (ctx, W, H, p, S, rnd) => {
      const { w, h, u, ox } = frame(W, H),
        c = QH.cv(Math.ceil(W), Math.ceil(H)),
        g = c.getContext("2d");
      g.translate(ox, 0);
      g.fillStyle = lin(g, 0, 0, 0, GH.sill * h, [
        [0, "#26364a"],
        [0.5, "#42596a"],
        [1, "#71878b"],
      ]);
      g.fillRect(-0.1 * w, 0, 1.2 * w, h);
      // Far trees, soft rounded masses, then a nearer hedge.
      for (const [y, sz, col, n] of [
        [0.4, 9, "#4a5f68", 18],
        [0.48, 12, "#33464f", 14],
        [0.58, 9, "#1f2f36", 22],
      ])
        for (let i = 0; i < n; i++) {
          const x = (-0.05 + 1.1 * rnd()) * w,
            r = sz * u * (0.6 + 0.8 * rnd());
          g.fillStyle = col;
          g.beginPath();
          g.ellipse(x, y * h, r, r * 1.2, 0, 0, TAU);
          g.fill();
          g.fillRect(x - r, y * h, 2 * r, 0.3 * h);
        }
      // A cottage across the garden, soft like the rest.
      {
        const cx = 0.385 * w,
          cy = 0.575 * h;
        g.fillStyle = "#1b252b";
        g.beginPath();
        g.moveTo(cx - 4 * u, cy + 1 * u);
        g.lineTo(cx - 4 * u, cy - 3 * u);
        g.lineTo(cx, cy - 5.5 * u);
        g.lineTo(cx + 4 * u, cy - 3 * u);
        g.lineTo(cx + 4 * u, cy + 1 * u);
        g.fill();
      }
      // Rain haze lower down.
      g.fillStyle = lin(g, 0, 0.35 * h, 0, GH.sill * h, [
        [0, "#6f8590", 0],
        [1, "#6f8590", 0.35],
      ]);
      g.fillRect(-0.1 * w, 0.35 * h, 1.2 * w, h);
      ctx.drawImage(QH.blurred(c, 4 * u * 0.3), 0, 0);
      // The cottage's two warm windows stay sharp; its walls were blurred with the garden.
      ctx.translate(ox, 0);
      const cx = 0.385 * w,
        cy = 0.575 * h;
      ctx.fillStyle = "#ffc777";
      ctx.fillRect(cx - 2.6 * u, cy - 2.4 * u, 1.2 * u, 1.4 * u);
      ctx.fillRect(cx + 1.3 * u, cy - 2.4 * u, 1.2 * u, 1.4 * u);
      glowAt(ctx, "#ffb85e", cx, cy - 1.7 * u, 6 * u, 0.35);
    };

    // Rain falling outside and drops running down the glass, clipped to the glass.
    LIVE.ghRain = {
      init(p, S, rnd) {
        const st = { s: [], d: [], rnd };
        for (let i = 0; i < (p.n || 140); i++)
          st.s.push([rnd(), rnd(), 0.6 + 0.8 * rnd()]);
        for (let i = 0; i < (p.runs || 14); i++)
          st.d.push([rnd(), rnd() * GH.sill, 0.3 + 0.7 * rnd(), rnd() * 8]);
        return st;
      },
      draw(ctx, W, H, p, st, t, dt) {
        const { w, h, u, ox } = frame(W, H);
        ctx.save();
        ctx.translate(ox, 0);
        ctx.beginPath();
        ctx.rect(-0.1 * w, 0, 1.2 * w, GH.sill * h);
        ctx.clip();
        ctx.strokeStyle = rgba("#b9cbd8", 0.22);
        ctx.lineWidth = 0.12 * u;
        ctx.beginPath();
        for (const s of st.s) {
          s[1] += dt * 0.9 * s[2];
          if (s[1] > 1) s[1] -= 1.1;
          const x = (-0.05 + 1.1 * s[0]) * w,
            y = s[1] * GH.sill * h,
            l = 2.6 * u * s[2];
          ctx.moveTo(x, y);
          ctx.lineTo(x - 0.25 * l, y + l);
        }
        ctx.stroke();
        // Running drops: they wait, then slide, leaving a faint trail.
        for (const d of st.d) {
          d[3] -= dt;
          if (d[3] < 0) d[1] += dt * 0.025 * d[2];
          if (d[1] > GH.sill) {
            d[0] = st.rnd();
            d[1] = st.rnd() * 0.3;
            d[3] = 2 + 8 * st.rnd();
          }
          const x = d[0] * w,
            y = d[1] * h,
            r = 0.35 * u * (0.7 + 0.5 * d[2]);
          ctx.strokeStyle = rgba("#dbe8f2", 0.12);
          ctx.lineWidth = 0.4 * r;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y - 5 * u * d[2]);
          ctx.stroke();
          ctx.fillStyle = rgba("#0e1820", 0.35);
          ctx.beginPath();
          ctx.ellipse(x, y, r, 1.2 * r, 0, 0, TAU);
          ctx.fill();
          ctx.fillStyle = rgba("#ffe7c0", 0.5);
          ctx.beginPath();
          ctx.arc(x - 0.3 * r, y - 0.35 * r, 0.32 * r, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      },
    };

    // The glass: still drops, a faint lamp reflection, then the white glazing bars and the gable.
    BAKE.ghGlass = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H),
        sill = GH.sill * h,
        eave = GH.eave * h;
      for (let i = 0; i < 520; i++) {
        const x = (-0.05 + 1.1 * rnd()) * w,
          y = rnd() * sill,
          r = (0.1 + 0.28 * rnd() * rnd()) * u;
        ctx.fillStyle = rgba("#0e1820", 0.28);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = rgba("#e8f0f6", 0.35);
        ctx.beginPath();
        ctx.arc(x - 0.3 * r, y - 0.3 * r, 0.35 * r, 0, TAU);
        ctx.fill();
      }
      // The lamp seen again in the glass, soft.
      glowAt(ctx, "#ffcf8a", (GH.lampX + 0.12) * w, (GH.lampY - 0.02) * h, 9 * u, 0.18);
      // Glazing bars: painted white iron, lit on the lamp side.
      const bar = (x0, y0, x1, y1, t) => {
        ctx.lineCap = "round";
        ctx.strokeStyle = "#1d2426";
        ctx.lineWidth = t + 0.25 * u;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.strokeStyle = "#7d8a86";
        ctx.lineWidth = t;
        ctx.stroke();
        const mx = (x0 + x1) / 2,
          my = (y0 + y1) / 2,
          dl = Math.hypot(mx - GH.lampX * w, my - GH.lampY * h),
          k = Math.max(0, 1 - dl / (0.5 * w));
        if (k > 0) {
          ctx.strokeStyle = rgba("#ffe2b8", 0.9 * k);
          ctx.lineWidth = 0.55 * t;
          ctx.stroke();
        }
      };
      // Uprights and transoms.
      for (let i = 0; i <= 10; i++) {
        const x = (i / 10) * w;
        bar(x, -0.02 * h, x, sill, i % 5 === 0 ? 1.1 * u : 0.6 * u);
      }
      for (const y of [eave, 0.4 * h]) bar(-0.1 * w, y, 1.1 * w, y, 0.75 * u);
      // Roof: rafters running up from the eave towards the ridge, seen from inside.
      for (let i = -2; i <= 12; i++) {
        const x = (i / 10) * w;
        bar(x, eave, 0.5 * w + (x - 0.5 * w) * 0.45, -0.02 * h, 0.5 * u);
      }
      // A dark wooden ridge beam crossing the top.
      ctx.fillStyle = lin(ctx, 0, 0, 0, 2.6 * u, [
        [0, "#20170f"],
        [1, "#3b2a1c"],
      ]);
      ctx.fillRect(-0.1 * w, 0, 1.2 * w, 2.6 * u);
    };

    // A low brick wall under the glass, the potting bench in front of it and the stone floor.
    BAKE.ghBench = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H),
        sill = GH.sill * h,
        by = GH.bench * h,
        fy = GH.floor * h,
        lx = GH.lampX * w;
      // Brick wall.
      ctx.fillStyle = lin(ctx, 0, sill, 0, fy, [
        [0, "#5a3a2c"],
        [1, "#2b1b15"],
      ]);
      ctx.fillRect(-0.1 * w, sill, 1.2 * w, fy - sill);
      for (let y = sill + 0.8 * u, r = 0; y < fy; y += 1.7 * u, r++)
        for (let x = -0.1 * w + (r % 2) * 2.2 * u; x < 1.1 * w; x += 4.4 * u) {
          ctx.fillStyle = rgba(
            rnd() < 0.5 ? "#7a4a35" : "#5e3829",
            0.35 + 0.3 * rnd(),
          );
          ctx.fillRect(x + 0.15 * u, y, 4.1 * u, 1.45 * u);
        }
      ctx.beginPath();
      ctx.rect(-0.1 * w, sill, 1.2 * w, fy - sill);
      texture(ctx, 0.25, u / 6);
      // Capping stone on the wall, wet-looking, lit.
      ctx.fillStyle = lin(ctx, 0, sill - 0.6 * u, 0, sill + 1.2 * u, [
        [0, "#a99a86"],
        [1, "#5e5245"],
      ]);
      ctx.fillRect(-0.1 * w, sill - 0.6 * u, 1.2 * w, 1.8 * u);
      // Floor: worn stone flags.
      ctx.fillStyle = lin(ctx, 0, fy, 0, h, [
        [0, "#3f3a33"],
        [1, "#1e1b18"],
      ]);
      ctx.fillRect(-0.1 * w, fy, 1.2 * w, h - fy);
      ctx.strokeStyle = rgba("#000", 0.35);
      ctx.lineWidth = 0.15 * u;
      for (let y = fy + 3 * u, g = 3 * u; y < h; y += g, g *= 1.4) {
        ctx.beginPath();
        ctx.moveTo(-0.1 * w, y);
        ctx.lineTo(1.1 * w, y);
        ctx.stroke();
      }
      for (let i = -12; i < 26; i++) {
        const x = 0.5 * w + i * 9 * u;
        ctx.beginPath();
        ctx.moveTo(x, fy);
        ctx.lineTo(0.5 * w + (x - 0.5 * w) * 1.7, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.rect(-0.1 * w, fy, 1.2 * w, h - fy);
      texture(ctx, 0.25, u / 6);
      // Bench: a thick wooden top on square legs, with a lower shelf.
      const x0 = 0.1 * w,
        x1 = 0.9 * w,
        th = 1.8 * u;
      ctx.fillStyle = rgba("#000", 0.35);
      ctx.fillRect(x0 + 1 * u, by + th, x1 - x0 - 2 * u, 2.5 * u);
      for (const x of [x0 + 2 * u, 0.5 * w - 1 * u, x1 - 4 * u]) {
        ctx.fillStyle = lin(ctx, x, 0, x + 2 * u, 0, [
          [0, "#4e3424"],
          [1, "#2c1d14"],
        ]);
        ctx.fillRect(x, by + th, 2 * u, fy - by - th + 0.6 * u);
      }
      ctx.fillStyle = lin(ctx, 0, by + 0.13 * h, 0, by + 0.13 * h + 1.4 * u, [
        [0, "#6b4a33"],
        [1, "#3b281b"],
      ]);
      ctx.fillRect(x0, by + 0.13 * h, x1 - x0, 1.4 * u);
      // Bench top: lit from the lamp above.
      ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [
        [0, "#5a3d29"],
        [(lx - x0) / (x1 - x0), "#9a7050"],
        [1, "#4f3624"],
      ]);
      ctx.fillRect(x0, by - 0.4 * u, x1 - x0, th + 0.4 * u);
      ctx.fillStyle = rgba("#ffdcaa", 0.35);
      ctx.fillRect(x0, by - 0.4 * u, x1 - x0, 0.3 * u);
      ctx.strokeStyle = rgba("#2a1a10", 0.4);
      ctx.lineWidth = 0.1 * u;
      for (let x = x0 + 6 * u; x < x1; x += 6 * u + 3 * u * rnd()) {
        ctx.beginPath();
        ctx.moveTo(x, by - 0.4 * u);
        ctx.lineTo(x, by + th);
        ctx.stroke();
      }
      // Pots on the low shelf, in shade.
      for (let x = x0 + 5 * u; x < x1 - 6 * u; x += 5.5 * u + 4 * u * rnd()) {
        const r = (1.4 + 0.8 * rnd()) * u,
          y = by + 0.13 * h;
        if (Math.abs(x - 0.5 * w) < 3 * u) continue;
        ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [
          [0, "#6e3a25"],
          [1, "#3c1f14"],
        ]);
        ctx.beginPath();
        ctx.moveTo(x - r, y - 2 * r);
        ctx.lineTo(x + r, y - 2 * r);
        ctx.lineTo(x + 0.75 * r, y);
        ctx.lineTo(x - 0.75 * r, y);
        ctx.fill();
        ctx.fillStyle = "#4a2618";
        ctx.fillRect(x - 1.05 * r, y - 2.15 * r, 2.1 * r, 0.4 * r);
      }
      // Light pool on the bench and the floor below.
      pool(ctx, lx, by + 0.4 * u, 0.3 * w, 0.09, "#ffcf8a", 0.55);
      pool(ctx, lx, fy + 4 * u, 0.32 * w, 0.12, "#ffcf8a", 0.22);
      glowAt(ctx, "#ffcf8a", lx, sill + 4 * u, 0.28 * w, 0.26);
    };

    // A terracotta pot with a plant: kind "seedling", "succulent", "fern", "trail" or "tall".
    function potPlant(ctx, x, y, r, kind, rnd, u, lx, ly) {
      ctx.fillStyle = rgba("#000", 0.3);
      ctx.beginPath();
      ctx.ellipse(x + 0.2 * r, y, 1.3 * r, 0.25 * r, 0, 0, TAU);
      ctx.fill();
      const pot = () => {
        ctx.beginPath();
        ctx.moveTo(x - r, y - 1.7 * r);
        ctx.lineTo(x + r, y - 1.7 * r);
        ctx.lineTo(x + 0.74 * r, y);
        ctx.lineTo(x - 0.74 * r, y);
        ctx.closePath();
      };
      const lit = x < lx ? 1 : 0;
      pot();
      ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, lit
        ? [
            [0, "#8a4a2e"],
            [0.7, "#c27448"],
            [1, "#d98b5a"],
          ]
        : [
            [0, "#d98b5a"],
            [0.3, "#c27448"],
            [1, "#7a4029"],
          ]);
      ctx.fill();
      ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [
        [0, "#a65a37"],
        [lit ? 0.85 : 0.15, "#e9a274"],
        [1, "#a65a37"],
      ]);
      rr(ctx, x - 1.12 * r, y - 2.05 * r, 2.24 * r, 0.5 * r, 0.12 * r);
      ctx.fill();
      ctx.fillStyle = "#2b1d14";
      ctx.beginPath();
      ctx.ellipse(x, y - 2.02 * r, 0.95 * r, 0.16 * r, 0, 0, TAU);
      ctx.fill();
      const top = y - 2.05 * r,
        o = { lx, ly };
      if (kind === "seedling") {
        for (let i = 0; i < 5; i++) {
          const sx = x + (i - 2) * 0.35 * r,
            sh = (0.8 + 0.8 * rnd()) * r;
          ctx.strokeStyle = "#6d8f4a";
          ctx.lineWidth = 0.08 * r;
          ctx.beginPath();
          ctx.moveTo(sx, top);
          ctx.lineTo(sx, top - sh);
          ctx.stroke();
          leaf(ctx, sx, top - sh, -2.4, 0.5 * r, 0.18 * r, "#7fa052", { ...o, vein: false });
          leaf(ctx, sx, top - sh, -0.7, 0.5 * r, 0.18 * r, "#8cae5c", { ...o, vein: false });
        }
      } else if (kind === "succulent") {
        for (let i = 0; i < 9; i++) {
          const a = -Math.PI / 2 + (i - 4) * 0.36;
          leaf(ctx, x, top + 0.1 * r, a, (1.1 - 0.06 * Math.abs(i - 4)) * r, 0.32 * r, "#7ea08f", {
            ...o,
            lit: "#cde0c8",
          });
        }
      } else if (kind === "fern") {
        for (let i = 0; i < 7; i++) {
          const a = -Math.PI / 2 + (i - 3) * 0.42;
          frond(ctx, x, top, a, (3 + 1.2 * rnd()) * r, (i - 3) * 0.03, "#3f6b3a", "#6f9a52", rnd);
        }
      } else if (kind === "tall") {
        // A fiddle-leaf fig: a stem with broad leaves up its length.
        ctx.strokeStyle = "#4b3a2a";
        ctx.lineWidth = 0.18 * r;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.quadraticCurveTo(x - 0.4 * r, top - 4 * r, x + 0.2 * r, top - 8 * r);
        ctx.stroke();
        for (let i = 0; i < 11; i++) {
          const t = i / 10,
            sx = x - 0.25 * r * Math.sin(Math.PI * t) + 0.2 * r * t,
            sy = top - (1.2 + 7 * t) * r,
            s = i % 2 ? 1 : -1;
          leaf(ctx, sx, sy, -Math.PI / 2 + s * (0.9 - 0.4 * t), (1.9 - 0.6 * t) * r, 0.75 * r, i % 3 ? "#3d5f34" : "#4a6e3c", {
            ...o,
            bend: 0.08 * s,
          });
        }
      } else if (kind === "trail") {
        for (let i = 0; i < 6; i++) {
          let px = x + (i - 2.5) * 0.3 * r,
            py = top;
          const dir = i < 3 ? -1 : 1,
            n = 5 + ((rnd() * 5) | 0);
          for (let k = 0; k < n; k++) {
            px += dir * 0.25 * r;
            py += 0.45 * r;
            leaf(ctx, px, py, Math.PI / 2 + dir * 0.6, 0.55 * r, 0.3 * r, k % 2 ? "#4f7a3e" : "#5f8a48", {
              ...o,
              vein: false,
            });
          }
        }
      }
    }

    // Things on the bench: pots, a seed tray and a watering can.
    BAKE.ghPots = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H),
        by = GH.bench * h,
        lx = GH.lampX * w,
        ly = GH.lampY * h;
      // Seed tray.
      const tx = 0.66 * w;
      ctx.fillStyle = "#2b2622";
      ctx.fillRect(tx, by - 1.6 * u, 10 * u, 1.6 * u);
      for (let i = 0; i < 10; i++) {
        const sx = tx + (0.6 + i) * u;
        ctx.strokeStyle = "#7fa052";
        ctx.lineWidth = 0.12 * u;
        ctx.beginPath();
        ctx.moveTo(sx, by - 1.6 * u);
        ctx.lineTo(sx + 0.1 * u, by - 2.6 * u);
        ctx.stroke();
        leaf(ctx, sx + 0.1 * u, by - 2.6 * u, -2.5, 0.7 * u, 0.25 * u, "#8db35e", { lx, ly, vein: false });
        leaf(ctx, sx + 0.1 * u, by - 2.6 * u, -0.6, 0.7 * u, 0.25 * u, "#9cc06a", { lx, ly, vein: false });
      }
      // Watering can, a quiet silhouette with a lit rim.
      const cx = 0.8 * w,
        cy = by;
      ctx.fillStyle = lin(ctx, cx - 3 * u, 0, cx + 3 * u, 0, [
        [0, "#8c9a93"],
        [1, "#4c5752"],
      ]);
      rr(ctx, cx - 3 * u, cy - 5 * u, 6 * u, 5 * u, 0.8 * u);
      ctx.fill();
      ctx.strokeStyle = "#56625c";
      ctx.lineWidth = 0.6 * u;
      ctx.beginPath();
      ctx.moveTo(cx - 2.5 * u, cy - 2 * u);
      ctx.lineTo(cx - 6.5 * u, cy - 6.5 * u);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 0.5 * u, cy - 5.6 * u, 2.2 * u, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = rgba("#ffe2b8", 0.45);
      ctx.fillRect(cx - 3 * u, cy - 5 * u, 0.5 * u, 4.4 * u);
      // A big palm in a floor pot, its fronds reaching up against the glass.
      {
        const px = 0.88 * w,
          py = GH.floor * h + 3 * u;
        for (let i = 0; i < 9; i++) {
          const a = -Math.PI / 2 + (i - 4) * 0.3 + (rnd() - 0.5) * 0.1;
          frond(ctx, px, py - 7 * u, a, (15 + 7 * rnd()) * u, (i - 4) * 0.012, "#24402a", "#4b7340", rnd);
        }
        potPlant(ctx, px, py, 3.6 * u, "none", rnd, u, lx, ly);
      }
      // Pots: big to small, the lamp's side lit.
      for (const [x, r, k] of [
        [0.2, 3.2, "tall"],
        [0.31, 2.2, "fern"],
        [0.42, 1.5, "succulent"],
        [0.5, 1.6, "seedling"],
        [0.56, 2.4, "trail"],
        [0.92, 2.6, "fern"],
      ])
        potPlant(ctx, x * w, by, r * u, k, rnd, u, lx, ly);
    };

    // The hanging lamp: a cord from the ridge, a green enamel shade, a bright bulb, and its light.
    BAKE.ghLamp = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H),
        x = GH.lampX * w,
        y = GH.lampY * h;
      ctx.strokeStyle = "#151515";
      ctx.lineWidth = 0.22 * u;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, y - 3.4 * u);
      ctx.stroke();
      // Cone of light under the shade.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, 0, y, 0, GH.bench * h, [
        [0, "#ffd9a0", 0.22],
        [1, "#ffd9a0", 0.03],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 3.6 * u, y);
      ctx.lineTo(x + 3.6 * u, y);
      ctx.lineTo(x + 0.17 * w, GH.bench * h);
      ctx.lineTo(x - 0.17 * w, GH.bench * h);
      ctx.fill();
      ctx.restore();
      glowAt(ctx, "#ffc879", x, y + 0.6 * u, 0.32 * w, 0.32);
      glowAt(ctx, "#ffe2b0", x, y + 0.6 * u, 9 * u, 0.7);
      // Shade.
      ctx.fillStyle = lin(ctx, x - 4 * u, 0, x + 4 * u, 0, [
        [0, "#1f3a30"],
        [0.4, "#3a6b56"],
        [1, "#16291f"],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 1 * u, y - 3.6 * u);
      ctx.lineTo(x + 1 * u, y - 3.6 * u);
      ctx.quadraticCurveTo(x + 1.6 * u, y - 1.6 * u, x + 4 * u, y);
      ctx.lineTo(x - 4 * u, y);
      ctx.quadraticCurveTo(x - 1.6 * u, y - 1.6 * u, x - 1 * u, y - 3.6 * u);
      ctx.fill();
      ctx.fillStyle = "#f3e7cc";
      ctx.beginPath();
      ctx.ellipse(x, y, 4 * u, 0.6 * u, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#fff6e2";
      ctx.beginPath();
      ctx.arc(x, y + 0.5 * u, 1.1 * u, 0, TAU);
      ctx.fill();
    };

    // The room falls into shadow away from the lamp.
    BAKE.ghShade = (ctx, W, H) => {
      const { w, h } = enter(ctx, W, H),
        x = GH.lampX * w,
        y = (GH.lampY + 0.25) * h;
      ctx.fillStyle = rad(ctx, x, y, 0, 0.75 * w, [
        [0, "#0b0f14", 0],
        [0.35, "#0b0f14", 0.12],
        [1, "#0b0f14", 0.62],
      ]);
      ctx.fillRect(-0.1 * w, 0, 1.2 * w, h);
    };

    // Big leaves close to us at the sides, and a hanging basket of fern: dark, with lamp-lit edges.
    BAKE.ghLeaves = (ctx, W, H, p, S, rnd) => {
      const { w, h, u } = enter(ctx, W, H),
        lx = GH.lampX * w,
        ly = GH.lampY * h;
      // Hanging basket on the left.
      const hx = 0.24 * w,
        hy = 0.2 * h;
      ctx.strokeStyle = rgba("#1a1410", 0.9);
      ctx.lineWidth = 0.15 * u;
      ctx.beginPath();
      ctx.moveTo(hx, 0);
      ctx.lineTo(hx - 3 * u, hy);
      ctx.moveTo(hx, 0);
      ctx.lineTo(hx + 3 * u, hy);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = Math.PI * (0.05 + 0.9 * (i / 11)) + (rnd() - 0.5) * 0.2;
        frond(ctx, hx + (i / 11 - 0.5) * 5 * u, hy + 1 * u, a, (9 + 7 * rnd()) * u, (a < Math.PI / 2 ? -1 : 1) * 0.045, "#2c4a2c", "#557a45", rnd);
      }
      ctx.fillStyle = lin(ctx, hx - 3.5 * u, 0, hx + 3.5 * u, 0, [
        [0, "#5a3a26"],
        [1, "#8a5a3a"],
      ]);
      ctx.beginPath();
      ctx.moveTo(hx - 3.6 * u, hy);
      ctx.lineTo(hx + 3.6 * u, hy);
      ctx.quadraticCurveTo(hx + 3.2 * u, hy + 3.6 * u, hx, hy + 3.8 * u);
      ctx.quadraticCurveTo(hx - 3.2 * u, hy + 3.6 * u, hx - 3.6 * u, hy);
      ctx.fill();
      // Left: monstera leaves from the bottom corner.
      const L = [
        [-0.02, 1.02, -0.95, 30, 12],
        [0.03, 1.04, -1.25, 34, 13],
        [-0.03, 0.96, -0.55, 26, 10],
        [0.08, 1.05, -1.5, 22, 9],
      ];
      for (const [x, y, a, l, wd] of L)
        leaf(ctx, x * w, y * h, a, l * u, wd * u, "#1f3a26", {
          lx,
          ly,
          lit: "#4e7a3f",
          cuts: 4,
          cutCol: "#14100c",
          bend: 0.1,
        });
      // Right: long banana leaves arching in.
      const R = [
        [1.03, 1.0, -2.2, 42, 7, -0.12],
        [1.05, 0.9, -2.6, 36, 6, -0.1],
        [1.0, 1.05, -2.0, 30, 6, 0.12],
        [1.06, 0.75, -2.9, 30, 5, -0.08],
      ];
      for (const [x, y, a, l, wd, b] of R)
        leaf(ctx, x * w, y * h, a, l * u, wd * u, "#1c3524", {
          lx,
          ly,
          lit: "#4a7340",
          bend: b,
        });
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      { lin, rad, rgba, texture, shade } = QH,
      { glowAt } = QH.R2,
      TAU = QH.TAU;

    // ---- Harbour at dawn ----
    // A hill town on a headland at the left: stacked houses, a church spire, a few windows still lit.
    // p.lx: where the sun is (fraction of the width), so walls facing it catch pink light.
    BAKE.hbTown = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        base = p.y * H,
        x1 = p.x1 * W,
        lx = (p.lx || 0.7) * W;
      // The hill.
      ctx.fillStyle = lin(ctx, 0, base - 9 * u, 0, base, [
        [0, "#8d7f9e"],
        [1, "#6f6888"],
      ]);
      ctx.beginPath();
      ctx.moveTo(-0.05 * W, base);
      ctx.lineTo(-0.05 * W, base - 8 * u);
      ctx.bezierCurveTo(0.1 * W, base - 11 * u, 0.22 * W, base - 7 * u, x1, base);
      ctx.fill();
      // Houses climbing the hill, back rows first.
      const hill = (x) => {
        const t = Math.min(1, Math.max(0, (x + 0.05 * W) / (x1 + 0.05 * W)));
        return base - (8 + 2.5 * Math.sin(Math.PI * t * 0.9)) * u * (1 - t * t * 0.9);
      };
      for (let row = 0; row < 3; row++)
        for (let x = -0.04 * W + row * 1.4 * u; x < x1 - 5 * u; x += (3.2 + 2.2 * rnd()) * u) {
          const hw = (2.4 + 1.6 * rnd()) * u,
            hh = (2.6 + 2 * rnd()) * u,
            gy = hill(x) + (row * 2.6 + 1.2) * u,
            col = ["#e8c4c0", "#d8b0b4", "#f0d2c0", "#c9a8b8", "#e2bcae"][(rnd() * 5) | 0],
            facing = x + hw / 2 < lx;
          ctx.fillStyle = shade(col, row * -0.08 - 0.12);
          ctx.fillRect(x, gy - hh, hw, hh);
          // Lit side of the house towards the sun.
          ctx.fillStyle = rgba("#ffd4b8", facing ? 0.35 : 0.1);
          ctx.fillRect(x + (facing ? hw * 0.6 : 0), gy - hh, hw * 0.4, hh);
          // Roof.
          ctx.fillStyle = shade("#8a5a64", -0.1 * row);
          ctx.beginPath();
          ctx.moveTo(x - 0.3 * u, gy - hh);
          ctx.lineTo(x + hw / 2, gy - hh - 1.2 * u);
          ctx.lineTo(x + hw + 0.3 * u, gy - hh);
          ctx.fill();
          // Windows: dark, a few still warm from the night.
          for (let wy = gy - hh + 0.9 * u; wy < gy - 0.8 * u; wy += 1.3 * u)
            for (let wx = x + 0.5 * u; wx < x + hw - 0.7 * u; wx += 1.1 * u) {
              const lit = rnd() < 0.12;
              ctx.fillStyle = lit ? "#ffd08a" : rgba("#4a3a50", 0.55);
              ctx.fillRect(wx, wy, 0.45 * u, 0.6 * u);
              if (lit) glowAt(ctx, "#ffc070", wx + 0.2 * u, wy + 0.3 * u, 1.4 * u, 0.35);
            }
        }
      // Church spire near the top.
      const sx = 0.11 * W,
        sy = hill(sx) - 1 * u;
      ctx.fillStyle = "#c9a8b4";
      ctx.fillRect(sx, sy - 9 * u, 2.2 * u, 9 * u);
      ctx.fillStyle = rgba("#ffd4b8", 0.35);
      ctx.fillRect(sx + 1.3 * u, sy - 9 * u, 0.9 * u, 9 * u);
      ctx.fillStyle = "#7d5866";
      ctx.beginPath();
      ctx.moveTo(sx - 0.3 * u, sy - 9 * u);
      ctx.lineTo(sx + 1.1 * u, sy - 15 * u);
      ctx.lineTo(sx + 2.5 * u, sy - 9 * u);
      ctx.fill();
      // Harbour wall along the water's edge.
      ctx.fillStyle = lin(ctx, 0, base - 1.4 * u, 0, base, [
        [0, "#a08f9e"],
        [1, "#6e6380"],
      ]);
      ctx.fillRect(-0.05 * W, base - 1.4 * u, x1 + 0.05 * W - 4 * u, 1.4 * u);
      // Morning haze over the town.
      ctx.fillStyle = lin(ctx, 0, base - 20 * u, 0, base, [
        [0, "#f4c4bc", 0],
        [1, "#f4c4bc", 0.3],
      ]);
      ctx.fillRect(-0.05 * W, base - 20 * u, x1 + 0.1 * W, 20 * u);
    };

    // A stone breakwater on the right with a small harbour light at its end.
    BAKE.hbPier = (ctx, W, H, p, S) => {
      const u = S.U,
        y = p.y * H,
        x0 = p.x0 * W;
      ctx.fillStyle = lin(ctx, 0, y - 1.6 * u, 0, y, [
        [0, "#9a8aa0"],
        [1, "#5e5878"],
      ]);
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x0 + 1 * u, y - 1.6 * u);
      ctx.lineTo(1.05 * W, y - 1.9 * u);
      ctx.lineTo(1.05 * W, y);
      ctx.fill();
      // The light: a slim white tower with a red band and a lamp still glowing.
      const lx = x0 + 3 * u;
      ctx.fillStyle = lin(ctx, lx, 0, lx + 1.8 * u, 0, [
        [0, "#fff2ea"],
        [1, "#c9b6c4"],
      ]);
      ctx.fillRect(lx, y - 9 * u, 1.8 * u, 7.6 * u);
      ctx.fillStyle = "#c2575a";
      ctx.fillRect(lx, y - 6 * u, 1.8 * u, 1.4 * u);
      ctx.fillStyle = "#5e4a58";
      ctx.fillRect(lx - 0.3 * u, y - 10.4 * u, 2.4 * u, 1.4 * u);
      ctx.beginPath();
      ctx.moveTo(lx - 0.4 * u, y - 10.4 * u);
      ctx.lineTo(lx + 0.9 * u, y - 11.6 * u);
      ctx.lineTo(lx + 2.2 * u, y - 10.4 * u);
      ctx.fill();
      ctx.fillStyle = "#ffe2a8";
      ctx.fillRect(lx + 0.4 * u, y - 10.1 * u, 1 * u, 0.8 * u);
      glowAt(ctx, "#ffcf8a", lx + 0.9 * u, y - 9.7 * u, 3.5 * u, 0.55);
    };

    // Moored boats: p.list = [[x, waterline y, size, kind, hull colour, facing]], kind "fish", "sail" or "row".
    BAKE.hbBoats = (ctx, W, H, p, S) => {
      const u = S.U,
        lx = (p.lx || 0.7) * W;
      for (const [fx, fy, sz, kind, hull, face] of p.list)
        for (const mirror of [1, 0]) {
        const x = fx * W,
          y = fy * H,
          k = sz * u,
          f = face || 1,
          L = kind === "row" ? 7 * k : kind === "sail" ? 11 * k : 12 * k,
          D = kind === "row" ? 1.1 * k : 1.8 * k,
          lit = x < lx ? 1 : -1;
        ctx.save();
        ctx.translate(x, y);
        if (mirror) {
          // The reflection: flipped, squashed a little, faint and tinted by the water.
          ctx.translate(0, 0.3 * D);
          ctx.scale(f, -0.85);
          ctx.globalAlpha = 0.32;
        } else ctx.scale(f, 1);
        // Hull: a curved sheer rising to the bow on the right.
        const hullPath = () => {
          ctx.beginPath();
          ctx.moveTo(-L / 2, -D * 0.95);
          ctx.quadraticCurveTo(0, -D * 0.8, L / 2 + 0.6 * k, -D * 1.35);
          ctx.quadraticCurveTo(L / 2 - 0.2 * k, 0.1 * D, L / 2 - 1.6 * k, 0.15 * D);
          ctx.lineTo(-L / 2 + 0.6 * k, 0.15 * D);
          ctx.quadraticCurveTo(-L / 2 - 0.1 * k, -0.2 * D, -L / 2, -D * 0.95);
          ctx.closePath();
        };
        hullPath();
        ctx.fillStyle = lin(ctx, 0, -D, 0, 0.2 * D, [
          [0, shade(hull, 0.15)],
          [1, shade(hull, -0.35)],
        ]);
        ctx.fill();
        // White sheer stripe, then a pink sky sheen on the side facing the sun.
        ctx.save();
        hullPath();
        ctx.clip();
        ctx.fillStyle = "#f4ece6";
        ctx.fillRect(-L, -D * 1.6, 2 * L, 0.32 * D + D * 0.6);
        ctx.fillStyle = lin(ctx, -L / 2, 0, L / 2, 0, [
          [0, "#ffd0c0", lit * f > 0 ? 0 : 0.25],
          [1, "#ffd0c0", lit * f > 0 ? 0.25 : 0],
        ]);
        ctx.fillRect(-L, -2 * D, 2 * L, 3 * D);
        ctx.restore();
        if (kind === "fish") {
          // Wheelhouse and a short mast with a lamp.
          const cx = -0.15 * L;
          ctx.fillStyle = lin(ctx, cx, 0, cx + 3.6 * k, 0, [
            [0, "#efe6e2"],
            [1, "#c8b9c4"],
          ]);
          ctx.fillRect(cx, -D * 0.9 - 3 * k, 3.6 * k, 3 * k);
          ctx.fillStyle = "#4a4660";
          ctx.fillRect(cx + 0.5 * k, -D * 0.9 - 2.4 * k, 2.6 * k, 1 * k);
          ctx.fillStyle = "#7d3b3e";
          ctx.fillRect(cx - 0.3 * k, -D * 0.9 - 3.4 * k, 4.2 * k, 0.5 * k);
          ctx.strokeStyle = "#3e3a52";
          ctx.lineWidth = 0.28 * k;
          ctx.beginPath();
          ctx.moveTo(0.25 * L, -D);
          ctx.lineTo(0.25 * L, -D - 7 * k);
          ctx.moveTo(0.25 * L, -D - 6.5 * k);
          ctx.lineTo(-0.4 * L, -D - 0.5 * k);
          ctx.stroke();
          glowAt(ctx, "#ffe2b0", 0.25 * L * f, -D - 7.2 * k, 1.6 * k, 0.6);
          ctx.fillStyle = "#fff1d0";
          ctx.fillRect(0.25 * L - 0.25 * k, -D - 7.4 * k, 0.5 * k, 0.5 * k);
        } else if (kind === "sail") {
          // Tall mast, boom with the sail furled on it, a small cabin.
          ctx.fillStyle = "#e8dfe0";
          ctx.fillRect(-0.25 * L, -D * 0.9 - 1.3 * k, 0.4 * L, 1.3 * k);
          ctx.strokeStyle = "#3e3a52";
          ctx.lineWidth = 0.22 * k;
          ctx.beginPath();
          ctx.moveTo(0, -D);
          ctx.lineTo(0, -D - 16 * k);
          ctx.moveTo(0, -D - 16 * k);
          ctx.lineTo(0.48 * L, -D * 1.2);
          ctx.moveTo(0, -D - 16 * k);
          ctx.lineTo(-0.48 * L, -D);
          ctx.stroke();
          ctx.strokeStyle = "#f2ebe6";
          ctx.lineWidth = 0.75 * k;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(0.2 * k, -D - 2.6 * k);
          ctx.lineTo(-0.36 * L, -D - 2.2 * k);
          ctx.stroke();
        } else {
          ctx.strokeStyle = rgba("#3e3a52", 0.8);
          ctx.lineWidth = 0.3 * k;
          ctx.beginPath();
          ctx.moveTo(-0.1 * L, -D * 0.9);
          ctx.lineTo(-0.1 * L, -D * 0.45);
          ctx.stroke();
        }
        ctx.restore();
        if (!mirror) {
          // A thin dark line where the hull meets the water.
          ctx.fillStyle = rgba("#3a3558", 0.4);
          ctx.beginPath();
          ctx.ellipse(x, y + 0.2 * D, 0.5 * L, 0.18 * D, 0, 0, TAU);
          ctx.fill();
        }
      }
    };

    // A wooden jetty coming in from the bottom left: planks in perspective, posts, a coiled rope and a lantern.
    BAKE.hbJetty = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        // Near edge at the bottom, far end out on the water.
        nl = -0.08 * W,
        nr = 0.3 * W,
        fl = 0.06 * W,
        fr = 0.17 * W,
        ny = 1.02 * H,
        fy = 0.72 * H;
      // Posts under the deck, reflected darkly.
      for (let i = 0; i <= 4; i++) {
        const t = i / 4,
          y = ny + (fy - ny) * t,
          s = 1 - 0.6 * t;
        for (const side of [0, 1]) {
          const x = side ? nr + (fr - nr) * t : nl + (fl - nl) * t;
          ctx.fillStyle = "#2b2236";
          ctx.fillRect(x - 0.9 * u * s, y - 1 * u * s, 1.8 * u * s, 9 * u * s);
          ctx.fillStyle = rgba("#2b2236", 0.35);
          ctx.fillRect(x - 0.9 * u * s, y + 8 * u * s, 1.8 * u * s, 6 * u * s);
        }
      }
      // The deck's side beam, in shade, gives it thickness.
      ctx.fillStyle = "#3a2a3a";
      ctx.beginPath();
      ctx.moveTo(fr, fy);
      ctx.lineTo(nr, ny);
      ctx.lineTo(nr, ny + 3 * u);
      ctx.lineTo(fr, fy + 1.2 * u);
      ctx.fill();
      // Deck.
      ctx.fillStyle = lin(ctx, 0, fy, 0, ny, [
        [0, "#8f6f72"],
        [1, "#5a4350"],
      ]);
      ctx.beginPath();
      ctx.moveTo(nl, ny);
      ctx.lineTo(fl, fy);
      ctx.lineTo(fr, fy);
      ctx.lineTo(nr, ny);
      ctx.fill();
      ctx.save();
      ctx.clip();
      // Planks: lines across, closer together with distance, some lit pink by the dawn.
      for (let t = 0, y = ny; y > fy; t++) {
        const g = (1.4 + 3.2 * ((y - fy) / (ny - fy))) * u;
        ctx.fillStyle = rgba("#2a1f2c", 0.45);
        ctx.fillRect(-0.1 * W, y - 0.14 * g, 0.5 * W, 0.14 * g);
        if (rnd() < 0.4) {
          ctx.fillStyle = rgba("#ffcfbf", 0.12);
          ctx.fillRect(-0.1 * W, y - g, 0.5 * W, 0.86 * g);
        }
        y -= g;
      }
      ctx.beginPath();
      ctx.rect(-0.1 * W, fy, 0.5 * W, ny - fy);
      texture(ctx, 0.25, u / 6);
      // The dawn catches the right edge.
      ctx.fillStyle = lin(ctx, fr - 4 * u, 0, nr, 0, [
        [0, "#ffc8b4", 0],
        [1, "#ffc8b4", 0.25],
      ]);
      ctx.fillRect(0, fy, W, ny - fy);
      ctx.restore();
      ctx.strokeStyle = rgba("#ffd8c8", 0.55);
      ctx.lineWidth = 0.3 * u;
      ctx.beginPath();
      ctx.moveTo(fr, fy);
      ctx.lineTo(nr, ny);
      ctx.stroke();
      // Bollard posts sticking up, with a rope looped round the nearest.
      for (const [t, side] of [
        [0.15, 1],
        [0.62, 1],
        [0.9, 0],
      ]) {
        const s = 1 - 0.6 * t,
          y = ny + (fy - ny) * t,
          x = side ? nr + (fr - nr) * t - 1.4 * u * s : nl + (fl - nl) * t + 1.4 * u * s;
        ctx.fillStyle = lin(ctx, x - 1 * u * s, 0, x + 1 * u * s, 0, [
          [0, "#3b2c36"],
          [1, "#7a5a60"],
        ]);
        ctx.fillRect(x - 1 * u * s, y - 7 * u * s, 2 * u * s, 7 * u * s);
        ctx.fillStyle = "#9a7a78";
        ctx.beginPath();
        ctx.ellipse(x, y - 7 * u * s, 1 * u * s, 0.35 * u * s, 0, 0, TAU);
        ctx.fill();
      }
      // A rope from the near bollard trailing to the water.
      ctx.strokeStyle = "#c9b08a";
      ctx.lineWidth = 0.35 * u;
      ctx.beginPath();
      const bx = nr + (fr - nr) * 0.15 - 1.4 * u * 0.91,
        by = ny + (fy - ny) * 0.15 - 4 * u;
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + 6 * u, by + 5 * u, bx + 12 * u, by + 1 * u);
      ctx.stroke();
      // A lantern on the far post, still lit.
      const lt = 0.9,
        ls = 1 - 0.6 * lt,
        lxx = nl + (fl - nl) * lt + 1.4 * u * ls,
        lyy = ny + (fy - ny) * lt - 7 * u * ls;
      ctx.fillStyle = "#2b2236";
      ctx.fillRect(lxx - 0.15 * u, lyy - 4 * u, 0.3 * u, 4 * u);
      ctx.fillStyle = "#ffe0a0";
      ctx.fillRect(lxx - 0.6 * u, lyy - 5.2 * u, 1.2 * u, 1.4 * u);
      glowAt(ctx, "#ffc070", lxx, lyy - 4.5 * u, 5 * u, 0.6);
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      LIVE = QH.LIVE,
      { lin, rad, rgba, texture, shade } = QH,
      { glowAt, pool } = QH.R2,
      TAU = QH.TAU;

    // ---- Hot spring at night ----
    const WARM = "#ffb66a";
    // The pool's size: wide on screens, and never wider than about the height on tall phones.
    const poolSize = (W, H, p) => {
      const rx = Math.min(p.rx * W, 0.62 * H);
      return [rx, Math.min(p.ry * H, 0.34 * rx)];
    };

    // A rounded rock: dark body lit from the moon (top left) and warmed on the side facing the lantern
    // (lx, ly), with an optional snow cap.
    function rock(ctx, x, y, rw, rh, col, lx, ly, snow, rnd) {
      const pts = [],
        n = 9,
        tilt = (rnd() - 0.5) * 0.35;
      for (let i = 0; i < n; i++) {
        const a = Math.PI + (i / (n - 1)) * Math.PI,
          j = 0.82 + 0.3 * rnd();
        pts.push([x + Math.cos(a) * rw * j, y + Math.sin(a) * rh * j * (1 + tilt * Math.cos(a))]);
      }
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(x - rw, y);
        for (let i = 0; i < n - 1; i++) {
          const [ax, ay] = pts[i],
            [bx, by] = pts[i + 1];
          ctx.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
        }
        ctx.lineTo(x + rw, y);
        ctx.quadraticCurveTo(x, y + 0.3 * rh, x - rw, y);
        ctx.closePath();
      };
      // Contact shadow.
      ctx.save();
      ctx.translate(x, y + 0.08 * rh);
      ctx.scale(1, 0.22);
      ctx.fillStyle = rad(ctx, 0, 0, 0, 1.3 * rw, [
        [0, "#05070e", 0.5],
        [1, "#05070e", 0],
      ]);
      ctx.fillRect(-1.3 * rw, -1.3 * rw, 2.6 * rw, 2.6 * rw);
      ctx.restore();
      path();
      ctx.fillStyle = lin(ctx, x - rw, y - rh, x + 0.6 * rw, y, [
        [0, shade(col, 0.22)],
        [0.55, col],
        [1, shade(col, -0.4)],
      ]);
      ctx.fill();
      ctx.save();
      path();
      ctx.clip();
      texture(ctx, 0.35, rw / 50);
      // Warm lamplight on the face that looks at the lantern, fading with distance.
      const dx = lx - x,
        dy = ly - y,
        dl = Math.hypot(dx, dy) || 1,
        k = Math.max(0, 1 - dl / (p_reach * rw + 1));
      if (k > 0) {
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = rad(ctx, x + (dx / dl) * rw, y - 0.3 * rh, 0, 1.5 * rw, [
          [0, WARM, 0.42 * k],
          [1, WARM, 0],
        ]);
        ctx.fillRect(x - 2 * rw, y - 2 * rh, 4 * rw, 3 * rh);
        ctx.globalCompositeOperation = "source-over";
      }
      if (snow) {
        const cap = 0.25 + 0.2 * rnd();
        ctx.fillStyle = lin(ctx, 0, y - rh, 0, y - (1 - cap - 0.2) * rh, [
          [0, "#eef2fb"],
          [0.7, "#c3cce4"],
          [1, "#8e9aba"],
        ]);
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1] - 0.05 * rh);
        for (let i = 0; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1] - 0.06 * rh);
        for (let i = n - 1; i >= 0; i--) {
          const [px, py] = pts[i],
            e = Math.sin((i / (n - 1)) * Math.PI);
          ctx.lineTo(px, py + (cap * e + 0.06 * Math.sin(i * 2.3)) * rh * 1.4);
        }
        ctx.fill();
        if (k > 0) {
          ctx.globalCompositeOperation = "screen";
          ctx.fillStyle = rad(ctx, x + (dx / dl) * rw, y - rh, 0, 1.4 * rw, [
            [0, WARM, 0.32 * k],
            [1, WARM, 0],
          ]);
          ctx.fillRect(x - 2 * rw, y - 2 * rh, 4 * rw, 3 * rh);
          ctx.globalCompositeOperation = "source-over";
        }
      }
      ctx.restore();
    }
    let p_reach = 9;
    QH.R2.rock = rock;

    // The pool. Order, back to front: far rim rocks, water (milky blue-green, the lantern and the moon
    // reflected as soft blurred columns, a few ripple glints), a low steam blanket, near rim rocks.
    BAKE.hsPool = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        cx = p.x * W,
        cy = p.y * H,
        [rx, ry] = poolSize(W, H, p),
        lx = p.lx * W,
        ly = p.ly * H;
      p_reach = 6;
      // An irregular, natural rim.
      const edge = [],
        m = 64,
        ph = [rnd() * TAU, rnd() * TAU];
      for (let i = 0; i < m; i++) {
        const a = (i / m) * TAU,
          k = 1 + 0.06 * Math.sin(3 * a + ph[0]) + 0.04 * Math.sin(5 * a + ph[1]);
        edge.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
      }
      const at = (a) => edge[((Math.round((a / TAU) * m) % m) + m) % m];
      // Snow lying around the pool, brighter towards the light.
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = rad(ctx, 0, 0, 0.8 * rx, 1.6 * rx, [
        [0, "#7d8ab4", 0.5],
        [1, "#7d8ab4", 0],
      ]);
      ctx.fillRect(-1.6 * rx, -1.6 * rx, 3.2 * rx, 3.2 * rx);
      ctx.restore();
      // Far rim: smaller rocks, packed, on the back half.
      for (let a = Math.PI * 1.02; a < Math.PI * 1.98; ) {
        const r = (1.6 + 1.6 * rnd()) * u,
          [x, y] = at(a);
        rock(ctx, x, y + 0.3 * r, r * 1.3, r * 0.85, "#3c4258", lx, ly, rnd() < 0.85, rnd);
        a += (1.8 * r) / Math.hypot(rx * Math.sin(a), ry * Math.cos(a) + 1);
      }
      // Water, drawn on its own canvas so the reflections can be softened.
      const c = QH.cv(W, H),
        g = c.getContext("2d");
      g.beginPath();
      edge.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.save();
      g.clip();
      g.fillStyle = lin(g, 0, cy - ry, 0, cy + ry, [
        [0, "#3d6474"],
        [0.25, "#1f4250"],
        [1, "#0d1e28"],
      ]);
      g.fillRect(cx - 1.2 * rx, cy - 1.2 * ry, 2.4 * rx, 2.4 * ry);
      // Milky water lit from inside by the steam.
      g.fillStyle = rad(g, cx - 0.1 * rx, cy - 0.2 * ry, 0, 0.9 * rx, [
        [0, "#5fa3a4", 0.32],
        [1, "#5fa3a4", 0],
      ]);
      g.fillRect(cx - 1.2 * rx, cy - 1.2 * ry, 2.4 * rx, 2.4 * ry);
      // Reflected columns: the lantern (warm) and the moon (cool).
      for (const [x, y0, col, a, w] of [
        [lx, cy - 0.8 * ry, WARM, 0.9, 2.8 * u],
        [p.mx * W, cy - 0.85 * ry, "#dfe6ff", 0.5, 3.2 * u],
      ]) {
        g.save();
        g.translate(x, y0);
        g.scale(1, 5);
        g.fillStyle = rad(g, 0, 0, 0, w, [
          [0, col, a],
          [0.4, col, a * 0.4],
          [1, col, 0],
        ]);
        g.fillRect(-w, -w, 2 * w, 2 * w);
        g.restore();
        // Broken by ripples into short bright dashes.
        for (let y = y0 - 0.1 * ry; y < y0 + 1.3 * ry; y += (0.7 + 0.5 * rnd()) * u) {
          const t = (y - y0) / (1.3 * ry),
            ww = w * (0.4 + 1.2 * t) * (0.5 + rnd());
          g.fillStyle = rgba(col, a * 0.8 * (1 - t));
          g.fillRect(x - ww / 2 + (rnd() - 0.5) * 2 * u, y, ww, 0.28 * u);
        }
      }
      g.restore();
      ctx.drawImage(QH.blurred(c, 0.35 * u), 0, 0);
      // A thin sharp line of light where the far rim meets the water, and a few glints.
      ctx.save();
      ctx.beginPath();
      edge.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.clip();
      ctx.strokeStyle = rgba("#bfe0e4", 0.08);
      ctx.lineWidth = 0.14 * u;
      for (let i = 0; i < 14; i++) {
        const x = cx + (rnd() - 0.5) * 1.5 * rx,
          y = cy + (rnd() - 0.35) * 1.3 * ry,
          r = (2 + 5 * rnd()) * u;
        ctx.beginPath();
        ctx.ellipse(x, y, r, 0.22 * r, 0, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      }
      ctx.restore();
      // Lantern light lying on the water by its rock.
      pool(ctx, lx - 0.04 * rx, cy - 0.35 * ry, 0.5 * rx, 0.3, WARM, 0.28);
      // A low steam blanket over the water.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(cx, cy - 0.35 * ry);
      ctx.scale(1, 0.32);
      ctx.fillStyle = rad(ctx, 0, 0, 0, 1.1 * rx, [
        [0, "#cfd8ea", 0.18],
        [0.6, "#cfd8ea", 0.08],
        [1, "#cfd8ea", 0],
      ]);
      ctx.fillRect(-1.1 * rx, -1.1 * rx, 2.2 * rx, 2.2 * rx);
      ctx.restore();
      // Near rim: two rows of bigger rocks, the inner row first so the outer one overlaps it.
      for (const [row, s0, s1, out] of [
        [0, 2.4, 2.4, 1.0],
        [1, 3, 3.2, 1.05],
      ]) {
        for (let a = -0.04 * Math.PI; a < Math.PI * 1.04; ) {
          const r = (s0 + s1 * rnd()) * u,
            [ex, ey] = at(a),
            x = cx + (ex - cx) * out,
            y = cy + (ey - cy) * out + (row ? 0.8 : 0.3) * r * Math.sin(a);
          rock(ctx, x, y, r * (1.15 + 0.35 * rnd()), r * (0.7 + 0.2 * rnd()), row ? "#323849" : "#3a4054", lx, ly, rnd() < 0.75, rnd);
          a += (row ? 1.5 : 1.25) * r / Math.hypot(rx * Math.sin(a), ry * Math.cos(a) + 1);
        }
      }
    };

    // Night snow: the ground behind the pool, moonlit towards the back, with soft drifts.
    BAKE.hsSnow = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        y0 = p.y * H;
      ctx.fillStyle = lin(ctx, 0, y0, 0, H, [
        [0, "#6f7ca6"],
        [0.35, "#4c5884"],
        [1, "#232b4c"],
      ]);
      ctx.beginPath();
      ctx.moveTo(-0.1 * W, y0);
      for (let x = -0.1 * W; x <= 1.1 * W; x += 4 * u)
        ctx.lineTo(x, y0 - (0.4 + 0.4 * Math.sin(x / (17 * u)) + 0.3 * Math.sin(x / (7 * u) + 1)) * u);
      ctx.lineTo(1.1 * W, H);
      ctx.lineTo(-0.1 * W, H);
      ctx.fill();
      texture(ctx, 0.05, (1.5 * u) / 9);
      // Moonlit sheen and soft drift shadows.
      for (let i = 0; i < 7; i++) {
        const x = rnd() * W,
          y = y0 + (0.05 + 0.4 * rnd()) * (H - y0),
          r = (14 + 16 * rnd()) * u;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, 0.12);
        ctx.fillStyle = rad(ctx, 0, -0.3 * r, 0, r, [
          [0, "#a9b6dc", 0.16],
          [1, "#a9b6dc", 0],
        ]);
        ctx.fillRect(-r, -r, 2 * r, 2 * r);
        ctx.fillStyle = rad(ctx, 0, 0.5 * r, 0, r, [
          [0, "#141a33", 0.18],
          [1, "#141a33", 0],
        ]);
        ctx.fillRect(-r, -r, 2 * r, 2 * r);
        ctx.restore();
      }
    };

    // Rounded snow drifts in the near corners; each is a lit top over a shaded foot.
    BAKE.hsDrifts = (ctx, W, H, p, S) => {
      for (const [x, y, r] of p.list) {
        const cx = x * W,
          cy = y * H,
          R = r * Math.max(W, 1.5 * H);
        ctx.fillStyle = lin(ctx, cx - R, cy - 0.5 * R, cx + 0.3 * R, cy + 0.4 * R, [
          [0, "#9aa6cc"],
          [0.5, "#5d6894"],
          [1, "#2a3256"],
        ]);
        ctx.beginPath();
        ctx.moveTo(cx - 1.4 * R, cy + 0.5 * R);
        ctx.bezierCurveTo(cx - 1.1 * R, cy - 0.3 * R, cx - 0.4 * R, cy - 0.55 * R, cx, cy - 0.5 * R);
        ctx.bezierCurveTo(cx + 0.6 * R, cy - 0.45 * R, cx + 1.1 * R, cy - 0.1 * R, cx + 1.5 * R, cy + 0.5 * R);
        ctx.lineTo(cx + 1.5 * R, H + R);
        ctx.lineTo(cx - 1.4 * R, H + R);
        ctx.fill();
        texture(ctx, 0.05, (1.5 * S.U) / 9);
      }
    };

    // A stone lantern (a squat Japanese style one) with a warm light in its firebox.
    BAKE.hsLantern = (ctx, W, H, p, S) => {
      const u = S.U,
        x = p.x * W,
        y = p.y * H,
        k = (p.s || 1) * u,
        stone = (y0, h0, w0, w1) => {
          ctx.fillStyle = lin(ctx, x - w0, 0, x + w0, 0, [
            [0, "#6a6c82"],
            [0.45, "#55576c"],
            [1, "#2c2e3c"],
          ]);
          ctx.beginPath();
          ctx.moveTo(x - w1, y0);
          ctx.lineTo(x + w1, y0);
          ctx.lineTo(x + w0, y0 + h0);
          ctx.lineTo(x - w0, y0 + h0);
          ctx.fill();
          // The lit side faces left, towards the pool.
          ctx.fillStyle = rgba(WARM, 0.22);
          ctx.fillRect(x - w0, y0, 0.35 * w0, h0);
        };
      ctx.fillStyle = rgba("#05070e", 0.45);
      ctx.beginPath();
      ctx.ellipse(x, y, 5 * k, 1 * k, 0, 0, TAU);
      ctx.fill();
      stone(y - 2 * k, 2 * k, 4 * k, 3.4 * k); // base
      stone(y - 9 * k, 7 * k, 1.1 * k, 1.1 * k); // post
      stone(y - 10.6 * k, 1.6 * k, 3.6 * k, 3 * k); // platform
      stone(y - 15 * k, 4.4 * k, 2.6 * k, 2.6 * k); // firebox
      ctx.fillStyle = "#ffcf86";
      ctx.fillRect(x - 1.4 * k, y - 14.2 * k, 2.8 * k, 2.8 * k);
      ctx.fillStyle = "#fff0d4";
      ctx.fillRect(x - 0.6 * k, y - 13.6 * k, 1.2 * k, 1.6 * k);
      // Roof: a wide sweeping cap with snow on it, and a knob.
      ctx.fillStyle = lin(ctx, 0, y - 18.5 * k, 0, y - 15 * k, [
        [0, "#5e6076"],
        [1, "#2c2e3c"],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 6 * k, y - 15 * k);
      ctx.quadraticCurveTo(x - 3 * k, y - 16 * k, x - 1.2 * k, y - 18.6 * k);
      ctx.lineTo(x + 1.2 * k, y - 18.6 * k);
      ctx.quadraticCurveTo(x + 3 * k, y - 16 * k, x + 6 * k, y - 15 * k);
      ctx.quadraticCurveTo(x, y - 15.8 * k, x - 6 * k, y - 15 * k);
      ctx.fill();
      ctx.fillStyle = lin(ctx, 0, y - 19 * k, 0, y - 15.6 * k, [
        [0, "#eef2fb"],
        [1, "#b7c1dc"],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 5.4 * k, y - 15.5 * k);
      ctx.quadraticCurveTo(x - 2.6 * k, y - 16.7 * k, x - 1.1 * k, y - 18.9 * k);
      ctx.lineTo(x + 1.1 * k, y - 18.9 * k);
      ctx.quadraticCurveTo(x + 2.6 * k, y - 16.7 * k, x + 5.4 * k, y - 15.5 * k);
      ctx.quadraticCurveTo(x, y - 16.5 * k, x - 5.4 * k, y - 15.5 * k);
      ctx.fill();
      ctx.fillStyle = "#3c3e50";
      ctx.beginPath();
      ctx.arc(x, y - 19.5 * k, 0.9 * k, 0, TAU);
      ctx.fill();
      // Warm light on the firebox, under the roof and on the snow around it.
      glowAt(ctx, "#ffcf8a", x, y - 12.8 * k, 5 * k, 0.9);
      pool(ctx, x - 2 * k, y + 0.5 * k, 16 * k, 0.28, WARM, 0.4);
    };

    // Steam: soft puffs rising off the water, drifting with the air and thinning out.
    LIVE.hsSteam = {
      init(p, S, rnd) {
        const st = { a: [], rnd };
        for (let i = 0; i < (p.n || 30); i++) st.a.push([rnd(), rnd(), 0.6 + 0.8 * rnd(), rnd() * TAU, rnd()]);
        return st;
      },
      draw(ctx, W, H, p, st, t, dt, S) {
        const u = S.U,
          cx = p.x * W,
          cy = p.y * H,
          [rx, ry] = poolSize(W, H, p),
          lx = p.lx * W;
        if (!st.spr) {
          // One soft puff sprite, tinted once; drawn scaled and faded.
          const c = QH.cv(128, 128),
            g = c.getContext("2d");
          g.fillStyle = rad(g, 64, 64, 0, 64, [
            [0, "#dde4f2", 1],
            [0.45, "#dde4f2", 0.45],
            [1, "#dde4f2", 0],
          ]);
          g.fillRect(0, 0, 128, 128);
          st.spr = c;
        }
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (const s of st.a) {
          s[1] += dt * 0.03 * s[2];
          if (s[1] > 1) {
            s[1] = 0;
            s[0] = st.rnd();
            s[4] = st.rnd();
          }
          const life = s[1],
            ox = (s[0] - 0.5) * 1.6 * rx,
            x = cx + ox + Math.sin(t * 0.25 + s[3]) * 2.5 * u + life * 8 * u,
            y = cy + (s[4] - 0.6) * ry - life * (p.rise || 30) * u,
            r = (6 + 16 * life) * u * s[2],
            near = Math.max(0, 1 - Math.abs(x - lx) / (0.5 * rx)),
            a = (p.a || 0.2) * Math.sin(Math.PI * Math.min(1, life * 1.3)) * (1 - life * 0.4) * (1 + 0.4 * near);
          ctx.globalAlpha = Math.min(1, a);
          ctx.drawImage(st.spr, x - r, y - r, 2 * r, 2 * r);
        }
        ctx.restore();
      },
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      { lin, rad, rgba, texture, shade } = QH;

    // ---- Attic in a storm ----
    // The sloping roof seen from inside: two ceiling planes that meet above the screen and come down to
    // the side walls, boarded, with a rafter along each lower edge. Warm lamplight from the right lifts
    // the right plane and the rafter's underside; the left plane stays in shadow.
    BAKE.atRoof = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        win = S.room.win,
        cx = win.x + win.w / 2,
        // Where each plane meets the wall: lower on phones so the window keeps clear space.
        foot = (p.foot || 0.52) * H,
        reach = Math.max(win.w * 0.78, 0.34 * W),
        lamp = p.lamp || 0.9;
      for (const side of [-1, 1]) {
        const x0 = side < 0 ? 0 : W,
          x1 = cx + side * reach,
          // The plane: from the wall foot up to the top edge, ending well clear of the window.
          poly = [
            [x0, foot],
            [x0, -2],
            [x1, -2],
          ];
        const path = () => {
          ctx.beginPath();
          poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.closePath();
        };
        const lit = side > 0 ? 1 : 0;
        ctx.save();
        path();
        ctx.clip();
        ctx.fillStyle = lin(ctx, x0, foot, x1, 0, [
          [0, lit ? "#2c1b0f" : "#170e08"],
          [1, lit ? "#140c06" : "#0b0704"],
        ]);
        ctx.fillRect(0, -2, W, foot + 4);
        texture(ctx, 0.14, u / 8);
        // Boards running down the slope.
        const dx = x1 - x0,
          dy = -2 - foot,
          len = Math.hypot(dx, dy),
          nx = -dy / len,
          ny = dx / len,
          step = 3.2 * u;
        for (let k = step, i = 0; k < 60 * u; k += step * (0.85 + 0.3 * rnd()), i++) {
          const ox = nx * k * -side,
            oy = ny * k * -side;
          ctx.strokeStyle = rgba("#000", 0.55);
          ctx.lineWidth = 0.28 * u;
          ctx.beginPath();
          ctx.moveTo(x0 + ox - dx, foot + oy - dy);
          ctx.lineTo(x0 + ox + dx, foot + oy + dy);
          ctx.stroke();
          ctx.strokeStyle = rgba(lit ? "#c98a55" : "#8a5a36", 0.12);
          ctx.lineWidth = 0.15 * u;
          ctx.beginPath();
          ctx.moveTo(x0 + ox - dx + 0.3 * u, foot + oy - dy + 0.3 * u);
          ctx.lineTo(x0 + ox + dx + 0.3 * u, foot + oy + dy + 0.3 * u);
          ctx.stroke();
        }
        // Lamplight reaching up the right plane.
        if (lit) {
          ctx.globalCompositeOperation = "screen";
          ctx.fillStyle = rad(ctx, lamp * W, foot + 0.1 * H, 0, 0.5 * H, [
            [0, "#ff9a4a", 0.3],
            [1, "#ff9a4a", 0],
          ]);
          ctx.fillRect(0, 0, W, H);
          ctx.globalCompositeOperation = "source-over";
        }
        ctx.restore();
        // A soft shadow the plane throws onto the wall below it.
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x0, foot);
        ctx.lineTo(x1, -2);
        ctx.lineTo(x1 + side * 4 * u, -2);
        ctx.lineTo(x0, foot + 5 * u);
        ctx.closePath();
        ctx.fillStyle = rgba("#000", 0.22);
        ctx.filter = `blur(${1.2 * u}px)`;
        ctx.fill();
        ctx.filter = "none";
        ctx.restore();
        // The rafter: a thick beam along the plane's lower edge, with a lit underside on the right.
        const bw = 3.4 * u,
          ang = Math.atan2(-2 - foot, x1 - x0);
        ctx.save();
        ctx.translate(x0, foot);
        ctx.rotate(ang);
        const L = Math.hypot(x1 - x0, foot + 2) + 4 * u;
        ctx.fillStyle = lin(ctx, 0, -bw * side, 0, bw * side, [
          [0, "#4a2f1c"],
          [0.5, "#2e1c10"],
          [1, lit ? "#7a4a28" : "#1a0f08"],
        ]);
        ctx.fillRect(-4 * u, -bw, L, 2 * bw);
        ctx.save();
        ctx.beginPath();
        ctx.rect(-4 * u, -bw, L, 2 * bw);
        ctx.clip();
        texture(ctx, 0.2, u / 10);
        ctx.restore();
        ctx.fillStyle = rgba(lit ? "#ffb070" : "#a06a40", lit ? 0.5 : 0.16);
        ctx.fillRect(-4 * u, bw - 0.3 * u, L, 0.3 * u);
        ctx.restore();
      }
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      { lin, rad, rgba, texture, shade } = QH,
      { glowAt, pool, leaf } = QH.R2,
      TAU = QH.TAU;

    // ---- Autumn porch ----
    // The sun is low, behind the view, so the porch is back-lit: the wood is in warm shadow and every
    // edge that faces the sun gets a thin amber rim. P holds the shared lines (fractions of H).
    const P = { beam: 0.075, rail: 0.655, floor: 0.79, sunX: 0.6, sunY: 0.5 },
      WOOD = "#3c2416",
      RIM = "#ffb35a";
    const rimTo = (x) => (x < P.sunX ? 1 : -1); // which side of a thing faces the sun

    // The porch frame: ceiling boards and a beam across the top, two posts with corner braces, and the
    // railing with its balusters. One plane, drawn over the view.
    BAKE.pcPorch = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        yb = P.beam * H,
        yr = P.rail * H,
        yf = P.floor * H,
        pw = 4.2 * u,
        posts = [0.045 * W, 0.955 * W];
      // Ceiling: boards seen from below, darkest at the top.
      ctx.fillStyle = lin(ctx, 0, 0, 0, yb, [
        [0, "#1a0f08"],
        [1, "#3a2416"],
      ]);
      ctx.fillRect(0, 0, W, yb);
      ctx.strokeStyle = rgba("#000", 0.35);
      ctx.lineWidth = 0.2 * u;
      for (let y = 1.6 * u; y < yb; y += 1.6 * u) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      // The beam, lit along its lower edge by the light bouncing off the floor.
      ctx.fillStyle = lin(ctx, 0, yb, 0, yb + 3.4 * u, [
        [0, "#24150c"],
        [0.8, WOOD],
        [1, "#6a4024"],
      ]);
      ctx.fillRect(0, yb, W, 3.4 * u);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, yb + 3.4 * u);
      ctx.clip();
      texture(ctx, 0.14, u / 8);
      ctx.restore();
      // A soft shadow under the beam.
      ctx.fillStyle = lin(ctx, 0, yb + 3.4 * u, 0, yb + 6 * u, [
        [0, "#000", 0.25],
        [1, "#000", 0],
      ]);
      ctx.fillRect(0, yb + 3.4 * u, W, 2.6 * u);
      // Railing: top rail, bottom rail and balusters between the posts.
      const x0 = posts[0] + pw / 2,
        x1 = posts[1] - pw / 2,
        rh = 1.6 * u,
        yb2 = yf - 2.4 * u;
      const bal = 1.1 * u,
        gap = 2.6 * u;
      for (let x = x0 + gap; x < x1 - bal; x += bal + gap) {
        ctx.fillStyle = lin(ctx, x, 0, x + bal, 0, [
          [0, rimTo(x) > 0 ? "#2a190e" : "#7a4a26"],
          [0.5, WOOD],
          [1, rimTo(x) > 0 ? "#7a4a26" : "#2a190e"],
        ]);
        ctx.fillRect(x, yr + rh, bal, yb2 - yr - rh);
      }
      for (const [y, h] of [
        [yr, rh],
        [yb2, 1.2 * u],
      ]) {
        ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [
          [0, RIM],
          [0.25, "#6a4024"],
          [1, "#24150c"],
        ]);
        ctx.fillRect(x0, y, x1 - x0, h);
      }
      // Sun glow bleeding round the balusters, strongest near the sun.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = rad(ctx, P.sunX * W, yr, 0, 0.35 * W, [
        [0, "#ffb060", 0.25],
        [1, "#ffb060", 0],
      ]);
      ctx.fillRect(x0, yr, x1 - x0, yb2 - yr);
      ctx.restore();
      // Posts with braces into the beam.
      for (const x of posts) {
        const side = rimTo(x);
        ctx.fillStyle = lin(ctx, x - pw / 2, 0, x + pw / 2, 0, [
          [0, side < 0 ? "#8a5428" : "#1e120a"],
          [side < 0 ? 0.12 : 0.85, WOOD],
          [1, side > 0 ? "#8a5428" : "#1e120a"],
        ]);
        ctx.fillRect(x - pw / 2, yb, pw, H - yb);
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - pw / 2, yb, pw, H - yb);
        ctx.clip();
        texture(ctx, 0.16, u / 8);
        ctx.restore();
        // Brace: a short diagonal from post to beam, on the inner side.
        const bx = x + side * (pw / 2),
          by = yb + 3.4 * u,
          L = 7 * u;
        ctx.fillStyle = WOOD;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + side * L, by);
        ctx.lineTo(bx + side * L, by + 1.2 * u);
        ctx.lineTo(bx, by + L + 1.2 * u);
        ctx.lineTo(bx, by + L);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = rgba(RIM, 0.45);
        ctx.lineWidth = 0.25 * u;
        ctx.beginPath();
        ctx.moveTo(bx + side * L, by + 1.2 * u);
        ctx.lineTo(bx, by + L + 1.2 * u);
        ctx.stroke();
      }
    };

    // The floor boards, with the sun through the balusters laid across them as long warm stripes, and
    // a few fallen leaves.
    BAKE.pcFloor = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        yf = P.floor * H,
        sx = P.sunX * W;
      ctx.fillStyle = lin(ctx, 0, yf, 0, H, [
        [0, "#6a4428"],
        [0.25, "#4a2e1a"],
        [1, "#24160c"],
      ]);
      ctx.fillRect(0, yf, W, H - yf);
      // Boards: horizontal joints, wider apart as they come closer.
      ctx.strokeStyle = rgba("#000", 0.35);
      ctx.lineWidth = 0.2 * u;
      for (let i = 1, y = yf; y < H; i++) {
        y = yf + (H - yf) * Math.pow(i / 9, 1.35);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
        // Butt joints staggered along each board.
        for (let x = rnd() * 30 * u; x < W; x += (22 + 20 * rnd()) * u) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y - (H - yf) * 0.06 * Math.pow(i / 9, 0.35));
          ctx.stroke();
        }
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, yf, W, H - yf);
      ctx.clip();
      texture(ctx, 0.12, u / 6);
      // Sun stripes: each gap between balusters throws a band of light towards us, fanning out.
      ctx.globalCompositeOperation = "screen";
      const bal = 1.1 * u,
        gap = 2.6 * u,
        x0 = 0.045 * W + 2.1 * u,
        x1 = 0.955 * W - 2.1 * u;
      for (let x = x0 + gap; x < x1; x += bal + gap) {
        const xa = x - gap,
          xb = x,
          k = (H - yf) / (yf - P.sunY * H) * 1.2,
          d = Math.abs(x - sx) / W,
          a = 0.16 * Math.max(0, 1 - 1.6 * d);
        if (a <= 0.005) continue;
        ctx.fillStyle = lin(ctx, 0, yf, 0, H, [
          [0, "#ffc070", a],
          [1, "#ffc070", a * 0.25],
        ]);
        ctx.beginPath();
        ctx.moveTo(xa, yf);
        ctx.lineTo(xb, yf);
        ctx.lineTo(xb + (xb - sx) * k, H);
        ctx.lineTo(xa + (xa - sx) * k, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // Fallen leaves.
      const cols = ["#c4472c", "#d9682f", "#e3963a", "#b5532a", "#e8b84a"];
      for (let i = 0; i < (p.leaves || 16); i++) {
        const x = (0.08 + 0.84 * rnd()) * W,
          y = yf + (0.1 + 0.85 * rnd()) * (H - yf),
          s = (0.8 + 0.8 * ((y - yf) / (H - yf))) * u;
        if (Math.abs(x - 0.5 * W) < 14 * u && y > 0.88 * H) continue; // keep the control bar clear
        leaf(ctx, x, y, rnd() * TAU, 2.2 * s, 0.9 * s, cols[(rnd() * cols.length) | 0], { bend: 0.15 });
      }
    };

    // A rocking chair, seen from the side, with a plaid blanket over its arm.
    BAKE.pcChair = (ctx, W, H, p, S) => {
      const u = S.U,
        k = (p.s || 1) * u,
        x = p.x * W,
        y = (p.y || 0.9) * H,
        side = rimTo(x),
        line = (pts, w, col) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = w;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          pts.forEach(([a, b], i) => (i ? ctx.lineTo(x + a * k, y + b * k) : ctx.moveTo(x + a * k, y + b * k)));
          ctx.stroke();
        },
        rim = (pts, w) => {
          ctx.save();
          ctx.translate(side * 0.35 * k, -0.2 * k);
          line(pts, w * 0.4, rgba(RIM, 0.6));
          ctx.restore();
        };
      // Shadow on the boards.
      ctx.save();
      ctx.translate(x, y + 0.5 * k);
      ctx.scale(1, 0.18);
      ctx.fillStyle = rad(ctx, 0, 0, 0, 14 * k, [
        [0, "#000", 0.45],
        [1, "#000", 0],
      ]);
      ctx.fillRect(-14 * k, -14 * k, 28 * k, 28 * k);
      ctx.restore();
      const dark = "#2a190e",
        mid = "#4a2e1a";
      // Rocker: a long shallow curve.
      ctx.strokeStyle = dark;
      ctx.lineWidth = 1.4 * k;
      ctx.beginPath();
      ctx.moveTo(x - 12 * k, y - 2.4 * k);
      ctx.quadraticCurveTo(x, y + 1.2 * k, x + 11 * k, y - 1.6 * k);
      ctx.stroke();
      ctx.strokeStyle = rgba(RIM, 0.5);
      ctx.lineWidth = 0.4 * k;
      ctx.beginPath();
      ctx.moveTo(x - 12 * k, y - 3 * k);
      ctx.quadraticCurveTo(x, y + 0.6 * k, x + 11 * k, y - 2.2 * k);
      ctx.stroke();
      // Legs, seat, back and arm.
      line([[7, -0.8], [7, -12]], 1.3 * k, mid); // front leg
      line([[-7, -0.6], [-9.5, -12]], 1.3 * k, mid); // back leg
            line([[-10, -12.5], [8.5, -12]], 2 * k, mid); // seat
      line([[7, -12], [7.5, -21], [-11.5, -22]], 1.2 * k, mid); // arm support and arm rest
      // The back: a broad, slightly curved panel seen edge-on, with a rounded top rail.
      ctx.fillStyle = lin(ctx, x - 15 * k, 0, x - 9 * k, 0, [
        [0, dark],
        [1, mid],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 10.4 * k, y - 13 * k);
      ctx.quadraticCurveTo(x - 11.6 * k, y - 24 * k, x - 15.4 * k, y - 34.5 * k);
      ctx.quadraticCurveTo(x - 13.4 * k, y - 35.6 * k, x - 12.4 * k, y - 34 * k);
      ctx.quadraticCurveTo(x - 9.6 * k, y - 24 * k, x - 8.6 * k, y - 13 * k);
      ctx.closePath();
      ctx.fill();
      rim([[-13, -34], [-8.8, -13], [8.5, -12]], 1.4 * k);
      rim([[7.5, -21], [-11.5, -22]], 1.2 * k);
      // The blanket folded over the arm and down the side: plaid in red and cream.
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x - 6 * k, y - 23 * k);
      ctx.quadraticCurveTo(x + 1 * k, y - 25 * k, x + 4.5 * k, y - 22 * k);
      ctx.lineTo(x + 5.5 * k, y - 10 * k);
      ctx.quadraticCurveTo(x + 2 * k, y - 8 * k, x - 1 * k, y - 10.5 * k);
      ctx.quadraticCurveTo(x - 3 * k, y - 16 * k, x - 6 * k, y - 23 * k);
      ctx.closePath();
      ctx.fillStyle = lin(ctx, x - 6 * k, 0, x + 5 * k, 0, [
        [0, "#6a1e1a"],
        [0.7, "#a3352a"],
        [1, side > 0 ? "#d8653e" : "#5a1a16"],
      ]);
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = rgba("#f0dcc0", 0.35);
      ctx.lineWidth = 0.5 * k;
      for (let i = -8; i < 8; i += 2.4) {
        ctx.beginPath();
        ctx.moveTo(x + i * k, y - 26 * k);
        ctx.lineTo(x + (i + 1) * k, y - 6 * k);
        ctx.stroke();
      }
      for (let j = -24; j < -8; j += 3) {
        ctx.beginPath();
        ctx.moveTo(x - 8 * k, y + j * k);
        ctx.lineTo(x + 8 * k, y + (j + 0.6) * k);
        ctx.stroke();
      }
      texture(ctx, 0.2, k / 6);
      ctx.restore();
      // Fringe.
      ctx.strokeStyle = rgba("#e8d0b0", 0.6);
      ctx.lineWidth = 0.2 * k;
      for (let i = 0; i < 6; i++) {
        const fx = x + (-0.6 + 1.1 * i) * k,
          fy = y - (10.2 - 0.3 * Math.sin(i)) * k;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + 0.2 * k, fy + 1.1 * k);
        ctx.stroke();
      }
    };

    // A small round side table with a cup of tea on a saucer.
    BAKE.pcTable = (ctx, W, H, p, S) => {
      const u = S.U,
        k = (p.s || 1) * u,
        x = p.x * W,
        y = (p.y || 0.88) * H,
        side = rimTo(x);
      ctx.save();
      ctx.translate(x, y + 0.3 * k);
      ctx.scale(1, 0.2);
      ctx.fillStyle = rad(ctx, 0, 0, 0, 7 * k, [
        [0, "#000", 0.45],
        [1, "#000", 0],
      ]);
      ctx.fillRect(-7 * k, -7 * k, 14 * k, 14 * k);
      ctx.restore();
      // Pedestal and feet.
      ctx.fillStyle = lin(ctx, x - k, 0, x + k, 0, [
        [0, side < 0 ? "#7a4a26" : "#24150c"],
        [0.5, WOOD],
        [1, side > 0 ? "#7a4a26" : "#24150c"],
      ]);
      ctx.fillRect(x - 0.7 * k, y - 13 * k, 1.4 * k, 12 * k);
      ctx.strokeStyle = WOOD;
      ctx.lineWidth = 1 * k;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - 4.5 * k, y);
      ctx.quadraticCurveTo(x - 1 * k, y - 0.5 * k, x, y - 2.5 * k);
      ctx.quadraticCurveTo(x + 1 * k, y - 0.5 * k, x + 4.5 * k, y);
      ctx.stroke();
      // Top: a thin disc seen nearly edge-on.
      ctx.fillStyle = lin(ctx, 0, y - 14.4 * k, 0, y - 12.6 * k, [
        [0, "#8a5a32"],
        [0.4, "#5a3820"],
        [1, "#24150c"],
      ]);
      ctx.beginPath();
      ctx.ellipse(x, y - 13.6 * k, 6.5 * k, 1.1 * k, 0, 0, TAU);
      ctx.fill();
      ctx.fillRect(x - 6.5 * k, y - 13.6 * k, 13 * k, 0.8 * k);
      ctx.strokeStyle = rgba(RIM, 0.55);
      ctx.lineWidth = 0.25 * k;
      ctx.beginPath();
      ctx.ellipse(x, y - 13.6 * k, 6.5 * k, 1.1 * k, 0, Math.PI, TAU);
      ctx.stroke();
      // Saucer and cup.
      const cy = y - 14.4 * k;
      ctx.fillStyle = "#d8d0c4";
      ctx.beginPath();
      ctx.ellipse(x, cy, 2.8 * k, 0.6 * k, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = lin(ctx, x - 1.6 * k, 0, x + 1.6 * k, 0, [
        [0, side < 0 ? "#fff0dc" : "#9a8e80"],
        [0.5, "#e6ded2"],
        [1, side > 0 ? "#fff0dc" : "#9a8e80"],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 1.7 * k, cy - 3 * k);
      ctx.lineTo(x + 1.7 * k, cy - 3 * k);
      ctx.quadraticCurveTo(x + 1.6 * k, cy - 0.2 * k, x, cy - 0.2 * k);
      ctx.quadraticCurveTo(x - 1.6 * k, cy - 0.2 * k, x - 1.7 * k, cy - 3 * k);
      ctx.fill();
      ctx.strokeStyle = "#cfc6b8";
      ctx.lineWidth = 0.4 * k;
      ctx.beginPath();
      ctx.arc(x + 2 * k, cy - 1.9 * k, 0.75 * k, -1.4, 1.4);
      ctx.stroke();
      ctx.fillStyle = "#7a4a22";
      ctx.beginPath();
      ctx.ellipse(x, cy - 3 * k, 1.6 * k, 0.35 * k, 0, 0, TAU);
      ctx.fill();
    };

    // Pumpkins by the post: ribbed, back-lit, with curly stems.
    BAKE.pcPumpkins = (ctx, W, H, p, S, rnd) => {
      const u = S.U;
      for (const [fx, fy, s, col] of p.list) {
        const x = fx * W,
          y = fy * H,
          r = s * u,
          side = rimTo(x);
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, 0.2);
        ctx.fillStyle = rad(ctx, 0, 0, 0, 1.6 * r, [
          [0, "#000", 0.45],
          [1, "#000", 0],
        ]);
        ctx.fillRect(-1.6 * r, -1.6 * r, 3.2 * r, 3.2 * r);
        ctx.restore();
        const ribs = 5;
        for (let i = 0; i < ribs; i++) {
          const t = (i + 0.5) / ribs - 0.5,
            rx = r * (0.55 - Math.abs(t) * 0.3),
            ox = t * 1.25 * r;
          ctx.fillStyle = lin(ctx, x + ox - rx, 0, x + ox + rx, 0, [
            [0, shade(col, side < 0 ? 0.1 : -0.35)],
            [0.5, shade(col, -0.05 + 0.15 * (0.5 - Math.abs(t)))],
            [1, shade(col, side > 0 ? 0.1 : -0.35)],
          ]);
          ctx.beginPath();
          ctx.ellipse(x + ox, y - 0.72 * r, rx, 0.72 * r, 0, 0, TAU);
          ctx.fill();
        }
        // Shade at the bottom, a rim of sun on the near-sun side.
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(x, y - 0.72 * r, 1.05 * r, 0.74 * r, 0, 0, TAU);
        ctx.clip();
        ctx.fillStyle = lin(ctx, 0, y - 1.4 * r, 0, y, [
          [0, "#000", 0],
          [1, "#000", 0.4],
        ]);
        ctx.fillRect(x - 1.2 * r, y - 1.5 * r, 2.4 * r, 1.6 * r);
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = rad(ctx, x - side * 0.9 * r, y - 1.1 * r, 0, 0.8 * r, [
          [0, RIM, 0.45],
          [1, RIM, 0],
        ]);
        ctx.fillRect(x - 1.2 * r, y - 1.5 * r, 2.4 * r, 1.6 * r);
        ctx.globalCompositeOperation = "source-over";
        texture(ctx, 0.15, r / 40);
        ctx.restore();
        ctx.strokeStyle = "#4a3a1c";
        ctx.lineWidth = 0.16 * r;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x, y - 1.36 * r);
        ctx.quadraticCurveTo(x + 0.05 * r, y - 1.7 * r, x + 0.25 * r * (rnd() < 0.5 ? 1 : -1), y - 1.75 * r);
        ctx.stroke();
      }
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      LIVE = QH.LIVE,
      { lin, rad, rgba, texture, shade, mix } = QH,
      { glowAt } = QH.R2,
      TAU = QH.TAU;

    // ---- Rooftop at dusk ----
    // The sun has just set to the left: building edges facing it carry a faint pink rim, the sky still
    // glows behind the towers, and the windows come on one by one.
    const WIN = ["#ffd89a", "#ffc76e", "#fff0c4", "#ffe2b0", "#cfe0ff"];

    // One row of buildings. Windows are a grid per building; some are lit when baked, the rest are kept
    // in S.store.rtWins so rtWinOn can switch them on over the first minutes.
    BAKE.rtCity = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        base = p.y * H,
        sun = p.sun * W,
        // Only one row may keep windows for later (the front one), so nothing lights up behind a tower.
        wins = p.later ? (S.store.rtWins = []) : [];
      let x = -0.05 * W;
      while (x < 1.05 * W) {
        const w = (p.w[0] + (p.w[1] - p.w[0]) * rnd()) * u,
          h = (p.h[0] + (p.h[1] - p.h[0]) * Math.pow(rnd(), 1.4)) * u,
          top = base - h,
          col = mix(p.col, p.col2 || p.col, rnd());
        ctx.fillStyle = lin(ctx, 0, top, 0, base, [
          [0, shade(col, 0.06)],
          [1, shade(col, -0.12)],
        ]);
        ctx.fillRect(x, top, w, H - top);
        // Roof details: a stepped top, an antenna, or a small water tank.
        const r = rnd();
        if (r < 0.25) ctx.fillRect(x + 0.2 * w, top - 0.06 * h, 0.6 * w, 0.06 * h + 1);
        else if (r < 0.45) ctx.fillRect(x + 0.45 * w, top - 5 * u, 0.25 * u, 5 * u);
        else if (r < 0.58 && p.tanks) {
          const tx = x + (0.2 + 0.5 * rnd()) * w;
          ctx.fillRect(tx, top - 2.6 * u, 2.4 * u, 1.8 * u);
          ctx.beginPath();
          ctx.moveTo(tx - 0.2 * u, top - 2.6 * u);
          ctx.lineTo(tx + 1.2 * u, top - 3.6 * u);
          ctx.lineTo(tx + 2.6 * u, top - 2.6 * u);
          ctx.fill();
          ctx.fillRect(tx + 0.3 * u, top - 0.8 * u, 0.2 * u, 0.8 * u);
          ctx.fillRect(tx + 1.9 * u, top - 0.8 * u, 0.2 * u, 0.8 * u);
        }
        // Rim on the side facing the afterglow, shade on the other.
        const facing = x + w / 2 > sun ? 0 : 1;
        ctx.fillStyle = rgba(p.rim, p.rimA * Math.max(0.25, 1 - Math.abs(x - sun) / W));
        ctx.fillRect(facing ? x + w - 0.3 * u : x, top, 0.3 * u, h);
        ctx.fillStyle = rgba("#000", 0.16);
        ctx.fillRect(facing ? x : x + 0.82 * w, top, 0.18 * w, h);
        // Windows.
        const d = (p.ws || 1) * 0.7 * u,
          sx = 1.9 * d,
          sy = 2.3 * d;
        for (let y = top + 0.8 * sy; y < base - 0.5 * sy; y += sy)
          for (let wx = x + 0.6 * sx; wx < x + w - 1.2 * d; wx += sx) {
            const c = WIN[(rnd() * WIN.length) | 0];
            if (rnd() < p.lit) {
              ctx.globalAlpha = 0.45 + 0.55 * rnd();
              ctx.fillStyle = c;
              ctx.fillRect(wx, y, d, 1.2 * d);
              ctx.globalAlpha = 1;
            } else {
              ctx.fillStyle = rgba("#000", 0.12);
              ctx.fillRect(wx, y, d, 1.2 * d);
              if (rnd() < p.later) wins.push([wx / W, y / H, d / u, c, rnd()]);
            }
          }
        x += w + (rnd() < 0.3 ? rnd() * 2 * u : 0);
      }
      // Haze at the foot of the row.
      if (p.haze) {
        // Carried on below the base, so rows lower down (on tall phones) do not show a seam.
        ctx.fillStyle = lin(ctx, 0, base - p.h[1] * u, 0, base, [
          [0, p.haze, 0],
          [1, p.haze, p.hazeA || 0.5],
        ]);
        ctx.fillRect(0, base - p.h[1] * u, W, H);
      }
    };

    // Windows switching on, one now and then, until most are lit; each fades in over a second.
    LIVE.rtWinOn = {
      init(p, S, rnd) {
        return { t: 0, rnd };
      },
      draw(ctx, W, H, p, st, t, dt, S) {
        const wins = S.store.rtWins;
        if (!wins) return;
        st.t += dt;
        const u = S.U,
          span = p.span || 240;
        for (const [fx, fy, fd, c, at] of wins) {
          const k = Math.min(1, (st.t - (p.first || 4) - at * span) / 1.2);
          if (k <= 0) continue;
          const d = fd * u;
          ctx.globalAlpha = k * 0.8;
          ctx.fillStyle = c;
          ctx.fillRect(fx * W, fy * H, d, 1.2 * d);
        }
        ctx.globalAlpha = 1;
      },
    };

    // The parapet we lean on: a brick wall face under a stone coping, lit pink on its top edge.
    BAKE.rtParapet = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        y = p.y * H,
        ch = 2.2 * u;
      // Coping.
      ctx.fillStyle = lin(ctx, 0, y, 0, y + ch, [
        [0, "#c9a0a6"],
        [0.2, "#7a6474"],
        [1, "#3a3040"],
      ]);
      ctx.fillRect(0, y, W, ch);
      for (let x = rnd() * 20 * u; x < W; x += 18 * u) {
        ctx.fillStyle = rgba("#000", 0.3);
        ctx.fillRect(x, y, 0.2 * u, ch);
      }
      ctx.fillStyle = lin(ctx, 0, y + ch, 0, y + ch + 1.6 * u, [
        [0, "#000", 0.45],
        [1, "#000", 0],
      ]);
      ctx.fillRect(0, y + ch, W, 1.6 * u);
      // Brick face.
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y + ch, W, H - y - ch);
      ctx.clip();
      ctx.fillStyle = lin(ctx, 0, y + ch, 0, H, [
        [0, "#4a2e34"],
        [1, "#1e1418"],
      ]);
      ctx.fillRect(0, y + ch, W, H - y - ch);
      const bh = 1.6 * u,
        bw = 4.6 * u;
      for (let r = 0, yy = y + ch + 1.6 * u; yy < H; r++, yy += bh) {
        for (let x = (r % 2) * (bw / 2) - bw; x < W; x += bw) {
          ctx.fillStyle = rgba(rnd() < 0.5 ? "#6a3a36" : "#3a2226", 0.25 + 0.25 * rnd());
          ctx.fillRect(x + 0.15 * u, yy + 0.15 * u, bw - 0.3 * u, bh - 0.3 * u);
        }
      }
      texture(ctx, 0.16, u / 7);
      ctx.restore();
    };

    // Plants in pots standing on the coping, back-lit by the afterglow.
    BAKE.rtPots = (ctx, W, H, p, S, rnd) => {
      const u = S.U,
        y = p.y * H;
      for (const [fx, s, kind] of p.list) {
        const x = fx * W,
          k = s * u;
        ctx.fillStyle = rgba("#000", 0.35);
        ctx.beginPath();
        ctx.ellipse(x, y + 0.2 * k, 3.6 * k, 0.6 * k, 0, 0, TAU);
        ctx.fill();
        // Leaves first so the pot rim overlaps them.
        if (kind === "grass") {
          ctx.strokeStyle = "#2a3a2a";
          ctx.lineCap = "round";
          for (let i = 0; i < 18; i++) {
            const a = -Math.PI / 2 + (rnd() - 0.5) * 1.4,
              L = (6 + 6 * rnd()) * k;
            ctx.lineWidth = 0.35 * k;
            ctx.beginPath();
            ctx.moveTo(x + (rnd() - 0.5) * 3 * k, y - 4.5 * k);
            ctx.quadraticCurveTo(x + Math.cos(a) * L * 0.5, y - 4.5 * k + Math.sin(a) * L * 0.6, x + Math.cos(a) * L * 0.9 + (rnd() - 0.5) * 2 * k, y - 4.5 * k + Math.sin(a) * L);
            ctx.stroke();
          }
        } else {
          for (let i = 0; i < 9; i++) {
            const a = -Math.PI / 2 + (rnd() - 0.5) * 2.2,
              L = (3 + 3 * rnd()) * k;
            QH.R2.leaf(ctx, x, y - 4.5 * k, a, L, 1.2 * k, i % 2 ? "#2e4a32" : "#3a5a3a", { lit: "#c89a8a", lx: x - 20 * k, ly: y - 20 * k });
          }
        }
        ctx.fillStyle = lin(ctx, x - 3 * k, 0, x + 3 * k, 0, [
          [0, "#d08a6a"],
          [0.4, "#9a5a44"],
          [1, "#4a2a22"],
        ]);
        ctx.beginPath();
        ctx.moveTo(x - 3.2 * k, y - 4.6 * k);
        ctx.lineTo(x + 3.2 * k, y - 4.6 * k);
        ctx.lineTo(x + 2.4 * k, y);
        ctx.lineTo(x - 2.4 * k, y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = shade("#9a5a44", -0.15);
        ctx.fillRect(x - 3.4 * k, y - 4.9 * k, 6.8 * k, 0.9 * k);
      }
    };

    // String lights hung in shallow loops from pole to pole, glowing softly and breathing a little.
    LIVE.rtString = {
      init(p, S, rnd) {
        return { ph: Array.from({ length: 80 }, () => rnd() * TAU) };
      },
      draw(ctx, W, H, p, st, t, dt, S) {
        const u = S.U,
          [ax, ay] = [p.a[0] * W, p.a[1] * H],
          [bx, by] = [p.b[0] * W, p.b[1] * H],
          loops = p.loops || 3,
          sag = (p.sag || 0.05) * H,
          n = p.n || 36;
        // Poles.
        ctx.fillStyle = "#1a1418";
        for (let i = 0; i <= loops; i++) {
          const x = ax + ((bx - ax) * i) / loops,
            y = ay + ((by - ay) * i) / loops;
          ctx.fillRect(x - 0.4 * u, y - 0.6 * u, 0.8 * u, H);
          ctx.fillRect(x - 0.9 * u, y - 0.6 * u, 1.8 * u, 0.6 * u);
        }
        const at = (s) => {
          const seg = Math.min(loops - 1, Math.floor(s * loops)),
            f = s * loops - seg,
            x = ax + (bx - ax) * s,
            y = ay + (by - ay) * s + sag * 4 * f * (1 - f);
          return [x, y];
        };
        ctx.strokeStyle = rgba("#140f14", 0.9);
        ctx.lineWidth = 0.18 * u;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const [x, y] = at(i / 120);
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let i = 1; i < n; i++) {
          const s = i / n,
            f = (s * loops) % 1;
          if (f < 0.06 || f > 0.94) continue;
          const [x, y] = at(s),
            k = 0.85 + 0.15 * Math.sin(t * 0.6 + st.ph[i % st.ph.length]);
          QH.dot(ctx, QH.glow("#ffb860"), x, y + 0.9 * u, 4.5 * u, 0.5 * k);
          ctx.globalAlpha = 1;
          ctx.fillStyle = rgba("#ffe6b0", 0.95 * k);
          ctx.beginPath();
          ctx.arc(x, y + 0.9 * u, 0.45 * u, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      },
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      LIVE = QH.LIVE,
      { lin, rad, rgba, texture, shade } = QH,
      { enter, glowAt, pool, rr } = QH.R2,
      TAU = QH.TAU;

    // ---- Classroom and exam hall: people and furniture seen from behind ----
    // Afternoon sun comes from tall windows on the left (off screen), so every shape has a warm lit
    // left edge and a cooler right side.
    const SUN = "#ffd59a";

    // A student at a desk, seen from behind, bent a little over their paper. (x, y) is the middle of
    // the shoulders; k is the shoulder width.
    function student(ctx, x, y, k, shirt, hair, style, lean) {
      const hx = x + lean * 0.08 * k,
        hy = y - 0.2 * k;
      // Torso: rounded shoulders down to the chair.
      ctx.fillStyle = lin(ctx, x - 0.5 * k, 0, x + 0.5 * k, 0, [
        [0, shade(shirt, 0.18)],
        [0.35, shirt],
        [1, shade(shirt, -0.25)],
      ]);
      ctx.beginPath();
      ctx.moveTo(x - 0.44 * k, y + 0.9 * k);
      ctx.lineTo(x - 0.48 * k, y + 0.14 * k);
      ctx.quadraticCurveTo(x - 0.46 * k, y - 0.06 * k, x - 0.22 * k, y - 0.06 * k);
      ctx.lineTo(x + 0.22 * k, y - 0.06 * k);
      ctx.quadraticCurveTo(x + 0.46 * k, y - 0.06 * k, x + 0.48 * k, y + 0.14 * k);
      ctx.lineTo(x + 0.44 * k, y + 0.9 * k);
      ctx.closePath();
      ctx.fill();
      // A crease down the back and the writing arm's elbow out to the side.
      ctx.strokeStyle = rgba("#000", 0.12);
      ctx.lineWidth = 0.02 * k;
      ctx.beginPath();
      ctx.moveTo(x + 0.02 * k, y + 0.05 * k);
      ctx.quadraticCurveTo(x + 0.05 * k, y + 0.45 * k, x, y + 0.85 * k);
      ctx.stroke();
      ctx.fillStyle = shade(shirt, -0.12);
      ctx.beginPath();
      ctx.ellipse(x + 0.44 * k, y + 0.32 * k, 0.08 * k, 0.17 * k, -0.5, 0, TAU);
      ctx.fill();
      // Neck.
      ctx.fillStyle = "#c99a7a";
      ctx.fillRect(hx - 0.07 * k, hy + 0.05 * k, 0.14 * k, 0.12 * k);
      // Head with hair from behind.
      ctx.fillStyle = lin(ctx, hx - 0.18 * k, 0, hx + 0.18 * k, 0, [
        [0, shade(hair, 0.25)],
        [0.4, hair],
        [1, shade(hair, -0.2)],
      ]);
      ctx.beginPath();
      ctx.ellipse(hx, hy - 0.04 * k, 0.17 * k, 0.2 * k, lean * 0.1, 0, TAU);
      ctx.fill();
      if ("long" === style) {
        ctx.beginPath();
        ctx.moveTo(hx - 0.17 * k, hy - 0.04 * k);
        ctx.quadraticCurveTo(hx - 0.2 * k, hy + 0.28 * k, hx - 0.12 * k, hy + 0.38 * k);
        ctx.lineTo(hx + 0.12 * k, hy + 0.38 * k);
        ctx.quadraticCurveTo(hx + 0.2 * k, hy + 0.28 * k, hx + 0.17 * k, hy - 0.04 * k);
        ctx.fill();
      } else if ("bun" === style) {
        ctx.beginPath();
        ctx.arc(hx, hy - 0.22 * k, 0.08 * k, 0, TAU);
        ctx.fill();
      } else if ("tail" === style) {
        ctx.beginPath();
        ctx.ellipse(hx, hy + 0.2 * k, 0.05 * k, 0.15 * k, 0, 0, TAU);
        ctx.fill();
      }
      // Sun from the left on the hair and shoulder.
      ctx.fillStyle = rgba(SUN, 0.35);
      ctx.beginPath();
      ctx.ellipse(hx - 0.1 * k, hy - 0.1 * k, 0.05 * k, 0.12 * k, -0.2, 0, TAU);
      ctx.fill();
      ctx.fillRect(x - 0.47 * k, y + 0.1 * k, 0.05 * k, 0.5 * k);
    }
    QH.R2.student = student;

    // A two-seat school desk seen from behind its chairs. (x, y): left end of the desk's near edge;
    // w: desk width. seats: for each of two seats, null (empty) or [shirt, hair, style, lean].
    function deskRow(ctx, x, y, w, seats, o) {
      o = o || {};
      const top = o.top || "#9dbccb",
        d = 0.16 * w,
        legH = 0.5 * w;
      // Shadow on the floor under the desk.
      ctx.fillStyle = rgba("#3a2412", 0.22);
      ctx.beginPath();
      ctx.ellipse(x + 0.52 * w, y + legH + 0.02 * w, 0.58 * w, 0.06 * w, 0, 0, TAU);
      ctx.fill();
      // Metal legs.
      ctx.fillStyle = "#9aa3a8";
      for (const lx of [0.04, 0.94]) ctx.fillRect(x + lx * w, y, 0.025 * w, legH);
      // Top: the surface seen a little from above, then its front edge.
      ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [
        [0, shade(top, 0.12)],
        [0.5, top],
        [1, shade(top, -0.12)],
      ]);
      ctx.fillRect(x, y - d, w, d);
      ctx.fillStyle = shade(top, -0.28);
      ctx.fillRect(x, y, w, 0.035 * w);
      ctx.fillStyle = rgba("#fff", 0.25);
      ctx.fillRect(x, y - d, w, 0.006 * w + 0.5);
      // Exam papers on the desk at each seat.
      for (const [i, s] of seats.entries())
        if (s || o.papers) {
          const px = x + (0.14 + 0.5 * i) * w;
          ctx.fillStyle = "#f6f3ec";
          ctx.beginPath();
          ctx.moveTo(px, y - 0.03 * w);
          ctx.lineTo(px + 0.22 * w, y - 0.03 * w);
          ctx.lineTo(px + 0.2 * w, y - 0.12 * w);
          ctx.lineTo(px + 0.03 * w, y - 0.12 * w);
          ctx.closePath();
          ctx.fill();
        }
      // People and chairs, seat by seat: student first, chair back in front of them.
      for (const [i, s] of seats.entries()) {
        const cx = x + (0.26 + 0.48 * i) * w;
        s && student(ctx, cx, y - 0.1 * w, 0.42 * w, s[0], s[1], s[2], s[3]);
        // Chair: legs, then the white back.
        ctx.fillStyle = "#b7bcbe";
        ctx.fillRect(cx - 0.15 * w, y + 0.2 * w, 0.02 * w, legH - 0.12 * w);
        ctx.fillRect(cx + 0.13 * w, y + 0.2 * w, 0.02 * w, legH - 0.12 * w);
        ctx.fillStyle = lin(ctx, cx - 0.17 * w, 0, cx + 0.17 * w, 0, [
          [0, "#fbfbf8"],
          [0.6, "#e6e8e6"],
          [1, "#c9cdcc"],
        ]);
        rr(ctx, cx - 0.17 * w, y + 0.08 * w, 0.34 * w, 0.16 * w, 0.05 * w);
        ctx.fill();
        ctx.fillStyle = rgba("#000", 0.08);
        ctx.fillRect(cx - 0.15 * w, y + 0.22 * w, 0.3 * w, 0.015 * w);
      }
    }
    QH.R2.deskRow = deskRow;

    // ---- Classroom ----
    // The front wall: warm cream plaster, the long green chalkboard with its ledge, the wall clock's face
    // (its hands are live), and the sun from the left windows laid across it as soft pane shapes.
    BAKE.clWall = (ctx, W, H, p, S, rnd) => {
      ctx.save();
      const f = enter(ctx, W, H),
        w = f.w,
        u = f.u,
        floorY = p.floor * H;
      ctx.fillStyle = lin(ctx, 0, 0, 0, floorY, [
        [0, "#cdbfa8"],
        [0.5, "#e2d6c1"],
        [1, "#d7c9b2"],
      ]);
      ctx.fillRect(-f.ox, 0, W, floorY);
      texture(ctx, 0.06, u / 9);
      // Away from the windows the room is dimmer: a cool shade over the right and along the ceiling.
      ctx.fillStyle = lin(ctx, 0.2 * w, 0, w + 0.1 * w, 0, [
        [0, "#3a3040", 0],
        [1, "#3a3040", 0.3],
      ]);
      ctx.fillRect(-f.ox, 0, W, floorY);
      ctx.fillStyle = lin(ctx, 0, 0, 0, 0.14 * H, [
        [0, "#3a3040", 0.3],
        [1, "#3a3040", 0],
      ]);
      ctx.fillRect(-f.ox, 0, W, 0.14 * H);
      // Skirting board.
      ctx.fillStyle = "#b8a68c";
      ctx.fillRect(-f.ox, floorY - 1.4 * u, W, 1.4 * u);
      // Chalkboard.
      const bx = p.board[0] * w,
        by = p.board[1] * H,
        bw = p.board[2] * w,
        bh = p.board[3] * H;
      ctx.fillStyle = rgba("#3a2a1a", 0.25);
      ctx.fillRect(bx - 0.6 * u, by + 1 * u, bw + 2.2 * u, bh + 1 * u);
      ctx.fillStyle = "#b9bcbd";
      ctx.fillRect(bx - 1 * u, by - 1 * u, bw + 2 * u, bh + 2 * u);
      ctx.fillStyle = lin(ctx, 0, by, 0, by + bh, [
        [0, "#2f4b3d"],
        [1, "#26402f"],
      ]);
      ctx.fillRect(bx, by, bw, bh);
      ctx.save();
      ctx.beginPath();
      ctx.rect(bx, by, bw, bh);
      ctx.clip();
      texture(ctx, 0.12, u / 10);
      // Old chalk, wiped: soft pale arcs, and a few faint lines of writing too blurred to read.
      ctx.filter = `blur(${1.2 * u}px)`;
      for (let i = 0; i < 7; i++) {
        const x = bx + rnd() * bw,
          y = by + (0.15 + 0.7 * rnd()) * bh;
        ctx.fillStyle = rgba("#dfe8df", 0.04 + 0.04 * rnd());
        ctx.beginPath();
        ctx.ellipse(x, y, (10 + 14 * rnd()) * u, (2 + 2 * rnd()) * u, (rnd() - 0.5) * 0.2, 0, TAU);
        ctx.fill();
      }
      ctx.filter = "none";
      ctx.strokeStyle = rgba("#eef4ee", 0.16);
      ctx.lineWidth = 0.35 * u;
      for (let l = 0; l < 4; l++) {
        let x = bx + 0.1 * bw,
          y = by + (0.22 + 0.13 * l) * bh;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let s = 0; s < 18 + 10 * rnd(); s++) {
          x += (0.9 + 0.8 * rnd()) * u;
          ctx.lineTo(x, y + (rnd() - 0.5) * 0.9 * u);
          if (rnd() < 0.15) {
            x += 1.2 * u;
            ctx.moveTo(x, y);
          }
        }
        ctx.stroke();
      }
      ctx.restore();
      // Panel joins and the ledge with chalk and a duster.
      ctx.fillStyle = "#9ea2a3";
      for (const t of [1 / 3, 2 / 3]) ctx.fillRect(bx + t * bw - 0.3 * u, by, 0.6 * u, bh);
      ctx.fillStyle = lin(ctx, 0, by + bh + 1 * u, 0, by + bh + 2.6 * u, [
        [0, "#d4d6d6"],
        [1, "#8f9495"],
      ]);
      ctx.fillRect(bx - 1.5 * u, by + bh + 1 * u, bw + 3 * u, 1.6 * u);
      ctx.fillStyle = "#f4f4ee";
      ctx.fillRect(bx + 0.2 * bw, by + bh + 0.3 * u, 2.4 * u, 0.7 * u);
      ctx.fillRect(bx + 0.23 * bw, by + bh + 0.4 * u, 1.6 * u, 0.6 * u);
      ctx.fillStyle = "#6a4a30";
      ctx.fillRect(bx + 0.7 * bw, by + bh - 0.4 * u, 5 * u, 1.4 * u);
      ctx.fillStyle = "#cfcac0";
      ctx.fillRect(bx + 0.7 * bw, by + bh + 0.5 * u, 5 * u, 0.5 * u);
      // Wall clock face (hands are drawn live by clHands).
      const cx = p.clock[0] * w,
        cy = p.clock[1] * H,
        cr = p.clock[2] * u;
      ctx.fillStyle = rgba("#3a2a1a", 0.22);
      ctx.beginPath();
      ctx.arc(cx + 0.6 * u, cy + 0.8 * u, cr * 1.08, 0, TAU);
      ctx.fill();
      ctx.fillStyle = lin(ctx, cx - cr, cy - cr, cx + cr, cy + cr, [
        [0, "#e9eaea"],
        [1, "#9ea2a4"],
      ]);
      ctx.beginPath();
      ctx.arc(cx, cy, cr * 1.08, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#fbfaf5";
      ctx.beginPath();
      ctx.arc(cx, cy, cr * 0.94, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#3b3b3b";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        ctx.save();
        ctx.translate(cx + Math.sin(a) * cr * 0.8, cy - Math.cos(a) * cr * 0.8);
        ctx.rotate(a);
        ctx.fillRect(-0.12 * u, -0.5 * u, 0.24 * u, i % 3 ? 0.6 * u : 1 * u);
        ctx.restore();
      }
      // Sunlight from the left windows: three tall pane-shaped patches leaning to the right.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const [x0, ww] of p.panes) {
        const x = x0 * w,
          pw = ww * w;
        ctx.fillStyle = lin(ctx, 0, 0.05 * H, 0, floorY, [
          [0, SUN, 0],
          [0.25, SUN, 0.42],
          [1, SUN, 0.26],
        ]);
        ctx.beginPath();
        ctx.moveTo(x, 0.05 * H);
        ctx.lineTo(x + pw, 0.05 * H);
        ctx.lineTo(x + pw + 0.12 * w, floorY);
        ctx.lineTo(x + 0.12 * w, floorY);
        ctx.closePath();
        ctx.filter = `blur(${1.4 * u}px)`;
        ctx.fill();
        ctx.filter = "none";
      }
      ctx.restore();
      ctx.restore();
    };

    // The clock's hands, showing the real time. The second hand sweeps smoothly, never ticking.
    LIVE.clHands = {
      init: () => ({}),
      draw(ctx, W, H, p) {
        ctx.save();
        const f = enter(ctx, W, H),
          cx = p.x * f.w,
          cy = p.y * H,
          r = p.r * f.u,
          now = new Date(),
          s = now.getSeconds() + now.getMilliseconds() / 1000,
          m = now.getMinutes() + s / 60,
          h = (now.getHours() % 12) + m / 60;
        ctx.lineCap = "round";
        for (const [a, len, wd, col] of [
          [h / 12, 0.48, 0.55, "#2a2a2a"],
          [m / 60, 0.72, 0.38, "#2a2a2a"],
          [s / 60, 0.78, 0.14, "#c0392b"],
        ]) {
          ctx.strokeStyle = col;
          ctx.lineWidth = wd * f.u;
          ctx.beginPath();
          ctx.moveTo(cx - Math.sin(a * TAU) * 0.12 * r, cy + Math.cos(a * TAU) * 0.12 * r);
          ctx.lineTo(cx + Math.sin(a * TAU) * len * r, cy - Math.cos(a * TAU) * len * r);
          ctx.stroke();
        }
        ctx.fillStyle = "#2a2a2a";
        ctx.beginPath();
        ctx.arc(cx, cy, 0.5 * f.u, 0, TAU);
        ctx.fill();
        ctx.restore();
      },
    };

    // Warm wood floor with sun stripes from the windows.
    BAKE.clFloor = (ctx, W, H, p, S, rnd) => {
      ctx.save();
      const f = enter(ctx, W, H),
        u = f.u,
        y0 = p.y * H;
      ctx.fillStyle = lin(ctx, 0, y0, 0, H, [
        [0, "#b98d5c"],
        [1, "#8a6038"],
      ]);
      ctx.fillRect(-f.ox, y0, W, H - y0);
      ctx.strokeStyle = rgba("#5a3a1c", 0.2);
      ctx.lineWidth = 0.15 * u;
      const vx = 0.52 * f.w;
      for (let x = -0.6 * f.w; x < 1.6 * f.w; x += 3.2 * u) {
        ctx.beginPath();
        ctx.moveTo(vx + (x - vx) * 0.45, y0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      // Board ends, staggered.
      for (let i = 0; i < 70; i++) {
        const t = rnd(),
          y = y0 + (H - y0) * t * t,
          x = -0.2 * f.w + rnd() * 1.4 * f.w;
        ctx.beginPath();
        ctx.moveTo(vx + (x - vx) * (0.45 + 0.55 * t * t), y);
        ctx.lineTo(vx + (x + 3.2 * u - vx) * (0.45 + 0.55 * t * t), y);
        ctx.stroke();
      }
      texture(ctx, 0.1, u / 7);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const [x0, ww] of p.panes) {
        const x = x0 * f.w;
        ctx.fillStyle = rgba(SUN, 0.3);
        ctx.beginPath();
        ctx.moveTo(x, y0);
        ctx.lineTo(x + ww * f.w, y0);
        ctx.lineTo(x + ww * f.w + 0.3 * f.w, H);
        ctx.lineTo(x + 0.22 * f.w, H);
        ctx.closePath();
        ctx.filter = `blur(${1.6 * u}px)`;
        ctx.fill();
        ctx.filter = "none";
      }
      ctx.restore();
      ctx.restore();
    };

    // Shafts of sun from the windows, slanting through the air down to the right, faint enough to see
    // only where the dust drifts through them.
    BAKE.clShafts = (ctx, W, H, p) => {
      ctx.save();
      const f = enter(ctx, W, H);
      ctx.globalCompositeOperation = "screen";
      ctx.filter = `blur(${2.5 * f.u}px)`;
      for (const [x0, ww] of p.panes) {
        const x = x0 * f.w,
          pw = ww * f.w;
        ctx.fillStyle = lin(ctx, x, 0, x + 0.5 * f.w, H, [
          [0, SUN, p.a || 0.1],
          [1, SUN, 0],
        ]);
        ctx.beginPath();
        ctx.moveTo(x - 0.15 * f.w, -0.05 * H);
        ctx.lineTo(x - 0.15 * f.w + pw, -0.05 * H);
        ctx.lineTo(x + pw + 0.35 * f.w, H);
        ctx.lineTo(x + 0.35 * f.w, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    // The teacher's desk at the front: a wooden desk with a stack of spare papers, a pen pot and a mug.
    BAKE.clTeacher = (ctx, W, H, p) => {
      ctx.save();
      const f = enter(ctx, W, H),
        u = f.u,
        x = p.x * f.w,
        y = p.y * H,
        w = p.w * f.w,
        h = 0.42 * w;
      ctx.fillStyle = rgba("#3a2412", 0.25);
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h, 0.56 * w, 0.04 * w, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [
        [0, "#a9c4d0"],
        [1, "#7e9eae"],
      ]);
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = rgba("#000", 0.1);
      ctx.fillRect(x + 0.04 * w, y + 0.12 * h, 0.92 * w, 0.02 * h);
      ctx.fillStyle = "#c8dbe3";
      ctx.fillRect(x - 0.02 * w, y - 0.04 * w, 1.04 * w, 0.05 * w);
      // Papers, pot, mug.
      ctx.fillStyle = "#f4f1e8";
      for (let i = 0; i < 5; i++) ctx.fillRect(x + 0.12 * w + 0.004 * w * i, y - 0.04 * w - 0.008 * w * i, 0.22 * w, 0.01 * w);
      ctx.fillStyle = "#4a6a7a";
      rr(ctx, x + 0.58 * w, y - 0.12 * w, 0.06 * w, 0.08 * w, 0.01 * w);
      ctx.fill();
      ctx.strokeStyle = "#c79a3a";
      ctx.lineWidth = 0.3 * u;
      ctx.beginPath();
      ctx.moveTo(x + 0.6 * w, y - 0.12 * w);
      ctx.lineTo(x + 0.59 * w, y - 0.17 * w);
      ctx.moveTo(x + 0.62 * w, y - 0.12 * w);
      ctx.lineTo(x + 0.635 * w, y - 0.16 * w);
      ctx.stroke();
      ctx.fillStyle = "#e9e2d4";
      rr(ctx, x + 0.76 * w, y - 0.1 * w, 0.07 * w, 0.07 * w, 0.01 * w);
      ctx.fill();
      ctx.restore();
    };

    // All the class's desks, far to near: list of [x, y, w, seats] in frame fractions.
    BAKE.clDesks = (ctx, W, H, p) => {
      ctx.save();
      const f = enter(ctx, W, H);
      for (const [x, y, w, seats, o] of p.list) deskRow(ctx, x * f.w, y * H, w * f.w, seats, o);
      ctx.restore();
    };

    // My own desk in the foreground: its top fills the bottom of the picture, with my exam paper,
    // a pencil and an eraser, and the window light across it.
    BAKE.clMine = (ctx, W, H, p, S, rnd) => {
      ctx.save();
      const f = enter(ctx, W, H),
        u = f.u,
        y = p.y * H;
      ctx.fillStyle = lin(ctx, 0, y, 0, H, [
        [0, "#a6c3d1"],
        [1, "#7f9fb0"],
      ]);
      ctx.fillRect(-f.ox, y, W, H - y);
      ctx.fillStyle = rgba("#fff", 0.35);
      ctx.fillRect(-f.ox, y, W, 0.25 * u);
      texture(ctx, 0.05, u / 8);
      // Paper, angled, with ruled lines and a box of answers half filled.
      const px = p.paper * f.w,
        py = y + 3 * u;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.06);
      ctx.fillStyle = rgba("#2a3a44", 0.25);
      ctx.fillRect(0.6 * u, 0.8 * u, 30 * u, 26 * u);
      ctx.fillStyle = "#fbf9f3";
      ctx.fillRect(0, 0, 30 * u, 26 * u);
      ctx.fillStyle = rgba("#2a3550", 0.28);
      for (let l = 0; l < 9; l++) {
        const len = (l % 3 === 0 ? 10 : 18 + 8 * rnd()) * u;
        ctx.fillRect(3 * u, (3 + 2.4 * l) * u, len, 0.35 * u);
      }
      ctx.strokeStyle = rgba("#2a3550", 0.25);
      ctx.lineWidth = 0.2 * u;
      for (let b = 0; b < 4; b++) ctx.strokeRect((3 + 6 * b) * u, 21 * u, 4 * u, 2.6 * u);
      ctx.restore();
      // Pencil and eraser.
      ctx.save();
      ctx.translate(px + 34 * u, py + 8 * u);
      ctx.rotate(-0.5);
      ctx.fillStyle = "#e8b23a";
      ctx.fillRect(0, 0, 16 * u, 1.1 * u);
      ctx.fillStyle = "#f0d2a4";
      ctx.beginPath();
      ctx.moveTo(16 * u, 0);
      ctx.lineTo(18.2 * u, 0.55 * u);
      ctx.lineTo(16 * u, 1.1 * u);
      ctx.fill();
      ctx.fillStyle = "#c8a0a0";
      ctx.fillRect(-1.6 * u, 0, 1.6 * u, 1.1 * u);
      ctx.restore();
      ctx.fillStyle = "#f2f0ea";
      rr(ctx, px + 38 * u, py + 14 * u, 4 * u, 2.2 * u, 0.4 * u);
      ctx.fill();
      ctx.fillStyle = "#5a8aa8";
      ctx.fillRect(px + 38 * u, py + 14 * u, 1.6 * u, 2.2 * u);
      // Window light over the desk.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, -f.ox, 0, f.w * 0.6, 0, [
        [0, SUN, 0.3],
        [1, SUN, 0],
      ]);
      ctx.fillRect(-f.ox, y, W, H - y);
      ctx.restore();
      ctx.restore();
    };
  })(),
  (function () {
    "use strict";
    const QH = window.QH,
      BAKE = QH.BAKE,
      LIVE = QH.LIVE,
      { lin, rad, rgba, texture, shade } = QH,
      { enter, glowAt, pool, rr, student } = QH.R2,
      TAU = QH.TAU;

    // ---- Exam hall ----
    // Seen from the left block, a third of the way back, on the aisle: the tiered rows step down to a
    // low stage with the invigilator's table and a big clock. Cool daylight falls from a band of high
    // windows over the stage; the wood of the seats and desks keeps the room warm.
    const DAY = "#dfe9f2";

    BAKE.ehWall = (ctx, W, H, p, S, rnd) => {
      ctx.save();
      const f = enter(ctx, W, H),
        w = f.w,
        u = f.u,
        x0 = -f.ox,
        stage = p.stage * H;
      // Front wall, paler towards the windows.
      ctx.fillStyle = lin(ctx, 0, 0, 0, stage, [
        [0, "#8c96a3"],
        [0.3, "#b6bec6"],
        [1, "#a7aeb4"],
      ]);
      ctx.fillRect(x0, 0, W, stage);
      texture(ctx, 0.05, u / 9);
      // High windows: a band of tall panes with mullions, glowing with an overcast sky.
      const wy = p.win[0] * H,
        wh = p.win[1] * H,
        n = 9,
        pw = (0.8 * w) / n;
      for (let i = 0; i < n; i++) {
        const x = 0.1 * w + i * pw;
        ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [
          [0, "#f4f7fa"],
          [1, "#c9d6e2"],
        ]);
        ctx.fillRect(x + 0.4 * u, wy, pw - 0.8 * u, wh);
        ctx.fillStyle = rgba("#7d8894", 0.7);
        ctx.fillRect(x + 0.4 * u, wy + 0.5 * wh, pw - 0.8 * u, 0.35 * u);
      }
      glowAt(ctx, DAY, 0.5 * w, wy + 0.5 * wh, 0.6 * w, 0.35);
      // Wood panelling on the lower wall behind the stage.
      const py = p.panel * H;
      ctx.fillStyle = lin(ctx, 0, py, 0, stage, [
        [0, "#9a7656"],
        [1, "#6e5038"],
      ]);
      ctx.fillRect(x0, py, W, stage - py);
      ctx.fillStyle = rgba("#3a2618", 0.3);
      for (let x = 0.02 * w; x < w; x += 6 * u) ctx.fillRect(x, py, 0.18 * u, stage - py);
      ctx.fillStyle = rgba("#fff", 0.2);
      ctx.fillRect(x0, py, W, 0.3 * u);
      // Two warm wall lights on the panelling, each with its pool on the wood.
      for (const lx of [0.2, 0.8]) {
        const x = lx * w,
          y = py + 0.35 * (stage - py);
        ctx.fillStyle = "#e8d8b0";
        rr(ctx, x - 0.8 * u, y - 1.6 * u, 1.6 * u, 3.2 * u, 0.6 * u);
        ctx.fill();
        glowAt(ctx, "#ffc98a", x, y, 22 * u, 0.8);
        pool(ctx, x, y + 3 * u, 16 * u, 1.5, "#ffb870", 0.3);
      }
      // Clock on the panelling, centred (hands drawn live).
      const cx = p.clock[0] * w,
        cy = p.clock[1] * H,
        cr = p.clock[2] * u;
      ctx.fillStyle = rgba("#2a1a10", 0.3);
      ctx.beginPath();
      ctx.arc(cx + 0.4 * u, cy + 0.6 * u, cr * 1.1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#2c2c2e";
      ctx.beginPath();
      ctx.arc(cx, cy, cr * 1.1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#f6f5ef";
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#3b3b3b";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        ctx.save();
        ctx.translate(cx + Math.sin(a) * cr * 0.82, cy - Math.cos(a) * cr * 0.82);
        ctx.rotate(a);
        ctx.fillRect(-0.1 * u, -0.4 * u, 0.2 * u, i % 3 ? 0.5 * u : 0.85 * u);
        ctx.restore();
      }
      // Angled side walls closing the hall in at both edges (the hall is a wide pentagon).
      for (const side of [-1, 1]) {
        const ex = side < 0 ? x0 : W - f.ox,
          ix = (side < 0 ? 0.07 : 0.93) * w;
        ctx.fillStyle = lin(ctx, ex, 0, ix, 0, [
          [0, "#4c4f58"],
          [1, "#767c86"],
        ]);
        ctx.beginPath();
        ctx.moveTo(ex, -1);
        ctx.lineTo(ix, -1);
        ctx.lineTo(ix, stage);
        ctx.lineTo(ex, stage + 0.12 * H);
        ctx.closePath();
        ctx.fill();
      }
      // The stage: a low platform with a lit edge, and the invigilator's long table on it.
      ctx.fillStyle = lin(ctx, 0, stage, 0, stage + 3 * u, [
        [0, "#8e6c4c"],
        [1, "#5a4030"],
      ]);
      ctx.fillRect(0.07 * w, stage, 0.86 * w, 3 * u);
      ctx.fillStyle = rgba("#fff", 0.3);
      ctx.fillRect(0.07 * w, stage, 0.86 * w, 0.25 * u);
      const tx = p.table[0] * w,
        tw = p.table[1] * w;
      ctx.fillStyle = "#4a3a30";
      ctx.fillRect(tx, stage - 4.6 * u, tw, 4.4 * u);
      ctx.fillStyle = "#6d5644";
      ctx.fillRect(tx - 0.4 * u, stage - 5 * u, tw + 0.8 * u, 0.6 * u);
      ctx.fillStyle = "#efece4";
      ctx.fillRect(tx + 0.15 * tw, stage - 5.5 * u, 0.2 * tw, 0.5 * u);
      ctx.fillRect(tx + 0.6 * tw, stage - 5.4 * u, 0.14 * tw, 0.4 * u);
      // Daylight reaching down the front of the hall.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = lin(ctx, 0, wy, 0, stage + 0.1 * H, [
        [0, DAY, 0.25],
        [1, DAY, 0],
      ]);
      ctx.fillRect(0.1 * w, wy, 0.8 * w, stage + 0.1 * H - wy);
      ctx.restore();
      ctx.restore();
    };

    // The tiered rows, far to near. Each row: a long wooden desk counter, the students behind it seen
    // from behind, then the tops of the wooden seat backs in front of them. The aisle steps run down
    // between the left block (ours) and the centre block.
    BAKE.ehRows = (ctx, W, H, p, S, rnd) => {
      ctx.save();
      const f = enter(ctx, W, H),
        w = f.w,
        u = f.u,
        shirts = ["#5a6f8a", "#a8574a", "#d8d2c4", "#4a6a52", "#c9a24a", "#6a7a8a", "#8a6aa0", "#3e5a7a", "#b07a5a", "#2e2e36", "#7a8a5a"],
        hairs = ["#2a1a12", "#1e1612", "#5a3a22", "#6a4a2a", "#3a2a20", "#14100e", "#8a6a3a"],
        styles = ["short", "short", "long", "tail", "bun", "short", "long"];
      // The raked floor under all the rows, darker towards us.
      ctx.fillStyle = lin(ctx, 0, p.rows[0][0] * H - 3 * u, 0, H, [
        [0, "#4a4750"],
        [1, "#2a2830"],
      ]);
      ctx.fillRect(-f.ox, p.rows[0][0] * H - 3 * u, W, H);
      for (const [y0, k, fill] of p.rows) {
        const y = y0 * H,
          K = k * u,
          gap = 1.25 * K;
        // Carpeted step under the row.
        ctx.fillStyle = lin(ctx, 0, y, 0, y + 1.1 * K, [
          [0, "#4a4650"],
          [1, "#38353d"],
        ]);
        ctx.fillRect(-f.ox, y + 0.2 * K, W, 1.1 * K);
        for (const [a, b] of p.blocks) {
          const xa = a * w,
            xb = b * w;
          // Desk counter.
          ctx.fillStyle = lin(ctx, 0, y - 0.25 * K, 0, y, [
            [0, "#d6ab78"],
            [1, "#b58658"],
          ]);
          ctx.fillRect(xa, y - 0.25 * K, xb - xa, 0.25 * K);
          ctx.fillStyle = "#7a5636";
          ctx.fillRect(xa, y, xb - xa, 0.32 * K);
          ctx.fillStyle = rgba("#fff", 0.25);
          ctx.fillRect(xa, y - 0.25 * K, xb - xa, 0.03 * K + 0.4);
          // Papers on the counter, then students and seat backs.
          for (let x = xa + 0.6 * K; x < xb - 0.5 * K; x += gap) {
            const on = rnd() < fill;
            if (on) {
              ctx.fillStyle = "#f4f1e8";
              ctx.fillRect(x - 0.22 * K, y - 0.2 * K, 0.44 * K, 0.14 * K);
              const i = (rnd() * 1e3) | 0;
              student(ctx, x, y - 0.05 * K, 0.9 * K, shirts[i % shirts.length], hairs[i % hairs.length], styles[i % styles.length], rnd() - 0.5);
            }
            ctx.fillStyle = lin(ctx, x - 0.5 * K, 0, x + 0.5 * K, 0, [
              [0, "#a97a4e"],
              [1, "#7d5a3a"],
            ]);
            rr(ctx, x - 0.5 * K, y + 0.55 * K, K, 0.6 * K, 0.18 * K);
            ctx.fill();
            ctx.fillStyle = rgba("#fff", 0.18);
            ctx.fillRect(x - 0.42 * K, y + 0.57 * K, 0.84 * K, 0.06 * K);
          }
        }
        // Aisle steps between the blocks: a lit nosing on each step.
        const ax = p.aisle[0] * w,
          aw = p.aisle[1] * w;
        ctx.fillStyle = "#3d3a42";
        ctx.fillRect(ax, y - 0.4 * K, aw, 1.7 * K);
        ctx.fillStyle = rgba("#d8c8a0", 0.5);
        ctx.fillRect(ax, y + 0.2 * K, aw, 0.08 * K);
        // A little shade under each row onto the step below.
        ctx.fillStyle = lin(ctx, 0, y + 1.15 * K, 0, y + 1.6 * K, [
          [0, "#000", 0.25],
          [1, "#000", 0],
        ]);
        ctx.fillRect(-f.ox, y + 1.15 * K, W, 0.45 * K);
      }
      ctx.restore();
    };

    // My own place: the wooden counter across the bottom, with my exam paper, pencil and eraser.
    BAKE.ehMine = (ctx, W, H, p, S, rnd) => {
      ctx.save();
      const f = enter(ctx, W, H),
        u = f.u,
        y = p.y * H;
      ctx.fillStyle = lin(ctx, 0, y, 0, H, [
        [0, "#d2a672"],
        [1, "#a37548"],
      ]);
      ctx.fillRect(-f.ox, y, W, H - y);
      ctx.fillStyle = rgba("#fff", 0.35);
      ctx.fillRect(-f.ox, y, W, 0.25 * u);
      ctx.strokeStyle = rgba("#6a4426", 0.18);
      ctx.lineWidth = 0.2 * u;
      for (let i = 0; i < 6; i++) {
        const yy = y + (1 + 2.4 * i) * u;
        ctx.beginPath();
        ctx.moveTo(-f.ox, yy);
        ctx.bezierCurveTo(0.3 * f.w, yy + 0.5 * u, 0.6 * f.w, yy - 0.5 * u, W - f.ox, yy);
        ctx.stroke();
      }
      texture(ctx, 0.08, u / 8);
      const px = p.paper * f.w,
        py = y + 2.6 * u;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(0.05);
      ctx.fillStyle = rgba("#3a2410", 0.25);
      ctx.fillRect(0.6 * u, 0.8 * u, 28 * u, 24 * u);
      ctx.fillStyle = "#fbf9f3";
      ctx.fillRect(0, 0, 28 * u, 24 * u);
      ctx.fillStyle = rgba("#2a3550", 0.28);
      for (let l = 0; l < 8; l++) ctx.fillRect(3 * u, (3 + 2.4 * l) * u, (l % 3 === 0 ? 9 : 16 + 7 * rnd()) * u, 0.35 * u);
      ctx.restore();
      ctx.save();
      ctx.translate(px - 4 * u, py + 6 * u);
      ctx.rotate(0.45);
      ctx.fillStyle = "#3a5a8a";
      ctx.fillRect(0, 0, 14 * u, 1 * u);
      ctx.fillStyle = "#e8e4da";
      ctx.fillRect(14 * u, 0.1 * u, 1.6 * u, 0.8 * u);
      ctx.restore();
      ctx.restore();
    };

    // The invigilator walking slowly along the front of the hall now and then, there and back.
    LIVE.ehWalker = {
      init: (p, S, rnd) => ({ t: -(p.first || 8), dir: 1, rnd }),
      draw(ctx, W, H, p, st, t, dt, S) {
        st.t += dt;
        const span = p.walk || 40;
        if (st.t < 0) return;
        if (st.t > span) {
          st.t = -(p.every || 50) * (0.6 + 0.8 * st.rnd());
          st.dir = -st.dir;
          return;
        }
        ctx.save();
        const f = enter(ctx, W, H),
          u = f.u,
          q = st.t / span,
          x = (st.dir > 0 ? p.x0 + (p.x1 - p.x0) * q : p.x1 - (p.x1 - p.x0) * q) * f.w,
          y = p.y * H,
          k = p.s * u,
          bob = Math.abs(Math.sin(st.t * 3.2)) * 0.12 * k,
          fade = Math.min(1, st.t / 2, (span - st.t) / 2);
        ctx.globalAlpha = fade;
        // Legs (alternating), long dark coat, head; seen from the front, so a little lighter face.
        const sw = Math.sin(st.t * 3.2) * 0.3 * k;
        ctx.fillStyle = "#2a2a32";
        ctx.fillRect(x - 0.45 * k + sw * 0.5, y - 3.2 * k, 0.4 * k, 3.2 * k);
        ctx.fillRect(x + 0.05 * k - sw * 0.5, y - 3.2 * k, 0.4 * k, 3.2 * k);
        ctx.fillStyle = "#3e4656";
        rr(ctx, x - 0.85 * k, y - 7.6 * k - bob, 1.7 * k, 4.8 * k, 0.6 * k);
        ctx.fill();
        ctx.fillStyle = "#d4a888";
        ctx.beginPath();
        ctx.ellipse(x, y - 8.4 * k - bob, 0.5 * k, 0.6 * k, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#4a3a2e";
        ctx.beginPath();
        ctx.ellipse(x, y - 8.75 * k - bob, 0.52 * k, 0.3 * k, 0, Math.PI, TAU);
        ctx.fill();
        ctx.restore();
      },
    };
  })(),
  // == Scenes: QH.GROUPS and QH.SCENES = [{id, name, group, accent, music, sounds:{id:level}, layers:[[layerName, opts]]}].
  (function () {
    "use strict";
    const e = window.QH;
    ((e.GROUPS = ["Rain", "Water", "Nature", "Sky", "Indoors", "Playful"]),
      (e.SCENES = [
        {
          id: "forest-rain",
          name: "Forest rain",
          group: "Rain",
          accent: "#9cc9a8",
          music: "lofi",
          sounds: { rain: 0.6, trees: 0.22, drips: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#2b3a39"],
                  [0.55, "#41544f"],
                  [1, "#5e7068"],
                ],
              },
            ],
            [
              "mountains",
              {
                y: 0.3,
                h: 0.18,
                col: "#4b5f59",
                top: "#586c66",
                haze: "#62756d",
                sharp: 0.35,
                la: 0.14,
                da: 0.16,
                mist: 0.6,
                mistCol: "#6f8279",
                d: 0.04,
              },
            ],
            ["band", { y: 0.52, h: 0.12, col: "#7f918a", a: 0.6 }],
            [
              "trees",
              {
                kind: "pine",
                y: 0.6,
                h: [9, 22],
                n: 70,
                col: "#3a4d47",
                lit: "#526860",
                haze: "#6f8279",
                hazeA: 0.65,
                hazeTop: 0.3,
                d: 0.18,
              },
            ],
            [
              "fog",
              {
                bands: [{ y: 0.6, h: 0.07, a: 0.5, sp: 0.006 }],
                col: "#a4b4ab",
                d: 0.22,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.8,
                h: [18, 38],
                n: 32,
                col: "#22312b",
                lit: "#3a4f46",
                haze: "#52665c",
                hazeA: 0.35,
                fill: "#1c2823",
                d: 0.45,
              },
            ],
            [
              "fog",
              {
                bands: [{ y: 0.82, h: 0.05, a: 0.3, sp: 0.012 }],
                col: "#9fb0a6",
                d: 0.5,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 1.1,
                h: [70, 95],
                n: 5,
                col: "#0f1814",
                lit: "#1f2c26",
                avoid: [0.5, 0.28, 0.001],
                d: 0.85,
              },
            ],
            [
              "rain",
              {
                n: 340,
                wind: 0.07,
                col: "#d3e0d8",
                a: 0.42,
                splash: 0.83,
                splashH: 0.17,
                splashN: 50,
                d: 0.7,
              },
            ],
          ],
        },
        {
          id: "rain-glass",
          name: "Rain on glass",
          group: "Rain",
          accent: "#ffb86b",
          music: "jazz",
          sounds: { window: 0.6, rain: 0.25, city: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#151826"],
                  [0.6, "#211f2f"],
                  [1, "#2c2332"],
                ],
              },
            ],
            ["bokeh", { n: 80 }],
            ["band", { y: 0.95, h: 0.3, col: "#120f18", a: 0.5, under: 1 }],
            ["glass", { n: 1.3, run: 1.5, d: 0.6 }],
          ],
        },
        {
          id: "rainy-street",
          name: "Rainy street",
          group: "Rain",
          accent: "#ff6fb1",
          music: "lofi",
          sounds: { rain: 0.5, city: 0.22, heavyrain: 0.1 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0d0e1c"],
                  [0.5, "#251a33"],
                  [1, "#3b2a3d"],
                ],
              },
            ],
            ["glow", { x: 0.5, y: 0.46, r: 0.45, col: "#ff7a5a", a: 0.22 }],
            ["street", {}],
            ["neon", {}],
            [
              "fog",
              {
                bands: [{ y: 0.42, h: 0.06, a: 0.18, sp: 0.004 }],
                col: "#ffb0c8",
              },
            ],
            [
              "rain",
              {
                n: 300,
                wind: 0.04,
                col: "#d8d0ea",
                a: 0.5,
                splash: 0.6,
                splashH: 0.38,
                splashN: 90,
                d: 0.6,
              },
            ],
          ],
        },
        {
          id: "thunderstorm",
          name: "Thunderstorm",
          group: "Rain",
          accent: "#a9b8ff",
          music: "focus",
          sounds: { heavyrain: 0.55, thunder: 0.55, wind: 0.22 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#12161f"],
                  [0.5, "#232a37"],
                  [1, "#353b47"],
                ],
              },
            ],
            [
              "clouds",
              {
                n: 8,
                y0: 0,
                y1: 0.3,
                w: 0.5,
                lit: "#4b5363",
                col: "#343a47",
                dark: "#1b1f28",
                a: 0.95,
                speed: 0.012,
                d: 0.05,
              },
            ],
            ["lightning", { every: 13, y: 0.6, d: 0.05 }],
            [
              "mountains",
              {
                y: 0.56,
                h: 0.07,
                col: "#1d2129",
                sharp: 0,
                oct: 3,
                facets: !1,
                d: 0.1,
              },
            ],
            ["ground", { y: 0.65, col: "#191c22", col2: "#0c0e12", d: 0.2 }],
            [
              "hut",
              { x: 0.7, y: 0.655, s: 1.5, col: "#0b0d11", win: "#ffcf7a" },
            ],
            [
              "trees",
              {
                kind: "bare",
                y: 0.67,
                h: [10, 18],
                count: 5,
                x0: 0.04,
                x1: 0.45,
                col: "#0a0c10",
                d: 0.3,
              },
            ],
            [
              "grass",
              {
                y: 0.99,
                h: 6,
                n: 200,
                col: "#07080b",
                col2: "#111318",
                yj: 0.05,
                d: 0.6,
              },
            ],
            [
              "rain",
              {
                n: 520,
                wind: 0.22,
                a: 0.52,
                col: "#c6cfdd",
                speed: 1.25,
                d: 0.7,
              },
            ],
          ],
        },
        {
          id: "tent",
          name: "Tent at night",
          group: "Rain",
          accent: "#ffc27a",
          music: "focus",
          sounds: { tent: 0.6, wind: 0.12, owl: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#05070c"],
                  [1, "#0b0e14"],
                ],
              },
            ],
            [
              "view",
              {
                rect: "door",
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#0c1322"],
                        [0.7, "#1b2638"],
                        [1, "#253246"],
                      ],
                    },
                  ],
                  [
                    "mountains",
                    {
                      y: 0.35,
                      h: 0.2,
                      col: "#151e2c",
                      sharp: 0.3,
                      facets: !1,
                      mist: 0.4,
                      mistCol: "#2a3648",
                    },
                  ],
                  [
                    "trees",
                    {
                      kind: "pine",
                      y: 0.65,
                      h: [10, 20],
                      n: 50,
                      col: "#0c121c",
                      lit: !1,
                      dark: !1,
                    },
                  ],
                  ["ground", { y: 0.66, col: "#0d121a", col2: "#06080c" }],
                  [
                    "trees",
                    {
                      kind: "pine",
                      y: 0.9,
                      h: [25, 45],
                      n: 10,
                      col: "#05080d",
                      lit: !1,
                      dark: !1,
                    },
                  ],
                ],
              },
            ],
            [
              "rain",
              { n: 260, wind: 0.05, a: 0.38, clip: "door", col: "#b9c7da" },
            ],
            ["tent", { col: "#a65a2a" }],
            [
              "lights",
              {
                list: (e) => [
                  {
                    x: e.store.lantern.x,
                    y: e.store.lantern.y,
                    r: 0.55,
                    col: "#ffad52",
                    a: 0.42,
                    f: 0.35,
                  },
                  {
                    x: e.store.lantern.x,
                    y: e.store.lantern.y,
                    r: 0.06,
                    col: "#fff1c4",
                    a: 0.8,
                    f: 0.3,
                  },
                ],
              },
            ],
          ],
          room: {},
        },
        {
          id: "greenhouse",
          name: "Greenhouse in the rain",
          group: "Rain",
          accent: "#ffc879",
          music: "lofi",
          sounds: { rain: 0.32, window: 0.18, drips: 0.16 },
          modes: { drips: "t" },
          layers: [
            ["ghOutside", { d: 0.05 }],
            ["ghRain", { n: 150, runs: 16, d: 0.1 }],
            ["ghGlass", { d: 0.2 }],
            ["ghBench", { d: 0.45 }],
            ["ghPots", { d: 0.5 }],
            ["ghShade", { d: 0.58 }],
            ["ghLamp", { d: 0.6 }],
            ["drift", { kind: "dust", n: 14, a: 0.6, d: 0.6 }],
            ["ghLeaves", { d: 0.9 }],
            ["shadowCorners", { a: 0.35, d: 1 }],
          ],
        },
        {
          id: "attic",
          name: "Attic in a storm",
          group: "Rain",
          accent: "#ffbf73",
          music: "strings",
          sounds: { window: 0.32, rain: 0.16, thunder: 0.18, wind: 0.1 },
          layers: [
            [
              "wall",
              {
                col: "#2e1e13",
                top: "#1a110a",
                bottom: "#1c120b",
                planks: 7,
                tex: 0.12,
              },
            ],
            [
              "view",
              {
                blur: 0.35,
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#141a30"],
                        [0.55, "#2a3452"],
                        [1, "#4a5474"],
                      ],
                    },
                  ],
                  [
                    "wisps",
                    { n: 26, y: 0.52, h: 0.25, w: 0.3, flat: 0.3, col: "#8a96b6", a: 0.26, mode: "screen" },
                  ],
                  [
                    "wisps",
                    { n: 26, y: 0.2, h: 0.3, w: 0.3, flat: 0.32, col: "#0a0e1c", a: 0.45 },
                  ],
                  [
                    "city",
                    { y: 0.92, h: [16, 34], w: [8, 16], col: "#141826", lit: 0.18, haze: "#2a3248" },
                  ],
                  [
                    "city",
                    { y: 1.04, h: [26, 48], w: [12, 22], col: "#0b0e18", lit: 0.22 },
                  ],
                ],
              },
            ],
            ["lightning", { every: 38, y: 0.55, flash: 0.22, clip: "win" }],
            ["rain", { n: 220, wind: 0.08, a: 0.32, col: "#c8d2e8", clip: "win" }],
            ["glass", { clip: "win", n: 0.55, run: 0.8 }],
            ["frame", { col: "#3a2616", t: 2.2, bars: [2, 2] }],
            ["atRoof", { foot: 0.64, lamp: 0.8 }],
            ["desk", { col: "#4e3020" }],
            [
              "pool",
              { list: [{ x: 0.74, y: 0.02, r: 0.45, col: "#ffb060", a: 0.32 }] },
            ],
            [
              "props",
              {
                list: [
                  { k: "upright", ax: 0.04, n: 6 },
                  { k: "candle", ax: 0.17 },
                  { k: "books", ax: 0.25, n: 3 },
                  { k: "cat", ax: 0.36, s: 0.85, rim: "#ffcf8a" },
                  { k: "notebook", ax: 0.53 },
                  { k: "mug", ax: 0.65, col: "#5f7f9a" },
                  { k: "lamp", ax: 0.8, dir: -1 },
                  { k: "plant", ax: 0.93, s: 0.8, n: 7 },
                ],
              },
            ],
            [
              "lights",
              {
                list: (e) => [
                  { x: e.store.lamp.x, y: e.store.lamp.y, r: 0.55, col: "#ffc070", a: 0.45, f: 0.05 },
                  ...(e.store.candles || []).map((c) => ({ x: c.x, y: c.y, r: 0.22, col: "#ffb45a", a: 0.4, f: 0.8 })),
                ],
              },
            ],
            [
              "smoke",
              { from: "mug", rate: 3, life: 4, rise: 10, size: 1.1, a: 0.1 },
            ],
            ["drift", { kind: "dust", n: 18, a: 0.25 }],
            ["shadowCorners", { a: 0.45 }],
          ],
          room: { shape: "oval", win: { w: 0.34, h: 0.54, y: 0.07 } },
        },
        {
          id: "aquarium",
          name: "Aquarium",
          group: "Water",
          accent: "#5fd3e8",
          music: "focus",
          sounds: { bubbles: 0.45, underwater: 0.18, brown: 0.1 },
          layers: [
            [
              "wall",
              { col: "#17140f", top: "#0d0b09", bottom: "#080605", tex: 0.08 },
            ],
            ["tank", {}],
            ["caustics", { region: "tank", a: 0.09, scale: 0.8 }],
            [
              "kelp",
              {
                region: "tank",
                n: 9,
                h: [0.3, 0.72],
                col: "#2f8f5a",
                far: "#1d5a4a",
                lit: "#8fe08a",
                w: 1,
                y: 0.94,
                segs: 12,
                sway: 0.06,
              },
            ],
            [
              "fish",
              {
                region: "tank",
                n: 12,
                kinds: ["tang", "clown", "yellow", "neon", "red", "angel"],
                y0: 0.15,
                y1: 0.78,
                size: 0.75,
                haze: "#145a73",
                hazeA: 0.3,
              },
            ],
            ["bubbler", { x: 0.84 }],
            ["tankGlass", {}],
            ["shadowCorners", { a: 0.45 }],
          ],
          room: {},
        },
        {
          id: "coral-reef",
          name: "Coral reef",
          group: "Water",
          accent: "#4fd6ff",
          music: "village",
          sounds: { underwater: 0.5, bubbles: 0.18 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#35b0d6"],
                  [0.5, "#177ba8"],
                  [1, "#0a466a"],
                ],
              },
            ],
            [
              "rays",
              { x: 0.5, y: -0.1, n: 12, i: 0.28, col: "#e0fbff", d: 0.05 },
            ],
            [
              "wisps",
              { y: 0.55, h: 0.2, col: "#0f5a80", a: 0.25, n: 20, flat: 0.25 },
            ],
            [
              "seabed",
              { y: 0.8, h: 0.05, col: "#d8c69a", col2: "#7d6a4a", d: 0.3 },
            ],
            ["caustics", { a: 0.11, y0: 0.68, d: 0.3 }],
            [
              "corals",
              {
                y: 0.78,
                yj: 0.14,
                n: 16,
                haze: "#1f6e94",
                hazeA: 0.45,
                d: 0.4,
              },
            ],
            [
              "kelp",
              {
                n: 10,
                h: [0.06, 0.16],
                col: "#3fae6a",
                far: "#3fae6a",
                y: 1,
                yj: 0.12,
                w: 0.6,
                leaves: !1,
                sway: 0.09,
                d: 0.5,
              },
            ],
            [
              "fish",
              {
                n: 16,
                kinds: ["tang", "clown", "yellow", "purple", "red"],
                y0: 0.2,
                y1: 0.75,
                haze: "#1f6e94",
                school: 14,
                schoolKind: "neon",
                d: 0.6,
              },
            ],
            ["drift", { kind: "marine", n: 18, d: 0.7 }],
            ["drift", { kind: "bubble", n: 3, d: 0.7 }],
          ],
        },
        {
          id: "deep-sea",
          name: "Deep sea",
          group: "Water",
          accent: "#b39dff",
          music: "sleep",
          sounds: { underwater: 0.55, whale: 0.35, brown: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#07263f"],
                  [0.4, "#041628"],
                  [1, "#02060c"],
                ],
              },
            ],
            ["rays", { x: 0.45, n: 7, i: 0.1, col: "#5fb8ff" }],
            ["whale", { y: 0.42, col: "#020a12", a: 0.65, d: 0.1 }],
            ["drift", { kind: "marine", n: 90, a: 0.55, d: 0.3 }],
            ["jelly", { n: 7, d: 0.5 }],
            ["drift", { kind: "spark", n: 16, d: 0.6 }],
          ],
        },
        {
          id: "kelp-forest",
          name: "Kelp forest",
          group: "Water",
          accent: "#8fe0a0",
          music: "focus",
          sounds: { underwater: 0.5, bubbles: 0.1, whale: 0.1 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#4aa9ad"],
                  [0.45, "#1e6b74"],
                  [1, "#0b3238"],
                ],
              },
            ],
            ["rays", { x: 0.62, n: 10, i: 0.22, col: "#eafff0", d: 0.05 }],
            [
              "kelp",
              {
                n: 10,
                h: [0.65, 1],
                col: "#2f6a52",
                far: "#2c6a6a",
                lit: "#7fcf8a",
                w: 1.4,
                y: 1.02,
                sway: 0.03,
                speed: 0.4,
                d: 0.25,
              },
            ],
            [
              "fish",
              {
                n: 2,
                school: 24,
                schoolKind: "silver",
                y0: 0.3,
                y1: 0.5,
                haze: "#1d6a73",
                hazeA: 0.6,
                d: 0.4,
              },
            ],
            [
              "seabed",
              { y: 0.95, h: 0.03, col: "#4c5a4f", col2: "#1d2620", d: 0.5 },
            ],
            ["caustics", { a: 0.07, y0: 0, d: 0.5 }],
            [
              "kelp",
              {
                n: 6,
                h: [0.85, 1.15],
                col: "#24563a",
                far: "#2b5f45",
                lit: "#9be08a",
                w: 2.4,
                y: 1.04,
                sway: 0.035,
                d: 0.7,
              },
            ],
            ["drift", { kind: "marine", n: 30, d: 0.8 }],
          ],
        },
        {
          id: "koi-pond",
          name: "Koi pond",
          group: "Water",
          accent: "#ff9a5a",
          music: "village",
          sounds: { stream: 0.32, birds: 0.22, chimes: 0.1 },
          layers: [
            ["pond", {}],
            ["caustics", { a: 0.06, scale: 1.4 }],
            ["koi", { n: 7 }],
            [
              "lilies",
              {
                list: [
                  [0.16, 0.24, 7, 1],
                  [0.27, 0.32, 4.5],
                  [0.82, 0.7, 8, 1],
                  [0.7, 0.84, 5],
                  [0.12, 0.8, 6],
                  [0.88, 0.2, 6, 1],
                  [0.58, 0.12, 4],
                  [0.45, 0.9, 5],
                ],
              },
            ],
            ["pondStones", {}],
            ["ripples", { every: 1.4 }],
            ["drift", { kind: "petal", n: 6, vx: 0.006, vy: 0.004 }],
          ],
        },
        {
          id: "ocean-night",
          name: "Moonlit ocean",
          group: "Water",
          accent: "#9fc0ff",
          music: "sleep",
          sounds: { waves: 0.6, wind: 0.14 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0a1230"],
                  [0.55, "#1f2a55"],
                  [1, "#3b4b79"],
                ],
              },
            ],
            ["stars", { n: 260, y1: 0.52 }],
            ["moon", { x: 0.62, y: 0.24, r: 4 }],
            [
              "clouds",
              {
                n: 5,
                y0: 0.08,
                y1: 0.36,
                lit: "#8b9ccc",
                col: "#4a5885",
                dark: "#2a3358",
                a: 0.7,
                speed: 0.004,
                d: 0.05,
              },
            ],
            [
              "ground",
              { y: 0.58, col: "#1b2b54", col2: "#070d1f", tex: 0.06, d: 0.1 },
            ],
            ["band", { y: 0.58, h: 0.012, col: "#9fb2e8", a: 0.4 }],
            [
              "ground",
              { y: 0.87, wave: 0.012, col: "#262b40", col2: "#11131d", d: 0.5 },
            ],
            [
              "sea",
              {
                y: 0.58,
                lx: 0.62,
                glint: "#e9eeff",
                shore: 0.86,
                foam: "#c9d6f0",
                surge: 0.03,
                la: 0.12,
                d: 0.3,
              },
            ],
          ],
        },
        {
          id: "waterfall",
          name: "Waterfall",
          group: "Water",
          accent: "#a8e6cf",
          music: "focus",
          sounds: { waterfall: 0.6, birds: 0.18, stream: 0.2 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#8fc0b4"],
                  [1, "#c4dccb"],
                ],
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.2,
                h: [5, 10],
                n: 60,
                col: "#5d8a78",
                lit: !1,
                dark: !1,
                d: 0.05,
              },
            ],
            ["cliffs", { d: 0.2 }],
            ["falls", { mist: 0.35, speed: 1, spread: 0.12, a: 0.85, d: 0.2 }],
            [
              "fog",
              {
                bands: [{ y: 0.74, h: 0.06, a: 0.5, sp: 0.01 }],
                col: "#ffffff",
                d: 0.3,
              },
            ],
            [
              "grass",
              {
                y: 0.99,
                h: 5,
                n: 120,
                col: "#1d3324",
                col2: "#2e4a33",
                d: 0.6,
              },
            ],
            ["drift", { kind: "pollen", n: 10, cols: ["#ffffff"], d: 0.6 }],
          ],
        },
        {
          id: "mountain-lake",
          name: "Mountain lake",
          group: "Water",
          accent: "#ffc6a0",
          music: "lofi",
          sounds: { birds: 0.32, wind: 0.14, stream: 0.14 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#3d4f7a"],
                  [0.45, "#b48aa0"],
                  [0.7, "#f2b896"],
                  [1, "#ffd9b0"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.3,
                y: 0.44,
                r: 3,
                col: "#ffe2b8",
                halo: "#ffb88a",
                ha: 0.6,
              },
            ],
            [
              "mountains",
              {
                y: 0.2,
                h: 0.26,
                col: "#6c6b90",
                top: "#8f8db0",
                haze: "#c9a3b0",
                sharp: 0.6,
                snow: 0.3,
                la: 0.4,
                da: 0.25,
                mist: 0.45,
                peak: [0.62, 0.5, 0.25],
                d: 0.05,
              },
            ],
            [
              "mountains",
              {
                y: 0.42,
                h: 0.12,
                col: "#4f5a7a",
                haze: "#9a8aa8",
                sharp: 0.4,
                mist: 0.5,
                d: 0.1,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.6,
                h: [3.5, 8],
                n: 90,
                col: "#2c3550",
                lit: "#4c5578",
                haze: "#9a8aa8",
                hazeA: 0.3,
                d: 0.15,
              },
            ],
            [
              "reflect",
              { y: 0.6, col: "#2a3555", a0: 0.12, a1: 0.6, amp: 0.4, d: 0.15 },
            ],
            [
              "fog",
              {
                bands: [{ y: 0.6, h: 0.04, a: 0.4, sp: 0.004 }],
                col: "#ffe6d6",
                d: 0.2,
              },
            ],
            [
              "rocks",
              {
                list: [
                  [0.1, 0.95, 9],
                  [0.2, 0.98, 6],
                  [0.86, 0.96, 11],
                  [0.95, 0.92, 5],
                ],
                col: "#3a3f4f",
                d: 0.7,
              },
            ],
            ["birds", { col: "#3a3550" }],
          ],
        },
        {
          id: "lighthouse",
          name: "Lighthouse",
          group: "Water",
          accent: "#ffe08a",
          music: "sleep",
          sounds: { waves: 0.55, wind: 0.3, boat: 0.08 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0a1328"],
                  [0.6, "#22335a"],
                  [1, "#3a4d77"],
                ],
              },
            ],
            ["stars", { n: 220, y1: 0.55 }],
            ["moon", { x: 0.2, y: 0.2, r: 2.6, phase: 0.55 }],
            [
              "clouds",
              {
                n: 4,
                y0: 0.1,
                y1: 0.4,
                lit: "#6f80ad",
                col: "#36446c",
                dark: "#1d2645",
                a: 0.65,
                speed: 0.005,
                d: 0.05,
              },
            ],
            [
              "ground",
              { y: 0.6, col: "#16243f", col2: "#060c18", tex: 0.06, d: 0.1 },
            ],
            ["sea", { y: 0.6, lx: 0.2, spread: 0.6, ga: 0.45, d: 0.15 }],
            ["lighthouse", { d: 0.25 }],
            ["beam", { speed: 0.45, d: 0.25 }],
            [
              "lights",
              {
                list: (e) => [
                  {
                    x: e.store.lhwin.x,
                    y: e.store.lhwin.y,
                    r: 3,
                    ru: !0,
                    col: "#ffcf7a",
                    a: 0.5,
                    f: 0.2,
                  },
                ],
                d: 0.25,
              },
            ],
          ],
        },
        {
          id: "harbour",
          name: "Harbour at dawn",
          group: "Water",
          accent: "#ffb8a0",
          music: "focus",
          sounds: { waves: 0.2, gulls: 0.2, boat: 0.16, wind: 0.1 },
          modes: { gulls: "t", boat: "t" },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#56709f"],
                  [0.3, "#8f97c2"],
                  [0.48, "#d6a8bc"],
                  [0.58, "#f8bfb0"],
                  [0.64, "#ffd8b4"],
                  [1, "#ffd8b4"],
                ],
              },
            ],
            [
              "clouds",
              {
                n: 3,
                y0: 0.1,
                y1: 0.34,
                lit: "#ffd6c4",
                col: "#e0a8b8",
                dark: "#9a86ae",
                soft: 0.02,
                a: 0.45,
                d: 0.04,
              },
            ],
            [
              "sun",
              {
                x: 0.68,
                y: 0.615,
                r: 3.6,
                col: "#fff0dc",
                halo: "#ffb898",
                ha: 0.7,
              },
            ],
            [
              "mountains",
              {
                y: 0.6,
                h: 0.04,
                col: "#9a8eb4",
                haze: "#e6b4bc",
                sharp: 0.2,
                mist: 0.6,
                mistCol: "#f2c0bc",
                facets: !1,
                d: 0.06,
              },
            ],
            ["hbTown", { y: 0.645, x1: 0.42, lx: 0.68, d: 0.1 }],
            ["hbPier", { y: 0.655, x0: 0.8, d: 0.12 }],
            [
              "reflect",
              { y: 0.655, col: "#6a6a9a", a0: 0.15, a1: 0.55, amp: 0.3, lineA: 0.12, d: 0.18 },
            ],
            [
              "fog",
              {
                bands: [
                  { y: 0.65, h: 0.03, a: 0.45, sp: 0.003 },
                  { y: 0.72, h: 0.03, a: 0.2, sp: 0.005 },
                ],
                col: "#ffdccc",
                d: 0.2,
              },
            ],
            [
              "hbBoats",
              {
                list: [
                  [0.52, 0.668, 0.55, "sail", "#5d6a96", 1],
                  [0.6, 0.68, 0.65, "fish", "#3d5a8a", -1],
                  [0.87, 0.695, 0.8, "fish", "#a84b4e", 1],
                  [0.43, 0.72, 1, "sail", "#e8e0dc", -1],
                  [0.7, 0.76, 1.2, "row", "#4f7a8a", 1],
                ],
                lx: 0.68,
                d: 0.3,
              },
            ],
            ["hbJetty", { d: 0.6 }],
            ["birds", { col: "#5a4a68" }],
          ],
        },
        {
          id: "hotspring",
          name: "Hot spring at night",
          group: "Water",
          accent: "#ffb66a",
          music: "sleep",
          sounds: { hotspring: 0.34, wind: 0.12, owl: 0.14 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#060a1a"],
                  [0.45, "#101834"],
                  [0.8, "#1f2a52"],
                  [1, "#2e3a66"],
                ],
              },
            ],
            ["stars", { n: 420, y1: 0.55 }],
            ["twinkle", { n: 26, y1: 0.45 }],
            ["moon", { x: 0.2, y: 0.16, r: 3.2, ha: 0.28 }],
            [
              "mountains",
              {
                y: 0.33,
                h: 0.2,
                col: "#3a4470",
                top: "#6672a0",
                sharp: 0.7,
                snow: 0.45,
                snowCol: "#aab4d8",
                mist: 0.45,
                mistCol: "#2c3660",
                d: 0.04,
              },
            ],
            [
              "fog",
              {
                bands: [{ y: 0.53, h: 0.08, a: 0.22, sp: 0.003 }],
                col: "#7884b4",
                d: 0.08,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.6,
                h: [9, 20],
                n: 90,
                col: "#141a2e",
                snow: "#5c6894",
                lit: !1,
                d: 0.1,
              },
            ],
            ["hsSnow", { y: 0.595, d: 0.15 }],
            [
              "fog",
              {
                bands: [{ y: 0.6, h: 0.05, a: 0.25, sp: 0.002 }],
                col: "#8a96c4",
                d: 0.16,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.84,
                h: [34, 48],
                n: 3,
                x0: -0.05,
                x1: 0.09,
                col: "#0b0f1c",
                snow: "#56628c",
                lit: !1,
                d: 0.3,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.7,
                h: [22, 30],
                n: 2,
                x0: 0.93,
                x1: 1.04,
                col: "#0b0f1c",
                snow: "#56628c",
                lit: !1,
                d: 0.3,
              },
            ],
            [
              "hsPool",
              { x: 0.47, y: 0.745, rx: 0.3, ry: 0.09, lx: 0.66, ly: 0.6, mx: 0.2, d: 0.35 },
            ],
            ["hsLantern", { x: 0.665, y: 0.655, s: 0.85, d: 0.36 }],
            [
              "lights",
              {
                list: [{ x: 0.665, y: 0.57, r: 0.22, col: "#ffb66a", a: 0.32, f: 0.2 }],
                d: 0.38,
              },
            ],
            [
              "hsSteam",
              { x: 0.47, y: 0.745, rx: 0.3, ry: 0.09, lx: 0.66, n: 36, a: 0.34, rise: 34, d: 0.42 },
            ],
            [
              "hsDrifts",
              { list: [[0.03, 0.89, 0.085], [0.98, 0.93, 0.07]], d: 0.5 },
            ],
            ["snow", { n: 40, wind: 0.04, size: 0.7, speed: 0.5, d: 0.6 }],
          ],
        },
        {
          id: "misty-pines",
          name: "Misty pines",
          group: "Nature",
          accent: "#c9d6e0",
          music: "focus",
          sounds: { wind: 0.3, birds: 0.28, trees: 0.18 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#a6b4c1"],
                  [0.5, "#c7cfd4"],
                  [1, "#e0e3e0"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.7,
                y: 0.3,
                r: 5,
                col: "#fff7e8",
                halo: "#ffffff",
                ha: 0.45,
                edge: 0.6,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.5,
                h: [6, 14],
                n: 100,
                col: "#8e9da7",
                lit: !1,
                dark: !1,
                d: 0.05,
              },
            ],
            ["band", { y: 0.52, h: 0.08, col: "#e3e7e6", a: 0.8 }],
            [
              "trees",
              {
                kind: "pine",
                y: 0.64,
                h: [10, 22],
                n: 70,
                col: "#6b7d87",
                lit: "#8b9ba4",
                dark: !1,
                d: 0.15,
              },
            ],
            ["band", { y: 0.66, h: 0.07, col: "#e1e5e4", a: 0.7 }],
            [
              "fog",
              {
                bands: [
                  { y: 0.58, h: 0.07, a: 0.55, sp: 0.005 },
                  { y: 0.72, h: 0.06, a: 0.4, sp: 0.009 },
                ],
                col: "#f2f4f3",
                d: 0.2,
              },
            ],
            ["ground", { y: 0.74, col: "#9aa7a6", col2: "#55625f", d: 0.3 }],
            [
              "trees",
              {
                kind: "pine",
                y: 0.84,
                h: [20, 40],
                n: 34,
                col: "#3e4d56",
                lit: "#5a6a73",
                fill: "#33413f",
                d: 0.4,
              },
            ],
            ["band", { y: 0.86, h: 0.05, col: "#d9dfdf", a: 0.45 }],
            [
              "trees",
              {
                kind: "pine",
                y: 1.08,
                h: [60, 85],
                n: 5,
                col: "#1f2a30",
                lit: "#33424a",
                avoid: [0.5, 0.3, 0.001],
                d: 0.8,
              },
            ],
            ["birds", { col: "#4a5560" }],
          ],
        },
        {
          id: "autumn-woods",
          name: "Autumn woods",
          group: "Nature",
          accent: "#f2a65a",
          music: "lofi",
          sounds: { trees: 0.35, birds: 0.22, wind: 0.14 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#f4c08a"],
                  [0.6, "#f3d7a8"],
                  [1, "#e9c79a"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.24,
                y: 0.36,
                r: 6,
                col: "#fff3d6",
                halo: "#ffb35c",
                ha: 0.65,
              },
            ],
            [
              "trees",
              {
                kind: "round",
                y: 0.55,
                h: [8, 14],
                n: 70,
                cols: ["#d9965a", "#e0a96a", "#c98a5a"],
                lit: !1,
                dark: !1,
                haze: "#f0caa0",
                hazeA: 0.5,
                d: 0.05,
              },
            ],
            ["band", { y: 0.56, h: 0.06, col: "#f6d6ae", a: 0.6 }],
            [
              "trees",
              {
                kind: "round",
                y: 0.7,
                h: [14, 26],
                n: 44,
                cols: ["#d9682f", "#e3963a", "#c4472c", "#e8b84a", "#b5532a"],
                lit: "#ffd58a",
                d: 0.2,
              },
            ],
            ["ground", { y: 0.71, col: "#a7652f", col2: "#6b3c1c", d: 0.2 }],
            [
              "rays",
              { x: 0.24, y: 0.2, n: 8, i: 0.18, col: "#ffe2b0", d: 0.25 },
            ],
            [
              "trees",
              {
                kind: "round",
                y: 0.96,
                h: [34, 52],
                n: 7,
                cols: ["#c4472c", "#d9682f", "#b5532a"],
                lit: "#ffc278",
                avoid: [0.5, 0.25, 0.001],
                d: 0.6,
              },
            ],
            [
              "ground",
              { y: 0.95, wave: 0.01, col: "#7a4320", col2: "#4a2410", d: 0.6 },
            ],
            ["drift", { kind: "leaf", n: 12, d: 0.7 }],
          ],
        },
        {
          id: "firefly-meadow",
          name: "Firefly meadow",
          group: "Nature",
          accent: "#d9ff7a",
          music: "sleep",
          sounds: { crickets: 0.55, frogs: 0.22, owl: 0.22 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0a1330"],
                  [0.6, "#1d2a52"],
                  [1, "#384470"],
                ],
              },
            ],
            ["stars", { n: 300, y1: 0.55 }],
            ["moon", { x: 0.78, y: 0.18, r: 2.6, phase: 0.6 }],
            ["twinkle", { n: 30, y1: 0.5 }],
            [
              "mountains",
              {
                y: 0.48,
                h: 0.09,
                col: "#141c33",
                sharp: 0,
                oct: 3,
                facets: !1,
                tex: 0.1,
                d: 0.05,
              },
            ],
            [
              "trees",
              {
                kind: "round",
                y: 0.62,
                h: [10, 22],
                n: 14,
                col: "#0b1122",
                lit: !1,
                dark: !1,
                d: 0.15,
              },
            ],
            [
              "ground",
              { y: 0.6, wave: 0.02, col: "#0e1528", col2: "#070b16", d: 0.15 },
            ],
            ["fireflies", { n: 45, y0: 0.45, y1: 0.97, d: 0.4 }],
            [
              "grass",
              {
                y: 0.99,
                h: 8,
                n: 280,
                col: "#060a14",
                col2: "#0d1426",
                yj: 0.06,
                d: 0.6,
              },
            ],
          ],
        },
        {
          id: "bamboo",
          name: "Bamboo grove",
          group: "Nature",
          accent: "#b8e08a",
          music: "focus",
          sounds: { trees: 0.38, birds: 0.24, stream: 0.18 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#dde9c4"],
                  [1, "#a7c787"],
                ],
              },
            ],
            [
              "trees",
              {
                kind: "bamboo",
                y: 1.05,
                h: [110, 140],
                n: 55,
                col: "#adc68f",
                lit: !1,
                dark: !1,
                d: 0.05,
              },
            ],
            ["band", { y: 0.75, h: 0.18, col: "#eaf3d8", a: 0.55, under: 0.6 }],
            [
              "trees",
              {
                kind: "bamboo",
                y: 1.05,
                h: [110, 150],
                n: 26,
                col: "#6f9a52",
                lit: "#a8cf7a",
                d: 0.2,
              },
            ],
            [
              "rays",
              { x: 0.62, y: -0.1, n: 9, i: 0.3, col: "#fbffe6", d: 0.25 },
            ],
            ["drift", { kind: "dust", n: 22, a: 0.7, d: 0.35 }],
            [
              "trees",
              {
                kind: "bamboo",
                y: 1.08,
                h: [120, 160],
                n: 7,
                col: "#3d6a31",
                lit: "#7fae5a",
                w: 0.1,
                d: 0.6,
              },
            ],
          ],
        },
        {
          id: "sakura",
          name: "Sakura drift",
          group: "Nature",
          accent: "#ffb3c8",
          music: "village",
          sounds: { birds: 0.25, stream: 0.25, wind: 0.15, chimes: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#ffd9e2"],
                  [0.6, "#fde8e0"],
                  [1, "#f6efe6"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.72,
                y: 0.28,
                r: 4,
                col: "#fff7f0",
                halo: "#ffc7d4",
                ha: 0.5,
              },
            ],
            [
              "mountains",
              {
                y: 0.27,
                h: 0.3,
                col: "#b9b3d0",
                top: "#e8e6f2",
                haze: "#f0d6df",
                sharp: 0,
                oct: 2,
                peak: [0.3, 0.9, 0.38],
                snow: 0.25,
                la: 0.22,
                da: 0.12,
                mist: 0.6,
                d: 0.04,
              },
            ],
            ["band", { y: 0.56, h: 0.07, col: "#ffe9ef", a: 0.6 }],
            [
              "pagoda",
              { x: 0.78, y: 0.66, s: 1.3, col: "#7a5a6a", n: 5, d: 0.15 },
            ],
            [
              "trees",
              {
                kind: "blossom",
                y: 0.68,
                h: [10, 18],
                n: 26,
                cols: ["#f6b3c8", "#f9c9d6", "#f2a1bb"],
                lit: "#fff0f5",
                trunk: "#6b4a4a",
                d: 0.18,
              },
            ],
            ["ground", { y: 0.69, col: "#e6c9cf", col2: "#c9a7b1", d: 0.2 }],
            [
              "trees",
              {
                kind: "blossom",
                y: 0.96,
                h: [32, 48],
                n: 5,
                cols: ["#f2a1bb", "#f6b3c8"],
                lit: "#fff0f5",
                trunk: "#5a3a3a",
                avoid: [0.5, 0.3, 0.001],
                d: 0.55,
              },
            ],
            ["drift", { kind: "petal", n: 38, d: 0.7 }],
          ],
        },
        {
          id: "campfire",
          name: "Campfire",
          group: "Nature",
          accent: "#ffa04a",
          music: "jazz",
          sounds: { fire: 0.6, crickets: 0.3, owl: 0.18 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#070b1a"],
                  [0.6, "#131c33"],
                  [1, "#22283a"],
                ],
              },
            ],
            ["milkyway", { x0: 0.05, y0: 0.05, x1: 0.95, y1: 0.45, w: 0.11 }],
            ["stars", { n: 380, y1: 0.62 }],
            ["twinkle", { n: 30, y1: 0.5 }],
            [
              "trees",
              {
                kind: "pine",
                y: 0.6,
                h: [14, 26],
                n: 50,
                col: "#060912",
                lit: !1,
                dark: !1,
                d: 0.1,
              },
            ],
            ["ground", { y: 0.6, col: "#151113", col2: "#0a0708", d: 0.15 }],
            ["campfire", { x: 0.5, y: 0.82, s: 1, d: 0.4 }],
            ["fire", { x: 0.5, y: 0.81, w: 7, h: 13, rate: 85, d: 0.4 }],
            [
              "lights",
              {
                list: [
                  { x: 0.5, y: 0.76, r: 0.5, col: "#ff8a3c", a: 0.22, f: 1.2 },
                ],
                d: 0.4,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 1.05,
                h: [55, 75],
                n: 6,
                col: "#04060c",
                lit: !1,
                dark: !1,
                avoid: [0.5, 0.36, 0.001],
                d: 0.8,
              },
            ],
          ],
        },
        {
          id: "snowy-cabin",
          name: "Snowy cabin",
          group: "Nature",
          accent: "#ffcf7a",
          music: "jazz",
          sounds: { wind: 0.35, fire: 0.22, owl: 0.08 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0c1530"],
                  [0.6, "#263460"],
                  [1, "#495985"],
                ],
              },
            ],
            ["stars", { n: 260, y1: 0.5 }],
            ["moon", { x: 0.2, y: 0.18, r: 3.2 }],
            [
              "mountains",
              {
                y: 0.3,
                h: 0.22,
                col: "#4a5880",
                top: "#c9d3ea",
                snow: 0.45,
                haze: "#6f7fa8",
                sharp: 0.5,
                mist: 0.35,
                d: 0.05,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.6,
                h: [6, 12],
                n: 70,
                col: "#1c2742",
                snow: "#dfe7f5",
                lit: !1,
                d: 0.12,
              },
            ],
            [
              "ground",
              {
                y: 0.6,
                wave: 0.03,
                col: "#c9d6ea",
                col2: "#8fa0c4",
                tex: 0.08,
                d: 0.15,
              },
            ],
            ["logcabin", { x: 0.52, y: 0.76, s: 1.5, d: 0.3 }],
            [
              "lights",
              {
                list: (e) =>
                  e.store.wins.map((e) => ({
                    x: e.x,
                    y: e.y,
                    r: 7,
                    ru: !0,
                    col: "#ffb24a",
                    a: 0.45,
                    f: 0.2,
                  })),
                d: 0.3,
              },
            ],
            [
              "smoke",
              {
                from: "chimney",
                col: "#c9d0dc",
                rate: 2,
                life: 7,
                rise: 24,
                size: 2.2,
                wind: 0.5,
                mode: "source-over",
                a: 0.22,
                d: 0.3,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.99,
                h: [26, 42],
                n: 6,
                col: "#121a2e",
                snow: "#e8eef8",
                avoid: [0.52, 0.3, 0.001],
                d: 0.55,
              },
            ],
            ["snow", { n: 130, wind: 0.1, d: 0.7 }],
          ],
        },
        {
          id: "snow-walk",
          name: "Snowy forest walk",
          group: "Nature",
          accent: "#ffc98a",
          music: "snowfall",
          sounds: { snowsteps: 0.32, wind: 0.18, trees: 0.1 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#56689a"],
                  [0.28, "#8a96c0"],
                  [0.48, "#c8c1d6"],
                  [0.6, "#f1d2b2"],
                  [0.68, "#fbdcb4"],
                  [1, "#f2dcc4"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.55,
                y: 0.6,
                r: 4.2,
                col: "#fff3dc",
                halo: "#ffc884",
                ha: 0.85,
                edge: 0.5,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.625,
                h: [8, 15],
                n: 150,
                col: "#bdb3c6",
                snow: "#f6eee8",
                lit: !1,
                dark: !1,
                avoid: [0.55, 0.03, 0.2],
                d: 0.05,
              },
            ],
            [
              "fog",
              {
                bands: [{ y: 0.6, h: 0.06, a: 0.55, sp: 0.003 }],
                col: "#f7dcc0",
                d: 0.08,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.67,
                h: [15, 26],
                n: 90,
                col: "#9497b4",
                lit: "#d9b9a6",
                snow: "#f3ede9",
                avoid: [0.55, 0.05, 0.001],
                d: 0.12,
              },
            ],
            [
              "fog",
              {
                bands: [
                  { y: 0.65, h: 0.05, a: 0.45, sp: 0.004 },
                  { y: 0.7, h: 0.04, a: 0.3, sp: 0.006 },
                ],
                col: "#f3e0cf",
                d: 0.16,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.72,
                h: [24, 38],
                n: 46,
                col: "#636c90",
                lit: "#c9a08e",
                snow: "#eef0f6",
                avoid: [0.55, 0.11, 0.001],
                d: 0.22,
              },
            ],
            [
              "ground",
              {
                y: 0.705,
                wave: 0.012,
                col: "#f7ece2",
                col2: "#a9b4d2",
                tex: 0.06,
                d: 0.28,
              },
            ],
            [
              "snowShade",
              {
                list: [
                  { x: 0.28, y: 0.8, w: 0.36, r: 0.38, sy: 0.12, a: 0.22 },
                  { x: 0.14, y: 0.92, w: 0.42, r: 0.26, sy: 0.12, a: 0.26 },
                  { x: 0.82, y: 0.8, w: 0.36, r: -0.38, sy: 0.12, a: 0.22 },
                  { x: 0.94, y: 0.94, w: 0.42, r: -0.26, sy: 0.12, a: 0.26 },
                ],
                col: "#6a77a8",
                d: 0.3,
              },
            ],
            [
              "trail",
              {
                path: [
                  [0.46, 1.06],
                  [0.7, 0.9],
                  [0.42, 0.78],
                  [0.55, 0.708],
                ],
                w: 0.42,
                light: -1,
                far: "#f2dcc8",
                near: "#b4bfd6",
                d: 0.35,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                count: 1,
                x0: 0.31,
                x1: 0.31,
                y: 0.785,
                yj: 0,
                h: [26, 26],
                col: "#3e4766",
                lit: "#b98c7c",
                snow: "#eef1f8",
                d: 0.45,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                count: 1,
                x0: 0.77,
                x1: 0.77,
                y: 0.8,
                yj: 0,
                h: [32, 32],
                col: "#3e4766",
                lit: "#b98c7c",
                snow: "#eef1f8",
                d: 0.45,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                count: 1,
                x0: 0.1,
                x1: 0.1,
                y: 0.81,
                yj: 0,
                h: [34, 34],
                col: "#3e4766",
                lit: "#b98c7c",
                snow: "#eef1f8",
                d: 0.45,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                count: 1,
                x0: 0.95,
                x1: 0.95,
                y: 0.83,
                yj: 0,
                h: [38, 38],
                col: "#3e4766",
                lit: "#b98c7c",
                snow: "#eef1f8",
                d: 0.45,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                count: 1,
                x0: 0.19,
                x1: 0.19,
                y: 0.87,
                yj: 0,
                h: [46, 46],
                col: "#3e4766",
                lit: "#b98c7c",
                snow: "#eef1f8",
                d: 0.45,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                count: 1,
                x0: 0.84,
                x1: 0.84,
                y: 0.88,
                yj: 0,
                h: [50, 50],
                col: "#3e4766",
                lit: "#b98c7c",
                snow: "#eef1f8",
                d: 0.45,
              },
            ],
            ["snowBanks", { list: [[0.19, 0.87, 0.0414], [0.1, 0.81, 0.0306], [0.31, 0.785, 0.0234], [0.84, 0.88, 0.045], [0.77, 0.8, 0.0287], [0.95, 0.83, 0.0342]], d: 0.45 }],
            ["snow", { n: 90, wind: 0.05, size: 0.8, speed: 0.7, d: 0.5 }],
            [
              "trees",
              {
                kind: "pine",
                y: 1.12,
                h: [62, 80],
                n: 2,
                x0: -0.05,
                x1: 0.09,
                col: "#1d2538",
                lit: "#7b5f5e",
                snow: "#e2e8f4",
                d: 0.8,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 1.1,
                h: [66, 92],
                n: 3,
                x0: 0.88,
                x1: 1.05,
                col: "#1d2538",
                lit: "#7b5f5e",
                snow: "#e2e8f4",
                d: 0.8,
              },
            ],
            ["snow", { n: 70, wind: 0.07, size: 1.5, speed: 1.1, d: 0.9 }],
          ],
        },
        {
          id: "porch",
          name: "Autumn porch",
          group: "Nature",
          accent: "#ffb35a",
          music: "guitar",
          sounds: { trees: 0.3, wind: 0.14, birds: 0.16 },
          modes: { birds: "t" },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#5c5a86"],
                  [0.3, "#c9857a"],
                  [0.55, "#f2a865"],
                  [0.7, "#ffd08a"],
                  [1, "#f6c88e"],
                ],
              },
            ],
            [
              "clouds",
              {
                n: 6,
                y0: 0.12,
                y1: 0.36,
                w: 0.4,
                lit: "#ffc890",
                col: "#c88a86",
                dark: "#8a6a86",
                a: 0.75,
                speed: 0.008,
                d: 0.04,
              },
            ],
            [
              "sun",
              { x: 0.6, y: 0.5, r: 5, col: "#fff2d0", halo: "#ffab55", ha: 0.75 },
            ],
            [
              "mountains",
              {
                y: 0.52,
                h: 0.08,
                col: "#b97a6a",
                top: "#d79a7e",
                sharp: 0.25,
                facets: !1,
                haze: "#e6a878",
                mist: 0.5,
                mistCol: "#f2b880",
                d: 0.04,
              },
            ],
            [
              "trees",
              {
                kind: "round",
                y: 0.6,
                h: [5, 9],
                n: 70,
                cols: ["#c47a4a", "#d0905a", "#b86a42"],
                lit: !1,
                dark: !1,
                haze: "#eeb47e",
                hazeA: 0.55,
                d: 0.08,
              },
            ],
            [
              "trees",
              {
                kind: "round",
                y: 0.71,
                h: [10, 17],
                n: 30,
                cols: ["#c4472c", "#d9682f", "#e3963a", "#b5532a", "#e8b84a"],
                lit: "#ffd58a",
                avoid: [0.6, 0.14, 0.5],
                d: 0.15,
              },
            ],
            ["ground", { y: 0.72, col: "#b87a3e", col2: "#7a4a22", d: 0.15 }],
            ["rays", { x: 0.6, y: 0.48, n: 9, i: 0.16, col: "#ffe0a8", d: 0.2 }],
            ["pcPorch", { d: 0.5 }],
            ["pcFloor", { leaves: 16, d: 0.55 }],
            [
              "pcPumpkins",
              {
                list: [
                  [0.87, 0.87, 5.4, "#e07a28"],
                  [0.915, 0.895, 3.8, "#d0662a"],
                  [0.83, 0.9, 3, "#e8a040"],
                ],
                d: 0.6,
              },
            ],
            ["pcChair", { x: 0.2, y: 0.93, s: 1.2, d: 0.6 }],
            ["pcTable", { x: 0.36, y: 0.9, s: 1.15, d: 0.6 }],
            [
              "smoke",
              { x: 0.36, y: 0.715, rate: 3, life: 4, rise: 10, size: 1.1, a: 0.12, d: 0.6 },
            ],
            ["drift", { kind: "leaf", n: 14, d: 0.7 }],
          ],
        },
        {
          id: "sunset-beach",
          name: "Sunset beach",
          group: "Nature",
          accent: "#ff9a6b",
          music: "village",
          sounds: { waves: 0.6, gulls: 0.18, wind: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#4a3a78"],
                  [0.35, "#c9637a"],
                  [0.58, "#ff9a6b"],
                  [1, "#ffd08a"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.5,
                y: 0.6,
                r: 7,
                col: "#ffe6a8",
                halo: "#ff9a5a",
                ha: 0.75,
              },
            ],
            [
              "clouds",
              {
                n: 5,
                y0: 0.08,
                y1: 0.42,
                lit: "#ffd0a8",
                col: "#e88a8a",
                dark: "#9a5a7a",
                a: 0.85,
                d: 0.05,
              },
            ],
            [
              "ground",
              { y: 0.6, col: "#c26a72", col2: "#46386a", tex: 0.05, d: 0.1 },
            ],
            [
              "ground",
              { y: 0.84, wave: 0.015, col: "#e3ae88", col2: "#a8735a", d: 0.4 },
            ],
            [
              "sea",
              {
                y: 0.6,
                lx: 0.5,
                glint: "#fff0c0",
                shore: 0.82,
                foam: "#fff4ea",
                spread: 0.8,
                d: 0.3,
              },
            ],
            [
              "trees",
              {
                kind: "palm",
                x0: -0.02,
                x1: 0.16,
                y: 0.97,
                count: 2,
                h: [42, 58],
                col: "#2a1a2a",
                d: 0.6,
              },
            ],
            [
              "trees",
              {
                kind: "palm",
                x0: 0.86,
                x1: 1.02,
                y: 0.99,
                count: 1,
                h: [50, 60],
                col: "#2a1a2a",
                d: 0.6,
                seed: 4,
              },
            ],
            ["birds", { col: "#3a2a3a" }],
          ],
        },
        {
          id: "northern-lights",
          name: "Northern lights",
          group: "Sky",
          accent: "#7affc6",
          music: "sleep",
          sounds: { wind: 0.4, bowl: 0.2 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#030914"],
                  [0.5, "#0a1f33"],
                  [1, "#163447"],
                ],
              },
            ],
            ["stars", { n: 420, y1: 0.66 }],
            ["aurora", { a: 0.65 }],
            [
              "mountains",
              {
                y: 0.42,
                h: 0.24,
                col: "#1c2b3c",
                top: "#3f566b",
                snow: 0.4,
                snowCol: "#b9d6e6",
                sharp: 0.6,
                haze: "#1c2b3c",
                la: 0.2,
                d: 0.05,
              },
            ],
            [
              "trees",
              {
                kind: "pine",
                y: 0.68,
                h: [4, 10],
                n: 70,
                col: "#08111b",
                lit: !1,
                dark: !1,
                d: 0.1,
              },
            ],
            [
              "reflect",
              { y: 0.68, col: "#071320", a0: 0.3, a1: 0.8, amp: 0.25, d: 0.1 },
            ],
            ["aurora", { mirror: 0.68, d: 0.1 }],
          ],
        },
        {
          id: "milky-way",
          name: "Milky way",
          group: "Sky",
          accent: "#c9b8ff",
          music: "sleep",
          sounds: { crickets: 0.35, wind: 0.2, owl: 0.14 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#05060f"],
                  [0.6, "#0e1230"],
                  [1, "#2a2440"],
                ],
              },
            ],
            ["stars", { n: 520, y1: 0.9 }],
            ["milkyway", { x0: 0.18, y0: 1, x1: 0.82, y1: -0.1, w: 0.14 }],
            ["twinkle", { n: 40, y1: 0.7 }],
            [
              "band",
              { y: 0.78, h: 0.08, col: "#6a4a7a", a: 0.45, mode: "screen" },
            ],
            [
              "mountains",
              {
                y: 0.7,
                h: 0.1,
                col: "#07080f",
                facets: !1,
                tex: 0.1,
                oct: 4,
                sharp: 0.2,
                d: 0.2,
              },
            ],
            ["ground", { y: 0.84, wave: 0.03, col: "#05060c", d: 0.3 }],
            [
              "trees",
              {
                kind: "round",
                x0: 0.72,
                x1: 0.74,
                count: 1,
                y: 0.83,
                h: [18, 18],
                col: "#05060c",
                lit: !1,
                dark: !1,
                d: 0.3,
              },
            ],
          ],
        },
        {
          id: "desert-night",
          name: "Desert night",
          group: "Sky",
          accent: "#e6c48a",
          music: "caves",
          sounds: { wind: 0.45, crickets: 0.1 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0a0e24"],
                  [0.55, "#26305a"],
                  [1, "#4a4a6a"],
                ],
              },
            ],
            ["stars", { n: 420, y1: 0.6 }],
            ["moon", { x: 0.7, y: 0.22, r: 5, col: "#f6ead0" }],
            ["twinkle", { n: 24, y1: 0.45 }],
            [
              "mountains",
              {
                y: 0.55,
                h: 0.08,
                col: "#5a4a5a",
                sharp: 0.8,
                oct: 3,
                la: 0.4,
                da: 0.35,
                lit: "#a08a8a",
                dark: "#2a2030",
                facet: 0.6,
                tex: 0.08,
                lx: 0.6,
                d: 0.05,
              },
            ],
            [
              "mountains",
              {
                y: 0.65,
                h: 0.12,
                col: "#7a5f5a",
                sharp: 0.85,
                oct: 3,
                la: 0.45,
                da: 0.45,
                lit: "#c9a88a",
                dark: "#2e2230",
                lx: 0.6,
                d: 0.2,
              },
            ],
            [
              "mountains",
              {
                y: 0.79,
                h: 0.16,
                col: "#8a6a5a",
                sharp: 0.9,
                oct: 2,
                lit: "#e0be98",
                dark: "#2e2230",
                la: 0.5,
                da: 0.55,
                lx: 0.6,
                d: 0.5,
              },
            ],
            [
              "drift",
              {
                kind: "dust",
                n: 8,
                vx: 0.03,
                vy: 0.002,
                a: 0.4,
                y0: 0.6,
                d: 0.6,
              },
            ],
          ],
        },
        {
          id: "mountain-sunrise",
          name: "Mountain sunrise",
          group: "Sky",
          accent: "#ffb070",
          music: "lofi",
          sounds: { wind: 0.32, birds: 0.3 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#5a6aa0"],
                  [0.4, "#e8a0a0"],
                  [0.65, "#ffc08a"],
                  [1, "#ffe0b0"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.5,
                y: 0.5,
                r: 5,
                col: "#fff2d0",
                halo: "#ffb070",
                ha: 0.8,
              },
            ],
            [
              "mountains",
              {
                y: 0.36,
                h: 0.15,
                col: "#c99aa8",
                haze: "#f0c0b0",
                sharp: 0.4,
                mist: 0.5,
                la: 0.2,
                d: 0.04,
              },
            ],
            ["band", { y: 0.5, h: 0.05, col: "#ffd8c0", a: 0.6 }],
            [
              "mountains",
              {
                y: 0.47,
                h: 0.13,
                col: "#a07890",
                haze: "#e0a8a8",
                sharp: 0.35,
                mist: 0.55,
                d: 0.1,
              },
            ],
            ["band", { y: 0.61, h: 0.05, col: "#ffcfb8", a: 0.5 }],
            [
              "mountains",
              {
                y: 0.58,
                h: 0.13,
                col: "#7a5a78",
                haze: "#c08a98",
                sharp: 0.3,
                mist: 0.5,
                d: 0.2,
              },
            ],
            [
              "fog",
              {
                bands: [{ y: 0.7, h: 0.05, a: 0.45, sp: 0.006 }],
                col: "#ffd8c8",
                d: 0.25,
              },
            ],
            [
              "mountains",
              {
                y: 0.7,
                h: 0.12,
                col: "#4f3c58",
                sharp: 0.25,
                mist: 0.3,
                d: 0.35,
              },
            ],
            [
              "mountains",
              { y: 0.84, h: 0.12, col: "#2a2134", sharp: 0.2, d: 0.6 },
            ],
            ["birds", { col: "#3a2a40" }],
          ],
        },
        {
          id: "above-clouds",
          name: "Above the clouds",
          group: "Sky",
          accent: "#ffcf9a",
          music: "focus",
          sounds: { plane: 0.6 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#d5d0c8"],
                  [1, "#d5d0c8"],
                ],
              },
            ],
            [
              "view",
              {
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#3a5a9a"],
                        [0.5, "#a0a8d0"],
                        [0.8, "#ffc89a"],
                        [1, "#ffe0b0"],
                      ],
                    },
                  ],
                  [
                    "sun",
                    {
                      x: 0.68,
                      y: 0.52,
                      r: 6,
                      col: "#fff2d6",
                      halo: "#ffb070",
                      ha: 0.8,
                    },
                  ],
                ],
              },
            ],
            [
              "cloudsea",
              { clip: "win", lit: "#fff0e0", col: "#f6c8b0", dark: "#9a8ab0" },
            ],
            ["cabin", {}],
          ],
          room: { shape: "oval", win: { w: 0.36, h: 0.68, y: 0.13 } },
        },
        {
          id: "rooftop",
          name: "Rooftop at dusk",
          group: "Sky",
          accent: "#ffb08a",
          music: "midnight",
          sounds: { city: 0.26, wind: 0.14, chimes: 0.08 },
          modes: { chimes: "t" },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#1c2250"],
                  [0.3, "#3e3a74"],
                  [0.52, "#8a5a8a"],
                  [0.66, "#e0858a"],
                  [0.76, "#ffb08a"],
                  [1, "#ffcf9a"],
                ],
              },
            ],
            ["stars", { n: 90, y1: 0.28, a: 0.7 }],
            ["moon", { x: 0.78, y: 0.2, r: 2.2, ha: 0.16 }],
            [
              "glow",
              { x: 0.26, y: 0.68, r: 0.45, col: "#ffa060", a: 0.55 },
            ],
            [
              "clouds",
              {
                n: 4,
                y0: 0.3,
                y1: 0.5,
                w: 0.45,
                lit: "#ffb0a0",
                col: "#9a6a8a",
                dark: "#5a4a7a",
                a: 0.38,
                speed: 0.006,
                d: 0.04,
              },
            ],
            [
              "rtCity",
              {
                y: 0.74,
                h: [5, 16],
                w: [5, 11],
                col: "#8a6a8e",
                col2: "#9a7494",
                sun: 0.28,
                rim: "#ffb0a0",
                rimA: 0.35,
                lit: 0.14,
                later: 0,
                ws: 0.6,
                haze: "#f0a090",
                hazeA: 0.7,
                d: 0.08,
              },
            ],
            [
              "rtCity",
              {
                y: 0.86,
                h: [12, 32],
                w: [8, 18],
                col: "#1e1830",
                col2: "#2a2040",
                sun: 0.28,
                rim: "#ff9a8a",
                rimA: 0.5,
                lit: 0.07,
                later: 0.22,
                ws: 0.8,
                tanks: !0,
                haze: "#5a3a5a",
                hazeA: 0.45,
                d: 0.18,
              },
            ],
            ["rtWinOn", { span: 300, first: 3, d: 0.18 }],
            [
              "fog",
              {
                bands: [{ y: 0.74, h: 0.06, a: 0.16, sp: 0.003 }],
                col: "#ffb0a0",
                d: 0.2,
              },
            ],
            ["birds", { col: "#2a2040", d: 0.3 }],
            ["rtString", { a: [0.04, 0.33], b: [0.96, 0.36], loops: 3, sag: 0.07, n: 42, d: 0.5 }],
            ["rtParapet", { y: 0.84, d: 0.6 }],
            [
              "rtPots",
              { y: 0.84, list: [[0.12, 1.1, "leaf"], [0.18, 0.85, "grass"], [0.88, 1, "grass"]], d: 0.6 },
            ],
          ],
        },
        {
          id: "fireplace",
          name: "Fireplace",
          group: "Indoors",
          accent: "#ff9a4a",
          music: "jazz",
          sounds: { fire: 0.65, clock: 0.18, wind: 0.12 },
          layers: [
            [
              "wall",
              {
                col: "#3a2a24",
                top: "#1c1411",
                stripes: { col: "#000000", a: 0.08, w: 3 },
              },
            ],
            ["hearth", {}],
            [
              "armchair",
              {
                x: 0.13,
                y: 0.97,
                s: 1.1,
                col: "#5a2a2a",
                rim: "#ff9a4a",
                only: "land",
              },
            ],
            ["fire", { from: "fire", rate: 90 }],
            [
              "lights",
              {
                list: (e) =>
                  [
                    {
                      x: e.store.fire.x,
                      y: e.store.fire.y - 0.06,
                      r: 0.55,
                      col: "#ff8a3c",
                      a: 0.3,
                      f: 1.3,
                    },
                  ].concat(
                    (e.store.candles || []).map((e) => ({
                      x: e.x,
                      y: e.y,
                      r: 3.5,
                      ru: !0,
                      col: "#ffcf7a",
                      a: 0.6,
                      f: 0.8,
                    })),
                  ),
              },
            ],
            ["shadowCorners", { a: 0.5 }],
          ],
        },
        {
          id: "cafe-window",
          name: "Café window",
          group: "Indoors",
          accent: "#ffb86b",
          music: "jazz",
          sounds: { cafe: 0.42, rain: 0.3, window: 0.18 },
          layers: [
            ["wall", { col: "#3b2a22", planks: 6 }],
            [
              "view",
              {
                blur: 0.5,
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#141828"],
                        [1, "#2d2a3a"],
                      ],
                    },
                  ],
                  ["glow", { x: 0.5, y: 0.9, r: 0.6, col: "#ff9a5a", a: 0.3 }],
                  [
                    "city",
                    {
                      y: 0.8,
                      h: [20, 48],
                      w: [8, 16],
                      col: "#24263a",
                      lit: 0.18,
                      haze: "#4a4058",
                      ws: 1.6,
                    },
                  ],
                  [
                    "city",
                    {
                      y: 1.02,
                      h: [30, 62],
                      w: [12, 24],
                      col: "#17192b",
                      lit: 0.16,
                      glowWins: !0,
                      ws: 2,
                    },
                  ],
                  ["bokeh", { n: 22 }],
                ],
              },
            ],
            ["rain", { n: 160, a: 0.22, clip: "win", d: 0 }],
            ["glass", { clip: "win", n: 1.1, run: 1 }],
            ["frame", { bars: [3, 1], col: "#2a1d16", t: 1.8, sill: 2.4 }],
            [
              "pool",
              { list: [{ x: 0.5, y: -0.02, r: 0.4, col: "#ffb86b", a: 0.32 }] },
            ],
            ["desk", { col: "#4a3020" }],
            [
              "props",
              {
                list: [
                  { k: "books", x: 0.04, n: 3 },
                  { k: "cup", x: 0.3 },
                  { k: "croissant", x: 0.55 },
                  { k: "plant", x: 0.9, s: 0.8, trail: !0 },
                ],
              },
            ],
            [
              "smoke",
              { from: "mug", rate: 3, life: 4, rise: 10, size: 1.2, a: 0.12 },
            ],
            ["shadowCorners", { a: 0.35 }],
          ],
          room: { win: { w: 0.74, h: 0.58, y: 0.08 }, desk: 0.05 },
        },
        {
          id: "night-desk",
          name: "Night desk",
          group: "Indoors",
          accent: "#8fb8ff",
          music: "lofi",
          sounds: { pages: 0.3, clock: 0.14, city: 0.14, brown: 0.12 },
          layers: [
            [
              "wall",
              { col: "#1f2433", stripes: { col: "#000000", a: 0.07, w: 4 } },
            ],
            [
              "view",
              {
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#0a1028"],
                        [1, "#2a3460"],
                      ],
                    },
                  ],
                  ["stars", { n: 160, y1: 0.6 }],
                  ["moon", { x: 0.74, y: 0.22, r: 5 }],
                  [
                    "city",
                    {
                      y: 0.86,
                      h: [18, 40],
                      w: [6, 14],
                      col: "#141a33",
                      lit: 0.25,
                      haze: "#2a3460",
                    },
                  ],
                  [
                    "city",
                    {
                      y: 1.02,
                      h: [30, 60],
                      w: [10, 22],
                      col: "#0c0f1e",
                      lit: 0.3,
                    },
                  ],
                ],
              },
            ],
            [
              "frame",
              { bars: [2, 2], col: "#e8e2d6", t: 1.6, curtains: "#34456a" },
            ],
            ["desk", { col: "#5a3b28" }],
            [
              "props",
              {
                list: [
                  { k: "plant", x: 0.12, y: "sill", s: 0.6, n: 8 },
                  { k: "books", x: 0.08, n: 4 },
                  { k: "notebook", x: 0.42 },
                  { k: "mug", x: 0.66, col: "#c8d6e8" },
                  { k: "lamp", x: 0.95, dir: -1 },
                ],
              },
            ],
            [
              "lights",
              {
                list: (e) => [
                  {
                    x: e.store.lamp.x,
                    y: e.store.lamp.y,
                    r: 0.45,
                    col: "#ffcf7a",
                    a: 0.35,
                    f: 0.05,
                  },
                ],
              },
            ],
            [
              "smoke",
              { from: "mug", rate: 3, life: 4, rise: 10, size: 1.1, a: 0.1 },
            ],
            ["shadowCorners", { a: 0.4 }],
          ],
          room: { win: { w: 0.62, h: 0.52, y: 0.08 } },
        },
        {
          id: "library",
          name: "Library nook",
          group: "Indoors",
          accent: "#e0b070",
          music: "jazz",
          sounds: { rain: 0.38, pages: 0.28, library: 0.22, fire: 0.08 },
          layers: [
            ["wall", { col: "#2b2018" }],
            [
              "view",
              {
                blur: 0.4,
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#28324a"],
                        [1, "#4a5468"],
                      ],
                    },
                  ],
                  [
                    "mountains",
                    { y: 0.45, h: 0.15, col: "#2f3a50", facets: !1, mist: 0.4 },
                  ],
                  [
                    "trees",
                    {
                      kind: "pine",
                      y: 0.85,
                      h: [15, 30],
                      n: 30,
                      col: "#1a2232",
                      lit: !1,
                      dark: !1,
                    },
                  ],
                  ["ground", { y: 0.85, col: "#151b28" }],
                ],
              },
            ],
            ["rain", { n: 180, a: 0.3, clip: "win" }],
            ["glass", { clip: "win", n: 0.9, run: 0.9 }],
            ["frame", { col: "#3a2a1e", t: 1.6, bars: [2, 3] }],
            [
              "shelves",
              {
                x0: -0.02,
                x1: (e) => e.room.win.x - 5 * e.U,
                y0: 0.04,
                y1: 0.86,
                rows: 6,
              },
            ],
            [
              "shelves",
              {
                x0: (e) => e.room.win.x + e.room.win.w + 5 * e.U,
                x1: 1.02,
                y0: 0.04,
                y1: 0.86,
                rows: 6,
                seed: 9,
              },
            ],
            ["desk", { col: "#4a2f1f" }],
            [
              "props",
              {
                list: [
                  { k: "cat", x: 0.55, y: "sill", s: 0.6, rim: "#ffcf8a" },
                  { k: "upright", x: -0.02, n: 7 },
                  { k: "candle", x: 0.36 },
                  { k: "notebook", x: 0.6 },
                  { k: "glasses", x: 0.9 },
                ],
              },
            ],
            [
              "lights",
              {
                list: (e) =>
                  (e.store.candles || []).map((e) => ({
                    x: e.x,
                    y: e.y,
                    r: 0.3,
                    col: "#ffb45a",
                    a: 0.35,
                    f: 0.9,
                  })),
              },
            ],
            ["shadowCorners", { a: 0.4 }],
          ],
          room: { shape: "arch", win: { w: 0.34, h: 0.58, y: 0.08 } },
        },
        {
          id: "classroom",
          name: "Classroom",
          group: "Indoors",
          accent: "#ffd59a",
          music: "focus",
          sounds: { roomtone: 0.3, pencil: 0.26, clock: 0.1, cough: 0.2, pendrop: 0.18, steps: 0.14, chair: 0.14 },
          layers: [
            [
              "clWall",
              {
                floor: 0.6,
                board: [0.16, 0.2, 0.72, 0.3],
                clock: [0.52, 0.1, 4.6],
                panes: [
                  [0.04, 0.07],
                  [0.17, 0.07],
                  [0.3, 0.07],
                ],
              },
            ],
            ["clHands", { x: 0.52, y: 0.1, r: 4.6 }],
            [
              "clFloor",
              {
                y: 0.6,
                panes: [
                  [0.02, 0.06],
                  [0.13, 0.06],
                  [0.24, 0.06],
                ],
              },
            ],
            ["clTeacher", { x: 0.08, y: 0.5, w: 0.2 }],
            [
              "clDesks",
              {
                list: [
                  [0.42, 0.6, 0.16, [["#5a6f8a", "#3a2a20", "short", 0.3], null]],
                  [0.7, 0.6, 0.16, [["#a8574a", "#1e1612", "long", -0.2], ["#d8d2c4", "#6a4a2a", "tail", 0.4]]],
                  [0.94, 0.6, 0.16, [null, ["#4a6a52", "#2a1e16", "short", 0.2]]],
                  [0.4, 0.69, 0.22, [["#c9a24a", "#2a1a12", "bun", -0.3], ["#6a7a8a", "#4a3020", "short", 0.2]]],
                  [0.72, 0.69, 0.22, [null, ["#8a6aa0", "#1a1210", "long", 0.3]]],
                  [0.05, 0.71, 0.26, [["#3e5a7a", "#5a3a22", "short", 0.4], null]],
                ],
              },
            ],
            [
              "clShafts",
              {
                a: 0.09,
                panes: [
                  [0.04, 0.06],
                  [0.17, 0.06],
                  [0.3, 0.06],
                ],
                d: 0.45,
              },
            ],
            ["clMine", { y: 0.86, paper: 0.12 }],
            ["drift", { kind: "dust", n: 26, a: 0.35, d: 0.5 }],
            ["shadowCorners", { a: 0.28 }],
          ],
        },
        {
          id: "examhall",
          name: "Exam hall",
          group: "Indoors",
          accent: "#c9dcef",
          music: "focus",
          sounds: { roomtone: 0.34, pencil: 0.24, clock: 0.12, cough: 0.22, steps: 0.2, pendrop: 0.16 },
          layers: [
            [
              "ehWall",
              {
                stage: 0.47,
                win: [0.05, 0.12],
                panel: 0.24,
                clock: [0.5, 0.33, 4.2],
                table: [0.38, 0.24],
              },
            ],
            ["clHands", { x: 0.5, y: 0.33, r: 4.2 }],
            ["ehWalker", { x0: 0.14, x1: 0.86, y: 0.5, s: 0.62, walk: 45, every: 55, first: 6 }],
            [
              "ehRows",
              {
                blocks: [
                  [-0.05, 0.4],
                  [0.47, 1.05],
                ],
                aisle: [0.4, 0.07],
                rows: [
                  [0.53, 2.1, 0.85],
                  [0.575, 2.7, 0.8],
                  [0.635, 3.6, 0.8],
                  [0.715, 5, 0.7],
                  [0.825, 7.2, 0.6],
                ],
              },
            ],
            ["ehMine", { y: 0.9, paper: 0.12 }],
            ["drift", { kind: "dust", n: 18, a: 0.25, d: 0.5 }],
            ["shadowCorners", { a: 0.3 }],
          ],
        },
        {
          id: "train",
          name: "Night train",
          group: "Indoors",
          accent: "#ffcf8a",
          music: "lofi",
          sounds: { train: 0.6, rain: 0.1 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0b1124"],
                  [1, "#26304f"],
                ],
              },
            ],
            [
              "view",
              {
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#0b1124"],
                        [0.7, "#1f2a4a"],
                        [1, "#2a3558"],
                      ],
                    },
                  ],
                  ["stars", { n: 200, y1: 0.6 }],
                  ["moon", { x: 0.7, y: 0.25, r: 6 }],
                ],
              },
            ],
            ["passing", { clip: "win" }],
            ["carriage", {}],
            [
              "pool",
              { list: [{ x: 0.5, y: 0.02, r: 0.3, col: "#ffcf8a", a: 0.25 }] },
            ],
            [
              "props",
              {
                list: [
                  { k: "cup", x: 0.2, dy: -0.004 },
                  { k: "books", x: 0.78, n: 2, dy: -0.004 },
                ],
              },
            ],
            [
              "smoke",
              { from: "mug", rate: 3, life: 4, rise: 10, size: 1.1, a: 0.1 },
            ],
            ["shadowCorners", { a: 0.35 }],
          ],
          room: {
            shape: "round",
            win: { w: 0.72, h: 0.5, y: 0.12 },
            desk: 0.03,
          },
        },
        {
          id: "station",
          name: "Train station",
          group: "Indoors",
          accent: "#ffc477",
          music: "lofi",
          sounds: { passtrain: 0.42, rain: 0.14 },
          modes: { passtrain: "t" },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#141b38"],
                  [0.22, "#1f2b55"],
                  [0.4, "#33447a"],
                  [0.52, "#56628f"],
                  [0.62, "#8a7f9c"],
                  [1, "#a88f95"],
                ],
                d: 0.05,
              },
            ],
            ["stars", { n: 70, y1: 0.24, a: 0.7, d: 0.06 }],
            ["stWires", { d: 0.12 }],
            ["stBuilding", { d: 0.18 }],
            [
              "fog",
              {
                bands: [{ y: 0.43, h: 0.07, a: 0.22, sp: 0.004 }],
                col: "#4e5a8a",
                d: 0.2,
              },
            ],
            ["stFarTrain", { d: 0.25 }],
            ["stCanopy", { d: 0.3 }],
            [
              "fog",
              {
                bands: [{ y: 0.57, h: 0.05, a: 0.12, sp: 0.003 }],
                col: "#4e5a8a",
                d: 0.36,
              },
            ],
            ["stNear", { d: 0.42 }],
            ["stTrain", { d: 0.45, first: 8, every: [70, 150] }],
            ["stRoom", { d: 0.8 }],
            ["stBenches", { d: 1 }],
            ["shadowCorners", { a: 0.32, d: 1 }],
          ],
        },
        {
          id: "hut",
          name: "Mountain hut",
          group: "Indoors",
          accent: "#ff9e5e",
          music: "snowfall",
          sounds: { fire: 0.34, wind: 0.2, clock: 0.1 },
          layers: [
            ["wall", { col: "#2c1a0f", top: "#120a05", bottom: "#1a0f08", logs: 5.5, tex: 0.12 }],
            [
              "view",
              {
                blur: 0.3,
                layers: [
                  [
                    "sky",
                    {
                      stops: [
                        [0, "#232a52"],
                        [0.35, "#4d4a7a"],
                        [0.62, "#b8788a"],
                        [0.8, "#f0a07e"],
                        [1, "#f6c08e"],
                      ],
                    },
                  ],
                  ["stars", { n: 90, y1: 0.3, a: 0.8 }],
                  [
                    "mountains",
                    {
                      y: 0.4,
                      h: 0.34,
                      col: "#7a6a92",
                      top: "#f4c2b0",
                      snow: 0.45,
                      snowCol: "#ffd9c8",
                      lit: "#ffb8a0",
                      sharp: 0.8,
                      haze: "#c48a98",
                      mist: 0.3,
                      mistCol: "#d59a98",
                    },
                  ],
                  [
                    "mountains",
                    {
                      y: 0.66,
                      h: 0.1,
                      col: "#3d3a5e",
                      top: "#5a5280",
                      sharp: 0.5,
                      snow: 0.25,
                      snowCol: "#a99ac0",
                      mist: 0.35,
                      mistCol: "#6b6290",
                    },
                  ],
                  [
                    "trees",
                    {
                      kind: "pine",
                      y: 0.9,
                      h: [7, 15],
                      n: 34,
                      col: "#1e1f36",
                      snow: "#8d8fb6",
                      lit: !1,
                      dark: !1,
                    },
                  ],
                  ["ground", { y: 0.86, col: "#5f6494", col2: "#2c2e4c", tex: 0.05 }],
                ],
              },
            ],
            ["snow", { n: 60, wind: 0.08, size: 0.7, speed: 0.6, clip: "win" }],
            [
              "frame",
              { col: "#4a2e1c", t: 2, bars: [2, 2], curtains: "#7d3328" },
            ],
            ["desk", { col: "#5a3420" }],
            ["pool", { list: [{ x: 0.12, y: 0.04, r: 0.35, col: "#ff9a4a", a: 0.28 }] }],
            [
              "props",
              {
                list: [
                  { k: "candle", x: 0.16 },
                  { k: "books", x: 0.06, n: 3 },
                  { k: "plant", x: 0.88, y: "sill", s: 0.5, n: 6 },
                  { k: "mug", x: 0.58, col: "#c84b3a" },
                  { k: "notebook", x: 0.36 },
                ],
              },
            ],
            [
              "lights",
              {
                list: (e) =>
                  (e.store.candles || []).map((e) => ({
                    x: e.x,
                    y: e.y,
                    r: 0.3,
                    col: "#ffb45a",
                    a: 0.55,
                    f: 0.8,
                  })),
              },
            ],
            [
              "lights",
              {
                list: [
                  { x: -0.08, y: 0.78, r: 0.7, col: "#ff7a30", a: 0.75, f: 0.6 },
                  { x: -0.03, y: 0.9, r: 0.35, col: "#ffb35e", a: 0.6, f: 0.9 },
                  { x: 1.05, y: 0.3, r: 0.4, col: "#ff9a50", a: 0.18, f: 0.4 },
                ],
              },
            ],
            [
              "smoke",
              { from: "mug", rate: 3, life: 4, rise: 10, size: 1.2, a: 0.12 },
            ],
            ["shadowCorners", { a: 0.42 }],
          ],
          room: { win: { w: 0.56, h: 0.52, y: 0.1 } },
        },
        {
          id: "village",
          name: "Cozy village",
          group: "Playful",
          accent: "#7fd06a",
          music: "village",
          sounds: { birds: 0.4, stream: 0.2, chimes: 0.18 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#79c4ff"],
                  [0.6, "#bfe6ff"],
                  [1, "#e8f6ff"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.14,
                y: 0.14,
                r: 5,
                col: "#fff7d0",
                halo: "#fff2b0",
                ha: 0.6,
              },
            ],
            [
              "clouds",
              {
                n: 6,
                y0: 0.06,
                y1: 0.36,
                lit: "#ffffff",
                col: "#f4f8ff",
                dark: "#cfdcf0",
                soft: 0.008,
                a: 0.95,
                d: 0.05,
              },
            ],
            ["village", { d: 0.3 }],
            [
              "smoke",
              {
                from: "chimneys",
                col: "#ffffff",
                rate: 1.2,
                life: 5,
                rise: 12,
                size: 1.6,
                wind: 0.3,
                mode: "source-over",
                a: 0.35,
                d: 0.3,
              },
            ],
            ["butterflies", { n: 6, y0: 0.64, y1: 0.9, d: 0.5 }],
            ["birds", { col: "#3a4a6a" }],
          ],
        },
        {
          id: "blocky-caves",
          name: "Blocky caves",
          group: "Playful",
          accent: "#8fd07a",
          music: "caves",
          sounds: { drips: 0.4, wind: 0.14 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0a0f22"],
                  [1, "#1d2a4a"],
                ],
              },
            ],
            ["stars", { n: 160, y1: 0.4, cols: ["#ffffff"] }],
            ["blockClouds", { d: 0.05 }],
            ["voxel", { d: 0.3 }],
            ["lights", { list: (e) => e.store.torches, d: 0.3 }],
          ],
        },
        {
          id: "synth-sunset",
          name: "Pixel sunset",
          group: "Playful",
          accent: "#ff6fd8",
          music: "lofi",
          sounds: { rain: 0.18, vinyl: 0.2 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#14082e"],
                  [0.35, "#4a1660"],
                  [0.56, "#ff6a8a"],
                  [0.57, "#1a0b2e"],
                  [1, "#07040f"],
                ],
              },
            ],
            ["stars", { n: 200, y1: 0.42 }],
            ["synthsun", {}],
            [
              "mountains",
              {
                y: 0.45,
                h: 0.11,
                col: "#25103f",
                sharp: 0.7,
                facets: !1,
                rim: "#ff4fd8",
                rimA: 0.7,
                tex: !1,
                base: 0.565,
                d: 0.1,
              },
            ],
            ["grid", { d: 0.2 }],
          ],
        },
        {
          id: "floating-islands",
          name: "Floating islands",
          group: "Playful",
          accent: "#9fe0ff",
          music: "village",
          sounds: { wind: 0.35, waterfall: 0.15, birds: 0.25, chimes: 0.12 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#68b0ff"],
                  [0.6, "#bfe0ff"],
                  [1, "#f0f8ff"],
                ],
              },
            ],
            [
              "sun",
              {
                x: 0.82,
                y: 0.14,
                r: 4,
                col: "#fffbe6",
                halo: "#ffffff",
                ha: 0.5,
              },
            ],
            ["clouds", { n: 6, y0: 0.15, y1: 0.95, a: 0.55, d: 0.05 }],
            ["islands", { d: 0.3 }],
            ["falls", { spread: 0.35, mist: 0.15, fade: 0, a: 0.7, d: 0.3 }],
            ["clouds", { n: 3, y0: 0.8, y1: 1.05, a: 0.85, w: 0.5, d: 0.6 }],
            ["birds", { col: "#4a6a8a" }],
          ],
        },
        {
          id: "lantern-lake",
          name: "Lantern lake",
          group: "Playful",
          accent: "#ffb24a",
          music: "sleep",
          sounds: { crickets: 0.32, stream: 0.18, frogs: 0.14, chimes: 0.1 },
          layers: [
            [
              "sky",
              {
                stops: [
                  [0, "#0a0c22"],
                  [0.55, "#1f1a3a"],
                  [1, "#3a2a48"],
                ],
              },
            ],
            ["stars", { n: 260, y1: 0.55 }],
            [
              "mountains",
              { y: 0.48, h: 0.1, col: "#151428", facets: !1, oct: 3, d: 0.05 },
            ],
            [
              "pagoda",
              {
                x: 0.25,
                y: 0.61,
                s: 1.2,
                col: "#0a0a16",
                win: "#ffb24a",
                d: 0.1,
              },
            ],
            [
              "trees",
              {
                kind: "round",
                y: 0.61,
                h: [4, 9],
                n: 40,
                col: "#0a0a16",
                lit: !1,
                dark: !1,
                d: 0.1,
              },
            ],
            [
              "reflect",
              { y: 0.61, col: "#0a0c22", a0: 0.2, a1: 0.6, amp: 0.3, d: 0.1 },
            ],
            ["lanterns", { n: 16, water: 0.61, y1: 0.75, d: 0.4 }],
          ],
        },
      ]));
  })(),
  // == Sounds list ({id, n:name, c:category, i:icon, every:[min,max] = now and then only, g:gain}) and the audio engine (window.AUDIO).
  (function () {
    "use strict";
    const e = [
        { id: "rain", n: "Light rain", c: "Rain", i: "cloud-rain" },
        {
          id: "heavyrain",
          n: "Heavy rain",
          c: "Rain",
          i: "cloud-showers-heavy",
          g: 1.1,
        },
        {
          id: "window",
          n: "Rain on window",
          c: "Rain",
          i: "house-chimney-window",
        },
        { id: "tent", n: "Rain on tent", c: "Rain", i: "tent" },
        { id: "tinroof", n: "Rain on tin roof", c: "Rain", i: "house" },
        { id: "umbrella", n: "Rain on umbrella", c: "Rain", i: "umbrella" },
        {
          id: "thunder",
          n: "Thunder",
          c: "Rain",
          i: "cloud-bolt",
          every: [16, 42],
          first: 1.2,
          g: 1.1,
        },
        { id: "wind", n: "Wind", c: "Nature", i: "wind", g: 1.3 },
        { id: "blizzard", n: "Blizzard", c: "Nature", i: "snowflake" },
        { id: "trees", n: "Rustling leaves", c: "Nature", i: "tree", g: 0.8 },
        {
          id: "birds",
          n: "Forest birds",
          c: "Nature",
          i: "dove",
          g: 1.7,
          nt: [4, 14],
        },
        {
          id: "crickets",
          n: "Crickets",
          c: "Nature",
          i: "bug",
          g: 1.5,
          nt: [5, 15],
        },
        { id: "cicadas", n: "Summer cicadas", c: "Nature", i: "sun" },
        {
          id: "frogs",
          n: "Frogs",
          c: "Nature",
          i: "frog",
          g: 2.2,
          nt: [5, 16],
        },
        {
          id: "owl",
          n: "Owl",
          c: "Nature",
          i: "feather-pointed",
          every: [12, 34],
          first: 1,
          g: 1.6,
        },
        {
          id: "snowsteps",
          n: "Footsteps in snow",
          c: "Nature",
          i: "shoe-prints",
          every: [10, 30],
          first: 2,
        },
        { id: "fire", n: "Crackling fire", c: "Nature", i: "fire", g: 1.4 },
        { id: "stream", n: "Stream", c: "Water", i: "water" },
        { id: "waterfall", n: "Waterfall", c: "Water", i: "mountain" },
        { id: "hotspring", n: "Hot spring", c: "Water", i: "spa" },
        { id: "waves", n: "Ocean waves", c: "Water", i: "house-tsunami" },
        {
          id: "gulls",
          n: "Seagulls",
          c: "Water",
          i: "kiwi-bird",
          g: 1.4,
          nt: [8, 24],
        },
        {
          id: "drips",
          n: "Cave drips",
          c: "Water",
          i: "droplet",
          g: 1.3,
          nt: [2, 8],
        },
        {
          id: "underwater",
          n: "Underwater",
          c: "Water",
          i: "fish-fins",
          g: 0.75,
        },
        { id: "bubbles", n: "Bubbles", c: "Water", i: "glass-water", g: 1.2 },
        {
          id: "whale",
          n: "Whale song",
          c: "Water",
          i: "fish",
          every: [14, 36],
          first: 1,
          g: 1.1,
        },
        { id: "cafe", n: "Café chatter", c: "Indoors", i: "mug-saucer" },
        {
          id: "espresso",
          n: "Espresso machine",
          c: "Indoors",
          i: "mug-hot",
          every: [25, 70],
          first: 3,
        },
        { id: "library", n: "Library hush", c: "Indoors", i: "book", g: 0.8 },
        {
          id: "keyboard",
          n: "Keyboard",
          c: "Indoors",
          i: "keyboard",
          w: 0,
          nt: [10, 30],
        },
        {
          id: "pages",
          n: "Turning pages",
          c: "Indoors",
          i: "book-open",
          every: [10, 32],
          first: 0.8,
          g: 1.9,
        },
        { id: "pencil", n: "Pencil on paper", c: "Indoors", i: "pencil" },
        { id: "roomtone", n: "Quiet classroom", c: "Indoors", i: "school" },
        {
          id: "cough",
          n: "Coughs",
          c: "Indoors",
          i: "head-side-cough",
          every: [20, 55],
          first: 8,
        },
        {
          id: "pendrop",
          n: "Pen drop",
          c: "Indoors",
          i: "pen",
          every: [45, 120],
          first: 20,
        },
        {
          id: "steps",
          n: "Footsteps",
          c: "Indoors",
          i: "person-walking",
          every: [40, 100],
          first: 12,
        },
        {
          id: "chair",
          n: "Chair creak",
          c: "Indoors",
          i: "chair",
          every: [30, 80],
          first: 15,
        },
        {
          id: "clock",
          n: "Ticking clock",
          c: "Indoors",
          i: "clock",
          w: 0,
          g: 1.4,
        },
        {
          id: "cat",
          n: "Purring cat",
          c: "Indoors",
          i: "cat",
          w: 0.3,
          g: 1.3,
          nt: [12, 35],
        },
        {
          id: "chimes",
          n: "Wind chimes",
          c: "Indoors",
          i: "bell",
          g: 1.7,
          nt: [10, 28],
        },
        {
          id: "bowl",
          n: "Singing bowl",
          c: "Indoors",
          i: "om",
          every: [24, 55],
          first: 0.8,
        },
        { id: "vinyl", n: "Vinyl crackle", c: "Indoors", i: "record-vinyl" },
        { id: "fan", n: "Box fan", c: "Indoors", i: "fan" },
        { id: "dryer", n: "Dryer hum", c: "Indoors", i: "shirt" },
        { id: "train", n: "Night train", c: "Travel", i: "train", g: 0.75 },
        {
          id: "passtrain",
          n: "Passing train",
          c: "Travel",
          i: "train-subway",
          nt: [70, 150],
          first: 4,
          w: 0,
        },
        { id: "plane", n: "Plane cabin", c: "Travel", i: "plane", g: 0.9 },
        { id: "city", n: "Distant city", c: "Travel", i: "city" },
        {
          id: "boat",
          n: "Creaking boat",
          c: "Travel",
          i: "sailboat",
          nt: [6, 18],
        },
        {
          id: "brown",
          n: "Brown noise",
          c: "Noise",
          i: "wave-square",
          synth: "brown",
          g: 0.5,
        },
        {
          id: "pink",
          n: "Pink noise",
          c: "Noise",
          i: "wave-square",
          synth: "pink",
          g: 0.5,
        },
        {
          id: "white",
          n: "White noise",
          c: "Noise",
          i: "wave-square",
          synth: "white",
          g: 0.42,
        },
      ],
      t = {};
    e.forEach((e) => {
      t[e.id] = e;
    });
    const a = window.QH_AUDIO_META || {},
      // Three-state sounds (those with nt) currently set to "now and then".
      nowThen = {};
    let l,
      o,
      n,
      i,
      s,
      r,
      c,
      f,
      d,
      h,
      u = null,
      m = !1,
      p = 0.8,
      y = 1,
      g = 0.5;
    const b = {},
      v = {},
      w = {},
      k = new Set(),
      x = (e) =>
        k.forEach((t) => {
          try {
            t(e);
          } catch (e) {}
        }),
      S = (e) => 1.5 * Math.pow(e, 1.6);
    // Audio engine: one AudioContext, generated noises, loops and now-and-then shots.
    function M() {
      if (u) return u;
      const e = window.AudioContext || window.webkitAudioContext;
      u = new e({ latencyHint: "playback" });
      try {
        navigator.audioSession && (navigator.audioSession.type = "playback");
      } catch (e) {}
      return (
        (o = u.createDynamicsCompressor()),
        (o.threshold.value = -16),
        (o.knee.value = 12),
        (o.ratio.value = 3.5),
        (o.attack.value = 0.01),
        (o.release.value = 0.35),
        (l = u.createGain()),
        (l.gain.value = 0),
        (n = u.createGain()),
        (n.gain.value = 3.2 * y),
        n.connect(o),
        o.connect(l),
        l.connect(u.destination),
        (i = u.createGain()),
        (i.gain.value = 0.7),
        i.connect(u.destination),
        (function () {
          z = u.createBuffer(1, 2 * u.sampleRate, u.sampleRate);
          const e = z.getChannelData(0);
          for (let t = 0; t < e.length; t++) e[t] = 2 * Math.random() - 1;
          ((r = u.createGain()),
            (c = u.createGain()),
            c.connect(r),
            (f = u.createBiquadFilter()),
            (f.type = "lowpass"),
            (f.frequency.value = 3e3),
            (f.Q.value = 0.5),
            (h = u.createDelay(0.05)),
            (h.delayTime.value = 0.012));
          const t = u.createOscillator(),
            a = u.createGain();
          ((t.frequency.value = 0.45), (a.gain.value = 0.0016));
          const l = u.createOscillator(),
            n = u.createGain();
          ((l.frequency.value = 6.5),
            (n.gain.value = 12e-5),
            t.connect(a),
            a.connect(h.delayTime),
            l.connect(n),
            n.connect(h.delayTime),
            t.start(),
            l.start());
          const i = u.createWaveShaper(),
            m = new Float32Array(1024);
          for (let e = 0; e < 1024; e++) {
            const t = e / 511.5 - 1;
            m[e] = Math.tanh(1.6 * t) / Math.tanh(1.6);
          }
          ((i.curve = m),
            (d = u.createGain()),
            (d.gain.value = 0.62 * S(g)),
            r.connect(f),
            f.connect(h),
            h.connect(i),
            i.connect(d),
            d.connect(o));
          const p = u.createConvolver(),
            y = u.sampleRate,
            b = 3.2 * y,
            v = u.createBuffer(2, b, y);
          for (let e = 0; e < 2; e++) {
            const t = v.getChannelData(e);
            for (let e = 0; e < b; e++)
              t[e] = (2 * Math.random() - 1) * Math.pow(1 - e / b, 3.2);
          }
          ((p.buffer = v), (s = u.createGain()), (s.gain.value = 0.35));
          const w = u.createBiquadFilter();
          ((w.type = "lowpass"),
            (w.frequency.value = 3800),
            s.connect(p),
            p.connect(w),
            w.connect(f));
        })(),
        u
      );
    }
    function T() {
      return u.currentTime;
    }
    function P(e, t, a) {
      const l = T();
      (e.cancelScheduledValues(l),
        e.setValueAtTime(e.value, l),
        e.linearRampToValueAtTime(t, l + (null == a ? 0.35 : a)));
    }
    function C(e) {
      if (w[e]) return w[e];
      M();
      const a = t[e];
      return a && a.synth
        ? (w[e] = Promise.resolve(
            (function (e) {
              const t = u.sampleRate,
                a = 8 * t,
                l = 0.5 * t,
                o = u.createBuffer(2, a, t);
              for (let t = 0; t < 2; t++) {
                const n = new Float32Array(a + l);
                let i = 0,
                  s = 0,
                  r = 0,
                  c = 0,
                  f = 0,
                  d = 0,
                  h = 0,
                  u = 0;
                for (let t = 0; t < a + l; t++) {
                  const a = 2 * Math.random() - 1;
                  "brown" === e
                    ? ((i = (i + 0.02 * a) / 1.02), (n[t] = 3.2 * i))
                    : "pink" === e
                      ? ((s = 0.99886 * s + 0.0555179 * a),
                        (r = 0.99332 * r + 0.0750759 * a),
                        (c = 0.969 * c + 0.153852 * a),
                        (f = 0.8665 * f + 0.3104856 * a),
                        (d = 0.55 * d + 0.5329522 * a),
                        (h = -0.7616 * h - 0.016898 * a),
                        (n[t] =
                          0.105 * (s + r + c + f + d + h + u + 0.5362 * a)),
                        (u = 0.115926 * a))
                      : (n[t] = 0.32 * a);
                }
                const m = o.getChannelData(t);
                for (let e = 0; e < a; e++) m[e] = n[e];
                for (let e = 0; e < l; e++) {
                  const t = e / l;
                  m[e] =
                    n[e] * Math.sin((t * Math.PI) / 2) +
                    n[a + e] * Math.cos((t * Math.PI) / 2);
                }
              }
              return o;
            })(a.synth),
          ))
        : ((w[e] = new Promise((t, a) => {
            const l = (function (e) {
                const t = document.getElementById("snd-" + e);
                if (!t) return null;
                const a = t.textContent.trim(),
                  l = atob(a),
                  o = new Uint8Array(l.length);
                for (let e = 0; e < l.length; e++) o[e] = l.charCodeAt(e);
                return o.buffer;
              })(e),
              o = (l) =>
                u.decodeAudioData(l, t, (t) =>
                  a(t || new Error("could not decode " + e)),
                );
            l
              ? o(l)
              : fetch((window.QH_AUDIO_BASE || "audio/") + e + ".mp3")
                  .then((t) => {
                    if (!t.ok) throw new Error("missing sound " + e);
                    return t.arrayBuffer();
                  })
                  .then(o, a);
          })),
          w[e].catch(() => {
            delete w[e];
          }),
          w[e]);
    }
    function R(e) {
      const l = t[e],
        o = { g: u.createGain(), srcs: [], alive: !0, timer: null };
      ((o.g.gain.value = 0),
        o.g.connect(n),
        (v[e] = o),
        x({ type: "loading", id: e }),
        C(e)
          .then((n) => {
            o.alive &&
              (x({ type: "ready", id: e }),
              l.every || nowThen[e]
                ? (function (e, l, o) {
                    const n = (a[e] &&
                        (a[e].segs
                          ? a[e]
                          : a[e].shots && { segs: a[e].shots })) || {
                        segs: [[0, o.duration]],
                      },
                      i = t[e],
                      ev = i.every || i.nt,
                      s = (t) => {
                        if (!l.alive) return;
                        const a = t
                          ? i.first || 0.6
                          : ev[0] + Math.random() * (ev[1] - ev[0]);
                        l.timer = setTimeout(() => {
                          ((() => {
                            if (!l.alive) return;
                            const t =
                                n.segs[(Math.random() * n.segs.length) | 0],
                              a = T() + 0.05,
                              i = u.createBufferSource();
                            i.buffer = o;
                            let s = i;
                            // The passing train stays centred: panned, it reads as one ear only.
                            if (u.createStereoPanner && "passtrain" !== e) {
                              const e = u.createStereoPanner();
                              ((e.pan.value = 1.2 * (Math.random() - 0.5)),
                                i.connect(e),
                                (s = e));
                            }
                            const r = u.createGain(),
                              shotLevel = 0.75 + 0.25 * Math.random();
                            if (
                              ((r.gain.value = shotLevel),
                              // Slices cut from loop recordings get short fades so they never click.
                              i.every ||
                                (r.gain.setValueAtTime(0, a),
                                r.gain.linearRampToValueAtTime(
                                  shotLevel,
                                  a + 0.04,
                                ),
                                r.gain.setValueAtTime(
                                  shotLevel,
                                  a + t[1] - 0.08,
                                ),
                                r.gain.linearRampToValueAtTime(0, a + t[1])),
                              s.connect(r),
                              r.connect(l.g),
                              "thunder" === e)
                            ) {
                              const e = 0.3 + 1.6 * Math.random();
                              (window.QH &&
                                window.QH.flash &&
                                window.QH.flash(0.12 + 0.3 * (b.thunder || 0)),
                                i.start(a + e, t[0], t[1]));
                            } else
                              (i.start(a, t[0], t[1]),
                                // The Train station scene shows a train gliding past with this sound.
                                "passtrain" === e &&
                                  window.QH &&
                                  window.QH.stationTrain &&
                                  window.QH.stationTrain());
                            (l.srcs.push(i),
                              (i.onended = () => {
                                const e = l.srcs.indexOf(i);
                                e >= 0 && l.srcs.splice(e, 1);
                                try {
                                  r.disconnect();
                                } catch (e) {}
                              }));
                          })(),
                            s(!1));
                        }, 1e3 * a);
                      };
                    s(!0);
                  })(e, o, n)
                : (function (e, l, o) {
                    const n = a[e] || {},
                      i = t[e];
                    let s = 0,
                      r = o.duration;
                    if (n.len) {
                      const e =
                        o.duration - n.n / n.sr > 0.02 ? 1105 / n.sr : 0;
                      ((s = n.pad + e), (r = n.len));
                    }
                    const c = null == i.w ? 0.85 : i.w,
                      f = (e, t) => {
                        const a = u.createBufferSource();
                        ((a.buffer = o),
                          (a.loop = !0),
                          (a.loopStart = s),
                          (a.loopEnd = s + r));
                        let n = a;
                        if (t && u.createStereoPanner) {
                          const e = u.createStereoPanner();
                          ((e.pan.value = t), a.connect(e), (n = e));
                        }
                        (n.connect(l.g),
                          a.start(T() + 0.03, s + (e % r)),
                          l.srcs.push(a));
                      };
                    if (c > 0) {
                      const e = Math.random() * r;
                      (f(e, -c), f(e + 0.5 * r, c));
                    } else f(Math.random() * r, 0);
                  })(e, o, n),
              P(o.g.gain, A(e), 1.2));
          })
          .catch((t) => {
            (x({ type: "error", id: e, err: t }), U(e, !0));
          }));
    }
    function A(e) {
      const a = t[e];
      return (
        S(b[e] || 0) *
        (a.g || 1) *
        (a.every || nowThen[e] || 0 === a.w ? 1 : 0.72)
      );
    }
    function U(e, t) {
      const a = v[e];
      a &&
        ((a.alive = !1),
        delete v[e],
        clearTimeout(a.timer),
        u && P(a.g.gain, 0, t ? 0.05 : 0.5),
        setTimeout(
          () => {
            a.srcs.forEach((e) => {
              try {
                e.stop();
              } catch (e) {}
            });
            try {
              a.g.disconnect();
            } catch (e) {}
          },
          t ? 80 : 650,
        ));
    }
    function E(e, a) {
      t[e] &&
        ((a = Math.max(0, Math.min(1, a))),
        (b[e] = a),
        a || delete nowThen[e],
        u &&
          (a > 0 && m
            ? v[e]
              ? P(v[e].g.gain, A(e), 0.12)
              : R(e)
            : 0 === a && U(e)));
    }
    const I = {
        maj7: [0, 4, 7, 11],
        maj9: [0, 4, 7, 11, 14],
        m7: [0, 3, 7, 10],
        m9: [0, 3, 7, 10, 14],
        7: [0, 4, 7, 10],
        9: [0, 4, 7, 10, 14],
        13: [0, 4, 10, 14, 21],
        sus: [0, 5, 7, 10, 14],
        add9: [0, 4, 7, 14],
        m: [0, 3, 7],
      },
      // Music moods composed live (window.AUDIO.MOODS).
      q = [
        {
          id: "lofi",
          n: "Lo-fi beats",
          d: "Dusty keys, a lazy beat",
          bpm: 76,
          key: 53,
          swing: 0.62,
          lp: 3e3,
          kit: "lofi",
          keys: "ep",
          comp: "lofi",
          bass: "round",
          mel: "ep",
          melP: 0.6,
          crackle: 0.12,
          progs: [
            [
              [2, "m9"],
              [7, "9"],
              [0, "maj9"],
              [9, "m9"],
            ],
            [
              [5, "maj7"],
              [4, "m7"],
              [2, "m9"],
              [7, "sus"],
            ],
            [
              [9, "m9"],
              [2, "m9"],
              [7, "9"],
              [0, "maj9"],
            ],
          ],
        },
        {
          id: "jazz",
          n: "Rainy jazz",
          d: "Brushes, warm keys, walking bass",
          bpm: 68,
          key: 51,
          swing: 0.66,
          lp: 3400,
          kit: "brush",
          keys: "ep",
          comp: "jazz",
          bass: "walk",
          mel: "piano",
          melP: 0.5,
          crackle: 0.1,
          progs: [
            [
              [2, "m9"],
              [7, "13"],
              [0, "maj9"],
              [9, "m9"],
            ],
            [
              [0, "maj9"],
              [9, "m7"],
              [2, "m9"],
              [7, "13"],
            ],
            [
              [4, "m7"],
              [9, "7"],
              [2, "m9"],
              [7, "13"],
            ],
          ],
        },
        {
          id: "cafe",
          n: "Café piano",
          d: "Light bossa, soft piano",
          bpm: 86,
          key: 55,
          swing: 0.54,
          lp: 5200,
          kit: "bossa",
          keys: "piano",
          comp: "bossa",
          bass: "bossa",
          mel: "piano",
          melP: 0.55,
          crackle: 0,
          progs: [
            [
              [0, "maj9"],
              [4, "m7"],
              [2, "m9"],
              [7, "9"],
            ],
            [
              [5, "maj7"],
              [4, "m7"],
              [9, "m7"],
              [2, "m9"],
            ],
          ],
        },
        {
          id: "village",
          n: "Village days",
          d: "Bright plucks and a bouncy step",
          bpm: 96,
          key: 60,
          swing: 0.5,
          lp: 7500,
          kit: "shaker",
          keys: "pluck",
          comp: "arp",
          bass: "bounce",
          mel: "bell",
          melP: 0.65,
          crackle: 0,
          progs: [
            [
              [0, "add9"],
              [9, "m7"],
              [5, "maj7"],
              [7, "sus"],
            ],
            [
              [5, "maj7"],
              [7, "7"],
              [4, "m7"],
              [9, "m7"],
            ],
          ],
        },
        {
          id: "caves",
          n: "Quiet caves",
          d: "Sparse piano and a lot of space",
          bpm: 58,
          key: 50,
          swing: 0.5,
          lp: 4200,
          kit: "",
          keys: "piano",
          comp: "sparse",
          bass: "",
          mel: "piano",
          melP: 0.38,
          crackle: 0,
          rev: 0.6,
          mg: 2,
          progs: [
            [
              [0, "add9"],
              [7, "sus"],
              [9, "m7"],
              [5, "maj7"],
            ],
            [
              [5, "maj7"],
              [0, "add9"],
              [7, "sus"],
              [4, "m7"],
            ],
          ],
        },
        {
          id: "focus",
          n: "Deep focus",
          d: "Slow pads, nothing to distract",
          bpm: 62,
          key: 48,
          swing: 0.5,
          lp: 2400,
          kit: "",
          keys: "pad",
          comp: "pad",
          bass: "drone",
          mel: "bell",
          melP: 0.22,
          crackle: 0,
          rev: 0.5,
          mg: 1.4,
          progs: [
            [
              [0, "maj9"],
              [9, "m9"],
              [5, "maj9"],
              [7, "sus"],
            ],
          ],
        },
        {
          id: "sleep",
          n: "Night drift",
          d: "Barely there, for winding down",
          bpm: 48,
          key: 45,
          swing: 0.5,
          lp: 1400,
          kit: "",
          keys: "pad",
          comp: "pad",
          bass: "drone",
          mel: "bell",
          melP: 0.1,
          crackle: 0,
          rev: 0.65,
          progs: [
            [
              [0, "m9"],
              [8, "maj7"],
              [3, "maj9"],
              [10, "add9"],
            ],
          ],
        },
        {
          // Snowfall: a soft felt piano rolling each chord upwards over a warm bass, a quiet pad
          // holding the harmony, a music box answering high up, and a hushed brush and kick in the
          // middle of the form. Warmer and lower than the old music box mood, still unhurried.
          id: "snowfall",
          n: "Snowfall",
          d: "Felt piano, a music box, a warm low end",
          bpm: 62,
          key: 50,
          swing: 0.54,
          lp: 4200,
          kit: "soft",
          keys: "felt",
          comp: "snowfall",
          bass: "warm",
          mel: "musicbox",
          melP: 0.45,
          crackle: 0,
          rev: 0.5,
          mg: 1.3,
          progs: [
            [
              [0, "maj9"],
              [9, "m9"],
              [5, "maj9"],
              [7, "sus"],
            ],
            [
              [5, "maj7"],
              [0, "add9"],
              [4, "m7"],
              [9, "m9"],
            ],
            [
              [2, "m9"],
              [7, "9"],
              [0, "maj9"],
              [5, "maj7"],
            ],
          ],
        },
        {
          // Library strings: a slow quartet. Cello on the root (moving to the fifth now and then),
          // viola and second violin holding the inner chord tones, first violin with a sparse, long
          // melody. Bowed swells, no percussion.
          id: "strings",
          n: "Library strings",
          d: "A slow, quiet string quartet",
          bpm: 54,
          key: 53,
          swing: 0.5,
          lp: 2800,
          kit: "",
          keys: "str",
          comp: "quartet",
          bass: "",
          mel: "str",
          melP: 0.4,
          crackle: 0,
          rev: 0.55,
          mg: 1.7,
          progs: [
            [
              [0, "maj7"],
              [9, "m7"],
              [2, "m7"],
              [7, "sus"],
            ],
            [
              [5, "maj7"],
              [4, "m7"],
              [9, "m7"],
              [0, "add9"],
            ],
            [
              [2, "m9"],
              [7, "sus"],
              [0, "maj9"],
              [5, "maj7"],
            ],
          ],
        },
        {
          // Warm guitar: real nylon-string notes (audio/guitar.mp3), fingerpicked slowly. The thumb
          // keeps the bass, the fingers walk the upper chord tones, and the hand is never exact:
          // notes are skipped, land early or late, and vary in loudness. No other instruments.
          id: "guitar",
          n: "Warm guitar",
          d: "Slow fingerpicking on nylon strings",
          bpm: 66,
          key: 55,
          swing: 0.54,
          lp: 3800,
          kit: "",
          keys: "gtr",
          comp: "fingerpick",
          bass: "",
          mel: "gtr",
          melP: 0.3,
          crackle: 0,
          rev: 0.3,
          mg: 1.2,
          samples: "guitar",
          progs: [
            [
              [0, "add9"],
              [4, "m7"],
              [5, "maj7"],
              [7, "sus"],
            ],
            [
              [9, "m7"],
              [5, "maj7"],
              [0, "add9"],
              [7, "sus"],
            ],
            [
              [5, "maj7"],
              [7, "sus"],
              [9, "m7"],
              [0, "add9"],
            ],
          ],
        },
        {
          // Midnight synth: slow, soft synthwave. A warm analogue-style pad, a filtered arpeggio that
          // comes and goes with the form, a round pulsing bass, a gentle kick and snare far back,
          // and a soft lead with late vibrato.
          id: "midnight",
          n: "Midnight synth",
          d: "Soft synthwave, slow and warm",
          bpm: 84,
          key: 57,
          swing: 0.5,
          lp: 3600,
          kit: "synth",
          keys: "spad",
          comp: "synth",
          bass: "pulse",
          mel: "lead",
          melP: 0.45,
          crackle: 0,
          rev: 0.5,
          mg: 1.45,
          progs: [
            [
              [0, "m9"],
              [8, "maj7"],
              [3, "maj7"],
              [10, "add9"],
            ],
            [
              [8, "maj9"],
              [10, "add9"],
              [0, "m9"],
              [7, "m7"],
            ],
            [
              [5, "maj7"],
              [3, "add9"],
              [0, "m9"],
              [10, "sus"],
            ],
          ],
        },
      ];
    let z = null;
    const smp = {}; // decoded sample files for sampled moods, by file id
    const O = {
      on: !1,
      mood: q[0],
      timer: null,
      step: 0,
      nextT: 0,
      bar: 0,
      prog: null,
      voicing: [60, 64, 67],
      motif: null,
      crackle: null,
      startEngine() {
        if (this.timer || !this.on) return;
        const e = this.mood;
        (f.frequency.setValueAtTime(e.lp, T()),
          s.gain.setValueAtTime(e.rev || 0.32, T()),
          r.gain.setValueAtTime(e.mg || 1, T()),
          (this.nextT = T() + 0.1),
          (this.step = 0),
          (this.bar = 0),
          (this.prog = L(e.progs)),
          (this.motif = H()),
          // shortcut: if the samples cannot load (offline, never saved) the mood stays silent, no notice.
          e.samples &&
            !smp[e.samples] &&
            C(e.samples)
              .then((b) => (smp[e.samples] = b))
              .catch(() => {}),
          (this.timer = setInterval(() => this.tick(), 50)),
          this.tick(),
          e.crackle &&
            C("vinyl")
              .then((t) => {
                if (!this.timer || this.crackle) return;
                const l = u.createBufferSource(),
                  o = u.createGain(),
                  n = a.vinyl || {};
                ((l.buffer = t),
                  (l.loop = !0),
                  n.len && ((l.loopStart = n.pad), (l.loopEnd = n.pad + n.len)),
                  (o.gain.value = e.crackle),
                  l.connect(o),
                  o.connect(d),
                  l.start(T() + 0.05, n.pad || 0),
                  (this.crackle = { s: l, g: o }));
              })
              .catch(() => {}));
      },
      stopEngine() {
        if ((clearInterval(this.timer), (this.timer = null), this.crackle)) {
          const e = this.crackle;
          (P(e.g.gain, 0, 0.3),
            setTimeout(() => {
              try {
                e.s.stop();
              } catch (e) {}
            }, 400),
            (this.crackle = null));
        }
      },
      tick() {
        const e = this.mood,
          t = 60 / e.bpm / 2,
          a = document.hidden ? 1.6 : 0.3;
        for (; this.nextT < T() + a;) {
          const a = this.step % 8;
          (0 === a &&
            (this.step > 0 && this.bar++,
            this.bar % 8 == 0 &&
              ((this.prog = L(e.progs)),
              this.bar % 16 == 0 && (this.motif = H()))),
            j(
              e,
              this,
              a,
              this.nextT +
                (a % 2 ? 2 * (e.swing - 0.5) * t : 0) +
                0.008 * (Math.random() - 0.5),
              t,
            ),
            this.step++,
            (this.nextT += t));
        }
      },
    };
    function L(e) {
      return e[(Math.random() * e.length) | 0];
    }
    const W = (e) => 440 * Math.pow(2, (e - 69) / 12);
    function j(e, t, a, l, o) {
      const n = Math.floor(t.bar / 8) % 4,
        i = t.prog[t.bar % t.prog.length],
        s = e.key + i[0],
        r = I[i[1]],
        c = t.prog[(t.bar + 1) % t.prog.length];
      0 === a &&
        (t.voicing = (function (e, t, a) {
          const l = a.reduce((e, t) => e + t, 0) / a.length;
          let o = null,
            n = 1e9;
          for (let a = 52; a <= 60; a++) {
            const i = t
                .filter((e, a) => t.length < 5 || 0 !== a)
                .map((t) => {
                  let l = e + t;
                  for (; l < a;) l += 12;
                  for (; l >= a + 12;) l -= 12;
                  return l;
                })
                .sort((e, t) => e - t),
              s = Math.abs(i.reduce((e, t) => e + t, 0) / i.length - l);
            s < n && ((n = s), (o = i));
          }
          return o;
        })(s, r, t.voicing));
      const f = t.voicing,
        d = 2 * o,
        h = e.kit && 3 !== n && !(0 === n && t.bar % 8 < 4);
      switch (e.comp) {
        case "lofi":
          (0 === a &&
            f.forEach((t, a) => F(e.keys, t, l + 0.012 * a, 2.6 * d, 0.13)),
            5 === a &&
              Math.random() < 0.45 &&
              f.slice(1).forEach((t) => F(e.keys, t, l, 0.8 * d, 0.08)));
          break;
        case "jazz":
          ((0 === a && Math.random() < 0.6) ||
            3 === a ||
            (6 === a && Math.random() < 0.4)) &&
            f.forEach((t) => F(e.keys, t, l, d * (3 === a ? 1.2 : 0.7), 0.1));
          break;
        case "bossa":
          (0 === a || 3 === a || 6 === a || (4 === a && t.bar % 2)) &&
            f.forEach((t) => F(e.keys, t, l, 0.9 * d, 0.085));
          break;
        case "arp": {
          const t =
            f[[0, 1, 2, 3, 2, 1, 2, 3][a] % f.length] + (a > 3 ? 12 : 0);
          F(e.keys, t, l, 1.4 * d, 0.1);
          break;
        }
        case "sparse":
          (0 === a && F("piano", s - 12, l, 6 * d, 0.11),
            a % 2 == 0 &&
              Math.random() < 0.55 &&
              F(
                "piano",
                f[(Math.random() * f.length) | 0] +
                  (Math.random() < 0.3 ? 12 : 0),
                l,
                4 * d,
                0.075,
              ));
          break;
        case "musicbox":
          (0 === a && f.forEach((e) => F("pad", e, l, 4.3 * d, 0.055)),
            [0, 2, 3, 5, 6].includes(a) &&
              Math.random() < (0 === a ? 0.9 : 0.42) &&
              F(
                "musicbox",
                Math.min(
                  84,
                  f[(Math.random() * f.length) | 0] +
                    (Math.random() < 0.6 ? 12 : 24),
                ),
                l,
                1.2 * d,
                0.07,
              ));
          break;
        case "snowfall":
          // The chord rolled upwards on felt piano, a quiet pad underneath, now and then an inner
          // note on beat three and a music box tine high up.
          if (0 === a) {
            f.forEach((v, k) => F(e.keys, v, l + 0.075 * k + 0.012 * Math.random(), 3.4 * d, 0.09 - 0.008 * k));
            f.forEach((v) => F("pad", v, l, 4.3 * d, 0.026));
          }
          4 === a &&
            Math.random() < 0.5 &&
            F(e.keys, f[1 + ((Math.random() * (f.length - 1)) | 0)], l, 2 * d, 0.05);
          (3 === a || 6 === a) &&
            Math.random() < 0.22 &&
            F("musicbox", Math.min(84, f[(Math.random() * f.length) | 0] + 24), l, 1.2 * d, 0.04);
          break;
        case "quartet": {
          // Cello: root for half a bar, then root or fifth. Inner voices bowed through the bar.
          let c = s - 24;
          for (; c < 36;) c += 12;
          0 === a && F("str", c, l, 1.95 * d, 0.2);
          4 === a && F("str", c + (Math.random() < 0.4 ? 7 : 0), l, 1.95 * d, 0.17);
          0 === a && f.slice(0, 3).forEach((v, k) => F("str", v + (k ? 0 : 12), l + 0.04 * k, 3.95 * d, 0.075));
          break;
        }
        case "synth": {
          0 === a && f.forEach((v) => F("spad", v, l, 4.2 * d, 0.06));
          // The arpeggio: steady eighths in the middle of the form, every other eighth at the start,
          // silent in the last section so the piece breathes.
          const arp = 1 === n || 2 === n || (a % 2 == 0 && (3 === n || t.bar % 8 >= 2)),
            notes = f.concat(f[0] + 12);
          arp && F("spluck", notes[[0, 1, 2, 3, 2, 1, 2, 3][a] % notes.length] + 12, l, 0.9 * o, 0.032);
          break;
        }
        case "fingerpick": {
          let b = s - 12;
          for (; b < 40;) b += 12;
          for (; b > 50;) b -= 12;
          const mid = f[1],
            mid2 = f[2],
            top = f[f.length - 1] + (f[f.length - 1] + 12 <= 72 ? 12 : 0),
            pick = (v, k) => F("gtr", v, l + 0.02 * (Math.random() - 0.5), 3.2 * d, k * (0.75 + 0.4 * Math.random())),
            fingers = [null, mid, mid2, top, null, mid, top, mid2],
            // Intro and the last section: only the down beats; the middle: the full pattern.
            full = 1 === n || 2 === n,
            skip = Math.random() < (a % 2 ? 0.3 : 0.12);
          if (0 === a && t.bar % 8 == 0) {
            // A slow roll across the strings at the start of each eight bars.
            [b, ...f].forEach((v, k) => F("gtr", v, l + 0.045 * k, 3.6 * d, 0.1 - 0.006 * k));
            break;
          }
          0 === a && pick(b, 0.24);
          4 === a && pick(Math.random() < 0.45 ? b + 7 : b, 0.2);
          if (skip || (!full && a % 2)) break;
          null != fingers[a] && pick(fingers[a], a % 2 ? 0.065 : 0.08);
          break;
        }
        case "pad":
          (0 === a && f.forEach((e) => F("pad", e, l, 4.3 * d, 0.06)),
            "bell" === e.mel &&
              a % 2 == 0 &&
              Math.random() < 0.3 &&
              F(
                "bell",
                f[(Math.random() * f.length) | 0] + 12,
                l,
                3 * d,
                0.035,
              ));
      }
      if (e.bass && 3 !== n) {
        const t = s - 24 + (s - 24 < 33 ? 12 : 0);
        switch (e.bass) {
          case "round":
            (0 === a && F("bass", t, l, 1.6 * d, 0.3),
              5 === a &&
                Math.random() < 0.6 &&
                F("bass", t + 7, l, 0.8 * d, 0.2),
              7 === a &&
                Math.random() < 0.3 &&
                F("bass", t + 12, l, 0.4 * d, 0.16));
            break;
          case "walk":
            if (a % 2 == 0) {
              const o = e.key + c[0] - 24;
              F(
                "bass",
                [t, t + r[1], t + 7, o + (Math.random() < 0.5 ? -1 : 1)][a / 2],
                l,
                0.9 * d,
                0.24,
              );
            }
            break;
          case "bossa":
            ((0 !== a && 4 !== a) || F("bass", t, l, 1.2 * d, 0.26),
              (3 !== a && 7 !== a) || F("bass", t + 7, l, 0.5 * d, 0.2));
            break;
          case "bounce":
            (0 === a && F("bass", t, l, 0.6 * d, 0.26),
              4 === a && F("bass", t + 7, l, 0.6 * d, 0.22),
              6 === a &&
                Math.random() < 0.5 &&
                F("bass", t + 12, l, 0.4 * d, 0.18));
            break;
          case "drone":
            0 === a && F("drone", t, l, 4.2 * d, 0.12);
            break;
          case "warm":
            (0 === a && F("bass", t, l, 3 * d, 0.22),
              4 === a && Math.random() < 0.5 && F("bass", t + (Math.random() < 0.5 ? 7 : 12), l, 1.6 * d, 0.14));
            break;
          case "pulse":
            // Round quarter notes on the root, the last one of some bars up an octave.
            a % 2 == 0 && F("sbass", t + (6 === a && Math.random() < 0.3 ? 12 : 0), l, 0.8 * d, 0 === a ? 0.15 : 0.11);
        }
      }
      if (h)
        switch (e.kit) {
          case "lofi":
            ((0 === a ||
              (5 === a && Math.random() < 0.55) ||
              (3 === a && Math.random() < 0.15)) &&
              G("kick", l, 0.62),
              (2 !== a && 6 !== a) || G("snare", l + 0.012, 0.32),
              G(
                7 === a && Math.random() < 0.15 ? "ohat" : "hat",
                l,
                a % 2 ? 0.07 : 0.11,
              ));
            break;
          case "brush":
            ((0 !== a && 4 !== a) || G("kick", l, 0.32),
              (2 !== a && 6 !== a) || G("brush", l, 0.2),
              (0 !== a &&
                2 !== a &&
                3 !== a &&
                4 !== a &&
                6 !== a &&
                7 !== a) ||
                G("ride", l, a % 2 ? 0.035 : 0.06));
            break;
          case "bossa":
            ((0 !== a && 3 !== a && 4 !== a && 7 !== a) || G("kick", l, 0.3),
              ((t.bar % 2 != 0 || (0 !== a && 3 !== a && 6 !== a)) &&
                (t.bar % 2 != 1 || (2 !== a && 4 !== a))) ||
                G("rim", l, 0.16),
              G("shaker", l, a % 2 ? 0.05 : 0.08));
            break;
          case "soft":
            // Barely there: a soft kick on one, a brush on three, a whisper of shaker.
            (0 === a && G("kick", l, 0.2),
              4 === a && G("brush", l, 0.1),
              (2 === a || 6 === a) && G("shaker", l, 0.025));
            break;
          case "synth":
            ((0 !== a && 4 !== a) || G("kick", l, 0.24),
              (2 !== a && 6 !== a) || G("snare", l + 0.01, 0.11),
              G("hat", l, a % 2 ? 0.03 : 0.045));
            break;
          case "shaker":
            ((0 !== a && 4 !== a) || G("kick", l, 0.36),
              4 === a && t.bar % 2 && G("rim", l, 0.1),
              G("shaker", l, a % 2 ? 0.05 : 0.09));
        }
      if (
        (2 === n || (3 === n && Math.random() < 0.6) || (!e.kit && 1 === n)) &&
        t.motif &&
        (t.bar % 2 == 0 || Math.random() < 0.5)
      ) {
        const o = t.motif.find((e) => e[0] === a);
        if (o && Math.random() < e.melP + 0.25) {
          let t = e.key + 12 + o[1];
          if (a % 4 == 0) {
            const e = f.map((e) => e + 12);
            t = e.reduce(
              (e, a) => (Math.abs(a - t) < Math.abs(e - t) ? a : e),
              e[0],
            );
          }
          for (; t < 67;) t += 12;
          for (; t > 86;) t -= 12;
          F(e.mel, t, l, d * o[2], 0.07);
        }
      }
    }
    function H(e) {
      const t = [0, 2, 4, 7, 9, 12, 14],
        a = L([
          [0, 2, 3, 6],
          [1, 2, 4],
          [0, 3, 5, 6],
          [2, 4, 5, 7],
          [0, 4, 6],
          [1, 3, 4, 7],
        ]);
      let l = (4 * Math.random()) | 0;
      return a.map((e, o) => {
        l = Math.max(0, Math.min(t.length - 1, l + L([-1, 1, 1, 2, -2, 0])));
        const n = null != a[o + 1] ? a[o + 1] : 8;
        return [e, t[l], Math.max(0.5, 0.5 * (n - e))];
      });
    }
    function B(e, t, a, l, o, n, i, s) {
      (e.gain.setValueAtTime(0, t),
        e.gain.linearRampToValueAtTime(l, t + a),
        e.gain.setTargetAtTime(l * n, t + a, o),
        e.gain.setTargetAtTime(0, i, s));
    }
    function D(e, t, a, l) {
      const o = u.createOscillator();
      return ((o.type = e), (o.frequency.value = t), o.start(a), o.stop(l), o);
    }
    function N(e, t, a) {
      if ((e.connect(a ? c : r), t)) {
        const a = u.createGain();
        ((a.gain.value = t), e.connect(a), a.connect(s));
      }
    }
    function F(e, t, a, l, o) {
      const n = W(t),
        i = u.createGain(),
        s = a + l,
        r = s + 1.8;
      if ("ep" === e) {
        const e = D("sine", n, a, r),
          t = D("sine", n, a, r),
          l = u.createGain();
        (l.gain.setValueAtTime(1.8 * n, a),
          l.gain.setTargetAtTime(0.25 * n, a, 0.35),
          t.connect(l),
          l.connect(e.frequency),
          e.connect(i));
        const c = D("sine", 7.02 * n, a, a + 0.4),
          f = u.createGain();
        (f.gain.setValueAtTime(0.18 * o, a),
          f.gain.setTargetAtTime(0, a, 0.05),
          c.connect(f),
          f.connect(i),
          B(i, a, 0.006, o, 0.6, 0.45, s, 0.18),
          N(i, 0.3, !0));
      } else {
        if ("piano" === e) {
          const e = Math.max(0.35, 1.6 - (t - 48) / 30);
          [
            [1, 1, "triangle"],
            [2.003, 0.35, "sine"],
            [3.01, 0.12, "sine"],
            [4.02, 0.05, "sine"],
          ].forEach(([e, t, l]) => {
            const o = D(l, n * e, a, r),
              s = u.createGain();
            ((s.gain.value = t), o.connect(s), s.connect(i));
          });
          const l = u.createBufferSource(),
            c = u.createBiquadFilter(),
            f = u.createGain();
          ((l.buffer = z),
            (c.type = "bandpass"),
            (c.frequency.value = Math.min(9e3, 5 * n)),
            f.gain.setValueAtTime(0.25 * o, a),
            f.gain.setTargetAtTime(0, a, 0.006),
            l.connect(c),
            c.connect(f),
            f.connect(i),
            l.start(a, Math.random()),
            l.stop(a + 0.05));
          const d = u.createBiquadFilter();
          ((d.type = "lowpass"),
            d.frequency.setValueAtTime(Math.min(12e3, 9 * n), a),
            d.frequency.setTargetAtTime(3 * n, a, 0.6),
            i.connect(d));
          const h = u.createGain();
          return (
            B(h, a, 0.003, o, e, 0, s, 0.25),
            d.connect(h),
            void N(h, 0.35, !0)
          );
        }
        if ("pluck" === e)
          ([
            [1, 1],
            [2, 0.22],
            [5.4, 0.12],
          ].forEach(([e, t], l) => {
            const o = D("sine", n * e, a, r),
              s = u.createGain();
            (s.gain.setValueAtTime(t, a),
              l && s.gain.setTargetAtTime(0, a, 0.06),
              o.connect(s),
              s.connect(i));
          }),
            B(i, a, 0.003, o, 0.32, 0, s, 0.1),
            N(i, 0.3, !0));
        else if ("bell" === e) {
          const e = D("sine", n, a, r),
            t = D("sine", 3.5 * n, a, r),
            l = u.createGain();
          (l.gain.setValueAtTime(2 * n, a),
            l.gain.setTargetAtTime(0, a, 0.4),
            t.connect(l),
            l.connect(e.frequency),
            e.connect(i),
            B(i, a, 0.004, o, 1.1, 0, s + 0.6, 0.6),
            N(i, 0.55, !1));
        } else if ("musicbox" === e) {
          // A tine: pure fundamental with two short, slightly inharmonic overtones, a soft strike,
          // and higher notes a little quieter.
          o *= Math.max(0.55, 1.25 - (t - 60) / 40);
          const strike = u.createBufferSource(),
            sf = u.createBiquadFilter(),
            sg = u.createGain();
          ((strike.buffer = z),
            (sf.type = "bandpass"),
            (sf.frequency.value = Math.min(8e3, 4 * n)),
            sg.gain.setValueAtTime(0.1 * o, a),
            sg.gain.setTargetAtTime(0, a, 0.005),
            strike.connect(sf),
            sf.connect(sg),
            sg.connect(i),
            strike.start(a, Math.random()),
            strike.stop(a + 0.04));
          ([
            [1, 1, 1.1],
            [3.98, 0.26, 0.09],
            [9.1, 0.07, 0.04],
          ].forEach(([e, t, l]) => {
            const o = D("sine", n * e, a, a + 3.2),
              s = u.createGain();
            (s.gain.setValueAtTime(t, a),
              s.gain.setTargetAtTime(0, a, l),
              o.connect(s),
              s.connect(i));
          }),
            i.gain.setValueAtTime(0, a),
            i.gain.linearRampToValueAtTime(o, a + 0.002),
            i.gain.setTargetAtTime(0, a + 0.01, 0.8),
            N(i, 0.5, !1));
        } else if ("gtr" === e) {
          // A recorded nylon string: the nearest of the 13 notes, re-pitched by at most 1.5
          // semitones. Softer notes are also a little darker, as with a gentler finger.
          const buf = smp.guitar,
            gm = window.QH_AUDIO_META.guitar;
          if (!buf) return;
          for (; t > 79;) t -= 12;
          let k = 0;
          gm.notes.forEach((v, j) => Math.abs(v - t) < Math.abs(gm.notes[k] - t) && (k = j));
          const rate = Math.pow(2, (t - gm.notes[k]) / 12),
            src = u.createBufferSource(),
            tone = u.createBiquadFilter();
          src.buffer = buf;
          src.playbackRate.value = rate;
          tone.type = "lowpass";
          tone.frequency.value = 1100 + 18000 * o;
          src.connect(tone);
          tone.connect(i);
          src.start(a, gm.segs[k][0], gm.segs[k][1] / rate);
          // The recordings sit far below the synth voices' levels, hence the fixed lift.
          i.gain.setValueAtTime(0, a);
          i.gain.linearRampToValueAtTime(3.8 * o, a + 0.018);
          i.gain.setTargetAtTime(0, s, 0.3);
          N(i, 0.3, !0);
        } else if ("felt" === e) {
          // Felt piano: a muted hammer, soft triangle body with a slightly detuned twin for warmth,
          // few overtones, and a low-pass that closes quickly so the note turns round and soft.
          const keep = Math.max(0.45, 1.4 - (t - 48) / 34),
            body = u.createGain();
          [
            [1, 1, "triangle"],
            [1.0016, 0.35, "triangle"],
            [2.002, 0.18, "sine"],
            [3.006, 0.05, "sine"],
          ].forEach(([m, g, w]) => {
            const osc = D(w, n * m, a, r),
              og = u.createGain();
            og.gain.value = g;
            osc.connect(og);
            og.connect(body);
          });
          const ham = u.createBufferSource(),
            hf = u.createBiquadFilter(),
            hg = u.createGain();
          ham.buffer = z;
          hf.type = "bandpass";
          hf.frequency.value = Math.min(2500, 3 * n);
          hg.gain.setValueAtTime(0.12 * o, a);
          hg.gain.setTargetAtTime(0, a, 0.012);
          ham.connect(hf);
          hf.connect(hg);
          hg.connect(body);
          ham.start(a, Math.random());
          ham.stop(a + 0.06);
          const lp = u.createBiquadFilter();
          lp.type = "lowpass";
          lp.Q.value = 0.3;
          lp.frequency.setValueAtTime(Math.min(5000, 5 * n), a);
          lp.frequency.setTargetAtTime(Math.max(300, 1.6 * n), a, 0.45);
          body.connect(lp);
          lp.connect(i);
          B(i, a, 0.014, o, keep, 0, s, 0.4);
          N(i, 0.4, !0);
        } else if ("str" === e) {
          // A bowed string: three detuned saws, a low-pass that brightens a little with pitch, a
          // vibrato that only starts once the note has settled, and a swell instead of an attack.
          const atk = Math.min(0.75, 0.3 * l + 0.15),
            end = s + 2.6,
            lp = u.createBiquadFilter(),
            body = u.createBiquadFilter(),
            vib = D("sine", 4.6 + 0.8 * Math.random(), a, end),
            vg = u.createGain();
          lp.type = "lowpass";
          lp.Q.value = 0.5;
          lp.frequency.setValueAtTime(Math.min(3400, 1.8 * n + 500), a);
          body.type = "peaking";
          body.frequency.value = 420;
          body.Q.value = 0.8;
          body.gain.value = 2;
          vg.gain.setValueAtTime(0, a);
          vg.gain.setValueAtTime(0, a + atk);
          vg.gain.linearRampToValueAtTime(9, a + atk + 0.8);
          vib.connect(vg);
          [-8, 0, 7].forEach((dt) => {
            const osc = D("sawtooth", n, a, end),
              og = u.createGain();
            osc.detune.value = dt + 3 * (Math.random() - 0.5);
            vg.connect(osc.detune);
            og.gain.value = 0.3;
            osc.connect(og);
            og.connect(lp);
          });
          // Low notes get a sine at the fundamental, the weight a cello has in the room.
          if (t < 50) {
            const sub = D("sine", n, a, end),
              sg = u.createGain();
            sg.gain.value = 0.55;
            vg.connect(sub.detune);
            sub.connect(sg);
            sg.connect(lp);
          }
          lp.connect(body);
          body.connect(i);
          i.gain.setValueAtTime(0, a);
          i.gain.linearRampToValueAtTime(0.6 * o, a + 0.45 * atk);
          i.gain.linearRampToValueAtTime(o, a + atk);
          i.gain.setTargetAtTime(0.85 * o, a + atk, 1.2);
          i.gain.setTargetAtTime(0, s, 0.5);
          N(i, 0.6, !0);
        } else if ("spad" === e) {
          // Synth pad: two detuned saws and a square an octave down through a slightly resonant
          // low-pass that opens with the swell and settles back.
          const end = s + 2.6,
            lp = u.createBiquadFilter();
          lp.type = "lowpass";
          lp.Q.value = 2;
          lp.frequency.setValueAtTime(450, a);
          lp.frequency.linearRampToValueAtTime(1500, a + 1.3);
          lp.frequency.setTargetAtTime(900, a + 1.3, 1.5);
          [
            ["sawtooth", 1, -11, 0.3],
            ["sawtooth", 1, 10, 0.3],
            ["square", 0.5, 0, 0.12],
          ].forEach(([w, m, dt, g]) => {
            const osc = D(w, n * m, a, end),
              og = u.createGain();
            osc.detune.value = dt;
            og.gain.value = g;
            osc.connect(og);
            og.connect(lp);
          });
          lp.connect(i);
          i.gain.setValueAtTime(0, a);
          i.gain.linearRampToValueAtTime(o, a + 1);
          i.gain.setTargetAtTime(0, s, 0.8);
          N(i, 0.6, !0);
        } else if ("spluck" === e) {
          // Arpeggio pluck: saw and a detuned square, a filter that snaps shut, a short soft tail.
          const lp = u.createBiquadFilter();
          lp.type = "lowpass";
          lp.Q.value = 2.5;
          lp.frequency.setValueAtTime(2400, a);
          lp.frequency.setTargetAtTime(Math.max(400, 1.2 * n), a, 0.09);
          [
            ["sawtooth", 0, 0.5],
            ["square", 6, 0.25],
          ].forEach(([w, dt, g]) => {
            const osc = D(w, n, a, s + 1.2),
              og = u.createGain();
            osc.detune.value = dt;
            og.gain.value = g;
            osc.connect(og);
            og.connect(lp);
          });
          lp.connect(i);
          B(i, a, 0.005, o, 0.22, 0, s + 0.3, 0.15);
          N(i, 0.55, !0);
        } else if ("sbass" === e) {
          // Synth bass: saw plus a sine sub through a low low-pass; round, not buzzy.
          const lp = u.createBiquadFilter();
          lp.type = "lowpass";
          lp.Q.value = 0.9;
          lp.frequency.setValueAtTime(520, a);
          lp.frequency.setTargetAtTime(260, a, 0.12);
          const saw = D("sawtooth", n, a, r),
            sub = D("sine", n, a, r),
            sg = u.createGain();
          sg.gain.value = 0.45;
          saw.connect(sg);
          sg.connect(lp);
          sub.connect(lp);
          lp.connect(i);
          B(i, a, 0.01, o, 0.6, 0.6, s, 0.09);
          N(i, 0, !1);
        } else if ("lead" === e) {
          // Soft lead: triangle with a quiet octave, a gentle glide in, vibrato after the attack.
          const end = s + 2,
            vib = D("sine", 5.2, a, end),
            vg = u.createGain(),
            lp = u.createBiquadFilter();
          vg.gain.setValueAtTime(0, a);
          vg.gain.setValueAtTime(0, a + 0.35);
          vg.gain.linearRampToValueAtTime(10, a + 0.9);
          vib.connect(vg);
          lp.type = "lowpass";
          lp.frequency.value = 2200;
          [
            ["triangle", 1, 1],
            ["sine", 2, 0.12],
          ].forEach(([w, m, g]) => {
            const osc = D(w, n * m, a, end),
              og = u.createGain();
            osc.frequency.setValueAtTime(n * m * 0.985, a);
            osc.frequency.exponentialRampToValueAtTime(n * m, a + 0.07);
            vg.connect(osc.detune);
            og.gain.value = g;
            osc.connect(og);
            og.connect(lp);
          });
          lp.connect(i);
          i.gain.setValueAtTime(0, a);
          i.gain.linearRampToValueAtTime(o, a + 0.05);
          i.gain.setTargetAtTime(0.7 * o, a + 0.05, 0.5);
          i.gain.setTargetAtTime(0, s, 0.35);
          N(i, 0.6, !0);
        } else if ("pad" === e) {
          const e = u.createBiquadFilter();
          ((e.type = "lowpass"),
            (e.frequency.value = 900),
            (e.Q.value = 0.4),
            [-7, 6, 0].forEach((t, l) => {
              const o = D(
                l < 2 ? "sawtooth" : "sine",
                l < 2 ? n : n / 2,
                a,
                s + 2.6,
              );
              o.detune.value = t;
              const i = u.createGain();
              ((i.gain.value = l < 2 ? 0.35 : 0.5), o.connect(i), i.connect(e));
            }),
            e.connect(i),
            i.gain.setValueAtTime(0, a),
            i.gain.linearRampToValueAtTime(o, a + 1.4),
            i.gain.setTargetAtTime(0, s, 0.7),
            N(i, 0.6, !0));
        } else if ("bass" === e) {
          const e = D("sine", n, a, r),
            t = D("triangle", 1.003 * n, a, r),
            l = u.createBiquadFilter(),
            c = u.createGain();
          ((l.type = "lowpass"),
            (l.frequency.value = 420),
            (c.gain.value = 0.35),
            e.connect(l),
            t.connect(c),
            c.connect(l),
            l.connect(i),
            B(i, a, 0.008, o, 0.5, 0.55, s, 0.08),
            N(i, 0, !1));
        } else if ("drone" === e) {
          const e = D("sine", n, a, s + 3),
            t = D("sine", 2.002 * n, a, s + 3),
            l = u.createGain();
          ((l.gain.value = 0.25),
            e.connect(i),
            t.connect(l),
            l.connect(i),
            i.gain.setValueAtTime(0, a),
            i.gain.linearRampToValueAtTime(o, a + 1.2),
            i.gain.setTargetAtTime(0, s, 0.8),
            N(i, 0.2, !1));
        }
      }
    }
    function V(e, t) {
      const a = u.createBufferSource();
      return (
        (a.buffer = z),
        a.start(e, 1.5 * Math.random()),
        a.stop(e + t),
        a
      );
    }
    function G(e, t, a) {
      const l = u.createGain();
      if ("kick" === e) {
        const e = D("sine", 140, t, t + 0.45);
        (e.frequency.setValueAtTime(140, t),
          e.frequency.exponentialRampToValueAtTime(46, t + 0.12),
          e.connect(l),
          l.gain.setValueAtTime(a, t),
          l.gain.setTargetAtTime(0, t + 0.02, 0.1));
        const o = V(t, 0.01),
          n = u.createBiquadFilter(),
          i = u.createGain();
        ((n.type = "highpass"),
          (n.frequency.value = 2500),
          (i.gain.value = 0.15 * a),
          o.connect(n),
          n.connect(i),
          i.connect(l),
          l.connect(r));
        const s = c.gain;
        return (
          s.cancelScheduledValues(t),
          s.setValueAtTime(0.68, t),
          void s.setTargetAtTime(1, t + 0.02, 0.12)
        );
      }
      const o = u.createBiquadFilter();
      let n = 0.1;
      if ("snare" === e) {
        ((o.type = "bandpass"),
          (o.frequency.value = 1900),
          (o.Q.value = 0.7),
          (n = 0.13));
        const e = D("triangle", 190, t, t + 0.12),
          l = u.createGain();
        (l.gain.setValueAtTime(0.5 * a, t),
          l.gain.setTargetAtTime(0, t, 0.03),
          e.connect(l),
          l.connect(r));
      } else if ("hat" === e)
        ((o.type = "highpass"), (o.frequency.value = 7500), (n = 0.025));
      else if ("ohat" === e)
        ((o.type = "highpass"), (o.frequency.value = 6800), (n = 0.14));
      else if ("brush" === e)
        ((o.type = "bandpass"),
          (o.frequency.value = 3200),
          (o.Q.value = 0.5),
          (n = 0.16));
      else if ("ride" === e)
        ((o.type = "bandpass"),
          (o.frequency.value = 6200),
          (o.Q.value = 2.5),
          (n = 0.32));
      else if ("rim" === e) {
        ((o.type = "bandpass"),
          (o.frequency.value = 2600),
          (o.Q.value = 4),
          (n = 0.02));
        const e = D("triangle", 1650, t, t + 0.03),
          l = u.createGain();
        (l.gain.setValueAtTime(0.6 * a, t),
          l.gain.setTargetAtTime(0, t, 0.008),
          e.connect(l),
          l.connect(r));
      } else
        "shaker" === e &&
          ((o.type = "highpass"), (o.frequency.value = 5200), (n = 0.05));
      if (
        (V(t, 6 * n + 0.05).connect(o),
        o.connect(l),
        l.gain.setValueAtTime(0, t),
        l.gain.linearRampToValueAtTime(
          a,
          t + ("brush" === e || "shaker" === e ? 0.012 : 0.002),
        ),
        l.gain.setTargetAtTime(0, t + 0.004, n),
        l.connect(r),
        "snare" === e || "brush" === e || "rim" === e)
      ) {
        const e = u.createGain();
        ((e.gain.value = 0.25), l.connect(e), e.connect(s));
      }
    }
    const Q = {
      el: null,
      list: [],
      i: 0,
      wasPlaying: !1,
      node: null,
      url: null,
    };
    function K() {
      const e = Q.list[Q.i];
      e &&
        (Q.url && URL.revokeObjectURL(Q.url),
        (Q.url = URL.createObjectURL(e)),
        (Q.el.src = Q.url),
        m && Q.el.play().catch(() => {}),
        x({ type: "track", name: e.name.replace(/\.[^.]+$/, "") }));
    }
    function Y(e) {
      Q.list.length && ((Q.i = (Q.i + e + Q.list.length) % Q.list.length), K());
    }
    window.AUDIO = {
      SOUNDS: e,
      CATS: ["Rain", "Nature", "Water", "Indoors", "Travel", "Noise"],
      MOODS: q,
      BY: t,
      unlock: () => (M(), "running" !== u.state && u.resume(), u),
      play: function () {
        (M(), "running" !== u.state && u.resume(), (m = !0), P(l.gain, p, 0.9));
        for (const e in b) b[e] > 0 && !v[e] && R(e);
        (O.on && O.startEngine(),
          Q.el && Q.wasPlaying && Q.el.play().catch(() => {}),
          x({ type: "play" }));
      },
      pause: function () {
        u &&
          ((m = !1),
          P(l.gain, 0, 0.6),
          setTimeout(() => {
            m ||
              (Object.keys(v).forEach((e) => U(e, !0)),
              O.stopEngine(),
              Q.el && ((Q.wasPlaying = !Q.el.paused), Q.el.pause()));
          }, 700),
          x({ type: "pause" }));
      },
      isPlaying: () => m,
      setLevel: E,
      getLevel: (e) => b[e] || 0,
      levels: () => Object.assign({}, b),
      active: () => Object.keys(b).filter((e) => b[e] > 0),
      // Modes: "t" = now and then, anything else = continuous. Only sounds with nt can change.
      getMode: (e) => (nowThen[e] ? "t" : ""),
      setMode(e, a) {
        if (!t[e] || !t[e].nt || !!nowThen[e] === ("t" === a)) return;
        "t" === a ? (nowThen[e] = 1) : delete nowThen[e];
        v[e] && (U(e), R(e));
      },
      modes() {
        const e = {};
        for (const t in nowThen) e[t] = "t";
        return e;
      },
      setModes(e) {
        e = e || {};
        for (const a of this.SOUNDS) a.nt && this.setMode(a.id, e[a.id]);
      },
      setMix(e, t) {
        for (const a in b) a in e || t || E(a, 0);
        for (const t in e) E(t, e[t]);
      },
      setMaster: function (e) {
        ((p = e), u && m && P(l.gain, e, 0.1));
      },
      setAmb: function (e) {
        ((y = e), u && P(n.gain, 3.2 * e, 0.1));
      },
      music: {
        get on() {
          return O.on;
        },
        get mood() {
          return O.mood.id;
        },
        setMood(e) {
          const t = q.find((t) => t.id === e);
          if (!t) return;
          const a = !!O.timer;
          (O.stopEngine(), (O.mood = t), a && O.startEngine());
        },
        start() {
          ((O.on = !0), m && O.startEngine());
        },
        stop() {
          ((O.on = !1), O.stopEngine());
        },
        setVolume(e) {
          ((g = e), u && P(d.gain, 0.62 * S(e), 0.15));
        },
      },
      files: {
        load: function (e) {
          if (
            (M(),
            (Q.list = Array.from(e).filter(
              (e) =>
                /^audio\//.test(e.type) ||
                /\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(e.name),
            )),
            (Q.i = 0),
            !Q.list.length)
          )
            return !1;
          if (!Q.el) {
            ((Q.el = new Audio()),
              (Q.el.crossOrigin = "anonymous"),
              (Q.node = u.createMediaElementSource(Q.el)));
            const e = u.createGain();
            ((e.gain.value = 1),
              Q.node.connect(e),
              e.connect(d),
              Q.el.addEventListener("ended", () => Y(1)));
          }
          return (K(), !0);
        },
        next: () => Y(1),
        prev: () => Y(-1),
        get has() {
          return Q.list.length > 0;
        },
        toggle: () =>
          !!Q.el &&
          (Q.el.paused
            ? (Q.el.play().catch(() => {}), !0)
            : (Q.el.pause(), !1)),
        get playing() {
          return !!Q.el && !Q.el.paused;
        },
        clear() {
          (Q.el && Q.el.pause(), (Q.list = []));
        },
      },
      chime: function () {
        (M(), "running" !== u.state && u.resume());
        const e = T() + 0.05;
        [76, 83, 88].forEach((t, a) => {
          const l = W(t),
            o = D("sine", l, e + 0.22 * a, e + 0.22 * a + 3),
            n = D("sine", 3.5 * l, e + 0.22 * a, e + 0.22 * a + 3),
            s = u.createGain(),
            r = u.createGain();
          (s.gain.setValueAtTime(1.2 * l, e + 0.22 * a),
            s.gain.setTargetAtTime(0, e + 0.22 * a, 0.3),
            n.connect(s),
            s.connect(o.frequency),
            r.gain.setValueAtTime(0, e + 0.22 * a),
            r.gain.linearRampToValueAtTime(0.16, e + 0.22 * a + 0.01),
            r.gain.setTargetAtTime(0, e + 0.22 * a + 0.02, 0.7),
            o.connect(r),
            r.connect(i));
        });
      },
      decode: C,
      meter() {
        return (
          M(),
          this._an ||
            ((this._an = u.createAnalyser()),
            (this._an.fftSize = 2048),
            l.connect(this._an)),
          this._an
        );
      },
      on: (e) => (k.add(e), () => k.delete(e)),
      get ctx() {
        return u;
      },
    };
  })(),
  // == App UI: state, panels, mixes, focus timer, settings, clock, intro.
  (function () {
    "use strict";
    const e = window.QH,
      t = window.AUDIO,
      a = (e) => document.querySelector(e),
      l = (e) => Array.from(document.querySelectorAll(e)),
      o = (e, t) =>
        '<svg class="i' +
        (t ? " " + t : "") +
        '"><use href="#i-' +
        e +
        '"/></svg>',
      n = (e) =>
        String(e).replace(
          /[&<>"']/g,
          (e) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[e],
        ),
      i = document.body,
      // Saved state lives in localStorage under "quiet-hours:v2". Old saves must keep loading.
      s = "quiet-hours:v2",
      r = (() => {
        try {
          return !/h1[12]/.test(
            new Intl.DateTimeFormat(void 0, {
              hour: "numeric",
            }).resolvedOptions().hourCycle || "h23",
          );
        } catch (e) {
          return !0;
        }
      })(),
      c =
        window.matchMedia &&
        matchMedia("(prefers-reduced-motion: reduce)").matches,
      f = {
        scene: "mountain-lake",
        mix: { birds: 0.32, wind: 0.14, stream: 0.14 },
        master: 0.8,
        amb: 1,
        follow: !0,
        music: { on: !0, mood: "lofi", vol: 0.45 },
        set: {
          bright: 1,
          warm: 0,
          motion: c ? 0.4 : 1,
          quality: "auto",
          grain: !0,
          vignette: !0,
          parallax: !c,
          clock: !1,
          date: !0,
          h24: r,
          // Clock look and place (Settings > Appearance); see CLOCK below for the allowed values.
          clockType: "digital",
          digital: "classic",
          analog: "minimal",
          clockPos: "tl",
          timerShow: !0,
          idle: 6,
        },
        favs: [],
        mixes: [],
        tasks: [],
        timer: {
          focus: 25,
          short: 5,
          long: 15,
          preset: 0,
          auto: !1,
          chime: !0,
          mode: "focus",
          endsAt: 0,
          left: 1500,
          done: 0,
        },
        visited: !1,
      };
    function d(e, t) {
      const a = Array.isArray(e) ? e.slice() : Object.assign({}, e);
      for (const l in t)
        a[l] =
          e &&
          e[l] &&
          "object" == typeof e[l] &&
          !Array.isArray(e[l]) &&
          t[l] &&
          "object" == typeof t[l] &&
          !Array.isArray(t[l])
            ? d(e[l], t[l])
            : t[l];
      return a;
    }
    let h;
    try {
      const e = JSON.parse(localStorage.getItem(s)) || {};
      ((h = d(f, e)), e.mix && (h.mix = e.mix));
    } catch (e) {
      h = d(f, {});
    }
    // Saved settings are untrusted: anything not in these lists falls back to the default.
    const CLOCK = {
      clockType: ["digital", "analog"],
      digital: ["classic", "clean", "italic", "stacked"],
      analog: ["minimal", "dots", "numerals", "ring"],
      clockPos: ["tl", "tc", "tr", "c", "bl", "br"],
    };
    for (const k in CLOCK) CLOCK[k].includes(h.set[k]) || (h.set[k] = f.set[k]);
    let u = 0;
    function m() {
      (clearTimeout(u),
        (u = setTimeout(() => {
          try {
            localStorage.setItem(s, JSON.stringify(h));
          } catch (e) {}
        }, 250)));
    }
    let p = 0;
    function y(e) {
      const t = a("#toast");
      ((t.textContent = e),
        toastPlace(),
        t.classList.add("on"),
        clearTimeout(p),
        (p = setTimeout(() => t.classList.remove("on"), 2600)));
    }
    const g = a("#stage"),
      b = g.getContext("2d", { alpha: !1 });
    let v = null,
      w = null,
      k = 0,
      x = 0,
      S = 0,
      M = 0,
      T = null,
      P = 0,
      C = 1,
      R = 16,
      A = 0,
      U = !1;
    const E = { x: 0, y: 0, tx: 0, ty: 0 };
    function I() {
      // Battery saver also drops the panel blur (css .saver), which is redone on every frame.
      document.documentElement.classList.toggle("saver", "battery" === h.set.quality);
      const e = (function () {
        const e = h.set.quality,
          t = window.devicePixelRatio || 1;
        return "sharp" === e
          ? Math.min(t, 2)
          : "battery" === e
            ? 0.6 * Math.min(t, 1)
            : Math.min(t, 1.5) * C;
      })();
      ((k = Math.max(1, Math.round(innerWidth * e))),
        (x = Math.max(1, Math.round(innerHeight * e))),
        (g.width = k),
        (g.height = x));
    }
    // setScene: switch scene and, unless the user changed it, its sounds and music.
    function q(o, n) {
      n = n || {};
      const i = (function (t) {
        return e.SCENES.find((e) => e.id === t) || e.SCENES[0];
      })(o);
      (v &&
        !n.instant &&
        ((T = document.createElement("canvas")),
        (T.width = k),
        (T.height = x),
        T.getContext("2d").drawImage(g, 0, 0),
        (P = performance.now())),
        (w = i),
        (h.scene = i.id),
        (v = e.build(i, k, x)),
        (function (t) {
          const a = e.rgbOf(t),
            l = document.documentElement.style;
          (l.setProperty("--a", t), l.setProperty("--a-rgb", a.join(",")));
          const o = document.querySelector("meta[name=theme-color]");
          o && (o.content = "#14110f");
        })(i.accent),
        (a("#sceneName").textContent = i.name),
        n.sounds &&
          h.follow &&
          Y &&
          (t.setModes(i.modes), t.setMix(i.sounds), X()),
        l(".scard").forEach((e) =>
          e.classList.toggle("cur", e.dataset.id === i.id),
        ),
        te(),
        m());
    }
    function z() {
      (v &&
        k &&
        x &&
        ((T = document.createElement("canvas")),
        (T.width = k),
        (T.height = x),
        T.getContext("2d").drawImage(g, 0, 0),
        (P = performance.now() - 500)),
        I(),
        w && (v = e.build(w, k, x)),
        T && b.drawImage(T, 0, 0, k, x));
    }
    let O = 0;
    function L(t) {
      if ((requestAnimationFrame(L), document.hidden || U || !v))
        return void (M = t);
      const a = { sharp: 60, battery: 20 }[h.set.quality] || 30,
        l = h.set.motion;
      if (t - M < 1e3 / a - 3) return;
      if (0 === l && !T && t - M < 500) return;
      const o = Math.min(0.1, (t - M) / 1e3 || 0.016);
      ((R = 0.94 * R + 0.06 * (t - M)), (M = t));
      const n = o * l;
      S += n;
      const i = h.set.parallax ? E.tx + 0.25 * Math.sin(0.05 * S) : 0,
        s = h.set.parallax ? E.ty + 0.2 * Math.cos(0.04 * S) : 0;
      if (
        ((E.x += (i - E.x) * Math.min(1, 1.6 * o)),
        (E.y += (s - E.y) * Math.min(1, 1.6 * o)),
        b.setTransform(1, 0, 0, 1, 0, 0),
        (b.globalAlpha = 1),
        (b.globalCompositeOperation = "source-over"),
        e.render(v, b, S, n, E),
        T)
      ) {
        const e = (t - P) / 1e3;
        e >= 1
          ? (T = null)
          : ((b.globalAlpha = 1 - e * e * (3 - 2 * e)),
            b.drawImage(T, 0, 0, k, x),
            (b.globalAlpha = 1));
      }
      ((e.flashLevel *= Math.pow(0.015, o)),
        e.finish(b, k, x, {
          vignette: h.set.vignette ? 0.8 : 0,
          grain: h.set.grain && "battery" !== h.set.quality ? 0.05 : 0,
          flash: e.flashLevel,
        }),
        "auto" === h.set.quality &&
          t - A > 4e3 &&
          !T &&
          (R > 45 && C > 0.55
            ? ((C = Math.max(0.55, C - 0.15)), (A = t), z())
            : R < 36 && C < 1 && ((C = Math.min(1, C + 0.1)), (A = t), z())));
    }
    addEventListener("resize", () => {
      (clearTimeout(O), (O = setTimeout(z, 180)), clockPlace());
    });
    // Web fonts change the clock's width when they arrive.
    document.fonts && document.fonts.addEventListener("loadingdone", () => clockPlace());
    const W = {},
      j = [];
    function H(t) {
      if (W[t.id]) return W[t.id];
      const a = document.createElement("canvas");
      return (
        (a.width = 320),
        (a.height = 220),
        (W[t.id] = a),
        (a.dataset.pending = "1"),
        j.push(t),
        (function () {
          if (B) return;
          B = !0;
          const t = () => {
            const a = j.shift();
            a
              ? ((function (t, a) {
                  const l = a.getContext("2d"),
                    o = e.flashLevel;
                  try {
                    const o = e.build(t, a.width, a.height, { thumb: !0 });
                    let n = 0;
                    for (let t = 0; t < 36; t++)
                      ((n += 1 / 18),
                        l.setTransform(1, 0, 0, 1, 0, 0),
                        e.render(o, l, n, 1 / 18, { x: 0, y: 0 }));
                    e.finish(l, a.width, a.height, { vignette: 0.6 });
                  } catch (e) {
                    ((l.fillStyle = "#222"),
                      l.fillRect(0, 0, a.width, a.height));
                  }
                  ((e.flashLevel = o), delete a.dataset.pending);
                })(a, W[a.id]),
                setTimeout(t, 16))
              : (B = !1);
          };
          setTimeout(t, 30);
        })(),
        a
      );
    }
    let B = !1;
    // == Clock styles and placement.
    // The analog face: marks for the chosen style, then the hour and minute hands (no second hand).
    function dialSvg(style) {
      let s = "";
      if ("ring" === style) {
        s += '<circle r="46" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width=".8"/>';
        for (let k = 0; k < 60; k++) {
          const q = k % 5 == 0;
          s +=
            '<line y1="-46" y2="' + (q ? -39.5 : -43.5) + '" stroke="currentColor" stroke-width="' +
            (q ? 1.5 : 0.6) + '" stroke-opacity="' + (q ? 0.9 : 0.5) + '" transform="rotate(' + 6 * k + ')"/>';
        }
      } else if ("dots" === style)
        for (let k = 0; k < 12; k++)
          s +=
            '<circle cy="-44" r="' + (k % 3 ? 1.5 : 2.6) + '" fill="currentColor" fill-opacity="' +
            (k % 3 ? 0.6 : 0.95) + '" transform="rotate(' + 30 * k + ')"/>';
      else if ("numerals" === style)
        [["12", 0, -37], ["3", 38, 0], ["6", 0, 38], ["9", -38, 0]].forEach(([t, x, y]) => {
          s +=
            '<text x="' + x + '" y="' + y + '" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-family="Fraunces, Georgia, serif" font-weight="300" font-size="15">' +
            t + "</text>";
        });
      const long = "minimal" === style;
      return (
        s +
        '<line class="hh" y1="5" y2="' + (long ? -28 : -23) + '" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line class="mh" y1="7" y2="' + (long ? -44 : -34) + '" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle r="2.6" fill="var(--a)"/>'
      );
    }
    let dialStyle = "";
    // Applies type, style and position from settings to #clock, then redraws and places it.
    function clockApply() {
      const st = h.set,
        ck = a("#clock"),
        analog = "analog" === st.clockType,
        style = analog ? st.analog : st.digital;
      ck.classList.toggle("analog", analog);
      ck.dataset.style = style;
      ck.dataset.pos = st.clockPos;
      ck.dataset.align = { tl: "l", bl: "l", tr: "r", br: "r" }[st.clockPos] || "c";
      analog && dialStyle !== style && ((a("#dial").innerHTML = dialSvg(style)), (dialStyle = style));
      D();
    }
    // Insets of the screen's safe area (notch, home bar), read once from env() through a hidden probe.
    let safeProbe = null;
    function safeArea() {
      safeProbe ||
        ((safeProbe = document.createElement("div")),
        (safeProbe.style.cssText =
          "position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)"),
        document.body.appendChild(safeProbe));
      const c = getComputedStyle(safeProbe);
      return { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 };
    }
    const hits = (p, q, g = 0) => p.x < q.x + q.w + g && q.x < p.x + p.w + g && p.y < q.y + q.h + g && q.y < p.y + p.h + g,
      boxOf = (el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
      };
    let clockBox = null; // where the clock is drawn now (null when hidden), for the toast
    // Places the clock in its chosen corner of the free space: away from the safe areas, the bottom
    // bar, the timer pill, an open panel and the intro box. If it does not fit it shrinks, down to
    // 55 %; if it still does not fit it hides. A timer pill sharing the clock's area moves below it.
    function clockPlace() {
      const ck = a("#clock"),
        chips = a("#chips");
      chips.style.top = "";
      clockBox = null;
      ck.classList.remove("nofit");
      const w0 = ck.offsetWidth,
        h0 = ck.offsetHeight;
      if (!w0 || i.classList.contains("zen")) return;
      const W = innerWidth,
        H = innerHeight,
        sa = safeArea(),
        phone = W <= 720,
        g = 14,
        pos = h.set.clockPos,
        row = pos[0],
        col = pos[1] || "c";
      let L = Math.max(phone ? 22 : 28, sa.l),
        R = W - Math.max(phone ? 22 : 28, sa.r),
        T = (phone ? 18 : 22) + sa.t,
        Bm = H - 12 - sa.b;
      // The bottom bar dips 14 px when idle; plan for its higher, awake position.
      const dock = boxOf(a("#dock"));
      i.classList.contains("idle") && (dock.y -= 14);
      const obstacles = [dock];
      Bm = Math.min(Bm, dock.y - g);
      const panel = a("#panel");
      if (i.classList.contains("panel-open")) {
        // offset* ignore the panel's slide-in transform, so this is where it ends up.
        const pb = { x: panel.offsetLeft, y: panel.offsetTop, w: panel.offsetWidth, h: panel.offsetHeight };
        obstacles.push(pb);
        phone ? (Bm = Math.min(Bm, pb.y - g)) : (R = Math.min(R, pb.x - g));
      }
      const intro = a("#intro");
      intro.classList.contains("gone") || obstacles.push(boxOf(intro.querySelector(".box")));
      const cb = boxOf(chips),
        chipsOn = cb.w > 0 && cb.h > 0,
        chipsTop = chipsOn && cb.y + cb.h / 2 < H / 2;
      let found = null;
      for (let sc = 1; sc >= 0.549 && !found; sc -= 0.05) {
        const w = w0 * sc,
          hh = h0 * sc;
        const x = "l" === col ? L : "r" === col ? R - w : (L + R) / 2 - w / 2;
        // Chips low on the screen (phones) stay below a clock that would reach them.
        let bottom = Bm;
        chipsOn && !chipsTop && "t" !== row && cb.x < x + w + 4 && x < cb.x + cb.w + 4 && (bottom = Math.min(bottom, cb.y - g));
        const y = "t" === row ? T : "b" === row ? bottom - hh : (T + bottom) / 2 - hh / 2,
          box = { x, y, w, h: hh };
        if (x < L - 0.5 || x + w > R + 0.5 || y < T - 0.5 || y + hh > Bm + 0.5) continue;
        if (obstacles.some((o) => hits(box, o, 4))) continue;
        let chipsAt = null;
        if (chipsOn && hits(box, cb, 4)) {
          if (!chipsTop) continue;
          // Timer pill at the top, sharing the clock's area: it goes below the clock.
          chipsAt = y + hh + 12;
          const moved = { x: cb.x, y: chipsAt, w: cb.w, h: cb.h };
          if (moved.y + moved.h > Bm || obstacles.some((o) => hits(moved, o, 4))) continue;
        }
        found = { box, sc, chipsAt };
      }
      if (!found) return void ck.classList.add("nofit");
      const { box, sc, chipsAt } = found;
      ck.style.transform = "translate(" + box.x.toFixed(1) + "px," + box.y.toFixed(1) + "px) scale(" + sc.toFixed(2) + ")";
      null != chipsAt && (chips.style.top = chipsAt.toFixed(1) + "px");
      clockBox = box;
      toastPlace();
    }
    // A toast that would cover the clock shows just below it instead.
    function toastPlace() {
      const t = a("#toast");
      if ((t.style.top = "", !clockBox || i.classList.contains("no-clock"))) return;
      const w = t.offsetWidth,
        tb = { x: innerWidth / 2 - w / 2, y: t.offsetTop, w, h: t.offsetHeight };
      hits(tb, clockBox, 6) && (t.style.top = (clockBox.y + clockBox.h + 10).toFixed(1) + "px");
    }
    function D() {
      const e = new Date();
      let t = e.getHours();
      const l = String(e.getMinutes()).padStart(2, "0");
      let o = "";
      h.set.h24 || ((o = t < 12 ? "am" : "pm"), (t = t % 12 || 12));
      const hrs = h.set.h24 ? String(t).padStart(2, "0") : t,
        ap = o ? "<small>" + o + "</small>" : "";
      // Stacked shows hours above minutes; the others one line. Analog keeps this text for screen readers.
      a("#time").innerHTML =
        "stacked" === a("#clock").dataset.style
          ? '<span class="st">' + hrs + '</span><span class="st">' + l + ap + "</span>"
          : hrs + ":" + l + ap;
      if (a("#clock").classList.contains("analog")) {
        const m = e.getMinutes();
        (a("#dial .hh").setAttribute("transform", "rotate(" + (((e.getHours() % 12) + m / 60) * 30).toFixed(1) + ")"),
          a("#dial .mh").setAttribute("transform", "rotate(" + 6 * m + ")"));
      }
      try {
        a("#date").textContent = new Intl.DateTimeFormat(void 0, {
          weekday: "long",
          day: "numeric",
          month: "long",
        }).format(e);
      } catch (t) {
        a("#date").textContent = e.toDateString();
      }
      clockPlace();
    }
    let N = 0;
    function F() {
      (i.classList.remove("idle"),
        clearTimeout(N),
        h.set.idle > 0 &&
          (N = setTimeout(() => {
            !ae && Y && i.classList.add("idle");
          }, 1e3 * h.set.idle)));
    }
    function V(e) {
      (i.classList.toggle("zen", null == e ? !i.classList.contains("zen") : e),
        i.classList.contains("zen") && ne());
    }
    (["pointermove", "pointerdown", "keydown", "wheel", "touchstart"].forEach(
      (e) => addEventListener(e, F, { passive: !0 }),
    ),
      addEventListener(
        "pointermove",
        (e) => {
          "mouse" === e.pointerType &&
            ((E.tx = 2 * -(e.clientX / innerWidth - 0.5)),
            (E.ty = 2 * -(e.clientY / innerHeight - 0.5)));
        },
        { passive: !0 },
      ));
    let G = null;
    function Q(t) {
      const a = e.SCENES,
        l = a.findIndex((e) => e.id === w.id);
      (q(a[(l + t + a.length) % a.length].id, { sounds: !0 }), y(w.name));
    }
    function K() {
      const e = h.set;
      ((a("#dim").style.opacity = (1 - e.bright).toFixed(2)),
        (a("#warm").style.opacity = (0.42 * e.warm).toFixed(2)),
        i.classList.toggle("no-date", !e.date),
        a("#clock").classList.toggle("keep", !!e.clock),
        a("#chips").classList.toggle("keep", !!e.timerShow && Te.running),
        clockApply());
    }
    (g.addEventListener("pointerdown", (e) => {
      G = { x: e.clientX, y: e.clientY, t: performance.now() };
    }),
      g.addEventListener("pointerup", (e) => {
        if (!G) return;
        const t = e.clientX - G.x,
          a = e.clientY - G.y,
          l = performance.now() - G.t;
        if (
          ((G = null),
          Math.abs(t) > 70 && Math.abs(t) > 1.5 * Math.abs(a) && l < 700)
        )
          Q(t < 0 ? 1 : -1);
        else if (Math.abs(t) < 10 && Math.abs(a) < 10) {
          if (ae) return void ne();
          "mouse" !== e.pointerType
            ? V()
            : i.classList.contains("zen") && V(!1);
        }
      }));
    let Y = !1;
    const _ = new Set();
    function J(e) {
      const t = _.has(e);
      l('[data-snd="' + e + '"]').forEach((e) =>
        e.classList.toggle("loading", t),
      );
    }
    function X() {
      ((h.mix = {}),
        (h.modes = t.modes()),
        t.active().forEach((e) => {
          h.mix[e] = +t.getLevel(e).toFixed(3);
        }));
      const e = t.active().length,
        l = a("#mixBadge");
      ((l.hidden = 0 === e),
        (l.textContent = e),
        "sounds" === ae && (se(a("#mixList"), pe), be()),
        te(),
        m());
    }
    function $() {
      t.isPlaying() || t.play();
    }
    function Z() {
      Y ? (t.isPlaying() ? t.pause() : t.play()) : ee();
    }
    function ee() {
      (t.unlock(),
        (Y = !0),
        (h.visited = !0),
        t.setMaster(h.master),
        t.setAmb(h.amb),
        t.music.setMood(h.music.mood),
        t.music.setVolume(h.music.vol),
        h.music.on && t.music.start(),
        t.setModes(h.modes),
        t.setMix(h.mix),
        t.play(),
        a("#intro").classList.add("gone"),
        clockPlace(),
        X(),
        F(),
        m());
    }
    function te() {
      if ("mediaSession" in navigator && w)
        try {
          const e = t
            .active()
            .slice(0, 3)
            .map((e) => t.BY[e].n)
            .join(", ");
          navigator.mediaSession.metadata = new MediaMetadata({
            title: w.name,
            artist: "Earmuff",
            album: e || "Ambience",
            artwork:
              W[w.id] && !W[w.id].dataset.pending
                ? [
                    {
                      src: W[w.id].toDataURL("image/jpeg", 0.8),
                      sizes: "320x220",
                      type: "image/jpeg",
                    },
                  ]
                : [],
          });
        } catch (e) {}
    }
    t.on((e) => {
      if (
        ("loading" === e.type && (_.add(e.id), J(e.id)),
        "ready" === e.type && (_.delete(e.id), J(e.id)),
        "error" === e.type &&
          (_.delete(e.id),
          J(e.id),
          y(
            navigator.onLine
              ? "Could not play " +
                  t.BY[e.id].n.toLowerCase() +
                  " on this browser"
              : t.BY[e.id].n + " needs a connection",
          )),
        ("play" !== e.type && "pause" !== e.type) ||
          (i.classList.toggle("playing", "play" === e.type),
          (function () {
            try {
              navigator.mediaSession.playbackState = t.isPlaying()
                ? "playing"
                : "paused";
            } catch (e) {}
          })()),
        "track" === e.type)
      ) {
        const t = a("#trackChip");
        ((t.style.display = "inline-flex"),
          (t.querySelector("span").textContent = e.name),
          "music" === ae && ie());
      }
    });
    try {
      (navigator.mediaSession.setActionHandler("play", () => {
        Y ? t.play() : ee();
      }),
        navigator.mediaSession.setActionHandler("pause", () => t.pause()),
        navigator.mediaSession.setActionHandler("nexttrack", () => Q(1)),
        navigator.mediaSession.setActionHandler("previoustrack", () => Q(-1)));
    } catch (e) {}
    let ae = null;
    const le = {
      sounds: {
        t: "Sounds",
        s: "Layer as many as you like. Each has its own volume.",
      },
      scenes: { t: "Scenes", s: "" },
      music: {
        t: "Music",
        s: "Written live as it plays, so it never repeats.",
      },
      focus: {
        t: "Focus",
        s: "Work in calm blocks with short breaks in between.",
      },
      settings: {
        t: "Settings",
        s: "Everything here is saved on this device.",
      },
      search: { t: "Search", s: "Sounds, scenes, mixes and music." },
    };
    // Panels: openPanel(name) fills #panelBody for sounds, music, focus, scenes or settings.
    function oe(e) {
      if (ae === e) return void ne();
      ((ae = e),
        i.classList.add("panel-open"),
        i.classList.remove("zen", "idle"),
        l("[data-panel]").forEach((t) =>
          t.setAttribute("aria-pressed", String(t.dataset.panel === e)),
        ));
      const t = a("#panelBody");
      ((t.style.scrollBehavior = "auto"),
        ie(),
        (t.scrollTop = 0),
        (t.style.scrollBehavior = ""),
        t.classList.remove("swap"),
        t.offsetWidth,
        t.classList.add("swap"));
    }
    function ne() {
      ((ae = null),
        i.classList.remove("panel-open"),
        l("[data-panel]").forEach((e) =>
          e.setAttribute("aria-pressed", "false"),
        ),
        F(),
        clockPlace());
    }
    function ie() {
      const t = le[ae];
      if (!t) return;
      ((a("#panelTitle").textContent = t.t),
        (a("#panelSub").textContent =
          "scenes" === ae
            ? e.SCENES.length +
              " places to work in. Swipe the scene or use the arrow keys to move between them."
            : t.s));
      const l = a("#panelBody");
      (({
        sounds: me,
        scenes: ke,
        music: Se,
        focus: We,
        settings: Be,
        search: searchPanel,
      })[ae](l),
        l.querySelectorAll("input[type=range]").forEach(ce),
        clockPlace());
    }
    function se(e, t) {
      if (!e) return void t();
      const l = a("#panelBody"),
        o = l.scrollTop,
        n = e.offsetHeight;
      ((l.style.scrollBehavior = "auto"),
        (e.style.transition = "none"),
        (e.style.height = n + "px"),
        (e.style.overflow = "hidden"),
        t(),
        (e.style.height = ""));
      const i = e.offsetHeight;
      ((e.style.height = n + "px"),
        (l.scrollTop = o),
        e.offsetHeight,
        (e.style.transition = c
          ? "none"
          : "height .45s cubic-bezier(.2,.7,.2,1)"),
        (e.style.height = i + "px"),
        e.classList.remove("swap"),
        e.offsetWidth,
        e.classList.add("swap"),
        clearTimeout(e._sw),
        (e._sw = setTimeout(() => {
          ((e.style.height = ""),
            (e.style.overflow = ""),
            (e.style.transition = ""),
            (l.style.scrollBehavior = ""));
        }, 480)));
    }
    function re(e) {
      const t = a("#panelBody"),
        l = t.scrollTop;
      ((t.style.scrollBehavior = "auto"),
        e(),
        (t.scrollTop = l),
        (t.style.scrollBehavior = ""));
    }
    function ce(e) {
      e.style.setProperty(
        "--v",
        ((e.value - e.min) / (e.max - e.min)) * 100 + "%",
      );
    }
    function fe(e, t, a, l) {
      return (
        '<div class="row"><div class="lbl">' +
        t +
        (a ? "<small>" + a + "</small>" : "") +
        "</div>" +
        (function (e, t) {
          return (
            '<label class="sw"><input type="checkbox" id="' +
            e +
            '"' +
            (t ? " checked" : "") +
            "><span></span></label>"
          );
        })(e, l) +
        "</div>"
      );
    }
    function de(e, t, a, l, n, i, s) {
      return (
        '<div class="row">' +
        (s ? o(s) : "") +
        '<div class="lbl" style="flex:none;width:' +
        (s ? "auto" : "96px") +
        '">' +
        t +
        '</div><input type="range" id="' +
        e +
        '" min="' +
        l +
        '" max="' +
        n +
        '" step="' +
        (i || 1) +
        '" value="' +
        a +
        '" aria-label="' +
        t +
        '"></div>'
      );
    }
    document.addEventListener("input", (e) => {
      "range" === e.target.type && ce(e.target);
    });
    // Built-in mixes.
    const he = [
      // Goal starters come first: gentle levels, built from existing sounds.
      {
        n: "Study",
        mix: { rain: 0.3, library: 0.2, pages: 0.22 },
        music: "lofi",
      },
      { n: "Deep work", mix: { brown: 0.32, rain: 0.15 }, music: "focus" },
      {
        n: "Sleep",
        mix: { rain: 0.26, waves: 0.16, brown: 0.14 },
        music: "sleep",
      },
      {
        n: "Unwind",
        mix: { fire: 0.3, waves: 0.16, chimes: 0.14 },
        modes: { chimes: "t" },
        music: "cafe",
      },
      {
        n: "Exam",
        mix: { roomtone: 0.3, pencil: 0.26, clock: 0.12, cough: 0.2, pendrop: 0.16, steps: 0.16, chair: 0.14 },
        music: "focus",
      },
      { n: "Study session", mix: { rain: 0.45, cafe: 0.25 }, music: "lofi" },
      {
        n: "Rainy library",
        mix: { rain: 0.45, library: 0.3, pages: 0.3, fire: 0.1 },
      },
      { n: "Cozy fire", mix: { fire: 0.55, wind: 0.2, clock: 0.15 } },
      { n: "Night storm", mix: { heavyrain: 0.5, thunder: 0.5, window: 0.22 } },
      { n: "Café corner", mix: { cafe: 0.45, keyboard: 0.15, window: 0.2 } },
      { n: "Forest walk", mix: { birds: 0.4, stream: 0.3, trees: 0.25 } },
      { n: "Ocean calm", mix: { waves: 0.55, gulls: 0.12, wind: 0.15 } },
      { n: "Under water", mix: { underwater: 0.5, bubbles: 0.2, whale: 0.22 } },
      { n: "Sleepy train", mix: { train: 0.5, rain: 0.2 } },
    ];
    // Share a mix as a link: #scene=<id>&sounds=<id>.<level 0-100>[t],...&music=<mood>.<volume>|off
    // ("t" = now and then). Incoming links are untrusted: unknown ids are ignored, numbers are clamped.
    function shareUrl() {
      const e = t
        .active()
        .map(
          (e) =>
            e +
            "." +
            Math.round(100 * t.getLevel(e)) +
            (t.getMode(e) ? "t" : ""),
        )
        .join(",");
      return (
        new URL((window.QH_AUDIO_BASE || "audio/") + "..", location.href).href +
        "#scene=" +
        w.id +
        "&sounds=" +
        e +
        "&music=" +
        (h.music.on
          ? h.music.mood + "." + Math.round(100 * h.music.vol)
          : "off")
      );
    }
    function shareCopy() {
      const e = shareUrl(),
        t = a("#shareMsg"),
        l = () => {
          ((a("#shareUrl").value = e),
            (a("#shareBox").hidden = !1),
            a("#shareUrl").select(),
            (t.textContent = "Copy this link"));
        };
      navigator.clipboard && navigator.clipboard.writeText
        ? navigator.clipboard.writeText(e).then(() => {
            ((a("#shareBox").hidden = !0), (t.textContent = "Link copied"));
          }, l)
        : l();
      (clearTimeout(t._t),
        (t._t = setTimeout(() => (t.textContent = ""), 4e3)));
    }
    function shareParse(a) {
      if (!/^#?[a-z]+=/.test(a || "")) return null;
      const l = new URLSearchParams(String(a).slice(0, 2e3).replace(/^#/, "")),
        o = {},
        n = l.get("scene");
      if (n && e.SCENES.some((e) => e.id === n)) o.scene = n;
      if (l.has("sounds")) {
        ((o.mix = {}), (o.modes = {}));
        for (const e of l.get("sounds").split(",").slice(0, 60)) {
          const a = /^([a-z]+)\.(\d{1,3})(t?)$/.exec(e);
          if (!a || !t.BY[a[1]] || !+a[2]) continue;
          ((o.mix[a[1]] = Math.min(100, +a[2]) / 100),
            a[3] && t.BY[a[1]].nt && (o.modes[a[1]] = "t"));
        }
      }
      o.mix && !Object.keys(o.mix).length && (delete o.mix, delete o.modes);
      const i = l.get("music");
      if ("off" === i) o.music = { on: !1 };
      else if (i) {
        const e = /^([a-z]+)(?:\.(\d{1,3}))?$/.exec(i);
        e &&
          t.MOODS.some((t) => t.id === e[1]) &&
          (o.music = {
            on: !0,
            mood: e[1],
            vol: null == e[2] ? h.music.vol : Math.min(100, +e[2]) / 100,
          });
      }
      return o.scene || o.mix || o.music ? o : null;
    }
    // Put a shared mix into the saved state (saved mixes are never touched), then drop the hash.
    function shareTake(a) {
      (a.scene && (h.scene = a.scene),
        a.mix
          ? ((h.mix = a.mix), (h.modes = a.modes))
          : a.scene &&
            ((h.mix = Object.assign(
              {},
              e.SCENES.find((e) => e.id === a.scene).sounds,
            )),
            (h.modes = Object.assign(
              {},
              e.SCENES.find((e) => e.id === a.scene).modes,
            ))),
        a.music && Object.assign(h.music, a.music),
        m(),
        history.replaceState(null, "", location.pathname + location.search));
    }
    function shareIntro() {
      ((a("#introText").textContent =
        "A mix shared with you is ready: " +
        (Object.keys(h.mix)
          .slice(0, 3)
          .map((e) => t.BY[e].n.toLowerCase())
          .join(", ") || "quiet") +
        ", in " +
        w.name.toLowerCase() +
        "."),
        (a("#startBtn span").textContent = "Start listening"));
    }
    // A link opened while Earmuff is already open in this tab.
    addEventListener("hashchange", () => {
      const e = shareParse(location.hash);
      e &&
        (shareTake(e),
        q(h.scene),
        t.music.setMood(h.music.mood),
        t.music.setVolume(h.music.vol),
        Y &&
          (t.setModes(h.modes),
          t.setMix(h.mix),
          h.music.on ? t.music.start() : t.music.stop(),
          $()),
        Y || shareIntro(),
        X(),
        ae && re(ie));
    });
    // Apply a built-in or saved mix: its modes, levels and (built-in only) music mood.
    function mixApply(e) {
      (t.setModes(e.modes),
        t.setMix(e.mix),
        e.music &&
          ((h.music.on = !0),
          (h.music.mood = e.music),
          t.music.setMood(e.music),
          t.music.start()),
        $(),
        X());
    }
    // Search (/): sounds, scenes, mixes and music moods by name and mood words.
    // Typed words also match these neighbours, so "study" finds focus music and the library.
    const searchAlso = {
        study: "focus library cafe pages keyboard strings",
        work: "focus keyboard brown",
        concentrate: "focus brown",
        relax: "unwind calm waves",
        unwind: "calm fire waves",
        chill: "lo-fi calm",
        calm: "unwind waves stream",
        cosy: "cozy",
        cozy: "fire fireplace cabin cafe village",
        warm: "fire fireplace cafe",
        sleep: "night drift rain brown",
        sleepy: "sleep",
        bed: "sleep",
        night: "drift moon owl crickets midnight",
        morning: "birds sunrise",
        sea: "ocean waves gulls",
        ocean: "sea waves",
        beach: "waves gulls",
        storm: "thunder heavy",
        coffee: "cafe",
        reading: "library pages strings",
        classical: "strings quartet",
        orchestra: "strings",
        retro: "synth synthwave",
        synthwave: "midnight synth",
        winter: "snowfall snow",
        nature: "forest birds stream",
        water: "stream waves",
      },
      plain = (e) =>
        String(e)
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
    function searchItems() {
      const a = (e) => e.map((e) => t.BY[e] && t.BY[e].n).join(" ");
      return [
        ...t.SOUNDS.map((e) => ({
          k: "sound",
          id: e.id,
          n: e.n,
          d: e.c,
          i: e.i,
          w: e.n + " " + e.c,
        })),
        ...e.SCENES.map((e) => ({
          k: "scene",
          id: e.id,
          n: e.name,
          d: e.group,
          i: "mountain-sun",
          w: e.name + " " + e.group + " " + a(Object.keys(e.sounds)),
        })),
        ...he.map((e, t) => ({
          k: "mix",
          id: t,
          n: e.n,
          d: a(Object.keys(e.mix)),
          i: "sliders",
          w: e.n + " " + a(Object.keys(e.mix)),
        })),
        ...h.mixes.map((e, t) => ({
          k: "mine",
          id: t,
          n: e.n,
          d: "Your mix",
          i: "bookmark",
          w: e.n + " " + a(Object.keys(e.mix)),
        })),
        ...t.MOODS.map((e) => ({
          k: "mood",
          id: e.id,
          n: e.n,
          d: e.d,
          i: "music",
          w: e.n + " " + e.d + " " + e.id + " music",
        })),
      ];
    }
    function searchFind(query) {
      const words = plain(query)
          .split(/[^a-z0-9-]+/)
          .filter(Boolean),
        split = (e) => plain(e).split(/[^a-z0-9-]+/);
      if (!words.length) return [];
      return searchItems()
        .map((item, order) => {
          const name = plain(item.n),
            nameWords = split(item.n),
            allWords = split(item.w);
          let score = 0;
          for (const word of words) {
            const tries = [word].concat(
                (searchAlso[word] || "").split(" ").filter(Boolean),
              ),
              hit = tries.some((e) => name.startsWith(e))
                ? 4
                : tries.some((e) => nameWords.some((t) => t.startsWith(e)))
                  ? 3
                  : tries.some((e) => allWords.some((t) => t.startsWith(e)))
                    ? 1
                    : 0;
            if (!hit) return null;
            score += hit;
          }
          return { item, score, order };
        })
        .filter(Boolean)
        .sort((e, t) => t.score - e.score || e.order - t.order)
        .map((e) => e.item);
    }
    const searchGroups = [
      ["sound", "Sounds"],
      ["scene", "Scenes"],
      ["mix", "Mixes"],
      ["mood", "Music"],
    ];
    let searchQuery = "";
    function searchPanel(e) {
      ((e.innerHTML =
        '<div class="sec"><label class="searchbox">' +
        o("magnifying-glass") +
        '<input id="q" type="search" enterkeyhint="go" autocomplete="off" spellcheck="false" placeholder="Rain, sleep, café…" aria-label="Search sounds, scenes, mixes and music" aria-controls="qResults" aria-describedby="qStatus"></label><p class="qstatus" id="qStatus" role="status" aria-live="polite"></p></div><div id="qResults"></div>'),
        (a("#q").value = searchQuery),
        (a("#q").oninput = () => {
          ((searchQuery = a("#q").value), searchShow());
        }),
        (a("#q").onkeydown = (e) => {
          const t = l("#qResults .qres");
          ("Enter" === e.key && t[0] && (e.preventDefault(), searchApply(t[0])),
            "ArrowDown" === e.key &&
              t[0] &&
              (e.preventDefault(), t[0].focus()));
        }),
        (a("#qResults").onkeydown = (e) => {
          const t = l("#qResults .qres"),
            o = t.indexOf(document.activeElement);
          o < 0 ||
            ("ArrowDown" === e.key
              ? (e.preventDefault(), (t[o + 1] || t[o]).focus())
              : "ArrowUp" === e.key &&
                (e.preventDefault(), o ? t[o - 1].focus() : a("#q").focus()));
        }),
        (a("#qResults").onclick = (e) => {
          const t = e.target.closest(".qres");
          t && searchApply(t);
        }),
        searchShow(),
        setTimeout(() => a("#q") && a("#q").focus(), 60));
    }
    function searchShow(e) {
      const t = a("#qResults");
      if (!t) return;
      const l = searchFind(searchQuery);
      // The group holding the best match comes first, so Enter (first result) plays the best match.
      const rank = (e) => {
        const t = l.findIndex(
          (t) => t.k === e[0] || ("mix" === e[0] && "mine" === t.k),
        );
        return t < 0 ? 1e9 : t;
      };
      ((t.innerHTML = searchGroups
        .slice()
        .sort((e, t) => rank(e) - rank(t))
        .map((e) => {
          const t = l
            .filter((t) => t.k === e[0] || ("mix" === e[0] && "mine" === t.k))
            .slice(0, 6);
          return t.length
            ? '<div class="sec"><h3>' +
                e[1] +
                '</h3><div class="qlist">' +
                t
                  .map(
                    (e) =>
                      '<button class="qres" data-k="' +
                      e.k +
                      '" data-id="' +
                      e.id +
                      '">' +
                      o(e.i) +
                      "<span><b>" +
                      n(e.n) +
                      "</b><small>" +
                      n(e.d) +
                      "</small></span></button>",
                  )
                  .join("") +
                "</div></div>"
            : "";
        })
        .join("")),
        (a("#qStatus").textContent =
          e ||
          (searchQuery.trim()
            ? l.length
              ? l.length +
                (1 === l.length ? " result. " : " results. ") +
                (matchMedia("(pointer: coarse)").matches
                  ? "Tap one to play it."
                  : "Enter plays the first.")
              : "Nothing found. Try rain, sleep, focus or café."
            : "Try rain, sleep, focus or café.")));
    }
    function searchApply(e) {
      const l = e.dataset.k,
        o = e.dataset.id;
      let n = "";
      if ("sound" === l) {
        const e = t.getLevel(o) > 0;
        (e
          ? t.setLevel(o, 0)
          : (t.setLevel(o, (w.sounds && w.sounds[o]) || 0.45), $()),
          X(),
          (n = t.BY[o].n + (e ? " is off" : " is on")));
      } else
        "scene" === l
          ? (q(o, { sounds: !0 }), (n = "Now in " + w.name.toLowerCase()))
          : "mix" === l || "mine" === l
            ? (mixApply(("mix" === l ? he : h.mixes)[+o]),
              (n = ("mix" === l ? he : h.mixes)[+o].n + " is playing"))
            : "mood" === l &&
              ((h.music.mood = o),
              (h.music.on = !0),
              t.music.setMood(o),
              t.music.start(),
              $(),
              m(),
              (n = t.MOODS.find((e) => e.id === o).n + " is playing"));
      searchShow(n);
    }
    let ue = "All",
      levelsOpen = !1;
    function me(e) {
      ((e.innerHTML =
        '<div class="sec"><div class="card">' +
        de(
          "masterVol",
          "Volume",
          Math.round(100 * h.master),
          0,
          100,
          1,
          "volume-high",
        ) +
        // Volume with the one-line playing strip under it (its per-sound levels fold open), then the mixes row,
        // the small actions, and the sound grid with its categories.
        '</div><button class="playing" id="playStrip" aria-expanded="' +
        levelsOpen +
        '" aria-controls="mixList"><span class="pl-l">Playing:</span><span class="pl-n" id="playNames"></span><span class="pl-e">Edit levels ›</span></button><div class="card" id="mixList"' +
        (levelsOpen ? "" : " hidden") +
        '></div></div><div class="sec"><h3>Mixes</h3><div class="chips row" id="mixChips"></div><div class="acts"><button class="icon-btn" id="useScene" aria-label="Match the scene" title="Match the scene">' +
        o("wand-magic-sparkles") +
        '</button><button class="icon-btn" id="surprise" aria-label="Surprise me" title="Surprise me">' +
        o("shuffle") +
        '</button><button class="icon-btn" id="saveMix" aria-label="Save this mix" title="Save this mix">' +
        o("floppy-disk") +
        '</button><button class="icon-btn" id="shareMix" aria-label="Copy a link to this mix" title="Copy a link to this mix">' +
        o("link") +
        '</button><button class="icon-btn" id="clearMix" aria-label="Clear all" title="Clear all">' +
        o("stop") +
        "</button>" +
        sleepHtml() +
        '<span class="more" id="shareMsg" role="status"></span></div>' +
        sleepOptsHtml() +
        '<div id="shareBox" class="addtask" hidden><input id="shareUrl" readonly aria-label="Link to this mix"></div><div id="saveForm" class="addtask" hidden><input id="mixName" maxlength="28" placeholder="Name this mix"><button class="btn primary" id="mixNameOk">Save</button></div></div><div class="sec"><div class="chips row" id="catChips"></div><div class="tiles" id="tiles" style="margin-top:12px"></div></div>'),
        (a("#playStrip").onclick = () => {
          ((levelsOpen = !levelsOpen),
            a("#playStrip").setAttribute("aria-expanded", String(levelsOpen)),
            (a("#mixList").hidden = !levelsOpen));
        }),
        (a("#masterVol").oninput = (e) => {
          ((h.master = e.target.value / 100), t.setMaster(h.master), m());
        }),
        (a("#useScene").onclick = () => {
          (t.setModes(w.modes),
            t.setMix(w.sounds),
            $(),
            X(),
            y("Sounds of " + w.name.toLowerCase()));
        }),
        (a("#surprise").onclick = () => {
          const e = t.SOUNDS.filter((e) => "Noise" !== e.c),
            a = {},
            l = 2 + ((2 * Math.random()) | 0);
          for (; Object.keys(a).length < l;)
            a[e[(Math.random() * e.length) | 0].id] = +(
              0.2 +
              0.35 * Math.random()
            ).toFixed(2);
          (t.setModes({}), t.setMix(a), $(), X());
        }),
        (a("#saveMix").onclick = () => {
          if (!t.active().length)
            return void y("Add a sound first, then save the mix");
          const e = a("#saveForm");
          ((e.hidden = !e.hidden), e.hidden || a("#mixName").focus());
        }));
      const l = () => {
        const e =
          a("#mixName").value.trim() || "My mix " + (h.mixes.length + 1);
        (h.mixes.push({
          n: e,
          mix: Object.assign({}, h.mix),
          modes: t.modes(),
        }),
          m(),
          (a("#saveForm").hidden = !0),
          (a("#mixName").value = ""),
          ye(),
          y("Saved " + e));
      };
      (sleepBind(e),
        (a("#shareMix").onclick = shareCopy),
        (a("#mixNameOk").onclick = l),
        (a("#mixName").onkeydown = (e) => {
          "Enter" === e.key && l();
        }),
        (a("#clearMix").onclick = () => {
          (t.setMix({}), X());
        }),
        pe(),
        ye(),
        (function () {
          const e = a("#catChips");
          e &&
            ((e.innerHTML = ["All"]
              .concat(t.CATS)
              .map(
                (e) =>
                  '<button class="pill" aria-pressed="' +
                  (e === ue) +
                  '" data-cat="' +
                  e +
                  '">' +
                  e +
                  "</button>",
              )
              .join("")),
            e.querySelectorAll("[data-cat]").forEach(
              (t) =>
                (t.onclick = () => {
                  ((ue = t.dataset.cat),
                    e
                      .querySelectorAll("[data-cat]")
                      .forEach((e) =>
                        e.setAttribute("aria-pressed", String(e === t)),
                      ),
                    se(a("#tiles"), ge));
                }),
            ));
        })(),
        ge());
    }
    function pe() {
      const e = a("#mixList");
      if (!e) return;
      const l = t.active();
      ((a("#playNames").textContent = l.length
        ? l.map((e) => t.BY[e].n).join(" · ")
        : "Nothing yet. Tap a sound below."),
        a("#playStrip").classList.toggle("none", !l.length),
        l.length
          ? ((e.innerHTML = l
              .map((e) => {
                const a = t.BY[e],
                  l = Math.round(100 * t.getLevel(e));
                return (
                  '<div class="mixrow' +
                  (_.has(e) ? " loading" : "") +
                  '" data-snd="' +
                  e +
                  '"><div class="ic">' +
                  o(a.i) +
                  '</div><div class="nm">' +
                  n(a.n) +
                  (a.every || t.getMode(e) ? "<em>now and then</em>" : "") +
                  '</div><input type="range" min="0" max="100" value="' +
                  l +
                  '" aria-label="' +
                  n(a.n) +
                  ' volume" data-lv="' +
                  e +
                  '"><button class="icon-btn" data-rm="' +
                  e +
                  '" aria-label="Remove ' +
                  n(a.n) +
                  '">' +
                  o("xmark") +
                  "</button></div>"
                );
              })
              .join("")),
            e.querySelectorAll("[data-lv]").forEach((e) => {
              (ce(e),
                (e.oninput = () => {
                  const a = e.value / 100;
                  0 !== a &&
                    (t.setLevel(e.dataset.lv, a),
                    (h.mix[e.dataset.lv] = a),
                    ve(e.dataset.lv),
                    m());
                }),
                (e.onchange = () => {
                  0 === +e.value && (t.setLevel(e.dataset.lv, 0), X());
                }));
            }),
            e.querySelectorAll("[data-rm]").forEach(
              (e) =>
                (e.onclick = () => {
                  (t.setLevel(e.dataset.rm, 0), X());
                }),
            ))
          : (e.innerHTML =
              '<div class="empty">Nothing playing yet. Tap any sound below to add it, or pick a mix.</div>'));
    }
    function ye() {
      const e = a("#mixChips");
      e &&
        ((e.innerHTML =
          he
            .map(
              (e, t) =>
                '<button class="pill" data-pre="' +
                t +
                '">' +
                n(e.n) +
                "</button>",
            )
            .join("") +
          h.mixes
            .map(
              (e, t) =>
                '<span class="pill" role="button" tabindex="0" data-my="' +
                t +
                '">' +
                o("bookmark") +
                n(e.n) +
                '<button class="x" data-del="' +
                t +
                '" aria-label="Delete ' +
                n(e.n) +
                '">' +
                o("xmark") +
                "</button></span>",
            )
            .join("")),
        e.querySelectorAll("[data-pre]").forEach(
          (e) =>
            (e.onclick = () => {
              const a = he[+e.dataset.pre];
              (mixApply(a), y(a.n));
            }),
        ),
        e.querySelectorAll("[data-my]").forEach(
          (e) =>
            (e.onclick = (a) => {
              if (a.target.closest("[data-del]")) return;
              const l = h.mixes[+e.dataset.my];
              (mixApply(l), y(l.n));
            }),
        ),
        e.querySelectorAll("[data-del]").forEach(
          (e) =>
            (e.onclick = (t) => {
              t.stopPropagation();
              const a = h.mixes.splice(+e.dataset.del, 1)[0];
              (m(), ye(), y("Deleted " + a.n));
            }),
        ));
    }
    // The sound grid is split into small labelled groups so it reads as a few short lists, not one long
    // one. Categories with many sounds are split further; a sound not listed here joins its category's
    // last group, so a new sound always shows up.
    const SOUND_GROUPS = [
      ["Rain", "Rain", ["rain", "heavyrain", "window", "tent", "tinroof", "umbrella", "thunder"]],
      ["Nature", "Wind and fire", ["wind", "blizzard", "trees", "fire", "snowsteps"]],
      ["Nature", "Wildlife", ["birds", "crickets", "cicadas", "frogs", "owl"]],
      ["Water", "Rivers and sea", ["stream", "waterfall", "hotspring", "waves", "gulls", "drips"]],
      ["Water", "Under water", ["underwater", "bubbles", "whale"]],
      ["Indoors", "Café and study", ["cafe", "espresso", "library", "keyboard", "pages", "pencil"]],
      ["Indoors", "Exam room", ["roomtone", "cough", "pendrop", "steps", "chair"]],
      ["Indoors", "At home", ["clock", "cat", "chimes", "bowl", "vinyl", "fan", "dryer"]],
      ["Travel", "Travel", ["train", "passtrain", "plane", "city", "boat"]],
      ["Noise", "Noise", ["brown", "pink", "white"]],
    ];
    function soundGroups(cat) {
      const listed = new Set(SOUND_GROUPS.flatMap((g) => g[2])),
        groups = SOUND_GROUPS.filter((g) => "All" === cat || g[0] === cat).map((g) => [
          g[1],
          g[2].filter((id) => t.BY[id]),
        ]);
      for (const snd of t.SOUNDS)
        if (!listed.has(snd.id) && ("All" === cat || snd.c === cat)) {
          let k = -1;
          SOUND_GROUPS.forEach((g, j) => g[0] === snd.c && (k = j));
          const label = k < 0 ? snd.c : SOUND_GROUPS[k][1];
          let row = groups.find((g) => g[0] === label);
          row || groups.push((row = [label, []]));
          row[1].push(snd.id);
        }
      return groups.filter((g) => g[1].length);
    }
    function ge() {
      const e = a("#tiles");
      e &&
        ((e.innerHTML = soundGroups(ue)
          .map(
            ([label, ids], k, all) =>
              // One heading per group; a category with a single group needs none when filtered.
              (all.length > 1
                ? '<h4 class="tgrp">' + label + "<small>" + ids.length + "</small></h4>"
                : "") +
              ids.map((id) => t.BY[id]).map(
            (e) =>
              '<button class="tile" data-snd="' +
              e.id +
              '" data-tile="' +
              e.id +
              '" aria-pressed="false">' +
              o(e.i) +
              '<small class="ntl">now and then</small><span>' +
              n(e.n) +
              '</span><small class="net">Needs a connection</small><i class="lv"></i></button>',
          )
          .join(""),
          )
          .join("")),
        e.querySelectorAll("[data-tile]").forEach(
          (e) =>
            (e.onclick = () => {
              const a = e.dataset.tile;
              if (e.classList.contains("nonet") && !(t.getLevel(a) > 0))
                return void y(t.BY[a].n + " needs a connection");
              // Tap cycles: off -> on -> (three-state sounds only) now and then -> off.
              (t.getLevel(a) > 0
                ? t.BY[a].nt && !t.getMode(a)
                  ? t.setMode(a, "t")
                  : t.setLevel(a, 0)
                : (t.setLevel(a, (w.sounds && w.sounds[a]) || 0.45), $()),
                X());
            }),
        ),
        be(),
        netShow());
    }
    // Honest offline: while offline, sounds that were never saved on this device are dimmed.
    let savedSounds = null;
    function netCheck() {
      return "caches" in window
        ? caches
            .open("qh-audio")
            .then((e) => e.keys())
            .then(
              (e) =>
                (savedSounds = new Set(
                  e.map((e) =>
                    new URL(e.url).pathname
                      .split("/")
                      .pop()
                      .replace(".mp3", ""),
                  ),
                )),
            )
            .catch(() => (savedSounds = null))
        : Promise.resolve((savedSounds = null));
    }
    function netShow() {
      const e = !navigator.onLine;
      l("[data-tile]").forEach((a) => {
        const l = a.dataset.tile,
          o = e && savedSounds && !t.BY[l].synth && !savedSounds.has(l);
        (a.classList.toggle("nonet", !!o),
          o
            ? a.setAttribute("aria-disabled", "true")
            : a.removeAttribute("aria-disabled"));
      });
    }
    (addEventListener("online", netShow),
      addEventListener("offline", () => netCheck().then(netShow)),
      netCheck());
    function be() {
      (t.SOUNDS.forEach((e) => ve(e.id)),
        l("[data-snd]").forEach((e) =>
          e.classList.toggle("loading", _.has(e.dataset.snd)),
        ));
    }
    function ve(e) {
      const a = document.querySelector('[data-tile="' + e + '"]');
      if (!a) return;
      const l = t.getLevel(e),
        nt = l > 0 && !(!t.BY[e].every && !t.getMode(e));
      (a.classList.toggle("on", l > 0),
        a.classList.toggle("nt", nt),
        a.setAttribute("aria-pressed", String(l > 0)),
        a.setAttribute("aria-label", t.BY[e].n + (nt ? ", now and then" : "")),
        (a.querySelector(".lv").style.width = 100 * l + "%"));
    }
    let we = "All";
    function ke(t) {
      const l = ["All"]
        .concat(h.favs.length ? ["Favorites"] : [])
        .concat(e.GROUPS);
      (l.includes(we) || (we = "All"),
        (t.innerHTML =
          '<div class="sec"><div class="card">' +
          fe(
            "follow",
            "Bring each scene's sounds",
            "Switching scenes also switches the ambience",
            h.follow,
          ) +
          '</div></div><div class="sec"><div class="chips scroll">' +
          l
            .map(
              (e) =>
                '<button class="pill" data-g="' +
                e +
                '" aria-pressed="' +
                (e === we) +
                '">' +
                ("Favorites" === e ? o("star") : "") +
                e +
                "</button>",
            )
            .join("") +
          '</div></div><div class="sec"><div class="scenes" id="sceneGrid"></div></div><div class="sec"><button class="btn ghost" id="randScene">' +
          o("shuffle") +
          "Take me somewhere</button></div>"),
        (a("#follow").onchange = (e) => {
          ((h.follow = e.target.checked), m());
        }),
        t.querySelectorAll("[data-g]").forEach(
          (e) =>
            (e.onclick = () => {
              ((we = e.dataset.g),
                t
                  .querySelectorAll("[data-g]")
                  .forEach((t) =>
                    t.setAttribute("aria-pressed", String(t === e)),
                  ),
                se(a("#sceneGrid"), xe));
            }),
        ),
        (a("#randScene").onclick = () => {
          const t = e.SCENES.filter((e) => e.id !== w.id);
          q(t[(Math.random() * t.length) | 0].id, { sounds: !0 });
        }),
        xe());
    }
    function xe() {
      const t = a("#sceneGrid");
      t &&
        ((t.innerHTML = ""),
        e.SCENES.filter(
          (e) =>
            "All" === we ||
            e.group === we ||
            ("Favorites" === we && h.favs.includes(e.id)),
        ).forEach((e) => {
          const a = document.createElement("div");
          ((a.className = "scard" + (e.id === w.id ? " cur" : "")),
            (a.dataset.id = e.id),
            (a.tabIndex = 0),
            a.setAttribute("role", "button"),
            a.setAttribute("aria-label", e.name),
            a.appendChild(H(e)),
            a.insertAdjacentHTML(
              "beforeend",
              '<div class="nm">' +
                n(e.name) +
                '</div><button class="fav' +
                (h.favs.includes(e.id) ? " on" : "") +
                '" aria-label="Favorite ' +
                n(e.name) +
                '">' +
                o("star") +
                "</button>",
            ),
            (a.onclick = (t) => {
              if (t.target.closest(".fav")) {
                const a = h.favs.indexOf(e.id);
                return (
                  a >= 0 ? h.favs.splice(a, 1) : h.favs.push(e.id),
                  t.target.closest(".fav").classList.toggle("on", a < 0),
                  void m()
                );
              }
              q(e.id, { sounds: !0 });
            }),
            (a.onkeydown = (t) => {
              ("Enter" !== t.key && " " !== t.key) ||
                (t.preventDefault(), q(e.id, { sounds: !0 }));
            }),
            t.appendChild(a));
        }));
    }
    function Se(e) {
      t.music;
      const l = t.files;
      ((e.innerHTML =
        '<div class="sec"><div class="card">' +
        fe(
          "musicOn",
          "Play music",
          h.music.on ? t.MOODS.find((e) => e.id === h.music.mood).n : "Off",
          h.music.on,
        ) +
        de(
          "musicVol",
          "Volume",
          Math.round(100 * h.music.vol),
          0,
          100,
          1,
          "volume-low",
        ) +
        '</div><div class="acts">' +
        sleepHtml() +
        "</div>" +
        sleepOptsHtml() +
        '</div><div class="sec"><h3>Mood</h3><div class="moods">' +
        t.MOODS.map(
          (e) =>
            '<button class="mood' +
            (h.music.on && e.id === h.music.mood ? " on" : "") +
            '" data-mood="' +
            e.id +
            '"><div><b>' +
            n(e.n) +
            "</b><small>" +
            n(e.d) +
            "</small></div>" +
            (h.music.on && e.id === h.music.mood && t.isPlaying()
              ? '<span class="eq"><i></i><i></i><i></i></span>'
              : o("check")) +
            "</button>",
        ).join("") +
        '</div></div><div class="sec"><h3>Your own music</h3><div class="card"><div class="row"><div class="lbl">' +
        (l.has
          ? n(a("#trackChip span").textContent || "Your songs") +
            "<small>From this device</small>"
          : "Play songs from this device<small>They are never uploaded anywhere</small>") +
        "</div>" +
        (l.has
          ? '<button class="icon-btn" id="trPrev" aria-label="Previous song">' +
            o("backward-step") +
            '</button><button class="icon-btn" id="trPlay" aria-label="Play or pause song">' +
            o(l.playing ? "pause" : "play") +
            '</button><button class="icon-btn" id="trNext" aria-label="Next song">' +
            o("forward-step") +
            "</button>"
          : "") +
        '</div></div><div class="btns" style="margin-top:10px"><button class="btn" id="pickSongs">' +
        o("folder-open") +
        (l.has ? "Choose others" : "Choose songs") +
        "</button>" +
        (l.has
          ? '<button class="btn ghost" id="stopSongs">' +
            o("xmark") +
            "Stop my songs</button>"
          : "") +
        "</div></div>"),
        (a("#musicOn").onchange = (a) => {
          ((h.music.on = a.target.checked),
            h.music.on ? (t.music.start(), $()) : t.music.stop(),
            m(),
            re(() => Se(e)));
        }),
        (a("#musicVol").oninput = (e) => {
          ((h.music.vol = e.target.value / 100),
            t.music.setVolume(h.music.vol),
            m());
        }),
        e.querySelectorAll("[data-mood]").forEach(
          (a) =>
            (a.onclick = () => {
              ((h.music.mood = a.dataset.mood),
                (h.music.on = !0),
                t.music.setMood(h.music.mood),
                t.music.start(),
                $(),
                m(),
                re(() => Se(e)),
                e.querySelectorAll("input[type=range]").forEach(ce));
            }),
        ),
        sleepBind(e),
        (a("#pickSongs").onclick = () => a("#musicFiles").click()),
        l.has &&
          ((a("#trPrev").onclick = () => l.prev()),
          (a("#trNext").onclick = () => l.next()),
          (a("#trPlay").onclick = () => {
            ($(), l.toggle(), setTimeout(() => re(() => Se(e)), 50));
          }),
          (a("#stopSongs").onclick = () => {
            (l.clear(),
              (a("#trackChip").style.display = "none"),
              re(() => Se(e)));
          })));
    }
    ((a("#musicFiles").onchange = (e) => {
      e.target.files.length &&
        (t.files.load(e.target.files)
          ? (h.music.on &&
              ((h.music.on = !1),
              t.music.stop(),
              m(),
              y("Generated music paused while your songs play")),
            $(),
            "music" === ae && ie(),
            (e.target.value = ""))
          : y("Those files are not songs this browser can play"));
    }),
      (a("#trackChip").onclick = () => oe("music")));
    const Me = [
        [25, 5, 15],
        [50, 10, 20],
        [90, 20, 30],
      ],
      Te = { running: !1, iv: 0 },
      Pe = document.title,
      Ce = { focus: "Focus", short: "Short break", long: "Long break" };
    function Re(e) {
      const t = h.timer;
      return 60 * ("focus" === e ? t.focus : "short" === e ? t.short : t.long);
    }
    function Ae() {
      return Te.running
        ? Math.max(0, Math.round((h.timer.endsAt - Date.now()) / 1e3))
        : h.timer.left;
    }
    // Focus (Pomodoro) timer.
    function Ue(e) {
      const t = Math.floor(e / 60),
        a = e % 60;
      return (t < 10 ? "0" : "") + t + ":" + (a < 10 ? "0" : "") + a;
    }
    function Ee() {
      ((h.timer.endsAt = Date.now() + 1e3 * Ae()),
        (Te.running = !0),
        Oe(),
        m(),
        Le());
    }
    function Ie() {
      ((Te.running = !1),
        (h.timer.endsAt = 0),
        (h.timer.left = Re(h.timer.mode)),
        m(),
        Le());
    }
    function qe(e) {
      ((h.timer.mode = e),
        (h.timer.left = Re(e)),
        Te.running && (h.timer.endsAt = Date.now() + 1e3 * h.timer.left),
        m(),
        Le());
    }
    function ze(e) {
      const t = h.timer;
      ("focus" === t.mode
        ? (t.done++, qe(t.done % 4 == 0 ? "long" : "short"))
        : qe("focus"),
        e || ((Te.running = !1), (h.timer.endsAt = 0)),
        Le());
    }
    function Oe() {
      (clearInterval(Te.iv),
        (Te.iv = setInterval(() => {
          if (Te.running) {
            if (Ae() <= 0) {
              const e = h.timer.mode;
              (h.timer.chime && t.chime(),
                y(
                  "focus" === e
                    ? "Nice work. Time for a break."
                    : "Break is over. Back to it.",
                ));
              const a = h.timer.auto;
              (ze(a), a ? Ee() : ((Te.running = !1), Le()));
            }
            Le();
          } else clearInterval(Te.iv);
        }, 500)));
    }
    function Le() {
      const e = Ae(),
        t = h.timer.mode;
      if (
        (i.classList.toggle("timing", Te.running || e < Re(t)),
        a("#chips").classList.toggle(
          "keep",
          !!h.set.timerShow && (Te.running || e < Re(t)),
        ),
        (a("#timerChip b").textContent = Ue(e)),
        (a("#timerChip span").textContent = Te.running ? Ce[t] : "Paused"),
        clockPlace(),
        (document.title = Te.running ? Ue(e) + " " + Ce[t] : Pe),
        "focus" !== ae)
      )
        return;
      const l = document.querySelector(".ring .fg");
      if (!l) return;
      const n = 2 * Math.PI * 92,
        s = e / Re(t);
      ((l.style.strokeDasharray = n),
        (l.style.strokeDashoffset = n * (1 - s)),
        (a("#ringTime").textContent = Ue(e)),
        (a("#ringMode").textContent = Ce[t] + (Te.running ? "" : ", paused")),
        (a("#tGo").innerHTML = Te.running
          ? o("pause") + "Pause"
          : o("play") + (e < Re(t) ? "Resume" : "Start")),
        (a("#tDots").innerHTML = [0, 1, 2, 3]
          .map(
            (e) =>
              '<i class="' +
              (e < (h.timer.done % 4 || (h.timer.done && "long" === t ? 4 : 0))
                ? "f"
                : "") +
              '"></i>',
          )
          .join("")));
    }
    function We(e) {
      const l = h.timer,
        n = 3 === h.timer.preset;
      ((e.innerHTML =
        '<div class="sec"><div class="ring"><svg viewBox="0 0 200 200"><circle class="bg" cx="100" cy="100" r="92"/><circle class="fg" cx="100" cy="100" r="92"/></svg><div class="mid"><b id="ringTime">25:00</b><span id="ringMode"></span></div></div><div class="dots" id="tDots"></div><div class="ctl3"><button class="btn primary" id="tGo" style="min-width:132px"></button><button class="btn ghost" id="tReset">' +
        o("rotate-left") +
        'Reset</button><button class="btn ghost" id="tSkip">' +
        o("forward-step") +
        'Skip</button></div></div><div class="sec"><h3>Session length</h3><div class="chips">' +
        Me.map(
          (e, t) =>
            '<button class="pill" data-tp="' +
            t +
            '" aria-pressed="' +
            (l.preset === t) +
            '">' +
            e[0] +
            " min focus, " +
            e[1] +
            " min break</button>",
        ).join("") +
        '<button class="pill" data-tp="3" aria-pressed="' +
        n +
        '">Custom</button></div>' +
        (n
          ? '<div class="card" style="margin-top:10px">' +
            ["focus", "short", "long"]
              .map(
                (e) =>
                  '<div class="row"><div class="lbl">' +
                  Ce[e] +
                  '</div><div class="steps"><button class="icon-btn" data-dec="' +
                  e +
                  '" aria-label="Shorter">' +
                  o("minus") +
                  "</button><output>" +
                  l[e] +
                  ' min</output><button class="icon-btn" data-inc="' +
                  e +
                  '" aria-label="Longer">' +
                  o("plus") +
                  "</button></div></div>",
              )
              .join("") +
            "</div>"
          : "") +
        '</div><div class="sec"><div class="card">' +
        fe("tAuto", "Start the next session by itself", "", l.auto) +
        fe("tChime", "Chime when a session ends", "", l.chime) +
        fe(
          "tShow",
          "Keep the timer on screen",
          "Stays visible while the rest fades away",
          h.set.timerShow,
        ) +
        '</div></div><div class="sec"><h3>Tasks<span class="more" id="taskCount"></span></h3><div class="card" id="tasks"></div><div class="addtask"><input id="taskIn" maxlength="120" placeholder="What are you working on?"><button class="btn" id="taskAdd" aria-label="Add task">' +
        o("plus") +
        "</button></div></div>"),
        (a("#tGo").onclick = () => {
          Te.running
            ? ((h.timer.left = Ae()),
              (Te.running = !1),
              (h.timer.endsAt = 0),
              m(),
              Le())
            : Ee();
        }),
        (a("#tReset").onclick = Ie),
        (a("#tSkip").onclick = () => {
          (ze(Te.running), Te.running && Ee());
        }),
        e.querySelectorAll("[data-tp]").forEach(
          (t) =>
            (t.onclick = () => {
              const a = +t.dataset.tp;
              ((l.preset = a),
                a < 3 &&
                  ((l.focus = Me[a][0]),
                  (l.short = Me[a][1]),
                  (l.long = Me[a][2])),
                Te.running || (l.left = Re(l.mode)),
                m(),
                re(() => We(e)));
            }),
        ),
        e.querySelectorAll("[data-inc],[data-dec]").forEach(
          (t) =>
            (t.onclick = () => {
              const a = t.dataset.inc || t.dataset.dec,
                o = t.dataset.inc ? 5 : -5;
              ((l[a] = Math.max(
                "focus" === a ? 5 : 1,
                Math.min(180, l[a] + (l[a] < 5 && o < 0 ? -1 : o)),
              )),
                Te.running || l.mode !== a || (l.left = Re(a)),
                m(),
                re(() => We(e)));
            }),
        ),
        (a("#tAuto").onchange = (e) => {
          ((l.auto = e.target.checked), m());
        }),
        (a("#tChime").onchange = (e) => {
          ((l.chime = e.target.checked), m(), l.chime && t.chime());
        }),
        (a("#tShow").onchange = (e) => {
          ((h.set.timerShow = e.target.checked), m(), Le());
        }));
      const i = () => {
        const e = a("#taskIn").value.trim();
        e &&
          (h.tasks.push({ t: e, d: !1 }),
          (a("#taskIn").value = ""),
          m(),
          se(a("#tasks"), je));
      };
      ((a("#taskAdd").onclick = i),
        (a("#taskIn").onkeydown = (e) => {
          "Enter" === e.key && i();
        }),
        je(),
        Le());
    }
    function je() {
      const e = a("#tasks");
      if (!e) return;
      const t = h.tasks.filter((e) => e.d).length;
      ((a("#taskCount").innerHTML = h.tasks.length
        ? t +
          " of " +
          h.tasks.length +
          " done" +
          (t
            ? ' <button class="pill" id="clearDone" style="height:28px;margin-left:8px">Clear done</button>'
            : "")
        : ""),
        (e.innerHTML = h.tasks.length
          ? h.tasks
              .map(
                (e, t) =>
                  '<div class="task' +
                  (e.d ? " done" : "") +
                  '"><input type="checkbox" data-tk="' +
                  t +
                  '"' +
                  (e.d ? " checked" : "") +
                  ' aria-label="Done"><span>' +
                  n(e.t) +
                  '</span><button class="icon-btn" data-tx="' +
                  t +
                  '" aria-label="Delete task">' +
                  o("xmark") +
                  "</button></div>",
              )
              .join("")
          : '<div class="empty">Write down the one thing you want to finish this session.</div>'),
        e.querySelectorAll("[data-tk]").forEach(
          (e) =>
            (e.onchange = () => {
              ((h.tasks[+e.dataset.tk].d = e.checked), m(), re(je));
            }),
        ),
        e.querySelectorAll("[data-tx]").forEach(
          (e) =>
            (e.onclick = () => {
              (h.tasks.splice(+e.dataset.tx, 1), m(), se(a("#tasks"), je));
            }),
        ));
      const l = a("#clearDone");
      l &&
        (l.onclick = () => {
          ((h.tasks = h.tasks.filter((e) => !e.d)), m(), se(a("#tasks"), je));
        });
    }
    a("#timerChip").onclick = () => oe("focus");
    const He = { end: 0, iv: 0, mins: 0 },
      sleepTimes = [
        [15, "15 min"],
        [30, "30 min"],
        [60, "1 h"],
        [120, "2 h"],
        [0, "Off"],
      ];
    // Sleep timer ("Stop all sound after"): fades out over the last minute, then pauses.
    // The time left shows only inside panels ([data-sleep-left]), never on the main screen.
    function setSleep(e) {
      if (
        (clearInterval(He.iv),
        (He.mins = e),
        (He.end = e ? Date.now() + 6e4 * e : 0),
        sleepShow(),
        !e)
      )
        return void t.setMaster(h.master);
      const l = () => {
        const e = He.end - Date.now();
        (e <= 6e4 && e > 0 && t.setMaster((h.master * e) / 6e4),
          e <= 0 &&
            (clearInterval(He.iv),
            t.pause(),
            setTimeout(() => t.setMaster(h.master), 900),
            (He.end = 0),
            (He.mins = 0),
            "settings" === ae && ie()),
          sleepShow());
      };
      (l(), (He.iv = setInterval(l, 1e3)));
    }
    function sleepShow() {
      const e = He.end - Date.now();
      (l("[data-sleep-left]").forEach(
        (t) =>
          (t.textContent = He.end
            ? "Stops in " + Math.max(1, Math.ceil(e / 6e4)) + " min"
            : ""),
      ),
        l("#panelBody [data-sleep]").forEach((e) =>
          e.setAttribute("aria-pressed", String(+e.dataset.sleep === He.mins)),
        ),
        l(".sleepbtn").forEach((e) => e.classList.toggle("on", !!He.end)));
    }
    // Moon action for the Sounds and Music panels.
    function sleepHtml() {
      return (
        '<button class="icon-btn sleepbtn" aria-label="Sleep timer" title="Sleep timer" aria-expanded="false" aria-controls="sleepOpts">' +
        o("moon") +
        '</button><span class="more" data-sleep-left></span>'
      );
    }
    function sleepOptsHtml() {
      return (
        '<div class="chips sleepopts" id="sleepOpts" hidden>' +
        sleepTimes
          .map(
            (e) =>
              '<button class="pill" data-sleep="' +
              e[0] +
              '" aria-pressed="false">' +
              e[1] +
              "</button>",
          )
          .join("") +
        "</div>"
      );
    }
    function sleepBind(e) {
      const t = e.querySelector(".sleepbtn"),
        a = e.querySelector("#sleepOpts");
      ((t.onclick = () => {
        ((a.hidden = !a.hidden),
          t.setAttribute("aria-expanded", String(!a.hidden)));
      }),
        a.querySelectorAll("[data-sleep]").forEach(
          (e) =>
            (e.onclick = () => {
              (setSleep(+e.dataset.sleep), +e.dataset.sleep && $());
            }),
        ),
        sleepShow());
    }
    // "Save all sounds for offline": puts every recording in the same cache the service worker plays from.
    const offlineOk =
        "caches" in window &&
        "serviceWorker" in navigator &&
        "file:" !== location.protocol,
      offline = { text: "Checking what is saved…", canSave: !1, busy: !1 },
      audioUrl = (e) =>
        new URL((window.QH_AUDIO_BASE || "audio/") + e + ".mp3", location.href)
          .href;
    function offlineShow(e, t) {
      ((offline.text = e), (offline.canSave = !!t));
      const l = a("#offInfo"),
        o = a("#offSave");
      (l && (l.textContent = e), o && (o.hidden = !t));
    }
    const mb = (e) => (e / 1e6).toFixed(1).replace(/\.0$/, "") + " MB";
    async function offlineMissing() {
      await netCheck();
      return Object.keys(window.QH_AUDIO_META).filter(
        (e) => !(savedSounds && savedSounds.has(e)),
      );
    }
    async function offlineCheck() {
      const e = await offlineMissing(),
        t = Object.keys(window.QH_AUDIO_META).length;
      if (offline.busy) return;
      if (!e.length)
        return offlineShow(
          "Done. All " + t + " sounds are saved on this device.",
        );
      if (!navigator.onLine)
        return offlineShow(
          "Needs a connection. " +
            (t - e.length) +
            " of " +
            t +
            " sounds saved.",
        );
      let a = 0;
      for (const t of e)
        try {
          a += +(await fetch(audioUrl(t), { method: "HEAD" })).headers.get(
            "content-length",
          );
        } catch (e) {}
      offlineShow(
        (e.length === t
          ? t + " sounds"
          : e.length + " of " + t + " sounds still to save") +
          (a ? ", " + mb(a) : ""),
        !0,
      );
    }
    async function offlineSave() {
      if (offline.busy) return;
      const e = await offlineMissing(),
        t = Object.keys(window.QH_AUDIO_META).length;
      offline.busy = !0;
      let a = t - e.length;
      try {
        const l = await caches.open("qh-audio");
        for (const o of e)
          (offlineShow("Saving " + (a + 1) + " of " + t + "…"),
            await l.add(audioUrl(o)),
            a++);
        offlineShow("Done. All " + t + " sounds are saved on this device.");
      } catch (e) {
        offlineShow(
          "Stopped: needs a connection. " + a + " of " + t + " sounds saved.",
          !0,
        );
      }
      ((offline.busy = !1), netCheck().then(netShow));
    }
    function Be(e) {
      const l = h.set,
        n = (e, t, a) =>
          '<div class="chips">' +
          t
            .map(
              (t) =>
                '<button class="pill" data-' +
                e +
                '="' +
                t[0] +
                '" aria-pressed="' +
                (String(t[0]) === String(a)) +
                '">' +
                t[1] +
                "</button>",
            )
            .join("") +
          "</div>";
      e.innerHTML =
        '<div class="sec"><h3>Display</h3><div class="card">' +
        de("sBright", "Brightness", Math.round(100 * l.bright), 25, 100, 1) +
        de("sWarm", "Warmth", Math.round(100 * l.warm), 0, 100, 1) +
        de("sMotion", "Motion", Math.round(100 * l.motion), 0, 150, 5) +
        fe(
          "sPar",
          "Depth when you move",
          "Layers shift gently with your pointer",
          l.parallax,
        ) +
        fe("sGrain", "Film grain", "", l.grain) +
        fe("sVig", "Soft dark edges", "", l.vignette) +
        '</div><h3 style="margin-top:14px">Picture quality</h3>' +
        n(
          "q",
          [
            ["auto", "Automatic"],
            ["sharp", "Sharpest"],
            ["battery", "Battery saver"],
          ],
          l.quality,
        ) +
        '</div><div class="sec"><h3>Appearance</h3><div class="card">' +
        fe(
          "sClock",
          "Always show the clock",
          "Stays visible while the rest fades away",
          l.clock,
        ) +
        fe("sDate", "Show the date", "", l.date) +
        // 24-hour only means something for the digital clock; the row stays (hidden) so its handler has a target.
        ("analog" === l.clockType ? "<div hidden>" : "<div>") +
        fe("s24", "24-hour clock", "", l.h24) +
        "</div>" +
        '</div><h3 style="margin-top:14px">Clock</h3>' +
        n(
          "ckt",
          [
            ["digital", "Digital"],
            ["analog", "Analog"],
          ],
          l.clockType,
        ) +
        '<h3 style="margin-top:14px">Clock style</h3>' +
        ("analog" === l.clockType
          ? n(
              "cks",
              [
                ["minimal", "Minimal"],
                ["dots", "Dots"],
                ["numerals", "Numerals"],
                ["ring", "Ring"],
              ],
              l.analog,
            )
          : n(
              "cks",
              [
                ["classic", "Classic"],
                ["clean", "Clean"],
                ["italic", "Italic"],
                ["stacked", "Stacked"],
              ],
              l.digital,
            )) +
        '<h3 style="margin-top:14px">Clock position</h3>' +
        n(
          "ckp",
          [
            ["tl", "Top left"],
            ["tc", "Top centre"],
            ["tr", "Top right"],
            ["c", "Centre"],
            ["bl", "Bottom left"],
            ["br", "Bottom right"],
          ],
          l.clockPos,
        ) +
        '</div><div class="sec"><h3>On screen</h3><div class="card">' +
        fe(
          "sTimer",
          "Always show the focus timer",
          "Only while a session is running",
          l.timerShow,
        ) +
        '</div><h3 style="margin-top:14px">Hide the controls after</h3>' +
        n(
          "idle",
          [
            [3, "3 seconds"],
            [6, "6 seconds"],
            [12, "12 seconds"],
            [0, "Never"],
          ],
          l.idle,
        ) +
        '</div><div class="sec"><h3>Sound</h3><div class="card">' +
        de("sAmb", "Ambience", Math.round(100 * h.amb), 0, 100, 1) +
        de("sMus", "Music", Math.round(100 * h.music.vol), 0, 100, 1) +
        '</div><h3 style="margin-top:14px">Stop all sound after' +
        (He.end
          ? '<span class="more">' +
            new Date(He.end).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }) +
            "</span>"
          : "") +
        "</h3>" +
        n(
          "sleep",
          [
            [0, "Off"],
            [15, "15 min"],
            [30, "30 min"],
            [60, "1 hour"],
            [120, "2 hours"],
          ],
          He.mins,
        ) +
        (offlineOk
          ? '<h3 style="margin-top:14px">Offline</h3><div class="card"><div class="row"><div class="lbl">Save all sounds for offline<small id="offInfo">' +
            offline.text +
            '</small></div><button class="btn" id="offSave"' +
            (offline.canSave ? "" : " hidden") +
            ">Save</button></div></div>"
          : "") +
        '</div><div class="sec"><h3>Background</h3><div class="card"><div class="row"><div class="lbl">Use your own picture or video<small>Plays from this device, only for this visit</small></div></div></div><div class="btns" style="margin-top:10px"><button class="btn" id="bgPick">' +
        o("image") +
        "Choose a file</button>" +
        (U
          ? '<button class="btn ghost" id="bgClear">' +
            o("mountain-sun") +
            "Back to scenes</button>"
          : "") +
        '</div></div><div class="sec" id="kbdSec"><h3>Keyboard</h3><div class="kbd">' +
        [
          ["Space", "Play or pause"],
          ["← →", "Previous or next scene"],
          ["S", "Sounds"],
          ["M", "Music"],
          ["T", "Focus timer"],
          ["G", "Scenes"],
          ["H", "Hide everything"],
          ["F", "Full screen"],
          ["1 to 9", "Mixes"],
          ["/", "Search"],
          ["?", "This list"],
          ["Esc", "Close"],
        ]
          .map((e) => "<kbd>" + e[0] + "</kbd><span>" + e[1] + "</span>")
          .join("") +
        '</div></div><div class="sec"><h3>About this page</h3><div class="credits"><p><a href="#about" data-about>About Earmuff, every sound and scene, and common questions</a></p><p>Everything you see is painted live in your browser, and once a sound has played it keeps working offline.</p><p>Field recordings from the Moodist library (Pixabay Content License and CC0), plus stream and boat recordings by gluckose and Falcet on Freesound (CC0), via the Blanket project. Footsteps in snow (MDRivet), rain on a tin roof (Simon Spiers), rain on an umbrella (BeeProductive), pencil on paper (moai15), espresso machine (timothyd4y), box fan (unfa), dryer (Dinsfire), summer cicadas (felix.blume), blizzard (cobratronik), hot spring (Nox_Sound), passing train (Soundkrampf), coughs (kurumiki, OwlStorm), pen drops (VithorMoraes, joseserrano555), footsteps (dynamique, Yin_Yang_Jake007), chair (OverlookHotelRecords) and quiet classroom (justingregoire), all CC0 on Freesound. Guitar notes from the FreePats Spanish classical guitar (CC0). Noise and the other music are generated.</p><p>Icons by Font Awesome (CC BY 4.0). Type set in Fraunces and Instrument Sans (SIL Open Font License).</p><p>The village and cave scenes are original pieces made in the spirit of cosy games, not copies of any game.</p><p><a href="https://buymeacoffee.com/JanBlomme" target="_blank" rel="noopener">Support Earmuff</a></p></div></div><div class="sec"><button class="btn ghost" id="resetAll">' +
        o("rotate-left") +
        "Reset everything</button></div>";
      const r = (e, t) => {
        a(e).oninput = (e) => {
          (t(+e.target.value), m());
        };
      };
      (r("#sBright", (e) => {
        ((l.bright = e / 100), K());
      }),
        r("#sWarm", (e) => {
          ((l.warm = e / 100), K());
        }),
        r("#sMotion", (e) => {
          l.motion = e / 100;
        }),
        r("#sAmb", (e) => {
          ((h.amb = e / 100), t.setAmb(h.amb));
        }),
        r("#sMus", (e) => {
          ((h.music.vol = e / 100), t.music.setVolume(h.music.vol));
        }));
      const c = (e, t) => {
        a(e).onchange = (e) => {
          (t(e.target.checked), m(), K());
        };
      };
      (c("#sPar", (e) => {
        l.parallax = e;
      }),
        c("#sGrain", (e) => {
          l.grain = e;
        }),
        c("#sVig", (e) => {
          l.vignette = e;
        }),
        c("#sClock", (e) => {
          l.clock = e;
        }),
        c("#sDate", (e) => {
          l.date = e;
        }),
        c("#s24", (e) => {
          l.h24 = e;
        }),
        c("#sTimer", (e) => {
          ((l.timerShow = e), Le());
        }),
        e.querySelectorAll("[data-q]").forEach(
          (t) =>
            (t.onclick = () => {
              ((l.quality = t.dataset.q), (C = 1), (R = 33), m(), z(), re(() => Be(e)));
            }),
        ),
        e.querySelectorAll("[data-ckt],[data-cks],[data-ckp]").forEach(
          (t) =>
            (t.onclick = () => {
              const d = t.dataset;
              (d.ckt && (l.clockType = d.ckt),
                d.cks && (l["analog" === l.clockType ? "analog" : "digital"] = d.cks),
                d.ckp && (l.clockPos = d.ckp),
                m(),
                K(),
                re(() => Be(e)));
            }),
        ),
        e.querySelectorAll("[data-idle]").forEach(
          (t) =>
            (t.onclick = () => {
              ((l.idle = +t.dataset.idle), m(), F(), re(() => Be(e)));
            }),
        ),
        e.querySelectorAll("[data-sleep]").forEach(
          (l) =>
            (l.onclick = () => {
              (setSleep(+l.dataset.sleep),
                +l.dataset.sleep &&
                  ($(), y("Sound will fade out in " + l.textContent)),
                re(() => Be(e)));
            }),
        ),
        offlineOk &&
          ((a("#offSave").onclick = offlineSave),
          offline.busy || offlineCheck()),
        (a("#bgPick").onclick = () => a("#bgFile").click()),
        U &&
          (a("#bgClear").onclick = () => {
            (Ne(), re(() => Be(e)));
          }),
        (a("#resetAll").onclick = () => {
          if (confirm("Reset all settings, mixes and tasks on this device?")) {
            try {
              localStorage.removeItem(s);
            } catch (e) {}
            location.reload();
          }
        }),
        e.querySelectorAll("input[type=range]").forEach(ce));
    }
    a("#sleepChip").onclick = () => oe("settings");
    let De = null;
    function Ne(e) {
      const t = a("#bgv"),
        l = a("#bgi");
      (t.pause(),
        t.removeAttribute("src"),
        t.classList.remove("on"),
        l.removeAttribute("src"),
        l.classList.remove("on"),
        De && URL.revokeObjectURL(De),
        (De = null),
        e || ((U = !1), i.classList.remove("own-bg")));
    }
    ((a("#bgFile").onchange = (e) => {
      const t = e.target.files[0];
      if (t) {
        if ((Ne(!0), (De = URL.createObjectURL(t)), /^video\//.test(t.type))) {
          const e = a("#bgv");
          ((e.src = De), e.classList.add("on"), e.play().catch(() => {}));
        } else {
          const e = a("#bgi");
          ((e.src = De), e.classList.add("on"));
        }
        ((U = !0),
          i.classList.add("own-bg"),
          (e.target.value = ""),
          "settings" === ae && ie());
      }
    }),
      (a("#playBtn").onclick = Z),
      (a("#prevScene").onclick = () => Q(-1)),
      (a("#nextScene").onclick = () => Q(1)),
      (a("#sceneName").onclick = () => oe("scenes")),
      l("[data-panel]").forEach((e) => (e.onclick = () => oe(e.dataset.panel))),
      (a("#closePanel").onclick = ne),
      (a("#scrim").onclick = ne),
      (a("#zenBtn").onclick = () => V(!0)));
    // Release note, shown once per browser. Keys stay inside it, away from the app's shortcuts.
    try {
      if ("2.0" !== localStorage.getItem("earmuff-new")) {
        localStorage.setItem("earmuff-new", "2.0");
        const d = a("#whatsNew");
        d.onkeydown = (e) => e.stopPropagation();
        d.showModal();
      }
    } catch (e) {} // storage blocked: skip it rather than show it on every visit
    const Fe = !(
      !document.documentElement.requestFullscreen &&
      !document.documentElement.webkitRequestFullscreen
    );
    function Ve() {
      const e = document;
      e.fullscreenElement || e.webkitFullscreenElement
        ? (e.exitFullscreen || e.webkitExitFullscreen).call(e)
        : (
            e.documentElement.requestFullscreen ||
            e.documentElement.webkitRequestFullscreen
          ).call(e.documentElement);
    }
    (Fe || (a("#fsBtn").style.display = "none"),
      (a("#fsBtn").onclick = Ve),
      document.addEventListener("fullscreenchange", () => {
        a("#fsBtn").innerHTML = o(
          document.fullscreenElement ? "compress" : "expand",
        );
      }),
      addEventListener("keydown", (e) => {
        if ("Escape" === e.key)
          return (
            document.activeElement &&
              document.activeElement.blur &&
              document.activeElement.blur(),
            void (ae ? ne() : V(!1))
          );
        if (
          e.target.matches(
            "input:not([type=range]):not([type=checkbox]),textarea",
          ) ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey
        )
          return;
        const a = e.key.toLowerCase();
        if (" " !== a || e.target.matches("button,[role=button]"))
          if ("arrowright" !== a || e.target.matches("input[type=range]"))
            if ("arrowleft" !== a || e.target.matches("input[type=range]")) {
              if ("s" === a) oe("sounds");
              else if ("m" === a) oe("music");
              else if ("t" === a) oe("focus");
              else if ("g" === a) oe("scenes");
              else if ("," === a) oe("settings");
              else if ("h" === a) V();
              else if ("f" === a && Fe) Ve();
              else if ("escape" === a) ae ? ne() : V(!1);
              else if (/^[1-9]$/.test(a) && Y) {
                const e = he[+a - 1];
                e && (mixApply(e), y(e.n));
              }
            } else Q(-1);
          else Q(1);
        else (e.preventDefault(), Z());
      }),
      addEventListener("keydown", (e) => {
        e.target.matches(
          "input:not([type=range]):not([type=checkbox]),textarea",
        ) ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          ("/" === e.key
            ? (e.preventDefault(),
              "search" === ae ? a("#q").focus() : oe("search"))
            : "?" === e.key &&
              (e.preventDefault(),
              "settings" !== ae && oe("settings"),
              a("#kbdSec").scrollIntoView({ block: "start" })));
      }),
      document.addEventListener("visibilitychange", () => {
        document.hidden || (D(), Le());
      }));
    const sharedOnLoad = shareParse(location.hash),
      Ge =
        document.documentElement.dataset.scene ||
        new URLSearchParams(location.search).get("scene"),
      Qe = Ge && e.SCENES.find((e) => e.id === Ge);
    if (
      (Qe &&
        ((h.scene = Qe.id),
        (h.mix = Object.assign({}, Qe.sounds)),
        (h.modes = Object.assign({}, Qe.modes))),
      sharedOnLoad && shareTake(sharedOnLoad),
      I(),
      q(h.scene, { instant: !0 }),
      K(),
      D(),
      setInterval(D, 5e3),
      h.timer.endsAt > Date.now()
        ? ((Te.running = !0), Oe())
        : h.timer.endsAt &&
          ((h.timer.endsAt = 0), (h.timer.left = Re(h.timer.mode))),
      Le(),
      Qe)
    ) {
      const e = document.documentElement.dataset.line,
        l = Object.keys(Qe.sounds)
          .filter((e) => t.BY[e].n !== Qe.name)
          .slice(0, 2)
          .map((e) => t.BY[e].n.toLowerCase());
      a("#introText").textContent =
        (h.visited ? "Welcome back to " : "Welcome to ") +
        Qe.name.toLowerCase() +
        ". " +
        (e
          ? e + ", with sound to match."
          : l[0].charAt(0).toUpperCase() +
            l[0].slice(1) +
            (l[1] ? " and " + l[1] : "") +
            " are ready when you are.");
    } else
      h.visited &&
        ((a("#introText").textContent =
          "Welcome back. " + w.name + " and your last mix are ready."),
        (a("#startBtn span").textContent = "Resume"));
    sharedOnLoad && shareIntro();
    const Ke = a("#about");
    if (Ke) {
      const e = (e) => {
        (Ke.classList.toggle("on", e),
          Ke.setAttribute("aria-hidden", String(!e)),
          e && (Ke.querySelector(".about-card").scrollTop = 0));
      };
      (document.addEventListener("click", (t) => {
        // About card (#about hash) and start-up.
        t.target.closest("[data-about]") && (t.preventDefault(), ne(), e(!0));
      }),
        (Ke.querySelector(".about-close").onclick = () => e(!1)),
        (Ke.onclick = (t) => {
          t.target === Ke && e(!1);
        }),
        addEventListener("keydown", (t) => {
          "Escape" === t.key && e(!1);
        }),
        "#about" === location.hash && e(!0));
    }
    ((a("#startBtn").onclick = ee),
      requestAnimationFrame((e) => {
        ((M = e), requestAnimationFrame(L));
      }),
      setTimeout(() => {
        (H(w), te());
      }, 1500),
      (window.QHAPP = {
        st: h,
        setScene: q,
        openPanel: oe,
        closePanel: ne,
        applySettings: K, // re-applies h.set (tests change the clock this way)
        begin: ee,
        A: t,
        step: Q,
        get scene() {
          return w;
        },
        get size() {
          return [k, x, C];
        },
      }));
  })());
