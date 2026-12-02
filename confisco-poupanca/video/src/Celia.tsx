import React from 'react';
import {Person, CELIA, BANCARIO, FILA, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Grupo, Poupanca, CMsg} from './cprops';
import {camera, cutFlash} from './camera';

/* EP "Confisco da poupança" — HISTÓRIA dentro da agência bancária, em 3 ambientes:
   v0 saguão com caixas e painel de senha · v1 área dos caixas eletrônicos · v2 mesa do gerente.
   Câmera viva só na cena; cartões e celular fixos e retos. */
const INK = '#262321';
const FPS = 30;
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;

/* ---------------- AGÊNCIA BANCÁRIA ---------------- */
export const Agencia: React.FC<{t: number; v: number; senha?: number}> = ({t, v, senha = 47}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1320} fill="#E4E8EE" />
    <rect x={-60} y={0} width={1200} height={150} fill="#1E3A8A" />
    {W(5, (i) => <rect key={i} x={-20 + i * 240} y={112} width={180} height={20} rx={8} fill="#FFFDF0" stroke={INK} strokeWidth={5} />)}
    {/* faixa institucional + logo */}
    <rect x={-60} y={150} width={1200} height={70} fill="#FFD84D" stroke={INK} strokeWidth={6} />
    <Tx x={540} y={200} s={44} fill="#1E3A8A">🏦 BANCO DO POVO</Tx>
    {v === 0 && <g>
      {/* painel de senha */}
      <g stroke={INK} strokeWidth={7}><rect x={700} y={270} width={300} height={150} rx={14} fill="#111" /></g>
      <Tx x={850} y={318} s={28} fill="#9CC3FF">SENHA</Tx>
      <Tx x={850} y={396} s={74} fill={Math.floor(t * 1.5) % 2 ? '#FF4D5A' : '#FFD84D'}>{`A${String(senha).padStart(3, '0')}`}</Tx>
      {/* balcão dos caixas com vidro */}
      <g stroke={INK} strokeWidth={8}>
        {W(3, (i) => <g key={i} transform={`translate(${-20 + i * 360} 0)`}>
          <rect x={0} y={600} width={330} height={330} fill="#C9D8E8" opacity={0.6} />
          <rect x={0} y={560} width={330} height={50} rx={8} fill="#1E3A8A" />
          <rect x={0} y={930} width={330} height={190} fill="#8A5A2E" />
          <rect x={0} y={910} width={330} height={30} fill="#6B4024" />
          <text x={165} y={596} fontSize={30} fontFamily="InterD" fontWeight={900} fill="#FFD84D" textAnchor="middle" stroke="none">{`CAIXA ${i + 1}`}</text>
        </g>)}
      </g>
      {/* cartaz */}
      <g stroke={INK} strokeWidth={6}><rect x={40} y={270} width={300} height={200} rx={12} fill="#FFFDF5" /></g>
      <Tx x={190} y={340} s={30} fill="#2c9877">POUPANÇA</Tx>
      <Tx x={190} y={400} s={44} fill="#1E3A8A">RENDE TODO</Tx>
      <Tx x={190} y={446} s={44} fill="#1E3A8A">MÊS 💰</Tx>
    </g>}
    {v === 1 && <g stroke={INK} strokeWidth={8}>
      {W(4, (i) => <g key={i} transform={`translate(${-20 + i * 290} 0)`}>
        <rect x={0} y={420} width={250} height={700} rx={16} fill="#5A6470" />
        <rect x={30} y={470} width={190} height={150} rx={10} fill={i === 1 ? '#6FB8FF' : '#2A3A5E'} />
        <rect x={50} y={660} width={150} height={110} rx={8} fill="#D8D2C4" strokeWidth={5} />
        {W(9, (k) => <rect key={k} x={60 + (k % 3) * 46} y={670 + Math.floor(k / 3) * 32} width={36} height={24} rx={4} fill="#fff" strokeWidth={3} />)}
        <rect x={60} y={820} width={130} height={20} rx={8} fill="#1E1E24" />
        <rect x={0} y={1060} width={250} height={60} fill="#3A3A40" />
      </g>)}
      <text x={540} y={340} fontSize={46} fontFamily="InterD" fontWeight={900} fill="#1E3A8A" textAnchor="middle" stroke="none">AUTOATENDIMENTO 24H</text>
    </g>}
    {v === 2 && <g stroke={INK} strokeWidth={8}>
      <rect x={40} y={300} width={420} height={260} rx={12} fill="#FFFDF5" />
      <rect x={560} y={260} width={460} height={340} fill="#9FD6F2" />
      <path d="M790 260 V600 M560 430 H1020" />
      <rect x={160} y={880} width={760} height={50} rx={10} fill="#8A5A2E" />
      <rect x={180} y={930} width={720} height={220} fill="#A8703F" />
      <rect x={640} y={780} width={180} height={110} rx={10} fill="#2A2A30" /><rect x={650} y={790} width={160} height={84} fill="#6FB8FF" strokeWidth={0} />
      <rect x={260} y={830} width={110} height={50} rx={8} fill="#fff" strokeWidth={5} />
      <rect x={-30} y={1080} width={110} height={140} rx={14} fill="#C9553A" />
      <path d="M25 1080 q-70 -180 -20 -300 q50 150 20 300 q50 -180 110 -230 q-10 160 -110 230" fill="#3CAB8A" />
    </g>}
    {v === 2 && <g><Tx x={250} y={380} s={34} fill="#1E3A8A">GERÊNCIA</Tx><Tx x={250} y={440} s={28} fill="#7A6A5A">ATENDIMENTO</Tx><Tx x={250} y={490} s={28} fill="#7A6A5A">PESSOA FÍSICA</Tx></g>}
    {/* piso */}
    <rect x={-60} y={1300} width={1200} height={640} fill="#CFC6B8" />
    {W(8, (i) => W(5, (j) => <rect key={`${i}-${j}`} x={-60 + i * 150} y={1300 + j * 130} width={146} height={126} fill={(i + j) % 2 ? '#C4BAAA' : '#D8D0C2'} />))}
  </svg>
);

const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#7CE0B0" />
  </g>
);
const Tag: React.FC<{txt: string; bg?: string}> = ({txt, bg = '#E0443A'}) => (
  <div style={{background: bg, border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 52px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's13']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const SHOCK: Pose = {L: [165, 20], R: [165, 20]};
const SHOCK_PHONE: Pose = {L: [165, 20], R: [40, -125]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '🏦', t: 'VÃO PEGAR SUA POUPANÇA?', c: '#FFD84D', a});
const VIDEO_MSG: CMsg = {from: 'TIA NEIDE', txt: ['VÃO CONFISCAR A', 'POUPANÇA! SAQUE HOJE!'], red: true, video: true};

/* coluna fixa dos cartões: x 300 · etiquetas: x 760 */
export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, tag: React.ReactNode = null, back: React.ReactNode = null;
  let v = 0;
  let m = {x: 770, y: 1330, expr: 'neutral' as any, pose: POSES.down as Pose, holdR: null as React.ReactNode, dy: 0, look: -0.5};
  let pill: Pill = HOOK_PILL(0);

  if (id === 's1') {
    m = {...m, expr: 'shock', pose: SHOCK_PHONE, holdR: <CelMao />, dy: hop(f, 2, 32)};
    ui = <Abs x={300} y={860}><Grupo msgs={[VIDEO_MSG]} /></Abs>;
    if (f >= 3) tag = <Abs x={760} y={540} s={pop(f, 3)}><Tag txt="R$ 40 MIL 😱" /></Abs>;
  }
  if (id === 's2') {
    v = 0;
    pill = {i: '🐷', t: 'R$ 40 MIL NA POUPANÇA', c: '#5DFF8A', a: s0};
    m = {...m, expr: 'happy', pose: POSES.hips};
    ui = <Abs x={300} y={800} s={pop(f, s0)}><Poupanca /></Abs>;
    if (after('juntou')) { pill = {i: '❤️', t: 'JUNTOU A VIDA INTEIRA', c: '#FFFFFF', a: c.juntou}; m = {...m, expr: 'smile', pose: {L: [70, -20], R: [70, -20]}}; }
  }
  if (id === 's3') {
    v = 1;
    pill = {i: '📲', t: 'VÍDEO NO GRUPO DA FAMÍLIA', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz={f < s0 + 20} t={t} />};
    ui = <Abs x={300} y={860} s={pop(f, s0)}><Grupo msgs={[VIDEO_MSG]} buzz={f < s0 + 20 ? t : 0} /></Abs>;
    if (after('confiscar')) { pill = {i: '🚨', t: '"VÃO CONFISCAR!"', c: '#FF4D5A', a: c.confiscar}; m = {...m, expr: 'shock', pose: SHOCK_PHONE, dy: hop(f, c.confiscar, 30)}; }
    if (after('saca')) { pill = {i: '🏃', t: '"SACA TUDO HOJE!"', c: '#FF4D5A', a: c.saca}; tag = <Abs x={760} y={520} s={pop(f, c.saca)}><Tag txt="SACA HOJE!" /></Abs>; }
    if (after('desesperada')) { pill = {i: '😱', t: 'ELA FICOU DESESPERADA', c: '#FF4D5A', a: c.desesperada}; m = {...m, expr: 'shock', pose: SHOCK, holdR: null, dy: hop(f, c.desesperada, 34)}; }
  }
  if (id === 's4') {
    v = 2;
    pill = {i: '👔', t: 'MENSAGEM DO "GERENTE"', c: '#FFFFFF', a: s0};
    m = {...m, x: 800, expr: 'worried', pose: PHONE, holdR: <CelMao buzz={f < s0 + 15} t={t} />};
    const msgs: CMsg[] = [{from: '👔 GERENTE (NÚMERO NOVO)', txt: ['Transfere tudo pra', 'uma CONTA SEGURA,', 'antes que bloqueiem!'], red: after('transfere')}];
    ui = <Abs x={300} y={860} s={pop(f, s0)}><Grupo title="GERENTE 👔" msgs={msgs} /></Abs>;
    if (after('transfere')) { pill = {i: '💸', t: '"TRANSFERE PRA CONTA SEGURA"', c: '#FF4D5A', a: c.transfere}; m = {...m, expr: 'worried', pose: PHONE}; }
    if (after('bloqueiem')) { pill = {i: '⏰', t: '"ANTES QUE BLOQUEIEM!"', c: '#FF4D5A', a: c.bloqueiem}; m = {...m, expr: 'shock', pose: SHOCK_PHONE, dy: hop(f, c.bloqueiem, 26)}; }
  }
  if (id === 's13') {
    v = 1;
    pill = {i: '📆', t: 'NO DIA SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'smile', pose: POSES.hips};
    if (after('outro')) { pill = {i: '📲', t: 'OUTRO VÍDEO NO GRUPO', c: '#FFD84D', a: c.outro}; m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />}; }
    if (after('pix')) { pill = HOOK_PILL(c.pix); m = {...m, expr: 'shock', pose: SHOCK_PHONE, holdR: <CelMao />, dy: hop(f, c.pix, 30)};
      ui = <Abs x={300} y={860} s={pop(f, c.pix)}><Grupo msgs={[{from: 'TIA NEIDE', txt: ['AGORA VÃO', 'CONFISCAR O PIX! 🚨'], red: true, video: true}]} /></Abs>; }
  }
  if (v === 0) back = <>{FILA.slice(0, 3).map((sp, i) => <Person key={i} P={sp} x={90 + i * 120} y={1240} s={0.4} t={t} expr="neutral" pose={POSES.down} look={0.5} />)}
    <Person P={BANCARIO} x={540} y={1110} s={0.36} t={t} expr="smile" look={0.3} pose={POSES.down} /></>;
  if (v === 1) back = <>{FILA.slice(1, 3).map((sp, i) => <Person key={i} P={sp} x={180 + i * 290} y={1250} s={0.42} t={t} expr="neutral" pose={{L: [40, -90], R: [40, -90]}} look={-0.6} />)}</>;
  if (v === 2) back = <Person P={BANCARIO} x={420} y={1160} s={0.46} t={t} expr="neutral" look={0.6} pose={POSES.down} />;

  const face = {x: m.x, y: m.y - m.dy - 450};
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], face, 1.3);
  const flash = cutFlash(f, shots);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        <Agencia t={t} v={v} senha={47 + Math.floor(f / 90)} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {back}
          <Person P={CELIA} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} look={m.look} holdR={m.holdR ?? undefined} />
        </svg>
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
