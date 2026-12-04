import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO, POSES, REI, POVO1, POVO2} from './Person';
import {Fachada, Porto, Saco, Coroa} from './Banco';

/* Capas do EP "O primeiro banco do Brasil quebrou" (1080x1920).
   Título centralizado no topo · personagens no miolo 3:4 (y 240–1680) · etiqueta embaixo. Tudo reto. */
const txt = (s: number, c = '#fff'): React.CSSProperties =>
  ({font: `900 ${s}px/0.98 Inter`, color: c, WebkitTextStroke: `${s / 5.5}px #1A0E06`, paintOrder: 'stroke fill', textAlign: 'center'});
const Tag: React.FC<{txt: string; bg: string}> = ({txt: t, bg}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center'}}>
    <div style={{font: '900 66px Inter', color: '#fff', background: bg, border: '9px solid #1A0E06', borderRadius: 22, padding: '8px 30px', whiteSpace: 'nowrap',
      transform: 'translateY(-50%)', boxShadow: '0 12px 0 rgba(40,14,0,0.35)'}}>{t}</div>
  </div>
);

export const Capa: React.FC<{v: 'A' | 'B'}> = ({v}) => {
  const [h] = React.useState(() => delayRender('fonte'));
  React.useEffect(() => {
    const ff = [new FontFace('Inter', `url(${staticFile('fonts/Inter-Black.otf')})`, {weight: '900'}),
      new FontFace('InterD', `url(${staticFile('fonts/InterDisplay-Black.otf')})`, {weight: '900'})];
    Promise.all(ff.map((x) => x.load())).then((l) => { l.forEach((x) => (document as any).fonts.add(x)); continueRender(h); });
  }, [h]);
  const s = 0.78;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#E8E0CC'}}>
      <AbsoluteFill style={{filter: 'blur(2px)'}}>{v === 'A' ? <Fachada t={0.3} crack={1} /> : <Porto t={0.3} tarde />}</AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 50%, rgba(25,8,0,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
          O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 390, ...txt(80)}}>O 1º BANCO DO BRASIL<br /><span style={{color: "#FF5A4E", fontSize: 120}}>QUEBROU?!</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={POVO1} x={250} y={1470} s={s} t={0.3} expr="shock" pose={POSES.handsHead} />
          <Person P={POVO2} x={830} y={1470} s={s} t={0.5} expr="shock" pose={POSES.handsHead} look={-0.4} />
        </svg>
        <Tag txt="E O DINHEIRO? 💸" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 390, ...txt(92)}}>O REI LEVOU<br /><span style={{color: '#FFE11A'}}>O OURO DO BANCO?</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={REI} x={320} y={1470} s={s} t={0.3} expr="smug" pose={POSES.hold} holdR={<Saco />} look={0.3} />
          <Coroa x={320 + 3} y={1470 - s * 900} s={s * 0.62} />
          <Person P={BENTO} x={800} y={1470} s={s} t={0.3} expr="angry" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="1808 → 1829 👑" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
