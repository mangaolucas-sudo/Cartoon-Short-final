import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, REI, NOBRE, POVO1, POVO2, POVO3, CAIXA1808, MAUA, MODERNO, BENTO, POSES, Pose, Spec} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {DiaStamp, Folha} from './mprops';
import {Valor} from './jprops';
import {Balcao} from './Rosa';
import {camera, cutFlash} from './camera';

/* EP "O primeiro banco do Brasil quebrou" — a história contada em cenas, frase a frase.
   Fachada do banco (1808 / rachando / fechado em 1829), porto do Rio (chegada / partida ao pôr do sol), palácio,
   banco por dentro (cofre cheio / vazio), rua colonial e a agência de hoje. O Dr. Bento entra na história. Tudo reto. */
const INK = '#262321';
const FPS = 30;
const RED = '#E0443A', G = '#209869';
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
const Bg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>{children}</svg>;
const Pedras: React.FC<{y: number; a?: string; b?: string}> = ({y, a = '#B8A890', b = '#A89880'}) => <>
  <rect x={-60} y={y} width={1200} height={1920 - y} fill={a} />
  {W(10, (i) => W(6, (j) => <rect key={`${i}-${j}`} x={-60 + i * 130 + (j % 2) * 65} y={y + 10 + j * 86} width={116} height={72} rx={22} fill={b} stroke="#8A7A64" strokeWidth={4} />))}
</>;

/* ---------------- FACHADA DO BANCO (1808) ---------------- */
export const Fachada: React.FC<{t: number; crack?: number; fechado?: number}> = ({t, crack = 0, fechado = 0}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill={fechado ? '#7A8AA8' : '#9ED4F0'} />
    {!fechado && W(3, (i) => <ellipse key={i} cx={((t * 20 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <g stroke={INK} strokeWidth={10}>
      <rect x={40} y={420} width={1000} height={940} fill="#F4EFE4" />
      <path d="M0 440 L540 250 L1080 440 Z" fill="#E8DCC6" />
      <rect x={40} y={420} width={1000} height={40} fill="#2f6fd0" />
      {[110, 810].map((x) => <g key={x}><rect x={x} y={620} width={160} height={260} rx={80} fill="#BFE0E8" /><path d={`M${x + 80} 620 V880 M${x} 760 H${x + 160}`} strokeWidth={6} /></g>)}
      <rect x={380} y={820} width={320} height={540} rx={160} fill="#6b4024" />
      <path d="M540 820 V1360" strokeWidth={6} />
      {W(4, (i) => <rect key={i} x={70 + i * 290} y={480} width={40} height={880} fill="#E8DCC6" strokeWidth={6} />)}
      <rect x={250} y={500} width={580} height={110} rx={12} fill="#FFFDF5" />
    </g>
    <Tx x={540} y={556} s={50} fill="#1E3A8A">BANCO DO BRASIL</Tx>
    <Tx x={540} y={596} s={30} fill="#7A6A5A">FUNDADO EM 1808</Tx>
    {crack > 0 && <path d={`M540 250 L560 ${250 + 200 * crack} L520 ${250 + 380 * crack} L575 ${250 + 560 * crack} L530 ${250 + 760 * crack} L560 ${250 + 1000 * crack}`}
      fill="none" stroke={INK} strokeWidth={12} strokeLinejoin="round" />}
    {crack > 0.3 && <path d={`M90 700 l60 40 l-30 60 l70 50`} fill="none" stroke={INK} strokeWidth={9} opacity={Math.min(1, (crack - 0.3) * 3)} />}
    {fechado > 0 && <g stroke={INK} strokeWidth={8}>
      {[0, 1].map((i) => <rect key={i} x={340} y={960 + i * 180} width={400} height={56} rx={6} fill="#A8703F" transform={`translate(${(1 - Math.min(1, fechado * 2 - i)) * 600} 0)`} opacity={Math.min(1, fechado * 2 - i) > 0 ? 1 : 0} />)}
      <g opacity={Math.min(1, fechado)}><rect x={380} y={680} width={320} height={110} rx={10} fill="#FFFDF5" stroke={RED} /></g>
    </g>}
    {fechado > 0 && <Tx x={540} y={756} s={66} fill={RED}>FECHADO</Tx>}
    <Pedras y={1360} />
  </Bg>
);

/* ---------------- PORTO DO RIO (chegada / partida) ---------------- */
export const Porto: React.FC<{t: number; tarde?: boolean}> = ({t, tarde}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1000} fill={tarde ? '#F2A65A' : '#9ED4F0'} />
    <circle cx={tarde ? 820 : 900} cy={tarde ? 760 : 200} r={90} fill={tarde ? '#FFD27A' : '#FFE07A'} stroke={INK} strokeWidth={8} />
    <path d="M-60 1000 Q60 520 220 760 Q300 620 380 1000 Z" fill={tarde ? '#7A5A6A' : '#5BAA4E'} stroke={INK} strokeWidth={8} />
    <path d="M760 1000 Q900 700 1140 760 V1000 Z" fill={tarde ? '#6A4A5A' : '#4E9A44'} stroke={INK} strokeWidth={8} />
    <rect x={-60} y={1000} width={1200} height={400} fill={tarde ? '#4A6A9A' : '#2f86c8'} />
    {W(8, (i) => <path key={i} d={`M${-60 + ((i * 160 + t * 30) % 1300)} ${1060 + (i % 3) * 90} q30 -16 60 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} />)}
    {/* navio */}
    <g transform={`translate(560 ${1080 + Math.sin(t * 2) * 6})`} stroke={INK} strokeWidth={9}>
      <path d="M-330 0 H330 L260 130 H-260 Z" fill="#8A5A2E" />
      <rect x={-300} y={20} width={600} height={24} fill="#C08A54" strokeWidth={5} />
      {[-150, 80].map((x, i) => <g key={x}><rect x={x - 8} y={-460 + i * 60} width={16} height={460 - i * 60} fill="#6b4024" />
        <path d={`M${x - 140} ${-400 + i * 60} Q${x} ${-430 + i * 60} ${x + 140} ${-400 + i * 60} V${-150} Q${x} ${-120} ${x - 140} -150 Z`} fill="#FFFDF5" /></g>)}
      <rect x={-158} y={-520} width={90} height={56} fill="#2f6fd0" strokeWidth={5} /><rect x={-158} y={-520} width={45} height={56} fill="#FFFDF5" strokeWidth={5} />
    </g>
    {/* cais */}
    <rect x={-60} y={1380} width={1200} height={40} fill="#6b4024" stroke={INK} strokeWidth={8} />
    <Pedras y={1420} a="#A89880" b="#9A8A72" />
  </Bg>
);

/* ---------------- PALÁCIO ---------------- */
const Palacio: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#E8D2A0" />
    {W(10, (i) => <path key={i} d={`M${-60 + i * 130} 0 V1420`} stroke="#DCC28A" strokeWidth={16} />)}
    <g stroke={INK} strokeWidth={9}>
      <path d="M-60 0 H200 Q120 700 220 1420 H-60 Z" fill="#9A1F2B" /><path d="M1140 0 H880 Q960 700 860 1420 H1140 Z" fill="#9A1F2B" />
      <rect x={340} y={300} width={400} height={480} rx={20} fill="#C9A24A" /><rect x={370} y={330} width={340} height={420} fill="#5A7AA8" />
      <rect x={400} y={1020} width={280} height={340} rx={20} fill="#9A1F2B" /><rect x={380} y={920} width={320} height={140} rx={60} fill="#C9A24A" />
    </g>
    <text x={540} y={610} fontSize={180} textAnchor="middle">👑</text>
    <Pedras y={1420} a="#8A5A2E" b="#7A4A22" />
  </Bg>
);

/* ---------------- BANCO POR DENTRO (cofre) ---------------- */
const Dentro: React.FC<{t: number; vazio?: boolean}> = ({t, vazio}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#E8DCC6" />
    <rect x={-60} y={150} width={1200} height={110} fill="#6b4024" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={226} s={56} fill="#FFD84D">🏛️ BANCO DO BRASIL · 1808</Tx>
    {/* cofre */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={560} y={340} width={460} height={560} rx={20} fill="#5A6070" />
      <rect x={590} y={370} width={400} height={500} rx={12} fill={vazio ? '#2A2A30' : '#3A3A44'} />
      {[480, 620, 760].map((y) => <path key={y} d={`M590 ${y + 40} H990`} strokeWidth={6} />)}
    </g>
    {!vazio ? W(9, (i) => <rect key={i} x={620 + (i % 3) * 120} y={420 + Math.floor(i / 3) * 140} width={100} height={50} rx={6} fill="#FFD84D" stroke={INK} strokeWidth={5} />)
      : W(6, (i) => <rect key={i} x={630 + (i % 3) * 115} y={430 + Math.floor(i / 3) * 280 + (i % 2) * 20} width={90} height={56} rx={4} fill="#F4EFE4" stroke={INK} strokeWidth={4} />)}
    {vazio && W(4, (i) => <text key={`a${i}`} x={640 + i * 100} y={700 + Math.sin(t * 3 + i) * 10} fontSize={46}>🕸️</text>)}
    {/* prensa de notas */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={60} y={560} width={380} height={340} rx={14} fill="#8A5A2E" />
      <rect x={100} y={480} width={300} height={90} rx={10} fill="#5A3418" /><rect x={230} y={340} width={40} height={150} fill="#5A3418" />
    </g>
    <rect x={-60} y={1060} width={1200} height={50} fill="#5A3418" stroke={INK} strokeWidth={8} />
    <rect x={-60} y={1110} width={1200} height={310} fill="#8A5A2E" stroke={INK} strokeWidth={8} />
    <Pedras y={1420} a="#C9B08A" b="#BFA47C" />
  </Bg>
);

/* ---------------- RUA COLONIAL DO RIO ---------------- */
const Rua: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 20 + i * 450) % 1400) - 150} cy={120 + i * 60} rx={110} ry={40} fill="#fff" />)}
    {[['#F2D06A', -60], ['#6FB8FF', 330], ['#E36A8E', 720]].map(([c, x], i) => <g key={i} stroke={INK} strokeWidth={9}>
      <rect x={x as number} y={420 + (i % 2) * 60} width={400} height={960} fill={c as string} />
      <path d={`M${(x as number) - 20} ${430 + (i % 2) * 60} H${(x as number) + 420}`} strokeWidth={22} />
      {W(2, (k) => <g key={k}><rect x={(x as number) + 50 + k * 180} y={560 + (i % 2) * 60} width={120} height={180} rx={10} fill="#FFFDF5" />
        <rect x={(x as number) + 50 + k * 180} y={820 + (i % 2) * 60} width={120} height={180} rx={10} fill="#FFFDF5" /></g>)}
      <rect x={(x as number) + 130} y={1120} width={140} height={260} rx={70} fill="#6b4024" />
    </g>)}
    <Pedras y={1380} />
  </Bg>
);

/* ---------------- peças de mão e cartões ---------------- */
export const Saco: React.FC = () => (
  <g transform="translate(0 -40)"><path d="M-60 60 Q-80 -30 -20 -50 H20 Q80 -30 60 60 Z" fill="#C08A54" stroke={INK} strokeWidth={7} />
    <path d="M-24 -50 L-10 -80 H10 L24 -50" fill="#A8703F" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={10} r={26} fill="#FFD84D" stroke={INK} strokeWidth={5} /><text x={0} y={22} fontSize={34} textAnchor="middle" fontWeight={900}>$</text></g>
);
const NotaMao: React.FC = () => (
  <g transform="translate(0 -70)"><rect x={-70} y={-36} width={140} height={72} rx={6} fill="#F4EFE4" stroke={INK} strokeWidth={6} />
    <Tx x={0} y={-2} s={20} fill="#6b4024">1.000</Tx><Tx x={0} y={22} s={16} fill="#6b4024">RÉIS</Tx></g>
);
const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#6FB8FF" />
  </g>
);
const Balao: React.FC<{txt: string; col?: string; s?: number}> = ({txt, col = '#1E120B', s = 46}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: `900 ${s}px InterD`, color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
export const Tag: React.FC<{txt: string; col?: string}> = ({txt, col = '#FFD84D'}) => (
  <div style={{background: 'rgba(20,10,30,0.86)', border: `5px solid ${col}`, borderRadius: 40, padding: '6px 20px', font: '900 36px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
/* coroa e cartola por cima da cabeça */
export const Coroa: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-110 0 L-120 -110 L-60 -50 L0 -140 L60 -50 L120 -110 L110 0 Z" fill="#FFD84D" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    {[-60, 0, 60].map((cx) => <circle key={cx} cx={cx} cy={-26} r={14} fill={cx ? '#E0443A' : '#2f6fd0'} stroke={INK} strokeWidth={5} />)}</g>
);
export const Cartola: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={12}><rect x={-150} y={-20} width={300} height={36} rx={14} fill="#1E1E24" />
    <rect x={-95} y={-230} width={190} height={220} rx={12} fill="#1E1E24" /><rect x={-95} y={-60} width={190} height={34} fill="#7A1F2B" strokeWidth={0} /></g>
);
const Fusao: React.FC<{k: number}> = ({k}) => (
  <svg width={720} height={560} viewBox="0 0 720 560" style={{overflow: 'visible'}}>
    {[['BANCO DO BRASIL', 'DO MAUÁ · 1851'], ['BANCO COMERCIAL', 'DO RIO · 1838']].map(([a, b], i) => {
      const x = i ? 380 - 190 * k : 20 + 190 * k;
      return <g key={a} transform={`translate(${x} 20)`} opacity={k < 1 ? 1 : 0}><rect width={320} height={200} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
        <Tx x={160} y={90} s={30} fill="#1E3A8A">{a}</Tx><Tx x={160} y={140} s={24} fill="#7A6A5A">{b}</Tx></g>;
    })}
    {k < 1 && <Tx x={360} y={140} s={90} fill="#FFE11A">+</Tx>}
    {k >= 1 && <g transform="translate(110 20)"><rect width={500} height={220} rx={24} fill="#FFE11A" stroke={INK} strokeWidth={10} />
      <Tx x={250} y={100} s={50} fill="#1E3A8A">BANCO DO BRASIL</Tx><Tx x={250} y={170} s={32} fill={G}>O DE HOJE ✓</Tx></g>}
  </svg>
);
const Bancos3: React.FC<{n: number}> = ({n}) => (
  <svg width={760} height={420} viewBox="0 0 760 420" style={{overflow: 'visible'}}>
    {['BANCO A', 'BANCO B', 'BANCO C'].map((b, i) => <g key={b} transform={`translate(${20 + i * 250} 20)`} opacity={i < n ? 1 : 0.15}>
      <rect width={220} height={300} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
      <path d="M20 90 L110 30 L200 90 Z" fill="#1E3A8A" stroke={INK} strokeWidth={6} />
      <Tx x={110} y={150} s={34} fill="#1E3A8A">{b}</Tx>
      {W(3, (k) => <circle key={k} cx={60 + k * 50} cy={230} r={22} fill="#FFD84D" stroke={INK} strokeWidth={5} />)}
    </g>)}
    {n >= 3 && <Tx x={380} y={400} s={40} fill={G}>✓ DIVIDIDO</Tx>}
  </svg>
);

const SHOCK: Pose = {L: [110, -40], R: [110, -40]};
const HOLD: Pose = {L: [8, 0], R: [40, -110]};
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const POINT: Pose = {L: [8, 0], R: [150, 15]};
const POINTL: Pose = {L: [150, 15], R: [8, 0]};
const CHEER: Pose = {L: [165, 20], R: [165, 20]};
const WAVE = (t: number): Pose => ({L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25 + Math.sin(t * 9) * 10]});
type Pill = {i: string; t: string; c: string; a: number};
type Place = 'fachada' | 'porto' | 'palacio' | 'banco' | 'rua' | 'hoje';
type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; hold?: React.ReactNode; walk?: number | null; dy: number; look: number};
export const STORY = new Set(Array.from({length: 21}, (_, i) => `s${i + 1}`));

export const BancoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const place: Place = ((sc as any)?.bg?.[0]?.at !== undefined ? (sc as any).bg[0].kind : 'fachada') as Place;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  const nOf = (ks: string[]) => ks.filter((k) => after(k)).length;
  const Y = 1490;
  const mk = (xx: number, s = 0.6): Who => ({show: false, x: xx, y: Y, s, expr: 'neutral', pose: POSES.down, dy: 0, look: 0, walk: null});
  const C: Record<string, Who> = {rei: mk(540), nobre: mk(820), p1: mk(220), p2: mk(520), p3: mk(840), caixa: mk(820), maua: mk(540), mod: mk(700), bento: mk(330)};
  const on = (k: string, o: Partial<Who> = {}) => { C[k] = {...C[k], show: true, ...o}; };
  const set = (k: string, o: Partial<Who>) => { C[k] = {...C[k], ...o}; };
  const walkIn = (k: string, from: number, to: number, at: number, dur = 20) => {
    const wk = Math.min(1, Math.max(0, (f - at) / dur));
    C[k] = {...C[k], show: f >= at, x: interpolate(wk, [0, 1], [from, to], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - at) / 9 : null, pose: wk < 1 ? POSES.walk : C[k].pose};
  };
  let ui: React.ReactNode = null, tag: React.ReactNode = null, stamp: React.ReactNode = null;
  let pill: Pill = {i: '🏦', t: 'O 1º BANCO DO BRASIL QUEBROU', c: '#FF4D5A', a: 0};
  let focus: string[] = ['rei'];
  let crack = 0, fechado = 0, tarde = false, vazio = false;
  const P1 = (i: string, tt: string, cc: string, a: number) => { pill = {i, t: tt, c: cc, a}; };
  const big = (txt: string, at: number, col?: string, y = 660) => f >= at && f < at + 40 ? <Abs x={540} y={y}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
  const card = (node: React.ReactNode, at = s0, s = 0.8, xx = 540, yy = 640) => <Abs x={xx} y={yy} s={pop(f, at) * s * 1.2}>{node}</Abs>;
  const balao = (txt: string, at: number, xx = 540, yy = 760, col?: string) => <Abs x={xx} y={yy} s={pop(f, at)}><Balao txt={txt} col={col} /></Abs>;
  const povo = (expr = 'shock', pose: Pose = SHOCK) => { on('p1', {x: 200, expr, pose, look: 0.4}); on('p2', {x: 880, expr, pose, look: -0.4}); };

  switch (id) {
    case 's1': case 's21': {
      const qa = id === 's1' ? c.quebrou : (c.queb !== undefined ? c.queb + 18 : 1e9);
      crack = f >= qa ? 0.35 + 0.65 * Math.min(1, (f - qa) / 8) : id === 's1' ? 0.35 : 0;
      povo(f >= qa || id === 's1' ? 'shock' : 'neutral', f >= qa || id === 's1' ? SHOCK : POSES.down);
      set('p1', {dy: hop(f, qa, 26)}); set('p2', {dy: hop(f, qa + 2, 26)});
      focus = ['p1', 'p2'];
      if (id === 's1') {
        P1('🏦', 'O 1º BANCO DO BRASIL…', '#FFFFFF', 0);
        if (after('quebrou')) { P1('💥', 'QUEBROU!', '#FF4D5A', c.quebrou); stamp = big('QUEBROU!', c.quebrou, RED); }
        if (after('rei')) { walkIn('rei', 540, 540, c.rei, 1); set('rei', {expr: 'smug', pose: HOLD, hold: <Saco />, look: 0.3}); P1('💰', 'E QUEM LEVOU O DINHEIRO…', '#FFD84D', c.rei); focus = ['rei'];
          const wk = Math.min(1, (f - c.rei) / 18); set('rei', {y: Y - 40 + 40 * wk, s: 0.5 + 0.12 * wk}); }
        if (after('rei2')) { P1('👑', 'FOI O PRÓPRIO REI', '#FFD84D', c.rei2); tag = <Abs x={540} y={820} s={pop(f, c.rei2)}><Tag txt="DOM JOÃO" /></Abs>; }
      } else {
        P1('🔁', 'EM 1808, TUDO COMEÇOU ASSIM…', '#FFFFFF', s0); stamp = big('1808', s0, '#6b4024');
        if (f >= qa) P1('💥', 'O 1º BANCO DO BRASIL QUEBROU', '#FF4D5A', qa);
      }
      break;
    }
    case 's2': case 's3': {
      on('rei', {x: 470, expr: 'worried', look: 0.3}); on('nobre', {x: 780, expr: 'worried', look: -0.3});
      focus = ['rei', 'nobre'];
      if (id === 's2') { P1('⛵', '1808', '#FFFFFF', s0); stamp = big('1808', s0, '#6b4024'); walkIn('rei', 1300, 470, s0, 24); walkIn('nobre', 1500, 780, s0 + 4, 24); }
      else {
        P1('👑', 'A FAMÍLIA REAL…', '#FFD84D', s0);
        if (after('napo')) { P1('🏃', 'FUGINDO DE NAPOLEÃO', '#FF4D5A', c.napo); tag = balao('FOGE QUE O NAPOLEÃO VEM! 😱', c.napo, 540, 760); set('rei', {expr: 'shock', pose: SHOCK}); }
        if (after('rio')) { P1('🌴', 'E CHEGA AO RIO DE JANEIRO', '#5DFF8A', c.rio); tag = null; set('rei', {expr: 'happy', pose: WAVE(t)}); set('nobre', {expr: 'smile'});
          on('p1', {x: 160, s: 0.52, expr: 'happy', pose: CHEER, look: 0.5}); on('p3', {x: 930, s: 0.52, expr: 'happy', pose: CHEER, look: -0.5}); }
      }
      break;
    }
    case 's4': {
      on('rei', {x: 540, expr: 'worried', pose: POSES.shrug});
      P1('🪙', 'DOM JOÃO PRECISAVA DE DINHEIRO', '#FFD84D', s0);
      ui = card(<Valor v="0 RÉIS" sub="COFRES DA CORTE" col={RED} w={560} />, s0 + 6, 1.0);
      if (after('corte')) { P1('🍷', 'PRA SUSTENTAR A CORTE', '#FF4D5A', c.corte); on('nobre', {x: 220, expr: 'angry', pose: POINT, look: 0.5}); on('p3', {x: 870, expr: 'angry', pose: POINTL, look: -0.5});
        set('rei', {expr: 'shock', pose: SHOCK}); focus = ['rei', 'nobre']; }
      break;
    }
    case 's5': case 's6': case 's8': {
      on('rei', {x: 300, expr: 'smug', look: 0.4}); on('caixa', {x: 800, expr: 'smile', look: -0.4});
      focus = ['rei', 'caixa'];
      if (id === 's5') { P1('📜', 'EM OUTUBRO, ELE CRIA…', '#FFFFFF', s0);
        ui = card(<Papel title="ALVARÁ · 12/10/1808" lines={['DOM JOÃO CRIA O', 'BANCO DO BRASIL', 'O 1º DO PAÍS']} hi={after('prim') ? 2 : after('banco') ? 1 : 0} color="#6b4024" />, s0, 0.85);
        if (after('banco')) { P1('🏦', 'O BANCO DO BRASIL', '#FFD84D', c.banco); set('rei', {pose: CHEER, expr: 'happy'}); }
        if (after('prim')) P1('🥇', 'O PRIMEIRO BANCO DO PAÍS', '#5DFF8A', c.prim); }
      if (id === 's6') { P1('🖨️', 'O BANCO IMPRIMIA DINHEIRO', '#FFFFFF', s0);
        tag = <>{W(6, (i) => { const k = ((f - s0) / 30 + r(i)) % 1; return <div key={i} style={{position: 'absolute', left: 120 + r(i + 2) * 300 + k * 120, top: 700 - k * 260}}>
          <svg width={150} height={80} style={{overflow: 'visible'}}><g transform="translate(75 110)"><NotaMao /></g></svg></div>; })}</>;
        if (after('emp')) { P1('🤝', 'E EMPRESTAVA PRO GOVERNO', '#FFD84D', c.emp); set('caixa', {pose: POINTL, expr: 'smile'}); set('rei', {pose: HOLD, hold: <NotaMao />, expr: 'happy'}); }
        if (after('nao')) { P1('🙅', 'E O GOVERNO NÃO DEVOLVIA', '#FF4D5A', c.nao); tag = balao('DEPOIS EU PAGO… 😏', c.nao, 330, 760); set('caixa', {expr: 'worried', pose: POSES.shrug}); set('rei', {expr: 'smug'}); } }
      if (id === 's8') { vazio = true; C.rei.show = false; set('caixa', {x: 540, expr: 'shock', pose: SHOCK, dy: hop(f, s0 + 3, 26)}); focus = ['caixa'];
        P1('📄', 'O BANCO FICOU SÓ COM PAPEL', '#FF4D5A', s0);
        ui = card(<Folha title="COFRE DO BANCO" big="SÓ PAPEL 📄" sub="CADÊ O OURO?" color={RED} />, s0 + 6, 0.85, 540, 560); }
      break;
    }
    case 's7': {
      tarde = true;
      on('rei', {x: 540, expr: 'smug', pose: HOLD, hold: <Saco />, look: 0.4});
      walkIn('rei', 200, 700, s0, 50);
      if (f >= s0 + 50) set('rei', {pose: HOLD, hold: <Saco />});
      else set('rei', {hold: <Saco />, pose: HOLD});
      P1('📆', '1821', '#FFFFFF', s0); stamp = big('1821', s0, '#6b4024');
      if (after('port')) P1('⛵', 'DOM JOÃO VOLTA PRA PORTUGAL', '#FFFFFF', c.port);
      if (after('ouro')) { P1('💰', 'E LEVA O OURO DOS COFRES', '#FFD84D', c.ouro); ui = card(<Valor v="OURO 💰" sub="LEVADO PRA PORTUGAL" col="#C9762E" w={560} />, c.ouro, 1.0, 540, 600); set('rei', {expr: 'happy'}); }
      break;
    }
    case 's9': {
      const run = (k: string, from: number, to: number, d: number) => { walkIn(k, from, to, s0 + d, 26); };
      run('p1', -150, 200, 0); run('p2', -350, 540, 6); run('p3', 1250, 880, 3);
      P1('🏃', 'TODO MUNDO CORREU PRA SACAR', '#FFD84D', s0);
      tag = <Abs x={540} y={700} s={pop(f, s0 + 10) * 0.9}><Balao txt="QUERO MEU DINHEIRO! 💸" s={44} /></Abs>;
      focus = ['p2', 'p1', 'p3'];
      if (after('nao')) { P1('🚫', 'NÃO TINHA', '#FF4D5A', c.nao); stamp = big('NÃO TINHA!', c.nao, RED); tag = null;
        ['p1', 'p2', 'p3'].forEach((k, i) => set(k, {expr: 'shock', pose: SHOCK, dy: hop(f, c.nao + i * 2, 28), walk: null})); }
      break;
    }
    case 's10': {
      fechado = after('fechou') ? Math.min(1, (f - c.fechou) / 14) : 0.0;
      crack = 1;
      povo('sad', POSES.down);
      P1('📆', '1829', '#FFFFFF', s0); stamp = big('1829', s0, '#6b4024');
      if (after('fechou')) P1('🔒', 'O 1º BANCO DO BRASIL FECHOU', '#FF4D5A', c.fechou);
      focus = ['p1', 'p2'];
      break;
    }
    case 's11': {
      P1('📆', '22 ANOS DEPOIS…', '#FFFFFF', s0); stamp = big('1851', s0, '#6b4024');
      if (after('maua')) { walkIn('maua', 1300, 540, c.maua, 22); set('maua', {expr: 'smug', look: 0}); if (f >= c.maua + 22) set('maua', {pose: POSES.hips});
        P1('🎩', 'IRINEU EVANGELISTA', '#FFD84D', c.maua);
        tag = <Abs x={540} y={820} s={pop(f, c.maua + 22)}><Tag txt="FUTURO BARÃO DE MAUÁ" /></Abs>; focus = ['maua']; }
      if (after('novo')) { P1('🏦', 'UM NOVO BANCO COM O MESMO NOME', '#5DFF8A', c.novo); tag = null; set('maua', {pose: CHEER, expr: 'happy'});
        ui = card(<Valor v="BANCO DO BRASIL" sub="NOVO · 1851" w={600} />, c.novo, 0.9, 540, 620); }
      break;
    }
    case 's12': {
      on('maua', {x: 300, expr: 'smile', look: 0.4}); on('bento', {x: 800, expr: 'smile', look: -0.4, show: false});
      P1('📆', '1853', '#FFFFFF', s0); stamp = big('1853', s0, '#6b4024');
      const k = after('hoje') ? 1 : after('junt') ? Math.min(0.99, (f - c.junt) / 20) : 0;
      if (after('junt')) { P1('🤝', 'SE JUNTOU COM OUTRO BANCO', '#FFD84D', c.junt); ui = card(<Fusao k={k} />, c.junt, 1.0, 540, 620); }
      if (after('hoje')) { P1('🏦', 'O BANCO DO BRASIL DE HOJE', '#5DFF8A', c.hoje); set('maua', {pose: CHEER, expr: 'happy'}); }
      focus = ['maua'];
      break;
    }
    case 's13': {
      on('mod', {x: 540, expr: 'shock', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, s0 + 9, 26)});
      P1('😨', 'E SE O SEU BANCO QUEBRAR HOJE?', '#FF4D5A', s0);
      ui = <Abs x={540} y={640} s={pop(f, s0 + 4)}><div style={{font: '900 220px/1 Inter', color: '#FFE11A', WebkitTextStroke: '20px #1A0E06', paintOrder: 'stroke fill'}}>?</div></Abs>;
      focus = ['mod'];
      break;
    }
    case 's14': case 's15': case 's16': case 's17': case 's18': case 's19': {
      on('mod', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 330, expr: 'smile', pose: POINT, look: 0.4});
      focus = ['bento', 'mod'];
      if (id === 's14') { walkIn('bento', -200, 330, s0, 18); if (f >= s0 + 18) set('bento', {pose: {L: [8, 0], R: [95, -95]}}); P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0); }
      if (id === 's15') { P1('🛡️', 'HOJE EXISTE O FGC', '#5DFF8A', s0);
        ui = card(<Valor v="FGC 🛡️" sub={after('fgc') ? 'FUNDO GARANTIDOR DE CRÉDITOS' : 'HOJE EXISTE'} w={600} />, s0, 0.95);
        if (after('fgc')) P1('🛡️', 'FUNDO GARANTIDOR DE CRÉDITOS', '#5DFF8A', c.fgc); }
      if (id === 's16') { const m = after('milhao');
        P1(m ? '🔁' : '💵', m ? 'LIMITE: R$ 1 MILHÃO A CADA 4 ANOS' : 'ATÉ R$ 250 MIL POR CPF', '#5DFF8A', m ? c.milhao : after('cpf') ? c.cpf : s0);
        ui = card(m ? <Valor v="R$ 1 MILHÃO" sub="LIMITE A CADA 4 ANOS" w={600} /> : <Valor v="R$ 250 MIL" sub="POR CPF · EM CADA INSTITUIÇÃO" w={600} />, m ? c.milhao : s0, 0.95);
        if (after('cpf')) set('mod', {expr: 'happy', pose: CHEER}); }
      if (id === 's17') { const n = 1 + nOf(['poup', 'cdb']); set('mod', {expr: 'smile'});
        P1('✅', ['VALE PRA CONTA', 'POUPANÇA', 'E CDB'][n - 1], '#5DFF8A', [s0, c.poup, c.cdb][n - 1]);
        ui = card(<R.Checklist items={['CONTA', 'POUPANÇA', 'CDB']} n={n} />, s0, 0.9); }
      if (id === 's18') { P1('📰', 'E NÃO É COISA DO PASSADO', '#FFFFFF', s0);
        if (after('ano')) { P1('📆', 'SÓ EM 2026…', '#FFD84D', c.ano); stamp = big('2026', c.ano, '#1E3A8A'); }
        if (after('queb')) { P1('🏦', 'BANCOS QUEBRARAM E O FGC PAGOU', '#FF4D5A', c.queb); set('mod', {expr: 'shock', pose: SHOCK});
          ui = card(<Folha title="2026" big="BANCOS LIQUIDADOS" sub="O FGC DEVOLVEU O DINHEIRO" color={RED} />, c.queb, 0.85); } }
      if (id === 's19') { const n = Math.min(3, 1 + Math.floor((f - s0) / 12)); set('mod', {expr: 'happy', pose: POSES.hips});
        P1('🧺', 'NÃO DEIXA TUDO NUM BANCO SÓ', '#5DFF8A', s0); ui = card(<Bancos3 n={n} />, s0, 0.95); }
      break;
    }
    case 's20': {
      on('bento', {x: 540, expr: 'smile', pose: after('manda') ? WAVE(t) : POSES.pointDown});
      focus = ['bento'];
      P1(after('manda') ? '📲' : after('coment') ? '💬' : '🤔', after('manda') ? 'MANDA PRA QUEM GUARDA TUDO NUM BANCO' : after('coment') ? 'COMENTA AÍ!' : 'VOCÊ SABIA DESSA?', '#FFD84D',
        after('manda') ? c.manda : after('coment') ? c.coment : s0);
      ui = <>
        {!after('manda') && <Abs x={540} y={620} s={pop(f, after('coment') ? c.coment : s0)}>{after('coment') ? <P.Comment w={420} lines={2} /> : <Valor v="SABIA? 🤔" sub="O 1º BANCO QUEBROU" w={560} />}</Abs>}
        {after('manda') && <Abs x={540} y={620} s={pop(f, c.manda) * (1 + 0.06 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>}
      </>;
      break;
    }
  }

  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  let si = 0; shots.forEach((s: any, i: number) => { if (Math.round(s.at * FPS) <= f) si = i; });
  const vis = focus.filter((k) => C[k]?.show);
  const fp = C[vis.length ? vis[si % vis.length] : 'rei'];
  const cam = camera(f, shots, sc?.punch ?? [], {x: fp.x, y: fp.y - fp.dy - fp.s * 740}, 1.12);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const talkB = /^s(1[5-9]|20)$/.test(id) && speaking ? 0.85 : 0;
  const SPEC: Record<string, Spec> = {rei: REI, nobre: NOBRE, p1: POVO1, p2: POVO2, p3: POVO3, caixa: CAIXA1808, maua: MAUA, mod: MODERNO, bento: BENTO};
  const order = ['caixa', 'nobre', 'p3', 'p1', 'p2', 'maua', 'mod', 'rei', 'bento'];
  const bg = place === 'porto' ? <Porto t={t} tarde={tarde} /> : place === 'palacio' ? <Palacio t={t} /> : place === 'banco' ? <Dentro t={t} vazio={vazio} />
    : place === 'rua' ? <Rua t={t} /> : place === 'hoje' ? <Balcao kind="banco" t={t} /> : <Fachada t={t} crack={crack} fechado={fechado} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <Svg>
          {order.filter((k) => C[k].show).map((k) => { const w = C[k]; const hy = w.y - w.dy - w.s * 900;
            return <g key={k}>
              <Person P={SPEC[k]} x={w.x} y={w.y - w.dy} s={w.s} t={t} expr={w.expr} pose={w.pose} look={w.look} walk={w.walk ?? null} holdR={w.hold ?? undefined} talk={k === 'bento' ? talkB : 0} />
              {k === 'rei' && <Coroa x={w.x + w.look * 10} y={hy} s={w.s * 0.62} />}
              {k === 'maua' && <Cartola x={w.x + w.look * 10} y={hy + 20 * w.s} s={w.s * 0.62} />}
            </g>; })}
        </Svg>
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      {stamp}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
