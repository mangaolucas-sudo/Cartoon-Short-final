import React from 'react';
import {Spec, BENTO} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {DiaStamp} from './mprops';
import {useStage, Render, Escritorio, Sala, Bg, Piso, Abs, CelMao, INK, RED, G, W, hop, SHOCK, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "Dia 24 é feriado?" — véspera de Natal não é feriado nacional; 25/12 é: sem folga compensatória, paga em dobro.
   Conta: R$ 2.400 ÷ 30 = R$ 80/dia; feriado sem folga = R$ 160. Caso fictício (Carla, caixa). Personagens genéricos, sem logos. */
export const CARLA: Spec = {skin: '#c99067', hair: 'long', hairCol: '#5a3a22', shirt: '#D8352A', emblem: '#FFFDF5', pants: '#2b2b33', seed: 924, label: 'CARLA'};
const CARLA_PJ: Spec = {...CARLA, shirt: '#9CC3E6', pants: '#7FA7D0', label: undefined};
const CHEFE: Spec = {skin: '#f0c39a', hair: 'grey', hairCol: '#c9c6c0', shirt: '#2E5E8C', emblem: '#FFD84D', pants: '#333340', seed: 55, label: 'GERENTE'};
const SPECS = {carla: CARLA, pj: CARLA_PJ, chefe: CHEFE, bento: BENTO};
const ORDER = ['carla', 'pj', 'chefe', 'bento'];
export const STORY = new Set(Array.from({length: 19}, (_, i) => `n${i + 1}`));
const BLUE = '#1E3A8A', GRAY = '#8A8F98';
const cl = (v: number) => Math.max(0, Math.min(1, v));

const OPEN = {L: [70, -20] as [number, number], R: [70, -20] as [number, number]};
const SPLIT = {L: [100, -30] as [number, number], R: [100, -30] as [number, number]};
const FWD = {L: [8, 0] as [number, number], R: [72, -15] as [number, number]};
const FWDL = {L: [72, -15] as [number, number], R: [8, 0] as [number, number]};
const TWO = {L: [150, 15] as [number, number], R: [150, 15] as [number, number]};
const SIGN = {L: [8, 0] as [number, number], R: [40, -110] as [number, number]};
const NO = (t: number) => ({L: [8, 0] as [number, number], R: [150 + Math.sin(t * 14) * 12, 20] as [number, number]});
type Gest = [number, any, string, ('up' | null)?];
const gesto = (f: number, list: Gest[]) => {
  let g = list[0];
  for (const x of list) if (f >= x[0]) g = x;
  const alt = Math.floor((f - g[0]) / 150) % 2 === 1;
  return alt ? {pose: 'hips' as any, expr: 'smile', finger: null} : {pose: g[1], expr: g[2], finger: g[3] ?? null};
};

/* gorro de Papai Noel torto (espaço da cabeça: centro 0,213 raio 213) */
const Gorro: React.FC = () => (
  <g stroke={INK} strokeWidth={14} strokeLinejoin="round" transform="rotate(-14 0 120)">
    <path d="M-200 80 Q-40 -260 260 -170 Q120 -120 190 70 Z" fill="#D8352A" />
    <rect x={-230} y={50} width={440} height={80} rx={40} fill="#FFFDF5" />
    <circle cx={270} cy={-170} r={48} fill="#FFFDF5" />
  </g>
);
const PlacaMao: React.FC<{txt: string; col?: string}> = ({txt, col = RED}) => (
  <g transform="translate(-10 -120)">
    <rect x={-8} y={60} width={16} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={6} />
    <rect x={-190} y={-50} width={380} height={120} rx={16} fill={col} stroke={INK} strokeWidth={9} />
    <Tx x={0} y={30} s={48} fill="#fff" max={330}>{txt}</Tx>
  </g>
);
const Escala: React.FC = () => (
  <g transform="translate(-20 -130)" stroke={INK} strokeWidth={6}>
    <rect x={-70} y={-60} width={150} height={190} rx={10} fill="#FFFDF5" />
    <rect x={-70} y={-60} width={150} height={46} rx={10} fill={RED} />
    <Tx x={5} y={-26} s={26} fill="#fff">ESCALA</Tx>
    <Tx x={5} y={60} s={50} fill={RED} max={128}>24/12</Tx>
    <Tx x={5} y={110} s={30} fill={INK} max={128}>CAIXA ✔</Tx>
  </g>
);
/* supermercado de Natal com caixa e esteira */
export const Mercado: React.FC<{t: number; cheio?: boolean}> = ({t, cheio}) => {
  const PR = ['#E0443A', '#F2C94C', '#2E86DE', '#6BBF59', '#F28C28', '#9B4DCA'];
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1420} fill="#F4EFE4" />
      <rect x={-60} y={0} width={1200} height={120} fill="#E6DCCB" />
      <g stroke={INK} strokeWidth={7}>
        {W(3, (j) => <g key={j}><rect x={-40} y={420 + j * 170} width={1160} height={20} fill="#B98252" />
          {W(22, (i) => <rect key={i} x={-30 + i * 52} y={350 + j * 170} width={40} height={70} rx={6} fill={PR[(i + j * 2) % 6]} strokeWidth={4} />)}</g>)}
      </g>
      <path d="M-60 200 Q120 290 300 200 Q480 290 660 200 Q840 290 1020 200 Q1100 240 1140 210" stroke="#2E7D4F" strokeWidth={26} fill="none" />
      {W(9, (i) => <circle key={i} cx={30 + i * 125} cy={238 + (i % 2) * 18} r={14} fill={['#E0443A', '#F2C94C', '#2E86DE'][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />)}
      <text x={540} y={185} fontSize={70} textAnchor="middle">⭐</text>
      {W(4, (i) => <g key={i} opacity={0.75}><circle cx={700 + i * 110} cy={880} r={42} fill={['#d9a07a', '#a8714c', '#f0c7a0', '#8a5a3a'][i]} stroke={INK} strokeWidth={5} />
        <rect x={660 + i * 110} y={925} width={80} height={150} rx={30} fill={['#6FA8DC', '#9B4DCA', '#6BBF59', '#F28C28'][i]} stroke={INK} strokeWidth={5} />
        <text x={700 + i * 110} y={845} fontSize={34} textAnchor="middle">🎅</text></g>)}
      <g stroke={INK} strokeWidth={8}>
        <rect x={-40} y={1060} width={760} height={60} rx={10} fill="#3A3E4A" />
        <rect x={-40} y={1120} width={760} height={300} fill="#C9CED6" />
        <rect x={560} y={940} width={140} height={120} rx={10} fill="#2A2A30" /><rect x={580} y={960} width={100} height={50} fill="#5DFF8A" strokeWidth={4} />
        {W(cheio ? 6 : 3, (i) => <rect key={i} x={((i * 90 + t * 60) % 520)} y={1000} width={70} height={60} rx={8} fill={PR[i % 6]} strokeWidth={5} />)}
      </g>
      <rect x={170} y={1180} width={300} height={70} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
      <Tx x={320} y={1230} s={40} fill="#fff" max={260}>🛒 CAIXA 3</Tx>
      <Piso y={1420} a="#D8D2C4" b="#CCC5B5" />
    </Bg>
  );
};
const Reparticao: React.FC<{t: number; k: number}> = ({t, k}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <rect x={100} y={380} width={880} height={1040} fill="#D9D2C2" />
      {W(4, (j) => W(5, (i) => <rect key={`${i}${j}`} x={150 + i * 165} y={430 + j * 150} width={110} height={90} fill="#8FC6E8" strokeWidth={5} />))}
      <rect x={380} y={1050} width={320} height={370} fill="#3A3E4A" />
      <rect x={380} y={1050} width={160 * k} height={370} fill="#8A5A3A" /><rect x={700 - 160 * k} y={1050} width={160 * k} height={370} fill="#8A5A3A" />
    </g>
    <rect x={300} y={300} width={480} height={80} rx={12} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
    <Tx x={540} y={354} s={38} fill={BLUE} max={430}>🏛️ REPARTIÇÃO PÚBLICA</Tx>
    {k > 0.6 && <><rect x={410} y={1100} width={260} height={70} rx={10} fill={RED} stroke={INK} strokeWidth={6} /><Tx x={540} y={1148} s={38} fill="#fff" max={230}>FECHADO</Tx></>}
    <rect x={-60} y={1420} width={1200} height={500} fill="#B8B0A0" />
  </Bg>
);
const Gancho: React.FC = () => (
  <svg width={760} height={170} viewBox="0 0 760 170" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={158} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={380} y={118} s={86} fill={RED} max={680}>DIA 24 É FERIADO?</Tx>
  </svg>
);
const Cal: React.FC<{d: string; m?: string; x?: number; selo?: string; col?: string; blink?: boolean; t?: number}> = ({d, m = 'DEZEMBRO', x = 0, selo, col = RED, blink, t = 0}) => (
  <svg width={460} height={530} viewBox="0 0 460 530" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={10} y={30} width={440} height={420} rx={30} fill="#FFFDF5" />
      <path d="M10 60 a30 30 0 0 1 30 -30 h380 a30 30 0 0 1 30 30 v80 H10 Z" fill={col} />
      <rect x={90} y={6} width={26} height={60} rx={13} fill="#8C8C8C" /><rect x={344} y={6} width={26} height={60} rx={13} fill="#8C8C8C" />
    </g>
    <Tx x={230} y={112} s={52} fill="#fff" max={390}>{m}</Tx>
    <Tx x={230} y={360} s={200} fill={blink && Math.floor(t * 4) % 2 ? RED : INK} max={380}>{d}</Tx>
    {x > 0 && <path d={`M70 180 L${70 + 320 * x} ${180 + 240 * x} M390 180 L${390 - 320 * x} ${180 + 240 * x}`} stroke={RED} strokeWidth={26} strokeLinecap="round" />}
    {selo && <><rect x={30} y={400} width={400} height={120} rx={18} fill={selo.startsWith('NÃO') ? RED : G} stroke={INK} strokeWidth={7} />
      {selo.split('|').map((l, i) => <Tx key={i} x={230} y={450 + i * 50} s={42} fill="#fff" max={350}>{l}</Tx>)}</>}
  </svg>
);
const Placa: React.FC<{txt: string; col: string; ico?: string; sub?: string}> = ({txt, col, ico, sub}) => {
  const L = txt.split('|'); const H = 70 + L.length * 78 + (sub ? 60 : 0);
  const cx = ico ? 395 : 340, mw = ico ? 440 : 590;
  return (
    <svg width={680} height={H} viewBox={`0 0 680 ${H}`} style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={668} height={H - 12} rx={28} fill="#FFFDF5" stroke={col} strokeWidth={14} />
      {ico && <text x={95} y={H / 2 + 32} fontSize={90} textAnchor="middle">{ico}</text>}
      {L.map((l, i) => <Tx key={i} x={cx} y={98 + i * 78} s={68} fill={col} max={mw}>{l}</Tx>)}
      {sub && <Tx x={cx} y={98 + L.length * 78 - 10} s={46} fill="#7A6A5A" max={mw}>{sub}</Tx>}
    </svg>
  );
};
const Holerite: React.FC = () => (
  <svg width={420} height={300} viewBox="0 0 420 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={288} rx={16} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <Tx x={210} y={64} s={36} fill="#7A6A5A" max={350}>📄 CONTRACHEQUE</Tx>
    {W(3, (i) => <rect key={i} x={40} y={90 + i * 30} width={340 - i * 60} height={12} rx={6} fill="#D8D0C0" />)}
    <Tx x={210} y={250} s={74} fill={G} max={350}>R$ 2.400</Tx>
  </svg>
);
const Sonho: React.FC<{t: number}> = ({t}) => (
  <svg width={620} height={380} viewBox="0 0 620 380" style={{overflow: 'visible'}}>
    <circle cx={80} cy={350} r={16} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={130} cy={300} r={26} fill="#fff" stroke={INK} strokeWidth={6} />
    <ellipse cx={360} cy={160} rx={270} ry={160} fill="#fff" stroke={INK} strokeWidth={8} />
    <text x={270} y={180} fontSize={120} textAnchor="middle">🛋️</text><text x={440} y={170} fontSize={100} textAnchor="middle">🎄</text>
    <Tx x={360} y={250} s={46} fill={G} max={400}>FOLGA DIA 24? 😴</Tx>
  </svg>
);
const Ponto: React.FC<{t: number; k: number}> = ({t, k}) => (
  <svg width={640} height={330} viewBox="0 0 640 330" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={300} height={318} rx={24} fill="#3A3E4A" stroke={INK} strokeWidth={9} />
    <rect x={30} y={30} width={252} height={90} rx={10} fill="#5DFF8A" stroke={INK} strokeWidth={5} />
    <Tx x={156} y={92} s={50} fill={INK}>08:00</Tx>
    <rect x={80} y={150 + 20 * k} width={150} height={150} rx={10} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    <Tx x={155} y={240 + 20 * k} s={30} fill={INK} max={125}>24/12 ✔</Tx>
    {k > 0 && <><rect x={330} y={100} width={300} height={130} rx={24} fill={BLUE} stroke={INK} strokeWidth={8} />
      <Tx x={480} y={184} s={48} fill="#fff" max={260}>DIA NORMAL</Tx></>}
  </svg>
);
const Duas: React.FC<{a: [string, string, string]; b: [string, string, string]; hi?: number; k?: number}> = ({a, b, hi = 0, k = 2}) => (
  <svg width={900} height={300} viewBox="0 0 900 300" style={{overflow: 'visible'}}>
    {[[10, ...a], [480, ...b]].map(([x, e, l, c]: any, i) => i < k &&
      <g key={l} opacity={hi && hi !== i + 1 ? 0.55 : 1}><rect x={x} y={10} width={410} height={280} rx={30} fill="#FFFDF5" stroke={c} strokeWidth={hi === i + 1 ? 20 : 14} />
        <text x={x + 205} y={l.includes('|') ? 120 : 140} fontSize={l.includes('|') ? 90 : 110} textAnchor="middle">{e}</text>
        {l.split('|').map((ln: string, j: number, A: string[]) => <Tx key={j} x={x + 205} y={(A.length > 1 ? 205 : 250) + j * 58} s={A.length > 1 ? 52 : 60} fill={c} max={350}>{ln}</Tx>)}</g>)}
  </svg>
);
const TV: React.FC<{t: number}> = ({t}) => (
  <svg width={680} height={460} viewBox="0 0 680 460" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={668} height={400} rx={30} fill="#22262E" stroke={INK} strokeWidth={10} />
    <rect x={36} y={36} width={608} height={340} rx={14} fill="#1E3A8A" />
    <rect x={36} y={36} width={180} height={52} fill={RED} /><Tx x={126} y={74} s={28} fill="#fff" max={160}>● AO VIVO</Tx>
    <Tx x={340} y={190} s={64} fill="#fff" max={560}>PONTO</Tx><Tx x={340} y={262} s={64} fill="#FFD84D" max={560}>FACULTATIVO</Tx>
    <rect x={36} y={310} width={608} height={66} fill="#FFFDF5" />
    <Tx x={340} y={354} s={28} fill={INK} max={560}>24/12 · SERVIÇO PÚBLICO FEDERAL</Tx>
    <rect x={300} y={406} width={80} height={40} fill="#3A3E4A" stroke={INK} strokeWidth={7} />
  </svg>
);
const Convencao: React.FC = () => (
  <svg width={420} height={440} viewBox="0 0 420 440" style={{overflow: 'visible'}}>
    <g transform="rotate(3 210 220)"><rect x={20} y={20} width={380} height={400} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
      <Tx x={210} y={90} s={40} fill={BLUE}>CONVENÇÃO</Tx><Tx x={210} y={140} s={40} fill={BLUE}>COLETIVA</Tx>
      {W(5, (i) => <rect key={i} x={60} y={180 + i * 34} width={300 - (i % 2) * 60} height={12} rx={6} fill="#C8C0B0" />)}
      <rect x={200} y={330} width={180} height={56} rx={12} fill="none" stroke={G} strokeWidth={7} /><Tx x={290} y={368} s={26} fill={G} max={160}>SINDICATO</Tx></g>
  </svg>
);
const Conta: React.FC<{n: number; t: number}> = ({n, t}) => (
  <svg width={760} height={380} viewBox="0 0 760 380" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={368} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={380} y={120} s={74} fill={INK} max={660}>{n >= 1 ? 'R$ 2.400 ÷ 30' : 'R$ 2.400'}</Tx>
    {n >= 2 && <><path d="M140 170 H620" stroke={INK} strokeWidth={6} /><Tx x={380} y={270} s={100} fill={G} max={560}>= R$ 80</Tx><Tx x={380} y={340} s={36} fill="#7A6A5A">POR DIA</Tx></>}
    {n >= 2 && W(3, (i) => { const p = (t * 1.2 + i / 3) % 1; return <g key={i} transform={`translate(${640} ${300 - p * 200})`} opacity={1 - p}><rect x={-40} y={-20} width={80} height={40} rx={6} fill="#7BC67E" stroke={INK} strokeWidth={4} /></g>; })}
  </svg>
);
const Dobro: React.FC<{k: number}> = ({k}) => (
  <svg width={760} height={330} viewBox="0 0 760 330" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={318} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={380} y={100} s={66} fill={GRAY} max={660}>R$ 80 × 2</Tx>
    <Tx x={380} y={215} s={96 + 8 * k} fill={G} max={660}>= R$ 160</Tx>
    <Tx x={380} y={290} s={36} fill="#7A6A5A" max={660}>25/12 TRABALHADO, SEM FOLGA</Tx>
  </svg>
);
const Placar: React.FC<{n: number}> = ({n}) => (
  <svg width={900} height={340} viewBox="0 0 900 340" style={{overflow: 'visible'}}>
    {[[10, '24/12', 'SEM DOBRO', GRAY], [480, '25/12', 'FOLGA|OU DOBRO', G]].map(([x, d, l, c]: any, i) => i < n &&
      <g key={d}><rect x={x} y={10} width={410} height={320} rx={30} fill={i ? '#E9F7EE' : '#EEEEF0'} stroke={c} strokeWidth={14} />
        <Tx x={x + 205} y={140} s={110} fill={c} max={340}>{d}</Tx>
        {l.split('|').map((ln: string, j: number) => <Tx key={j} x={x + 205} y={222 + j * 56} s={52} fill={c} max={350}>{ln}</Tx>)}</g>)}
  </svg>
);
const Baloes: React.FC<{t: number; k: number}> = ({t, k}) => (
  <svg width={900} height={560} viewBox="0 0 900 560" style={{overflow: 'visible'}}>
    {W(6, (i) => { const p = ((t * 0.5 + i / 6) % 1) * k; const l = i % 2 ? 'TRABALHA' : 'FOLGA'; const c = i % 2 ? RED : G;
      const x = 140 + (i % 3) * 300; const w = l.length * 28 + 60;
      return <g key={i} transform={`translate(${x - w / 2} ${520 - p * 520})`} opacity={p < 0.08 ? 0 : 1 - Math.max(0, p - 0.85) * 6}>
        <rect x={0} y={0} width={w} height={74} rx={22} fill="#FFFDF5" stroke={c} strokeWidth={8} />
        <path d="M30 70 L22 100 L56 72" fill="#FFFDF5" stroke={c} strokeWidth={6} /><Tx x={w / 2} y={50} s={38} fill={c} max={w - 40}>{l}</Tx></g>; })}
  </svg>
);
const Envio: React.FC<{t: number}> = ({t}) => (
  <svg width={760} height={260} viewBox="0 0 760 260" style={{overflow: 'visible'}}>
    {[['🛒', 'LOJA'], ['🏢', 'PORTARIA'], ['💊', 'FARMÁCIA']].map(([e, l], i) => {
      const p = cl((t * 1.2 - i * 0.3) % 1.5);
      return <g key={l}><rect x={10 + i * 255} y={30} width={230} height={200} rx={26} fill="#FFFDF5" stroke={G} strokeWidth={9} />
        <text x={125 + i * 255} y={140} fontSize={86} textAnchor="middle">{e}</text><Tx x={125 + i * 255} y={205} s={34} fill={INK} max={190}>{l}</Tx>
        {p > 0.6 && <Tx x={185 + i * 255} y={72} s={30} fill={G} max={80}>✔✔</Tx>}</g>; })}
  </svg>
);

export const CarlaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {carla: [300], bento: [830]});
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  const at = (k: string) => (after(k) ? c[k] : 1e9);
  let bg: React.ReactNode = <Mercado t={t} />;
  const lei = () => { bg = <Escritorio t={t} v="lei" />;
    st.tag = <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#6B4226', border: '6px solid #3A2414', borderRadius: 18, padding: '6px 30px', font: '900 52px InterD', color: '#fff', whiteSpace: 'nowrap'}}>⚖️ BENTO CONTAÊ</div></div>; };
  switch (id) {
    case 'n1': case 'n19': {
      const fim = id === 'n19';
      on('carla', {x: 300, expr: fim ? 'happy' : 'surprised', pose: PHONE, hold: fim ? <CelMao t={t} /> : <Escala />, look: 0.2});
      on('bento', {x: 830, expr: fim ? 'happy' : 'smug', pose: SIGN, hold: <PlacaMao txt="NÃO É FERIADO" />, look: -0.4}); st.focus = ['carla', 'bento'];
      if (!fim) {
        if (after('cal')) { set('carla', {hold: <CelMao buzz t={t} />}); set('bento', {pose: FWDL, hold: undefined, expr: 'surprised'});
          st.ui = card(<Cal d="24" blink t={t} />, c.cal, 0.95, 540, 640); }
        else st.ui = <Abs x={540} y={540} s={1.25}><Gancho /></Abs>;
      } else {
        set('bento', {hold: undefined}); B([[s0, FWDL, 'happy'], [at('fim'), OPEN, 'smug']]);
        st.ui = after('fim') ? card(<Placa txt="24 NÃO É FERIADO" sub="25 É FOLGA OU DOBRO ✅" col={RED} />, c.fim, 1.05)
          : card(<Envio t={t} />, s0, 0.95);
        if (!after('fim')) P1('📲', 'MANDA PROS COLEGAS', '#5DFF8A', s0);
      }
      break;
    }
    case 'n3': case 'n6': case 'n12': {
      on('carla', {x: 290, expr: 'smile', pose: FWD, look: 0.3}); on('bento', {x: 830, expr: 'smile', look: -0.4}); st.focus = ['carla', 'bento'];
      if (id === 'n3') { B([[s0, FWDL, 'smile'], [at('gan'), POINTL, 'happy']]);
        st.ui = after('gan') ? card(<Holerite />, c.gan, 1.1) : card(<Placa txt="CARLA" sub="CAIXA DE SUPERMERCADO" col={RED} ico="🛒" />, s0, 1.0); }
      if (id === 'n6') { B([[s0, FWDL, 'neutral'], [at('nor'), POINTL, 'smug']]);
        st.ui = card(<Ponto t={t} k={after('nor') ? 1 : 0} />, s0, 1.0); set('carla', {expr: 'worried'}); }
      if (id === 'n12') { bg = <Mercado t={t} cheio />;
        set('carla', {hat: <Gorro />, expr: 'worried', pose: FWD});
        B([[s0, FWDL, 'neutral']]); P1('🎅', 'TRABALHANDO NO NATAL', '#FFD84D', s0); }
      break;
    }
    case 'n4': {
      bg = <Sala t={t} />;
      on('pj', {x: 330, expr: 'happy', pose: CHEER, look: 0.3}); on('bento', {x: 840, expr: 'smug', look: -0.4}); st.focus = ['pj', 'bento'];
      B([[s0, FWDL, 'smug']]);
      st.ui = card(<Sonho t={t} />, s0, 1.0);
      break;
    }
    case 'n7': case 'n10': {
      on('chefe', {x: 300, expr: 'smile', look: 0.3}); on('carla', {x: 780, expr: 'smile', look: -0.3}); st.focus = ['chefe', 'carla'];
      if (id === 'n7') {
        if (after('conv')) { lei(); on('chefe', {show: false}); on('bento', {x: 300, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'carla'];
          st.ui = card(<Convencao />, c.conv, 1.0); }
        else { set('chefe', {pose: after('lib') ? CHEER : FWD, expr: 'happy'}); set('carla', {expr: after('lib') ? 'happy' : 'smile', dy: hop(f, c.lib ?? -99, 22)});
          st.ui = card(<Placa txt="EMPRESA|LIBEROU? 🎉" col={G} ico="👔" />, after('lib') ? c.lib : s0, 0.95); } }
      if (id === 'n10') { set('chefe', {pose: NO(t), expr: 'neutral'}); set('carla', {expr: 'sad'});
        st.ui = card(<Placa txt="NÃO OBRIGA|A EMPRESA" col={RED} ico="☝️" />, s0, 1.0); }
      break;
    }
    case 'n9': {
      bg = <Reparticao t={t} k={cl((f - s0) / 25)} />;
      on('bento', {x: 820, expr: 'smile', look: -0.4}); st.focus = ['bento'];
      B([[s0, POINTL, 'smile']]);
      st.ui = card(<Placa txt="SÓ SERVIÇO|PÚBLICO FEDERAL" sub="A PARTIR DAS 13H" col={BLUE} ico="🏛️" />, s0, 0.95, 540, 600);
      break;
    }
    default: {
      lei();
      on('carla', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: FWD, look: 0.4}); st.focus = ['bento', 'carla'];
      if (id === 'n2') { st.bentoIn(); if (f >= s0 + 18) B([[s0, {L: [8, 0], R: [95, -95]}, 'smile']]); }
      if (id === 'n5') { B([[s0, TWO, 'neutral', 'up'], [at('nf'), SPLIT, 'smug']]);
        st.ui = card(<Cal d="24" x={after('nf') ? cl((f - c.nf) / 8) : 0} selo={after('nf') ? 'NÃO É|FERIADO' : undefined} />, s0, 0.95);
        if (after('nf')) set('carla', {expr: 'shock'}); }
      if (id === 'n8') { B([[s0, FWD, 'neutral']]); set('carla', {expr: 'happy', pose: POINTL, dy: hop(f, s0 + 10, 20)});
        st.ui = card(<TV t={t} />, s0, 1.0); }
      if (id === 'n11') { B([[s0, OPEN, 'smile'], [at('d25'), POINT, 'happy']]);
        st.ui = card(<Cal d={after('d25') ? '25' : '24'} col={after('d25') ? G : RED} selo={after('d25') ? 'FERIADO|DE VERDADE' : undefined} />, after('d25') ? c.d25 : s0, 0.95);
        if (after('d25')) set('carla', {expr: 'happy', dy: hop(f, c.d25, 20)}); }
      if (id === 'n13') { B([[s0, FWD, 'neutral', 'up'], [at('dob'), POINT, 'smug']]);
        st.ui = card(<Duas a={['🛋️', 'FOLGA EM|OUTRO DIA', G]} b={['💰', 'DIA EM|DOBRO', G]} hi={after('dob') ? 2 : 1} />, s0, 0.85);
        P1('🎄', 'TRABALHOU NO DIA 25?', '#FFD84D', s0); }
      if (id === 'n14') { B([[s0, FWD, 'smile'], [at('div'), TWO, 'neutral'], [at('dia'), POINT, 'happy']]);
        st.ui = card(<Conta n={after('dia') ? 2 : after('div') ? 1 : 0} t={t} />, s0, 1.0); }
      if (id === 'n15') { B([[s0, SPLIT, 'happy'], [at('v160'), CHEER, 'happy']]);
        st.ui = card(<Dobro k={after('v160') ? 1 : 0} />, s0, 1.0); set('carla', {expr: 'happy'});
        st.stamp = after('v160') ? <Abs x={540} y={330} s={0.44}><DiaStamp txt="FERIADO SEM FOLGA" k={Math.min(1, (f - c.v160) / 5)} col={G} /></Abs> : null; }
      if (id === 'n16') { B([[s0, FWDL, 'neutral'], [at('d25'), POINT, 'smug']]);
        st.ui = card(<Placar n={after('d25') ? 2 : 1} />, s0, 0.85); P1('🧠', 'NÃO CONFUNDE', '#FFD84D', s0); }
      if (id === 'n17') { on('carla', {x: 880, expr: 'smile', look: -0.4}); on('bento', {x: 540, expr: 'happy', look: 0}); st.focus = ['bento'];
        B([[s0, FWD, 'happy', 'up']]);
        P1('💬', 'FOLGA OU TRABALHA?', '#FFD84D', s0); st.ui = card(<Duas a={['🛋️', 'FOLGA', G]} b={['🛒', 'TRABALHA', RED]} />, s0, 0.85); }
      if (id === 'n18') { on('carla', {x: 880, expr: 'smile', look: -0.4}); on('bento', {x: 540, expr: 'happy', look: 0}); st.focus = ['bento'];
        B([[s0, 'pointDown', 'smile']]); P1('💬', 'COMENTA UM DOS DOIS', '#5DFF8A', s0);
        st.ui = <Abs x={540} y={640} s={1}><Baloes t={t} k={cl((f - s0) / 10)} /></Abs>; }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={id !== 'n1'} />;
};
