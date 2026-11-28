import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Backdrop} from './Scenery';
import {Person, BIA, BENTO, POSES} from './Person';
import * as P from './props';
import * as C from './props4';

/* Capas do EP "Comanda perdida" (1080x1920). O que importa fica no miolo 3:4 (y 240–1680). */
const txt = (s: number, c = '#fff'): React.CSSProperties =>
  ({font: `900 ${s}px/0.95 Inter`, color: c, WebkitTextStroke: `${s / 5.5}px #1A0E06`, paintOrder: 'stroke fill', textAlign: 'center'});
const At: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`,
    filter: 'drop-shadow(0 14px 0 rgba(20,6,20,0.4))'}}>{children}</div>
);

export const Capa: React.FC<{v: 'A' | 'B'}> = ({v}) => {
  const [h] = React.useState(() => delayRender('fonte'));
  React.useEffect(() => {
    const ff = new FontFace('Inter', `url(${staticFile('fonts/Inter-Black.otf')})`, {weight: '900'});
    ff.load().then((x) => { (document as any).fonts.add(x); continueRender(h); });
  }, [h]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#1A0A28'}}>
      <AbsoluteFill style={{filter: v === 'A' ? 'blur(3px)' : undefined}}>
        <Backdrop kind={v === 'A' ? 'balada' : 'raios'} v={0} t={0.6} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(10,0,10,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 270, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
          O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 350, ...txt(140)}}>R$&nbsp;300 POR<br /><span style={{color: '#FFE11A'}}>R$&nbsp;12?</span></div>
        <At x={300} y={860} r={-5} s={0.78}><C.Placa w={540} /></At>
        <At x={210} y={1180} r={-12}><C.Comanda w={170} /></At>
        <At x={420} y={1200} r={6}><C.Cup w={140} /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={BIA} x={800} y={1860} s={1.05} t={0.3} expr="shock" pose={POSES.handsHead} />
        </svg>
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 350, ...txt(130)}}>PERDEU A<br /><span style={{color: '#FFE11A'}}>COMANDA?</span></div>
        <At x={300} y={900} r={-5} s={0.75}><C.Placa w={540} /></At>
        <At x={300} y={1150} r={-10} s={0.9}><P.Stamp text="ABUSIVA" w={420} color="#fff" /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={BENTO} x={790} y={1880} s={1.1} t={0.3} expr="smug" pose={{L: [8, 0], R: [150, 15]}} finger="up" />
        </svg>
      </>}
    </AbsoluteFill>
  );
};
