import React from 'react';
import {Person, JORGE, FILA, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {AppBanco, CdbCard} from './fprops';
import {camera, cutFlash} from './camera';

/* EP "Banco quebrou" — HISTÓRIA em cenários novos: casa de praia, sala do Seu Jorge (dia/noite),
   fachada do banco com porta de aço, quarto às 3 da manhã. Câmera viva só na cena; cartões fixos e retos. */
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

/* ---------------- CASA DE PRAIA (vendida) ---------------- */
export const Praia: React.FC<{t: number; vendida: number}> = ({t, vendida}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs><linearGradient id="ceuP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6FC3F0" /><stop offset="1" stopColor="#CFEFFF" /></linearGradient></defs>
    <rect x={-60} y={0} width={1200} height={1100} fill="url(#ceuP)" />
    <circle cx={900} cy={240} r={80} fill="#FFE27A" />
    {W(3, (i) => <g key={i} transform={`translate(${((i * 380 + t * 14) % 1400) - 200} ${160 + i * 70})`} fill="#fff"><ellipse rx={80} ry={30} /><ellipse cx={50} cy={-14} rx={50} ry={26} /></g>)}
    {/* mar */}
    <rect x={-60} y={900} width={1200} height={260} fill="#2f8fd0" />
    {W(8, (i) => <path key={i} d={`M${-60 + ((i * 160 + t * 40) % 1360)} ${940 + (i % 3) * 60} q30 -16 60 0`} stroke="#BFE6FF" strokeWidth={6} fill="none" />)}
    {/* casa */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={140} y={620} width={520} height={420} fill="#FFF3DC" />
      <path d="M100 640 L400 430 L700 640 Z" fill="#E0662A" />
      <rect x={350} y={820} width={110} height={220} fill="#2f6fd0" />
      <rect x={190} y={720} width={120} height={100} fill="#BFE6FF" /><rect x={500} y={720} width={120} height={100} fill="#BFE6FF" />
      <rect x={120} y={1030} width={560} height={30} fill="#B07A48" />
    </g>
    {/* coqueiros */}
    <g stroke={INK} strokeWidth={8}>
      {[800, 980].map((x, k) => <g key={k}><path d={`M${x} 1150 q-20 -260 ${30 + k * 10} -440`} fill="none" strokeWidth={24} stroke="#8A5A2E" />
        {W(5, (i) => <path key={i} d={`M${x + 30 + k * 10} 710 q${-140 + i * 70} ${-50 + Math.sin(t + i) * 6} ${-180 + i * 90} ${50 + (i % 2) * 30}`} fill="none" strokeWidth={20} stroke="#2c9877" />)}</g>)}
    </g>
    {/* areia */}
    <rect x={-60} y={1140} width={1200} height={800} fill="#F2D8A0" />
    {W(30, (i) => <circle key={i} cx={-40 + r(i) * 1160} cy={1180 + r(i + 7) * 700} r={4} fill="#DCC08A" />)}
    {/* placa VENDIDA */}
    <g transform="translate(560 1140)" stroke={INK} strokeWidth={8}>
      <rect x={-8} y={-180} width={16} height={190} fill="#6B4024" />
      <rect x={-130} y={-300} width={260} height={130} rx={12} fill="#FFFDF5" />
      <text x={0} y={-248} fontSize={38} fontFamily="InterD" fontWeight={900} fill="#2f6fd0" textAnchor="middle" stroke="none">À VENDA</text>
      {vendida > 0 && <g transform={`translate(0 -210) scale(${1.25 - 0.25 * Math.min(1, vendida)})`}>
        <rect x={-120} y={-30} width={240} height={60} rx={10} fill="#E0443A" />
        <text x={0} y={18} fontSize={42} fontFamily="InterD" fontWeight={900} fill="#fff" textAnchor="middle" stroke="none">VENDIDA</text></g>}
    </g>
  </svg>
);

/* ---------------- SALA DO SEU JORGE (dia ou noite) ---------------- */
export const SalaJ: React.FC<{t: number; noite?: boolean}> = ({t, noite}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill={noite ? '#3E4A5E' : '#E8D8B8'} />
    {W(7, (i) => <rect key={i} x={-60} y={120 + i * 170} width={1200} height={8} fill={noite ? '#465468' : '#DCC8A2'} />)}
    {/* janela */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={600} y={200} width={400} height={400} fill={noite ? '#1B2A4A' : '#9FD6F2'} />
      {noite ? <circle cx={900} cy={280} r={34} fill="#FFF3C9" strokeWidth={0} /> : <circle cx={900} cy={280} r={46} fill="#FFE29A" strokeWidth={0} />}
      {W(5, (i) => <rect key={i} x={612 + i * 78} y={430 - (i % 2) * 60} width={70} height={170 + (i % 2) * 60} fill={noite ? '#2A3A5E' : '#C9D8E8'} strokeWidth={4} />)}
      <path d="M800 200 V600 M600 400 H1000" />
    </g>
    {/* estante com troféus e fotos */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-30} y={260} width={400} height={700} fill="#8A5A2E" />
      {W(3, (j) => <rect key={j} x={-10} y={290 + j * 220} width={360} height={190} fill="#6B4024" strokeWidth={4} />)}
      <rect x={20} y={340} width={110} height={130} fill="#FFFDF5" /><circle cx={75} cy={395} r={30} fill="#F2B040" />
      <path d="M200 470 v-60 h60 v60 Z M215 410 q15 -40 30 0" fill="#FFD84D" />
      {W(6, (i) => <rect key={i} x={10 + i * 52} y={560 + 190 - (90 + r(i) * 50)} width={44} height={90 + r(i) * 50} fill={['#E0443A', '#2f6fd0', '#2c9877', '#9A6AC8', '#F2B040', '#E8D7B0'][i]} strokeWidth={3} />)}
    </g>
    {/* poltrona + mesinha + abajur */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={480} y={960} width={330} height={220} rx={40} fill="#C0392B" />
      <rect x={440} y={1000} width={90} height={230} rx={30} fill="#A93226" /><rect x={760} y={1000} width={90} height={230} rx={30} fill="#A93226" />
      <rect x={900} y={1080} width={150} height={20} rx={6} fill="#8A5A2E" /><rect x={965} y={1100} width={20} height={160} fill="#6B4024" />
      <rect x={950} y={900} width={14} height={180} fill="#3A2A20" />
      <path d="M910 900 h94 l-20 -80 h-54 Z" fill="#FFD27A" style={noite ? {filter: 'drop-shadow(0 0 30px rgba(255,210,120,0.95))'} : undefined} />
    </g>
    <rect x={-60} y={1290} width={1200} height={640} fill={noite ? '#5A4A3A' : '#B48C64'} />
    {W(14, (i) => <path key={i} d={`M-60 ${1290 + i * 46} H1140`} stroke={noite ? '#4A3C2E' : '#9A7650'} strokeWidth={4} />)}
    <ellipse cx={540} cy={1560} rx={520} ry={140} fill="#2c9877" stroke={INK} strokeWidth={8} />
  </svg>
);

/* ---------------- FACHADA DO BANCO (porta de aço) ---------------- */
export const Fachada: React.FC<{t: number; porta: number}> = ({t, porta}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#9FC8E8" />
    {W(8, (i) => <rect key={i} x={-60 + i * 160} y={120 + r(i) * 120} width={150} height={700} fill={['#B8C8D8', '#A8B8C8', '#C8D4E0'][i % 3]} stroke={INK} strokeWidth={5} />)}
    {/* prédio do banco */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={80} y={380} width={920} height={920} fill="#E8DCC8" />
      <path d="M40 400 L540 200 L1040 400 Z" fill="#C08A1E" />
      {W(5, (i) => <rect key={i} x={140 + i * 180} y={430} width={70} height={420} fill="#F2E8D8" />)}
      <rect x={260} y={470} width={560} height={110} rx={14} fill="#1E3A8A" />
    </g>
    <Tx x={540} y={545} s={64} fill="#FFD84D">BANCO RENDÃO</Tx>
    {/* porta + porta de aço descendo */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={300} y={880} width={480} height={420} fill="#BFE0E8" />
      <rect x={300} y={880} width={480} height={420 * Math.min(1, porta)} fill="#8A929C" />
      {W(Math.floor(14 * Math.min(1, porta)), (i) => <path key={i} d={`M300 ${900 + i * 30} H780`} strokeWidth={4} />)}
    </g>
    {porta >= 1 && <g>
      <rect x={380} y={1020} width={320} height={110} rx={12} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
      <Tx x={540} y={1066} s={34} fill="#E0443A">BANCO FECHADO</Tx>
      <Tx x={540} y={1108} s={24} fill={INK}>POR ORDEM DO BANCO CENTRAL</Tx>
    </g>}
    {/* calçada + fila de clientes */}
    <rect x={-60} y={1300} width={1200} height={640} fill="#D8CCB6" stroke={INK} strokeWidth={6} />
    {W(12, (i) => <path key={i} d={`M${i * 100 - 60} 1300 l-40 640`} stroke="#C4B79E" strokeWidth={5} />)}
  </svg>
);

/* ---------------- QUARTO ÀS 3 DA MANHÃ ---------------- */
export const QuartoJ: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill="#24304A" />
    {W(10, (i) => <rect key={i} x={-60 + i * 120} y={0} width={60} height={1400} fill="#2A3654" />)}
    <g stroke={INK} strokeWidth={10}>
      <rect x={120} y={220} width={340} height={340} fill="#0E1A33" />
      {W(10, (i) => <circle key={i} cx={150 + r(i) * 280} cy={250 + r(i + 4) * 280} r={3} fill="#FFF6C9" strokeWidth={0} opacity={0.4 + 0.6 * ((Math.sin(t * 3 + i) + 1) / 2)} />)}
      <circle cx={380} cy={300} r={30} fill="#FFF3C9" strokeWidth={0} />
      <path d="M290 220 V560 M120 390 H460" />
    </g>
    {/* relógio digital 03:00 */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={620} y={300} width={360} height={170} rx={20} fill="#111" />
    </g>
    <Tx x={800} y={420} s={110} fill="#FF4D5A">{Math.floor(t * 1.5) % 2 ? '03:00' : '03 00'}</Tx>
    {/* cama */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={-40} y={880} width={720} height={100} rx={20} fill="#6B4024" />
      <rect x={-40} y={970} width={720} height={220} rx={20} fill="#3A6CC0" />
      <rect x={0} y={900} width={200} height={90} rx={30} fill="#FFFDF5" />
      <path d="M220 970 h460 v220 h-460 Z" fill="#4A80D8" />
    </g>
    {/* criado-mudo com celular brilhando */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={760} y={1040} width={220} height={240} rx={14} fill="#8A5A2E" />
      <rect x={830} y={1010} width={80} height={36} rx={6} fill="#2A2A30" />
      <rect x={838} y={1016} width={64} height={22} rx={3} fill="#E0443A" style={{filter: 'drop-shadow(0 0 16px #E0443A)'}} />
    </g>
    {[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <Tx key={i} x={160 + k * 40} y={860 - k * 120} s={40 + i * 6} fill={`rgba(255,255,255,${0.6 * (1 - k)})`}>?</Tx>; })}
    <rect x={-60} y={1290} width={1200} height={640} fill="#3A3448" />
    {W(14, (i) => <path key={i} d={`M-60 ${1290 + i * 46} H1140`} stroke="#322C40" strokeWidth={4} />)}
  </svg>
);

const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#FFD27A" />
  </g>
);
const Tag: React.FC<{txt: string; bg?: string}> = ({txt, bg = '#E0443A'}) => (
  <div style={{background: bg, border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 54px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's5', 's15']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const SHOCK: Pose = {L: [165, 20], R: [165, 20]};
const SHOCK_PHONE: Pose = {L: [165, 20], R: [40, -125]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '🏦', t: 'O BANCO QUEBROU?', c: '#FFD84D', a});

/* coluna fixa dos cartões: x 300 · etiquetas: x 760 */
export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, tag: React.ReactNode = null, fx: React.ReactNode = null;
  let bg: React.ReactNode = <SalaJ t={t} noite />;
  let m = {x: 770, y: 1320, expr: 'neutral' as any, pose: POSES.down as Pose, walk: null as number | null, holdR: null as React.ReactNode, dy: 0, look: -0.5, wig: 0};
  let pill: Pill = HOOK_PILL(0);

  if (id === 's1') {
    m = {...m, expr: 'shock', pose: SHOCK_PHONE, holdR: <CelMao />, dy: hop(f, 2, 32)};
    ui = <Abs x={300} y={860}><AppBanco saldo={300000} frozen={1} /></Abs>;
    if (f >= 3) tag = <Abs x={760} y={540} s={pop(f, 3)}><Tag txt="R$ 300 MIL 😱" /></Abs>;
  }
  if (id === 's2') {
    const vend = c.vendeu !== undefined ? Math.max(0, (f - c.vendeu) / 6) : 0;
    bg = <Praia t={t} vendida={after('vendeu') ? vend : 0} />;
    pill = {i: '🏖️', t: 'VENDEU A CASA DA PRAIA', c: '#FFFFFF', a: s0};
    m = {...m, x: 820, y: 1360, expr: 'happy', pose: POSES.hips};
    if (after('cdb')) { pill = {i: '📈', t: 'R$ 300 MIL NUM CDB', c: '#5DFF8A', a: c.cdb}; ui = <Abs x={300} y={760} s={pop(f, c.cdb)}><CdbCard /></Abs>; m = {...m, pose: {L: [8, 0], R: [150, 15]}}; }
    if (after('cdi')) { pill = {i: '🔥', t: '140% DO CDI!', c: '#FFD84D', a: c.cdi}; m = {...m, expr: 'happy', pose: {L: [160, 20], R: [160, 20]}, dy: hop(f, c.cdi, 30)}; }
  }
  if (id === 's3') {
    bg = <SalaJ t={t} />;
    pill = {i: '📲', t: 'DINHEIRO CRESCENDO', c: '#5DFF8A', a: s0};
    const k = Math.min(1, (f - s0) / Math.max(1, end - s0));
    m = {...m, expr: 'happy', pose: PHONE, holdR: <CelMao />, dy: Math.abs(Math.sin(t * 4)) * 6};
    ui = <Abs x={300} y={860} s={pop(f, s0)}><AppBanco saldo={300000 + 12400 * k} grow={k} /></Abs>;
  }
  if (id === 's4') {
    const porta = after('fechou') ? Math.min(1, (f - c.fechou) / 8) : 0;
    bg = <Fachada t={t} porta={porta} />;
    pill = {i: '📆', t: 'ATÉ QUE, NUMA TERÇA...', c: '#FFFFFF', a: s0};
    m = {...m, x: 860, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
    if (after('fechou')) { pill = {i: '🚫', t: 'BANCO FECHADO!', c: '#FF4D5A', a: c.fechou}; m = {...m, expr: 'shock', pose: SHOCK_PHONE, dy: hop(f, c.fechou, 30)}; }
    if (after('travou')) { pill = {i: '🔒', t: 'O APP TRAVOU', c: '#FF4D5A', a: c.travou};
      ui = <Abs x={300} y={860} s={pop(f, c.travou)}><AppBanco saldo={312400} frozen={after('sumiu') ? 1 : 0.4} /></Abs>; }
    if (after('sumiu')) { pill = {i: '💸', t: 'O DINHEIRO SUMIU DA TELA', c: '#FF4D5A', a: c.sumiu}; m = {...m, expr: 'shock', pose: SHOCK, holdR: null}; }
  }
  if (id === 's5') {
    bg = <QuartoJ t={t} />;
    pill = {i: '😰', t: 'A NOITE SEM DORMIR', c: '#FFFFFF', a: s0};
    m = {...m, x: 560, y: 1330, expr: 'worried', pose: POSES.shrug, dy: 0, wig: 0, look: Math.sin(t * 3) * 0.8};
  }
  if (id === 's15') {
    bg = <SalaJ t={t} />;
    pill = {i: '📆', t: 'NA SEMANA SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'neutral', pose: PHONE, holdR: <CelMao />};
    if (after('oferta')) { pill = {i: '🔥', t: '150% DO CDI?!', c: '#FFD84D', a: c.oferta}; m = {...m, expr: 'happy', pose: PHONE, dy: hop(f, c.oferta, 24)};
      ui = <Abs x={300} y={860} s={pop(f, c.oferta)}><AppBanco saldo={0} offer /></Abs>; }
    else ui = <Abs x={300} y={860} s={pop(f, s0 + 6)}><AppBanco saldo={250000} /></Abs>;
  }

  const face = {x: m.x, y: m.y - m.dy - 450};
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], face, 1.3);
  const flash = cutFlash(f, shots);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {id === 's4' && FILA.slice(0, 3).map((sp, i) => <Person key={i} P={sp} x={140 + i * 130} y={1350} s={0.42} t={t}
            expr={after('fechou') ? 'shock' : 'neutral'} pose={after('fechou') ? SHOCK : POSES.down} look={0.5} />)}
          <Person P={JORGE} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} walk={m.walk} look={m.look}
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
