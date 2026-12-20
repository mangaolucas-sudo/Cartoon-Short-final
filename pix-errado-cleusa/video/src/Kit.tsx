import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, POSES, Pose, Spec} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {DiaStamp} from './mprops';
import {Balcao} from './Rosa';
import {camera, cutFlash} from './camera';

/* Kit comum das histórias reais (Faraó, 123 Milhas, Panamericano):
   motor de cena (personagens, pílula, carimbo, cartões, câmera viva) + cenários e peças. Tudo reto (0°). */
export const INK = '#262321';
export const FPS = 30;
export const RED = '#E0443A', G = '#209869';
export const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
export const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
export const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
export const Abs: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
export const Bg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>{children}</svg>;
export const Piso: React.FC<{y: number; a: string; b: string}> = ({y, a, b}) => <>
  <rect x={-60} y={y} width={1200} height={1920 - y} fill={a} />
  {W(10, (i) => W(6, (j) => (i + j) % 2 ? <rect key={`${i}-${j}`} x={-60 + i * 130} y={y + j * 100} width={130} height={100} fill={b} /> : null))}
</>;
export const Balao: React.FC<{txt: string; col?: string; s?: number}> = ({txt, col = '#1E120B', s = 46}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: `900 ${s}px InterD`, color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
export const Tag: React.FC<{txt: string; col?: string}> = ({txt, col = '#FFD84D'}) => (
  <div style={{background: 'rgba(20,10,30,0.86)', border: `5px solid ${col}`, borderRadius: 40, padding: '6px 20px', font: '900 36px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
export const Big: React.FC<{txt: string; col?: string; s?: number}> = ({txt, col = '#FFE11A', s = 200}) => (
  <div style={{font: `900 ${s}px/1 Inter`, color: col, WebkitTextStroke: `${s / 11}px #1A0E06`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{txt}</div>
);
export const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#6FB8FF" />
  </g>
);
export const SacoMao: React.FC = () => (
  <g transform="translate(0 -40)"><path d="M-60 60 Q-80 -30 -20 -50 H20 Q80 -30 60 60 Z" fill="#C08A54" stroke={INK} strokeWidth={7} />
    <path d="M-24 -50 L-10 -80 H10 L24 -50" fill="#A8703F" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={10} r={26} fill="#FFD84D" stroke={INK} strokeWidth={5} /><text x={0} y={22} fontSize={34} textAnchor="middle" fontWeight={900}>$</text></g>
);
export const MalaMao: React.FC = () => (
  <g transform="translate(0 -10)"><rect x={-60} y={-40} width={120} height={110} rx={14} fill="#E0662A" stroke={INK} strokeWidth={7} />
    <path d="M-24 -40 v-24 h48 v24" fill="none" stroke={INK} strokeWidth={8} /><path d="M-60 10 H60" stroke={INK} strokeWidth={5} /></g>
);
/* cartão grande com título e linhas (lista de itens ou alerta) */
export const Cartao: React.FC<{title: string; big: string; sub?: string; col?: string; w?: number; x?: boolean}> = ({title, big, sub, col = '#1E3A8A', w = 620, x}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 620 384" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={372} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 34 a28 28 0 0 1 28 -28 h552 a28 28 0 0 1 28 28 v62 H6 Z" fill={col} stroke={INK} strokeWidth={10} />
    <Tx x={310} y={70} s={38} fill="#fff" max={560}>{title}</Tx>
    <Tx x={310} y={sub ? 230 : 260} s={76} fill={x ? RED : col} max={570}>{big}</Tx>
    {sub && <Tx x={310} y={316} s={32} fill="#7A6A5A" max={570}>{sub}</Tx>}
  </svg>
);

export const SHOCK: Pose = {L: [110, -40], R: [110, -40]};
export const HOLD: Pose = {L: [8, 0], R: [40, -110]};
export const PHONE: Pose = {L: [8, 0], R: [40, -125]};
export const POINT: Pose = {L: [8, 0], R: [150, 15]};
export const POINTL: Pose = {L: [150, 15], R: [8, 0]};
export const CHEER: Pose = {L: [165, 20], R: [165, 20]};
export const WAVE = (t: number): Pose => ({L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25 + Math.sin(t * 9) * 10]});
export type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; hold?: React.ReactNode; walk?: number | null; dy: number; look: number; hat?: React.ReactNode; finger?: 'up' | 'down' | null};

/* motor da cena */
export const useStage = (x: Ctx, specs: Record<string, Spec>, start: Record<string, [number, number?]>) => {
  const {f, t, s0, c} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? '';
  const place = ((sc as any)?.bg?.[0]?.kind ?? '') as string;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  const Y = 1490;
  const C: Record<string, Who> = {};
  Object.keys(specs).forEach((k) => { const [xx, s] = start[k] ?? [540, 0.6]; C[k] = {show: false, x: xx, y: Y, s: s ?? 0.6, expr: 'neutral', pose: POSES.down, dy: 0, look: 0, walk: null}; });
  const st = {
    f, t, s0, c, id, place, after, C, Y,
    ui: null as React.ReactNode, fg: null as React.ReactNode, tag: null as React.ReactNode, stamp: null as React.ReactNode,
    pill: {i: '', t: '', c: '#FFFFFF', a: 0}, focus: [] as string[],
    on: (k: string, o: Partial<Who> = {}) => { C[k] = {...C[k], show: true, ...o}; },
    set: (k: string, o: Partial<Who>) => { C[k] = {...C[k], ...o}; },
    walkIn: (k: string, from: number, to: number, at: number, dur = 20) => {
      const wk = Math.min(1, Math.max(0, (f - at) / dur));
      C[k] = {...C[k], show: f >= at, x: interpolate(wk, [0, 1], [from, to], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - at) / 9 : null, pose: wk < 1 ? POSES.walk : C[k].pose};
    },
    P1: (i: string, tt: string, cc: string, a: number) => { st.pill = {i, t: tt, c: cc, a}; },
    big: (txt: string, at: number, col?: string, y = 660) => f >= at && f < at + 40 ? <Abs x={540} y={y}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null,
    card: (node: React.ReactNode, at = s0, s = 0.8, xx = 540, yy = 640) => <Abs x={xx} y={yy} s={pop(f, at) * s * 1.2}>{node}</Abs>,
    balao: (txt: string, at: number, xx = 540, yy = 760, col?: string) => <Abs x={xx} y={yy} s={pop(f, at)}><Balao txt={txt} col={col} /></Abs>,
    /* pergunta "e se acontecer com você hoje?" */
    hoje: (k: string, txt: string) => { st.on(k, {x: 540, expr: 'shock', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, s0 + 9, 26), look: 0}); st.focus = [k];
      st.P1('😨', txt, '#FF4D5A', s0); st.ui = <Abs x={540} y={640} s={pop(f, s0 + 4)}><Big txt="?" s={220} /></Abs>; },
    bentoIn: () => { st.walkIn('bento', -200, 320, s0, 18); if (f >= s0 + 18) st.set('bento', {pose: {L: [8, 0], R: [95, -95]}}); st.P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0); },
    cta: (q: string, qsub: string, mandaTxt: string, Share: React.ReactNode, Comment: React.ReactNode, Valor: (v: string, s: string) => React.ReactNode) => {
      st.on('bento', {x: 540, expr: 'smile', pose: after('manda') ? WAVE(t) : POSES.pointDown}); st.focus = ['bento'];
      st.P1(after('manda') ? '📲' : after('coment') ? '💬' : '🤔', after('manda') ? mandaTxt : after('coment') ? 'COMENTA AÍ!' : q, '#FFD84D', after('manda') ? c.manda : after('coment') ? c.coment : s0);
      st.ui = <>
        {!after('manda') && <Abs x={540} y={620} s={pop(f, after('coment') ? c.coment : s0)}>{after('coment') ? Comment : Valor(q.replace('?', '? 🤔').split(' ').slice(0, 3).join(' '), qsub)}</Abs>}
        {after('manda') && <Abs x={540} y={620} s={pop(f, c.manda) * (1 + 0.06 * Math.sin(t * 7))}>{Share}</Abs>}
      </>;
    },
  };
  return st;
};
export type Stage = ReturnType<typeof useStage>;

export const Render: React.FC<{x: Ctx; st: Stage; specs: Record<string, Spec>; order: string[]; bg: React.ReactNode; talk: boolean}> = ({x, st, specs, order, bg, talk}) => {
  const {f, t} = st;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === x.s0);
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < x.end / FPS) ?? [];
  let si = 0; shots.forEach((s: any, i: number) => { if (Math.round(s.at * FPS) <= f) si = i; });
  const vis = st.focus.filter((k) => st.C[k]?.show);
  const first = order.find((k) => st.C[k].show) ?? order[0];
  const fp = st.C[vis.length ? vis[si % vis.length] : first];
  const cam = camera(f, shots, sc?.punch ?? [], {x: fp.x, y: fp.y - fp.dy - fp.s * 740}, 1.12);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const talkB = talk && speaking ? 0.85 : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <Svg>
          {order.filter((k) => st.C[k].show).map((k) => { const w = st.C[k];
            return <g key={k}><Person P={specs[k]} x={w.x} y={w.y - w.dy} s={w.s} t={t} expr={w.expr} pose={w.pose} look={w.look} walk={w.walk ?? null} holdR={w.hold ?? undefined} finger={w.finger ?? null} talk={k === 'bento' ? talkB : 0} />
              {w.hat && <g transform={`translate(${w.x + w.look * 10} ${w.y - w.dy - w.s * 900}) scale(${w.s * 0.62})`}>{w.hat}</g>}</g>; })}
        </Svg>
        {st.fg}
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {st.ui}
      {st.tag}
      {st.stamp}
      <Pilula icon={st.pill.i} txt={st.pill.t} col={st.pill.c} age={st.pill.a === 0 && f < 6 ? 6 : f - st.pill.a} />
    </>
  );
};

/* ================= CENÁRIOS ================= */
/* escritório: 'cripto' (telas com ₿), 'conta' (contabilidade), 'lei' (escritório do Bento), 'firma' (empresa de viagens) */
export const Escritorio: React.FC<{t: number; v: 'cripto' | 'conta' | 'lei' | 'firma'; titulo?: string; escuro?: boolean}> = ({t, v, titulo, escuro}) => {
  const wall = {cripto: '#2A2E3A', conta: '#E8DCC6', lei: '#EFE6D6', firma: '#E6EEF4'}[v];
  const band = {cripto: '#FFD84D', conta: '#1E3A8A', lei: '#6b4024', firma: '#2f6fd0'}[v];
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1400} fill={wall} />
      <rect x={-60} y={150} width={1200} height={130} fill={band} stroke={INK} strokeWidth={8} />
      {titulo && <Tx x={540} y={238} s={56} fill={v === 'cripto' ? '#1E120B' : '#FFFFFF'}>{titulo}</Tx>}
      {/* janela com a cidade */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={20} y={360} width={360} height={420} rx={12} fill={escuro ? '#1E2A44' : '#9ED4F0'} />
        {W(4, (i) => <rect key={i} x={40 + i * 86} y={560 - (i % 2) * 90} width={64} height={220 + (i % 2) * 90} fill={escuro ? '#3A4A6A' : '#B8C8D8'} strokeWidth={5} />)}
        <path d="M200 360 V780 M20 570 H380" strokeWidth={8} />
      </g>
      {v === 'cripto' && W(2, (i) => <g key={i} transform={`translate(${460 + i * 300} 380)`} stroke={INK} strokeWidth={8}>
        <rect width={260} height={190} rx={12} fill="#141B24" />
        <path d={`M20 150 ${W(8, (k) => `L${30 + k * 28} ${150 - k * 12 - Math.sin(t * 3 + k + i) * 14}`).join(' ')}`} fill="none" stroke="#5DFF8A" strokeWidth={8} />
        <Tx x={210} y={60} s={46} fill="#FFD84D">₿</Tx></g>)}
      {v === 'conta' && <g stroke={INK} strokeWidth={8}>
        {W(3, (i) => <rect key={i} x={460 + i * 190} y={380} width={160} height={300} rx={8} fill={['#F2D06A', '#9FD8C2', '#F4B8C8'][i]} />)}
        {W(3, (i) => <rect key={`b${i}`} x={480 + i * 190} y={420} width={120} height={30} rx={6} fill="#FFFDF5" strokeWidth={5} />)}
      </g>}
      {v === 'lei' && <g stroke={INK} strokeWidth={8}>
        <rect x={460} y={360} width={540} height={440} fill="#8A5A2E" />
        {W(3, (j) => <g key={j}><rect x={460} y={480 + j * 110} width={540} height={16} fill="#5A3418" />
          {W(9, (k) => <rect key={k} x={480 + k * 56} y={400 + j * 110} width={42} height={80} rx={4} fill={['#7A1F2B', '#1E3A8A', '#2c9877', '#C9762E'][(k + j) % 4]} strokeWidth={4} />)}</g>)}
        <text x={730} y={770} fontSize={60} textAnchor="middle" stroke="none">⚖️</text>
      </g>}
      {v === 'firma' && <g stroke={INK} strokeWidth={8}>
        <rect x={460} y={360} width={540} height={360} rx={14} fill="#FFFDF5" />
        <path d="M500 640 L620 560 L740 600 L860 470 L960 420" fill="none" stroke={RED} strokeWidth={12} />
        <text x={540} y={450} fontSize={70} stroke="none">✈️</text>
      </g>}
      {/* mesa */}
      <g stroke={INK} strokeWidth={9}>
        <rect x={-60} y={1100} width={1200} height={40} fill={v === 'cripto' ? '#3A3A40' : '#8A5A2E'} />
        <rect x={-60} y={1140} width={1200} height={260} fill={v === 'cripto' ? '#4A4A55' : '#A8703F'} />
      </g>
      <Piso y={1400} a={v === 'cripto' ? '#3A3E4A' : '#D9C8A8'} b={v === 'cripto' ? '#333744' : '#CBB894'} />
    </Bg>
  );
};

/* praia de Cabo Frio: mar, areia, casinhas brancas, coqueiro */
export const Praia: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={900} fill="#8FD3F5" />
    <circle cx={900} cy={240} r={90} fill="#FFD84D" stroke={INK} strokeWidth={8} />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={120 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <rect x={-60} y={760} width={1200} height={220} fill="#2E9FD8" />
    {W(6, (i) => <path key={i} d={`M${-60 + i * 220 + Math.sin(t * 2 + i) * 20} ${820 + (i % 2) * 60} q40 -24 80 0`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
    {W(4, (i) => <g key={i} stroke={INK} strokeWidth={8}><rect x={-40 + i * 300} y={600} width={220} height={200} fill="#FFFFFF" />
      <path d={`M${-60 + i * 300} 610 L${70 + i * 300} 520 L${200 + i * 300} 610 Z`} fill="#E0662A" />
      <rect x={30 + i * 300} y={680} width={70} height={70} fill="#6FB8FF" strokeWidth={5} /></g>)}
    <rect x={-60} y={980} width={1200} height={940} fill="#F2D9A0" />
    {W(16, (i) => <ellipse key={i} cx={-40 + r(i) * 1180} cy={1020 + r(i + 7) * 880} rx={14} ry={6} fill="#E0C58A" />)}
    <g stroke={INK} strokeWidth={8}>
      <path d="M1000 1300 Q980 1000 1010 800" fill="none" stroke="#8A5A2E" strokeWidth={30} />
      {W(5, (i) => <ellipse key={i} cx={1010 + Math.cos(i * 1.3) * 90} cy={790 + Math.sin(i * 1.3) * 40} rx={110} ry={30} fill="#5E9A3A" transform={`rotate(${i * 72 - 30} ${1010 + Math.cos(i * 1.3) * 90} ${790 + Math.sin(i * 1.3) * 40})`} />)}
    </g>
  </Bg>
);

/* porta à noite com a sirene da polícia */
export const Porta: React.FC<{t: number; sirene?: boolean}> = ({t, sirene}) => {
  const on = Math.floor(t * 4) % 2 === 0;
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1400} fill="#1E2A44" />
      {sirene && <rect x={-60} y={0} width={1200} height={1400} fill={on ? '#E0443A' : '#2f6fd0'} opacity={0.22} />}
      {W(20, (i) => <circle key={i} cx={-40 + r(i) * 1180} cy={40 + r(i + 3) * 300} r={3 + r(i + 5) * 3} fill="#FFFDF5" />)}
      <g stroke={INK} strokeWidth={9}>
        <rect x={60} y={380} width={960} height={1020} fill="#E8DCC6" />
        <path d="M30 400 L540 160 L1050 400 Z" fill="#7A4A2A" />
        <rect x={400} y={820} width={280} height={580} rx={10} fill="#6b4024" />
        <circle cx={640} cy={1120} r={14} fill="#FFD84D" />
        <rect x={120} y={600} width={200} height={200} fill="#FFE07A" /><rect x={760} y={600} width={200} height={200} fill="#FFE07A" />
      </g>
      <Tx x={540} y={760} s={40} fill="#7A4A2A">GAS · CONSULTORIA</Tx>
      <Piso y={1400} a="#4A4A55" b="#40404A" />
    </Bg>
  );
};

/* tribunal */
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

/* sala de casa (com pôster de praia) */
export const Sala: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#F4E3C8" />
    <rect x={-60} y={0} width={1200} height={120} fill="#E8D2AE" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={60} y={340} width={360} height={260} rx={10} fill="#8FD3F5" />
      <rect x={60} y={500} width={360} height={100} fill="#F2D9A0" strokeWidth={0} />
      <circle cx={340} cy={420} r={40} fill="#FFD84D" />
      <rect x={60} y={340} width={360} height={260} rx={10} fill="none" />
      <rect x={640} y={300} width={360} height={440} rx={10} fill="#9ED4F0" />
      <path d="M820 300 V740 M640 520 H1000" />
    </g>
    <text x={240} y={590} fontSize={70} textAnchor="middle">🏖️</text>
    <g stroke={INK} strokeWidth={9}>
      <rect x={-20} y={1000} width={700} height={90} rx={30} fill="#5A8AB8" />
      <rect x={-20} y={1080} width={700} height={200} rx={20} fill="#4A78A4" />
      <rect x={-40} y={960} width={90} height={320} rx={30} fill="#5A8AB8" /><rect x={630} y={960} width={90} height={320} rx={30} fill="#5A8AB8" />
    </g>
    <Piso y={1400} a="#C9A87A" b="#BF9C6C" />
  </Bg>
);

/* aeroporto: painel de voos */
export const Aeroporto: React.FC<{t: number; cancel?: number; titulo?: string; voos?: string[]; ok?: string}> = ({t, cancel = 0, titulo = '✈️ PARTIDAS', voos = ['SALVADOR', 'NATAL', 'MACEIÓ', 'PORTO SEGURO', 'RECIFE'], ok = 'NO HORÁRIO'}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#DCE6EE" />
    <rect x={-60} y={980} width={1200} height={420} fill="#B8C8D8" />
    {W(5, (i) => <rect key={i} x={-60 + i * 260} y={980} width={200} height={420} fill="#9ED4F0" stroke={INK} strokeWidth={6} />)}
    <text x={900} y={1180} fontSize={110}>✈️</text>
    <g stroke={INK} strokeWidth={9}>
      <rect x={60} y={340} width={960} height={560} rx={16} fill="#141B24" />
      <rect x={60} y={340} width={960} height={80} rx={14} fill="#2A3644" />
    </g>
    <Tx x={540} y={396} s={44} fill="#FFD84D">{titulo}</Tx>
    {voos.map((d, i) => <g key={d}>
      <Tx x={110} y={490 + i * 88} s={42} anchor="start" fill="#FFFDF5">{d}</Tx>
      <Tx x={970} y={490 + i * 88} s={42} anchor="end" fill={i < cancel * 5 ? '#FF4D5A' : '#5DFF8A'}>{i < cancel * 5 ? 'CANCELADO' : ok}</Tx></g>)}
    <Piso y={1400} a="#E8EEF2" b="#DCE4EA" />
  </Bg>
);

/* fachada do Banco Central */
export const BancoCentral: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={120} y={330} width={840} height={1090} fill="#3A3E4A" />
      {W(10, (j) => W(6, (k) => <rect key={`${j}${k}`} x={160 + k * 132} y={360 + j * 92} width={100} height={60} fill={(j + k) % 3 ? '#6FB8FF' : '#9ED4F0'} strokeWidth={4} />))}
      <rect x={300} y={1200} width={480} height={220} fill="#2A2A30" />
    </g>
    <rect x={260} y={1240} width={560} height={80} rx={10} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
    <Tx x={540} y={1294} s={44} fill="#1E3A8A">BANCO CENTRAL</Tx>
    <rect x={-60} y={1420} width={1200} height={500} fill="#B8B0A0" />
  </Bg>
);

/* agência bancária (do kit de cenários) */
export const Agencia: React.FC<{t: number}> = ({t}) => <Balcao kind="banco" t={t} />;
