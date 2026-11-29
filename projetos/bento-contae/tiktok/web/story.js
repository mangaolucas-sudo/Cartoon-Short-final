// "POV: você só ia dobrar os cem reais" — Bento Contaê, TikTok cut. Timed to voice.mp3 (90.51 s, 2715 frames @30).
import { M, camFromKeys, idle, blinkAt, walk, q, clamp, lerp, ramp } from './motion.js';
import { WORDS } from './words.js';
export const FPS = 30, TOTAL = 2715, IX = 200, HX = -200, SPLIT = 10000;
// 2D-only spans (phone ad, freeze, pie, grid, call) are composited in post; their 3D frames are single background plates.
export const SHOTS = [
  { id: 'hook', a: 0, b: 92, light: 'night' },
  { id: 'spoiler', a: 93, b: 171, light: 'night' },
  { id: 'broke', a: 172, b: 278, light: 'home' },
  { id: 'adbg', a: 279, b: 369, light: 'home' },
  { id: 'tin', a: 370, b: 432, light: 'home' },
  { id: 'cida', a: 433, b: 502, light: 'home' },
  { id: 'kiss', a: 503, b: 568, light: 'home' },
  { id: 'king', a: 569, b: 643, light: 'night' },
  { id: 'free', a: 644, b: 719, light: 'neon' },
  { id: 'spin', a: 720, b: 747, light: 'neon' },
  { id: 'first', a: 748, b: 779, light: 'neon' },
  { id: 'genius', a: 780, b: 826, light: 'neon' },
  { id: 'again', a: 827, b: 879, light: 'neon' },
  { id: 'pause', a: 880, b: 991, light: 'neon' },
  { id: 'pockets', a: 992, b: 1130, light: 'neon' },
  { id: 'zero', a: 1131, b: 1200, light: 'neon' },
  { id: 'pie', a: 1201, b: 1329, light: 'neon' },
  { id: 'snap', a: 1330, b: 1401, light: 'night' },
  { id: 'grid', a: 1402, b: 1662, light: 'neon' },
  { id: 'count', a: 1663, b: 1782, light: 'desk' },
  { id: 'ze200', a: 1783, b: 1854, light: 'neon' },
  { id: 'call', a: 1855, b: 1916, light: 'neon' },
  { id: 'onemore', a: 1917, b: 1978, light: 'neon' },
  { id: 'l1', a: 1979, b: 2015, light: 'neon' }, { id: 'l2', a: 2016, b: 2055, light: 'neon' }, { id: 'l3', a: 2056, b: 2100, light: 'neon' },
  { id: 'pat', a: 2101, b: 2183, light: 'neon' },
  { id: 'home', a: 2184, b: 2275, light: 'homeN' },
  { id: 'tin2', a: 2276, b: 2331, light: 'homeN' },
  { id: 'time', a: 2332, b: 2423, light: 'night' }, { id: 'time2', a: 2424, b: 2505, light: 'night' },
  { id: 'split1', a: 2506, b: 2636, light: 'night' },
  { id: 'tag', a: 2637, b: 2714, light: 'neon' },
  { id: 'split2', a: SPLIT + 2506, b: SPLIT + 2636, light: 'neon' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[0];
const smooth = M.smooth;

export const LIGHTS = {
  night: { az: -90, el: 38, sky: '#5a4aa0', ground: '#1a1424', hemi: 1.25, sun: '#e2b6ff', sunI: 1.5, fog: '#1d1636', fogNear: 30, fogFar: 170,
    skyTop: '#07061a', skyHor: '#40205e', sat: 1.12, vig: 0.3, shadowExt: 14, rim: '#e08cff', rimK: 0.8 },
  neon: { az: 120, el: 62, sky: '#9a6ad0', ground: '#3a1838', hemi: 1.3, sun: '#ffe0f2', sunI: 1.7, fog: '#2a0f33', fogNear: 14, fogFar: 70,
    skyTop: '#1a0820', skyHor: '#2a0f33', sat: 1.12, vig: 0.28, shadowExt: 9, rim: '#ff6ad5', rimK: 0.75 },
  desk: { az: 90, el: 55, sky: '#7a4ab8', ground: '#2a1030', hemi: 1.05, sun: '#ffd6f0', sunI: 1.3, fog: '#22092b', fogNear: 10, fogFar: 50,
    skyTop: '#1a0820', skyHor: '#2a0f33', sat: 1.15, vig: 0.34, shadowExt: 6, rim: '#b45cff', rimK: 0.95 },
  home: { az: 60, el: 50, sky: '#ffe6b8', ground: '#8a5a3a', hemi: 1.15, sun: '#ffd89a', sunI: 1.6, fog: '#f3d79a', fogNear: 20, fogFar: 60,
    skyTop: '#f3d79a', skyHor: '#f3d79a', sat: 1.08, vig: 0.26, shadowExt: 7, rim: '#ffd36a', rimK: 0.7, gain: '#fff4e0' },
  homeN: { az: 60, el: 50, sky: '#8a86c8', ground: '#4a3a3a', hemi: 0.95, sun: '#ffd89a', sunI: 1.2, fog: '#3a3050', fogNear: 20, fogFar: 60,
    skyTop: '#3a3050', skyHor: '#3a3050', sat: 1.05, vig: 0.34, shadowExt: 7, rim: '#ffcf6a', rimK: 0.7, gain: '#dcd8ff' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const TINT = { night: '#ddd4f2', neon: '#f4e2f2', desk: '#eedaf4', home: '#fff4e2', homeN: '#d8d4f0' };

const Z = (x, y, z) => [IX + x, y, z], Hm = (x, y, z) => [HX + x, y, z];
const ZE = Z(0.9, 0, -0.95);
const CAMS = {
  hook: [{ f: 0, pos: [0.0, 1.5, 3.4], look: [0, 1.4, 1.5], fov: 34 }, { f: 92, pos: [0.0, 1.5, 3.0], look: [0, 1.45, 1.5], fov: 32 }],
  spoiler: [{ f: 93, pos: [0.3, 1.55, 4.6], look: [0.15, 1.42, 1.2], fov: 34 }, { f: 171, pos: [0.25, 1.55, 4.2], look: [0.15, 1.45, 1.2], fov: 32 }],
  broke: [{ f: 172, pos: Hm(-1.2, 1.45, 1.2), look: Hm(-1.6, 1.0, -3.0), fov: 42 }, { f: 278, pos: Hm(-1.3, 1.4, 0.6), look: Hm(-1.6, 1.05, -3.0), fov: 40 }],
  adbg: [{ f: 279, pos: Hm(-1.3, 1.4, 0.6), look: Hm(-1.6, 1.05, -3.0), fov: 40 }],
  tin: [{ f: 370, pos: Hm(1.5, 1.55, 0.2), look: Hm(2.4, 1.3, -3.2), fov: 40 }, { f: 432, pos: Hm(1.7, 1.55, -0.3), look: Hm(2.4, 1.32, -3.2), fov: 38 }],
  cida: [{ f: 433, pos: Hm(3.3, 1.5, -0.4), look: Hm(4.4, 1.35, -3.2), fov: 36 }, { f: 502, pos: Hm(3.5, 1.5, -0.9), look: Hm(4.4, 1.38, -3.2), fov: 33 }],
  kiss: [{ f: 503, pos: Hm(3.4, 1.5, -0.3), look: Hm(3.9, 1.35, -3.1), fov: 38 }, { f: 568, pos: Hm(2.6, 1.5, -0.4), look: Hm(3.4, 1.3, -3.1), fov: 40 }],
  king: [{ f: 569, pos: [1.5, 1.5, 0.6], look: [0.2, 1.4, -6.0], fov: 40 }, { f: 643, pos: [1.1, 1.5, -1.0], look: [0.0, 1.4, -6.4], fov: 38 }],
  free: [{ f: 644, pos: Z(0.6, 1.5, 2.2), look: Z(0.8, 1.3, -0.9), fov: 38 }, { f: 719, pos: Z(0.7, 1.5, 1.8), look: Z(0.85, 1.35, -0.9), fov: 36 }],
  spin: [{ f: 720, pos: Z(-1.25, 3.4, 0.6), look: Z(-1.25, 0.82, 0), fov: 40, roll: -8 }, { f: 747, pos: Z(-1.2, 3.0, 0.45), look: Z(-1.25, 0.82, 0), fov: 38, roll: 4 }],
  first: [{ f: 748, pos: Z(0.7, 1.55, 3.2), look: Z(0.7, 1.2, -0.8), fov: 42 }, { f: 779, pos: Z(0.8, 1.5, 2.9), look: Z(0.8, 1.25, -0.8), fov: 40 }],
  genius: [{ f: 780, pos: Z(0.9, 1.4, 2.6), look: Z(0.9, 1.2, -0.9), fov: 40, roll: -3 }, { f: 826, pos: Z(0.95, 1.4, 2.3), look: Z(0.9, 1.25, -0.9), fov: 38, roll: 3 }],
  again: [{ f: 827, pos: Z(0.93, 1.4, 1.1), look: Z(0.93, 1.12, -0.7), fov: 40 }, { f: 879, pos: Z(0.93, 1.4, 0.9), look: Z(0.93, 1.12, -0.7), fov: 38 }],
  pause: [{ f: 880, pos: Z(0.93, 1.4, 0.9), look: Z(0.93, 1.12, -0.7), fov: 38 }],
  pockets: [{ f: 992, pos: Z(-1.25, 2.9, 0.2), look: Z(-1.25, 0.82, 0), fov: 38, roll: 0 }, { f: 1130, pos: Z(-1.25, 2.6, 0.15), look: Z(-1.25, 0.82, 0), fov: 36, roll: 6 }],
  zero: [{ f: 1131, pos: Z(-1.6, 1.5, 1.6), look: Z(-1.6, 1.5, -1.0), fov: 31 }, { f: 1200, pos: Z(-1.6, 1.52, 1.1), look: Z(-1.6, 1.5, -1.0), fov: 29 }],
  pie: [{ f: 1201, pos: Z(-1.25, 2.6, 0.15), look: Z(-1.25, 0.82, 0), fov: 36, roll: 6 }],
  snap: [{ f: 1330, pos: [0.15, 1.5, 4.6], look: [0, 1.35, 1.5], fov: 32 }, { f: 1401, pos: [0, 1.5, 4.1], look: [0, 1.38, 1.5], fov: 31 }],
  grid: [{ f: 1402, pos: Z(-1.5, 9.5, 9.5), look: Z(0, 0, -1.0), fov: 52 }],
  count: [{ f: 1663, pos: Z(9.5, 2.0, -4.6), look: Z(9.1, 1.25, -8.6), fov: 40 }, { f: 1782, pos: Z(9.2, 1.9, -5.2), look: Z(9.1, 1.3, -8.6), fov: 36 }],
  ze200: [{ f: 1783, pos: Z(0.9, 1.5, 1.6), look: Z(0.9, 1.4, -0.95), fov: 32 }, { f: 1854, pos: Z(0.9, 1.5, 1.35), look: Z(0.9, 1.42, -0.95), fov: 31 }],
  call: [{ f: 1855, pos: Z(0.9, 1.5, 1.35), look: Z(0.9, 1.42, -0.95), fov: 31 }],
  onemore: [{ f: 1917, pos: Z(1.3, 1.5, 1.3), look: Z(0.9, 1.45, -0.95), fov: 30 }, { f: 1950, pos: Z(1.2, 1.5, 1.2), look: Z(0.9, 1.45, -0.95), fov: 29 },
    { f: 1960, pos: Z(0.4, 1.45, 1.4), look: Z(-1.25, 0.9, 0), fov: 34, ease: 'easeOut' }, { f: 1978, pos: Z(0.3, 1.4, 1.3), look: Z(-1.25, 0.9, 0), fov: 32 }],
  l1: [{ f: 1979, pos: Z(0.2, 1.45, 1.4), look: Z(0.9, 1.4, -0.95), fov: 30, roll: -5 }, { f: 2015, pos: Z(0.25, 1.45, 1.2), look: Z(0.9, 1.4, -0.95), fov: 28, roll: -6 }],
  l2: [{ f: 2016, pos: Z(1.7, 1.55, 1.3), look: Z(0.9, 1.42, -0.95), fov: 28, roll: 6 }, { f: 2055, pos: Z(1.6, 1.55, 1.15), look: Z(0.9, 1.42, -0.95), fov: 26, roll: 8 }],
  l3: [{ f: 2056, pos: Z(0.9, 1.0, 1.4), look: Z(0.9, 1.45, -0.95), fov: 32, roll: -3 }, { f: 2100, pos: Z(0.9, 1.0, 1.05), look: Z(0.9, 1.45, -0.95), fov: 27, roll: -6 }],
  pat: [{ f: 2101, pos: Z(2.0, 1.0, 2.8), look: Z(2.0, 0.85, -0.4), fov: 40 }, { f: 2183, pos: Z(2.0, 0.95, 2.4), look: Z(2.0, 0.8, -0.4), fov: 38 }],
  home: [{ f: 2184, pos: Hm(2.2, 1.6, 1.6), look: Hm(3.6, 1.2, -3.0), fov: 40 }, { f: 2275, pos: Hm(2.6, 1.55, 1.0), look: Hm(3.4, 1.2, -3.0), fov: 37 }],
  tin2: [{ f: 2276, pos: Hm(3.2, 1.5, -0.6), look: Hm(3.7, 1.42, -2.9), fov: 30 }, { f: 2331, pos: Hm(3.3, 1.5, -1.0), look: Hm(3.7, 1.45, -2.9), fov: 28 }],
  time: [{ f: 2332, pos: [0.25, 1.5, 4.7], look: [0, 1.35, 1.5], fov: 31 }, { f: 2423, pos: [0.1, 1.5, 4.2], look: [0, 1.38, 1.5], fov: 30 }],
  time2: [{ f: 2424, pos: [-0.35, 1.52, 3.7], look: [0, 1.45, 1.5], fov: 30 }, { f: 2475, pos: [-0.3, 1.52, 3.55], look: [0, 1.45, 1.5], fov: 29.5 },
    { f: 2487, pos: [-0.15, 1.5, 3.2], look: [0, 1.46, 1.5], fov: 28, ease: 'easeOut' }, { f: 2505, pos: [-0.12, 1.5, 3.15], look: [0, 1.46, 1.5], fov: 27.5 }],
  split1: [{ f: 2506, pos: [0.0, 1.35, -0.3], look: [0.4, 1.15, -4.8], fov: 46 }, { f: 2636, pos: [1.2, 1.35, -0.5], look: [1.5, 1.15, -4.8], fov: 44 }],
  split2: [{ f: SPLIT + 2506, pos: Z(0.9, 1.4, 1.5), look: Z(0.9, 1.25, -0.95), fov: 40 }, { f: SPLIT + 2636, pos: Z(0.9, 1.4, 1.2), look: Z(0.9, 1.3, -0.95), fov: 37 }],
  tag: [{ f: 2637, pos: Z(0.9, 1.5, 1.7), look: Z(0.9, 1.38, -0.95), fov: 32 }, { f: 2714, pos: Z(0.9, 1.5, 1.4), look: Z(0.9, 1.4, -0.95), fov: 31 }],
};
const KICKS = [{ f: 755, a: 0.05 }, { f: 2104, a: 0.04 }, { f: 2485, a: 0.035 }, { f: 1979, a: 0.03 }, { f: 2016, a: 0.04 }, { f: 2056, a: 0.05 }, { f: 2276, a: 0.03 }];
export const camAt = (f) => {
  const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS, creep: 0 });
  c.flash = 0;
  if (S.id === 'broke' && f < 178) c.flash = 0.8 * (1 - (f - 172) / 6);   // flashback
  if (S.id === 'king' && f < 574) c.flash = 0.6 * (1 - (f - 569) / 5);
  return c;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), C = camAt(f), at = (p, c) => ({ focus: dist(C.pos, p), cinf: c });
  switch (S.id) {
    case 'hook': return at([0, 1.45, 1.5], 13);
    case 'spoiler': return at([0, 1.45, 1.5], 9);
    case 'broke': case 'adbg': return at(Hm(-1.6, 0.9, -2.9), 9);
    case 'tin': return at(Hm(2.4, 1.4, -2.9), 10);
    case 'cida': case 'kiss': return at(Hm(4.2, 1.4, -3.0), 9);
    case 'king': return at([0.3, 1.4, -5.6], 7);
    case 'free': case 'first': case 'genius': return at(Z(0.9, 1.4, -0.95), 7);
    case 'again': case 'pause': return at(Z(0.93, 1.0, -0.6), 9);
    case 'spin': case 'pockets': case 'pie': return at(Z(-1.25, 0.82, 0), 7);
    case 'zero': return at(Z(-1.6, 1.5, -1.0), 13);
    case 'snap': case 'time': case 'time2': return at([0, 1.48, 1.5], 13);
    case 'count': return at(Z(9, 1.4, -8.7), 10);
    case 'ze200': case 'call': case 'l1': case 'l2': case 'l3': case 'tag': case 'split2': return at(Z(0.9, 1.45, -0.95), 12);
    case 'onemore': { const t = smooth(ramp(f, 1950, 1962)); return { focus: lerp(dist(C.pos, Z(0.9, 1.45, -0.95)), dist(C.pos, Z(-1.25, 0.85, 0)), t), cinf: 12 }; }
    case 'pat': return at(Z(2.0, 0.8, -0.4), 9);
    case 'home': return at(Hm(3.4, 1.3, -2.8), 7);
    case 'tin2': return at(Hm(3.7, 1.45, -2.9), 12);
    case 'split1': return at([C.look[0], 1.3, -4.8], 8);
  }
  return { focus: 10, cinf: 0 };
};

export const worldAt = (f) => {
  const S = shotAt(f), W = { stack: 0, pile: 0 };
  if (S.id === 'spin') { const t = ramp(f, 720, 747); W.wheel = t * 9 + 1; W.ball = -t * 14; }
  if (S.id === 'pockets' || S.id === 'pie') { W.wheel = 1.2 + (Math.min(f, 1130) - 992) * 0.006; W.ballLock = f >= 1085; W.zeroGlow = f >= 1088 && ((f >> 2) % 2 === 0 || f > 1100); }
  if (S.id === 'zero') { W.wheel = 2.0 + (f - 1131) * 0.004; W.ballLock = true; W.zeroGlow = (f >> 2) % 2 === 0; }
  if (S.id === 'onemore' || S.id === 'l1' || S.id === 'l2' || S.id === 'l3') W.wheel = f * 0.18;
  if (S.id === 'first' || S.id === 'genius') W.pile = 3;
  if (S.id === 'again' || S.id === 'pause') W.pile = Math.min(24, 3 + Math.floor(clamp((Math.min(f, 879) - 830) / 45) * 21));
  if (S.id === 'ze200' || S.id === 'call' || S.id === 'onemore') W.pile = 24;
  if (S.id === 'l1') W.pile = 15; if (S.id === 'l2') W.pile = 7; if (S.id === 'l3') W.pile = f < 2080 ? 2 : 0;
  if (S.id === 'split2') W.pile = 12;
  if (S.id === 'count') W.stack = smooth(ramp(f, 1675, 1760));
  if (S.id === 'tin') W.cab = smooth(ramp(f, 372, 386));
  if (S.id === 'tin') W.tin = f < 392;
  if (S.id === 'tin2' || S.id === 'home' || S.id === 'cida' || S.id === 'kiss' || S.id === 'broke' || S.id === 'adbg') W.tin = S.id !== 'tin2' && S.id !== 'home';
  return W;
};

const talking = (f, who) => { for (const [, a, b, k] of WORDS) if (k === who && f >= a && f < b) return ((f - a) % 6) < 3; return false; };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.bean(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const life = (f, seed) => { const I = idle(f, seed); return { bob: q(I.bob, 3), tilt: q(I.tilt, 0), headTilt: q(I.headTilt, 0) }; };
const sh = (f) => q((f % 12) / 12, 2);

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], tint = TINT[S.light];
  const mk = (who, seed) => (o, pos, ex = {}) => out.push(R(T, who, { seed, blink: blinkAt(f, seed), ...life(f, seed), ...o }, pos, { tint, ...ex }));
  const ze = mk('ze', 4), casa = mk('casa', 9), bento = mk('bento', 2), cida = mk('cida', 6);
  const extra = (k, seed, o, pos, ex = {}) => out.push(R(T, k, { seed, blink: blinkAt(f, seed), ...life(f, seed), ...o }, pos, { tint, ...ex }));
  const o_ = (who, e) => e + (talking(f, who) ? '_o' : '');
  const zt = (e) => o_('ze', e), bt = (e) => o_('bento', e), ct = (e) => o_('cida', e);
  const table = (zeO, ex = {}) => { ze(zeO, ZE, ex); extra('c3', 51, { expr: 'neutral', look: 0.6 }, Z(0.0, 0, -0.95)); extra('c6', 52, { expr: 'smile', look: -0.6 }, Z(1.75, 0, -1.0)); };
  switch (S.id) {
    case 'hook': ze({ expr: zt('excited'), L: 'hang', R: 'hold', propR: 'phone', shimmer: sh(f) }, [0, 0, 1.5]); break;
    case 'spoiler': {
      const k = M.back(ramp(f, 93, 104));
      ze({ expr: 'excited', L: 'hang', R: 'hold', propR: 'phone', shimmer: sh(f), facing: -1 }, [-0.35, 0, 1.5]);
      bento({ expr: bt('sly'), L: 'cross', R: 'cross', facing: -1 }, [lerp(1.6, 0.55, k), 0, 0.9], { sx: q(lerp(0.85, 1, k), 2) });
      break;
    }
    case 'broke': case 'adbg': {
      const open = f >= 192;
      ze({ expr: S.id === 'adbg' ? 'excited' : f >= 200 ? 'sad' : 'neutral', sit: 1, L: 'hold', R: 'hold', propR: S.id === 'adbg' ? 'phone' : 'wallet', facing: 0 }, Hm(-1.6, 0.45, -2.95), { ground: 0.45, sy: 1 });
      break;
    }
    case 'tin': {
      const took = f >= 392;
      ze({ expr: took ? 'excited' : 'whistle', L: took ? 'hold' : 'hang', R: took ? 'hold' : 'pull', propL: took ? 'notes' : null, propR: took ? 'tin' : null, facing: 1, shimmer: took ? sh(f) : 0 }, Hm(2.1, 0, -2.85));
      break;
    }
    case 'cida': {
      cida({ expr: ct('stern'), L: 'hip', R: 'hip', facing: -1 }, Hm(4.5, 0, -3.15));
      ze({ expr: 'whistle', L: 'hold', propL: 'notes', facing: 1 }, Hm(3.3, 0, -2.9), { lo: false });
      break;
    }
    case 'kiss': {
      const run = f >= 538, k = smooth(ramp(f, 510, 522)) * (1 - smooth(ramp(f, 532, 538)));
      cida({ expr: f > 520 && f < 545 ? 'happy' : 'stern', L: 'hip', R: 'hip', facing: -1 }, Hm(4.5, 0, -3.15));
      const x = run ? lerp(3.9, 1.0, smooth(ramp(f, 538, 568))) : lerp(3.4, 3.95, k), st = walk(f, 538, 3, 0.5).phase < 0.5 ? 0.25 : 0.75;
      ze({ expr: zt(run ? 'excited' : 'happy'), L: run ? 'cheer' : 'hold', propL: 'notes', R: 'hang', facing: run ? -1 : 1, step: run ? st : 0 }, Hm(x, 0, -2.95), { roll: q(k * 0.18 - (run ? 0.1 : 0), 2) });
      break;
    }
    case 'king': {
      const x = lerp(1.5, 0.45, smooth(ramp(f, 569, 640))), z = lerp(-3.0, -5.8, smooth(ramp(f, 569, 640))), st = walk(f, 569, 1.2, 0.6).phase < 0.5 ? 0.25 : 0.75;
      casa({ expr: 'grin', L: 'hang', R: 'pull', facing: 1 }, [-0.6, 0, -6.6]);
      ze({ expr: zt('excited'), L: 'hold', propL: 'notes', R: 'hang', step: st, shimmer: sh(f), facing: -1 }, [x, 0, z]);
      break;
    }
    case 'free': {
      const gave = f >= 676;
      extra('c3', 55, { expr: 'smile', L: 'hang', R: 'pull', propR: gave ? null : 'drink', facing: 1 }, Z(0.05, 0, -0.95));
      ze({ expr: zt(gave ? 'excited' : 'happy'), L: gave ? 'hold' : 'hang', propL: gave ? 'drink' : null, R: f > 695 ? 'hold' : 'hang', propR: f > 695 ? 'chip' : null, shimmer: gave ? sh(f) : 0 }, ZE);
      casa({ expr: 'sly', facing: 1 }, Z(-1.6, 0, -1.0));
      break;
    }
    case 'spin': break;
    case 'first': {
      const t = f - 750, air = t >= 5 && t < 20, land = t >= 20 && t < 30;
      const y = air ? Math.sin((t - 5) / 15 * Math.PI) * 0.45 : 0, sq = t >= 0 && t < 5 ? 0.88 : land ? 1 - 0.1 * Math.exp(-(t - 20) * 0.4) * Math.cos((t - 20) * 0.9) : air ? 1.06 : 1;
      table({ expr: zt('excited'), L: 'cheer', R: 'cheer', shimmer: sh(f) }, { sy: q(sq, 2), ground: 0 });
      out[0].y = q(y, 3);
      casa({ expr: 'sly', facing: 1 }, Z(-1.6, 0, -1.0));
      break;
    }
    case 'genius': {
      const b = Math.floor((f - 780) / 6) % 4, poses = [['cheer', 'hip'], ['hip', 'cheer'], ['point', 'hip'], ['hip', 'point']];
      ze({ expr: zt('grin'), L: poses[b][0], R: poses[b][1], shades: 1, tilt: q([-6, 6, -4, 4][b], 0) }, Z(0.9, b % 2 ? 0.04 : 0, -0.95), { ground: 0 });
      const cl = q(Math.abs(Math.sin(f * 0.9)), 1);
      extra('c3', 51, { expr: 'happy', L: 'clap', R: 'clap', clap: cl, look: 0.6 }, Z(0.0, 0, -0.95));
      extra('c6', 52, { expr: 'excited', L: 'clap', R: 'clap', clap: cl, look: -0.6 }, Z(1.75, 0, -1.0));
      break;
    }
    case 'again': case 'pause': table({ expr: zt('excited'), L: 'cheer', R: 'hold', shimmer: sh(Math.min(f, 879)) }); break;
    case 'pockets': case 'pie': case 'grid': break;
    case 'zero': {
      const hat = f >= 1138 && f < 1176, k = smooth(ramp(f, 1138, 1150)) * (1 - smooth(ramp(f, 1164, 1176)));
      casa({ expr: 'sly', R: hat ? 'hat' : 'hang', L: 'hang', hatTilt: q(-10 * k, 0), hatLift: q(0.5 * k, 2) }, Z(-1.6, 0, -1.0));
      break;
    }
    case 'snap': {
      const snapped = f >= 1336 && f < 1352;
      bento({ expr: bt(snapped ? 'wink' : 'happy'), L: 'hip', R: snapped ? 'up' : 'point' }, [0, 0, 1.5]);
      break;
    }
    case 'count': {
      const cnt = Math.floor((f - 1675) / 5);
      casa({ expr: f >= 1735 ? 'grin' : 'sly', L: 'hold', R: cnt % 2 ? 'hold' : 'pull', propL: 'notes' }, Z(9, 0, -8.7));
      break;
    }
    case 'ze200': case 'call': table({ expr: S.id === 'call' ? 'worried' : zt('happy'), L: 'hold', propL: 'notes', R: S.id === 'call' ? 'phoneEar' : 'hang', propR: S.id === 'call' ? 'phone' : null }); break;
    case 'onemore': table({ expr: f < 1950 ? zt('worried') : zt('excited'), L: 'hold', propL: 'notes', R: 'hang', shimmer: f >= 1950 ? sh(f) : 0, facing: f >= 1950 ? -1 : 0, look: f >= 1950 ? -0.8 : 0 }); break;
    case 'l1': table({ expr: zt('worried'), sweat: 1, L: 'hang', R: 'hang' }); break;
    case 'l2': table({ expr: zt('shock'), sweat: 1, L: 'cheek', R: 'cheek' }); break;
    case 'l3': table({ expr: zt('cry'), tears: 1, tear: q((f % 20) / 20, 1), L: 'cover', R: 'cover' }); break;
    case 'pat': {
      const pat = Math.floor((f - 2110) / 7) % 2;
      ze({ expr: 'cry', tears: 1, tear: q((f % 20) / 20, 1), sit: 1, L: 'cover', R: 'cover' }, Z(2.15, 0, -0.4));
      casa({ expr: zt('grin').replace('_o', ''), L: 'hang', R: f >= 2110 ? (pat ? 'pull' : 'hold') : 'hang', facing: 1 }, Z(1.3, 0, -0.6));
      break;
    }
    case 'home': {
      const x = lerp(4.6, 3.1, smooth(ramp(f, 2186, 2225))), hug = f >= 2232;
      ze({ expr: zt(hug ? 'cry' : 'sad'), tears: hug ? 1 : 0, L: hug ? 'hug' : 'hang', R: hug ? 'hug' : 'hang', step: f < 2225 ? (walk(f, 2186, 1, 0.6).phase < 0.5 ? 0.25 : 0.75) : 0, facing: -1 }, Hm(x, 0, -2.8), { tint: '#c9c4e8' });
      cida({ expr: hug ? 'happy' : 'worried', L: hug ? 'hug' : 'cheer', R: hug ? 'hug' : 'cheer', facing: 1 }, Hm(hug ? 2.65 : 2.4, 0, -2.85));
      break;
    }
    case 'tin2': cida({ expr: f > 2290 ? 'stern' : 'shock', L: 'hip', R: 'hold', propR: 'tin', facing: -1 }, Hm(3.7, 0, -2.9)); break;
    case 'time': case 'time2': bento({ expr: bt('serious'), L: 'cross', R: 'cross' }, [0, 0, 1.5]); break;
    case 'split1': {
      const x = lerp(0.2, 1.7, smooth(ramp(f, 2506, 2636))), w = walk(f, 2506, 1.0, 0.6).phase;
      ze({ expr: 'happy', L: 'hold', propL: 'notes', R: 'hang', step: w < 0.5 ? 0.25 : 0.75, facing: 1 }, [x, 0, -4.8]);
      cida({ expr: 'happy', step: w < 0.5 ? 0.75 : 0.25, facing: -1 }, [x + 0.95, 0, -4.9]);
      break;
    }
    case 'split2': ze({ expr: 'excited', L: 'hold', R: 'hold', propL: 'chip', propR: 'chip', shimmer: sh(f), sweat: 1 }, ZE); casa({ expr: 'sly', facing: 1 }, Z(-1.6, 0, -1.0)); break;
    case 'tag': ze({ expr: zt('nervous'), L: 'hang', R: 'scratch', sweat: 1 }, ZE); break;
  }
  return out;
};

const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const moth = (p, w) => { p.ell(300, 500, 18, 50, '#6a5a4a', 6); for (const s of [-1, 1]) p.ell(300 + s * 70, 470, 70, 40 * w + 8, '#a89a86', 6); p.stroke([[290, 452], [270, 410]], 4); p.stroke([[310, 452], [330, 410]], 4); };
const heart = (p) => p.poly([[300, 620], [190, 500], [200, 420], [260, 400], [300, 450], [340, 400], [400, 420], [410, 500]], '#ff5a7a', 12);
const crown = (p) => { p.poly([[180, 600], [180, 450], [240, 520], [300, 420], [360, 520], [420, 450], [420, 600]], '#f2c14e', 12); for (const x of [180, 300, 420]) p.ell(x, x === 300 ? 415 : 445, 18, 18, '#e2453c', 6); };
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id === 'broke' && f >= 198) { const t = (f - 198) / 40, w = Math.abs(Math.sin(f * 0.9)); out.push(FX('moth' + q(w, 1), (p) => moth(p, w), Hm(-1.5 + Math.sin(t * 3) * 0.3, 1.0 + t * 0.6, -2.7), 0.22)); }
  if (S.id === 'kiss' && f >= 520 && f < 545) { const t = (f - 520) / 25; out.push(FX('heart', heart, Hm(4.2, 1.85 + t * 0.4, -2.9), 0.25 + t * 0.1, { alpha: 1 - t * t })); }
  if (S.id === 'king') { const x = lerp(1.5, 0.45, smooth(ramp(f, 569, 640))), z = lerp(-3.0, -5.8, smooth(ramp(f, 569, 640))); out.push(FX('crown', crown, [x, 1.78 + Math.sin(f * 0.2) * 0.03, z + 0.05], 0.25)); }
  if (S.id === 'first' && f >= 755 && f < 773) { const t = q((f - 755) / 18, 2); out.push(FX('burst' + t, (p) => { p.g.translate(0, 100); T.fxBurst(p, t, '#fff3b0'); }, Z(0.9, 1.0, -1.05), 1.4, { order: 1 })); }
  if (S.id === 'genius') for (let i = 0; i < 3; i++) { const t = ((f - 780) / 30 + i / 3) % 1; out.push(FX('note' + i, (p) => T.fxNote(p, i, '#fff3b0'), Z(0.4 + i * 0.5, 1.6 + t * 0.6, -0.9), 0.25, { alpha: 1 - t })); }
  if (S.id === 'l3' && f >= 2080 && f < 2098) { const t = q((f - 2080) / 18, 2); out.push(FX('puff' + t, (p) => { p.g.translate(150, 600); T.fxPuff(p, t); }, Z(0.93, 0.75, -0.4), 0.45)); }
  return out;
};
