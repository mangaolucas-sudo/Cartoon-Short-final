import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, DAVI, OCUPANTE, OFICIAL, BENTO, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx, Lista} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {SiteLeilao, Boleto, Papel, Dias60, Taxa, ContaInteira} from './lprops';
import {camera, cutFlash} from './camera';

/* EP "Leilão ocupado" — o vídeo INTEIRO conta a história em cenas, frase a frase.
   O Dr. Bento entra DENTRO da história (rua, porta, Fórum, cartório). Câmera viva só na cena; cartões fixos e retos. */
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

/* ---------------- APARTAMENTO DO DAVI ---------------- */
const Apto: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill="#F2E6CC" />
    {W(12, (i) => <rect key={i} x={-60 + i * 100} y={0} width={50} height={1400} fill="#EADCBC" />)}
    <g stroke={INK} strokeWidth={10}>
      <rect x={560} y={200} width={440} height={420} fill="#9FD6F2" />
      {W(5, (i) => <rect key={i} x={572 + i * 84} y={420 - (i % 2) * 70} width={76} height={200 + (i % 2) * 70} fill="#C9D8E8" strokeWidth={4} />)}
      <path d="M780 200 V620 M560 410 H1000" />
    </g>
    <g stroke={INK} strokeWidth={7}>
      <rect x={20} y={260} width={420} height={260} rx={10} fill="#FFFDF5" />
      <path d="M60 470 L150 360 L240 420 L330 320 L400 380" fill="none" stroke="#2c9877" strokeWidth={10} />
      <rect x={40} y={600} width={160} height={200} rx={10} fill="#E8B94A" /><circle cx={120} cy={680} r={46} fill="#FFFDF5" />
      <rect x={600} y={940} width={460} height={36} rx={8} fill="#8A5A2E" />
      <rect x={620} y={976} width={24} height={300} fill="#6B4024" /><rect x={1020} y={976} width={24} height={300} fill="#6B4024" />
      <path d="M760 940 l16 -130 h200 l16 130 Z" fill="#3A3A40" /><rect x={792} y={824} width={168} height={100} fill="#BFD8FF" strokeWidth={0} />
      <rect x={-30} y={1100} width={130} height={170} rx={14} fill="#C9553A" />
      <path d="M35 1100 q-80 -200 -20 -360 q50 170 20 360 q60 -210 120 -260 q-10 170 -120 260" fill="#3CAB8A" />
    </g>
    <rect x={-60} y={1290} width={1200} height={640} fill="#C9A27A" />
    {W(14, (i) => <path key={i} d={`M-60 ${1290 + i * 46} H1140`} stroke="#B48C64" strokeWidth={4} />)}
    <ellipse cx={540} cy={1560} rx={520} ry={140} fill="#2c9877" stroke={INK} strokeWidth={8} />
  </svg>
);

/* ---------------- RUA COM A CASA ARREMATADA ---------------- */
const RuaCasa: React.FC<{t: number; fim?: boolean}> = ({t, fim}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs><linearGradient id="ceuL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={fim ? '#F2905A' : '#7EC8F0'} /><stop offset="1" stopColor={fim ? '#FFD9A0' : '#DDF2FF'} /></linearGradient></defs>
    <rect x={-60} y={0} width={1200} height={1250} fill="url(#ceuL)" />
    {W(3, (i) => <g key={i} transform={`translate(${((i * 420 + t * 12) % 1500) - 200} ${120 + i * 60})`} fill="#fff" opacity={0.9}><ellipse rx={80} ry={30} /><ellipse cx={50} cy={-14} rx={50} ry={26} /></g>)}
    {/* casa */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={160} y={560} width={760} height={600} fill="#F2E2C4" />
      <path d="M110 580 L540 330 L970 580 Z" fill="#8A3A2A" />
      <rect x={470} y={840} width={160} height={320} fill="#6B4024" /><circle cx={605} cy={1000} r={12} fill="#FFD84D" />
      <rect x={230} y={680} width={180} height={160} fill="#3A4A5E" /><path d="M320 680 V840 M230 760 H410" strokeWidth={6} />
      <rect x={690} y={680} width={180} height={160} fill="#3A4A5E" /><path d="M780 680 V840 M690 760 H870" strokeWidth={6} />
    </g>
    {/* muro + portão + mato alto */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-60} y={1100} width={1200} height={150} fill="#D8CCB6" />
      {W(14, (i) => <rect key={i} x={340 + i * 30} y={1060} width={14} height={190} fill="#3A3A40" strokeWidth={4} />)}
      <rect x={330} y={1050} width={440} height={20} fill="#3A3A40" />
      {W(16, (i) => <path key={i} d={`M${-40 + i * 76} 1100 q10 -${50 + r(i) * 40} 20 -${80 + r(i) * 50} q10 ${40} 18 ${80 + r(i) * 50}`} fill="#4A8A3A" strokeWidth={4} />)}
    </g>
    <rect x={-60} y={1250} width={1200} height={700} fill="#8A929C" />
    {W(6, (i) => <rect key={i} x={-40 + i * 220} y={1560} width={120} height={16} rx={6} fill="#F2F2E8" />)}
  </svg>
);

/* ---------------- PORTA (close) ---------------- */
const PortaClose: React.FC<{t: number; trava: number}> = ({t, trava}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1920} fill="#E2CEA8" />
    {W(16, (j) => W(9, (i) => <rect key={`${i}-${j}`} x={(j % 2 ? -100 : -60) + i * 160} y={j * 90} width={152} height={82} fill="#D8C094" />))}
    <g stroke={INK} strokeWidth={12}>
      <rect x={200} y={180} width={680} height={1500} rx={10} fill="#7A4A2A" />
      <rect x={260} y={240} width={560} height={600} fill="#6B4024" strokeWidth={8} /><rect x={260} y={900} width={560} height={700} fill="#6B4024" strokeWidth={8} />
      {/* fechadura nova (prata brilhante) */}
      <rect x={700} y={820} width={140} height={260} rx={20} fill="#C8D0D8" />
      <circle cx={770} cy={900} r={30} fill="#3A3A40" /><rect x={760} y={900} width={20} height={60} fill="#3A3A40" strokeWidth={0} />
      <rect x={720} y={1010} width={100} height={40} rx={10} fill="#9AA6B4" strokeWidth={6} />
    </g>
    <rect x={690} y={790} width={160} height={30} rx={8} fill="#5DFF8A" stroke={INK} strokeWidth={5} opacity={0.0} />
    <Tx x={770} y={1140} s={40} fill="#E0443A">{trava > 0 ? 'NOVA ✗' : ''}</Tx>
  </svg>
);

/* ---------------- FÓRUM ---------------- */
const Forum: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#BFE0F2" />
    <g stroke={INK} strokeWidth={10}>
      <path d="M20 520 L540 260 L1060 520 Z" fill="#E8DCC8" />
      <rect x={60} y={520} width={960} height={60} fill="#D8CAB0" />
      {W(6, (i) => <rect key={i} x={110 + i * 160} y={580} width={70} height={520} fill="#F2E8D8" />)}
      <rect x={30} y={1100} width={1020} height={60} fill="#D8CAB0" /><rect x={-20} y={1160} width={1120} height={60} fill="#C8BAA0" />
      <circle cx={540} cy={440} r={60} fill="#E8B94A" />
    </g>
    <Tx x={540} y={462} s={60} fill="#6b4024">⚖️</Tx>
    <rect x={300} y={600} width={480} height={90} rx={12} fill="#1E3A8A" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={664} s={58} fill="#FFD84D">FÓRUM</Tx>
    <rect x={-60} y={1220} width={1200} height={720} fill="#D8CCB6" />
    {W(10, (i) => <path key={i} d={`M${-60 + i * 130} 1220 l-60 720`} stroke="#C4B79E" strokeWidth={5} />)}
  </svg>
);

/* ---------------- CARTÓRIO DE IMÓVEIS ---------------- */
const Cartorio: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1320} fill="#E8E0CC" />
    <rect x={-60} y={160} width={1200} height={110} fill="#6b4024" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={236} s={50} fill="#FFD84D">CARTÓRIO DE IMÓVEIS</Tx>
    <g stroke={INK} strokeWidth={7}>
      {W(3, (k) => <g key={k}><rect x={-30 + k * 380} y={320} width={340} height={520} fill="#8A5A2E" />
        {W(4, (j) => <rect key={j} x={-10 + k * 380} y={340 + j * 120} width={300} height={100} fill="#6B4024" strokeWidth={4} />)}
        {W(12, (i) => <rect key={`p${i}`} x={0 + k * 380 + (i % 6) * 48} y={360 + Math.floor(i / 6) * 240} width={40} height={70} fill="#E8D7B0" strokeWidth={3} />)}</g>)}
      <rect x={-60} y={940} width={1200} height={50} fill="#8A5A2E" /><rect x={-60} y={990} width={1200} height={300} fill="#A8703F" />
    </g>
    <rect x={-60} y={1290} width={1200} height={640} fill="#B8A080" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 120} 1290 L${540 + (i - 5) * 420} 1920`} stroke="#A89070" strokeWidth={5} />)}
  </svg>
);

const Chave: React.FC<{rot?: number}> = ({rot = 0}) => (
  <g transform={`translate(0 -40) rotate(${rot})`}>
    <circle cx={0} cy={-40} r={26} fill="#FFD84D" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-40} r={9} fill="#C08A1E" />
    <rect x={-6} y={-16} width={12} height={70} fill="#FFD84D" stroke={INK} strokeWidth={5} />
    <rect x={6} y={30} width={18} height={10} fill="#FFD84D" stroke={INK} strokeWidth={4} />
  </g>
);
const PeCabra: React.FC = () => (
  <g transform="translate(-10 -110)"><path d="M0 -60 V140 q0 30 30 30" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M0 -60 V140 q0 30 30 30" fill="none" stroke="#C0392B" strokeWidth={12} strokeLinecap="round" /></g>
);
const Tag: React.FC<{txt: string; bg?: string}> = ({txt, bg = '#E0443A'}) => (
  <div style={{background: bg, border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 52px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);
const Balao: React.FC<{txt: string; col?: string}> = ({txt, col = '#E0443A'}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: '900 52px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(Array.from({length: 17}, (_, i) => `s${i + 1}`));
const SHOCK: Pose = {L: [165, 20], R: [165, 20]};
const STOP: Pose = {L: [8, 0], R: [95, -95]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '🏠', t: 'METADE DO PREÇO… OCUPADA?', c: '#FFD84D', a});

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, tag: React.ReactNode = null, back: React.ReactNode = null, front: React.ReactNode = null;
  let bg: React.ReactNode = <RuaCasa t={t} />;
  // Davi (protagonista) e Dr. Bento (entra na história a partir da s8)
  let d = {x: 800, y: 1380, expr: 'neutral' as any, pose: POSES.down as Pose, holdR: null as React.ReactNode, dy: 0, look: -0.5, walk: null as number | null, show: true};
  let b = {x: 600, y: 1380, expr: 'smile' as any, pose: POSES.down as Pose, show: false, talk: 0, walk: null as number | null, look: 0.5};
  let focus: 'davi' | 'bento' = 'davi';
  let pill: Pill = HOOK_PILL(0);
  const ocupJanela = (grita: boolean) => <Person P={OCUPANTE} x={320} y={980} s={0.36} t={t} expr={grita ? 'angry' : 'neutral'} look={0.6}
    pose={grita ? {L: [8, 0], R: [150, 15]} : POSES.down} finger={grita ? 'up' : null} talk={grita ? 0.9 : 0} />;
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);

  if (id === 's1') {
    d = {...d, expr: 'shock', pose: SHOCK, dy: hop(f, 2, 32)};
    back = ocupJanela(true);
    ui = <Abs x={300} y={860}><SiteLeilao lance arrematado={1} /></Abs>;
    if (f >= 3) tag = <Abs x={330} y={520} s={pop(f, 3)}><Balao txt="DAQUI EU NÃO SAIO!" /></Abs>;
  }
  if (id === 's2') {
    bg = <Apto t={t} />;
    pill = {i: '🐷', t: 'JUNTOU A VIDA TODA', c: '#5DFF8A', a: s0};
    d = {...d, expr: 'happy', pose: {L: [70, -20], R: [70, -20]}, holdR: null};
    ui = <Abs x={300} y={820} s={pop(f, s0)}><div style={{width: 400, boxSizing: 'border-box', background: '#FFFDF5', border: '10px solid #1E120B', borderRadius: 26, padding: 14, textAlign: 'center'}}>
      <P.Piggy size={330} /><div style={{font: '900 52px InterD', color: '#2c9877'}}>R$ {Math.round(200 * Math.min(1, (f - s0) / 50))} MIL</div></div></Abs>;
  }
  if (id === 's3') {
    bg = <Apto t={t} />;
    pill = {i: '🔨', t: 'LEILÃO DE BANCO', c: '#FFFFFF', a: s0};
    d = {...d, expr: 'surprised', pose: {L: [8, 0], R: [150, 15]}};
    ui = <Abs x={300} y={860} s={pop(f, s0)}><SiteLeilao lance={after('arrematou')} arrematado={after('arrematou') ? (f - c.arrematou) / 6 : 0} /></Abs>;
    if (after('valia')) pill = {i: '🏠', t: 'VALIA R$ 400 MIL', c: '#FFFFFF', a: c.valia};
    if (after('arrematou')) { pill = {i: '🤑', t: 'ARREMATOU POR R$ 200 MIL!', c: '#5DFF8A', a: c.arrematou}; d = {...d, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: hop(f, c.arrematou, 34)}; }
  }
  if (id === 's4') {
    pill = {i: '🔑', t: 'PEGOU A CHAVE E FOI LÁ', c: '#5DFF8A', a: s0};
    const wk = Math.min(1, (f - s0) / 40);
    d = {...d, x: interpolate(wk, [0, 1], [1150, 760], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - s0) / 9 : null, expr: 'happy',
      pose: wk < 1 ? POSES.walk : {L: [8, 0], R: [40, -125]}, holdR: <Chave />};
  }
  if (id === 's5') {
    const trava = after('fechadura') ? 1 : 0;
    bg = <PortaClose t={t} trava={trava} />;
    pill = {i: '🔒', t: 'A CHAVE NÃO ABRIU', c: '#FF4D5A', a: s0};
    d = {...d, x: 560, y: 1500, expr: 'worried', pose: {L: [8, 0], R: [60, -100]}, holdR: <Chave rot={Math.sin(t * 25) * 12} />};
    if (trava) { pill = {i: '🔧', t: 'A FECHADURA ERA OUTRA', c: '#FF4D5A', a: c.fechadura}; d = {...d, expr: 'shock', dy: hop(f, c.fechadura, 20)}; }
  }
  if (id === 's6') {
    pill = {i: '😡', t: 'UM HOMEM GRITOU LÁ DE DENTRO', c: '#FF4D5A', a: s0};
    d = {...d, expr: 'worried', pose: POSES.down, look: -0.8};
    back = ocupJanela(true);
    if (after('saio')) { tag = <Abs x={330} y={520} s={pop(f, c.saio)}><Balao txt="DAQUI EU NÃO SAIO!" /></Abs>; d = {...d, expr: 'shock', pose: SHOCK, dy: hop(f, c.saio, 30)}; pill = {i: '🏠', t: '"DAQUI EU NÃO SAIO!"', c: '#FF4D5A', a: c.saio}; }
  }
  if (id === 's7') {
    pill = {i: '💸', t: 'E AINDA TINHA DÍVIDA', c: '#FF4D5A', a: s0};
    back = ocupJanela(false);
    d = {...d, expr: 'shock', pose: SHOCK};
    ui = !after('arrombar') ? <Abs x={300} y={820} s={pop(f, s0)}><Boleto /></Abs> : null;
    if (after('v12')) d = {...d, dy: hop(f, c.v12, 30)};
    if (after('arrombar')) { pill = {i: '😤', t: 'QUIS ARROMBAR A PORTA', c: '#FF4D5A', a: c.arrombar}; d = {...d, x: 620, expr: 'angry', pose: {L: [8, 0], R: [40, -125]}, holdR: <PeCabra />}; }
  }
  if (id === 's8') {
    pill = {i: '✋', t: 'CALMA, QUE O BENTO CONTA', c: '#FFD84D', a: s0};
    back = ocupJanela(false);
    const wk = Math.min(1, (f - s0) / 18);
    b = {...b, show: true, x: interpolate(wk, [0, 1], [-150, 420], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - s0) / 9 : null, pose: wk < 1 ? POSES.walk : STOP, expr: 'smile'};
    d = {...d, x: 780, expr: 'surprised', pose: {L: [8, 0], R: [40, -125]}, holdR: <PeCabra />};
    focus = 'bento';
  }
  if (id === 's9') {
    pill = {i: '🚫', t: 'NÃO ARROMBA, NÃO TROCA A FECHADURA', c: '#FF4D5A', a: s0};
    back = ocupJanela(false);
    b = {...b, show: true, x: 420, pose: {L: [8, 0], R: [150, 15]}, expr: 'angry'};
    d = {...d, x: 780, expr: 'worried', pose: POSES.shrug, holdR: null};
    front = <Svg><g transform="translate(700 1400)"><PeCabra /></g></Svg>;
    ui = <Abs x={300} y={760} s={pop(f, s0 + 6)}><R.Check s={170} ok={false} /></Abs>;
    if (after('crime')) { b = {...b, expr: 'angry'}; pill = {i: '⚖️', t: 'TIRAR À FORÇA É CRIME', c: '#FF4D5A', a: c.crime}; }
    focus = 'bento';
  }
  if (id === 's10') {
    bg = <Forum t={t} />;
    pill = {i: '⚖️', t: 'O CAMINHO CERTO: A JUSTIÇA', c: '#5DFF8A', a: s0};
    b = {...b, show: true, x: 590, y: 1400, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    d = {...d, x: 850, y: 1400, expr: 'neutral', pose: POSES.down};
    if (after('imissao')) { ui = <Abs x={300} y={800} s={pop(f, c.imissao)}><Papel title="PEDIDO À JUSTIÇA" lines={['IMISSÃO NA POSSE', 'LEILÃO DE BANCO', 'LEI 9.514/97']} hi={0} ok /></Abs>;
      pill = {i: '📄', t: 'IMISSÃO NA POSSE', c: '#5DFF8A', a: c.imissao}; d = {...d, expr: 'happy'}; }
    focus = 'bento';
  }
  if (id === 's11') {
    pill = {i: '📆', t: '60 DIAS PRA SAIR', c: '#FFD84D', a: s0};
    back = <>{ocupJanela(false)}<Person P={OFICIAL} x={600} y={1380} s={0.6} t={t} expr="neutral" look={-0.3} pose={{L: [70, -20], R: [8, 0]}} /></>;
    d = {...d, x: 850, expr: 'smile', pose: POSES.hips};
    ui = <Abs x={300} y={800} s={pop(f, s0)}><Dias60 k={Math.min(1, (f - s0) / 30)} /></Abs>;
  }
  if (id === 's12') {
    pill = {i: '💰', t: 'TAXA DE OCUPAÇÃO', c: '#5DFF8A', a: s0};
    back = ocupJanela(false);
    b = {...b, show: true, x: 590, pose: {L: [8, 0], R: [150, 15]}, expr: 'smug'};
    d = {...d, x: 850, expr: 'happy', pose: POSES.hips};
    ui = <Abs x={300} y={800} s={pop(f, s0)}><Taxa meses={1 + (f - s0) / 30} /></Abs>;
    focus = 'bento';
  }
  if (id === 's13') {
    bg = <Apto t={t} />;
    pill = {i: '📜', t: 'A DÍVIDA DEPENDE DO EDITAL', c: '#FFFFFF', a: s0};
    b = {...b, show: true, x: 590, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    d = {...d, x: 850, expr: 'worried', pose: POSES.shrug};
    ui = <Abs x={300} y={800} s={pop(f, s0)}><Papel title="EDITAL DO LEILÃO" color="#6b4024" lines={['IMÓVEL OCUPADO', 'CONDOMÍNIO EM ATRASO:', 'POR CONTA DO COMPRADOR']} hi={after('avisou') ? 2 : -1} /></Abs>;
    if (after('avisou')) { pill = {i: '⚠️', t: 'AVISOU? A CONTA É SUA', c: '#FF4D5A', a: c.avisou}; d = {...d, expr: 'shock', dy: hop(f, c.avisou, 22)}; }
    focus = 'bento';
  }
  if (id === 's14') {
    // cada item do checklist troca de lugar
    const step = after('conta') ? 3 : after('frente') ? 2 : after('matricula') ? 1 : 0;
    bg = step === 1 ? <Cartorio t={t} /> : step === 2 ? <RuaCasa t={t} /> : <Apto t={t} />;
    pill = {i: '✅', t: 'ANTES DE DAR O LANCE', c: '#5DFF8A', a: s0};
    b = {...b, show: true, x: 590, pose: {L: [8, 0], R: [150, 15]}, expr: 'smile'};
    d = {...d, x: 850, expr: 'happy', pose: step === 0 ? {L: [70, -20], R: [70, -20]} : POSES.hips};
    if (step === 2) back = ocupJanela(false);
    const n = [c.edital, c.matricula, c.frente, c.conta].filter((a) => a !== undefined && f >= a).length;
    ui = <Abs x={300} y={820}><Lista w={540} items={['LÊ O EDITAL', 'PUXA A MATRÍCULA', 'VAI ATÉ O IMÓVEL', 'FAZ A CONTA']} n={n} /></Abs>;
  }
  if (id === 's15') {
    bg = <Apto t={t} />;
    pill = {i: '🧮', t: 'BARATO? FAZ A CONTA INTEIRA', c: '#FFD84D', a: s0};
    b = {...b, show: true, x: 590, pose: {L: [8, 0], R: [150, 15]}, expr: 'smug'};
    d = {...d, x: 850, expr: 'neutral', pose: POSES.hips};
    ui = <Abs x={300} y={820} s={pop(f, s0)}><ContaInteira n={1 + Math.floor((f - s0) / 18)} /></Abs>;
    focus = 'bento';
  }
  if (id === 's16') {
    bg = <RuaCasa t={t} fim />;
    pill = {i: '📲', t: 'MANDA PRA QUEM SONHA COM LEILÃO', c: '#FFFFFF', a: s0};
    b = {...b, show: true, x: 560, pose: after('segue') ? {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25]} : POSES.pointDown, expr: 'smile'};
    d = {...d, x: 830, expr: 'happy', pose: POSES.hips};
    const tap = after('segue') ? c.segue + 12 : 1e9;
    ui = <>
      <Abs x={300} y={after('segue') ? 760 : 860} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>
      {after('segue') && <Abs x={300} y={1010} s={pop(f, c.segue)}><P.FollowBtn w={440} done={f >= tap} /></Abs>}
    </>;
    if (after('segue')) pill = {i: '⭐', t: 'SEGUE O BENTO CONTAÊ', c: '#FFD84D', a: c.segue};
    focus = 'bento';
  }
  if (id === 's17') {
    bg = <Apto t={t} />;
    pill = {i: '📆', t: 'TRÊS MESES DEPOIS...', c: '#FFFFFF', a: s0};
    d = {...d, expr: 'happy', pose: {L: [8, 0], R: [150, 15]}};
    ui = <Abs x={300} y={860} s={pop(f, s0 + 4)}><SiteLeilao lance aval="R$ 300 MIL" valor="R$ 120 MIL" ocupado={after('ocupada')} /></Abs>;
    if (after('ocupada')) { pill = HOOK_PILL(c.ocupada); d = {...d, expr: 'shock', pose: SHOCK, dy: hop(f, c.ocupada, 30)}; }
  }

  const fx = focus === 'bento' && b.show ? {x: b.x, y: b.y - 450} : {x: d.x, y: d.y - d.dy - 450};
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], fx, 1.3);
  const flash = cutFlash(f, shots);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <Svg>
          {back}
          {b.show && <Person P={BENTO} x={b.x} y={b.y} s={0.62} t={t} expr={b.expr} pose={b.pose} walk={b.walk} look={b.look}
            talk={focus === 'bento' && speaking && id !== 's8' ? 0.85 : 0} />}
          {d.show && <Person P={DAVI} x={d.x} y={d.y - d.dy} s={0.6} t={t} expr={d.expr} pose={d.pose} walk={d.walk} look={d.look} holdR={d.holdR ?? undefined} />}
        </Svg>
        {front}
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
