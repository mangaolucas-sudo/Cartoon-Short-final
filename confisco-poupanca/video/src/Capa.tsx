import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Backdrop} from './Scenery';
import {Person, CELIA, BENTO, POSES} from './Person';
import {Grupo, Doc} from './cprops';

/* Capas do EP "Confisco da poupança" (1080x1920), em grade alinhada:
   título centralizado no topo · duas colunas com o mesmo eixo (x 300 e x 790) · etiqueta centralizada embaixo.
   Tudo importante dentro do miolo 3:4 (y 240–1680), que é o recorte da grade do perfil. */
const INK = '#262321';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const txt = (s: number, c = '#fff'): React.CSSProperties =>
  ({font: `900 ${s}px/0.98 Inter`, color: c, WebkitTextStroke: `${s / 5.5}px #1A0E06`, paintOrder: 'stroke fill', textAlign: 'center'});
const At: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${Math.abs(r) <= 12 ? 0 : r}deg) scale(${s})`,
    filter: 'drop-shadow(0 14px 0 rgba(40,14,0,0.35))'}}>{children}</div>
);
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
      {v === 'A'
        ? <AbsoluteFill style={{filter: 'blur(3px) brightness(1.03)'}}><Backdrop kind="escritorio" v={2} t={0} /></AbsoluteFill>
        : <AbsoluteFill style={{filter: 'blur(2px)'}}><Backdrop kind="tribunal" v={1} t={0} /></AbsoluteFill>}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 50%, rgba(25,8,0,0.5) 100%)'}} />
      {/* selo da série */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
          O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 380, ...txt(120)}}>VÃO PEGAR SUA<br /><span style={{color: '#FFE11A'}}>POUPANÇA?</span></div>
        <At x={300} y={1060} s={0.95}><Grupo msgs={[{from: 'TIA NEIDE', txt: ['VÃO CONFISCAR A', 'POUPANÇA! SAQUE HOJE!'], red: true, video: true}]} /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CELIA} x={800} y={1470} s={0.66} t={0.3} expr="shock" pose={POSES.handsHead} />
        </svg>
        <Tag txt="R$ 40 MIL EM RISCO? 😱" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 390, ...txt(110)}}>CONFISCO?<br /><span style={{color: "#FFE11A"}}>É BOATO!</span></div>
        <At x={300} y={1060} s={0.9}><Doc title="MEDIDA PROVISÓRIA" color="#6b4024" lines={[['BLOQUEAR POUPANÇA', false], ['PROIBIDO DESDE 2001', true]]} /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={BENTO} x={780} y={1470} s={0.84} t={0.3} expr="smug" pose={{L: [8, 0], R: [150, 15]}} finger="up" />
        </svg>
        <Tag txt="NÃO TRANSFIRA NADA ✋" bg="#2c9877" />
      </>}
    </AbsoluteFill>
  );
};
