import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, PAI90, MAE90, CORRETOR, FAM3, FAM4, MODERNO, BENTO, POSES, Pose, Spec} from './Person';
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

/* EP "Encol: o prédio que nunca ficou pronto" — a história em cenas, frase a frase.
   Esqueleto de concreto (obra parada), canteiro em obra (anos 90), stand de vendas (anos 90 / hoje) e cartório.
   O Dr. Bento entra na história na parte da lei. Tudo reto (0°). */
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

/* ---------------- OBRA: esqueleto de concreto (parada) ou canteiro ativo ---------------- */
export const Obra: React.FC<{t: number; parado?: boolean; pronto?: number}> = ({t, parado, pronto = 0}) => {
  const floors = 8, fy = (i: number) => 1300 - i * 112;
  const hookX = parado ? 760 : 700 + Math.sin(t * 0.9) * 120;
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1420} fill={parado ? '#A9B8C8' : '#9ED4F0'} />
      {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill={parado ? '#C9D2DC' : '#fff'} />)}
      {/* prédio */}
      <g stroke={INK} strokeWidth={8}>
        {W(floors, (i) => <rect key={`w${i}`} x={210} y={fy(i + 1) + 22} width={660} height={90} fill={i < pronto * floors ? '#F2D06A' : parado ? '#5A5E66' : '#6A707A'} />)}
        {W(floors, (i) => i < pronto * floors && W(4, (k) => <rect key={`j${i}${k}`} x={250 + k * 160} y={fy(i + 1) + 40} width={100} height={54} rx={6} fill="#9ED4F0" strokeWidth={5} />))}
        {W(5, (k) => <rect key={`c${k}`} x={200 + k * 165} y={fy(floors) + 10} width={34} height={1300 - fy(floors) - 10} fill="#B8B8B0" />)}
        {W(floors + 1, (i) => <rect key={`l${i}`} x={180} y={fy(i)} width={720} height={24} fill="#C8C8C0" />)}
      </g>
      {/* ferragens saindo do topo */}
      {W(5, (k) => W(3, (j) => <path key={`f${k}${j}`} d={`M${208 + k * 165 + j * 9} ${fy(floors) + 10} v-${50 + j * 14}`} stroke={parado ? '#8A4A2A' : '#5A5E66'} strokeWidth={5} />))}
      {/* guindaste */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={960} y={190} width={56} height={1230} fill={parado ? '#B08A3A' : '#FFC83A'} />
        {W(14, (i) => <path key={i} d={`M960 ${220 + i * 86} l56 70`} strokeWidth={5} />)}
        <rect x={560} y={190} width={580} height={44} fill={parado ? '#B08A3A' : '#FFC83A'} />
        <rect x={1020} y={150} width={90} height={84} fill="#3A3A40" />
        <path d={`M${hookX} 234 V${parado ? 520 : 470 + Math.sin(t * 1.3) * 30}`} strokeWidth={4} />
        {!parado && <rect x={hookX - 70} y={480 + Math.sin(t * 1.3) * 30} width={140} height={40} fill="#C8C8C0" />}
      </g>
      {/* tapume */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={-60} y={1170} width={1200} height={250} fill="#D9B27A" />
        {W(9, (i) => <path key={i} d={`M${-60 + i * 140} 1170 v250`} strokeWidth={5} />)}
      </g>
      {parado ? <g>
        <path d="M-60 1190 L1140 1400" stroke="#FFD84D" strokeWidth={34} /><path d="M-60 1190 L1140 1400" stroke={INK} strokeWidth={34} strokeDasharray="40 40" opacity={0.85} />
        {W(9, (i) => <path key={`m${i}`} d={`M${i * 130 - 20} 1420 q10 -60 20 0 q8 -46 18 0`} fill="#5E9A3A" stroke={INK} strokeWidth={5} />)}
      </g> : null}
      <rect x={-60} y={1420} width={1200} height={500} fill="#B08A64" />
      {W(14, (i) => <ellipse key={i} cx={-40 + r(i) * 1180} cy={1470 + r(i + 9) * 420} rx={34} ry={10} fill="#9A7652" />)}
    </Bg>
  );
};

/* ---------------- STAND DE VENDAS (anos 90 / hoje) ---------------- */
export const Stand: React.FC<{t: number; hoje?: boolean}> = ({t, hoje}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill={hoje ? '#E6EEF4' : '#F2E4C8'} />
    <rect x={-60} y={150} width={1200} height={140} fill={hoje ? '#20A39E' : '#1E3A8A'} stroke={INK} strokeWidth={8} />
    <Tx x={540} y={244} s={60} fill="#FFE11A">{hoje ? '🏢 LANÇAMENTO · NA PLANTA' : '★ ENCOL · NA PLANTA ★'}</Tx>
    {/* pôster do prédio */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={30} y={380} width={330} height={560} rx={14} fill="#FFFDF5" />
      <rect x={110} y={440} width={170} height={420} fill={hoje ? '#7FB8D8' : '#F2D06A'} />
      {W(6, (i) => W(2, (k) => <rect key={`${i}${k}`} x={130 + k * 70} y={460 + i * 64} width={50} height={40} fill="#9ED4F0" strokeWidth={4} />))}
      <rect x={60} y={872} width={270} height={50} rx={8} fill={hoje ? '#20A39E' : '#E0443A'} />
    </g>
    <Tx x={195} y={908} s={30} fill="#fff">{hoje ? 'ENTREGA 2029' : 'SEU APÊ!'}</Tx>
    {/* mesa com maquete */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={600} y={760} width={360} height={330} fill="#E8E0D0" />
      {W(5, (i) => <rect key={i} x={640} y={790 + i * 58} width={280} height={44} fill={hoje ? '#BFD6E6' : '#F2D06A'} strokeWidth={5} />)}
      <rect x={540} y={1090} width={480} height={36} fill="#8A5A2E" />
      <rect x={570} y={1126} width={30} height={270} fill="#6b4024" /><rect x={960} y={1126} width={30} height={270} fill="#6b4024" />
    </g>
    {/* planta */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={430} y={1250} width={110} height={140} rx={10} fill="#C08A54" />
      {W(5, (i) => <ellipse key={i} cx={485 + (i - 2) * 34} cy={1200 - Math.abs(i - 2) * 20 + Math.sin(t * 2 + i) * 4} rx={26} ry={70} fill="#5E9A3A" />)}
    </g>
    <rect x={-60} y={1400} width={1200} height={520} fill={hoje ? '#D8DEE4' : '#C9A87A'} />
    {W(10, (i) => <path key={i} d={`M${-60 + i * 130} 1400 V1920`} stroke={hoje ? '#C0C8D0' : '#B08A5A'} strokeWidth={5} />)}
  </Bg>
);

/* ---------------- peças de mão e cartões ---------------- */
const Carne: React.FC = () => (
  <g transform="translate(0 -70)"><rect x={-60} y={-44} width={120} height={88} rx={6} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-44} width={120} height={24} fill={G} stroke={INK} strokeWidth={6} />
    <Tx x={0} y={14} s={18} fill={INK}>CARNÊ</Tx><Tx x={0} y={36} s={16} fill={G}>PAGO ✓</Tx></g>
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
const Tag: React.FC<{txt: string; col?: string}> = ({txt, col = '#FFD84D'}) => (
  <div style={{background: 'rgba(20,10,30,0.86)', border: `5px solid ${col}`, borderRadius: 40, padding: '6px 20px', font: '900 36px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
const Predio: React.FC<{x: number; label: string; col?: string}> = ({x, label, col = '#F2D06A'}) => (
  <g transform={`translate(${x} 0)`}><rect x={0} y={60} width={160} height={240} fill={col} stroke={INK} strokeWidth={8} />
    {W(4, (i) => W(2, (k) => <rect key={`${i}${k}`} x={22 + k * 70} y={80 + i * 52} width={46} height={34} fill="#9ED4F0" stroke={INK} strokeWidth={4} />))}
    <Tx x={80} y={340} s={30} fill={INK}>{label}</Tx></g>
);
/* a "roda": o dinheiro do prédio A paga a obra do prédio B */
const Roda: React.FC<{k: number; parou?: boolean}> = ({k, parou}) => (
  <svg width={720} height={420} viewBox="0 0 720 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={708} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <g transform="translate(40 20)"><Predio x={0} label="PRÉDIO A" /><Predio x={480} label="PRÉDIO B" col="#C8C8C0" /></g>
    <path d="M220 150 Q360 40 500 150" fill="none" stroke={parou ? '#C8C0B0' : G} strokeWidth={12} strokeDasharray="22 16" strokeDashoffset={-k * 200} />
    <path d="M488 120 l24 34 l-40 6 Z" fill={parou ? '#C8C0B0' : G} stroke={INK} strokeWidth={5} />
    {!parou && W(3, (i) => { const u = (k + i / 3) % 1; const x = 220 + 280 * u, y = 150 - Math.sin(Math.PI * u) * 84;
      return <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill="#FFD84D" stroke={INK} strokeWidth={5} /><Tx x={0} y={11} s={30} fill={INK}>$</Tx></g>; })}
    {parou && <g transform="translate(360 130)"><circle r={60} fill={RED} stroke={INK} strokeWidth={8} /><Tx x={0} y={22} s={64} fill="#fff">✕</Tx></g>}
  </svg>
);
/* vendas caindo */
const Vendas: React.FC<{k: number}> = ({k}) => {
  const h = [260, 250, 230, 150, 70].map((v, i) => i < 2 ? v : 260 - (260 - v) * Math.min(1, k * 1.3 - (i - 2) * 0.15));
  return (
    <svg width={620} height={460} viewBox="0 0 620 460" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={608} height={448} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <Tx x={310} y={70} s={40} fill="#1E3A8A">VENDAS DE APÊ 📉</Tx>
      {h.map((v, i) => <rect key={i} x={60 + i * 106} y={400 - Math.max(20, v)} width={80} height={Math.max(20, v)} rx={8} fill={i >= 3 ? RED : G} stroke={INK} strokeWidth={6} />)}
      {['95', '96', '97', '98', '99'].map((y, i) => <Tx key={y} x={100 + i * 106} y={440} s={24} fill="#7A6A5A">{y}</Tx>)}
    </svg>
  );
};
/* patrimônio de afetação: cada prédio com o seu próprio cofre */
const Cofres3: React.FC<{n: number}> = ({n}) => (
  <svg width={760} height={470} viewBox="0 0 760 470" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={458} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    {W(3, (i) => <g key={i} transform={`translate(${40 + i * 240} 20)`} opacity={i < n ? 1 : 0.15}>
      <Predio x={20} label={`OBRA ${i + 1}`} col={['#F2D06A', '#9FD8C2', '#F4B8C8'][i]} />
      <g transform="translate(100 330)"><rect x={-44} y={0} width={88} height={70} rx={10} fill="#5A6070" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={35} r={16} fill="#FFD84D" stroke={INK} strokeWidth={4} /></g>
    </g>)}
    {W(2, (i) => <path key={i} d={`M${270 + i * 240} 40 V440`} stroke={RED} strokeWidth={8} strokeDasharray="20 14" opacity={n > i + 1 ? 1 : 0} />)}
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
type Place = 'esqueleto' | 'obra' | 'stand' | 'hoje' | 'cartorio';
type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; hold?: React.ReactNode; walk?: number | null; dy: number; look: number};
export const STORY = new Set(Array.from({length: 21}, (_, i) => `e${i + 1}`));

export const EncolStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 'e1';
  const place: Place = ((sc as any)?.bg?.[0]?.at !== undefined ? (sc as any).bg[0].kind : 'esqueleto') as Place;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  const nOf = (ks: string[]) => ks.filter((k) => after(k)).length;
  const Y = 1490;
  const mk = (xx: number, s = 0.6): Who => ({show: false, x: xx, y: Y, s, expr: 'neutral', pose: POSES.down, dy: 0, look: 0, walk: null});
  const C: Record<string, Who> = {pai: mk(300), mae: mk(780), cor: mk(780), f3: mk(160, 0.52), f4: mk(920, 0.52), mod: mk(780), bento: mk(320)};
  const on = (k: string, o: Partial<Who> = {}) => { C[k] = {...C[k], show: true, ...o}; };
  const set = (k: string, o: Partial<Who>) => { C[k] = {...C[k], ...o}; };
  const walkIn = (k: string, from: number, to: number, at: number, dur = 20) => {
    const wk = Math.min(1, Math.max(0, (f - at) / dur));
    C[k] = {...C[k], show: f >= at, x: interpolate(wk, [0, 1], [from, to], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - at) / 9 : null, pose: wk < 1 ? POSES.walk : C[k].pose};
  };
  let ui: React.ReactNode = null, tag: React.ReactNode = null, stamp: React.ReactNode = null;
  let pill: Pill = {i: '🏗️', t: '42 MIL FAMÍLIAS PAGARAM…', c: '#FFFFFF', a: 0};
  let focus: string[] = ['pai', 'mae'];
  let parado = place === 'esqueleto', pronto = 0;
  const P1 = (i: string, tt: string, cc: string, a: number) => { pill = {i, t: tt, c: cc, a}; };
  const big = (txt: string, at: number, col?: string, y = 660) => f >= at && f < at + 40 ? <Abs x={540} y={y}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
  const card = (node: React.ReactNode, at = s0, s = 0.8, xx = 540, yy = 640) => <Abs x={xx} y={yy} s={pop(f, at) * s * 1.2}>{node}</Abs>;
  const balao = (txt: string, at: number, xx = 540, yy = 760, col?: string) => <Abs x={xx} y={yy} s={pop(f, at)}><Balao txt={txt} col={col} /></Abs>;
  const familia = (expr = 'shock', pose: Pose = SHOCK) => { on('pai', {x: 260, expr, pose, look: 0.4}); on('mae', {x: 820, expr, pose, look: -0.4}); };

  switch (id) {
    case 'e1': case 'e21': {
      const na = id === 'e1' ? (c.nunca ?? 1e9) : (c.nunca ?? 1e9);
      const loop = id === 'e21';
      if (!loop || after('fam')) {
        familia(id === 'e1' && !after('nunca') ? 'shock' : 'shock', SHOCK);
        set('pai', {dy: hop(f, na, 26)}); set('mae', {dy: hop(f, na + 2, 26)});
        if (!after('nunca')) { set('pai', {pose: HOLD, hold: <Carne />, expr: id === 'e1' && f < 4 ? 'shock' : 'shock'}); }
      } else { familia('worried', POSES.down); }
      focus = ['pai', 'mae'];
      if (!loop) {
        P1('🏗️', '42 MIL FAMÍLIAS PAGARAM…', '#FFFFFF', 0);
        if (after('pag')) { P1('💸', 'PAGARAM O APARTAMENTO', '#5DFF8A', c.pag); ui = card(<Papel title="CARNÊ DO APÊ" lines={['PARCELA 1 · PAGA ✓', 'PARCELA 2 · PAGA ✓', 'PARCELA 3 · PAGA ✓']} hi={2} color={G} />, c.pag, 0.8); }
        if (after('nunca')) { ui = null; P1('🏚️', 'E O PRÉDIO NUNCA FICOU PRONTO', '#FF4D5A', c.nunca); stamp = big('NUNCA!', c.nunca, RED); }
      } else {
        P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
        if (after('fam')) P1('🏗️', '42 MIL FAMÍLIAS PAGARAM…', '#FFFFFF', c.fam);
        if (after('nunca')) { P1('🏚️', 'E O PRÉDIO NUNCA FICOU PRONTO', '#FF4D5A', c.nunca); stamp = big('NUNCA!', c.nunca, RED); }
      }
      break;
    }
    case 'e2': case 'e4': case 'e5': case 'e7': {
      on('cor', {x: 780, expr: 'happy', pose: POINTL, look: -0.4});
      focus = ['cor'];
      if (id === 'e2') { P1('📼', 'ANOS 90…', '#FFFFFF', s0); stamp = big('ANOS 90', s0, '#1E3A8A'); walkIn('cor', 1300, 780, s0, 20);
        if (after('maior')) { P1('🏆', 'A MAIOR CONSTRUTORA DO BRASIL', '#FFD84D', c.maior); set('cor', {pose: CHEER});
          ui = card(<Valor v="ENCOL 🏆" sub="A MAIOR CONSTRUTORA DO BRASIL" w={620} />, c.maior, 0.9); } }
      if (id === 'e4') { on('pai', {x: 220, expr: 'happy', look: 0.4, s: 0.56}); on('mae', {x: 420, expr: 'happy', look: 0.4, s: 0.56}); focus = ['cor', 'pai'];
        P1('🏢', 'VENDIA APARTAMENTO NA PLANTA', '#FFFFFF', s0);
        tag = balao('APÊ NA PLANTA! 🏢', s0 + 4, 640, 760);
        if (after('parc')) { tag = null; P1('💵', 'PARCELA QUE CABIA NO BOLSO', '#5DFF8A', c.parc); ui = card(<Valor v="PARCELINHA 😍" sub="QUE CABE NO BOLSO" w={560} />, c.parc, 0.95);
          set('pai', {pose: CHEER}); set('mae', {pose: CHEER, dy: hop(f, c.parc + 2, 24)}); } }
      if (id === 'e5') { set('cor', {x: 540, expr: 'smug', pose: POSES.hips, look: 0}); P1('🤫', 'MAS TINHA UM TRUQUE…', '#FF4D5A', s0);
        tag = balao('🤫 SHHH…', s0 + 4, 540, 720); }
      if (id === 'e7') { set('cor', {x: 540, expr: 'worried', pose: POSES.shrug, look: 0});
        P1('📉', 'ATÉ QUE AS VENDAS CAÍRAM', '#FF4D5A', s0);
        ui = card(<Vendas k={after('cair') ? Math.min(1, (f - c.cair) / 18) : 0} />, s0, 0.9);
        if (after('parou')) { P1('🛑', 'E A RODA PAROU', '#FF4D5A', c.parou); ui = card(<Roda k={0} parou />, c.parou, 0.85); stamp = big('PAROU!', c.parou + 6, RED, 900);
          set('cor', {expr: 'shock', pose: SHOCK, dy: hop(f, c.parou, 26)}); } }
      break;
    }
    case 'e3': case 'e6': {
      on('cor', {x: 760, expr: 'smug', pose: POINTL, look: -0.4}); focus = ['cor'];
      if (id === 'e3') { set('cor', {expr: 'happy', pose: CHEER}); P1('🇧🇷', 'OBRA NO PAÍS INTEIRO', '#5DFF8A', s0);
        ui = card(<Valor v="🏗️ 🏗️ 🏗️" sub="OBRAS NO BRASIL INTEIRO" w={560} />, s0 + 3, 0.95); }
      if (id === 'e6') { P1('🔄', 'O DINHEIRO DE UM PRÉDIO…', '#FFD84D', s0);
        ui = card(<Roda k={(f - s0) / 30} />, s0, 0.85);
        if (after('outro')) P1('🔄', '…PAGAVA A OBRA DO OUTRO', '#FF4D5A', c.outro);
        if (after('girava')) { P1('🎡', 'ENQUANTO VENDIA, A RODA GIRAVA', '#FFD84D', c.girava); set('cor', {pose: WAVE(t), expr: 'happy'}); } }
      break;
    }
    case 'e8': case 'e9': case 'e10': case 'e11': {
      parado = true;
      if (id === 'e8') { on('cor', {x: 540, expr: 'worried', pose: POSES.down}); focus = ['cor'];
        P1('📆', '1999', '#FFFFFF', s0); stamp = big('1999', s0, '#6b4024');
        if (after('queb')) { P1('💥', 'A ENCOL QUEBROU', '#FF4D5A', c.queb); stamp = big('QUEBROU!', c.queb, RED); set('cor', {expr: 'shock', pose: SHOCK, dy: hop(f, c.queb, 30)}); } }
      if (id === 'e9') { familia('sad', POSES.down);
        P1('🏚️', '710 OBRAS PARADAS', '#FF4D5A', s0); ui = card(<Valor v="710" sub="OBRAS PARADAS" col={RED} w={520} />, s0, 1.0);
        if (after('esq')) { P1('🦴', 'ESQUELETOS DE CONCRETO', '#FFFFFF', c.esq); ui = null; set('pai', {expr: 'shock', pose: SHOCK}); set('mae', {expr: 'shock', pose: SHOCK}); }
        if (after('est')) { P1('🗺️', 'EM 23 ESTADOS', '#FF4D5A', c.est); ui = card(<Valor v="23 ESTADOS" sub="+ O DISTRITO FEDERAL" col={RED} w={560} />, c.est, 1.0); } }
      if (id === 'e10') { familia('worried', POSES.shrug);
        P1('💰', 'E O DINHEIRO DAS FAMÍLIAS?', '#FFD84D', s0);
        if (after('sumiu')) { P1('💨', 'SUMIU', '#FF4D5A', c.sumiu); stamp = big('SUMIU!', c.sumiu, RED); set('pai', {expr: 'shock', pose: SHOCK, dy: hop(f, c.sumiu, 26)}); set('mae', {expr: 'shock', pose: SHOCK, dy: hop(f, c.sumiu + 2, 26)}); }
        if (after('div')) { P1('🧾', 'MISTURADO NAS DÍVIDAS DA EMPRESA', '#FF4D5A', c.div);
          ui = card(<Folha title="DÍVIDAS DA ENCOL" big="R$ BILHÕES" sub="O SEU DINHEIRO FOI JUNTO" color={RED} />, c.div, 0.85); } }
      if (id === 'e11') { familia('sad', POSES.down);
        P1('🏗️', 'PRA TERMINAR O PRÉDIO…', '#FFFFFF', s0);
        if (after('junt')) { P1('🤝', 'AS FAMÍLIAS SE JUNTARAM', '#FFD84D', c.junt); walkIn('f3', -200, 120, c.junt, 16); walkIn('f4', 1300, 960, c.junt + 3, 16);
          set('pai', {expr: 'worried', pose: POINTL}); set('mae', {expr: 'worried', pose: POINT}); set('f3', {expr: 'worried', look: 0.5}); set('f4', {expr: 'worried', look: -0.5}); focus = ['pai', 'mae', 'f3'];
          if (f >= c.junt + 16) { set('f3', {pose: POSES.down}); set('f4', {pose: POSES.down}); } }
        if (after('denovo')) { P1('💸', 'E PAGAR DE NOVO', '#FF4D5A', c.denovo); stamp = big('PAGAR DE NOVO!', c.denovo, RED);
          ['pai', 'mae', 'f3', 'f4'].forEach((k, i) => set(k, {expr: 'shock', pose: SHOCK, dy: hop(f, c.denovo + i * 2, 26)})); } }
      break;
    }
    case 'e16': {
      parado = false; pronto = after('assum') ? Math.min(1, (f - c.assum) / 40) : 0.25;
      on('bento', {x: 540, expr: 'smile', pose: POINT, look: 0});
      on('pai', {x: 200, expr: 'happy', look: 0.4, s: 0.54}); on('mae', {x: 880, expr: 'happy', look: -0.4, s: 0.54});
      focus = ['bento', 'pai', 'mae'];
      P1('💥', 'SE A CONSTRUTORA QUEBRAR…', '#FF4D5A', s0);
      if (after('assum')) { P1('🏗️', 'OS COMPRADORES ASSUMEM A OBRA', '#5DFF8A', c.assum); set('pai', {pose: CHEER}); set('mae', {pose: CHEER});
        ui = card(<Valor v="✅ ASSUMEM" sub="E TERMINAM O PRÉDIO" w={560} />, c.assum, 0.95); }
      break;
    }
    case 'e12': case 'e13': case 'e14': case 'e15': case 'e17': case 'e18': {
      on('mod', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4});
      focus = ['bento', 'mod'];
      if (id === 'e12') { C.bento.show = false; on('mod', {x: 540, expr: 'shock', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, s0 + 9, 26), look: 0}); focus = ['mod'];
        P1('😨', 'E SE A SUA CONSTRUTORA QUEBRAR HOJE?', '#FF4D5A', s0);
        ui = <Abs x={540} y={640} s={pop(f, s0 + 4)}><div style={{font: '900 220px/1 Inter', color: '#FFE11A', WebkitTextStroke: '20px #1A0E06', paintOrder: 'stroke fill'}}>?</div></Abs>; }
      if (id === 'e13') { walkIn('bento', -200, 320, s0, 18); if (f >= s0 + 18) set('bento', {pose: {L: [8, 0], R: [95, -95]}}); P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0); }
      if (id === 'e14') { P1('📜', 'DEPOIS DA ENCOL, VEIO A LEI', '#FFFFFF', s0);
        ui = card(<Papel title="LEI 10.931/2004" lines={['PATRIMÔNIO', 'DE AFETAÇÃO', 'PROTEGE O COMPRADOR']} hi={after('lei') ? 1 : -1} color="#1E3A8A" />, s0, 0.85);
        if (after('lei')) P1('🛡️', 'PATRIMÔNIO DE AFETAÇÃO', '#5DFF8A', c.lei); }
      if (id === 'e15') { const n = after('obra') ? 3 : after('sep') ? 2 : 1; set('mod', {expr: n >= 3 ? 'happy' : 'smile'});
        P1(n >= 3 ? '🔒' : '🏢', n >= 3 ? 'SÓ PODE IR PRA AQUELA OBRA' : n >= 2 ? 'O DINHEIRO FICA SEPARADO' : 'O DINHEIRO DE CADA PRÉDIO…', '#5DFF8A', after('obra') ? c.obra : after('sep') ? c.sep : s0);
        ui = card(<Cofres3 n={n} />, s0, 0.85); }
      if (id === 'e17') { set('mod', {expr: 'worried', pose: POSES.shrug}); P1('⏰', 'E SE A OBRA ATRASAR?', '#FF4D5A', s0);
        if (after('tol')) { P1('📆', 'ATÉ 180 DIAS DE TOLERÂNCIA', '#FFD84D', c.tol); ui = card(<Valor v="180 DIAS" sub="DE TOLERÂNCIA" col="#C9762E" w={520} />, c.tol, 1.0); } }
      if (id === 'e18') { const fi = after('ficar');
        P1(fi ? '🏠' : '↩️', fi ? 'OU FICA E RECEBE 1% AO MÊS' : 'PASSOU? DESISTE E RECEBE TUDO', '#5DFF8A', fi ? c.ficar : after('desist') ? c.desist : s0);
        ui = card(fi ? <Valor v="1% AO MÊS" sub="DO QUE PAGOU, POR MÊS DE ATRASO" w={620} /> : <Valor v="100% DE VOLTA" sub="CORRIGIDO" w={580} />, fi ? c.ficar : (c.desist ?? s0), 0.95);
        set('mod', {expr: 'happy', pose: fi ? POSES.hips : CHEER}); }
      break;
    }
    case 'e19': {
      on('bento', {x: 330, expr: 'smile', pose: POINT, look: 0.4}); on('mod', {x: 800, expr: 'smile', look: -0.4}); focus = ['bento', 'mod'];
      const af = after('afet');
      P1(af ? '❓' : '📋', af ? 'TEM PATRIMÔNIO DE AFETAÇÃO?' : 'ANTES DE COMPRAR: PEDE A MATRÍCULA', '#FFD84D', af ? c.afet : after('mat') ? c.mat : s0);
      ui = card(<Papel title="MATRÍCULA DO IMÓVEL" lines={['INCORPORAÇÃO REGISTRADA', 'PATRIMÔNIO DE AFETAÇÃO', after('afet') ? 'CONFERIDO ✓' : '?']} hi={af ? 1 : 0} color="#6b4024" ok={af} />, after('mat') ? c.mat : s0, 0.85);
      if (af) set('mod', {expr: 'happy', pose: POSES.hips});
      break;
    }
    case 'e20': {
      on('bento', {x: 540, expr: 'smile', pose: after('manda') ? WAVE(t) : POSES.pointDown});
      focus = ['bento'];
      P1(after('manda') ? '📲' : after('coment') ? '💬' : '🤔', after('manda') ? 'MANDA PRA QUEM TÁ PAGANDO UM APÊ' : after('coment') ? 'COMENTA AÍ!' : 'VOCÊ COMPRARIA NA PLANTA?', '#FFD84D',
        after('manda') ? c.manda : after('coment') ? c.coment : s0);
      ui = <>
        {!after('manda') && <Abs x={540} y={620} s={pop(f, after('coment') ? c.coment : s0)}>{after('coment') ? <P.Comment w={420} lines={2} /> : <Valor v="NA PLANTA? 🤔" sub="SIM OU NÃO?" w={560} />}</Abs>}
        {after('manda') && <Abs x={540} y={620} s={pop(f, c.manda) * (1 + 0.06 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>}
      </>;
      break;
    }
  }

  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  let si = 0; shots.forEach((s: any, i: number) => { if (Math.round(s.at * FPS) <= f) si = i; });
  const vis = focus.filter((k) => C[k]?.show);
  const fp = C[vis.length ? vis[si % vis.length] : 'pai'];
  const cam = camera(f, shots, sc?.punch ?? [], {x: fp.x, y: fp.y - fp.dy - fp.s * 740}, 1.12);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const talkB = /^e(1[4-9]|20)$/.test(id) && speaking ? 0.85 : 0;
  const SPEC: Record<string, Spec> = {pai: PAI90, mae: MAE90, cor: CORRETOR, f3: FAM3, f4: FAM4, mod: MODERNO, bento: BENTO};
  const order = ['f3', 'f4', 'cor', 'pai', 'mae', 'mod', 'bento'];
  const bg = place === 'obra' || id === 'e16' ? <Obra t={t} parado={false} pronto={pronto} /> : place === 'stand' ? <Stand t={t} /> : place === 'hoje' ? <Stand t={t} hoje />
    : place === 'cartorio' ? <Balcao kind="cartorio" t={t} /> : <Obra t={t} parado={parado} />;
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
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
