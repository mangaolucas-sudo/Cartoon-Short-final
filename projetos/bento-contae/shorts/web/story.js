// "Por que a casa SEMPRE ganha?" — Bento Contaê, YouTube Shorts cut. Timed to voice.mp3 (45.56 s, 1367 frames @30).
import { M, camFromKeys, idle, blinkAt, walk, q, clamp, lerp, ramp } from './motion.js';
import { WORDS } from './words.js';
export const FPS = 30, TOTAL = 1367, IX = 200, SPLIT = 10000;
export const SHOTS = [
  { id: 'exit', a: 0, b: 69, light: 'night' },
  { id: 'exit2', a: 70, b: 144, light: 'night' },
  { id: 'bento', a: 145, b: 220, light: 'night' },
  { id: 'queue', a: 221, b: 274, light: 'night' },
  { id: 'bet', a: 275, b: 335, light: 'neon' },
  { id: 'wheel', a: 336, b: 424, light: 'neon' },
  { id: 'casa', a: 425, b: 532, light: 'neon' },
  { id: 'win', a: 533, b: 596, light: 'neon' },
  { id: 'mA', a: 597, b: 614, light: 'neon' }, { id: 'mB', a: 615, b: 634, light: 'neon' }, { id: 'mC', a: 635, b: 650, light: 'neon' }, { id: 'mD', a: 651, b: 674, light: 'neon' },
  { id: 'aerial', a: 675, b: 766, light: 'neon' },
  { id: 'leave', a: 767, b: 834, light: 'night' },
  { id: 'back', a: 835, b: 876, light: 'night' },
  { id: 'fall', a: 877, b: 932, light: 'neon' },
  { id: 'count', a: 933, b: 1040, light: 'desk' },
  { id: 'serious', a: 1041, b: 1103, light: 'night' }, { id: 'serious2', a: 1104, b: 1153, light: 'night' },
  { id: 'split1', a: 1154, b: 1303, light: 'night' },
  { id: 'loop', a: 1304, b: 1366, light: 'night' },
  { id: 'split2', a: SPLIT + 1154, b: SPLIT + 1303, light: 'neon' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[0];
const smooth = M.smooth;

// ---------- lights ----------
export const LIGHTS = {
  night: { az: -90, el: 38, sky: '#5a4aa0', ground: '#1a1424', hemi: 1.25, sun: '#e2b6ff', sunI: 1.5, fog: '#1d1636', fogNear: 30, fogFar: 170,
    skyTop: '#07061a', skyHor: '#40205e', sat: 1.12, vig: 0.3, shadowExt: 14, rim: '#e08cff', rimK: 0.8 },
  neon: { az: 120, el: 62, sky: '#9a6ad0', ground: '#3a1838', hemi: 1.3, sun: '#ffe0f2', sunI: 1.7, fog: '#2a0f33', fogNear: 14, fogFar: 70,
    skyTop: '#1a0820', skyHor: '#2a0f33', sat: 1.12, vig: 0.28, shadowExt: 9, rim: '#ff6ad5', rimK: 0.75 },
  desk: { az: 90, el: 55, sky: '#7a4ab8', ground: '#2a1030', hemi: 1.05, sun: '#ffd6f0', sunI: 1.3, fog: '#22092b', fogNear: 10, fogFar: 50,
    skyTop: '#1a0820', skyHor: '#2a0f33', sat: 1.15, vig: 0.34, shadowExt: 6, rim: '#b45cff', rimK: 0.95 },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const TINT = { night: '#ddd4f2', neon: '#f4e2f2', desk: '#eedaf4' };

// ---------- cameras ----------
const Z = (x, y, z) => [IX + x, y, z];
const CAMS = {
  exit: [{ f: 0, pos: [0, 2.6, 12.5], look: [0, 2.2, -6], fov: 46 }, { f: 69, pos: [0, 2.2, 9.0], look: [0, 1.9, -6], fov: 44 }],
  exit2: [{ f: 70, pos: [2.6, 1.3, 3.4], look: [0.2, 1.25, -1.5], fov: 38 }, { f: 144, pos: [1.9, 1.35, 3.0], look: [-0.2, 1.3, -1.5], fov: 36 }],
  bento: [{ f: 145, pos: [0.15, 1.5, 4.6], look: [0, 1.35, 1.5], fov: 32 }, { f: 220, pos: [0, 1.5, 4.1], look: [0, 1.38, 1.5], fov: 31 }],
  queue: [{ f: 221, pos: [4.2, 1.6, -0.8], look: [1.0, 1.1, -6.6], fov: 44 }, { f: 274, pos: [3.7, 1.55, -1.2], look: [0.9, 1.1, -6.6], fov: 42 }],
  bet: [{ f: 275, pos: Z(0.93, 1.5, 0.85), look: Z(0.93, 0.95, -0.6), fov: 40 }, { f: 296, pos: Z(0.93, 1.48, 0.8), look: Z(0.93, 0.92, -0.55), fov: 39 },
    { f: 322, pos: Z(0.9, 1.42, 1.65), look: Z(0.9, 1.4, -0.95), fov: 30 }, { f: 335, pos: Z(0.9, 1.42, 1.5), look: Z(0.9, 1.42, -0.95), fov: 29 }],
  wheel: [{ f: 336, pos: Z(-1.25, 3.6, 0.6), look: Z(-1.25, 0.82, 0.0), fov: 40, roll: -8 }, { f: 424, pos: Z(-1.2, 2.9, 0.45), look: Z(-1.25, 0.82, -0.05), fov: 38, roll: 6 }],
  casa: [{ f: 425, pos: Z(-1.6, 1.5, 1.6), look: Z(-1.6, 1.5, -1.0), fov: 31 }, { f: 532, pos: Z(-1.6, 1.52, 1.05), look: Z(-1.6, 1.5, -1.0), fov: 29 }],
  win: [{ f: 533, pos: Z(0.7, 1.55, 3.2), look: Z(0.7, 1.2, -0.8), fov: 42 }, { f: 596, pos: Z(0.8, 1.5, 2.8), look: Z(0.8, 1.25, -0.8), fov: 40 }],
  mA: [{ f: 597, pos: Z(0.2, 1.45, 1.4), look: Z(0.9, 1.4, -0.95), fov: 30, roll: -4 }, { f: 614, pos: Z(0.25, 1.45, 1.2), look: Z(0.9, 1.4, -0.95), fov: 28, roll: -5 }],
  mB: [{ f: 615, pos: Z(1.7, 1.55, 1.3), look: Z(0.9, 1.42, -0.95), fov: 28, roll: 6 }, { f: 634, pos: Z(1.6, 1.55, 1.15), look: Z(0.9, 1.42, -0.95), fov: 26, roll: 7 }],
  mC: [{ f: 635, pos: Z(0.9, 1.0, 1.4), look: Z(0.9, 1.45, -0.95), fov: 32, roll: -3 }, { f: 650, pos: Z(0.9, 1.02, 1.25), look: Z(0.9, 1.45, -0.95), fov: 30, roll: -4 }],
  mD: [{ f: 651, pos: Z(0.9, 1.5, 1.8), look: Z(0.9, 1.42, -0.95), fov: 30 }, { f: 674, pos: Z(0.9, 1.48, 1.0), look: Z(0.9, 1.42, -0.95), fov: 26, roll: 4 }],
  aerial: [{ f: 675, pos: Z(-1.5, 9.5, 9.5), look: Z(0, 0, -1.0), fov: 52 }, { f: 766, pos: Z(1.5, 8.6, 8.4), look: Z(0, 0.2, -1.0), fov: 50 }],
  leave: [{ f: 767, pos: [-1.2, 1.45, 0.4], look: [-0.9, 1.15, -4.8], fov: 40 }, { f: 834, pos: [1.6, 1.45, 0.5], look: [1.7, 1.15, -4.8], fov: 38 }],
  back: [{ f: 835, pos: [1.8, 1.45, 0.5], look: [1.6, 1.15, -4.8], fov: 38 }, { f: 846, pos: [1.6, 1.45, 0.4], look: [1.1, 1.15, -4.8], fov: 40, ease: 'easeOut' },
    { f: 876, pos: [0.2, 1.7, 0.8], look: [-0.2, 1.3, -7.4], fov: 42 }],
  fall: [{ f: 877, pos: Z(2.3, 1.5, 3.2), look: Z(2.3, 1.15, -0.4), fov: 38 }, { f: 896, pos: Z(2.3, 1.2, 2.6), look: Z(2.3, 0.7, -0.4), fov: 36, ease: 'easeOut' },
    { f: 932, pos: Z(2.3, 1.1, 2.2), look: Z(2.3, 0.68, -0.4), fov: 34 }],
  count: [{ f: 933, pos: Z(9.5, 2.0, -4.6), look: Z(9.1, 1.25, -8.6), fov: 40 }, { f: 1040, pos: Z(9.2, 1.9, -5.2), look: Z(9.1, 1.3, -8.6), fov: 36 }],
  serious: [{ f: 1041, pos: [0.25, 1.5, 4.7], look: [0, 1.35, 1.5], fov: 31 }, { f: 1103, pos: [0.1, 1.5, 4.0], look: [0, 1.42, 1.5], fov: 30 }],
  serious2: [{ f: 1104, pos: [-0.35, 1.52, 3.7], look: [0, 1.45, 1.5], fov: 30 }, { f: 1124, pos: [-0.3, 1.52, 3.55], look: [0, 1.45, 1.5], fov: 29.5 },
    { f: 1134, pos: [-0.15, 1.5, 3.35], look: [0, 1.42, 1.5], fov: 28, ease: 'easeOut' }, { f: 1153, pos: [-0.12, 1.5, 3.3], look: [0, 1.42, 1.5], fov: 27.5 }],
  split1: [{ f: 1154, pos: [0.0, 1.35, -0.3], look: [0.4, 1.15, -4.8], fov: 46 }, { f: 1303, pos: [1.2, 1.35, -0.5], look: [1.5, 1.15, -4.8], fov: 44 }],
  split2: [{ f: SPLIT + 1154, pos: Z(0.9, 1.4, 1.5), look: Z(0.9, 1.25, -0.95), fov: 40 }, { f: SPLIT + 1303, pos: Z(0.9, 1.4, 1.2), look: Z(0.9, 1.3, -0.95), fov: 37 }],
  loop: [{ f: 1304, pos: [0, 2.0, 7.0], look: [0, 1.8, -6], fov: 42 }, { f: 1366, pos: [0, 2.6, 12.5], look: [0, 2.2, -6], fov: 46 }],
};
const KICKS = [{ f: 575, a: 0.05 }, { f: 835, a: 0.05 }, { f: 895, a: 0.06 }, { f: 1126, a: 0.035 }, { f: 1009, a: 0.03 }, { f: 615, a: 0.03 }, { f: 651, a: 0.03 }];
export const camAt = (f) => {
  const S = shotAt(f), c = camFromKeys(CAMS[S.id], f, { kicks: KICKS, creep: 0 });
  if (S.id === 'win' && f >= 575 && f < 590) { const k = (590 - f) / 15; c.look = [c.look[0] + Math.sin(f * 2.1) * 0.03 * k, c.look[1] + Math.cos(f * 2.7) * 0.03 * k, c.look[2]]; }
  c.flash = 0;
  if (S.id === 'back' && f < 838) c.flash = 0.35 * (1 - (f - 835) / 3);
  if (S.id === 'aerial') c.shadowAt = Z(0, 0, 0);
  return c;
};

// ---------- lens ----------
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), C = camAt(f);
  const at = (p, c) => ({ focus: dist(C.pos, p), cinf: c });
  switch (S.id) {
    case 'exit': return { focus: 10, cinf: 0 };
    case 'exit2': return at([0.9, 1.45, 0.4], 9);
    case 'bento': case 'serious': case 'serious2': return at([0, 1.48, 1.5], 13);
    case 'queue': return at([0.9, 1.4, -6.6], 7);
    case 'bet': { const t = smooth(ramp(f, 300, 322)); return { focus: lerp(dist(C.pos, Z(0.9, 0.8, -0.38)), dist(C.pos, Z(0.9, 1.45, -0.95)), t), cinf: 12 }; }
    case 'wheel': return at(Z(-1.25, 0.82, 0), 8);
    case 'casa': return at(Z(-1.6, 1.5, -1.0), 13);
    case 'win': return at(Z(0.9, 1.4, -0.95), 7);
    case 'mA': case 'mB': case 'mC': case 'mD': return at(Z(0.9, 1.45, -0.95), 13);
    case 'aerial': return { focus: 10, cinf: 0 };
    case 'leave': case 'back': case 'split1': return at([C.look[0], 1.3, -4.8], 8);
    case 'fall': return at(Z(2.3, 0.8, -0.4), 11);
    case 'count': return at(Z(9, 1.4, -8.7), 10);
    case 'split2': return at(Z(0.9, 1.4, -0.95), 10);
    case 'loop': return { focus: 10, cinf: 0 };
  }
  return { focus: 10, cinf: 0 };
};

// ---------- world state ----------
export const worldAt = (f) => {
  const S = shotAt(f), W = { stack: 0 };
  if (S.id === 'wheel') {
    const t = ramp(f, 336, 424), e = 1 - Math.pow(1 - t, 2);
    W.wheel = 2.2 * e * 6.283 + 0.4; W.ball = -3.4 * e * 6.283;
    W.ballR = f < 392 ? 0.5 : lerp(0.5, 0.4, smooth(ramp(f, 392, 404)));
    if (f >= 404) W.ballLock = true;
    W.zeroGlow = f >= 400 && ((f >> 2) % 2 === 0 || f > 414);
  }
  if (S.id === 'casa') { W.wheel = 2.2 * 6.283 + 0.4 + (f - 425) * 0.004; W.ballLock = true; W.zeroGlow = (f >> 2) % 2 === 0; }
  if (S.id === 'mA' || S.id === 'mC') { W.wheel = f * 0.2; }
  if (S.id === 'bet') { const t = clamp((f - 300) / 9); W.chip = f >= 300 ? [IX + 0.93, 1.12 - 0.31 * t * t, -0.4] : null; if (f > 309) W.chip = [IX + 0.93, 0.81, -0.4]; }
  if (S.id === 'win' || S.id === 'mD') W.chip = [IX + 0.93, 0.81, -0.4];
  if (S.id === 'count') W.stack = smooth(ramp(f, 945, 1032));
  return W;
};

// ---------- actors ----------
const talkAt = (f) => { for (const [, a, b] of WORDS) if (f >= a && f < b) return ((f - a) % 6) < 3; return false; };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.bean(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const life = (f, seed) => { const I = idle(f, seed); return { bob: q(I.bob, 3), tilt: q(I.tilt, 0), headTilt: q(I.headTilt, 0) }; };

// crowd walking out of the casino door (x spread grows as they leave), 63 crying / 37 laughing
const crowdOut = (T, f, out, tint, { dir = 1, maxZ = 6, lo = true, only = null } = {}) => {
  for (let i = 0; i < 100; i++) {
    const happy = rnd(i, 1) < 0.37, t0 = -150 + i * 2.6, sp = 1.25 + rnd(i, 2) * 0.5;
    const d = (f - t0) / 30 * sp; if (d < 0) continue;
    const z = dir > 0 ? -7.7 + d : 6 - d; if (dir > 0 && z > maxZ) continue; if (dir < 0 && z < -7.7) continue;
    const spread = 0.6 + clamp((z + 7.7) / 9) * 4.2, x = (rnd(i, 3) - 0.5) * 2 * spread;
    if (only && !only(x, z)) continue;
    const ph = walk(f, t0, sp, 0.7).phase, step = ph < 0.5 ? 0.25 : 0.75;
    const o = dir < 0 ? { seed: 5 + (i % 9), expr: 'happy', step, L: 'hang', R: 'hang' }
      : happy ? { seed: 5 + (i % 9), expr: 'excited', L: 'cheer', R: 'cheer', step } : { seed: 5 + (i % 9), expr: 'cry', tears: 1, step, L: i % 3 ? 'hang' : 'cover', R: i % 3 ? 'hang' : 'cover' };
    out.push(R(T, 'c' + (i % 16), o, [x, Math.abs(Math.sin(ph * Math.PI * 2)) * 0.04 + (happy && dir > 0 ? Math.abs(Math.sin(f * 0.35 + i)) * 0.12 : 0), z], { tint, lo, s: 0.95 + rnd(i, 4) * 0.12, ground: 0 }));
  }
};

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], tint = TINT[S.light];
  const ze = (o, pos, ex = {}) => out.push(R(T, 'ze', { seed: 4, blink: blinkAt(f, 4), ...life(f, 4), ...o }, pos, { tint, ...ex }));
  const casa = (o, pos, ex = {}) => out.push(R(T, 'casa', { seed: 9, blink: blinkAt(f, 9), ...life(f, 9), ...o }, pos, { tint, ...ex }));
  const bento = (o, pos, ex = {}) => out.push(R(T, 'bento', { seed: 2, blink: blinkAt(f, 2), ...life(f, 2), ...o }, pos, { tint, ...ex }));
  const cida = (o, pos, ex = {}) => out.push(R(T, 'cida', { seed: 6, blink: blinkAt(f, 6), ...life(f, 6), ...o }, pos, { tint, ...ex }));
  const extra = (k, seed, o, pos, ex = {}) => out.push(R(T, k, { seed, blink: blinkAt(f, seed), ...life(f, seed), ...o }, pos, { tint, ...ex }));
  const talk = talkAt(f);
  switch (S.id) {
    case 'exit': crowdOut(T, f, out, tint); break;
    case 'exit2': {
      crowdOut(T, f, out, tint, { only: (x, z) => z < -1.2 });
      extra('c4', 21, { expr: 'cry', tears: 1, tear: q((f % 20) / 20, 1), L: 'cover', R: 'cover', facing: 1 }, [0.9 + (f - 70) * 0.004, 0.0, 0.4]);
      const j = Math.abs(Math.sin((f - 70) * 0.16));
      extra('c1', 22, { expr: 'excited', L: 'cheer', R: 'cheer', facing: -1 }, [-0.9, q(j * 0.35, 2), -1.0], { ground: 0, sy: q(1 + (j > 0.9 ? 0.05 : j < 0.15 ? -0.06 : 0), 2) });
      extra('c7', 23, { expr: 'sad', L: 'hang', R: 'hang' }, [-0.1, 0, -2.4 + (f - 70) * 0.01]);
      break;
    }
    case 'bento': case 'serious': case 'serious2': {
      const ser = S.id !== 'bento';
      if (!ser) {
        const k = M.back(ramp(f, 145, 156));
        const wink = f >= 182 && f < 212;
        bento({ expr: (wink ? 'wink' : 'happy') + (talk && !wink ? '_o' : ''), L: f < 182 ? 'point' : 'hip', R: f >= 182 ? 'hip' : 'hang', facing: 0 }, [lerp(1.4, 0, k), 0, 1.5], { sx: q(lerp(0.8, 1, k), 2) });
      } else {
        const hard = f >= 1104;
        bento({ expr: 'serious' + (talk ? '_o' : ''), L: 'cross', R: 'cross', headTilt: hard ? 0 : q(2 * Math.sin(f * 0.05), 0) }, [0, 0, 1.5]);
      }
      for (let i = 0; i < 4; i++) extra('c' + (i * 3 + 2), 30 + i, { expr: i % 2 ? 'cry' : 'happy', tears: i % 2, step: ((f * 0.05 + i * 0.3) % 1) < 0.5 ? 0.25 : 0.75 }, [-4 + i * 2.4 + ((f * 0.02 + i) % 3), 0, -4 - i * 0.6], { lo: true });
      break;
    }
    case 'queue': {
      // A Casa hands a purple chip to each one; queue steps forward every 9 frames
      const k = (f - 221) / 9, n = Math.floor(k), ph = k - n;
      casa({ expr: 'sly', facing: 1, L: 'hang', R: ph < 0.6 ? 'pull' : 'hold', propR: ph < 0.5 ? 'chipP' : null, look: 0.6 }, [0, 0, -6.6]);
      for (let i = 0; i < 8; i++) {
        const slot = i - ph * (i === 0 ? 0 : 1), x = 0.85 + slot * 0.72;
        if (i === 0) {
          const g = smooth(clamp(ph * 1.6 - 0.5));
          extra('c' + ((n + i) % 16), 40 + n, { expr: g > 0 ? 'excited' : 'happy', L: g > 0 ? 'hold' : 'pull', propL: ph > 0.45 ? 'chipP' : null, facing: -1, step: g > 0 ? 0.25 : 0 }, [lerp(x, 0.3, g), 0, lerp(-6.6, -7.7, g)]);
        } else extra('c' + ((n + i) % 16), 40 + n + i, { expr: 'happy', facing: -1, look: -0.5 }, [x, 0, -6.6 + (i % 2) * 0.12]);
      }
      break;
    }
    case 'bet': {
      const has = f < 300;
      ze({ expr: f > 309 ? 'excited' : 'happy', L: 'hang', R: has ? 'hold' : 'pull', propR: has ? 'chip' : null, shimmer: f > 309 ? q((f % 12) / 12, 2) : 0, facing: 0 }, Z(0.9, 0, -0.95));
      extra('c3', 51, { expr: 'neutral', look: 0.6 }, Z(0.0, 0, -0.95));
      extra('c6', 52, { expr: 'smile', look: -0.6 }, Z(1.75, 0, -1.0));
      break;
    }
    case 'wheel': break;
    case 'casa': {
      const hat = f >= 432 && f < 470, k = smooth(ramp(f, 432, 446)) * (1 - smooth(ramp(f, 458, 470)));
      casa({ expr: f >= 493 ? 'grin' : 'sly', R: hat ? 'hat' : 'hang', L: 'hang', hatTilt: q(-10 * k, 0), hatLift: q(0.5 * k, 2), facing: 0 }, Z(-1.6, 0, -1.0));
      break;
    }
    case 'win': {
      const t = f - 568, anti = t >= 0 && t < 5, air = t >= 5 && t < 20, land = t >= 20 && t < 30;
      const y = air ? Math.sin((t - 5) / 15 * Math.PI) * 0.45 : 0, sq = anti ? 0.88 : land ? 1 - 0.1 * Math.exp(-(t - 20) * 0.4) * Math.cos((t - 20) * 0.9) : air ? 1.06 : 1;
      const won = f >= 575;
      ze({ expr: won ? 'excited' : 'worried', L: won ? 'cheer' : 'hang', R: won ? 'cheer' : 'hang', shimmer: won ? q((f % 12) / 12, 2) : 0 }, Z(0.9, q(y, 3), -0.95), { sy: q(sq, 2), ground: 0 });
      const cl = won ? q(Math.abs(Math.sin(f * 0.9)), 1) : 0;
      extra('c3', 51, { expr: won ? 'happy' : 'neutral', L: won ? 'clap' : 'hang', R: won ? 'clap' : 'hang', clap: cl, look: 0.6 }, Z(0.0, 0, -0.95));
      extra('c6', 52, { expr: won ? 'excited' : 'smile', L: won ? 'clap' : 'hang', R: won ? 'clap' : 'hang', clap: cl, look: -0.6 }, Z(1.75, 0, -1.0));
      casa({ expr: 'sly', facing: 1 }, Z(-1.6, 0, -1.0));
      break;
    }
    case 'mA': case 'mB': case 'mC': case 'mD': {
      const good = S.id === 'mA' || S.id === 'mC';
      ze({ expr: good ? 'excited' : 'worried', L: good ? 'cheer' : 'hang', R: good ? 'cheer' : 'hang', sweat: !good, shimmer: good ? 0.5 : 0 }, Z(0.9, good ? q(Math.abs(Math.sin((f - S.a) * 0.3)) * 0.06, 2) : 0, -0.95), { ground: 0 });
      extra('c3', 51, { expr: good ? 'happy' : 'sad', look: 0.6 }, Z(0.0, 0, -0.95));
      break;
    }
    case 'aerial': {
      const spots = [];
      for (const [tx, tz] of [[0, 0], [0, -5], [0, 5], [-6.5, -2.5], [6.5, -2.5]]) for (let k = 0; k < 8; k++) spots.push([tx - 1.4 + (k % 4) * 0.95, k < 4 ? tz - 1.0 : tz + 1.0]);
      spots.forEach(([x, z], i) => {
        const tf = 682 + rnd(i, 7) * 80, lost = rnd(i, 8) < 0.63 && f >= tf, k = lost ? clamp((f - tf) / 6) : 0;
        const o = lost ? { seed: 60 + i, expr: 'cry', sit: k > 0.5 ? 1 : 0, L: 'cover', R: 'cover' } : { seed: 60 + i, expr: f > 700 ? 'worried' : 'happy' };
        out.push(R(T, 'c' + (i % 16), o, Z(x, 0, z), { tint: lost ? '#8c8a9a' : tint, lo: true, sy: lost && k <= 0.5 ? 0.9 : 1 }));
      });
      break;
    }
    case 'leave': {
      const x = lerp(-1.6, 1.8, smooth(ramp(f, 767, 834))), w = walk(f, 767, 1.4, 0.6).phase, st = w < 0.5 ? 0.25 : 0.75;
      cida({ expr: 'stern' + (f % 12 < 6 && f < 800 ? '_o' : ''), L: 'pull', R: 'hang', step: st, facing: -1 }, [x + 0.6, 0, -4.8]);
      ze({ expr: 'happy', R: 'pull', L: 'hold', propL: 'notes', step: st === 0.25 ? 0.75 : 0.25, facing: 1 }, [x - 0.55, 0, -4.8]);
      for (let i = 0; i < 3; i++) extra('c' + (i * 5 + 1), 70 + i, { expr: 'cry', tears: 1 }, [-4.2 + i * 3.4, 0, -7.3], { lo: true });
      break;
    }
    case 'back': {
      const t = smooth(ramp(f, 838, 870)), zx = lerp(1.25, -0.3, t), zz = lerp(-4.8, -7.6, smooth(ramp(f, 846, 874)));
      const run = walk(f, 838, 3.2, 0.5).phase, st = run < 0.5 ? 0.25 : 0.75;
      cida({ expr: 'shock', L: f < 840 ? 'pull' : 'cheek', R: f < 840 ? 'hang' : 'cheek', facing: -1 }, [2.4, 0, -4.8]);
      ze({ expr: f < 840 ? 'happy' : 'excited', L: f < 840 ? 'hold' : 'cheer', R: 'cheer', propL: 'notes', step: f < 838 ? 0 : st, facing: -1, shimmer: 0.5 }, [zx, q(f >= 838 ? Math.abs(Math.sin(run * Math.PI * 2)) * 0.08 : 0, 2), zz], { ground: 0, roll: f >= 838 ? 0.12 : 0 });
      break;
    }
    case 'fall': {
      const down = f >= 888, k = clamp((f - 884) / 8);
      ze({ expr: down ? 'cry' : 'shock', tears: down ? 1 : 0, tear: q((f % 20) / 20, 1), sit: down ? 1 : 0, L: down ? 'cover' : 'hang', R: down ? 'cover' : 'hold', propR: !down ? 'chip' : null }, Z(2.3, 0, -0.4), { sy: down ? q(1 - 0.12 * Math.exp(-(f - 888) * 0.35), 2) : q(1 - 0.08 * k, 2) });
      casa({ expr: 'sly', facing: -1 }, Z(1.2, 0, -1.3));
      break;
    }
    case 'count': {
      const cnt = Math.floor((f - 945) / 5);
      casa({ expr: f >= 1009 ? 'grin' : 'sly', L: 'hold', R: cnt % 2 ? 'hold' : 'pull', propL: 'notes', facing: 0 }, Z(9, 0, -8.7));
      break;
    }
    case 'split1': {
      const x = lerp(0.2, 1.7, smooth(ramp(f, 1154, 1303))), w = walk(f, 1154, 1.0, 0.6).phase;
      ze({ expr: 'happy', L: 'hold', propL: 'notes', R: 'hang', step: w < 0.5 ? 0.25 : 0.75, facing: 1 }, [x, 0, -4.8]);
      cida({ expr: 'happy', L: 'hang', R: 'hang', step: w < 0.5 ? 0.75 : 0.25, facing: -1 }, [x + 0.95, 0, -4.9]);
      break;
    }
    case 'split2': {
      ze({ expr: 'excited', L: 'hold', R: 'hold', propL: 'chip', propR: 'chip', shimmer: q(((f - SPLIT) % 12) / 12, 2), sweat: 1 }, Z(0.9, 0, -0.95));
      casa({ expr: 'sly', facing: 1 }, Z(-1.6, 0, -1.0));
      break;
    }
    case 'loop': crowdOut(T, f - 1304 + 30, out, tint, { dir: -1 }); break;
  }
  return out;
};

// ---------- 2D effects ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
const bill = (p) => { p.poly([[150, 430], [450, 400], [460, 560], [160, 590]], '#5fbf6e', 14); p.ell(305, 495, 45, 40, '#2f7d3c', 0); };
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id === 'fall' && f >= 904 && f < 922) { const t = q((f - 904) / 18, 2); out.push(FX('puff' + t, (p) => { p.g.translate(150, 600); T.fxPuff(p, t); }, Z(2.65, 0.55, -0.3), 0.5)); }
  if (S.id === 'count' && f >= 945 && f < 1034) {
    for (let i = 0; i < 4; i++) { const t = ((f - 945) / 22 + i / 4) % 1; out.push(FX('bill', bill, Z(9 - 1.6 + t * 1.6, 1.0 + Math.sin(t * Math.PI) * 0.9, -8.2), 0.32, { roll: q(t * 3, 1) })); }
  }
  if (S.id === 'win' && f >= 575 && f < 593) { const t = q((f - 575) / 18, 2); out.push(FX('burst' + t, (p) => { p.g.translate(0, 100); T.fxBurst(p, t, '#fff3b0'); }, Z(0.9, 1.0, -1.05), 1.4, { order: 1 })); }
  return out;
};
