import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, JULIA, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {ChatPhone} from './props5';
import {Tx, SiteLoja, TelaPix, Comprovante, LOJA, GOLPE} from './pixprops';

/* EP "Pix trocado" — partes da HISTÓRIA no cenário cheio (câmera aberta, boneca menor).
   Sem zoom: só cortes laterais e deslocamento. */
const INK = '#262321';
const FPS = 30;
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const LIGHTS = ['#FF4D5A', '#FFD84D', '#5DFF8A', '#6FB8FF', '#FF8AD8'];
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r: rot = 0, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;

/* ---------------- APARTAMENTO DA JÚLIA (dia, com enfeites de Natal) ---------------- */
export const Casa: React.FC<{t: number; dia?: string; mes?: string; pal?: number}> = ({t, dia = '30', mes, pal = 0}) => {
  const C = pal ? {wall: '#F2D8B0', dot: '#E8C898', base: '#D8A878', line: '#A8703F', rug: '#C0392B', rug2: '#FFD84D'} : {wall: '#CFE3DC', dot: '#B8D4CA', base: '#9CC0B4', line: '#5E8A7C', rug: '#2f6fd0', rug2: '#FFD84D'};
  return (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill={C.wall} />
    {W(12, (i) => <circle key={i} cx={-20 + (i % 6) * 220} cy={120 + Math.floor(i / 6) * 260} r={8} fill={C.dot} />)}
    <rect x={-60} y={1120} width={1200} height={280} fill={C.base} />
    <rect x={-60} y={1110} width={1200} height={22} fill={C.line} stroke={INK} strokeWidth={6} />
    {/* janela de dia */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={430} y={200} width={420} height={460} fill="#9FD6F2" />
      {W(6, (i) => <rect key={i} x={442 + i * 68} y={420 - (i % 3) * 60} width={60} height={240 + (i % 3) * 60} fill={['#E2C8A8', '#D8B898', '#EAD6B8'][i % 3]} strokeWidth={4} />)}
      {W(2, (i) => <g key={`n${i}`} transform={`translate(${((i * 260 + t * 14) % 520) + 420} ${260 + i * 50})`} fill="#fff" strokeWidth={0}>
        <ellipse rx={50} ry={20} /><ellipse cx={34} cy={-10} rx={34} ry={18} /></g>)}
      <path d="M640 200 V660 M430 430 H850" />
    </g>
    <circle cx={640} cy={190} r={46} fill="none" stroke="#2c9877" strokeWidth={18} />
    <path d="M618 232 l22 -16 l22 16" fill="#E0443A" stroke={INK} strokeWidth={4} />
    {/* varal de luz */}
    <path d="M-60 120 Q540 220 1140 120" stroke={INK} strokeWidth={5} fill="none" />
    {W(16, (i) => { const k = (i + 0.5) / 16; const xx = -60 + 1200 * k; const yy = 120 + 200 * k * (1 - k); const on = Math.floor(t * 4 + i * 1.7) % 2 === 0;
      return <ellipse key={i} cx={xx} cy={yy + 14} rx={9} ry={14} fill={on ? LIGHTS[i % 5] : '#4A4A52'} stroke={INK} strokeWidth={3} />; })}
    {/* estante com livros */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-30} y={300} width={360} height={780} fill="#B07A48" />
      {W(4, (j) => <g key={j}>
        <rect x={-10} y={330 + j * 186} width={320} height={160} fill="#8A5A2E" strokeWidth={4} />
        {W(6, (i) => <rect key={i} x={2 + i * 50} y={330 + j * 186 + 160 - (80 + r(i + j * 7) * 60)} width={40} height={80 + r(i + j * 7) * 60}
          fill={['#E0443A', '#2f6fd0', '#F2B040', '#2c9877', '#9A6AC8', '#E8D7B0'][(i + j) % 6]} strokeWidth={3} />)}
      </g>)}
    </g>
    {/* calendário de parede */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={890} y={260} width={180} height={200} rx={14} fill="#FFFDF5" />
      <rect x={890} y={260} width={180} height={56} rx={14} fill="#E0443A" />
    </g>
    <Tx x={980} y={302} s={34} fill="#fff">{mes ?? (dia === '30' ? 'NOV' : 'DEZ')}</Tx>
    <Tx x={980} y={420} s={96} fill={INK}>{dia}</Tx>
    {/* mesa com laptop e cadeira */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={860} y={760} width={60} height={60} rx={8} fill="#C9553A" />
      <path d="M890 760 q-40 -90 -10 -160 q20 70 10 160 q20 -100 60 -120 q-6 80 -60 120" fill="#3CAB8A" />
      <rect x={620} y={1000} width={500} height={40} rx={10} fill="#8A5A2E" />
      <rect x={640} y={1040} width={30} height={250} fill="#6B4024" /><rect x={1070} y={1040} width={30} height={250} fill="#6B4024" />
      <path d="M800 1000 l20 -150 h220 l20 150 Z" fill="#3A3A40" />
      <rect x={836} y={866} width={192} height={120} rx={6} fill="#6FB8FF" strokeWidth={0} opacity={0.85} />
      <rect x={760} y={990} width={330} height={16} rx={8} fill="#9A9AA6" />
      <rect x={660} y={960} width={70} height={40} rx={8} fill="#fff" strokeWidth={5} />
    </g>
    {/* árvore pequena + presentes */}
    <g transform="translate(30 1300)" stroke={INK} strokeWidth={6}>
      <rect x={-14} y={-40} width={28} height={50} fill="#6B4024" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${-110 + k * 26} ${-40 - k * 100} L0 ${-180 - k * 100} L${110 - k * 26} ${-40 - k * 100} Z`} fill={['#1F7A55', '#238A60', '#2c9877'][k]} />)}
      {W(9, (i) => { const on = Math.floor(t * 3 + i) % 3 !== 0;
        return <circle key={i} cx={(r(i + 4) * 2 - 1) * (70 - (i % 3) * 20)} cy={-80 - (i % 3) * 100 - r(i) * 40} r={10} fill={on ? LIGHTS[i % 5] : '#3A3A40'} strokeWidth={3} />; })}
      <path d="M0 -440 l12 24 l26 3 l-20 18 l6 26 l-24 -14 l-24 14 l6 -26 l-20 -18 l26 -3 Z" fill="#FFD84D" strokeWidth={4} />
    </g>
    {/* chão + tapete */}
    <rect x={-60} y={1300} width={1200} height={620} fill="#C9A27A" />
    {W(14, (i) => <path key={i} d={`M-60 ${1300 + i * 46} H1140`} stroke="#B48C64" strokeWidth={4} />)}
    <ellipse cx={560} cy={1560} rx={540} ry={150} fill={C.rug} stroke={INK} strokeWidth={8} />
    <ellipse cx={560} cy={1560} rx={450} ry={110} fill="none" stroke="#FFD84D" strokeWidth={10} strokeDasharray="30 20" />
    {/* gato dormindo */}
    <g transform={`translate(300 ${1380 + Math.sin(t * 2) * 2})`} stroke={INK} strokeWidth={6}>
      <ellipse cx={0} cy={0} rx={70} ry={36} fill="#E8A04A" />
      <circle cx={-58} cy={-18} r={30} fill="#E8A04A" />
      <path d="M-80 -38 l-4 -26 l20 16 Z M-48 -42 l8 -24 l8 26 Z" fill="#E8A04A" strokeWidth={5} />
      <path d="M-70 -18 q6 4 12 0 M-50 -18 q6 4 12 0" fill="none" strokeWidth={4} />
    </g>
    {[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <Tx key={i} x={220 + k * 30} y={1330 - k * 80} s={30 + i * 4} fill={`rgba(38,35,33,${0.6 * (1 - k)})`}>z</Tx>; })}
  </svg>
  );
};

const CelMao: React.FC = () => (
  <g transform="translate(-6 -70)">
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#C9A8FF" />
  </g>
);
const Balao: React.FC<{txt: string; col?: string}> = ({txt, col = '#E0443A'}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '10px 28px', font: '900 54px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's5', 's13']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const PHONE_SHOCK: Pose = {L: [165, 20], R: [40, -125]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '💸', t: 'A LOJA NÃO RECEBEU?', c: '#FFD84D', a});

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c} = x;
  const id = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0)?.id ?? 's1';
  const pan = Math.sin(t * 0.5) * 12;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null;
  let cam = 0, dia = '30';
  let m = {x: 760, y: 1310, expr: 'neutral' as any, pose: POSES.down as Pose, walk: null as number | null, holdR: null as React.ReactNode, dy: 0, look: -0.5, wig: 0};
  let pill: Pill = HOOK_PILL(0);
  const hookUI = (a: number, still: boolean) => <>
    <Abs x={300} y={820}><Comprovante para={GOLPE} bad={1} /></Abs>
    {(still || f >= a) && <Abs x={770} y={560} s={still ? 1 : pop(f, a)} r={4}><Balao txt="NÃO RECEBEMOS 😕" /></Abs>}
  </>;

  if (id === 's1') {
    m = {...m, expr: f >= 3 ? 'shock' : 'worried', pose: f >= 3 ? PHONE_SHOCK : PHONE, holdR: <CelMao />, dy: hop(f, 3, 30)};
    ui = hookUI(3, false);
  }
  if (id === 's2') {
    pill = {i: '🎁', t: 'PRESENTE DE NATAL', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'happy', pose: {L: [8, 0], R: [150, 15]}, look: -0.6};
    if (after('n400')) pill = {i: '🏷️', t: 'R$ 400 NO PIX', c: '#5DFF8A', a: c.n400};
    if (after('desconto')) { pill = {i: '🤑', t: 'COM DESCONTO!', c: '#5DFF8A', a: c.desconto}; m = {...m, expr: 'happy', pose: POSES.hips, dy: hop(f, c.desconto, 28)}; cam = -60; }
    ui = <Abs x={300 - cam} y={820} s={pop(f, s0)}><SiteLoja press={after('desconto') && Math.floor(f / 6) % 2 === 0} /></Abs>;
  }
  if (id === 's3') {
    pill = {i: '📋', t: 'COPIOU O CÓDIGO', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'smile', pose: PHONE, holdR: <CelMao />};
    const k = Math.min(1, (f - s0) / 16);
    if (!after('comp')) ui = <Abs x={300} y={820} s={pop(f, s0)}><TelaPix k={k} copied={f >= s0 + 18} /></Abs>;
    if (after('pagou')) pill = {i: '✅', t: 'PAGOU R$ 400', c: '#5DFF8A', a: c.pagou};
    if (after('comp')) { pill = {i: '🧾', t: 'COMPROVANTE NA MÃO', c: '#5DFF8A', a: c.comp}; cam = -50;
      ui = <Abs x={300 - cam} y={820} s={pop(f, c.comp)}><Comprovante para={GOLPE} hiValor /></Abs>; }
    if (after('certinho')) { pill = {i: '😌', t: 'CERTINHO...', c: '#FFFFFF', a: c.certinho}; m = {...m, expr: 'happy', pose: {L: [160, 20], R: [40, -125]}, dy: hop(f, c.certinho, 26)}; }
  }
  if (id === 's4') {
    const days = ['30', '1', '2', '3'];
    const di = Math.min(3, Math.max(0, Math.floor((f - s0) / 9)));
    dia = days[di];
    pill = {i: '📆', t: '3 DIAS DEPOIS...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'worried', pose: POSES.hips, look: -0.2, dy: (f - s0) < 36 ? Math.abs(Math.sin(f / 3)) * 6 : 0};
    if (after('nada')) { pill = {i: '📦', t: 'NADA DA AIR FRYER', c: '#FF4D5A', a: c.nada}; m = {...m, expr: 'sad', pose: POSES.shrug}; }
    if (after('mandou')) {
      pill = {i: '💬', t: 'MANDOU O COMPROVANTE', c: '#FFFFFF', a: c.mandou}; cam = -40;
      m = {...m, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
      const msgs = [{me: true, text: 'PAGUEI! 🧾 R$ 400'}, ...(after('resp') ? [{me: false, text: 'NÃO CAIU AQUI 😕'}] : [])];
      ui = <Abs x={300 - cam} y={830} s={pop(f, c.mandou)}><ChatPhone w={420} msgs={msgs} title={LOJA} /></Abs>;
    }
    if (after('resp')) { pill = {i: '😨', t: '"ESSE PIX NÃO CAIU AQUI"', c: '#FF4D5A', a: c.resp}; m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.resp, 26)}; }
  }
  if (id === 's5') {
    pill = {i: '🔍', t: 'ELA OLHOU DE NOVO', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'worried', pose: PHONE, holdR: <CelMao />, look: -0.8};
    const bad = after('jss') ? (f - c.jss) / 6 : 0;
    if (after('jss')) { pill = {i: '🚨', t: 'FOI PRA OUTRA PESSOA!', c: '#FF4D5A', a: c.jss}; m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.jss, 32)}; cam = -60; }
    const lk = Math.min(1, (f - s0) / 14);
    ui = <>
      <Abs x={300 - cam} y={820} s={pop(f, s0)}><Comprovante para={GOLPE} bad={bad} /></Abs>
      <div style={{position: 'absolute', left: 300 - cam + interpolate(lk, [0, 1], [260, 0]), top: 1000 + interpolate(lk, [0, 1], [200, 0]), transform: 'translate(-50%, -50%)',
        opacity: lk}}><svg width={240} height={240} viewBox="-120 -120 240 240" style={{overflow: 'visible'}}>
          <circle r={86} fill="rgba(255,255,255,0.12)" stroke="#1E120B" strokeWidth={14} />
          <path d="M62 62 L118 118" stroke="#1E120B" strokeWidth={24} strokeLinecap="round" /></svg></div>
    </>;
  }
  if (id === 's13') {
    // loop: no dia seguinte, outro Pix… e volta ao quadro 0
    dia = '4';
    pill = {i: '📆', t: 'NO DIA SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'smile', pose: PHONE, holdR: <CelMao />};
    if (!after('nome')) ui = <Abs x={300} y={820} s={pop(f, s0)}><TelaPix k={Math.min(1, (f - s0) / 16)} copied={f >= s0 + 22} /></Abs>;
    if (after('pagar')) pill = {i: '💳', t: 'FOI PAGAR OUTRO PIX', c: '#FFFFFF', a: c.pagar};
    if (after('nome')) { pill = HOOK_PILL(c.nome); m = {...m, expr: 'worried'}; ui = <>
      <Abs x={300} y={820} s={pop(f, c.nome)}><Comprovante para={GOLPE} bad={1} /></Abs>
      {f >= c.nome + 10 && <Abs x={770} y={560} s={pop(f, c.nome + 10)} r={4}><Balao txt="NÃO RECEBEMOS 😕" /></Abs>}
    </>; }
  }

  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${pan + cam}px)`}}>
        <Casa t={t} dia={dia} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Person P={JULIA} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} walk={m.walk} look={m.look}
            holdR={m.holdR ?? undefined} wiggle={m.wig} />
        </svg>
      </div>
      {ui}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
