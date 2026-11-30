import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Backdrop} from './Scenery';
import {Person, CARLA, BENTO, POSES} from './Person';
import {SmsPhone, CaixaPresa, AppOficial} from './encprops';

/* Capas do EP "Encomenda presa" (1080x1920), em grade alinhada:
   título centralizado no topo · duas colunas com o mesmo eixo (x 300 e x 790) · etiqueta centralizada embaixo.
   Tudo importante dentro do miolo 3:4 (y 240–1680), que é o recorte da grade do perfil. */
const INK = '#262321';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const txt = (s: number, c = '#fff'): React.CSSProperties =>
  ({font: `900 ${s}px/0.98 Inter`, color: c, WebkitTextStroke: `${s / 5.5}px #1A0E06`, paintOrder: 'stroke fill', textAlign: 'center'});
const At: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`,
    filter: 'drop-shadow(0 14px 0 rgba(40,14,0,0.35))'}}>{children}</div>
);
const Tag: React.FC<{txt: string; bg: string}> = ({txt: t, bg}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center'}}>
    <div style={{font: '900 66px Inter', color: '#fff', background: bg, border: '9px solid #1A0E06', borderRadius: 22, padding: '8px 30px', whiteSpace: 'nowrap',
      transform: 'translateY(-50%)', boxShadow: '0 12px 0 rgba(40,14,0,0.35)'}}>{t}</div>
  </div>
);

/* cenário novo: entrada do prédio com encomendas */
const Entrada: React.FC = () => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
    <rect width={1080} height={1920} fill="#B9D7E8" />
    {W(10, (i) => <rect key={i} x={0} y={i * 150} width={1080} height={8} fill="#A8C8DC" />)}
    {/* parede de tijolinho */}
    <rect x={0} y={420} width={1080} height={1060} fill="#C9764E" />
    {W(18, (j) => W(10, (i) => <rect key={`${i}-${j}`} x={(j % 2 ? -60 : 0) + i * 120} y={420 + j * 60} width={112} height={52} fill="#D88A5E" />))}
    {/* porta + toldo */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={380} y={620} width={320} height={860} fill="#2f5aa8" />
      <rect x={410} y={660} width={260} height={300} fill="#BFE0E8" strokeWidth={7} />
      <circle cx={660} cy={1100} r={16} fill="#FFD84D" />
      {W(8, (k) => <path key={k} d={`M${320 + k * 55} 560 h55 l-8 70 h-39 Z`} fill={k % 2 ? '#E0443A' : '#FFF6E8'} strokeWidth={6} />)}
      <rect x={310} y={540} width={460} height={30} rx={10} fill="#8A2A22" />
      {/* guirlanda */}
      <circle cx={540} cy={740} r={52} fill="none" stroke="#2c9877" strokeWidth={22} />
      {/* interfone e caixa de correio */}
      <rect x={760} y={900} width={90} height={140} rx={12} fill="#D8D2C4" />
      {W(6, (i) => <rect key={i} x={140 + (i % 3) * 70} y={860 + Math.floor(i / 3) * 80} width={60} height={70} rx={6} fill="#5A6470" strokeWidth={5} />)}
      {/* plantas */}
      <rect x={880} y={1320} width={120} height={140} rx={14} fill="#C9553A" />
      <path d="M940 1320 q-80 -160 -20 -300 q50 140 20 300 q60 -180 120 -220 q-10 150 -120 220" fill="#3CAB8A" />
    </g>
    {/* calçada */}
    <rect x={0} y={1480} width={1080} height={440} fill="#D8CCB6" stroke={INK} strokeWidth={8} />
    {W(12, (i) => <path key={i} d={`M${i * 100} 1480 l-40 440`} stroke="#C4B79E" strokeWidth={5} />)}
    {/* pilha de caixas na porta */}
    <g stroke={INK} strokeWidth={7}>
      {[[440, 1400, 130], [600, 1410, 110], [520, 1300, 100]].map(([x, y, s], i) =>
        <g key={i}><rect x={x - s / 2} y={y - s * 0.8} width={s} height={s * 0.8} fill={['#C98A52', '#DDA46A', '#B87A42'][i]} />
          <path d={`M${x - s / 2} ${y - s * 0.5} H${x + s / 2}`} stroke="#F2E2B0" strokeWidth={10} /></g>)}
    </g>
  </svg>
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
        ? <AbsoluteFill style={{filter: 'blur(3px) brightness(1.03)'}}><Entrada /></AbsoluteFill>
        : <AbsoluteFill style={{filter: 'blur(2px)'}}><Backdrop kind="lousa" v={0} t={0} /></AbsoluteFill>}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 50%, rgba(25,8,0,0.5) 100%)'}} />
      {/* selo da série */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
          O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 380, ...txt(138)}}>ENCOMENDA<br /><span style={{color: '#FFE11A'}}>PRESA?</span></div>
        <At x={300} y={1060} s={0.95} r={-3}><SmsPhone n={2} /></At>
        
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CARLA} x={800} y={1470} s={0.66} t={0.3} expr="shock" pose={POSES.handsHead} />
        </svg>
        <At x={610} y={1370} s={1}><CaixaPresa w={250} /></At>
        <Tag txt="TAXA DE R$ 89,90? 😱" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 380, ...txt(132)}}>TAXA PRA<br /><span style={{color: '#FFE11A'}}>LIBERAR?</span></div>
        <At x={300} y={1060} s={0.95} r={-3}><AppOficial k={1} result={1} /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={BENTO} x={780} y={1470} s={0.84} t={0.3} expr="smug" pose={{L: [8, 0], R: [150, 15]}} finger="up" />
        </svg>
        <Tag txt="NÃO PAGUE PELO LINK ✋" bg="#2c9877" />
      </>}
    </AbsoluteFill>
  );
};
