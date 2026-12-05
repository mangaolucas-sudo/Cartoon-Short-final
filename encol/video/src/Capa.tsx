import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {Person, BENTO, POSES, PAI90, MAE90, MODERNO} from './Person';
import {Obra, Stand} from './Encol';

/* Capas do EP "Encol: o prédio que nunca ficou pronto" (1080x1920).
   Título centralizado no topo · personagens no miolo 3:4 (y 240–1680) · etiqueta embaixo. Tudo reto. */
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
      <AbsoluteFill style={{filter: 'blur(2px)'}}>{v === 'A' ? <Obra t={0.3} parado /> : <Stand t={0.3} hoje />}</AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 50%, rgba(25,8,0,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#1A0E06', color: '#FFE11A', font: '900 40px Inter', padding: '10px 26px', borderRadius: 16, letterSpacing: 2}}>
          O BENTO RESOLVE</div>
      </div>
      {v === 'A' ? <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 390, ...txt(72)}}>PAGOU O APARTAMENTO<br /><span style={{color: '#FF5A4E', fontSize: 96}}>E NÃO RECEBEU?!</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={PAI90} x={250} y={1470} s={s} t={0.3} expr="shock" pose={POSES.handsHead} />
          <Person P={MAE90} x={830} y={1470} s={s} t={0.5} expr="shock" pose={POSES.handsHead} look={-0.4} />
        </svg>
        <Tag txt="42 MIL FAMÍLIAS 🏚️" bg="#E0443A" />
      </> : <>
        <div style={{position: 'absolute', left: 30, right: 30, top: 390, ...txt(88)}}>A CONSTRUTORA<br />QUEBROU.<br /><span style={{color: '#FFE11A'}}>E O SEU APÊ?</span></div>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={MODERNO} x={290} y={1470} s={s} t={0.3} expr="shock" pose={{L: [110, -40], R: [110, -40]}} look={0.3} />
          <Person P={BENTO} x={800} y={1470} s={s} t={0.3} expr="smile" pose={{L: [8, 0], R: [150, 15]}} finger="up" look={-0.3} />
        </svg>
        <Tag txt="TEM LEI PRA ISSO ⚖️" bg="#1E3A8A" />
      </>}
    </AbsoluteFill>
  );
};
