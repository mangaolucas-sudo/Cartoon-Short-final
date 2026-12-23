import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO} from './Person';
import {Escritorio} from './Kit';
import {MARTA, Salao} from './Marta';
import {CelMao} from './Kit';
import {Sala} from './Kit';

/* Capas do EP "MEI vai receber R$ 5 mil?" (1080x1920). Tudo reto. */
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
        <AbsoluteFill style={{filter: 'blur(1px)'}}><Salao t={0.3} /></AbsoluteFill>
        <div style={{position: 'absolute', left: 30, right: 30, top: 330, ...txt(104)}}>MEI VAI RECEBER<br /><span style={{color: '#5DFF8A', fontSize: 150}}>R$ 5 MIL?</span></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>
          <div style={{font: '900 64px Inter', color: '#1A0E06', background: '#FFFDF5', border: '10px solid #25B864', borderRadius: 26, padding: '8px 30px', boxShadow: '0 0 40px 10px rgba(255,240,120,0.9)'}}>💬 R$ 5.000 NO PIX?</div></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={MARTA} x={320} y={1520} s={0.78} t={0.3} expr="surprised" pose={{L: [8, 0], R: [40, -125]}} holdR={<CelMao buzz t={0.3} />} look={0.2} />
          <Person P={BENTO} x={820} y={1520} s={0.74} t={0.3} expr="worried" pose={{L: [8, 0], R: [40, -110]}} holdR={<g transform="translate(-10 -120)"><rect x={-8} y={60} width={16} height={120} fill="#8A5A3A" stroke="#262321" strokeWidth={6} /><rect x={-160} y={-50} width={320} height={120} rx={16} fill="#E0443A" stroke="#262321" strokeWidth={9} /><text x={0} y={30} fontSize={54} fontFamily="Inter" fontWeight={900} fill="#fff" textAnchor="middle">CUIDADO</text></g>} look={-0.4} />
        </svg>
        <Tag txt="GOLPE NO WHATSAPP ⚠️" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 480, ...txt(92)}}>PIX MEI R$ 5 MIL:<br /><span style={{color: '#FF5A4E', fontSize: 120}}>SÓ EM 2027</span><br /><span style={{fontSize: 70}}>HOJE É GOLPE</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={MARTA} x={280} y={1490} s={0.74} t={0.3} expr="worried" look={0.4} />
          <Person P={BENTO} x={820} y={1490} s={0.72} t={0.3} expr="smile" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="CHEGOU OU NÃO CHEGOU?" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
