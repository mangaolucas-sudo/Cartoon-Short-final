import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO} from './Person';
import {Escritorio} from './Kit';
import {SERGIO, Feira} from './Sergio';
import {CelMao} from './Kit';
import {Sala} from './Kit';

/* Capas do EP "Vendeu R$ 10 mil no sábado. Só usa R$ 7 mil?" (1080x1920). Tudo reto. */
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
        <AbsoluteFill style={{filter: 'blur(1px)'}}><Feira t={0.3} /></AbsoluteFill>
        <div style={{position: 'absolute', left: 30, right: 30, top: 380, ...txt(92)}}>VENDEU <span style={{color: '#5DFF8A'}}>R$ 10 MIL.</span><br /><span style={{color: '#FF5A4E', fontSize: 112}}>SÓ USA R$ 7 MIL?</span></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center'}}>
          <div style={{font: '900 60px Inter', color: '#fff', background: '#1E3A8A', border: '8px solid #1A0E06', borderRadius: 20, padding: '6px 28px'}}>⏰ SÁBADO, 21H</div></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={SERGIO} x={330} y={1500} s={0.78} t={0.3} expr="shock" pose={{L: [8, 0], R: [40, -125]}} holdR={<CelMao buzz t={0.3} />} look={0.2} />
          <Person P={BENTO} x={830} y={1500} s={0.72} t={0.3} expr="surprised" pose={{L: [150, 15], R: [8, 0]}} look={-0.4} />
        </svg>
        <Tag txt="REGRA NOVA DO PIX 🔒" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 460, ...txt(92)}}>MARÇO/2027:<br /><span style={{color: '#FFD84D', fontSize: 130}}>R$ 7 MIL</span><br /><span style={{fontSize: 72}}>NO FIM DE SEMANA</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={SERGIO} x={280} y={1490} s={0.74} t={0.3} expr="worried" look={0.4} />
          <Person P={BENTO} x={820} y={1490} s={0.72} t={0.3} expr="smile" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="PROTEGE OU PRENDE?" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
