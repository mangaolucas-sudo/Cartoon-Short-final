import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Data, Ctx, FPS, fr, vis} from './Scenes';
import {CidaStory} from './Cida';
import {Legenda, makeGroups} from './legenda';

/* Vídeo longo 16:9 (1920x1080): história em cenas + legenda embaixo + carimbo GOLPE! + tremidas. */
const KEYS: Record<string, string> = {décimo: '#5DFF8A', terceiro: '#5DFF8A', '13º': '#5DFF8A', cida: '#5DFF8A', osvaldo: '#FF9A4A', patrão: '#FF9A4A', golpe: '#FF4D5A', golpista: '#FF4D5A',
  lei: '#FFD84D', '4.090': '#FFD84D', '30': '#FFD84D', '20': '#FFD84D', '18': '#FFD84D', domingo: '#FF4D5A', sexta: '#5DFF8A', multa: '#FF4D5A', anônima: '#FFD84D', '40%': '#FFD84D',
  justa: '#5DFF8A', causa: '#5DFF8A', código: '#FF4D5A', link: '#FF4D5A', sms: '#FF4D5A', pix: '#FF4D5A', med: '#FFD84D', '80': '#FFD84D', empréstimo: '#FF4D5A', juros: '#FF4D5A',
  rotativo: '#FF4D5A', inss: '#FF4D5A', isento: '#5DFF8A', '5': '#5DFF8A', mil: '#5DFF8A', '15': '#FFD84D', '12': '#FFD84D', juninho: '#6FB8FF', serasa: '#FF4D5A', vista: '#5DFF8A',
  bento: '#FFD84D', contaê: '#FFD84D', natal: '#5DFF8A', calendário: '#FFD84D', vermelho: '#FF4D5A'};
const pop = (f: number, at: number) => { const k = Math.min(1, Math.max(0, (f - at) / 6)); return f < at ? 0 : 0.4 + 0.6 * (1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2); };

export const Longo: React.FC<{data: Data}> = ({data}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const [handle] = useState(() => delayRender('fontes'));
  useEffect(() => {
    const fonts = [new FontFace('Inter', `url(${staticFile('fonts/Inter-Black.otf')})`, {weight: '900'}),
      new FontFace('InterD', `url(${staticFile('fonts/InterDisplay-Black.otf')})`, {weight: '900'})];
    Promise.all(fonts.map((x) => x.load())).then((l) => { l.forEach((x) => (document as any).fonts.add(x)); continueRender(handle); });
  }, [handle]);
  let si = 0;
  data.scenes.forEach((s, i) => { if (fr(s.start) <= f) si = i; });
  const sc = data.scenes[si];
  const s0 = fr(sc.start);
  const c: Record<string, number> = {};
  Object.entries(sc.cues).forEach(([k, v]) => (c[k] = fr(v)));
  const end = si + 1 < data.scenes.length ? fr(data.scenes[si + 1].start) : data.frames;
  const ctx: Ctx = {f, t, s0, c, q: sc.seq ?? {}, data, end};
  const big: number[] = [], small: number[] = [];
  data.sfx.forEach((e: any) => { if (e.k === 'impact') big.push(fr(e.t)); if (['stamp', 'gavel', 'thud', 'register', 'kachunk'].includes(e.k)) small.push(fr(e.t)); });
  let sx = 0, sy = 0;
  small.forEach((a) => { if (vis(f, a, a + 4)) { const k = f - a; sx = [7, -6, 4, -2][k]; sy = [-5, 5, -3, 2][k]; } });
  big.forEach((a) => { if (vis(f, a, a + 6)) { const k = f - a; sx = [20, -16, 12, -8, 5, -2][k]; sy = [-12, 14, -10, 7, -4, 2][k]; } });
  const groups = React.useMemo(() => makeGroups(data.words as any), [data.words]);
  const ST: Record<string, string> = {golpe: 'GOLPE!', crime: 'CRIME!'};
  const hits = React.useMemo(() => data.words.filter((w) => ST[w.w.toLowerCase().replace(/[^a-z]/g, '')]).map((w) => ({f: fr(w.s), txt: ST[w.w.toLowerCase().replace(/[^a-z]/g, '')]})), [data.words]);
  const g = hits.filter((a) => f >= a.f && f < a.f + 40).slice(-1)[0];
  const stamp = g && (() => { const k = f - g.f; const s = k < 5 ? 1.5 - 0.5 * (k / 5) : 1; const op = k < 30 ? 1 : 1 - (k - 30) / 10;
    return <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${s})`, opacity: op}}>
      <div style={{font: '900 200px/1 Inter', color: '#E5322D', border: '18px solid #E5322D', borderRadius: 30, padding: '10px 44px', background: 'rgba(255,253,245,0.92)',
        boxShadow: '0 16px 0 rgba(0,0,0,0.35)', letterSpacing: 4}}>{g.txt}</div></div>; })();
  const T = data.frames;
  return (
    <AbsoluteFill style={{background: '#2A1206', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}><CidaStory x={ctx} /></AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 62%, rgba(25,8,0,0.38) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.05, mixBlendMode: 'overlay'}}>
        <svg width={1920} height={1080}><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 12} /></filter>
          <rect width={1920} height={1080} filter="url(#grain)" /></svg>
      </AbsoluteFill>
      <Legenda t={t} words={data.words as any} groups={groups} keys={KEYS} y={968} />
      {stamp}
      {f >= T - 150 && <div style={{position: 'absolute', right: 40, bottom: 26, background: 'rgba(20,8,2,0.6)', color: '#FFE2B0', font: '900 24px Inter', padding: '6px 14px', borderRadius: 12,
        transform: `scale(${pop(f, T - 150)})`}}>História fictícia baseada em situação real</div>}
    </AbsoluteFill>
  );
};
