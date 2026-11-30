import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, CARLA, FILHO, ENTREGADOR, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Casa} from './Historia';
import {TelaPix, Nota} from './pixprops';
import {SmsPhone, CaixaPresa, SiteFalso, Cobrancas, CaixaTenis} from './encprops';

/* EP "Encomenda presa" — partes da HISTÓRIA no cenário cheio (boneca menor, câmera aberta, sem zoom). */
const INK = '#262321';
const FPS = 30;
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r: rot = 0, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;
const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#FFD34A" />
  </g>
);
const Tag: React.FC<{txt: string; bg?: string}> = ({txt, bg = '#E0443A'}) => (
  <div style={{background: bg, border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 52px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);
const Pedido: React.FC = () => (
  <div style={{width: 420, background: '#FFFDF5', border: '10px solid #1E120B', borderRadius: 26, overflow: 'hidden', textAlign: 'center', font: '900 34px InterD', color: '#1E120B'}}>
    <div style={{background: '#2c9877', color: '#fff', padding: '14px 0'}}>PEDIDO CONFIRMADO ✓</div>
    <div style={{display: 'flex', justifyContent: 'center', marginTop: -30}}><CaixaTenis w={300} open={1} /></div>
    <div style={{marginTop: -30, paddingBottom: 18}}>TÊNIS DO FILHO 👟<br /><span style={{color: '#2c9877'}}>CHEGA ATÉ O NATAL</span></div>
  </div>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's5', 's12', 's14']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const PHONE_SHOCK: Pose = {L: [165, 20], R: [40, -125]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '📦', t: 'TAXA PRA LIBERAR?', c: '#FFD84D', a});

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c} = x;
  const id = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0)?.id ?? 's1';
  const pan = Math.sin(t * 0.5) * 12;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, extra: React.ReactNode = null;
  let cam = 0, dia = '17';
  let m = {x: 760, y: 1310, expr: 'neutral' as any, pose: POSES.down as Pose, walk: null as number | null, holdR: null as React.ReactNode, dy: 0, look: -0.5, wig: 0};
  let pill: Pill = HOOK_PILL(0);
  const hook = (a: number, still: boolean) => <>
    <Abs x={300} y={830}><SmsPhone n={2} /></Abs>
    {(still || f >= a) && <Abs x={790} y={590} s={still ? 1 : pop(f, a)}><CaixaPresa w={330} lock={still ? 1 : Math.min(1, (f - a) / 6)} /></Abs>}
  </>;

  if (id === 's1') {
    m = {...m, expr: f >= 3 ? 'shock' : 'worried', pose: f >= 3 ? PHONE_SHOCK : PHONE, holdR: <CelMao buzz={f < 12} t={t} />, dy: hop(f, 3, 30)};
    ui = hook(3, false);
  }
  if (id === 's2') {
    dia = '17';
    pill = {i: '👟', t: 'O TÊNIS DO FILHO', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'happy', pose: POSES.hips};
    ui = <Abs x={300} y={830} s={pop(f, s0)}><Pedido /></Abs>;
    if (after('natal')) pill = {i: '🎄', t: 'PRESENTE DE NATAL', c: '#5DFF8A', a: c.natal};
    if (after('sms')) { pill = {i: '📳', t: 'CHEGOU UM SMS', c: '#FFD84D', a: c.sms}; cam = -50;
      m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz={f < c.sms + 20} t={t} />, dy: hop(f, c.sms, 20)}; }
  }
  if (id === 's3') {
    pill = {i: '⚠️', t: '"ENCOMENDA RETIDA"', c: '#FF4D5A', a: s0};
    m = {...m, expr: 'worried', pose: PHONE, holdR: <CelMao />};
    const lockAt = c.retida ?? s0;
    const gone = after('volta') ? Math.min(1, (f - c.volta) / 16) : 0;
    ui = <>
      <Abs x={300} y={830} s={pop(f, s0)}><SmsPhone n={after('pague') ? 2 : 1} /></Abs>
      {f >= lockAt && <Abs x={790 + gone * 120} y={590} s={pop(f, lockAt)}><CaixaPresa w={330} bars={Math.min(1, (f - lockAt) / 6)} lock={Math.min(1, Math.max(0, (f - lockAt - 6) / 5))} /></Abs>}
      {after('volta') && <Abs x={760} y={440} s={pop(f, c.volta)}><Tag txt="↩ VOLTA?" /></Abs>}
    </>;
    if (after('pague')) pill = {i: '💸', t: 'PAGUE A TAXA', c: '#FF4D5A', a: c.pague};
    if (after('volta')) { pill = {i: '↩️', t: 'OU VOLTA PRO REMETENTE', c: '#FF4D5A', a: c.volta}; m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.volta, 26)}; }
  }
  if (id === 's4') {
    pill = {i: '🧐', t: 'TINHA ATÉ RASTREIO', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'worried', pose: PHONE, holdR: <CelMao />};
    const paid = after('pagou');
    ui = !after('clicou')
      ? <Abs x={300} y={830} s={pop(f, s0)}><SiteFalso t={t} red={after('hoje')} /></Abs>
      : <Abs x={300} y={830} s={pop(f, c.clicou)}><TelaPix val="R$ 89,90" k={Math.min(1, (f - c.clicou) / 12)} copied={paid} /></Abs>;
    if (after('hoje')) { pill = {i: '⏰', t: 'SÓ HOJE!', c: '#FF4D5A', a: c.hoje}; m = {...m, wig: 6}; }
    if (after('clicou')) { pill = {i: '👆', t: 'ELA CLICOU', c: '#FFFFFF', a: c.clicou}; cam = -50; }
    if (paid) { pill = {i: '💸', t: 'PAGOU R$ 89,90', c: '#FF4D5A', a: c.pagou}; m = {...m, expr: 'smile'};
      extra = <>{[0, 1, 2].map((i) => { const k = Math.max(0, Math.min(1, (f - c.pagou - i * 5) / 20)); if (k <= 0 || k >= 1) return null;
        return <Abs key={i} x={320 + k * 760} y={830 - Math.sin(Math.PI * k) * 300} r={k * 300} s={1}><Nota w={150} /></Abs>; })}</>; }
    if (after('tranquila')) { pill = {i: '😌', t: 'FICOU TRANQUILA', c: '#5DFF8A', a: c.tranquila}; m = {...m, expr: 'happy', pose: POSES.hips, holdR: null}; }
  }
  if (id === 's5') {
    dia = '18';
    pill = {i: '📆', t: 'NO DIA SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'neutral', pose: PHONE, holdR: <CelMao buzz={f < s0 + 20} t={t} />};
    ui = !after('mais')
      ? <Abs x={300} y={830} s={pop(f, s0 + 4)}><SmsPhone second n={1} buzz={f < s0 + 20 ? t : 0} /></Abs>
      : <Abs x={300} y={820} s={pop(f, c.mais)}><Cobrancas n={f >= c.mais + 6 ? 2 : 1} total={f >= c.mais + 14 ? (f - c.mais - 14) / 6 : 0} /></Abs>;
    if (after('frete')) { pill = {i: '🚚', t: '"FRETE DA DEVOLUÇÃO"', c: '#FF4D5A', a: c.frete}; m = {...m, expr: 'angry'}; }
    if (after('mais')) { pill = {i: '😱', t: 'MAIS R$ 150!', c: '#FF4D5A', a: c.mais}; m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.mais, 30)}; cam = -50; }
  }
  if (id === 's12') {
    dia = '20';
    pill = {i: '👟', t: 'E O TÊNIS?', c: '#FFFFFF', a: s0};
    const ex = interpolate(f, [s0, s0 + 22], [1300, 500], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
    const walking = f < s0 + 22;
    m = {...m, x: 720, expr: 'surprised', pose: POSES.down, look: -0.4};
    const open = after('chegou') ? Math.min(1, (f - c.chegou - 6) / 10) : 0;
    if (after('chegou')) { pill = {i: '📦', t: 'CHEGOU EM 2 DIAS', c: '#5DFF8A', a: c.chegou}; m = {...m, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: hop(f, c.chegou, 28)}; }
    if (after('sem')) pill = {i: '✅', t: 'SEM TAXA NENHUMA', c: '#5DFF8A', a: c.sem};
    extra = <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <Person P={ENTREGADOR} x={ex} y={1330} s={0.58} t={t} expr="smile" look={0.6} walk={walking ? (f - s0) / 9 : null} flip
        pose={walking ? POSES.walk : POSES.give} />
      <Person P={FILHO} x={870} y={1320 - Math.abs(Math.sin(t * 6)) * (after('chegou') ? 14 : 0)} s={0.4} t={t} expr={after('chegou') ? 'happy' : 'surprised'}
        look={-0.6} pose={after('chegou') ? {L: [160, 20], R: [160, 20]} : POSES.down} />
    </svg>;
    ui = <Abs x={300} y={840} s={pop(f, s0 + 10)}><CaixaTenis w={420} open={open} /></Abs>;
  }
  if (id === 's14') {
    dia = '21';
    pill = {i: '📆', t: 'NO DIA SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'smile', pose: POSES.hips};
    if (after('vibrou')) { pill = {i: '📳', t: 'O CELULAR VIBROU...', c: '#FFD84D', a: c.vibrou}; m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />}; }
    if (after('presa')) { pill = HOOK_PILL(c.presa); m = {...m, expr: 'worried', pose: PHONE, holdR: <CelMao />}; ui = <>
      <Abs x={300} y={830} s={pop(f, c.presa)}><SmsPhone n={2} /></Abs>
    </>; }
  }

  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${pan + cam}px)`}}>
        <Casa t={t} dia={dia} mes="DEZ" pal={1} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={CARLA} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} walk={m.walk} look={m.look}
            holdR={m.holdR ?? undefined} wiggle={m.wig} />
        </svg>
        {id === 's12' && extra}
      </div>
      {ui}
      {id !== 's12' && extra}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
