import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, JAIR, NEIDE, JUCA, TONHAO, BENTO, POSES} from './Person';
import {Portaria, Casa} from './Jair';
import {Bilhete} from './jprops';

/* Thumbnails 16:9 (exportadas em 1280x720): texto grande à esquerda, personagem com emoção forte à direita. */
const txt = (s: number, c = '#fff'): React.CSSProperties =>
  ({font: `900 ${s}px/1.0 Inter`, color: c, WebkitTextStroke: `${s / 5.5}px #1A0E06`, paintOrder: 'stroke fill', letterSpacing: -1});
const At: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`, filter: 'drop-shadow(0 14px 0 rgba(40,14,0,0.35))'}}>{children}</div>
);
export const Thumb: React.FC<{v: 'A' | 'B'}> = ({v}) => {
  const [h] = React.useState(() => delayRender('fonte'));
  React.useEffect(() => {
    const ff = [new FontFace('Inter', `url(${staticFile('fonts/Inter-Black.otf')})`, {weight: '900'}), new FontFace('InterD', `url(${staticFile('fonts/InterDisplay-Black.otf')})`, {weight: '900'})];
    Promise.all(ff.map((x) => x.load())).then((l) => { l.forEach((x) => (document as any).fonts.add(x)); continueRender(h); });
  }, [h]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#222'}}>
      <AbsoluteFill style={{filter: 'blur(4px) brightness(0.85)'}}>{v === 'A' ? <Portaria t={0.4} /> : <Casa t={0.4} />}</AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(10,4,0,0.65) 0%, rgba(10,4,0,0.25) 55%, rgba(0,0,0,0) 75%)'}} />
      <div style={{position: 'absolute', left: 70, top: 70, background: '#1A0E06', color: '#FFE11A', font: '900 44px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
        {v === 'A' ? '🎟️ MEGA DA VIRADA' : '⚖️ O BENTO RESOLVE'}</div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 64, top: 200, ...txt(150, '#5DFF8A')}}>R$ 1 BILHÃO</div>
        <div style={{position: 'absolute', left: 64, top: 380, ...txt(118)}}>E PROCESSADO</div>
        <div style={{position: 'absolute', left: 64, top: 530, ...txt(118, '#FFE11A')}}>EM 30 DIAS?</div>
        <At x={420} y={860} s={1.05}><Bilhete /></At>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={NEIDE} x={1160} y={1180} s={0.78} t={0.3} expr="angry" pose={{L: [150, 15], R: [8, 0]}} look={-0.5} />
          <Person P={JUCA} x={1790} y={1180} s={0.78} t={0.3} expr="angry" pose={{L: [150, 15], R: [8, 0]}} look={-0.5} />
          <Person P={JAIR} x={1480} y={1240} s={1.0} t={0.3} expr="shock" pose={POSES.handsHead} />
        </svg>
      </> : <>
        <div style={{position: 'absolute', left: 64, top: 200, ...txt(140, '#FFE11A')}}>BOLÃO SEM</div>
        <div style={{position: 'absolute', left: 64, top: 360, ...txt(140)}}>RECIBO?</div>
        <div style={{position: 'absolute', left: 64, top: 530, ...txt(110, '#5DFF8A')}}>QUEM LEVA?</div>
        <At x={420} y={860} s={1.05}><Bilhete /></At>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={TONHAO} x={1170} y={1200} s={0.8} t={0.3} expr="worried" pose={POSES.shrug} look={0.4} />
          <Person P={BENTO} x={1560} y={1240} s={1.0} t={0.3} expr="smug" pose={{L: [8, 0], R: [150, 15]}} finger="up" />
        </svg>
      </>}
    </AbsoluteFill>
  );
};
