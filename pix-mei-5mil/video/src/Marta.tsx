import React from 'react';
import {Spec, BENTO} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Calendar} from './props';
import {DiaStamp} from './mprops';
import {useStage, Render, Escritorio, Bg, Piso, Abs, CelMao, INK, RED, G, W, hop, SHOCK, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "MEI vai receber R$ 5 mil?" — Pix MEI: programa previsto para 2027, sem inscrição nem pagamento hoje.
   Caso fictício (Marta, manicure MEI). Personagens genéricos, sem logos. */
export const MARTA: Spec = {skin: '#d9a07a', hair: 'bun', hairCol: '#3a2216', shirt: '#F4EFE4', apron: '#E86FA6', pants: '#4a4a6a', seed: 838};
const CLI: Spec = {skin: '#a8714c', hair: 'long', hairCol: '#1e1410', shirt: '#6FA8DC', pants: '#3a3a44', seed: 91};
const GOLP: Spec = {skin: '#4a4452', hair: 'bald', hairCol: '#1a1620', shirt: '#2a2630', pants: '#1f1c24', seed: 13};
const SPECS = {marta: MARTA, cli: CLI, golp: GOLP, bento: BENTO};
const ORDER = ['marta', 'cli', 'golp', 'bento'];
export const STORY = new Set(Array.from({length: 20}, (_, i) => `m${i + 1}`));
const BLUE = '#1E3A8A', PINK = '#E86FA6', ZAP = '#25B864';
const cl = (v: number) => Math.max(0, Math.min(1, v));

const stampTop = (f: number, txt: string, at: number, col: string, dur = 50) =>
  f >= at && f < at + dur ? <Abs x={540} y={330} s={0.52}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
const OPEN = {L: [70, -20] as [number, number], R: [70, -20] as [number, number]};
const SPLIT = {L: [100, -30] as [number, number], R: [100, -30] as [number, number]};
const FWD = {L: [8, 0] as [number, number], R: [72, -15] as [number, number]};
const FWDL = {L: [72, -15] as [number, number], R: [8, 0] as [number, number]};
const TWO = {L: [150, 15] as [number, number], R: [150, 15] as [number, number]};
const GRAB = {L: [95, -5] as [number, number], R: [8, 0] as [number, number]};
const SIGN = {L: [8, 0] as [number, number], R: [40, -110] as [number, number]};
type Gest = [number, any, string, ('up' | null)?];
const gesto = (f: number, list: Gest[]) => {
  let g = list[0];
  for (const x of list) if (f >= x[0]) g = x;
  const alt = Math.floor((f - g[0]) / 150) % 2 === 1;
  return alt ? {pose: 'hips' as any, expr: 'smile', finger: null} : {pose: g[1], expr: g[2], finger: g[3] ?? null};
};

/* capuz do golpista (espaço da cabeça: centro 0,213 raio 213) */
const Capuz: React.FC = () => (
  <path fillRule="evenodd" d="M-280 260 Q-290 -40 0 -70 Q290 -40 280 260 L300 520 H-300 Z M-175 250 Q-175 60 0 50 Q175 60 175 250 Q175 400 0 410 Q-175 400 -175 250 Z"
    fill="#2E2A36" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
);
/* placa na mão do Bento */
const PlacaMao: React.FC<{txt: string; col?: string}> = ({txt, col = RED}) => (
  <g transform="translate(-10 -120)">
    <rect x={-8} y={60} width={16} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={6} />
    <rect x={-160} y={-50} width={320} height={120} rx={16} fill={col} stroke={INK} strokeWidth={9} />
    <Tx x={0} y={30} s={54} fill="#fff">{txt}</Tx>
  </g>
);
/* salão de manicure */
export const Salao: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#F8DCE6" />
    <rect x={-60} y={0} width={1200} height={110} fill="#F2C4D4" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={300} y={330} width={480} height={90} rx={16} fill="#FFFDF5" />
      <rect x={40} y={480} width={210} height={160} rx={8} fill="#FFF6D8" />
      <rect x={60} y={500} width={170} height={120} fill="none" strokeWidth={4} />
      <circle cx={145} cy={600} r={16} fill="#E0B02A" strokeWidth={4} />
      {[0, 1].map((j) => <rect key={j} x={780} y={500 + j * 150} width={300} height={18} fill="#C98A5A" />)}
      {W(2, (j) => W(6, (i) => <g key={`${i}${j}`}><rect x={790 + i * 48} y={430 + j * 150} width={30} height={70} rx={8} fill={['#E0443A', PINK, '#9B4DCA', '#F28C28', '#2E86DE', '#E0443A'][(i + j) % 6]} strokeWidth={4} />
        <rect x={798 + i * 48} y={412 + j * 150} width={14} height={20} fill="#333" strokeWidth={3} /></g>))}
      <rect x={340} y={980} width={400} height={50} rx={10} fill="#FFFDF5" />
      <rect x={360} y={1030} width={30} height={260} fill="#ddd" /><rect x={690} y={1030} width={30} height={260} fill="#ddd" />
    </g>
    <Tx x={540} y={392} s={46} fill={PINK}>💅 MARTA UNHAS — MEI</Tx>
    <Tx x={145} y={540} s={20} fill="#7A6A5A">CERTIFICADO</Tx><Tx x={145} y={568} s={20} fill="#7A6A5A">MEI</Tx>
    <Piso y={1420} a="#E8C9B0" b="#DDBBA0" />
  </Bg>
);
/* prédio público genérico */
const Governo: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <path d="M80 560 L540 330 L1000 560 Z" fill="#F4EFE4" />
      <rect x={100} y={560} width={880} height={60} fill="#E5DCC8" />
      {W(6, (i) => <rect key={i} x={140 + i * 150} y={620} width={70} height={640} fill="#F4EFE4" />)}
      <rect x={80} y={1260} width={920} height={80} fill="#E5DCC8" /><rect x={40} y={1340} width={1000} height={80} fill="#D8CDB4" />
    </g>
    <Tx x={540} y={520} s={44} fill={BLUE}>🏛️ GOVERNO</Tx>
    <rect x={-60} y={1420} width={1200} height={500} fill="#B8B0A0" />
  </Bg>
);
const Gancho: React.FC = () => (
  <svg width={820} height={200} viewBox="0 0 820 200" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={808} height={188} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={410} y={86} s={62} fill={INK}>MEI VAI RECEBER</Tx>
    <Tx x={410} y={168} s={84} fill={G}>R$ 5 MIL?</Tx>
  </svg>
);
const Notif: React.FC<{t: number; big?: boolean}> = ({t, big}) => {
  const p = 1 + 0.04 * Math.sin(t * 10);
  return (
    <svg width={640} height={200} viewBox="0 0 640 200" style={{overflow: 'visible'}}>
      <g transform={`translate(320 100) scale(${p}) translate(-320 -100)`}>
        <rect x={6} y={6} width={628} height={188} rx={30} fill="#FFFDF5" stroke={ZAP} strokeWidth={12} />
        <circle cx={90} cy={100} r={56} fill={ZAP} stroke={INK} strokeWidth={6} /><text x={90} y={124} fontSize={64} textAnchor="middle">💬</text>
        <Tx x={380} y={82} s={big ? 40 : 38} fill={INK}>Pix MEI liberado!</Tx>
        <Tx x={380} y={156} s={62} fill={G}>R$ 5.000 ✨</Tx>
      </g>
    </svg>
  );
};
/* celular grande com mensagem e botão */
const Tela: React.FC<{t: number; dedo?: number; link?: boolean}> = ({t, dedo = 0, link}) => {
  const blink = Math.floor(t * 4) % 2 === 0;
  return (
    <svg width={620} height={620} viewBox="0 0 620 620" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={608} height={608} rx={54} fill="#22262E" stroke={INK} strokeWidth={10} />
      <rect x={30} y={40} width={560} height={550} rx={28} fill="#ECE5DD" />
      <rect x={30} y={40} width={560} height={80} rx={28} fill={ZAP} /><Tx x={310} y={96} s={38} fill="#fff">💬 NÚMERO DESCONHECIDO</Tx>
      <rect x={50} y={140} width={520} height={link ? 300 : 240} rx={22} fill="#fff" stroke="#ccc" strokeWidth={3} />
      {link ? <><Tx x={310} y={205} s={44} fill={INK}>Pix MEI: confirme</Tx><Tx x={310} y={260} s={44} fill={INK}>seus dados 👇</Tx>
        <Tx x={310} y={340} s={40} fill="#2E6BD6">pixmei-libera.xyz</Tx><Tx x={310} y={392} s={40} fill="#2E6BD6">/cadastro ⚠️</Tx>
        <text x={310} y={560} fontSize={120} textAnchor="middle" opacity={0.85}>🎭</text></>
        : <><Tx x={310} y={205} s={44} fill={INK}>Cadastre-se agora</Tx><Tx x={310} y={260} s={44} fill={INK}>e receba</Tx><Tx x={310} y={345} s={76} fill={G}>R$ 5.000</Tx></>}
      {!link && <><rect x={90} y={420} width={440} height={120} rx={28} fill={blink ? '#25B864' : '#1E9A50'} stroke={INK} strokeWidth={8} />
        <Tx x={310} y={496} s={42} fill="#fff">CADASTRAR AGORA</Tx></>}
      {dedo > 0 && <text x={330} y={640 + 50 * (1 - dedo)} fontSize={150} textAnchor="middle">👆</text>}
    </svg>
  );
};
const Placa: React.FC<{txt: string; col: string; ico?: string; sub?: string; x?: boolean}> = ({txt, col, ico, sub, x}) => (
  <svg width={680} height={sub ? 260 : 200} viewBox={`0 0 680 ${sub ? 260 : 200}`} style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={668} height={(sub ? 260 : 200) - 12} rx={28} fill="#FFFDF5" stroke={col} strokeWidth={14} />
    {ico && <text x={90} y={130} fontSize={90} textAnchor="middle">{ico}</text>}
    <Tx x={ico ? 390 : 340} y={122} s={Math.min(70, (ico ? 920 : 1150) / txt.length)} fill={col}>{txt}</Tx>
    {sub && <Tx x={ico ? 390 : 340} y={210} s={48} fill="#7A6A5A">{sub}</Tx>}
    {x && <path d="M40 40 L640 160 M640 40 L40 160" stroke={RED} strokeWidth={16} strokeLinecap="round" />}
  </svg>
);
const Ida: React.FC<{n: number}> = ({n}) => (
  <svg width={760} height={330} viewBox="0 0 760 330" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={318} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <rect x={40} y={60} width={250} height={110} rx={18} fill={G} stroke={INK} strokeWidth={7} /><Tx x={165} y={132} s={52} fill="#fff">R$ 5.000</Tx>
    <path d="M310 115 H520" stroke={INK} strokeWidth={14} /><path d="M510 85 L560 115 L510 145 Z" fill={INK} />
    <text x={650} y={150} fontSize={100} textAnchor="middle">💼</text>
    <Tx x={650} y={200} s={30} fill={INK}>SEU NEGÓCIO</Tx>
    {n >= 1 && <><rect x={150} y={230} width={460} height={72} rx={16} fill={G} stroke={INK} strokeWidth={6} /><Tx x={380} y={281} s={44} fill="#fff">SEM DEVOLVER ✅</Tx></>}
  </svg>
);
const Tres: React.FC<{n: number}> = ({n}) => (
  <svg width={780} height={300} viewBox="0 0 780 300" style={{overflow: 'visible'}}>
    {[['🔌', 'MÁQUINA'], ['🧰', 'FERRAMENTA'], ['💺', 'CADEIRA NOVA']].map(([e, l], i) => i < n &&
      <g key={l}><rect x={10 + i * 258} y={10} width={240} height={280} rx={26} fill="#FFFDF5" stroke={PINK} strokeWidth={10} />
        <text x={130 + i * 258} y={150} fontSize={110} textAnchor="middle">{e}</text><Tx x={130 + i * 258} y={250} s={l.length > 9 ? 30 : 36} fill={INK}>{l}</Tx></g>)}
  </svg>
);
const Cortina: React.FC<{luz: number; t: number}> = ({luz, t}) => (
  <svg width={700} height={420} viewBox="0 0 700 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={688} height={408} rx={28} fill="#2A2638" stroke={INK} strokeWidth={10} />
    {luz > 0 && <path d={`M700 120 L380 ${60 - 30 * luz} L380 ${360 + 30 * luz} Z`} fill="#FFF3A0" opacity={0.55 * luz} />}
    <g transform="translate(220 70) scale(0.55)"><Calendar top="ABERTURA" day="2027" /></g>
    <path d={`M40 30 Q${200 - 60 * luz} 200 ${300 - 140 * luz} 400 L40 400 Z`} fill="#8E2A3A" stroke={INK} strokeWidth={8} />
    {W(4, (i) => <path key={i} d={`M${70 + i * 50} 40 Q${80 + i * 45 - 40 * luz} 220 ${90 + i * 40 - 60 * luz} 390`} stroke="#6A1E2A" strokeWidth={7} fill="none" />)}
    {luz > 0.5 && <Tx x={520} y={390} s={34} fill="#FFF3A0">🔦 ACHEI!</Tx>}
  </svg>
);
const Fechado: React.FC<{n: number}> = ({n}) => (
  <svg width={760} height={430} viewBox="0 0 760 430" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <rect x={20} y={20} width={300} height={400} rx={14} fill="#A0703E" />
      <rect x={50} y={50} width={240} height={150} rx={8} fill="#8A5A2E" /><circle cx={270} cy={250} r={16} fill="#E0B02A" />
    </g>
    <rect x={10} y={210} width={320} height={110} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
    <Tx x={170} y={258} s={36} fill="#fff">INSCRIÇÕES</Tx><Tx x={170} y={304} s={36} fill="#fff">FECHADAS</Tx>
    {n >= 2 && <g transform="translate(380 20)">
      <rect x={0} y={0} width={360} height={300} rx={26} fill="#8A94A6" stroke={INK} strokeWidth={9} />
      <rect x={30} y={30} width={300} height={240} rx={16} fill="#A8B2C2" stroke={INK} strokeWidth={6} />
      <text x={180} y={200} fontSize={140} textAnchor="middle">🔒</text>
      <rect x={-10} y={320} width={380} height={80} rx={16} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
      <Tx x={180} y={374} s={38} fill={INK}>PAGAMENTO HOJE</Tx>
      <path d="M10 330 L360 390 M360 330 L10 390" stroke={RED} strokeWidth={14} strokeLinecap="round" />
    </g>}
  </svg>
);
const Riscadas: React.FC<{n: number}> = ({n}) => (
  <svg width={700} height={480} viewBox="0 0 700 480" style={{overflow: 'visible'}}>
    {['💸 TAXA', '🏦 DEPÓSITO', '🔑 CHAVE PIX'].map((l, i) => i < n &&
      <g key={l}><rect x={60} y={10 + i * 158} width={580} height={130} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
        <Tx x={350} y={95 + i * 158} s={60} fill={INK}>{l}</Tx>
        <path d={`M90 ${75 + i * 158} H610`} stroke={RED} strokeWidth={16} strokeLinecap="round" /></g>)}
  </svg>
);
const MaoCel: React.FC<{t: number}> = ({t}) => (
  <svg width={600} height={560} viewBox="0 0 600 560" style={{overflow: 'visible'}}>
    <rect x={160} y={120} width={280} height={430} rx={40} fill="#22262E" stroke={INK} strokeWidth={10} />
    <rect x={180} y={160} width={240} height={360} rx={18} fill="#ECE5DD" />
    <text x={300} y={100 - 20 * Math.sin(t * 6)} fontSize={150} textAnchor="middle">🤲</text>
    <rect x={20} y={0 - 10} width={560} height={80} rx={20} fill={RED} stroke={INK} strokeWidth={7} opacity={0} />
    <rect x={170} y={300} width={260} height={130} rx={16} fill="#fff" stroke="#ccc" strokeWidth={3} />
    <Tx x={300} y={350} s={36} fill={INK}>Pra liberar,</Tx><Tx x={300} y={402} s={34} fill={RED}>pague R$ 49,90</Tx>
  </svg>
);
const GovBr: React.FC<{n: number}> = ({n}) => (
  <svg width={720} height={460} viewBox="0 0 720 460" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={708} height={330} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <rect x={6} y={6} width={708} height={80} rx={26} fill="#E8EEF6" stroke={INK} strokeWidth={10} />
    <text x={60} y={64} fontSize={44}>🔒</text>
    <rect x={110} y={26} width={560} height={44} rx={22} fill="#fff" stroke={G} strokeWidth={5} />
    <Tx x={390} y={60} s={30} fill={G}>https://www.gov.br</Tx>
    <Tx x={360} y={230} s={130} fill={BLUE}>gov.br</Tx>
    <Tx x={360} y={300} s={34} fill={G}>🔒 SITE OFICIAL</Tx>
    {n >= 1 && <><rect x={120} y={360} width={480} height={86} rx={18} fill={G} stroke={INK} strokeWidth={7} />
      <Tx x={360} y={418} s={42} fill="#fff">SÓ NO SITE OFICIAL</Tx></>}
  </svg>
);
const Edital: React.FC<{n: number}> = ({n}) => (
  <svg width={760} height={430} viewBox="0 0 760 430" style={{overflow: 'visible'}}>
    <g transform="rotate(-3 160 200)"><rect x={20} y={20} width={280} height={360} rx={12} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
      <Tx x={160} y={80} s={40} fill={INK}>EDITAL</Tx>
      {W(6, (i) => <rect key={i} x={50} y={110 + i * 34} width={220 - (i % 2) * 50} height={12} rx={6} fill="#C8C0B0" />)}
      <circle cx={210} cy={320} r={54} fill="none" stroke={G} strokeWidth={8} /><Tx x={210} y={330} s={22} fill={G}>REGRA</Tx></g>
    <g transform="translate(340 60)">
      {W(5, (i) => { const w = i < 2; return <g key={i} transform={`translate(${i * 80} 0)`}>
        <circle cx={30} cy={60} r={30} fill={['#d9a07a', '#a8714c', '#f0c7a0', '#c08a5e', '#8a5a3a'][i]} stroke={INK} strokeWidth={6} />
        {w && <path d="M0 50 Q30 0 60 50 L64 100 H-4 Z" fill="#3a2216" opacity={0.85} />}
        <rect x={0} y={96} width={60} height={110} rx={20} fill={w ? PINK : '#9AA4B2'} stroke={INK} strokeWidth={6} /></g>; })}
      <path d="M-10 230 H400" stroke={INK} strokeWidth={6} strokeDasharray="14 10" />
      <Tx x={40} y={275} s={30} fill={PINK}>👩 1º</Tx>
    </g>
    {n >= 1 && <><rect x={360} y={330} width={380} height={86} rx={18} fill={PINK} stroke={INK} strokeWidth={7} />
      <Tx x={550} y={388} s={44} fill="#fff">PRIORIDADE</Tx></>}
  </svg>
);
const Gaveta: React.FC<{n: number}> = ({n}) => (
  <svg width={720} height={380} viewBox="0 0 720 380" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={300} height={368} rx={40} fill="#22262E" stroke={INK} strokeWidth={10} />
    <rect x={26} y={50} width={260} height={290} rx={18} fill="#ECE5DD" />
    <text x={156} y={210} fontSize={110} textAnchor="middle">🗑️</text>
    <Tx x={156} y={290} s={28} fill={RED}>APAGADA ✅</Tx>
    {n >= 2 && <g transform="translate(340 100)" stroke={INK} strokeWidth={9}>
      <rect x={0} y={0} width={360} height={260} rx={14} fill="#C98A5A" />
      <rect x={20} y={-40} width={320} height={120} fill="#7BC67E" strokeWidth={6} />
      <rect x={0} y={80} width={360} height={180} rx={14} fill="#B07040" />
      <rect x={140} y={150} width={80} height={24} rx={12} fill="#E0B02A" strokeWidth={5} />
      <Tx x={180} y={20} s={40} fill="#fff" >R$</Tx>
    </g>}
  </svg>
);
const Escolha: React.FC = () => (
  <svg width={900} height={300} viewBox="0 0 900 300" style={{overflow: 'visible'}}>
    {[[10, 'CHEGOU', '📩', RED], [480, 'NÃO CHEGOU', '🙅', G]].map(([x, l, e, c]: any) =>
      <g key={l}><rect x={x} y={10} width={410} height={280} rx={30} fill="#FFFDF5" stroke={c} strokeWidth={14} />
        <text x={x + 205} y={140} fontSize={110} textAnchor="middle">{e}</text><Tx x={x + 205} y={250} s={l.length > 7 ? 54 : 64} fill={c}>{l}</Tx></g>)}
  </svg>
);
const Baloes: React.FC<{t: number; k: number}> = ({t, k}) => (
  <svg width={900} height={560} viewBox="0 0 900 560" style={{overflow: 'visible'}}>
    {W(6, (i) => { const p = ((t * 0.5 + i / 6) % 1) * k; const l = i % 2 ? 'NÃO CHEGOU' : 'CHEGOU'; const c = i % 2 ? G : RED;
      const x = 120 + (i % 3) * 300; const w = l.length * 26 + 50;
      return <g key={i} transform={`translate(${x - w / 2} ${520 - p * 520})`} opacity={p < 0.08 ? 0 : 1 - Math.max(0, p - 0.85) * 6}>
        <rect x={0} y={0} width={w} height={74} rx={22} fill="#FFFDF5" stroke={c} strokeWidth={8} />
        <path d={`M30 70 L22 100 L56 72`} fill="#FFFDF5" stroke={c} strokeWidth={6} /><Tx x={w / 2} y={50} s={36} fill={c}>{l}</Tx></g>; })}
  </svg>
);

export const MartaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {marta: [300], bento: [830]});
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  const at = (k: string) => (after(k) ? c[k] : 1e9);
  let bg: React.ReactNode = <Salao t={t} />;
  const golp = (o: any) => on('golp', {hat: <Capuz />, ...o});
  const lei = () => { bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />; };
  switch (id) {
    case 'm1': case 'm20': {
      const fim = id === 'm20';
      on('marta', {x: 300, expr: fim ? 'smile' : 'surprised', pose: PHONE, hold: <CelMao buzz={!fim} t={t} />, look: 0.2});
      on('bento', {x: 830, expr: fim ? 'happy' : 'worried', pose: SIGN, hold: <PlacaMao txt="CUIDADO" />, look: -0.4}); st.focus = ['marta', 'bento'];
      if (!fim) {
        if (after('dz')) { st.ui = card(<Notif t={t} big />, c.dz, 1.15, 540, 640); set('bento', {pose: FWDL, hold: undefined, expr: 'surprised'}); }
        else st.ui = <><Abs x={540} y={520} s={1.1}><Gancho /></Abs><Abs x={540} y={820} s={0.95}><Notif t={t} /></Abs></>;
      } else {
        B([[s0, FWDL, 'happy'], [at('fim'), OPEN, 'smug']]);
        set('bento', {hold: undefined});
        st.ui = after('fim') ? card(<Placa txt="O GOLPE CHEGOU" sub="ANTES DO BENEFÍCIO ⚠️" col={RED} />, c.fim, 1.05)
          : card(<R.ShareIcon s={220} />, s0, 1.0);
        if (!after('fim')) P1('📲', 'MANDA PRA TODO MEI QUE VOCÊ CONHECE', '#5DFF8A', s0);
      }
      break;
    }
    case 'm3': case 'm8': case 'm17': {
      on('marta', {x: 290, expr: 'happy', pose: FWD, look: 0.3});
      if (id === 'm3') { on('cli', {x: 720, expr: 'smile', look: -0.3}); st.focus = ['marta', 'cli'];
        if (after('zap')) { set('marta', {expr: 'surprised', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, c.zap, 22)}); st.ui = card(<Notif t={t} />, c.zap, 1.0); }
        else st.ui = card(<Placa txt="MANICURE · MEI" col={PINK} ico="💅" />, after('mani') ? c.mani : s0, 0.95); }
      if (id === 'm8') { on('bento', {x: 830, expr: 'happy', look: -0.4}); st.focus = ['marta', 'bento'];
        B([[s0, FWDL, 'happy'], [at('fer'), POINTL, 'smile'], [at('eq'), TWO, 'happy']]);
        set('marta', {pose: CHEER, expr: 'happy', dy: hop(f, c.eq ?? -99, 24)});
        st.ui = card(<Tres n={after('eq') ? 3 : after('fer') ? 2 : 1} />, s0, 1.0); }
      if (id === 'm17') { on('bento', {x: 830, expr: 'happy', look: -0.4}); st.focus = ['marta', 'bento'];
        B([[s0, FWDL, 'smile'], [at('gua'), CHEER, 'happy']]);
        set('marta', {expr: 'smile', pose: after('gua') ? OPEN : PHONE, hold: after('gua') ? undefined : <CelMao t={t} />});
        st.ui = card(<Gaveta n={after('gua') ? 2 : 1} />, s0, 1.0);
        if (after('gua')) P1('😌', 'DINHEIRO GUARDADO', '#5DFF8A', c.gua); }
      break;
    }
    case 'm5': {
      on('marta', {x: 330, expr: 'happy', pose: PHONE, hold: <CelMao t={t} />, look: 0.2});
      on('bento', {x: 640, expr: 'shock', pose: GRAB, look: -0.6, walk: null}); st.focus = ['marta', 'bento'];
      st.ui = card(<Tela t={t} dedo={cl((f - s0) / 20)} />, s0, 0.85, 540, 580);
      P1('😬', 'ELA QUASE CLICOU', '#FF4D5A', s0);
      break;
    }
    case 'm6': case 'm7': {
      bg = id === 'm6' ? <Governo t={t} /> : <Salao t={t} />;
      on('bento', {x: id === 'm6' ? 760 : 820, expr: 'smile', look: -0.4}); st.focus = ['bento'];
      if (id === 'm7') { on('marta', {x: 290, expr: 'happy', look: 0.3}); st.focus = ['marta', 'bento']; }
      if (id === 'm6') { B([[s0, POINTL, 'smile'], [at('ver'), FWDL, 'happy']]);
        st.ui = card(<Placa txt="PIX MEI" sub="✅ PROGRAMA REAL" col={G} ico="🏛️" />, s0, 1.0, 470, 700); }
      if (id === 'm7') { B([[s0, FWDL, 'smile'], [at('sem'), OPEN, 'happy'], [at('inv'), POINTL, 'smile']]);
        st.ui = card(<Ida n={after('sem') ? 1 : 0} />, s0, 1.0);
        if (after('inv')) P1('💼', 'PRA INVESTIR NO NEGÓCIO', '#5DFF8A', c.inv); }
      break;
    }
    case 'm9': case 'm12': case 'm14': {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" escuro />;
      golp({x: 280, expr: 'smug', look: 0.3}); on('bento', {x: 830, expr: 'neutral', look: -0.4}); st.focus = ['golp', 'bento'];
      if (id === 'm9') { B([[s0, FWDL, 'neutral'], [at('esc'), POINTL, 'surprised']]);
        set('bento', {hold: <text x={0} y={0} fontSize={90} textAnchor="middle">🔦</text>});
        st.ui = card(<Cortina luz={after('esc') ? cl((f - c.esc) / 12) : 0} t={t} />, s0, 1.0);
        P1('🔦', 'O QUE O GOLPISTA ESCONDE', '#FFD84D', s0); }
      if (id === 'm12') { B([[s0, FWDL, 'neutral'], [at('g'), POINTL, 'angry']]);
        set('golp', {pose: PHONE, hold: <CelMao t={t} />});
        st.ui = card(<Tela t={t} link />, s0, 0.85, 540, 580);
        st.stamp = after('g') ? stampTop(f, 'GOLPE', c.g, RED, 70) : null; }
      if (id === 'm14') { B([[s0, SHOCK, 'surprised'], [at('g'), TWO, 'angry', 'up']]);
        set('golp', {pose: OPEN, expr: after('g') ? 'shock' : 'smug'});
        st.ui = card(<MaoCel t={t} />, s0, 0.95);
        if (after('g')) st.fg = <Abs x={540} y={700} s={1.3 * Math.min(1, (f - c.g) / 5)}><DiaStamp txt="GOLPE" k={1} col={RED} /></Abs>; }
      break;
    }
    case 'm15': case 'm16': {
      lei(); on('marta', {x: 800, expr: 'smile', look: -0.4}); on('bento', {x: 300, expr: 'smile', look: 0.4}); st.focus = ['bento', 'marta'];
      if (id === 'm15') { B([[s0, FWD, 'smile'], [at('site'), POINT, 'happy']]);
        st.ui = card(<GovBr n={after('site') ? 1 : 0} />, s0, 1.0); }
      if (id === 'm16') { B([[s0, OPEN, 'smile'], [at('pri'), POINT, 'happy']]);
        st.ui = card(<Edital n={after('pri') ? 1 : 0} />, s0, 1.0);
        if (after('pri')) set('marta', {expr: 'happy', pose: CHEER, dy: hop(f, c.pri, 22)}); }
      break;
    }
    default: {
      lei();
      on('marta', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: FWD, look: 0.4}); st.focus = ['bento', 'marta'];
      if (id === 'm2') { st.bentoIn(); if (f >= s0 + 18) B([[s0, {L: [8, 0], R: [95, -95]}, 'smile']]); }
      if (id === 'm4') { B([[s0, FWD, 'neutral']]); on('marta', {x: 800, expr: 'happy', pose: PHONE, hold: <CelMao t={t} />});
        st.ui = card(<Tela t={t} />, s0, 0.85, 540, 580); }
      if (id === 'm10') { B([[s0, OPEN, 'smile'], [at('ano'), POINT, 'smug']]);
        st.ui = card(<Calendar top="PIX MEI" day={after('ano') ? '2027' : '2026'} sub={after('ano') ? 'PREVISÃO' : 'HOJE'} />, after('ano') ? c.ano : s0, 0.95);
        if (after('ano')) P1('📅', 'SÓ EM 2027', '#FFD84D', c.ano); }
      if (id === 'm11') { B([[s0, TWO, 'neutral'], [at('din'), SPLIT, 'smug']]);
        st.ui = card(<Fechado n={after('din') ? 2 : 1} />, s0, 1.0); set('marta', {expr: 'surprised'}); }
      if (id === 'm13') { B([[s0, TWO, 'neutral', 'up'], [at('dep'), FWD, 'smug'], [at('ch'), SPLIT, 'neutral']]);
        st.ui = card(<Riscadas n={after('ch') ? 3 : after('dep') ? 2 : after('taxa') ? 1 : 0} />, s0, 1.0, 540, 700);
        P1('🏛️', 'O GOVERNO NÃO PEDE', '#5DFF8A', s0); }
      if (id === 'm18') { on('marta', {x: 880, expr: 'smile', look: -0.4}); on('bento', {x: 540, expr: 'happy', look: 0}); st.focus = ['bento'];
        B([[s0, FWD, 'happy', 'up'], [at('nc'), TWO, 'smile']]);
        P1('💬', 'CHEGOU OU NÃO CHEGOU?', '#FFD84D', s0); st.ui = card(<Escolha />, s0, 0.95); }
      if (id === 'm19') { on('marta', {x: 880, expr: 'smile', look: -0.4}); on('bento', {x: 540, expr: 'happy', look: 0}); st.focus = ['bento'];
        B([[s0, 'pointDown', 'smile']]); P1('💬', 'COMENTA UM DOS DOIS', '#5DFF8A', s0);
        st.ui = <Abs x={540} y={640} s={1}><Baloes t={t} k={cl((f - s0) / 10)} /></Abs>; }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={id !== 'm1'} />;
};
