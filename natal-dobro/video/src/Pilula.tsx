import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, ELA, TECNICO, DIRETOR, JUIZ, FARMA, LIA, CARLA, BENTO, POSES, Pose, Spec} from './Person';
import {Pilula as Pill} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {DiaStamp, Folha} from './mprops';
import {Valor} from './jprops';
import {camera, cutFlash} from './camera';

/* EP "A pílula de farinha" — a história em cenas, frase a frase.
   Banheiro (a pílula de todo dia / o teste), farmácia (1998 / hoje), laboratório com a máquina embaladora,
   posto de saúde, tribunal. O Dr. Bento entra na parte da lei. Tudo reto (0°). */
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
const Piso: React.FC<{y: number; a: string; b: string}> = ({y, a, b}) => <>
  <rect x={-60} y={y} width={1200} height={1920 - y} fill={a} />
  {W(10, (i) => W(6, (j) => (i + j) % 2 ? <rect key={`${i}-${j}`} x={-60 + i * 130} y={y + j * 100} width={130} height={100} fill={b} /> : null))}
</>;

/* ---------------- BANHEIRO ---------------- */
export const Banheiro: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#CFE6EE" />
    {W(10, (i) => W(14, (j) => <rect key={`${i}${j}`} x={-60 + i * 120} y={j * 100} width={120} height={100} fill="none" stroke="#B4D2DE" strokeWidth={4} />))}
    {/* espelho */}
    <rect x={300} y={300} width={480} height={500} rx={30} fill="#E8F6FB" stroke={INK} strokeWidth={10} />
    <path d="M360 380 l80 -50 M380 460 l140 -90" stroke="#fff" strokeWidth={16} strokeLinecap="round" />
    {/* calendário: todo dia riscado */}
    <rect x={850} y={330} width={200} height={230} rx={12} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
    <rect x={850} y={330} width={200} height={50} rx={8} fill={RED} stroke={INK} strokeWidth={7} />
    {W(12, (i) => <path key={i} d={`M${872 + (i % 4) * 44} ${404 + Math.floor(i / 4) * 50} l26 26 m0 -26 l-26 26`} stroke={RED} strokeWidth={5} />)}
    {/* toalha */}
    <rect x={20} y={420} width={200} height={20} rx={10} fill="#8C949C" stroke={INK} strokeWidth={6} />
    <rect x={40} y={430} width={160} height={300} rx={14} fill="#E36A8E" stroke={INK} strokeWidth={7} />
    {/* pia */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={260} y={980} width={560} height={60} rx={14} fill="#FFFFFF" />
      <rect x={290} y={1040} width={500} height={360} fill="#C08A54" />
      <rect x={330} y={1080} width={190} height={280} rx={10} fill="#D9A06A" /><rect x={560} y={1080} width={190} height={280} rx={10} fill="#D9A06A" />
      <rect x={520} y={900} width={40} height={84} rx={8} fill="#B8C0C8" />
      <rect x={640} y={900} width={70} height={84} rx={10} fill="#6FB8FF" />
    </g>
    <Piso y={1400} a="#E8EEF2" b="#D4DEE6" />
  </Bg>
);

/* ---------------- FARMÁCIA (1998 / hoje) ---------------- */
export const Farmacia: React.FC<{t: number; hoje?: boolean}> = ({t, hoje}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill={hoje ? '#F2F6F8' : '#F4EBD8'} />
    <rect x={-60} y={150} width={1200} height={140} fill={hoje ? '#2c9877' : '#209869'} stroke={INK} strokeWidth={8} />
    <g transform="translate(140 220)"><rect x={-40} y={-14} width={80} height={28} fill="#fff" /><rect x={-14} y={-40} width={28} height={80} fill="#fff" /></g>
    <Tx x={570} y={246} s={64} fill="#fff">{hoje ? 'DROGARIA 24H' : 'FARMÁCIA'}</Tx>
    {W(2, (side) => <g key={side} transform={`translate(${side ? 640 : 20} 360)`} stroke={INK} strokeWidth={7}>
      <rect x={0} y={0} width={400} height={640} fill="#E8DCC6" />
      {W(4, (j) => <g key={j}><rect x={0} y={150 + j * 150} width={400} height={18} fill="#8A5A2E" />
        {W(6, (k) => <rect key={k} x={18 + k * 63} y={68 + j * 150} width={50} height={82} rx={5} fill={['#E0443A', '#6FB8FF', '#FFD84D', '#9FD8C2', '#F4B8C8', '#FFFFFF'][(k + j * 2 + side) % 6]} strokeWidth={4} />)}</g>)}
    </g>)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={-60} y={1100} width={1200} height={40} fill={hoje ? '#B8C0C8' : '#8A5A2E'} />
      <rect x={-60} y={1140} width={1200} height={260} fill={hoje ? '#DDE4EA' : '#C08A54'} />
    </g>
    <Piso y={1400} a={hoje ? '#E0E6EA' : '#D9C8A8'} b={hoje ? '#D0D8DE' : '#CBB894'} />
  </Bg>
);

/* ---------------- LABORATÓRIO: máquina embaladora ---------------- */
export const Fabrica: React.FC<{t: number; run?: boolean}> = ({t, run = true}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#DCE3E8" />
    <rect x={-60} y={150} width={1200} height={130} fill="#3A4A6A" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={238} s={52} fill="#FFE11A">🧪 LABORATÓRIO · LINHA DE TESTE</Tx>
    <g stroke={INK} strokeWidth={9}>
      <rect x={480} y={420} width={540} height={640} rx={20} fill="#8C949C" />
      <rect x={530} y={470} width={260} height={200} rx={12} fill="#2A2A30" />
      <rect x={820} y={480} width={160} height={70} rx={10} fill="#5A6070" />
      {W(3, (i) => <circle key={i} cx={850 + i * 50} cy={610} r={18} fill={run && Math.floor(t * 4 + i) % 3 === 0 ? '#5DFF8A' : '#3A5A3A'} />)}
      <rect x={560} y={760} width={420} height={200} rx={12} fill="#B8C0C8" />
    </g>
    <Tx x={660} y={580} s={34} fill="#5DFF8A">{run ? 'TESTE ▶' : 'PARADA'}</Tx>
    <Tx x={770} y={880} s={40} fill={INK}>EMBALADORA</Tx>
    {/* esteira */}
    <rect x={-60} y={1060} width={1200} height={60} fill="#3A3A40" stroke={INK} strokeWidth={9} />
    {W(12, (i) => { const x = ((i * 110 + (run ? t * 160 : 0)) % 1320) - 100; return <g key={i} transform={`translate(${x} 1036)`}>
      <rect x={-40} y={-16} width={80} height={36} rx={6} fill="#E8EEF2" stroke={INK} strokeWidth={5} />
      {W(3, (k) => <circle key={k} cx={-22 + k * 22} cy={2} r={7} fill="#fff" stroke="#8C949C" strokeWidth={3} />)}</g>; })}
    <rect x={-60} y={1120} width={1200} height={280} fill="#C8D0D8" stroke={INK} strokeWidth={8} />
    {/* lixeira */}
    <g stroke={INK} strokeWidth={8}><rect x={60} y={1180} width={170} height={210} rx={14} fill="#5A6070" /><rect x={40} y={1160} width={210} height={34} rx={10} fill="#3A3A40" /></g>
    <Piso y={1400} a="#C8D0D8" b="#BCC4CC" />
  </Bg>
);

/* ---------------- POSTO DE SAÚDE ---------------- */
export const Clinica: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#D8EEDC" />
    <rect x={-60} y={150} width={1200} height={130} fill="#2f6fd0" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={238} s={58} fill="#fff">🏥 POSTO DE SAÚDE</Tx>
    <rect x={380} y={380} width={320} height={260} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
    <text x={540} y={540} fontSize={130} textAnchor="middle">🤰</text>
    <rect x={-60} y={980} width={1200} height={30} fill="#9FD8C2" stroke={INK} strokeWidth={6} />
    {W(6, (i) => <g key={i} stroke={INK} strokeWidth={7}><rect x={-20 + i * 190} y={1110} width={150} height={40} rx={8} fill="#2f6fd0" />
      <rect x={-20 + i * 190} y={1010} width={150} height={100} rx={10} fill="#6FB8FF" /><rect x={-4 + i * 190} y={1150} width={14} height={240} fill="#3A3A40" /><rect x={100 + i * 190} y={1150} width={14} height={240} fill="#3A3A40" /></g>)}
    <Piso y={1400} a="#E8EEF2" b="#DCE4EA" />
  </Bg>
);

/* ---------------- TRIBUNAL ---------------- */
export const Tribunal: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#8A5A2E" />
    {W(7, (i) => <rect key={i} x={-60 + i * 180} y={0} width={170} height={1400} fill="#9A6A3A" stroke="#6b4024" strokeWidth={6} />)}
    <circle cx={540} cy={420} r={130} fill="#FFD84D" stroke={INK} strokeWidth={10} />
    <text x={540} y={475} fontSize={150} textAnchor="middle">⚖️</text>
    <g stroke={INK} strokeWidth={10}>
      <rect x={140} y={760} width={800} height={70} fill="#5A3418" />
      <rect x={170} y={830} width={740} height={570} fill="#6b4024" />
      <rect x={380} y={900} width={320} height={110} rx={10} fill="#8A5A2E" />
    </g>
    <Tx x={540} y={972} s={44} fill="#FFD84D">JUSTIÇA</Tx>
    <Piso y={1400} a="#5A3418" b="#4A2A12" />
  </Bg>
);

/* ---------------- peças de mão e cartões ---------------- */
const CartelaMao: React.FC = () => (
  <g transform="translate(0 -70)"><rect x={-60} y={-36} width={120} height={72} rx={10} fill="#E8EEF2" stroke={INK} strokeWidth={6} />
    {W(8, (i) => <circle key={i} cx={-42 + (i % 4) * 28} cy={-14 + Math.floor(i / 4) * 28} r={9} fill="#fff" stroke="#8C949C" strokeWidth={3} />)}</g>
);
export const TesteMao: React.FC<{pos?: boolean}> = ({pos = true}) => (
  <g transform="translate(0 -80)"><rect x={-20} y={-70} width={40} height={140} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-12} y={-40} width={24} height={50} rx={4} fill="#F4F1EA" stroke={INK} strokeWidth={3} />
    <path d="M-8 -28 H8" stroke={RED} strokeWidth={5} />{pos && <path d="M-8 -6 H8" stroke={RED} strokeWidth={5} />}</g>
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
/* cartela grande (cartão) */
export const Cartela: React.FC<{label?: string; col?: string; w?: number; farinha?: boolean}> = ({label = 'MICROVLAR', col = '#2f6fd0', w = 300, farinha}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 300 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={288} height={408} rx={24} fill="#E8EEF2" stroke={INK} strokeWidth={9} />
    <rect x={6} y={6} width={288} height={70} rx={20} fill={col} stroke={INK} strokeWidth={9} />
    <Tx x={150} y={54} s={34} fill="#fff" max={260}>{label}</Tx>
    {W(21, (i) => <circle key={i} cx={56 + (i % 3) * 94} cy={112 + Math.floor(i / 3) * 42} r={16} fill={farinha ? '#F7F2E2' : '#FFFFFF'} stroke="#8C949C" strokeWidth={4} />)}
  </svg>
);
const Iguais: React.FC<{k: number}> = ({k}) => (
  <svg width={760} height={560} viewBox="0 0 760 560" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={548} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <g transform="translate(60 40) scale(0.78)"><Cartela /></g>
    <g transform="translate(470 40) scale(0.78)"><Cartela farinha /></g>
    <Tx x={380} y={230} s={110} fill={INK}>=</Tx>
    <Tx x={177} y={420} s={34} fill={G}>VERDADEIRA</Tx>
    <Tx x={587} y={420} s={34} fill={k > 0 ? RED : '#C8C0B0'}>{k > 0 ? 'DE FARINHA' : '???'}</Tx>
    <Tx x={380} y={510} s={36} fill="#7A6A5A">IGUALZINHAS!</Tx>
  </svg>
);

const TesteBig: React.FC = () => (
  <svg width={520} height={560} viewBox="0 0 520 560" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={508} height={548} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={260} y={72} s={40} fill="#7A6A5A">TESTE DE GRAVIDEZ</Tx>
    <rect x={190} y={110} width={140} height={400} rx={60} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
    <rect x={215} y={200} width={90} height={170} rx={12} fill="#F4F1EA" stroke={INK} strokeWidth={6} />
    <path d="M230 245 H290 M230 320 H290" stroke={RED} strokeWidth={16} strokeLinecap="round" />
    <Tx x={260} y={470} s={30} fill={RED}>2 RISCOS</Tx>
  </svg>
);
const SHOCK: Pose = {L: [110, -40], R: [110, -40]};
const HOLD: Pose = {L: [8, 0], R: [40, -110]};
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const POINT: Pose = {L: [8, 0], R: [150, 15]};
const POINTL: Pose = {L: [150, 15], R: [8, 0]};
const CHEER: Pose = {L: [165, 20], R: [165, 20]};
const WAVE = (t: number): Pose => ({L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25 + Math.sin(t * 9) * 10]});
type PillT = {i: string; t: string; c: string; a: number};
type Place = 'banheiro' | 'farmacia' | 'hoje' | 'fabrica' | 'clinica' | 'tribunal';
type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; hold?: React.ReactNode; walk?: number | null; dy: number; look: number};
export const STORY = new Set(Array.from({length: 19}, (_, i) => `p${i + 1}`));

export const PilulaStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 'p1';
  const place: Place = ((sc as any)?.bg?.[0]?.at !== undefined ? (sc as any).bg[0].kind : 'banheiro') as Place;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  const Y = 1490;
  const mk = (xx: number, s = 0.6): Who => ({show: false, x: xx, y: Y, s, expr: 'neutral', pose: POSES.down, dy: 0, look: 0, walk: null});
  const C: Record<string, Who> = {ela: mk(540), tec: mk(760), dir: mk(540), juiz: mk(780), farma: mk(780), m2: mk(200, 0.54), m3: mk(880, 0.54), bento: mk(320)};
  const on = (k: string, o: Partial<Who> = {}) => { C[k] = {...C[k], show: true, ...o}; };
  const set = (k: string, o: Partial<Who>) => { C[k] = {...C[k], ...o}; };
  const walkIn = (k: string, from: number, to: number, at: number, dur = 20) => {
    const wk = Math.min(1, Math.max(0, (f - at) / dur));
    C[k] = {...C[k], show: f >= at, x: interpolate(wk, [0, 1], [from, to], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - at) / 9 : null, pose: wk < 1 ? POSES.walk : C[k].pose};
  };
  let ui: React.ReactNode = null, tag: React.ReactNode = null, stamp: React.ReactNode = null;
  let pill: PillT = {i: '💊', t: 'ELA TOMOU A PÍLULA CERTINHO…', c: '#FFFFFF', a: 0};
  let focus: string[] = ['ela'];
  let run = true;
  const P1 = (i: string, tt: string, cc: string, a: number) => { pill = {i, t: tt, c: cc, a}; };
  const big = (txt: string, at: number, col?: string, y = 660) => f >= at && f < at + 40 ? <Abs x={540} y={y}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
  const card = (node: React.ReactNode, at = s0, s = 0.8, xx = 540, yy = 640) => <Abs x={xx} y={yy} s={pop(f, at) * s * 1.2}>{node}</Abs>;
  const balao = (txt: string, at: number, xx = 540, yy = 760, col?: string) => <Abs x={xx} y={yy} s={pop(f, at)}><Balao txt={txt} col={col} /></Abs>;

  switch (id) {
    case 'p1': case 'p19': {
      const loop = id === 'p19';
      const tomA = loop ? (c.tom ?? 1e9) : 8;
      on('ela', {x: 750, look: -0.4, s: 0.66});
      const grav = after('grav');
      if ((!loop && f < tomA) || grav) ui = <Abs x={320} y={700} s={(f < tomA && !loop ? 1 : pop(f, c.grav)) * 0.82}><TesteBig /></Abs>;
      if (!loop && f < tomA) { set('ela', {expr: 'shock', pose: HOLD, hold: <TesteMao />}); }
      else if (!grav) { set('ela', {expr: 'smile', pose: HOLD, hold: <CartelaMao />}); }
      else { set('ela', {expr: 'shock', pose: HOLD, hold: <TesteMao />, dy: hop(f, c.grav, 30)}); }
      if (loop && !after('tom')) set('ela', {expr: 'neutral', pose: POSES.down, hold: undefined});
      if (!loop) {
        P1('💊', 'ELA TOMOU A PÍLULA CERTINHO…', '#FFFFFF', 0);
        if (after('tom')) P1('📅', 'TODO DIA', '#5DFF8A', c.tom);
        if (grav) { P1('🤰', 'E ENGRAVIDOU', '#FF4D5A', c.grav); stamp = big('GRÁVIDA!', c.grav, RED, 640); }
        if (after('far')) { P1('🌾', 'A PÍLULA ERA DE FARINHA', '#FF4D5A', c.far); ui = card(<Cartela label="DE FARINHA?!" col={RED} farinha />, c.far, 0.8, 320, 700); stamp = big('FARINHA!', c.far + 4, RED, 640); }
      } else {
        P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
        if (after('tom')) P1('💊', 'ELA TOMOU A PÍLULA CERTINHO…', '#FFFFFF', c.tom);
        if (grav) { P1('🤰', 'E ENGRAVIDOU', '#FF4D5A', c.grav); stamp = big('GRÁVIDA!', c.grav, RED, 640); }
      }
      break;
    }
    case 'p2': case 'p6': case 'p7': {
      on('farma', {x: 780, expr: 'smile', pose: POINTL, look: -0.4}); focus = ['farma'];
      if (id === 'p2') { P1('📆', '1998', '#FFFFFF', s0); stamp = big('1998', s0, '#6b4024');
        if (after('micro')) { P1('💊', 'UM DOS MAIS USADOS DO BRASIL', '#5DFF8A', c.micro); ui = card(<Cartela />, c.micro, 0.8); set('farma', {pose: HOLD, hold: <CartelaMao />, expr: 'happy'}); } }
      if (id === 'p6') { P1('🚚', 'AS CARTELAS DE TESTE…', '#FFD84D', s0); set('farma', {expr: 'smile', pose: HOLD, hold: <CartelaMao />});
        if (after('farm')) { P1('🏪', 'FORAM PARAR NAS FARMÁCIAS', '#FF4D5A', c.farm); ui = card(<Cartela farinha />, c.farm, 0.8); stamp = big('NAS FARMÁCIAS!', c.farm + 8, RED, 1000); } }
      if (id === 'p7') { on('ela', {x: 300, expr: 'smile', look: 0.4, pose: HOLD, hold: <CartelaMao />}); focus = ['ela', 'farma'];
        P1('🙈', 'E NINGUÉM PERCEBIA', '#FFFFFF', s0);
        if (after('igual')) { P1('👯', 'A CARTELA ERA IGUALZINHA', '#FFD84D', c.igual); ui = card(<Iguais k={f >= c.igual + 20 ? 1 : 0} />, c.igual, 0.75); } }
      break;
    }
    case 'p3': case 'p4': case 'p5': case 'p9': {
      on('tec', {x: 360, expr: 'smile', look: 0.4}); focus = ['tec'];
      if (id === 'p3') { P1('🧪', 'O LABORATÓRIO QUERIA TESTAR…', '#FFFFFF', s0); walkIn('tec', -200, 360, s0, 18);
        if (after('maq')) { P1('⚙️', 'UMA MÁQUINA NOVA DE EMBALAR', '#FFD84D', c.maq); set('tec', {pose: POINT, expr: 'happy'}); tag = balao('BORA TESTAR! ⚙️', c.maq, 360, 760); } }
      if (id === 'p4') { P1('💊', 'COMPRIMIDOS DE MENTIRA', '#FFD84D', s0); set('tec', {pose: HOLD, hold: <CartelaMao />, expr: 'smug'});
        ui = card(<Cartela label="LOTE TESTE" col="#8C949C" farinha />, s0, 0.8);
        if (after('farinha')) { P1('🌾', 'SÓ DE FARINHA', '#FF4D5A', c.farinha); stamp = big('SÓ FARINHA!', c.farinha, RED, 660); } }
      if (id === 'p5') { set('tec', {x: 380, pose: POINTL, expr: 'smile', look: -0.4}); P1('🗑️', 'ERA PRA JOGAR FORA', '#FFFFFF', s0); run = false;
        tag = balao('PRO LIXO! 🗑️', s0 + 4, 300, 760); }
      if (id === 'p9') { C.tec.show = false; on('dir', {x: 540, expr: 'smug', pose: POSES.shrug, look: 0}); focus = ['dir']; run = false;
        P1('🎤', 'O LABORATÓRIO DISSE…', '#FFFFFF', s0);
        if (after('roub')) { P1('🦹', '"AS CARTELAS FORAM ROUBADAS"', '#FFD84D', c.roub); tag = balao('FORAM ROUBADAS! 🦹', c.roub, 540, 720); }
        if (after('colou')) { P1('🙅', 'NÃO COLOU', '#FF4D5A', c.colou); tag = null; stamp = big('NÃO COLOU!', c.colou, RED); set('dir', {expr: 'shock', pose: SHOCK, dy: hop(f, c.colou, 26)}); } }
      break;
    }
    case 'p8': {
      on('ela', {x: 540, expr: 'worried', look: 0}); on('m2', {x: 200, expr: 'worried', look: 0.5}); on('m3', {x: 880, expr: 'worried', look: -0.5});
      focus = ['ela', 'm2', 'm3'];
      P1('📆', 'SEMANAS DEPOIS…', '#FFFFFF', s0);
      if (after('grav')) { P1('🤰', 'MUITAS MULHERES GRÁVIDAS', '#FF4D5A', c.grav); stamp = big('GRÁVIDAS!', c.grav, RED);
        ['m2', 'ela', 'm3'].forEach((k, i) => set(k, {expr: 'shock', pose: HOLD, hold: <TesteMao />, dy: hop(f, c.grav + i * 3, 26)})); }
      if (after('certo')) { P1('💊', 'TOMANDO A PÍLULA CERTINHO', '#FFD84D', c.certo); ui = card(<Cartela />, c.certo, 0.75); }
      break;
    }
    case 'p10': case 'p11': {
      on('juiz', {x: 760, expr: 'angry', pose: POINTL, look: -0.4}); focus = ['juiz'];
      if (id === 'p10') { on('dir', {x: 300, expr: 'worried', look: 0.4}); focus = ['juiz', 'dir'];
        P1('⚖️', 'A JUSTIÇA CONDENOU O LABORATÓRIO', '#FFD84D', s0);
        if (after('milhao')) { P1('💰', 'R$ 1 MILHÃO', '#5DFF8A', c.milhao); ui = card(<Valor v="R$ 1 MILHÃO" sub="DANO MORAL COLETIVO" w={600} />, c.milhao, 0.95); set('dir', {expr: 'shock', pose: SHOCK, dy: hop(f, c.milhao, 26)}); } }
      if (id === 'p11') { on('ela', {x: 300, expr: 'sad', look: 0.4}); set('juiz', {expr: 'neutral', pose: POSES.shrug}); focus = ['ela', 'juiz'];
        P1('😔', 'MAS MUITA MULHER NÃO RECEBEU NADA', '#FF4D5A', s0);
        if (after('pq')) { P1('🤔', 'SABE POR QUÊ?', '#FFFFFF', c.pq); }
        if (after('prova')) { P1('🔍', 'NÃO CONSEGUIU PROVAR O LOTE', '#FF4D5A', c.prova);
          ui = card(<Papel title="PROCESSO" lines={['PEDIDO DE INDENIZAÇÃO', 'SEM PROVA DO LOTE', 'NEGADO ✗']} hi={2} color={RED} />, c.prova, 0.85); set('ela', {expr: 'shock', pose: SHOCK}); } }
      break;
    }
    case 'p12': case 'p13': case 'p14': case 'p15': case 'p16': case 'p17': {
      on('ela', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4});
      focus = ['bento', 'ela'];
      if (id === 'p12') { C.bento.show = false; on('ela', {x: 540, expr: 'shock', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, s0 + 9, 26), look: 0}); focus = ['ela'];
        P1('😨', 'E SE ACONTECER COM VOCÊ HOJE?', '#FF4D5A', s0);
        ui = <Abs x={540} y={640} s={pop(f, s0 + 4)}><div style={{font: '900 220px/1 Inter', color: '#FFE11A', WebkitTextStroke: '20px #1A0E06', paintOrder: 'stroke fill'}}>?</div></Abs>; }
      if (id === 'p13') { walkIn('bento', -200, 320, s0, 18); if (f >= s0 + 18) set('bento', {pose: {L: [8, 0], R: [95, -95]}}); P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0); }
      if (id === 'p14') { const rr = after('resp'), cu = after('culpa');
        P1(cu ? '✅' : '📕', cu ? 'NEM PRECISA PROVAR CULPA' : rr ? 'O FABRICANTE RESPONDE' : 'CÓDIGO DE DEFESA DO CONSUMIDOR', '#5DFF8A', cu ? c.culpa : rr ? c.resp : s0);
        ui = card(<Papel title="CDC · ART. 12" lines={['PRODUTO COM DEFEITO', 'O FABRICANTE RESPONDE', 'SEM PRECISAR DE CULPA']} hi={cu ? 2 : rr ? 1 : 0} color="#1E3A8A" />, s0, 0.85);
        if (rr) set('ela', {expr: 'happy'}); }
      if (id === 'p15') { const n = [after('nota'), after('caixa'), after('lote')].filter(Boolean).length + (after('foto') ? 1 : 0);
        set('ela', {expr: n ? 'smile' : 'worried', pose: n ? HOLD : POSES.down, hold: n ? <CartelaMao /> : undefined});
        P1(n >= 4 ? '📸' : n ? '🧾' : '⚠️', n >= 4 ? 'TIRA FOTO!' : n ? 'GUARDA AS PROVAS' : 'MAS VOCÊ PRECISA PROVAR', n ? '#5DFF8A' : '#FF4D5A', n >= 4 ? c.foto : n ? c.nota : s0);
        ui = card(<R.Checklist items={['NOTA FISCAL', 'CAIXINHA', 'Nº DO LOTE + FOTO 📸']} n={Math.min(3, n)} />, s0, 0.85); }
      if (id === 'p16') { P1('📢', 'VIU NOTÍCIA DE RECALL?', '#FFD84D', s0); set('ela', {pose: PHONE, hold: <CelMao />, expr: 'surprised'});
        ui = card(<Folha title="RECALL" big="AVISO OBRIGATÓRIO" sub={after('grat') ? 'E SOLUÇÃO DE GRAÇA ✓' : 'A EMPRESA TEM QUE AVISAR'} color={after('grat') ? G : RED} ok={after('grat')} />, s0, 0.85);
        if (after('grat')) { P1('🆓', 'E RESOLVER DE GRAÇA', '#5DFF8A', c.grat); set('ela', {expr: 'happy'}); } }
      if (id === 'p17') { P1('⏳', '5 ANOS PRA ENTRAR NA JUSTIÇA', '#FFD84D', s0); set('ela', {expr: 'smile', pose: POSES.hips});
        ui = card(<Valor v="5 ANOS" sub="PRA PEDIR INDENIZAÇÃO" col="#C9762E" w={560} />, s0, 1.0); }
      break;
    }
    case 'p18': {
      on('bento', {x: 540, expr: 'smile', pose: after('manda') ? WAVE(t) : POSES.pointDown});
      focus = ['bento'];
      P1(after('manda') ? '📲' : after('coment') ? '💬' : '🤔', after('manda') ? 'MANDA PRA QUEM JOGA TUDO FORA' : after('coment') ? 'COMENTA AÍ!' : 'VOCÊ GUARDA A CAIXINHA?', '#FFD84D',
        after('manda') ? c.manda : after('coment') ? c.coment : s0);
      ui = <>
        {!after('manda') && <Abs x={540} y={620} s={pop(f, after('coment') ? c.coment : s0)}>{after('coment') ? <P.Comment w={420} lines={2} /> : <Valor v="GUARDA? 🤔" sub="A CAIXINHA DO REMÉDIO" w={560} />}</Abs>}
        {after('manda') && <Abs x={540} y={620} s={pop(f, c.manda) * (1 + 0.06 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>}
      </>;
      break;
    }
  }

  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  let si = 0; shots.forEach((s: any, i: number) => { if (Math.round(s.at * FPS) <= f) si = i; });
  const vis = focus.filter((k) => C[k]?.show);
  const fp = C[vis.length ? vis[si % vis.length] : 'ela'];
  const cam = camera(f, shots, sc?.punch ?? [], {x: fp.x, y: fp.y - fp.dy - fp.s * 740}, 1.12);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const talkB = /^p1[4-8]$/.test(id) && speaking ? 0.85 : 0;
  const SPEC: Record<string, Spec> = {ela: ELA, tec: TECNICO, dir: DIRETOR, juiz: JUIZ, farma: FARMA, m2: LIA, m3: CARLA, bento: BENTO};
  const order = ['m2', 'm3', 'farma', 'tec', 'dir', 'juiz', 'ela', 'bento'];
  const bg = place === 'farmacia' ? <Farmacia t={t} /> : place === 'hoje' ? <Farmacia t={t} hoje /> : place === 'fabrica' ? <Fabrica t={t} run={run} />
    : place === 'clinica' ? <Clinica t={t} /> : place === 'tribunal' ? <Tribunal t={t} /> : <Banheiro t={t} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <Svg>
          {order.filter((k) => C[k].show).map((k) => { const w = C[k];
            return <Person key={k} P={SPEC[k]} x={w.x} y={w.y - w.dy} s={w.s} t={t} expr={w.expr} pose={w.pose} look={w.look} walk={w.walk ?? null} holdR={w.hold ?? undefined} talk={k === 'bento' ? talkB : 0} />; })}
        </Svg>
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      {stamp}
      <Pill icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
