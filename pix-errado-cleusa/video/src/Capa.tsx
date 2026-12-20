import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO} from './Person';
import {Escritorio} from './Kit';
import {CLEUSA} from './Cleusa';
import {PixCel} from './Pix';
import {Sala} from './Kit';

/* Capas do EP "Caiu R$ 3 mil errado: devolver pode dar prejuízo?" (1080x1920). Tudo reto. */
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
        <AbsoluteFill style={{filter: 'blur(1px)'}}><Sala t={0.3} /></AbsoluteFill>
        <div style={{position: 'absolute', left: 30, right: 30, top: 380, ...txt(80)}}>CAIU <span style={{color: '#5DFF8A'}}>R$ 3 MIL</span> ERRADO<br />NA CONTA DELA.<br /><span style={{color: '#FF5A4E', fontSize: 88}}>DEVOLVER PODE<br />DAR PREJUÍZO?</span></div>
        <div style={{position: 'absolute', left: 560, top: 1040, transform: 'translate(-50%, -50%) scale(0.72)'}}><PixCel v="R$ 3.000" de="DE: DESCONHECIDO" /></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CLEUSA} x={250} y={1500} s={0.72} t={0.3} expr="shock" pose={{L: [8, 0], R: [40, -125]}} look={0.4} />
          <Person P={BENTO} x={850} y={1500} s={0.72} t={0.3} expr="smile" pose={{L: [72, -15], R: [8, 0]}} look={-0.4} />
        </svg>
        <Tag txt="GOLPE DO PIX ERRADO 🚨" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 400, ...txt(90)}}>PIX ERRADO?<br /><span style={{color: '#5DFF8A', fontSize: 116}}>SÓ PELO BOTÃO<br />DEVOLVER</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CLEUSA} x={280} y={1490} s={0.72} t={0.3} expr="happy" look={0.4} />
          <Person P={BENTO} x={820} y={1490} s={0.72} t={0.3} expr="smile" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="NUNCA PIX NOVO 🚫" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
