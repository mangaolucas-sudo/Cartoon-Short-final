import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO} from './Person';
import {Escritorio} from './Kit';
import {CIDA, ZapFalso} from './PixGolpe';

/* Capas do EP "Taxa do Pix em 2027? O golpe que usa a Receita" (1080x1920). Tudo reto. */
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
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#E8E0CC'}}>
      <AbsoluteFill style={{filter: 'blur(2px)'}}><Escritorio t={0.3} v="lei" /></AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 50%, rgba(25,8,0,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 395, ...txt(100)}}>TAXA DO PIX<br /><span style={{color: '#FF5A4E', fontSize: 130}}>EM 2027?</span></div>
        <div style={{position: 'absolute', left: 760, top: 1060, transform: 'translate(-50%, -50%) rotate(5deg) scale(0.95)'}}><ZapFalso k={1} /></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CIDA} x={260} y={1490} s={0.74} t={0.3} expr="shock" pose={{L: [110, -40], R: [110, -40]}} look={0.4} />
        </svg>
        <Tag txt="CUIDADO! 🚨" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 400, ...txt(88)}}>TAXA DO PIX<br />POR WHATSAPP?<br /><span style={{color: '#FF5A4E', fontSize: 130}}>É GOLPE!</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CIDA} x={260} y={1490} s={0.72} t={0.3} expr="surprised" look={0.4} />
          <Person P={BENTO} x={820} y={1490} s={0.72} t={0.3} expr="smile" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="O BENTO EXPLICA ⚖️" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
