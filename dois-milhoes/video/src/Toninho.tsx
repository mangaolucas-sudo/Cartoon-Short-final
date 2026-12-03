import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, TONINHO, MARIA, LIA, OFICIAL, BENTO, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {PixRecebido, DiaStamp, Sonho, Folha, Contas, Devolve} from './mprops';
import {camera, cutFlash} from './camera';

/* EP "Dois milhões por engano" — a história contada em cenas, frase a frase.
   Cozinha da família (a comida da mesa muda a cada dia), concessionária, agência de viagem; o Dr. Bento entra na cozinha.
   Câmera viva só na cena; cartões, carimbos e textos fixos e retos. */
const INK = '#262321';
const FPS = 30;
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

type Comida = 'feijao' | 'pizza' | 'churrasco';
/* ---------------- SALA DE JANTAR ACONCHEGANTE (noite, luz quente de cinema) ---------------- */
const Cozinha: React.FC<{t: number; dia: string}> = ({t, dia}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs>
      <radialGradient id="luzQ" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stopColor="#FFE2A8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE2A8" stopOpacity="0" /></radialGradient>
      <linearGradient id="paredeQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4A2E" /><stop offset="1" stopColor="#A8683E" /></linearGradient>
    </defs>
    <rect x={-60} y={0} width={1200} height={1400} fill="url(#paredeQ)" />
    {/* lambris de madeira */}
    <rect x={-60} y={980} width={1200} height={420} fill="#5A3418" />
    {W(13, (i) => <rect key={i} x={-50 + i * 92} y={1000} width={80} height={380} rx={6} fill="#6B4024" stroke={INK} strokeWidth={3} />)}
    {/* janela grande com chuva fina e cortinas */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={600} y={170} width={420} height={460} fill="#16233F" />
      {W(14, (i) => <circle key={i} cx={620 + r(i) * 380} cy={190 + r(i + 3) * 200} r={3} fill="#FFF6C9" strokeWidth={0} opacity={0.5 + 0.5 * ((Math.sin(t * 2 + i) + 1) / 2)} />)}
      {W(5, (i) => <rect key={`p${i}`} x={612 + i * 82} y={430 - (i % 2) * 60} width={74} height={200 + (i % 2) * 60} fill="#22325A" strokeWidth={4} />)}
      {W(10, (i) => <rect key={`l${i}`} x={630 + (i % 5) * 80} y={470 + Math.floor(i / 5) * 70} width={16} height={22} fill="#FFD27A" strokeWidth={0} />)}
      {W(16, (i) => { const k = ((t * 1.2 + r(i)) % 1); return <path key={`c${i}`} d={`M${620 + r(i + 9) * 380} ${180 + k * 440} l-6 26`} stroke="#9FB8D8" strokeWidth={3} opacity={0.6} />; })}
      <path d="M810 170 V630 M600 400 H1020" />
    </g>
    {[570, 1050].map((x, k) => <path key={k} d={`M${x} 140 q${k ? 40 : -40} 300 ${k ? 10 : -10} 560 h${k ? 70 : -70} q${k ? 20 : -20} -280 ${k ? -10 : 10} -560 Z`}
      fill="#8E2A22" stroke={INK} strokeWidth={7} />)}
    <rect x={530} y={128} width={560} height={18} rx={9} fill="#3A2A20" stroke={INK} strokeWidth={5} />
    {/* estante com livros, porta-retratos e plantas */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-40} y={220} width={380} height={720} fill="#4A2A14" />
      {W(3, (j) => <rect key={j} x={-20} y={250 + j * 230} width={340} height={200} fill="#3A2010" strokeWidth={4} />)}
      {W(6, (i) => <rect key={i} x={-6 + i * 50} y={250 + 200 - (110 + r(i) * 50)} width={42} height={110 + r(i) * 50} fill={['#C0392B', '#2f6fd0', '#E8B94A', '#2c9877', '#9A6AC8', '#E8D7B0'][i]} strokeWidth={3} />)}
      <rect x={10} y={530} width={120} height={140} fill="#FFFDF5" /><rect x={22} y={542} width={96} height={116} fill="#F2B040" />
      <circle cx={70} cy={590} r={22} fill="#E3A97F" strokeWidth={3} /><circle cx={50} cy={630} r={14} fill="#E36A8E" strokeWidth={3} /><circle cx={92} cy={632} r={14} fill="#4FA0B5" strokeWidth={3} />
      <rect x={180} y={600} width={80} height={70} rx={8} fill="#C9553A" /><path d="M220 600 q-40 -80 -10 -150 q30 70 10 150 q30 -90 70 -110 q-6 80 -70 110" fill="#3CAB8A" />
      {W(5, (i) => <rect key={`b${i}`} x={-6 + i * 64} y={720 + 200 - (90 + r(i + 5) * 60)} width={56} height={90 + r(i + 5) * 60} fill={['#8E2A22', '#E8B94A', '#2c9877', '#E8D7B0', '#2f6fd0'][i]} strokeWidth={3} />)}
    </g>
    {/* calendário e relógio (os dias passando) */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={390} y={240} width={150} height={170} rx={12} fill="#FFFDF5" /><rect x={390} y={240} width={150} height={46} rx={12} fill="#E0443A" />
      <circle cx={465} cy={500} r={44} fill="#FFFDF5" />
      <path d={`M465 500 L${465 + Math.sin(t * 6) * 32} ${500 - Math.cos(t * 6) * 32}`} strokeWidth={5} />
    </g>
    <Tx x={465} y={274} s={26} fill="#fff">DEZ</Tx>
    <Tx x={465} y={378} s={76} fill={INK}>{dia}</Tx>
    {/* varal de luzinhas quentes */}
    <path d="M-60 110 Q540 200 1140 110" stroke={INK} strokeWidth={4} fill="none" />
    {W(18, (i) => { const k = (i + 0.5) / 18; const xx = -60 + 1200 * k; const yy = 110 + 180 * k * (1 - k);
      return <circle key={i} cx={xx} cy={yy + 10} r={8} fill="#FFD27A" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} style={{filter: 'drop-shadow(0 0 8px #FFD27A)'}} />; })}
    {/* lustre sobre a mesa */}
    <path d="M540 0 V700" stroke={INK} strokeWidth={5} />
    <path d="M440 700 h200 l-40 -70 h-120 Z" fill="#E8B94A" stroke={INK} strokeWidth={7} />
    <ellipse cx={540} cy={1250} rx={620} ry={520} fill="url(#luzQ)" />
    {/* piso + tapete */}
    <rect x={-60} y={1400} width={1200} height={540} fill="#4A2A14" />
    {W(12, (i) => <path key={i} d={`M-60 ${1400 + i * 46} H1140`} stroke="#3A2010" strokeWidth={4} />)}
    <ellipse cx={540} cy={1640} rx={560} ry={150} fill="#8E2A22" stroke={INK} strokeWidth={8} />
  </svg>
);
/* encostos das cadeiras (atrás da família) */
const Cadeiras: React.FC = () => (
  <Svg>
    <g stroke={INK} strokeWidth={8} transform="translate(0 -70)">
      {[300, 540, 780].map((x) => <g key={x}><rect x={x - 80} y={1080} width={160} height={300} rx={30} fill="#6B4024" />
        <rect x={x - 56} y={1110} width={112} height={240} rx={20} fill="#8A5A2E" strokeWidth={5} /></g>)}
    </g>
  </Svg>
);
/* mesa redonda em primeiro plano (a comida muda a cada dia) */
const Mesa: React.FC<{t: number; comida: Comida; celular?: boolean}> = ({t, comida, celular}) => (
  <Svg>
    <g stroke={INK} strokeWidth={8} transform="translate(0 -70)">
      {/* pé central de madeira + base */}
      <rect x={510} y={1480} width={60} height={160} fill="#5A3418" />
      <ellipse cx={540} cy={1650} rx={150} ry={26} fill="#4A2A14" />
      {/* tampo redondo + toalha curta */}
      <path d="M180 1330 Q180 1510 540 1510 Q900 1510 900 1330 Z" fill="#E8D7B0" />
      <path d="M180 1330 Q180 1510 540 1510 Q900 1510 900 1330" fill="none" stroke="#C0392B" strokeWidth={8} strokeDasharray="4 0" />
      {W(12, (i) => <path key={`f${i}`} d={`M${200 + i * 58} ${1340 + Math.sin((i / 11) * Math.PI) * 150} v26`} stroke="#C0392B" strokeWidth={6} />)}
      <ellipse cx={540} cy={1330} rx={360} ry={80} fill="#8A5A2E" />
      <ellipse cx={540} cy={1326} rx={330} ry={66} fill="#F2E6CC" />
      <ellipse cx={540} cy={1326} rx={300} ry={52} fill="none" stroke="#C0392B" strokeWidth={5} strokeDasharray="14 10" />
      {[340, 540, 740].map((x) => <ellipse key={x} cx={x} cy={1316} rx={66} ry={18} fill="#FFFDF5" />)}
      {comida === 'feijao' && [340, 540, 740].map((x) => <g key={x}><ellipse cx={x - 16} cy={1308} rx={24} ry={9} fill="#FFFDF5" /><ellipse cx={x + 18} cy={1308} rx={24} ry={9} fill="#5A2E1A" /></g>)}
      {comida === 'pizza' && <g><ellipse cx={540} cy={1320} rx={110} ry={34} fill="#F2B040" /><ellipse cx={540} cy={1318} rx={88} ry={26} fill="#E0443A" />
        {W(7, (i) => <circle key={i} cx={540 + Math.cos(i) * 58} cy={1318 + Math.sin(i) * 14} r={8} fill="#FFFDF5" strokeWidth={3} />)}</g>}
      {comida === 'churrasco' && <g><ellipse cx={540} cy={1320} rx={130} ry={34} fill="#FFFDF5" />{W(4, (i) => <rect key={i} x={450 + i * 46} y={1290} width={36} height={30} rx={8} fill="#8A3A1A" strokeWidth={4} />)}</g>}
      {/* velas */}
      {[230, 850].map((x, i) => <g key={x}><rect x={x - 9} y={1262} width={18} height={56} fill="#FFF3DC" strokeWidth={4} />
        <path d={`M${x} 1260 q${-9 + Math.sin(t * 9 + i) * 3} -14 0 -30 q${9 + Math.sin(t * 7) * 3} 14 0 30`} fill="#FFD84D" strokeWidth={3} style={{filter: 'drop-shadow(0 0 14px #FFB84D)'}} /></g>)}
      {celular && <g transform={`translate(${700 + Math.sin(t * 60) * 3} 1340)`}><rect x={-40} y={-14} width={80} height={28} rx={8} fill="#2A2A30" /><rect x={-32} y={-8} width={64} height={16} rx={4} fill="#5DFF8A" strokeWidth={0} /></g>}
    </g>
  </Svg>
);

/* ---------------- CONCESSIONÁRIA ---------------- */
const Concessionaria: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1320} fill="#E8EEF2" />
    <rect x={-60} y={0} width={1200} height={170} fill="#1E1E24" />
    <Tx x={540} y={120} s={70} fill="#FFD84D">AUTO ZERO KM</Tx>
    {W(4, (i) => <rect key={i} x={-20 + i * 290} y={240} width={250} height={560} fill="#BFE0E8" stroke={INK} strokeWidth={8} />)}
    {W(6, (i) => <path key={`b${i}`} d={`M${i * 200} 240 l-40 560`} stroke="#E8F6FA" strokeWidth={12} opacity={0.7} />)}
    {/* carro em destaque com laço */}
    <g transform="translate(560 1090)" stroke={INK} strokeWidth={9}>
      <path d="M-330 120 Q-320 0 -180 -20 L-100 -110 H140 L230 -20 Q340 0 340 120 Z" fill="#E0443A" />
      <path d="M-80 -90 H120 L190 -20 H-150 Z" fill="#BFE0E8" />
      <circle cx={-190} cy={130} r={60} fill="#2A2A30" /><circle cx={200} cy={130} r={60} fill="#2A2A30" />
      <circle cx={-190} cy={130} r={22} fill="#C8D0D8" /><circle cx={200} cy={130} r={22} fill="#C8D0D8" />
      <path d="M0 -110 V120 M-330 40 H340" stroke="#FFD84D" strokeWidth={18} />
      <path d="M0 -110 q-60 -60 -90 -20 q40 20 90 20 q60 -60 90 -20 q-40 20 -90 20" fill="#FFD84D" />
    </g>
    <rect x={-60} y={1320} width={1200} height={620} fill="#D8DEE4" />
    {W(8, (i) => W(5, (j) => <rect key={`${i}-${j}`} x={-60 + i * 150} y={1320 + j * 130} width={146} height={126} fill={(i + j) % 2 ? '#CFD6DC' : '#E2E8EC'} />))}
  </svg>
);

/* ---------------- AGÊNCIA DE VIAGEM ---------------- */
const Agencia: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1320} fill="#BFE6F2" />
    <rect x={-60} y={140} width={1200} height={100} fill="#2f6fd0" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={212} s={58} fill="#FFD84D">✈️ AGÊNCIA DE VIAGEM</Tx>
    {[['🏰', 'ORLANDO', '#9A6AC8'], ['🏖️', 'CANCÚN', '#2c9877'], ['🗼', 'PARIS', '#E0443A']].map(([e, n, c], i) => (
      <g key={n} transform={`translate(${10 + i * 360} 320)`} stroke={INK} strokeWidth={8}>
        <rect width={320} height={420} rx={16} fill={c} />
        <text x={160} y={240} fontSize={150} textAnchor="middle" stroke="none">{e}</text>
        <Tx x={160} y={360} s={50} fill="#fff">{n}</Tx>
      </g>
    ))}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-60} y={960} width={1200} height={50} fill="#8A5A2E" /><rect x={-60} y={1010} width={1200} height={300} fill="#A8703F" />
      <rect x={120} y={860} width={200} height={110} rx={10} fill="#2A2A30" /><rect x={130} y={870} width={180} height={84} fill="#6FB8FF" strokeWidth={0} />
    </g>
    {/* avião passando */}
    <text x={((t * 120) % 1400) - 200} y={110} fontSize={70}>✈️</text>
    <rect x={-60} y={1310} width={1200} height={620} fill="#E2D6C2" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 120} 1310 L${540 + (i - 5) * 420} 1920`} stroke="#CFC1AA" strokeWidth={5} />)}
  </svg>
);

const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#5DFF8A" />
  </g>
);
const Balao: React.FC<{txt: string; col?: string}> = ({txt, col = '#1E120B'}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: '900 48px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(Array.from({length: 18}, (_, i) => `s${i + 1}`));
const SHOCK: Pose = {L: [110, -40], R: [110, -40]};
const TSHOCK: Pose = {L: [40, -110], R: [120, -40]};  /* Toninho: braço do lado da filha fica junto ao corpo */  /* susto com braços abertos (sem cobrir o rosto) */
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const CROSS: Pose = {L: [20, -110], R: [20, -110]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '💰', t: 'R$ 2 MILHÕES POR ENGANO?', c: '#FFD84D', a});

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, tag: React.ReactNode = null, stamp: React.ReactNode = null, extra: React.ReactNode = null;
  let place: 'cozinha' | 'carro' | 'agencia' = 'cozinha';
  let comida: Comida = 'feijao', dia = '1', celular = false;
  // família atrás da mesa: Maria (540), Lia (680, menor), Toninho (850); Bento entra na s11
  let tn = {x: 780, y: 1410, expr: 'neutral' as any, pose: POSES.down as Pose, holdR: null as React.ReactNode, dy: 0, look: -0.5};
  let ma = {x: 300, expr: 'smile' as any, pose: POSES.down as Pose, dy: 0};
  let li = {x: 540, expr: 'smile' as any, pose: POSES.down as Pose, dy: 0};
  let b = {show: false, x: 540, expr: 'smile' as any, pose: POSES.down as Pose, walk: null as number | null};
  let fam = true, focus: 'tn' | 'b' = 'tn';
  let pill: Pill = HOOK_PILL(0);
  const diaStamp = (txt: string, at: number, col?: string) => f >= at && f < at + 40 ? <Abs x={540} y={600}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;

  if (id === 's1') {
    tn = {...tn, expr: 'shock', pose: TSHOCK, dy: hop(f, 2, 32)};
    ma = {...ma, expr: 'shock', pose: SHOCK}; li = {...li, expr: 'shock', pose: SHOCK};
    ui = <Abs x={540} y={635} s={0.74}><PixRecebido /></Abs>;
  }
  if (id === 's2') {
    pill = {i: '🍽️', t: 'JANTANDO COM A FAMÍLIA', c: '#FFFFFF', a: s0};
    tn = {...tn, expr: 'happy', pose: POSES.hips};
    if (after('apitou')) { celular = true; pill = {i: '📳', t: 'O CELULAR APITOU', c: '#FFD84D', a: c.apitou}; tn = {...tn, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />}; }
    if (after('pix')) { pill = {i: '✅', t: 'PIX: R$ 2 MILHÕES!', c: '#5DFF8A', a: c.pix}; ui = <Abs x={540} y={635} s={pop(f, c.pix) * 0.74}><PixRecebido /></Abs>;
      tn = {...tn, expr: 'shock', pose: {L: [40, -110], R: [40, -125]}, dy: hop(f, c.pix, 30)}; ma = {...ma, expr: 'shock'}; li = {...li, expr: 'shock'}; }
  }
  if (id === 's3') {
    pill = {i: '☎️', t: '"ALGUÉM VAI LIGAR..."', c: '#FFFFFF', a: s0};
    tn = {...tn, expr: 'smile', pose: {L: [8, 0], R: [150, 15]}};
    tag = <Abs x={600} y={760} s={pop(f, s0 + 4)}><Balao txt="ALGUÉM VAI LIGAR! ☎️" /></Abs>;
  }
  if (id === 's4') {
    dia = '1'; pill = {i: '📆', t: 'DIA 1: NINGUÉM LIGOU', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 1', s0);
    tn = {...tn, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
  }
  if (id === 's5') {
    dia = '2'; pill = {i: '📆', t: 'DIA 2: NADA', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 2', s0);
    if (after('pizza')) { comida = 'pizza'; pill = {i: '🍕', t: 'A JANTA JÁ FOI PIZZA', c: '#FFD84D', a: c.pizza}; tn = {...tn, expr: 'happy', pose: POSES.hips}; li = {...li, expr: 'happy', dy: Math.abs(Math.sin(t * 7)) * 10}; }
  }
  if (id === 's6') {
    dia = '3'; comida = 'pizza'; pill = {i: '📆', t: 'DIA 3', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 3', s0);
    li = {...li, expr: 'happy', pose: {L: [135, -45], R: [135, -45]}, dy: Math.abs(Math.sin(t * 8)) * 12};
    if (after('disney')) { pill = {i: '🏰', t: '"PAI, DÁ PRA IR PRA DISNEY?"', c: '#FFD84D', a: c.disney}; tag = <Abs x={540} y={840} s={pop(f, c.disney)}><Balao txt="DISNEY? 🏰" col="#9A6AC8" /></Abs>; }
  }
  if (id === 's7') {
    dia = '9'; comida = 'churrasco'; pill = {i: '📆', t: '1 SEMANA DEPOIS...', c: '#FFFFFF', a: s0};
    stamp = diaStamp('1 SEMANA', s0, '#E0662A');
    tn = {...tn, expr: 'happy', pose: {L: [40, -60], R: [70, -20]}};
    if (after('sonhar')) { pill = {i: '💭', t: 'ELE COMEÇOU A SONHAR', c: '#5DFF8A', a: c.sonhar}; tn = {...tn, expr: 'happy', look: 0.3};
      const bubbles: [string, string, string, number, number][] = [['casa', '🏡', 'CASA NOVA', 260, 640], ['carro', '🚗', 'CARRO ZERO', 520, 520], ['aluguel', '🔑', 'ADEUS ALUGUEL', 790, 640]];
      ui = <>{bubbles.map(([k, ico, l, bx, by]) => after(k) && <Abs key={k} x={bx} y={by + Math.sin(t * 3 + bx) * 8} s={pop(f, c[k]) * 1.05}><Sonho ico={ico} txt={l} /></Abs>)}</>; }
  }
  if (id === 's8') {
    dia = '9'; comida = 'churrasco'; pill = {i: '🙅‍♀️', t: '"ISSO NÃO É NOSSO"', c: '#FF4D5A', a: s0};
    ma = {...ma, expr: 'angry', pose: CROSS};
    tag = <Abs x={350} y={780} s={pop(f, s0 + 4)}><Balao txt="ISSO NÃO É NOSSO!" col="#E0443A" /></Abs>;
    if (after('respondeu')) { pill = {i: '😏', t: '"QUEM ERROU FOI ELES"', c: '#FFD84D', a: c.respondeu}; tn = {...tn, expr: 'smug', pose: POSES.shrug};
      tag = <Abs x={700} y={780} s={pop(f, c.respondeu)}><Balao txt="QUEM ERROU FOI ELES 😏" /></Abs>; }
  }
  if (id === 's9') {
    fam = false;
    place = after('viagem') ? 'agencia' : 'carro';
    pill = {i: '🚗', t: 'DEU ENTRADA NO CARRO', c: '#FFD84D', a: s0};
    tn = {...tn, x: 820, y: 1330, expr: 'happy', pose: {L: [8, 0], R: [150, 15]}};
    ui = <Abs x={300} y={820} s={pop(f, s0 + 4)}><Folha title="CONTRATO" big="ENTRADA ✓" sub="CARRO ZERO KM" color="#E0443A" ok /></Abs>;
    if (after('viagem')) { pill = {i: '✈️', t: 'E FECHOU A VIAGEM', c: '#FFD84D', a: c.viagem}; tn = {...tn, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: hop(f, c.viagem, 26)};
      ui = <Abs x={300} y={820} s={pop(f, c.viagem)}><Folha title="PASSAGENS" big="ORLANDO ✈️" sub="FAMÍLIA · PAGO" color="#9A6AC8" ok /></Abs>; }
  }
  if (id === 's10') {
    dia = '10'; pill = {i: '📆', t: 'NO OITAVO DIA...', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 8', s0, '#E0443A');
    tn = {...tn, expr: 'smile', pose: PHONE, holdR: <CelMao />};
    if (after('bloqueada')) { pill = {i: '🔒', t: 'CONTA BLOQUEADA', c: '#FF4D5A', a: c.bloqueada}; tn = {...tn, expr: 'shock', pose: {L: [40, -110], R: [40, -125]}, dy: hop(f, c.bloqueada, 30)};
      ma = {...ma, expr: 'worried'}; li = {...li, expr: 'worried'}; ui = <Abs x={540} y={635} s={pop(f, c.bloqueada) * 0.74}><PixRecebido blocked /></Abs>; }
    if (after('intimacao')) { pill = {i: '📄', t: 'CHEGOU UMA INTIMAÇÃO', c: '#FF4D5A', a: c.intimacao}; tn = {...tn, expr: 'shock', pose: TSHOCK, holdR: null, dy: hop(f, c.intimacao, 30)};
      extra = <Person P={OFICIAL} x={110} y={1720} s={0.66} t={t} expr="neutral" look={0.6} pose={{L: [70, -20], R: [8, 0]}} />;
      ui = <Abs x={540} y={620} s={pop(f, c.intimacao) * 0.9}><Folha title="JUSTIÇA" big="INTIMAÇÃO" sub="TONINHO S." color="#6b4024" /></Abs>; }
  }
  // ---- o Bento entra na cozinha ----
  if (['s11', 's12', 's13', 's14', 's15', 's16', 's17'].includes(id)) { b.show = true; li = {...li, x: 1300}; }
  if (id === 's11') {
    pill = {i: '✋', t: 'CALMA, QUE O BENTO CONTA', c: '#FFD84D', a: s0};
    const wk = Math.min(1, (f - s0) / 18);
    b = {...b, x: interpolate(wk, [0, 1], [-150, 540], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - s0) / 9 : null, pose: wk < 1 ? POSES.walk : {L: [8, 0], R: [95, -95]}};
    tn = {...tn, expr: 'worried', pose: POSES.shrug};
    focus = 'b';
  }
  if (id === 's12') {
    pill = {i: '🚫', t: 'NÃO VIRA SEU', c: '#FF4D5A', a: s0};
    b = {...b, x: 540, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    tn = {...tn, expr: 'worried', pose: POSES.down};
    ui = <Abs x={540} y={600} s={pop(f, s0) * 0.85}><Papel title="CAIU POR ENGANO?" lines={['NÃO VIRA SEU', 'NEM SE NINGUÉM', 'PEDIR DE VOLTA']} hi={0} color="#E0443A" /></Abs>;
    focus = 'b';
  }
  if (id === 's13') {
    pill = {i: '⚖️', t: 'FICAR COM ELE É CRIME', c: '#FF4D5A', a: s0};
    b = {...b, x: 540, pose: {L: [8, 0], R: [150, 15]}, expr: 'angry'};
    tn = {...tn, expr: 'shock', pose: TSHOCK};
    if (after('aprop')) ui = <Abs x={540} y={600} s={pop(f, c.aprop) * 0.85}><Papel title="CÓDIGO PENAL · ART. 169" lines={['APROPRIAÇÃO DE', 'COISA HAVIDA POR ERRO', 'ATÉ 1 ANO DE DETENÇÃO']} hi={2} color="#6b4024" /></Abs>;
    focus = 'b';
  }
  if (id === 's14') {
    pill = {i: '💸', t: 'DEVOLVE TUDO, CORRIGIDO', c: '#FFD84D', a: s0};
    b = {...b, x: 540, pose: {L: [8, 0], R: [150, 15]}, expr: 'smug'};
    tn = {...tn, expr: 'sad', pose: POSES.down};
    ui = <Abs x={540} y={600} s={pop(f, s0) * 0.85}><Papel title="CÓDIGO CIVIL · ART. 884" lines={['RECEBEU SEM MOTIVO?', 'DEVOLVE TUDO, CORRIGIDO', after('gastou') ? 'GASTOU? DEVOLVE IGUAL' : '']} hi={after('gastou') ? 2 : 1} color="#1E3A8A" /></Abs>;
    if (after('gastou')) pill = {i: '😬', t: 'GASTOU? DEVOLVE DO MESMO JEITO', c: '#FF4D5A', a: c.gastou};
    focus = 'b';
  }
  if (id === 's15') {
    pill = {i: '✅', t: 'O CERTO: AVISAR O BANCO', c: '#5DFF8A', a: s0};
    b = {...b, x: 540, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    tn = {...tn, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
    ui = <Abs x={540} y={620} s={pop(f, s0) * 0.9}><Devolve k={after('devolver') ? Math.min(1, (f - c.devolver) / 14) : 0} /></Abs>;
    focus = 'b';
  }
  if (id === 's16') {
    pill = {i: '😩', t: 'E AGORA ELE TÁ DEVENDO', c: '#FF4D5A', a: s0};
    b = {...b, x: 540, pose: POSES.hips, expr: 'worried'};
    tn = {...tn, expr: 'sad', pose: {L: [40, -110], R: [40, -110]}};
    const n = [c.carro, c.viagem, c.milhoes].filter((a) => a !== undefined && f >= a).length;
    ui = <Abs x={540} y={620} s={0.85}><Contas n={n} /></Abs>;
  }
  if (id === 's17') {
    pill = {i: '📲', t: 'MANDA PRA QUEM FICARIA COM O DINHEIRO', c: '#FFFFFF', a: s0};
    b = {...b, x: 540, pose: after('segue') ? {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25]} : POSES.pointDown, expr: 'smile'};
    tn = {...tn, expr: 'smile', pose: POSES.hips};
    ui = <>
      <Abs x={540} y={after('segue') ? 560 : 680} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>
      {after('segue') && <Abs x={540} y={790} s={pop(f, c.segue)}><P.FollowBtn w={440} done={f >= c.segue + 12} /></Abs>}
    </>;
    if (after('segue')) pill = {i: '⭐', t: 'SEGUE O BENTO CONTAÊ', c: '#FFD84D', a: c.segue};
    focus = 'b';
  }
  if (id === 's18') {
    dia = '1';
    pill = {i: '🤔', t: 'E VOCÊ, DEVOLVERIA?', c: '#FFD84D', a: s0};
    tn = {...tn, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />};
    if (after('caissem')) { pill = HOOK_PILL(c.caissem); tn = {...tn, expr: 'shock', pose: TSHOCK, holdR: null, dy: hop(f, c.caissem, 30)};
      ma = {...ma, expr: 'shock', pose: SHOCK}; li = {...li, expr: 'shock', pose: SHOCK}; ui = <Abs x={540} y={635} s={pop(f, c.caissem) * 0.74}><PixRecebido /></Abs>; }
  }

  const faceX = focus === 'b' && b.show ? b.x : tn.x;
  const faceY = focus === 'b' && b.show ? 1410 - 450 : tn.y - tn.dy - 430;
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], {x: faceX, y: faceY}, 1.1);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const bg = place === 'carro' ? <Concessionaria t={t} /> : place === 'agencia' ? <Agencia t={t} /> : <Cozinha t={t} dia={dia} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        {place === 'cozinha' && <Cadeiras />}
        <Svg>
          {extra}
          {fam && place === 'cozinha' && <>
            <Person P={MARIA} x={ma.x} y={1410 - ma.dy} s={0.58} t={t} expr={ma.expr} pose={ma.pose} look={0.4} />
            <Person P={LIA} x={li.x} y={1365 - li.dy} s={0.44} t={t} expr={li.expr} pose={li.pose} look={0.1} />
          </>}
          {b.show && <Person P={BENTO} x={b.x} y={1410} s={0.62} t={t} expr={b.expr} pose={b.pose} walk={b.walk} look={0.5} talk={focus === 'b' && speaking && id !== 's11' ? 0.85 : 0} />}
          <Person P={TONINHO} x={tn.x} y={tn.y - tn.dy} s={0.6} t={t} expr={tn.expr} pose={tn.pose} look={tn.look} holdR={tn.holdR ?? undefined} />
        </Svg>
        {place === 'cozinha' && <Mesa t={t} comida={comida} celular={celular} />}
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      {stamp}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
