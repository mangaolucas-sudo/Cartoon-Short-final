import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, BIA, ENTREGADOR, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx, Nota} from './pixprops';
import * as P from './props';
import {Extrato, LINHAS, Valor, Contador, Streams, Sacolas, Linha} from './gprops';
import {camera, cutFlash} from './camera';

/* EP "R$ 412 à toa" — HISTÓRIA em cenários novos: quarto (noite), academia, porta do apê, sala de dia.
   Câmera viva só na camada da cena; cartões, pílula e legenda ficam fixos. Tudo reto (0°). */
const INK = '#262321';
const FPS = 30;
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r: rot = 0, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${Math.abs(rot) <= 12 ? 0 : rot}deg) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;
const LIGHTS = ['#FF4D5A', '#FFD84D', '#5DFF8A', '#6FB8FF', '#FF8AD8'];

/* ---------------- QUARTO À NOITE ---------------- */
export const Quarto: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill="#4A3A6A" />
    {W(13, (i) => <rect key={i} x={-60 + i * 96} y={0} width={44} height={1400} fill="#52427A" />)}
    {/* janela com a cidade à noite */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={560} y={210} width={420} height={420} fill="#1B2A4A" />
      {W(6, (i) => <rect key={i} x={572 + i * 68} y={420 - (i % 3) * 60} width={60} height={210 + (i % 3) * 60} fill={['#2A3A5E', '#334470', '#26355A'][i % 3]} strokeWidth={4} />)}
      {W(12, (i) => <rect key={`w${i}`} x={586 + (i % 6) * 68} y={460 + Math.floor(i / 6) * 70} width={18} height={24} fill={r(i + 3) > 0.35 ? '#FFE29A' : '#3A4A70'} strokeWidth={0} />)}
      <circle cx={900} cy={280} r={34} fill="#FFF3C9" strokeWidth={0} />
      <path d="M770 210 V630 M560 420 H980" />
    </g>
    {/* varal de luzinhas */}
    <path d="M-60 140 Q540 240 1140 140" stroke={INK} strokeWidth={5} fill="none" />
    {W(16, (i) => { const k = (i + 0.5) / 16; const xx = -60 + 1200 * k; const yy = 140 + 200 * k * (1 - k); const on = Math.floor(t * 4 + i * 1.7) % 2 === 0;
      return <circle key={i} cx={xx} cy={yy + 12} r={11} fill={on ? LIGHTS[i % 5] : '#4A4A52'} stroke={INK} strokeWidth={3} />; })}
    {/* pôsteres */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={30} y={260} width={200} height={260} fill="#F2B040" /><circle cx={130} cy={370} r={60} fill="#E0443A" />
      <rect x={260} y={300} width={160} height={200} fill="#6FB8FF" /><path d="M280 470 L340 360 L400 470 Z" fill="#2c9877" />
    </g>
    {/* cama */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={-40} y={880} width={560} height={90} rx={20} fill="#6B4024" />
      <rect x={-40} y={960} width={560} height={200} rx={20} fill="#E36A8E" />
      <rect x={0} y={900} width={180} height={90} rx={30} fill="#FFFDF5" />
      <path d="M200 960 h300 v200 h-300 Z" fill="#F28AB0" />
      {W(4, (i) => <circle key={i} cx={240 + i * 70} cy={1040} r={14} fill="#FFFDF5" strokeWidth={4} />)}
    </g>
    {/* escrivaninha + abajur + notebook */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={600} y={960} width={480} height={36} rx={8} fill="#8A5A2E" />
      <rect x={620} y={996} width={26} height={300} fill="#6B4024" /><rect x={1040} y={996} width={26} height={300} fill="#6B4024" />
      <path d="M720 960 l14 -120 h180 l14 120 Z" fill="#3A3A40" />
      <rect x={748} y={856} width={152} height={94} fill="#BFD8FF" strokeWidth={0} opacity={0.9} />
      <rect x={980} y={800} width={14} height={160} fill="#3A2A20" />
      <path d="M940 800 h94 l-20 -80 h-54 Z" fill="#FFD27A" style={{filter: 'drop-shadow(0 0 30px rgba(255,210,120,0.95))'}} />
      <rect x={640} y={900} width={60} height={60} rx={8} fill="#fff" strokeWidth={5} />
    </g>
    <ellipse cx={900} cy={1000} rx={300} ry={140} fill="rgba(255,220,140,0.12)" />
    {/* chão + tapete */}
    <rect x={-60} y={1290} width={1200} height={640} fill="#7A5A44" />
    {W(14, (i) => <path key={i} d={`M-60 ${1290 + i * 46} H1140`} stroke="#6A4C38" strokeWidth={4} />)}
    <ellipse cx={540} cy={1560} rx={520} ry={140} fill="#9A6AC8" stroke={INK} strokeWidth={8} />
    <ellipse cx={540} cy={1560} rx={430} ry={100} fill="none" stroke="#FFD84D" strokeWidth={10} strokeDasharray="30 20" />
  </svg>
);

/* ---------------- ACADEMIA VAZIA ---------------- */
export const Academia: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#DCE2E8" />
    <rect x={-60} y={0} width={1200} height={150} fill="#2A2A30" />
    {W(5, (i) => <rect key={i} x={-20 + i * 240} y={110} width={180} height={20} rx={8} fill="#FFFDF0" stroke={INK} strokeWidth={5} />)}
    <rect x={260} y={200} width={560} height={110} rx={14} fill="#E0443A" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={276} s={66} fill="#fff">ACADEMIA</Tx>
    {/* espelho */}
    <rect x={-40} y={360} width={1160} height={520} fill="#BFD8E8" stroke={INK} strokeWidth={8} />
    {W(4, (i) => <path key={i} d={`M${80 + i * 280} 380 l120 480`} stroke="#E8F4FA" strokeWidth={14} opacity={0.7} />)}
    {/* esteiras paradas com teia */}
    {W(3, (i) => <g key={i} stroke={INK} strokeWidth={7} transform={`translate(${40 + i * 360} 0)`}>
      <path d="M40 1060 l60 -240 h30 l-50 240 Z" fill="#3A3A40" />
      <rect x={70} y={790} width={120} height={60} rx={10} fill="#2A2A30" />
      <rect x={20} y={1040} width={280} height={60} rx={14} fill="#4A4A52" />
      <rect x={30} y={1050} width={260} height={20} rx={8} fill="#2A2A30" strokeWidth={4} />
      {i === 1 && <g stroke="#9A9AA6" strokeWidth={2.5} fill="none">
        {W(4, (k) => <circle key={k} cx={190} cy={800} r={14 + k * 14} />)}
        {W(6, (k) => <path key={`l${k}`} d={`M190 800 l${Math.cos(k) * 70} ${Math.sin(k) * 70}`} />)}
        <circle cx={190 + Math.sin(t * 2) * 6} cy={830 + Math.cos(t * 2) * 4} r={7} fill={INK} stroke="none" />
      </g>}
    </g>)}
    {/* suporte de halteres */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-40} y={1140} width={1160} height={30} rx={8} fill="#6B6B76" />
      {W(10, (i) => <g key={i}><rect x={-10 + i * 112} y={1110} width={18} height={40} rx={4} fill="#2A2A30" /><rect x={50 + i * 112} y={1110} width={18} height={40} rx={4} fill="#2A2A30" />
        <rect x={8 + i * 112} y={1124} width={42} height={12} fill="#9A9AA6" /></g>)}
    </g>
    {/* piso emborrachado */}
    <rect x={-60} y={1300} width={1200} height={640} fill="#3A3A40" />
    {W(8, (i) => W(5, (j) => <rect key={`${i}-${j}`} x={-60 + i * 150} y={1300 + j * 130} width={146} height={126} fill={(i + j) % 2 ? '#34343A' : '#404048'} />))}
  </svg>
);

/* ---------------- PORTA DO APÊ (delivery) ---------------- */
export const Porta: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#F2E2C4" />
    {W(7, (i) => <rect key={i} x={-60} y={i * 190} width={1200} height={6} fill="#E2CEA8" />)}
    {/* porta aberta + corredor */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={300} y={300} width={420} height={1000} fill="#3A3A40" />
      <rect x={320} y={320} width={380} height={980} fill="#8A9AAE" />
      {W(4, (i) => <rect key={i} x={340 + i * 90} y={360} width={70} height={110} fill="#FFE29A" strokeWidth={4} />)}
      <path d="M720 300 L860 350 V1260 L720 1300 Z" fill="#C0392B" />
      <circle cx={830} cy={820} r={12} fill="#FFD84D" />
      <rect x={880} y={700} width={60} height={90} rx={10} fill="#D8D2C4" />
      <circle cx={910} cy={760} r={12} fill="#E0443A" />
      <rect x={340} y={1240} width={340} height={60} rx={10} fill="#8A5A2E" />
    </g>
    <Tx x={510} y={1282} s={34} fill="#FFE8B8">BEM-VINDO</Tx>
    {/* sapateira + cabideiro */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-30} y={1000} width={280} height={280} fill="#B07A48" />
      {W(2, (j) => <rect key={j} x={-10} y={1020 + j * 130} width={240} height={110} fill="#8A5A2E" strokeWidth={4} />)}
      {W(3, (i) => <ellipse key={i} cx={30 + i * 70} cy={1110} rx={28} ry={14} fill={['#E0443A', '#2f6fd0', '#FFFDF5'][i]} strokeWidth={4} />)}
      <rect x={60} y={420} width={16} height={560} fill="#6B4024" />
      <path d="M68 440 h-60 M68 440 h60" strokeWidth={10} />
      <path d="M8 450 q-20 120 20 260 h80 q30 -140 0 -260 Z" fill="#2c9877" />
    </g>
    {/* planta */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={960} y={1140} width={120} height={140} rx={14} fill="#C9553A" />
      <path d="M1020 1140 q-80 -180 -20 -320 q50 150 20 320 q60 -190 120 -240 q-10 160 -120 240" fill="#3CAB8A" />
    </g>
    <rect x={-60} y={1300} width={1200} height={640} fill="#B48C64" />
    {W(10, (i) => <path key={i} d={`M${-60 + i * 130} 1300 l-60 640`} stroke="#9A7650" strokeWidth={5} />)}
  </svg>
);

/* ---------------- SALA DE DIA (final feliz) ---------------- */
export const SalaDia: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill="#FFF6D8" />
    {W(12, (i) => <rect key={i} x={-60 + i * 100} y={0} width={50} height={1400} fill="#FFEFC4" />)}
    <g stroke={INK} strokeWidth={10}>
      <rect x={120} y={200} width={840} height={460} fill="#9FD6F2" />
      <circle cx={820} cy={320} r={60} fill="#FFE29A" strokeWidth={0} />
      {W(3, (i) => <g key={i} transform={`translate(${((i * 300 + t * 16) % 1000) + 60} ${260 + i * 50})`} fill="#fff" strokeWidth={0}>
        <ellipse rx={60} ry={24} /><ellipse cx={40} cy={-12} rx={40} ry={22} /></g>)}
      {W(5, (i) => <path key={`m${i}`} d={`M${120 + i * 210} 660 q100 -${80 + (i % 2) * 60} 210 0`} fill="#8AC878" strokeWidth={5} />)}
      <path d="M540 200 V660 M120 430 H960" />
    </g>
    {[100, 980].map((x, k) => <path key={k} d={`M${x} 170 q${k ? 40 : -40} 260 ${k ? 10 : -10} 520 h${k ? 70 : -70} q${k ? 20 : -20} -260 ${k ? -10 : 10} -520 Z`}
      fill="#F2B040" stroke={INK} strokeWidth={7} />)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={140} y={940} width={800} height={230} rx={40} fill="#2c9877" />
      <rect x={180} y={990} width={720} height={120} rx={30} fill="#3CAB8A" />
      <rect x={110} y={970} width={110} height={260} rx={40} fill="#2c9877" />
      <rect x={860} y={970} width={110} height={260} rx={40} fill="#2c9877" />
      <rect x={170} y={1130} width={740} height={110} rx={24} fill="#238466" />
      <rect x={260} y={1000} width={130} height={110} rx={22} fill="#FFD84D" />
      <rect x={700} y={1000} width={130} height={110} rx={22} fill="#E36A8E" />
    </g>
    <g stroke={INK} strokeWidth={7}>
      <rect x={-30} y={1120} width={130} height={160} rx={14} fill="#C9553A" />
      <path d="M35 1120 q-80 -200 -20 -360 q50 170 20 360 q60 -210 120 -260 q-10 170 -120 260" fill="#3CAB8A" />
    </g>
    <rect x={-60} y={1290} width={1200} height={640} fill="#D8B88A" />
    {W(14, (i) => <path key={i} d={`M-60 ${1290 + i * 46} H1140`} stroke="#C8A878" strokeWidth={4} />)}
    <ellipse cx={540} cy={1560} rx={520} ry={140} fill="#E0662A" stroke={INK} strokeWidth={8} />
  </svg>
);

const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#C9A8FF" />
  </g>
);
const Tag: React.FC<{txt: string; bg?: string}> = ({txt, bg = '#E0443A'}) => (
  <div style={{background: bg, border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 54px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);
const Balao: React.FC<{txt: string}> = ({txt}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: '900 46px InterD', color: '#1E120B', whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's12', 's14']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const SHOCK: Pose = {L: [165, 20], R: [165, 20]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '💸', t: 'PRA ONDE FOI?', c: '#FFD84D', a});
const all = (on: number): Linha[] => LINHAS.map((l) => ({...l, on}));

/* coluna fixa dos cartões: x 300 · etiquetas de apoio: x 760 */
export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, tag: React.ReactNode = null, back: React.ReactNode = null, fx: React.ReactNode = null;
  let scen: 'quarto' | 'academia' | 'porta' | 'sala' = 'quarto';
  let m = {x: 770, y: 1320, expr: 'neutral' as any, pose: POSES.down as Pose, walk: null as number | null, holdR: null as React.ReactNode, dy: 0, look: -0.5, wig: 0};
  let pill: Pill = HOOK_PILL(0);
  const lineOn = (i: number, a?: number) => (a === undefined ? 0 : Math.max(0, Math.min(1, (f - a) / 8)));

  if (id === 's1') {
    m = {...m, expr: 'shock', pose: SHOCK, dy: hop(f, 2, 34)};
    ui = <Abs x={300} y={860}><Extrato lines={all(1)} total="−R$ 412/MÊS" totalOn={1} /></Abs>;
    if (f >= 3) tag = <Abs x={760} y={540} s={pop(f, 3)}><Tag txt="TODO MÊS 😱" /></Abs>;
  }
  if (id === 's2') {
    pill = {i: '💼', t: 'A BIA GANHA R$ 2.800', c: '#5DFF8A', a: s0};
    m = {...m, expr: 'happy', pose: POSES.hips};
    ui = <Abs x={300} y={820} s={pop(f, s0)}><Valor top="SALÁRIO" v="R$ 2.800" /></Abs>;
    if (after('dia20')) { pill = {i: '📆', t: 'DIA 20: ZERADA', c: '#FF4D5A', a: c.dia20}; m = {...m, expr: 'shock', pose: SHOCK, dy: hop(f, c.dia20, 30)};
      ui = <Abs x={300} y={820} s={pop(f, c.dia20)}><Valor top="DIA 20 · SALDO" v="R$ 0,00" col="#E0443A" /></Abs>; }
    if (after('jurava')) { pill = {i: '🤷', t: '"NÃO GASTO COM NADA"', c: '#FFFFFF', a: c.jurava}; m = {...m, expr: 'smug', pose: POSES.shrug, dy: 0};
      tag = <Abs x={760} y={560} s={pop(f, c.jurava)}><Balao txt="NÃO GASTO NADA! 🤷" /></Abs>; }
    if (after('abriu')) { pill = {i: '🔍', t: 'ABRIU O EXTRATO', c: '#FFFFFF', a: c.abriu}; m = {...m, expr: 'worried', pose: PHONE, holdR: <CelMao />}; tag = null;
      ui = <Abs x={300} y={860} s={pop(f, c.abriu)}><Extrato lines={all(0)} /></Abs>; }
  }
  if (id === 's3') {
    pill = {i: '📺', t: '3 STREAMINGS ESQUECIDOS', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao />, dy: hop(f, s0 + 2, 20)};
    ui = <Abs x={300} y={860}><Extrato lines={LINHAS.map((l, i) => ({...l, on: i === 0 ? lineOn(0, s0 + 4) : 0}))} /></Abs>;
    tag = <Abs x={760} y={500} s={pop(f, s0 + 8) * 0.62}><Streams /></Abs>;
    if (after('v85')) { pill = {i: '💸', t: '−R$ 85', c: '#FF4D5A', a: c.v85}; m = {...m, expr: 'shock', pose: SHOCK}; }
  }
  if (id === 's4') {
    scen = 'academia';
    pill = {i: '🏋️', t: 'A ACADEMIA QUE ELA NÃO VAI', c: '#FFFFFF', a: s0};
    m = {...m, x: 760, expr: 'worried', pose: POSES.shrug, look: -0.3};
    ui = <Abs x={300} y={830} s={pop(f, s0 + 3)}><Valor top="ACADEMIA" v="−R$ 99" col="#E0443A" sub="ÚLTIMA VEZ: MARÇO" /></Abs>;
    if (after('marco')) { pill = {i: '🕸️', t: 'DESDE MARÇO...', c: '#FFD84D', a: c.marco}; m = {...m, expr: 'sad', pose: POSES.down}; }
    if (after('v99')) { pill = {i: '💸', t: '−R$ 99 POR MÊS', c: '#FF4D5A', a: c.v99}; m = {...m, expr: 'shock', pose: SHOCK, dy: hop(f, c.v99, 24)}; }
  }
  if (id === 's5') {
    scen = 'porta';
    pill = {i: '🛵', t: 'TAXA DE ENTREGA', c: '#FFFFFF', a: s0};
    const ex = interpolate(f, [s0, s0 + 18], [1250, 600], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
    back = <Person P={ENTREGADOR} x={ex} y={1330} s={0.58} t={t} expr="smile" look={0.6} flip walk={f < s0 + 18 ? (f - s0) / 9 : null}
      pose={f < s0 + 18 ? POSES.walk : POSES.give} />;
    m = {...m, x: 860, expr: 'happy', pose: POSES.give};
    const n = Math.min(8, 1 + Math.floor(Math.max(0, f - s0) / 5));
    ui = <Abs x={300} y={860} s={pop(f, s0)}><div style={{width: 380, boxSizing: 'border-box', background: '#FFFDF5', border: '10px solid #1E120B', borderRadius: 26, padding: '10px 20px', textAlign: 'center'}}>
      <Sacolas w={320} n={n} /><div style={{font: '900 44px InterD', color: '#1E120B'}}>{n} PEDIDOS</div></div></Abs>;
    if (after('v140')) { pill = {i: '💸', t: '−R$ 140 SÓ DE TAXA', c: '#FF4D5A', a: c.v140}; m = {...m, expr: 'shock', pose: SHOCK, dy: hop(f, c.v140, 26)};
      tag = <Abs x={760} y={540} s={pop(f, c.v140)}><Tag txt="−R$ 140" /></Abs>; }
  }
  if (id === 's6') {
    pill = {i: '😡', t: 'COBRANÇAS QUE ELA NÃO PEDIU', c: '#FF4D5A', a: s0};
    m = {...m, expr: 'angry', pose: POSES.hips, wig: 0};
    ui = <Abs x={300} y={860}><Extrato lines={LINHAS.map((l, i) => ({...l, on: i < 3 ? 1 : i === 3 ? lineOn(3, c.seg) : lineOn(4, c.pac)}))} /></Abs>;
    if (after('seg')) { pill = {i: '🛡️', t: 'SEGURO QUE NÃO PEDIU', c: '#FF4D5A', a: c.seg}; m = {...m, expr: 'angry', pose: {L: [8, 0], R: [150, 15]}}; }
    if (after('pac')) { pill = {i: '🏦', t: 'PACOTE QUE NÃO PEDIU', c: '#FF4D5A', a: c.pac}; m = {...m, expr: 'angry', pose: POSES.hips, dy: hop(f, c.pac, 22)}; }
  }
  if (id === 's7') {
    pill = {i: '🧮', t: 'SOMOU TUDO', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'worried', pose: PHONE, holdR: <CelMao />};
    const k = after('v412') ? 1 : Math.max(0, (f - s0) / Math.max(1, (c.v412 ?? s0 + 30) - s0));
    ui = !after('ano')
      ? <Abs x={300} y={850} s={pop(f, s0)}><Contador k={k} to={412} /></Abs>
      : <Abs x={300} y={850} s={pop(f, c.ano)}><Contador k={1} to={4944} suffix="/ANO" /></Abs>;
    if (after('v412')) { pill = {i: '😱', t: 'R$ 412 POR MÊS!', c: '#FF4D5A', a: c.v412}; m = {...m, expr: 'shock', pose: SHOCK, dy: hop(f, c.v412, 34), holdR: null}; }
    if (after('ano')) { pill = {i: '💸', t: 'QUASE R$ 5 MIL POR ANO', c: '#FF4D5A', a: c.ano};
      fx = <>{W(6, (i) => { const kk = ((f - c.ano) / 34 + i / 6) % 1;
        return <Abs key={i} x={700 + kk * 320} y={900 - kk * 520 + Math.sin(kk * 9 + i) * 30} r={kk * 360} s={0.8}><Nota w={150} /></Abs>; })}</>; }
  }
  if (id === 's12') {
    scen = 'sala';
    pill = {i: '✂️', t: 'RESOLVEU NUMA TARDE', c: '#5DFF8A', a: s0};
    m = {...m, expr: 'happy', pose: POSES.hips};
    const fill = after('v400') ? 1 : Math.min(0.9, (f - s0) / 60);
    ui = <Abs x={300} y={850} s={pop(f, s0)}><div style={{width: 420, boxSizing: 'border-box', background: '#FFFDF5', border: '10px solid #1E120B', borderRadius: 26, padding: 16, textAlign: 'center'}}>
      <P.Piggy size={360} /><div style={{font: '900 60px InterD', color: '#2c9877'}}>+R$ {Math.round(400 * fill)}</div></div></Abs>;
    fx = <>{W(5, (i) => { const kk = ((f - s0) / 24 + i / 5) % 1; if (after('v400') && f > c.v400 + 20) return null;
      return <div key={i} style={{position: 'absolute', left: 280 + (i % 2) * 40, top: 520 + kk * 200, fontSize: 64, opacity: 1 - kk}}>🪙</div>; })}</>;
    if (after('v400')) { pill = {i: '🤑', t: 'SOBRARAM R$ 400!', c: '#5DFF8A', a: c.v400}; m = {...m, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: Math.abs(Math.sin(t * 7)) * 16}; }
  }
  if (id === 's14') {
    pill = {i: '📆', t: 'NO MÊS SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'smile', pose: PHONE, holdR: <CelMao />};
    const nova = after('nova') ? Math.min(1, (f - c.nova) / 8) : 0;
    ui = <Abs x={300} y={860} s={pop(f, s0)}><Extrato lines={all(0)} nova={nova} /></Abs>;
    if (after('nova')) { pill = HOOK_PILL(c.nova); m = {...m, expr: 'shock', pose: SHOCK, dy: hop(f, c.nova, 30), holdR: null};
      ui = <Abs x={300} y={860}><Extrato lines={all(1)} total="−R$ 412/MÊS" totalOn={1} /></Abs>; }
  }

  // câmera: rosto da personagem (pés em m.y, cabeça ~0,6 × 740 acima)
  const face = {x: m.x, y: m.y - m.dy - 450};
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], face, 1.3);
  const flash = cutFlash(f, shots);
  const Bg = scen === 'academia' ? <Academia t={t} /> : scen === 'porta' ? <Porta t={t} /> : scen === 'sala' ? <SalaDia t={t} /> : <Quarto t={t} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {Bg}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {back}
          <Person P={BIA} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} walk={m.walk} look={m.look}
            holdR={m.holdR ?? undefined} wiggle={m.wig} />
        </svg>
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      {fx}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
