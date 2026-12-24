import React from 'react';
import {em as emW} from './fit';

/* Legenda no padrão do kit novo: Inter Display Black, um tamanho (92 px; só diminui se não couber),
   2–3 palavras por vez sem palavra sozinha e sem misturar frases, centro em y≈1200 (62% da tela),
   palavra atual amarela e levantada; palavras-chave coloridas. */
export type Wd = {w: string; s: number; e: number};
const FPS = 30;
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;

export const fakeWords = (sample: string, start: number, end: number): Wd[] => {
  let t = 0; const out: Wd[] = [];
  sample.split(' ').forEach((w) => { const d = 0.18 + w.length * 0.025; out.push({w, s: t, e: t + d}); t += d + (/[.,:]$/.test(w) ? 0.14 : 0.03); });
  const k = (end - start) / t; return out.map((x) => ({w: x.w, s: start + x.s * k, e: start + x.e * k}));
};

export const makeGroups = (WORDS: Wd[]) => {
  const g: number[][] = []; let cur: number[] = [];
  WORDS.forEach((w, i) => {
    cur.push(i);
    const nxt = WORDS[i + 1];
    const brk = /[.,!?:]$/.test(w.w) || cur.length === 3 || (cur.length === 2 && nxt && !/[.,!?:]$/.test(nxt.w) && !!WORDS[i + 2] && /[.!?:]$/.test(WORDS[i + 2].w));
    if (brk) { g.push(cur); cur = []; }
  });
  if (cur.length) g.push(cur);
  const endsSentence = (gr: number[]) => /[.!?:]$/.test(WORDS[gr[gr.length - 1]].w);
  for (let i = 0; i < g.length; i++) {
    if (g[i].length !== 1) continue;
    if (i + 1 < g.length && !endsSentence(g[i])) {
      if (g[i + 1].length < 3) { g[i + 1] = [...g[i], ...g[i + 1]]; g.splice(i, 1); i--; }
      else { g[i] = [...g[i], g[i + 1][0]]; g[i + 1] = g[i + 1].slice(1); }
    } else if (i > 0 && !endsSentence(g[i - 1]) && g[i - 1].length < 3) { g[i - 1] = [...g[i - 1], ...g[i]]; g.splice(i, 1); i--; }
  }
  // área segura: 90% da largura (972 px) menos folga para o "pop" da animação (escala até ~1,05)
  const out: number[][] = [];
  const fits = (gr: number[]) => capSize(gr.map((i) => WORDS[i].w)) >= CAP_MIN;
  const push = (gr: number[]) => {
    if (gr.length < 2 || fits(gr)) { out.push(gr); return; }
    let best = 1, bw = 1e9;
    for (let k = 1; k < gr.length; k++) { const a = capSize(gr.slice(0, k).map((i) => WORDS[i].w)), b = capSize(gr.slice(k).map((i) => WORDS[i].w)); const m = -Math.min(a, b); if (m < bw) { bw = m; best = k; } }
    push(gr.slice(0, best)); push(gr.slice(best));
  };
  g.forEach(push);
  return out;
};

export const SAFE_W = 972 / 1.06;
export const CAP_MAX = 92, CAP_MIN = 72;
const clean = (w: string) => w.replace(/[.,;:]+$/, '').toUpperCase();
/** tamanho da legenda: largura = texto + margens (13 px de cada lado por palavra) + contorno, tudo dentro da área segura */
export const capSize = (ws: string[]) => {
  const txt = ws.map(clean).join(' ');
  return Math.min(CAP_MAX, (SAFE_W - 26 * ws.length) / (emW(txt) + 0.25));
};

export const Legenda: React.FC<{t: number; words: Wd[]; groups: number[][]; keys?: Record<string, string>; y?: number}> =
  ({t, words, groups, keys = {}, y = 1200}) => {
    const gi = groups.findIndex((g, i) => t >= words[g[0]].s && (i + 1 >= groups.length || t < words[groups[i + 1][0]].s));
    if (gi < 0) return null;
    const g = groups[gi];
    const last = words[g[g.length - 1]];
    if (gi === groups.length - 1 && t > last.e + 0.6) return null;
    const k = words[g[0]].s < 0.1 ? 1 : Math.min(1, (t - words[g[0]].s) * FPS / 5); const sc = 0.55 + 0.45 * ease(k);
    const txt = g.map((i) => words[i].w.replace(/[.,;:]+$/, '').toUpperCase()).join(' ');
    const size = capSize(g.map((i) => words[i].w));
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: `translateY(-50%) scale(${sc})`, textAlign: 'center', whiteSpace: 'nowrap',
        font: `900 ${size}px/1.1 InterD`, WebkitTextStroke: `${size * 0.21}px #100818`, paintOrder: 'stroke fill'}}>
        {g.map((i) => {
          const w = words[i]; const n = w.w.toLowerCase().replace(/[^a-zà-ú0-9]/g, '');
          const active = t >= w.s && t < Math.max(w.e, w.s + 0.14);
          const col = keys[n] ?? (active ? '#FFD84D' : '#FFFFFF');
          return <span key={i} style={{color: col, display: 'inline-block', margin: '0 13px', transform: 'none'}}>
            {w.w.replace(/[.,;:]+$/, '').toUpperCase()}</span>;
        })}
      </div>
    );
  };

/* texto do topo em pílula (como o HUD do kit) */
export const Pilula: React.FC<{icon: string; txt: string; col: string; age: number}> = ({icon, txt, col, age}) => {
  if (!txt) return null;
  const k = Math.min(1, Math.max(0, age) / 6); const sc = 0.4 + 0.6 * ease(k);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${sc})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(20,10,30,0.84)', border: `6px solid ${col}`, borderRadius: 60,
        padding: '14px 36px', font: `900 ${Math.min(70, 690 / (emW(txt) + 1.3))}px InterD`, color: col, whiteSpace: 'nowrap'}}><span>{icon}</span>{txt}</div>
    </div>
  );
};

export const SeloFiccao: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: 'rgba(20,8,2,0.88)', color: '#FFF3D6', font: '900 34px Inter', padding: '10px 22px', borderRadius: 14}}>História fictícia baseada em situação real</div>
  </div>
);
