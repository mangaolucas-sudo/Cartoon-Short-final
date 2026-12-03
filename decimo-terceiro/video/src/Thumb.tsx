import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, CIDA13, OSVALDO, BENTO, POSES} from './Person';
import {Padaria, Cozinha} from './Cida';
import {Chat} from './jprops';
import {App} from './dprops';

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
      <AbsoluteFill style={{filter: 'blur(4px) brightness(0.85)'}}>{v === 'A' ? <Padaria t={0.4} /> : <Cozinha t={0.4} />}</AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(10,4,0,0.65) 0%, rgba(10,4,0,0.25) 55%, rgba(0,0,0,0) 75%)'}} />
      <div style={{position: 'absolute', left: 70, top: 70, background: '#1A0E06', color: '#FFE11A', font: '900 44px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
        {v === 'A' ? '💰 13º SALÁRIO' : '🚨 ALERTA DE FIM DE ANO'}</div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 64, top: 200, ...txt(140, '#FFE11A')}}>13º SÓ EM</div>
        <div style={{position: 'absolute', left: 64, top: 360, ...txt(140)}}>JANEIRO?</div>
        <div style={{position: 'absolute', left: 64, top: 540, ...txt(120, '#5DFF8A')}}>É LEI!</div>
        <At x={300} y={895} s={0.78}><App top="🏦 13º SALÁRIO" v="R$ 0,00" sub="NADA CAIU" col="#E0443A" /></At>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={OSVALDO} x={1700} y={1200} s={0.8} t={0.3} expr="smug" pose={{L: [20, -110], R: [20, -110]}} look={-0.5} />
          <Person P={CIDA13} x={1220} y={1240} s={1.0} t={0.3} expr="shock" pose={POSES.handsHead} />
        </svg>
      </> : <>
        <div style={{position: 'absolute', left: 64, top: 200, ...txt(130, '#FFE11A')}}>ANTECIPE</div>
        <div style={{position: 'absolute', left: 64, top: 350, ...txt(130)}}>SEU 13º?</div>
        <div style={{position: 'absolute', left: 64, top: 520, ...txt(130, '#FF4D5A')}}>É GOLPE!</div>
        <At x={330} y={830} s={0.78}><Chat title="BANCO OFICIAL ✅" msgs={[{de: 'BANCO 💰', txt: 'Antecipe seu 13º HOJE!'}, {de: 'BANCO 💰', txt: 'Confirme o código 🔢'}]} /></At>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CIDA13} x={1170} y={1200} s={0.8} t={0.3} expr="shock" pose={{L: [110, -40], R: [110, -40]}} look={0.4} />
          <Person P={BENTO} x={1620} y={1180} s={0.86} t={0.3} expr="angry" pose={{L: [150, 15], R: [8, 0]}} />
        </svg>
      </>}
    </AbsoluteFill>
  );
};
