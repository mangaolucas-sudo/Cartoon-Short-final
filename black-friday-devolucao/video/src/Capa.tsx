import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Backdrop} from './Scenery';
import {Person, TIAGO, BENTO, POSES} from './Person';
import * as P from './props';
import * as B from './props5';

/* Capas do EP "Black Friday: não devolvemos" (1080x1920). O que importa fica no miolo 3:4 (y 240–1680). */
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
    <AbsoluteFill style={{overflow: 'hidden', background: '#2A1206'}}>
      <AbsoluteFill style={{filter: v === 'A' ? 'blur(3px)' : undefined}}><Backdrop kind={v === 'A' ? 'sala' : 'raios'} v={v === 'A' ? 0 : 1} t={0.6} /></AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(10,0,0,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 270, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
          O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 350, ...txt(130)}}>R$&nbsp;400 E<br /><span style={{color: '#FFE11A'}}>NÃO DEVOLVE?</span></div>
        <At x={300} y={800} r={-4} s={0.8}><B.BFTag w={440} /></At>
        <At x={300} y={1160} s={0.85}><B.Box w={420} /></At>
        <At x={310} y={980} r={-8} s={0.85}><P.Stamp text="NÃO DEVOLVEMOS" w={560} /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={TIAGO} x={790} y={1860} s={1.05} t={0.3} expr="shock" pose={POSES.handsHead} />
        </svg>
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 350, ...txt(120)}}>SE ARREPENDEU<br /><span style={{color: '#FFE11A'}}>DA COMPRA?</span></div>
        <At x={300} y={900} s={0.78}><B.Calendar7 w={560} n={7} /></At>
        <At x={300} y={1190} r={-8} s={0.9}><P.Stamp text="DEVOLVE ✓" w={420} color="#fff" /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={BENTO} x={790} y={1880} s={1.1} t={0.3} expr="smug" pose={{L: [8, 0], R: [150, 15]}} finger="up" />
        </svg>
      </>}
    </AbsoluteFill>
  );
};
