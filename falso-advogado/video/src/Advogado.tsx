import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, ANTONIO, ADV_REAL, RECEPCAO, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx, TelaPix, Nota} from './pixprops';
import {Cobrancas} from './encprops';
import {ZapPhone, Pasta, ZMsg} from './advprops';

/* EP "Falso advogado" — HISTÓRIA em cenários novos: cozinha, varanda e escritório de advocacia. */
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

/* ---------------- COZINHA (manhã) ---------------- */
export const Cozinha: React.FC<{t: number; dia?: string; mes?: string}> = ({t, dia = '10', mes = 'DEZ'}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    {/* azulejo */}
    <rect x={-60} y={0} width={1200} height={1400} fill="#FFF3DC" />
    {W(15, (i) => W(9, (j) => <rect key={`${i}-${j}`} x={-60 + i * 80} y={560 + j * 80} width={76} height={76} fill={(i + j) % 2 ? '#BFE6E0' : '#E6F4F1'} />))}
    {/* armários de cima */}
    <g stroke={INK} strokeWidth={8}>
      {W(3, (i) => <g key={i}><rect x={-40 + i * 210} y={160} width={200} height={300} rx={10} fill="#E0662A" />
        <circle cx={-40 + i * 210 + (i % 2 ? 30 : 170)} cy={320} r={10} fill="#FFD84D" strokeWidth={4} /></g>)}
      {/* janela */}
      <rect x={640} y={170} width={360} height={320} fill="#9FD6F2" />
      <path d="M820 170 V490 M640 330 H1000" />
      <circle cx={940} cy={240} r={36} fill="#FFE29A" strokeWidth={0} />
      {W(3, (i) => <rect key={i} x={660 + i * 110} y={420 - (i % 2) * 40} width={90} height={70 + (i % 2) * 40} fill="#C9D8E8" strokeWidth={4} />)}
      <rect x={620} y={490} width={400} height={24} rx={8} fill="#B07A48" />
      {/* vasinhos na janela */}
      {W(3, (i) => <g key={`v${i}`}><rect x={660 + i * 110} y={440} width={56} height={50} rx={8} fill="#C9553A" strokeWidth={5} />
        <circle cx={688 + i * 110} cy={430} r={26} fill="#3CAB8A" strokeWidth={5} /></g>)}
    </g>
    {/* calendário + relógio */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={860} y={560} width={170} height={190} rx={14} fill="#FFFDF5" />
      <rect x={860} y={560} width={170} height={52} rx={14} fill="#2f6fd0" />
    </g>
    <Tx x={945} y={598} s={30} fill="#fff">{mes}</Tx>
    <Tx x={945} y={710} s={86} fill={INK}>{dia}</Tx>
    <g transform="translate(740 650)" stroke={INK} strokeWidth={6}>
      <circle r={52} fill="#FFFDF5" />
      <path d={`M0 0 L${Math.sin(t * 6) * 38} ${-Math.cos(t * 6) * 38}`} />
      <path d={`M0 0 L${Math.sin(t / 3) * 26} ${-Math.cos(t / 3) * 26}`} strokeWidth={9} />
    </g>
    {/* bancada, fogão, cafeteira e rádio */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-60} y={1000} width={1200} height={44} fill="#8A5A2E" />
      <rect x={-60} y={1044} width={1200} height={300} fill="#F2B040" />
      {W(5, (i) => <g key={i}><rect x={-40 + i * 240} y={1070} width={220} height={250} rx={10} fill="#E8A030" />
        <rect x={50 + i * 240} y={1100} width={40} height={14} rx={7} fill="#6b4024" strokeWidth={4} /></g>)}
      <rect x={120} y={900} width={220} height={100} rx={10} fill="#D8D2C4" />
      {W(2, (i) => <ellipse key={i} cx={175 + i * 110} cy={900} rx={40} ry={12} fill="#3A3A40" />)}
      <rect x={150} y={810} width={90} height={80} rx={12} fill="#C0392B" />
      <rect x={420} y={860} width={90} height={140} rx={14} fill="#3A3A40" />
      <rect x={432} y={930} width={66} height={60} rx={6} fill="#6b4024" />
      <rect x={540} y={910} width={150} height={90} rx={14} fill="#2c9877" />
      <circle cx={580} cy={955} r={24} fill="#FFFDF5" strokeWidth={5} />
      <path d="M620 930 h50 M620 950 h50 M620 970 h50" strokeWidth={5} />
      <path d="M640 910 L680 850" strokeWidth={6} />
    </g>
    {/* vapor do café e notas do rádio */}
    {[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <path key={i} d={`M${445 + i * 14} ${850 - k * 90} q12 -16 0 -32`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8 * (1 - k)} />; })}
    {[0, 1].map((i) => { const k = (t * 0.5 + i / 2) % 1; return <text key={i} x={700 + k * 60} y={880 - k * 120} fontSize={40} opacity={1 - k}>🎵</text>; })}
    {/* chão + tapete */}
    <rect x={-60} y={1344} width={1200} height={600} fill="#D8C4A0" />
    {W(8, (i) => W(6, (j) => <rect key={`${i}-${j}`} x={-60 + i * 150 + (j % 2) * 75} y={1344 + j * 100} width={146} height={96} fill={(i + j) % 2 ? '#CFB890' : '#DCC8A8'} />))}
    <rect x={160} y={1500} width={760} height={140} rx={30} fill="#2f6fd0" stroke={INK} strokeWidth={8} />
    {W(8, (i) => <rect key={i} x={190 + i * 90} y={1530} width={60} height={80} rx={8} fill="#4A80D8" />)}
  </svg>
);

/* ---------------- VARANDA com rede ---------------- */
export const Varanda: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs><linearGradient id="ceuV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8B46A" /><stop offset="1" stopColor="#FFE2B0" /></linearGradient></defs>
    <rect x={-60} y={0} width={1200} height={1300} fill="url(#ceuV)" />
    <circle cx={260} cy={420} r={90} fill="#FFD27A" />
    {W(6, (i) => <path key={i} d={`M${-60 + i * 240} 760 q120 -${120 + r(i) * 80} 240 0 Z`} fill={['#7CB86B', '#6AA85A', '#8AC878'][i % 3]} />)}
    {/* coqueiro */}
    <g stroke={INK} strokeWidth={8}>
      <path d={`M920 1000 q-30 -300 20 -520`} fill="none" strokeWidth={26} stroke="#8A5A2E" />
      {W(5, (i) => <path key={i} d={`M940 480 q${-160 + i * 80} ${-60 + Math.sin(t + i) * 8} ${-200 + i * 100} ${60 + (i % 2) * 40}`} fill="none" strokeWidth={22} stroke="#2c9877" />)}
    </g>
    {/* telhado da varanda */}
    <rect x={-60} y={0} width={1200} height={220} fill="#C0392B" stroke={INK} strokeWidth={8} />
    {W(14, (i) => <path key={i} d={`M${-60 + i * 90} 220 q45 40 90 0`} fill="#A93226" stroke={INK} strokeWidth={6} />)}
    {/* colunas + mureta */}
    <g stroke={INK} strokeWidth={8}>
      {[-20, 1060].map((x) => <rect key={x} x={x} y={220} width={60} height={1000} fill="#FFF3DC" />)}
      <rect x={-60} y={1100} width={1200} height={140} fill="#FFF3DC" />
      {W(14, (i) => <rect key={i} x={-40 + i * 86} y={1110} width={40} height={120} rx={14} fill="#E8D7B0" strokeWidth={5} />)}
    </g>
    {/* rede */}
    <g stroke={INK} strokeWidth={7}>
      <path d="M40 520 L180 700" /><path d="M1040 520 L900 700" />
      <path d={`M180 700 Q540 ${960 + Math.sin(t * 1.4) * 14} 900 700 Q540 ${860 + Math.sin(t * 1.4) * 14} 180 700 Z`} fill="#E0443A" />
      {W(7, (i) => <path key={i} d={`M${260 + i * 90} ${760 + Math.sin(i / 6 * Math.PI) * 120} v40`} stroke="#FFD84D" strokeWidth={8} />)}
    </g>
    {/* chão + vaso + cachorro */}
    <rect x={-60} y={1240} width={1200} height={700} fill="#C9764E" stroke={INK} strokeWidth={8} />
    {W(12, (i) => <path key={i} d={`M${-60 + i * 100} 1240 l-50 700`} stroke="#B4643E" strokeWidth={5} />)}
    <g stroke={INK} strokeWidth={7}>
      <rect x={40} y={1260} width={130} height={150} rx={16} fill="#2f6fd0" />
      <path d="M105 1260 q-80 -170 -20 -300 q50 150 20 300 q60 -180 120 -230 q-10 160 -120 230" fill="#3CAB8A" />
    </g>
    <g transform={`translate(860 ${1420 + Math.sin(t * 2) * 2})`} stroke={INK} strokeWidth={6}>
      <ellipse cx={0} cy={0} rx={80} ry={40} fill="#C98A52" />
      <circle cx={-70} cy={-24} r={34} fill="#C98A52" />
      <path d="M-96 -40 q-20 20 -6 46 M-50 -46 q14 20 0 44" fill="#8A5A2E" strokeWidth={5} />
      <path d={`M76 -6 q30 ${-20 + Math.sin(t * 8) * 16} 40 -40`} fill="none" strokeWidth={10} stroke="#C98A52" />
    </g>
  </svg>
);

/* ---------------- ESCRITÓRIO DE ADVOCACIA (recepção) ---------------- */
export const EscritorioAdv: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#E8DCC8" />
    {W(10, (i) => <rect key={i} x={-60 + i * 130} y={0} width={6} height={1300} fill="#D8CAB0" />)}
    <rect x={-60} y={980} width={1200} height={320} fill="#6b4024" />
    {W(8, (i) => <rect key={i} x={-40 + i * 150} y={1000} width={130} height={280} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={4} />)}
    {/* estantes de livros jurídicos */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-30} y={200} width={420} height={760} fill="#5A3418" />
      {W(4, (j) => <g key={j}>
        <rect x={-10} y={230 + j * 180} width={380} height={150} fill="#3E2410" strokeWidth={4} />
        {W(9, (i) => <rect key={i} x={0 + i * 40} y={230 + j * 180 + 150 - (110 + r(i + j * 9) * 30)} width={34} height={110 + r(i + j * 9) * 30}
          fill={['#8E2A22', '#1E3A8A', '#2c5a3a', '#6b4024'][(i + j) % 4]} strokeWidth={3} />)}
      </g>)}
    </g>
    {/* placa do escritório + diploma + balança */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={470} y={230} width={520} height={120} rx={14} fill="#1E3A8A" />
      <rect x={520} y={420} width={170} height={130} fill="#FFFDF5" />
      <rect x={740} y={420} width={170} height={130} fill="#FFFDF5" />
    </g>
    <Tx x={730} y={306} s={46} fill="#FFD84D">⚖️ ADVOCACIA</Tx>
    <Tx x={605} y={500} s={26} fill="#7A4A2A">DIPLOMA</Tx>
    <Tx x={825} y={500} s={26} fill="#7A4A2A">OAB ✓</Tx>
    {/* balcão de recepção com telefone */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={420} y={760} width={640} height={60} rx={10} fill="#8A5A2E" />
      <rect x={440} y={820} width={600} height={180} fill="#A8703F" />
      <rect x={520} y={700} width={110} height={60} rx={10} fill="#2A2A30" />
      <rect x={880} y={650} width={140} height={110} rx={8} fill="#2A2A30" />
      <rect x={890} y={660} width={120} height={84} fill="#6FB8FF" strokeWidth={0} />
    </g>
    {/* planta e relógio */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={1010} y={1180} width={110} height={130} rx={14} fill="#C9553A" />
      <path d="M1065 1180 q-70 -160 -20 -280 q50 130 20 280 q50 -170 110 -210 q-10 150 -110 210" fill="#3CAB8A" />
    </g>
    <g transform="translate(1020 470)" stroke={INK} strokeWidth={6}>
      <circle r={50} fill="#FFFDF5" />
      <path d={`M0 0 L${Math.sin(t * 6) * 36} ${-Math.cos(t * 6) * 36}`} />
    </g>
    {/* piso */}
    <rect x={-60} y={1300} width={1200} height={640} fill="#B8A080" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 120} 1300 L${540 + (i - 5) * 420} 1920`} stroke="#A89070" strokeWidth={5} />)}
    <ellipse cx={540} cy={1600} rx={520} ry={130} fill="#8E2A22" stroke={INK} strokeWidth={8} />
  </svg>
);

const CelMao: React.FC<{buzz?: boolean; t?: number; ear?: boolean}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#7CE0B0" />
  </g>
);
const Tag: React.FC<{txt: string; bg?: string}> = ({txt, bg = '#E0443A'}) => (
  <div style={{background: bg, border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 52px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's5', 's6', 's15']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const PHONE_SHOCK: Pose = {L: [165, 20], R: [40, -125]};
const EAR: Pose = {L: [8, 0], R: [150, -150]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '⚖️', t: 'SÓ FALTA A TAXA?', c: '#FFD84D', a});
const HOOK_MSG: ZMsg[] = [{txt: ['PROCESSO GANHO ✅'], big: 'R$ 18.000'}, {txt: ['PARA LIBERAR:'], col: '#E0443A', big: 'R$ 2.400', bigCol: '#E0443A'}];

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c} = x;
  const id = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0)?.id ?? 's1';
  const pan = Math.sin(t * 0.5) * 12;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, extra: React.ReactNode = null, back: React.ReactNode = null;
  let cam = 0, scen: 'cozinha' | 'varanda' | 'escritorio' = 'cozinha', dia = '10';
  let m = {x: 760, y: 1320, expr: 'neutral' as any, pose: POSES.down as Pose, walk: null as number | null, holdR: null as React.ReactNode, dy: 0, look: -0.5, wig: 0};
  let pill: Pill = HOOK_PILL(0);

  if (id === 's1') {
    m = {...m, expr: f >= 3 ? 'happy' : 'surprised', pose: f >= 3 ? {L: [160, 20], R: [40, -125]} : PHONE, holdR: <CelMao buzz={f < 12} t={t} />, dy: hop(f, 3, 30)};
    if (after('taxa')) { pill = {i: '💸', t: 'TAXA DE R$ 2.400?', c: '#FF4D5A', a: c.taxa}; m = {...m, expr: 'worried', pose: PHONE, dy: 0}; }
    ui = <Abs x={300} y={830}><ZapPhone msgs={HOOK_MSG} /></Abs>;
    if (f >= 3) extra = <Abs x={760} y={490} s={pop(f, 3)}><Tag txt="R$ 18.000 🤑" bg="#2c9877" /></Abs>;
  }
  if (id === 's2') {
    scen = 'varanda';
    pill = {i: '📁', t: 'PROCESSO TRABALHISTA', c: '#FFFFFF', a: s0};
    m = {...m, x: 780, expr: 'neutral', pose: POSES.hips, look: -0.4};
    ui = <Abs x={300} y={820} s={pop(f, s0)} r={-3}><Pasta /></Abs>;
    if (after('anos')) {
      const y = 2024 + Math.min(2, Math.floor((f - c.anos) / 10));
      pill = {i: '⏳', t: '2 ANOS ESPERANDO', c: '#FFD84D', a: c.anos}; m = {...m, expr: 'sad', pose: POSES.shrug};
      extra = <Abs x={760} y={490} s={pop(f, c.anos)}><Tag txt={`📅 ${y}`} bg="#2f6fd0" /></Abs>;
    }
  }
  if (id === 's3') {
    dia = '9';
    pill = {i: '📲', t: 'MENSAGEM NO WHATSAPP', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz={f < s0 + 20} t={t} />, dy: hop(f, s0 + 2, 20)};
    const checks = [['FOTO', c.foto], ['ESCRITÓRIO', c.nome], ['Nº DO PROCESSO', c.numero]] as [string, number][];
    ui = <>
      <Abs x={300} y={830} s={pop(f, s0)}><ZapPhone msgs={f >= (c.foto ?? 1e9) ? [{txt: ['Bom dia, seu Antônio.', 'Aqui é do escritório.'], col: '#1E120B'}] : []}
        typing={f < (c.foto ?? 1e9) || f < c.numero} t={t} buzz={f < s0 + 20 ? t : 0} /></Abs>
      {checks.map(([l, a], i) => f >= a && <Abs key={l} x={800} y={470 + i * 86} s={pop(f, a)}><Tag txt={`✓ ${l}`} bg="#2c9877" /></Abs>)}
    </>;
    if (after('certinho')) { pill = {i: '✅', t: 'TUDO CERTINHO...', c: '#5DFF8A', a: c.certinho}; m = {...m, expr: 'smile'}; }
  }
  if (id === 's4') {
    dia = '9';
    pill = {i: '🎉', t: 'CAUSA GANHA!', c: '#5DFF8A', a: s0};
    m = {...m, expr: 'happy', pose: {L: [160, 20], R: [40, -125]}, holdR: <CelMao />, dy: Math.abs(Math.sin(t * 6)) * 10};
    const msgs: ZMsg[] = [{txt: ['Parabéns, seu Antônio!', 'CAUSA GANHA ✅'], big: after('valor') ? 'R$ 18.000' : undefined}];
    if (after('liberar')) msgs.push({txt: ['Pra liberar, pague', 'as custas no Pix:'], col: '#E0443A', big: 'R$ 2.400', bigCol: '#E0443A'});
    ui = <Abs x={300} y={830} s={pop(f, s0)}><ZapPhone msgs={msgs} /></Abs>;
    if (after('valor')) { pill = {i: '🤑', t: 'R$ 18 MIL!', c: '#5DFF8A', a: c.valor};
      extra = <>{W(10, (i) => { const k = ((f - c.valor) / 30 + r(i)) % 1;
        return <div key={i} style={{position: 'absolute', left: 560 + r(i + 3) * 420, top: 380 + k * 700, fontSize: 60, opacity: 1 - k, transform: `rotate(${k * 360}deg)`}}>🪙</div>; })}</>; }
    if (after('liberar')) { pill = {i: '💸', t: 'CUSTAS: R$ 2.400 NO PIX', c: '#FF4D5A', a: c.liberar}; m = {...m, expr: 'smile', pose: PHONE, dy: 0}; extra = null; }
  }
  if (id === 's5') {
    pill = {i: '💸', t: 'PAGOU NA HORA', c: '#FF4D5A', a: s0};
    m = {...m, expr: 'smile', pose: PHONE, holdR: <CelMao />};
    if (!after('seguinte')) {
      ui = <Abs x={300} y={830} s={pop(f, s0)}><TelaPix val="R$ 2.400,00" k={Math.min(1, (f - s0) / 10)} copied={f >= s0 + 14} /></Abs>;
      if (f >= s0 + 14) extra = <>{[0, 1, 2].map((i) => { const k = Math.max(0, Math.min(1, (f - s0 - 14 - i * 5) / 18)); if (k <= 0 || k >= 1) return null;
        return <Abs key={i} x={320 + k * 760} y={830 - Math.sin(Math.PI * k) * 300} r={k * 300}><Nota w={150} /></Abs>; })}</>;
    } else {
      dia = '10';
      pill = {i: '📆', t: 'NO DIA SEGUINTE...', c: '#FFFFFF', a: c.seguinte};
      ui = <Abs x={300} y={820} s={pop(f, c.seguinte)}><Cobrancas n={after('imposto') ? 2 : 1} total={after('imposto') ? (f - c.imposto - 10) / 6 : 0}
        labels={[['CUSTAS', 'R$ 2.400'], ['IMPOSTO', 'R$ 3.000']]} soma="= R$ 5.400" /></Abs>;
      if (after('imposto')) { pill = {i: '😱', t: 'MAIS R$ 3 MIL DE "IMPOSTO"', c: '#FF4D5A', a: c.imposto}; m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.imposto, 30)}; cam = -50; }
    }
  }
  if (id === 's6') {
    scen = 'escritorio';
    pill = {i: '📞', t: 'LIGOU PRO ADVOGADO DE VERDADE', c: '#FFFFFF', a: s0};
    m = {...m, x: 820, expr: 'worried', pose: EAR, holdR: <CelMao />, look: -0.6};
    const nem = after('nem');
    back = <>
      <Person P={ADV_REAL} x={560} y={1330} s={0.6} t={t} expr={nem ? 'shock' : 'neutral'} look={0.6} pose={nem ? POSES.shrug : EAR}
        holdR={nem ? undefined : <CelMao />} talk={nem && f < c.nem + 40 ? 0.8 : 0} />
      <Person P={RECEPCAO} x={300} y={1120} s={0.42} t={t} expr={nem ? 'surprised' : 'smile'} look={0.4} pose={POSES.down} />
    </>;
    if (nem) { pill = {i: '😳', t: '"EU NÃO MANDEI NADA!"', c: '#FF4D5A', a: c.nem}; m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.nem, 26)};
      ui = <Abs x={420} y={560} s={pop(f, c.nem)}><Tag txt="NÃO FUI EU! 😳" /></Abs>; }
  }
  if (id === 's15') {
    dia = '11';
    pill = {i: '📆', t: 'NO DIA SEGUINTE...', c: '#FFFFFF', a: s0};
    m = {...m, expr: 'neutral', pose: POSES.hips};
    if (after('vibrou')) { pill = {i: '📳', t: 'O CELULAR VIBROU...', c: '#FFD84D', a: c.vibrou}; m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />}; }
    if (after('saiu')) { pill = HOOK_PILL(c.saiu); m = {...m, expr: 'surprised', pose: PHONE, holdR: <CelMao />};
      ui = <Abs x={300} y={830} s={pop(f, c.saiu)}><ZapPhone msgs={HOOK_MSG} /></Abs>; }
  }

  const Bg = scen === 'varanda' ? <Varanda t={t} /> : scen === 'escritorio' ? <EscritorioAdv t={t} /> : <Cozinha t={t} dia={dia} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${pan + cam}px)`}}>
        {Bg}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {back}
          <Person P={ANTONIO} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} walk={m.walk} look={m.look}
            holdR={m.holdR ?? undefined} wiggle={m.wig} />
        </svg>
      </div>
      {ui}
      {extra}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
