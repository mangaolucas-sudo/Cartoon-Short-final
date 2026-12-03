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
/* ---------------- COZINHA DA FAMÍLIA (noite) ---------------- */
const Cozinha: React.FC<{t: number; dia: string}> = ({t, dia}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill="#F2D29A" />
    {W(14, (i) => W(6, (j) => <rect key={`${i}-${j}`} x={-60 + i * 90} y={640 + j * 90} width={86} height={86} fill={(i + j) % 2 ? '#E8C484' : '#F2D29A'} />))}
    {/* janela à noite */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={620} y={190} width={380} height={340} fill="#1B2A4A" />
      {W(10, (i) => <circle key={i} cx={640 + r(i) * 340} cy={210 + r(i + 3) * 160} r={3} fill="#FFF6C9" strokeWidth={0} />)}
      <circle cx={930} cy={250} r={30} fill="#FFF3C9" strokeWidth={0} />
      <path d="M810 190 V530 M620 360 H1000" />
    </g>
    {/* armário, geladeira, calendário e relógio */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-40} y={180} width={360} height={260} rx={10} fill="#2f8f7a" />
      <path d="M140 180 V440" /><circle cx={120} cy={320} r={10} fill="#FFD84D" strokeWidth={4} /><circle cx={160} cy={320} r={10} fill="#FFD84D" strokeWidth={4} />
      <rect x={-40} y={560} width={220} height={660} rx={20} fill="#E8EEF2" />
      <path d="M-40 800 H180" /><rect x={140} y={620} width={14} height={120} rx={6} fill="#9A9AA6" />
      <rect x={380} y={200} width={170} height={190} rx={14} fill="#FFFDF5" />
      <rect x={380} y={200} width={170} height={52} rx={14} fill="#E0443A" />
      <circle cx={465} cy={500} r={50} fill="#FFFDF5" />
      <path d={`M465 500 L${465 + Math.sin(t * 6) * 36} ${500 - Math.cos(t * 6) * 36}`} strokeWidth={6} />
    </g>
    <Tx x={465} y={238} s={30} fill="#fff">DEZ</Tx>
    <Tx x={465} y={350} s={86} fill={INK}>{dia}</Tx>
    {/* luminária pendente */}
    <path d="M540 0 V120" stroke={INK} strokeWidth={6} />
    <path d="M470 120 h140 l-30 -50 h-80 Z" fill="#FFD27A" stroke={INK} strokeWidth={7} style={{filter: 'drop-shadow(0 0 40px rgba(255,210,120,0.9))'}} />
    <rect x={-60} y={1290} width={1200} height={640} fill="#B07A48" />
    {W(14, (i) => <path key={i} d={`M-60 ${1290 + i * 46} H1140`} stroke="#9A6A3C" strokeWidth={4} />)}
  </svg>
);
/* mesa em primeiro plano (comida muda) */
const Mesa: React.FC<{t: number; comida: Comida; celular?: boolean}> = ({t, comida, celular}) => (
  <Svg>
    <g stroke={INK} strokeWidth={8}>
      <rect x={380} y={1250} width={720} height={60} rx={14} fill="#C0392B" />
      <path d="M380 1300 h720 v110 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 q-30 24 -60 0 Z" fill="#A93226" />
      {[480, 700, 920].map((x) => <ellipse key={x} cx={x} cy={1262} rx={70} ry={20} fill="#FFFDF5" />)}
      {comida === 'feijao' && [480, 700, 920].map((x) => <g key={x}><ellipse cx={x - 18} cy={1252} rx={28} ry={10} fill="#FFFDF5" /><ellipse cx={x + 22} cy={1252} rx={28} ry={10} fill="#5A2E1A" /></g>)}
      {comida === 'pizza' && <g><circle cx={700} cy={1240} r={90} fill="#F2B040" /><circle cx={700} cy={1240} r={72} fill="#E0443A" />
        {W(7, (i) => <circle key={i} cx={700 + Math.cos(i) * 44} cy={1240 + Math.sin(i) * 30} r={10} fill="#FFFDF5" strokeWidth={3} />)}</g>}
      {comida === 'churrasco' && <g><ellipse cx={700} cy={1240} rx={120} ry={40} fill="#FFFDF5" />{W(4, (i) => <rect key={i} x={610 + i * 46} y={1210} width={36} height={50} rx={10} fill="#8A3A1A" strokeWidth={4} />)}</g>}
      {celular && <g transform={`translate(${880 + Math.sin(t * 60) * 3} 1234)`}><rect x={-40} y={-16} width={80} height={32} rx={8} fill="#2A2A30" /><rect x={-32} y={-10} width={64} height={20} rx={4} fill="#5DFF8A" strokeWidth={0} /></g>}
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
const SHOCK: Pose = {L: [165, 20], R: [165, 20]};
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
  let tn = {x: 850, y: 1330, expr: 'neutral' as any, pose: POSES.down as Pose, holdR: null as React.ReactNode, dy: 0, look: -0.5};
  let ma = {x: 540, expr: 'smile' as any, pose: POSES.down as Pose, dy: 0};
  let li = {x: 690, expr: 'smile' as any, pose: POSES.down as Pose, dy: 0};
  let b = {show: false, x: 600, expr: 'smile' as any, pose: POSES.down as Pose, walk: null as number | null};
  let fam = true, focus: 'tn' | 'b' = 'tn';
  let pill: Pill = HOOK_PILL(0);
  const diaStamp = (txt: string, at: number, col?: string) => f >= at && f < at + 40 ? <Abs x={540} y={640}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;

  if (id === 's1') {
    tn = {...tn, expr: 'shock', pose: SHOCK, dy: hop(f, 2, 32)};
    ma = {...ma, expr: 'shock', pose: SHOCK}; li = {...li, expr: 'shock', pose: SHOCK};
    ui = <Abs x={300} y={860}><PixRecebido /></Abs>;
  }
  if (id === 's2') {
    pill = {i: '🍽️', t: 'JANTANDO COM A FAMÍLIA', c: '#FFFFFF', a: s0};
    tn = {...tn, expr: 'happy', pose: POSES.hips};
    if (after('apitou')) { celular = true; pill = {i: '📳', t: 'O CELULAR APITOU', c: '#FFD84D', a: c.apitou}; tn = {...tn, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />}; }
    if (after('pix')) { pill = {i: '✅', t: 'PIX: R$ 2 MILHÕES!', c: '#5DFF8A', a: c.pix}; ui = <Abs x={300} y={860} s={pop(f, c.pix)}><PixRecebido /></Abs>;
      tn = {...tn, expr: 'shock', pose: {L: [165, 20], R: [40, -125]}, dy: hop(f, c.pix, 30)}; ma = {...ma, expr: 'shock'}; li = {...li, expr: 'shock'}; }
  }
  if (id === 's3') {
    pill = {i: '☎️', t: '"ALGUÉM VAI LIGAR..."', c: '#FFFFFF', a: s0};
    tn = {...tn, expr: 'smile', pose: {L: [8, 0], R: [150, 15]}};
    tag = <Abs x={700} y={560} s={pop(f, s0 + 4)}><Balao txt="ALGUÉM VAI LIGAR! ☎️" /></Abs>;
  }
  if (id === 's4') {
    dia = '1'; pill = {i: '📆', t: 'DIA 1: NINGUÉM LIGOU', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 1', s0);
    tn = {...tn, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
    ui = <Abs x={300} y={880} s={pop(f, s0 + 6)}><PixRecebido calls /></Abs>;
  }
  if (id === 's5') {
    dia = '2'; pill = {i: '📆', t: 'DIA 2: NADA', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 2', s0);
    if (after('pizza')) { comida = 'pizza'; pill = {i: '🍕', t: 'A JANTA JÁ FOI PIZZA', c: '#FFD84D', a: c.pizza}; tn = {...tn, expr: 'happy', pose: POSES.hips}; li = {...li, expr: 'happy', dy: Math.abs(Math.sin(t * 7)) * 10}; }
  }
  if (id === 's6') {
    dia = '3'; comida = 'pizza'; pill = {i: '📆', t: 'DIA 3', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 3', s0);
    li = {...li, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: Math.abs(Math.sin(t * 8)) * 16};
    if (after('disney')) { pill = {i: '🏰', t: '"PAI, DÁ PRA IR PRA DISNEY?"', c: '#FFD84D', a: c.disney}; tag = <Abs x={680} y={600} s={pop(f, c.disney)}><Balao txt="DISNEY? 🏰" col="#9A6AC8" /></Abs>; }
  }
  if (id === 's7') {
    dia = '9'; comida = 'churrasco'; pill = {i: '📆', t: '1 SEMANA DEPOIS...', c: '#FFFFFF', a: s0};
    stamp = diaStamp('1 SEMANA', s0, '#E0662A');
    tn = {...tn, expr: 'happy', pose: {L: [70, -20], R: [70, -20]}};
    if (after('sonhar')) { pill = {i: '💭', t: 'ELE COMEÇOU A SONHAR', c: '#5DFF8A', a: c.sonhar}; tn = {...tn, expr: 'happy', look: 0.3};
      const bubbles: [string, string, string, number, number][] = [['casa', '🏡', 'CASA NOVA', 260, 640], ['carro', '🚗', 'CARRO ZERO', 520, 520], ['aluguel', '🔑', 'ADEUS ALUGUEL', 790, 640]];
      ui = <>{bubbles.map(([k, ico, l, bx, by]) => after(k) && <Abs key={k} x={bx} y={by + Math.sin(t * 3 + bx) * 8} s={pop(f, c[k]) * 1.05}><Sonho ico={ico} txt={l} /></Abs>)}</>; }
  }
  if (id === 's8') {
    dia = '9'; comida = 'churrasco'; pill = {i: '🙅‍♀️', t: '"ISSO NÃO É NOSSO"', c: '#FF4D5A', a: s0};
    ma = {...ma, expr: 'angry', pose: CROSS};
    tag = <Abs x={420} y={560} s={pop(f, s0 + 4)}><Balao txt="ISSO NÃO É NOSSO!" col="#E0443A" /></Abs>;
    if (after('respondeu')) { pill = {i: '😏', t: '"QUEM ERROU FOI ELES"', c: '#FFD84D', a: c.respondeu}; tn = {...tn, expr: 'smug', pose: POSES.shrug};
      tag = <Abs x={760} y={560} s={pop(f, c.respondeu)}><Balao txt="QUEM ERROU FOI ELES 😏" /></Abs>; }
  }
  if (id === 's9') {
    fam = false;
    place = after('viagem') ? 'agencia' : 'carro';
    pill = {i: '🚗', t: 'DEU ENTRADA NO CARRO', c: '#FFD84D', a: s0};
    tn = {...tn, x: 820, expr: 'happy', pose: {L: [8, 0], R: [150, 15]}};
    ui = <Abs x={300} y={820} s={pop(f, s0 + 4)}><Folha title="CONTRATO" big="ENTRADA ✓" sub="CARRO ZERO KM" color="#E0443A" ok /></Abs>;
    if (after('viagem')) { pill = {i: '✈️', t: 'E FECHOU A VIAGEM', c: '#FFD84D', a: c.viagem}; tn = {...tn, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: hop(f, c.viagem, 26)};
      ui = <Abs x={300} y={820} s={pop(f, c.viagem)}><Folha title="PASSAGENS" big="ORLANDO ✈️" sub="FAMÍLIA · PAGO" color="#9A6AC8" ok /></Abs>; }
  }
  if (id === 's10') {
    dia = '10'; pill = {i: '📆', t: 'NO OITAVO DIA...', c: '#FFFFFF', a: s0};
    stamp = diaStamp('DIA 8', s0, '#E0443A');
    tn = {...tn, expr: 'smile', pose: PHONE, holdR: <CelMao />};
    if (after('bloqueada')) { pill = {i: '🔒', t: 'CONTA BLOQUEADA', c: '#FF4D5A', a: c.bloqueada}; tn = {...tn, expr: 'shock', pose: {L: [165, 20], R: [40, -125]}, dy: hop(f, c.bloqueada, 30)};
      ma = {...ma, expr: 'worried'}; li = {...li, expr: 'worried'}; ui = <Abs x={300} y={860} s={pop(f, c.bloqueada)}><PixRecebido blocked /></Abs>; }
    if (after('intimacao')) { pill = {i: '📄', t: 'CHEGOU UMA INTIMAÇÃO', c: '#FF4D5A', a: c.intimacao}; tn = {...tn, expr: 'shock', pose: SHOCK, holdR: null, dy: hop(f, c.intimacao, 30)};
      extra = <Person P={OFICIAL} x={300} y={1330} s={0.6} t={t} expr="neutral" look={0.6} pose={{L: [70, -20], R: [8, 0]}} />;
      ui = <Abs x={300} y={720} s={pop(f, c.intimacao)}><Folha title="JUSTIÇA" big="INTIMAÇÃO" sub="TONINHO S." color="#6b4024" /></Abs>; }
  }
  // ---- o Bento entra na cozinha ----
  if (['s11', 's12', 's13', 's14', 's15', 's16', 's17'].includes(id)) { b.show = true; li = {...li, x: 1300}; ma = {...ma, x: 1300}; }
  if (id === 's11') {
    pill = {i: '✋', t: 'CALMA, QUE O BENTO CONTA', c: '#FFD84D', a: s0};
    const wk = Math.min(1, (f - s0) / 18);
    b = {...b, x: interpolate(wk, [0, 1], [-150, 600], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - s0) / 9 : null, pose: wk < 1 ? POSES.walk : {L: [8, 0], R: [95, -95]}};
    tn = {...tn, expr: 'worried', pose: POSES.shrug};
    focus = 'b';
  }
  if (id === 's12') {
    pill = {i: '🚫', t: 'NÃO VIRA SEU', c: '#FF4D5A', a: s0};
    b = {...b, x: 600, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    tn = {...tn, expr: 'worried', pose: POSES.down};
    ui = <Abs x={300} y={840} s={pop(f, s0)}><Papel title="CAIU POR ENGANO?" lines={['NÃO VIRA SEU', 'NEM SE NINGUÉM', 'PEDIR DE VOLTA']} hi={0} color="#E0443A" /></Abs>;
    focus = 'b';
  }
  if (id === 's13') {
    pill = {i: '⚖️', t: 'FICAR COM ELE É CRIME', c: '#FF4D5A', a: s0};
    b = {...b, x: 600, pose: {L: [8, 0], R: [150, 15]}, expr: 'angry'};
    tn = {...tn, expr: 'shock', pose: SHOCK};
    if (after('aprop')) ui = <Abs x={300} y={840} s={pop(f, c.aprop)}><Papel title="CÓDIGO PENAL · ART. 169" lines={['APROPRIAÇÃO DE', 'COISA HAVIDA POR ERRO', 'ATÉ 1 ANO DE DETENÇÃO']} hi={2} color="#6b4024" /></Abs>;
    focus = 'b';
  }
  if (id === 's14') {
    pill = {i: '💸', t: 'DEVOLVE TUDO, CORRIGIDO', c: '#FFD84D', a: s0};
    b = {...b, x: 600, pose: {L: [8, 0], R: [150, 15]}, expr: 'smug'};
    tn = {...tn, expr: 'sad', pose: POSES.down};
    ui = <Abs x={300} y={840} s={pop(f, s0)}><Papel title="CÓDIGO CIVIL · ART. 884" lines={['RECEBEU SEM MOTIVO?', 'DEVOLVE TUDO, CORRIGIDO', after('gastou') ? 'GASTOU? DEVOLVE IGUAL' : '']} hi={after('gastou') ? 2 : 1} color="#1E3A8A" /></Abs>;
    if (after('gastou')) pill = {i: '😬', t: 'GASTOU? DEVOLVE DO MESMO JEITO', c: '#FF4D5A', a: c.gastou};
    focus = 'b';
  }
  if (id === 's15') {
    pill = {i: '✅', t: 'O CERTO: AVISAR O BANCO', c: '#5DFF8A', a: s0};
    b = {...b, x: 600, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    tn = {...tn, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
    b = {...b, x: 660};
    ui = <Abs x={300} y={840} s={pop(f, s0) * 0.95}><Devolve k={after('devolver') ? Math.min(1, (f - c.devolver) / 14) : 0} /></Abs>;
    focus = 'b';
  }
  if (id === 's16') {
    pill = {i: '😩', t: 'E AGORA ELE TÁ DEVENDO', c: '#FF4D5A', a: s0};
    b = {...b, x: 600, pose: POSES.hips, expr: 'worried'};
    tn = {...tn, expr: 'sad', pose: {L: [165, 20], R: [165, 20]}};
    const n = [c.carro, c.viagem, c.milhoes].filter((a) => a !== undefined && f >= a).length;
    ui = <Abs x={300} y={840}><Contas n={n} /></Abs>;
  }
  if (id === 's17') {
    pill = {i: '📲', t: 'MANDA PRA QUEM FICARIA COM O DINHEIRO', c: '#FFFFFF', a: s0};
    b = {...b, x: 600, pose: after('segue') ? {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25]} : POSES.pointDown, expr: 'smile'};
    tn = {...tn, expr: 'smile', pose: POSES.hips};
    ui = <>
      <Abs x={300} y={after('segue') ? 760 : 860} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>
      {after('segue') && <Abs x={300} y={1010} s={pop(f, c.segue)}><P.FollowBtn w={440} done={f >= c.segue + 12} /></Abs>}
    </>;
    if (after('segue')) pill = {i: '⭐', t: 'SEGUE O BENTO CONTAÊ', c: '#FFD84D', a: c.segue};
    focus = 'b';
  }
  if (id === 's18') {
    dia = '1';
    pill = {i: '🤔', t: 'E VOCÊ, DEVOLVERIA?', c: '#FFD84D', a: s0};
    tn = {...tn, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />};
    if (after('caissem')) { pill = HOOK_PILL(c.caissem); tn = {...tn, expr: 'shock', pose: SHOCK, holdR: null, dy: hop(f, c.caissem, 30)};
      ma = {...ma, expr: 'shock', pose: SHOCK}; li = {...li, expr: 'shock', pose: SHOCK}; ui = <Abs x={300} y={860} s={pop(f, c.caissem)}><PixRecebido /></Abs>; }
  }

  const faceX = focus === 'b' && b.show ? b.x : tn.x;
  const faceY = focus === 'b' && b.show ? 1330 - 460 : tn.y - tn.dy - 450;
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], {x: faceX, y: faceY}, 1.3);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const bg = place === 'carro' ? <Concessionaria t={t} /> : place === 'agencia' ? <Agencia t={t} /> : <Cozinha t={t} dia={dia} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <Svg>
          {extra}
          {fam && place === 'cozinha' && <>
            <Person P={MARIA} x={ma.x} y={1330 - ma.dy} s={0.56} t={t} expr={ma.expr} pose={ma.pose} look={0.4} />
            <Person P={LIA} x={li.x} y={1330 - li.dy} s={0.4} t={t} expr={li.expr} pose={li.pose} look={0.3} />
          </>}
          {b.show && <Person P={BENTO} x={b.x} y={1330} s={0.6} t={t} expr={b.expr} pose={b.pose} walk={b.walk} look={0.5} talk={focus === 'b' && speaking && id !== 's11' ? 0.85 : 0} />}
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
