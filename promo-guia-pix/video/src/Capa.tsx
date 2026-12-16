import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, Img} from 'remotion';
import {Person, BENTO} from './Person';
import {Escritorio} from './Kit';
import {Valor} from './jprops';
import {DiaStamp} from './mprops';

/* Capas da promo "Pix Sem Medo 2027" (1080x1920). Tudo reto. */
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
        <div style={{position: 'absolute', left: 30, right: 30, top: 395, ...txt(92)}}>IMPOSTO NO PIX<br /><span style={{color: '#FF5A4E', fontSize: 110}}>EM 2027?</span></div>
        <div style={{position: 'absolute', left: 540, top: 700, transform: 'translate(-50%, -50%) scale(1.15)'}}><DiaStamp txt="MITO!" k={1} col="#E0443A" /></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={BENTO} x={540} y={1500} s={0.6} t={0.3} expr="shock" pose={{L: [110, -40], R: [110, -40]}} look={0} />
        </svg>
        <Tag txt="O QUE MUDA DE VERDADE 👀" bg="#1E3A8A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 385, ...txt(96)}}>PIX SEM<br /><span style={{color: '#FFD84D', fontSize: 110}}>MEDO 2027</span></div>
        <div style={{position: 'absolute', left: 540, top: 1040, transform: 'translate(-50%, -50%)'}}>
          <Img src={staticFile('produto/mockup.png')} style={{width: 820, borderRadius: 34, border: '9px solid #1A0E06', boxShadow: '0 16px 0 rgba(40,14,0,0.35)'}} /></div>
        <Tag txt="E-BOOK + PLANILHA 👆" bg="#209869" />
      </>}
    </AbsoluteFill>
  );
};
