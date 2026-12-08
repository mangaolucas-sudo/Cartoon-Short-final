import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO, POSES, CLIENTE} from './Person';
import {Escritorio, SacoMao} from './Kit';
import {Buraco, Capacete, LAD1, LAD2} from './Tunel';
import {Valor} from './jprops';
import {Valor} from './jprops';

/* Capas do EP "O túnel do Banco Central" (1080x1920): título no topo, personagens no miolo 3:4, etiqueta embaixo. Tudo reto. */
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
  const s = 0.78;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#E8E0CC'}}>
      <AbsoluteFill style={{filter: 'blur(2px)'}}>{v === 'A' ? <Buraco t={0.3} cofre /> : <Escritorio t={0.3} v="lei" />}</AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 50%, rgba(25,8,0,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 360, ...txt(80)}}>CAVARAM UM TÚNEL<br /><span style={{color: '#5DFF8A', fontSize: 92}}>R$ 164 MILHÕES!</span></div>
        <div style={{position: 'absolute', left: 540, top: 690, transform: 'translate(-50%,-50%)'}}><Valor v="TÚNEL: 80 M ⛏️" sub="ATÉ O COFRE DO BANCO CENTRAL" col="#C9762E" w={560} /></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[[300, LAD1, 0.3], [760, LAD2, -0.3]].map(([xx, P, lk]: any) => <g key={xx}>
            <Person P={P} x={xx} y={1490} s={0.7} t={0.3} expr="happy" pose={{L: [8, 0], R: [40, -110]}} holdR={<SacoMao />} look={lk} />
            <g transform={`translate(${xx + lk * 10} ${1490 - 0.7 * 900}) scale(${0.7 * 0.62})`}><Capacete /></g></g>)}
        </svg>
        <Tag txt="O MAIOR FURTO DO BRASIL 🏦" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 380, ...txt(76)}}>ROUBARAM SEU BANCO?<br /><span style={{color: '#5DFF8A', fontSize: 96}}>E O DINHEIRO?</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CLIENTE} x={290} y={1470} s={0.78} t={0.3} expr="shock" pose={{L: [110, -40], R: [110, -40]}} look={0.3} />
          <Person P={BENTO} x={800} y={1470} s={0.78} t={0.3} expr="smile" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="O BANCO TE DEVE 💳" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
