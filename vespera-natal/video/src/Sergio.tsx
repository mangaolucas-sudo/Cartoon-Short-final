import React from 'react';
import {Spec, BENTO} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Calendar} from './props';
import {DiaStamp} from './mprops';
import {RAFA} from './Motoboy';
import {JULIA} from './Julia';
import {useStage, Render, Escritorio, BancoCentral, Bg, Piso, Abs, CelMao, INK, RED, G, W, hop, SHOCK, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "Vendeu R$ 10 mil no sábado. Só pode usar R$ 7 mil?" — limite noturno / fim de semana do BC (a partir de 1º/3/2027).
   R$ 7 mil pessoa física e MEI; R$ 30 mil empresa; excedente libera às 6h do próximo dia útil. Caso fictício, personagens genéricos. */
export const SERGIO: Spec = {skin: '#c99067', hair: 'short', hairCol: '#3a2a1e', shirt: '#F2C94C', apron: '#2E7D4F', pants: '#3a3a44', cap: '#1E3A8A', seed: 707};
const GOLP: Spec = {skin: '#4a4452', hair: 'short', hairCol: '#1a1620', shirt: '#2a2630', pants: '#1f1c24', cap: '#141218', seed: 13};
const SPECS = {sergio: SERGIO, moto: RAFA, julia: JULIA, golp: GOLP, bento: BENTO};
const ORDER = ['sergio', 'moto', 'julia', 'golp', 'bento'];
export const STORY = new Set(Array.from({length: 12}, (_, i) => `s${i + 1}`));
const BLUE = '#1E3A8A', NIGHT = '#1B2340';
const cl = (v: number) => Math.max(0, Math.min(1, v));
const brl = (v: number) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

const stampTop = (f: number, txt: string, at: number, col: string, dur = 50) =>
  f >= at && f < at + dur ? <Abs x={540} y={330} s={0.52}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
const OPEN = {L: [70, -20] as [number, number], R: [70, -20] as [number, number]};
const SPLIT = {L: [100, -30] as [number, number], R: [100, -30] as [number, number]};
const FWD = {L: [8, 0] as [number, number], R: [72, -15] as [number, number]};
const FWDL = {L: [72, -15] as [number, number], R: [8, 0] as [number, number]};
const TWO = {L: [150, 15] as [number, number], R: [150, 15] as [number, number]};
const CARRY = {L: [40, -100] as [number, number], R: [40, -100] as [number, number]};
type Gest = [number, any, string, ('up' | null)?];
const gesto = (f: number, list: Gest[]) => {
  let g = list[0];
  for (const x of list) if (f >= x[0]) g = x;
  const alt = Math.floor((f - g[0]) / 150) % 2 === 1;
  return alt ? {pose: 'hips' as any, expr: 'smile', finger: null} : {pose: g[1], expr: g[2], finger: g[3] ?? null};
};

/* feira: toldo listrado, banca de frutas (dia ou noite) */
export const Feira: React.FC<{t: number; night?: boolean}> = ({t, night}) => {
  const FR = ['#E0443A', '#F2C94C', '#F28C28', '#6BBF59', '#9B4DCA'];
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1420} fill={night ? NIGHT : '#9ED4F0'} />
      {night ? W(14, (i) => <circle key={i} cx={(i * 173) % 1140} cy={60 + (i * 97) % 300} r={4 + (i % 3)} fill="#FFF6C8" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)
        : W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={110 + i * 70} rx={110} ry={40} fill="#fff" />)}
      {night && <circle cx={900} cy={170} r={70} fill="#FFF6C8" />}
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <rect x={-20} y={420} width={24} height={760} fill="#8A5A3A" /><rect x={1076} y={420} width={24} height={760} fill="#8A5A3A" />
        {W(9, (i) => <path key={i} d={`M${-60 + i * 140} 330 H${80 + i * 140} V450 Q${10 + i * 140} 490 ${-60 + i * 140} 450 Z`} fill={i % 2 ? '#FFFDF5' : '#D8433A'} />)}
        <rect x={-60} y={300} width={1200} height={40} fill="#B8302A" />
        <rect x={-40} y={1080} width={1160} height={60} fill="#B98252" />
        <rect x={-20} y={1140} width={1120} height={280} fill="#9C6A3E" />
        {W(6, (i) => <g key={i}><rect x={-20 + i * 190} y={960} width={170} height={120} fill="#D9A86A" />
          {W(4, (j) => <circle key={j} cx={10 + i * 190 + j * 38} cy={960} r={24} fill={FR[(i + j) % 5]} strokeWidth={6} />)}</g>)}
      </g>
      <rect x={260} y={360} width={560} height={80} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
      <Tx x={540} y={414} s={44} fill="#B8302A">🍊 FRUTAS DO SÉRGIO</Tx>
      {night && <rect x={-60} y={0} width={1200} height={1920} fill="#0a1030" opacity={0.35} />}
      <Piso y={1420} a={night ? '#4a4a5a' : '#C9B79A'} b={night ? '#42424f' : '#BDAA8A'} />
    </Bg>
  );
};
/* selo de dia/hora no canto */
const DiaHora: React.FC<{d: string; h: string; col?: string}> = ({d, h, col = BLUE}) => (
  <svg width={300} height={110} viewBox="0 0 300 110">
    <rect x={5} y={5} width={290} height={100} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
    <rect x={5} y={5} width={120} height={100} rx={22} fill={col} stroke={INK} strokeWidth={8} />
    <Tx x={65} y={72} s={44} fill="#fff">{d}</Tx>
    <text x={150} y={76} fontSize={46}>⏰</text>
    <Tx x={245} y={72} s={42} fill={INK}>{h}</Tx>
  </svg>
);
/* capa/frame 0 */
const Gancho: React.FC = () => (
  <svg width={800} height={350} viewBox="0 0 800 350" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={788} height={288} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={400} y={110} s={78} fill={G}>VENDEU R$ 10 MIL.</Tx>
    <Tx x={400} y={230} s={78} fill={RED}>SÓ USA R$ 7 MIL?</Tx>
    <rect x={230} y={270} width={340} height={76} rx={18} fill={BLUE} stroke={INK} strokeWidth={7} />
    <Tx x={400} y={322} s={40} fill="#fff">⏰ SÁBADO, 21H</Tx>
  </svg>
);
const Contador: React.FC<{v: number; t: number}> = ({v, t}) => (
  <svg width={640} height={300} viewBox="0 0 640 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={288} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={36} fill="#7A6A5A">📲 PIX + MAQUININHA · SÁBADO</Tx>
    <Tx x={320} y={200} s={110} fill={G}>{brl(v)}</Tx>
    {v < 10000 && W(3, (i) => { const p = (t * 1.5 + i / 3) % 1;
      return <g key={i} opacity={1 - p} transform={`translate(${100 + i * 200} ${260 - p * 60})`}>
        <rect x={-60} y={-24} width={120} height={46} rx={12} fill="#2CC4A0" stroke={INK} strokeWidth={5} /><Tx x={0} y={12} s={26} fill="#fff">+ PIX</Tx></g>; })}
  </svg>
);
const Tela: React.FC<{k: number}> = ({k}) => (
  <svg width={420} height={640} viewBox="0 0 420 640" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={628} rx={48} fill="#22262E" stroke={INK} strokeWidth={10} />
    <rect x={30} y={60} width={360} height={540} rx={22} fill={k ? '#FFE3E0' : '#F4F7FB'} />
    <Tx x={210} y={42} s={30} fill="#fff">DOMINGO, 8H</Tx>
    <Tx x={210} y={130} s={34} fill="#555">PAGAR FORNECEDOR</Tx>
    <Tx x={210} y={210} s={62} fill={INK}>R$ 10.000</Tx>
    {k ? <><text x={210} y={340} fontSize={110} textAnchor="middle">🔒</text>
      <rect x={50} y={380} width={320} height={80} rx={16} fill={RED} stroke={INK} strokeWidth={6} />
      <Tx x={210} y={434} s={38} fill="#fff">LIMITE ATINGIDO</Tx>
      <Tx x={210} y={520} s={32} fill={RED}>R$ 3.000 TRAVADOS</Tx></>
      : <><rect x={80} y={420} width={260} height={90} rx={20} fill="#2CC4A0" stroke={INK} strokeWidth={6} /><Tx x={210} y={480} s={42} fill="#fff">PAGAR</Tx></>}
  </svg>
);
const Relogio: React.FC<{t: number; stop?: boolean}> = ({t, stop}) => {
  const a = stop ? 0 : t * 90;
  return (
    <svg width={300} height={300} viewBox="0 0 300 300" style={{overflow: 'visible'}}>
      <circle cx={150} cy={150} r={135} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <path d="M150 150 L150 15 A135 135 0 0 1 285 150 Z" fill={NIGHT} opacity={0.85} transform="rotate(240 150 150)" />
      {W(12, (i) => <rect key={i} x={146} y={22} width={8} height={20} fill={INK} transform={`rotate(${i * 30} 150 150)`} />)}
      <path d={`M150 150 L150 60`} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${a} 150 150)`} />
      <path d={`M150 150 L215 150`} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${a / 12} 150 150)`} />
      <circle cx={150} cy={150} r={12} fill={INK} />
    </svg>
  );
};
const Janela: React.FC<{n: number; t: number}> = ({n, t}) => (
  <svg width={700} height={470} viewBox="0 0 700 470" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={688} height={458} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <g transform="translate(40 40) scale(0.7)"><Relogio t={t} /></g>
    <Tx x={470} y={110} s={52} fill={NIGHT}>20H → 6H</Tx>
    <Tx x={470} y={170} s={30} fill="#7A6A5A">DINHEIRO QUE ENTRA</Tx>
    {n >= 2 && ['SÁB', 'DOM', 'FERIADO'].map((d, i) => <g key={d}>
      <rect x={40 + i * 215} y={280} width={i === 2 ? 190 : 190} height={80} rx={16} fill={RED} stroke={INK} strokeWidth={6} />
      <Tx x={135 + i * 215} y={336} s={40} fill="#fff">{d}</Tx></g>)}
    {n >= 3 && <><rect x={120} y={378} width={460} height={70} rx={16} fill={G} stroke={INK} strokeWidth={6} />
      <Tx x={350} y={428} s={44} fill="#fff">🔒 USA ATÉ R$ 7 MIL</Tx></>}
  </svg>
);
const Barra: React.FC<{n: number}> = ({n}) => (
  <svg width={720} height={470} viewBox="0 0 720 470" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={708} height={458} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={360} y={84} s={56} fill={INK}>{['10.000', '10.000 – 7.000', '10.000 – 7.000 = 3.000'][Math.min(2, n)]}</Tx>
    <rect x={40} y={130} width={448} height={150} rx={18} fill={G} stroke={INK} strokeWidth={8} />
    <Tx x={264} y={200} s={52} fill="#fff">R$ 7.000</Tx><Tx x={264} y={256} s={34} fill="#fff">PODE USAR ✅</Tx>
    <rect x={488} y={130} width={192} height={150} rx={18} fill={n >= 1 ? RED : '#bbb'} stroke={INK} strokeWidth={8} />
    {n >= 1 && <><text x={584} y={225} fontSize={80} textAnchor="middle">🔒</text>
      <Tx x={584} y={350} s={44} fill={RED}>R$ 3.000</Tx></>}
    {n >= 2 && <><rect x={190} y={380} width={340} height={66} rx={16} fill={RED} stroke={INK} strokeWidth={6} />
      <Tx x={360} y={428} s={40} fill="#fff">SEGUNDA, 6H</Tx></>}
  </svg>
);
const Placa: React.FC<{txt: string; col: string; ico?: string}> = ({txt, col, ico}) => (
  <svg width={640} height={200} viewBox="0 0 640 200" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={188} rx={28} fill="#FFFDF5" stroke={col} strokeWidth={14} />
    {ico && <text x={90} y={130} fontSize={90} textAnchor="middle">{ico}</text>}
    <Tx x={ico ? 370 : 320} y={124} s={Math.min(70, (ico ? 900 : 1100) / txt.length)} fill={col}>{txt}</Tx>
  </svg>
);
const Cofre: React.FC<{n: number}> = ({n}) => (
  <svg width={620} height={480} viewBox="0 0 620 480" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={20} y={20} width={360} height={360} rx={30} fill="#8A94A6" />
      <rect x={50} y={50} width={300} height={300} rx={20} fill="#A8B2C2" />
      <circle cx={200} cy={200} r={70} fill="#6A7486" /><circle cx={200} cy={200} r={18} fill={INK} />
      {W(4, (i) => <rect key={i} x={410} y={250 - i * 36} width={180} height={40} rx={8} fill="#7BC67E" strokeWidth={6} />)}
    </g>
    <Tx x={500} y={110} s={44} fill={G}>R$</Tx>
    <rect x={60} y={395} width={280} height={70} rx={16} fill={G} stroke={INK} strokeWidth={6} />
    <Tx x={200} y={444} s={44} fill="#fff">NÃO SOME</Tx>
    {n >= 2 && <><rect x={360} y={330} width={250} height={135} rx={16} fill="#FFFDF5" stroke={G} strokeWidth={8} />
      <Tx x={485} y={385} s={30} fill={INK}>SALDO ANTIGO</Tx><Tx x={485} y={440} s={42} fill={G}>LIVRE ✅</Tx></>}
  </svg>
);
const Barreira: React.FC<{t: number; hit: number}> = ({t, hit}) => (
  <svg width={720} height={380} viewBox="0 0 720 380" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={708} height={368} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={360} y={70} s={40} fill={INK}>🌙 3H · TRANSFERIR TUDO</Tx>
    {W(3, (i) => { const p = ((t * 1.3 + i / 3) % 1); const x = 60 + Math.min(p * 520, 330);
      return <g key={i} transform={`translate(${x} ${130 + i * 70})`} opacity={p * 520 > 330 ? 0.3 : 1}>
        <rect x={0} y={0} width={120} height={50} rx={12} fill="#7BC67E" stroke={INK} strokeWidth={5} /><Tx x={60} y={36} s={28} fill="#fff">R$ →</Tx></g>; })}
    <rect x={470} y={100} width={60} height={240} fill={RED} stroke={INK} strokeWidth={8} />
    {W(4, (i) => <rect key={i} x={470} y={115 + i * 60} width={60} height={22} fill="#fff" />)}
    <Tx x={620} y={200} s={46} fill={RED}>R$ 7</Tx><Tx x={620} y={250} s={46} fill={RED}>MIL</Tx>
    {hit > 0 && <Tx x={620} y={320} s={34} fill={RED}>🛑 PAROU</Tx>}
  </svg>
);
const Caixote: React.FC = () => (
  <g transform="translate(-60 -150)" stroke={INK} strokeWidth={7}>
    <rect x={-40} y={60} width={200} height={110} fill="#D9A86A" />
    {W(4, (j) => <circle key={j} cx={-10 + j * 46} cy={60} r={24} fill={['#E0443A', '#F28C28', '#6BBF59', '#F2C94C'][j]} strokeWidth={5} />)}
  </g>
);
const Escolha: React.FC = () => (
  <svg width={900} height={300} viewBox="0 0 900 300" style={{overflow: 'visible'}}>
    {[[10, 'PROTEGE', '🛡️', G], [480, 'PRENDE', '🔒', RED]].map(([x, l, e, c]: any) =>
      <g key={l}><rect x={x} y={10} width={410} height={280} rx={30} fill="#FFFDF5" stroke={c} strokeWidth={14} />
        <text x={x + 205} y={140} fontSize={110} textAnchor="middle">{e}</text><Tx x={x + 205} y={250} s={64} fill={c}>{l}</Tx></g>)}
  </svg>
);

export const SergioStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {sergio: [280], bento: [820]});
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  const at = (k: string) => (after(k) ? c[k] : 1e9);
  let bg: React.ReactNode = <Feira t={t} />;
  const corner = (d: string, h: string, col?: string) => { st.tag = <Abs x={880} y={300} s={0.9}><DiaHora d={d} h={h} col={col} /></Abs>; };
  switch (id) {
    case 's1': {
      on('sergio', {x: 300, expr: 'shock', pose: PHONE, hold: <CelMao buzz t={t} />, look: 0.2});
      on('bento', {x: 830, expr: 'surprised', pose: FWDL, look: -0.4}); st.focus = ['sergio', 'bento'];
      st.ui = <Abs x={540} y={640} s={1.1}><Gancho /></Abs>;
      B([[s0, FWDL, 'surprised'], [s0 + 40, OPEN, 'smug']]);
      break;
    }
    case 's3': case 's4': case 's11': {
      on('sergio', {x: 290, expr: 'happy', look: 0.3}); on('bento', {x: 830, expr: 'smile', pose: FWDL, look: -0.4}); st.focus = ['sergio', 'bento'];
      if (id === 's3') {
        const k = after('dez') ? 1 : cl((f - s0) / Math.max(1, (c.dez ?? s0 + 100) - s0));
        st.ui = card(<Contador v={10000 * k * (0.6 + 0.4 * k)} t={t} />, s0, 1.0);
        set('sergio', {pose: after('dez') ? CHEER : FWD, dy: hop(f, c.dez ?? -99, 24)});
        B([[s0, FWDL, 'smile'], [at('dez'), POINTL, 'happy']]);
        if (after('dez')) P1('💰', 'R$ 10 MIL NA CONTA', '#5DFF8A', c.dez); }
      if (id === 's4') {
        set('sergio', {expr: after('trav') ? 'shock' : 'smile', pose: PHONE, hold: <CelMao buzz={after('trav')} t={t} />, dy: hop(f, c.trav ?? -99, 26)});
        st.ui = card(<Tela k={after('trav') ? 1 : 0} />, s0, 0.78, 560, 600);
        B([[s0, FWDL, 'neutral'], [at('trav'), SHOCK, 'surprised']]); }
      if (id === 's11') {
        set('sergio', {expr: 'sad', pose: CARRY, hold: <Caixote />});
        st.ui = card(<svg width={360} height={400} viewBox="0 0 360 400" style={{overflow: 'visible'}}><g transform="translate(30 0)"><Relogio t={t} stop /></g>
          <rect x={40} y={320} width={280} height={70} rx={16} fill={RED} stroke={INK} strokeWidth={6} /><Tx x={180} y={370} s={40} fill="#fff">DOMINGO...</Tx></svg>, s0, 1.0);
        B([[s0, FWDL, 'sad'], [at('aper'), OPEN, 'neutral']]);
        if (after('aper')) P1('😓', 'O APERTO VEM PRIMEIRO', '#FF4D5A', c.aper); }
      break;
    }
    case 's5': {
      bg = <BancoCentral t={t} />;
      on('bento', {x: 760, expr: 'smile', look: -0.4}); st.focus = ['bento'];
      B([[s0, OPEN, 'smile'], [at('reg'), POINTL, 'smug'], [at('mar'), FWDL, 'happy']]);
      if (after('reg')) P1('🏛️', 'REGRA NOVA DO BANCO CENTRAL', '#FFD84D', c.reg);
      st.ui = after('mar') ? card(<Calendar top="MARÇO" day="1º" sub="2027" />, c.mar, 1.0, 380, 760) : card(<Calendar top="FEVEREIRO" day="28" sub="2027" />, s0, 1.0, 380, 760);
      break;
    }
    case 's8': {
      on('sergio', {x: 260, expr: 'neutral', look: 0.2}); on('moto', {x: 540, expr: 'neutral', look: 0}); on('julia', {x: 820, expr: 'neutral', look: -0.2});
      st.focus = ['sergio', 'moto', 'julia'];
      if (after('emp')) { bg = <Escritorio t={t} v="firma" titulo="🏢 EMPRESA" />;
        st.ui = card(<Placa txt="EMPRESA = R$ 30 MIL" col={BLUE} />, c.emp, 1.05); }
      else { st.ui = card(<Placa txt="MEI = R$ 7 MIL" col={RED} ico="🧾" />, after('mei') ? c.mei : s0, 1.05);
        if (after('mei')) ['sergio', 'moto', 'julia'].forEach((k, i) => set(k, {expr: 'surprised', dy: hop(f, c.mei + i * 4, 20)})); }
      break;
    }
    case 's10': {
      bg = <Feira t={t} night />;
      on('golp', {x: 280, expr: after('mad') ? 'angry' : 'smug', pose: PHONE, hold: <CelMao t={t} />, look: 0.3});
      on('bento', {x: 830, expr: 'smug', look: -0.4}); st.focus = ['golp', 'bento'];
      st.ui = card(<Barreira t={t} hit={after('mad') ? 1 : 0} />, after('golp') ? c.golp : s0, 1.0);
      B([[s0, FWDL, 'neutral'], [at('golp'), POINTL, 'smug']]);
      st.stamp = after('mad') ? stampTop(f, 'GOLPE TRAVADO', c.mad, G, 60) : null;
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('sergio', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: FWD, look: 0.4}); st.focus = ['bento', 'sergio'];
      if (id === 's2') { st.bentoIn(); if (f >= s0 + 18) B([[s0, OPEN, 'smile']]); st.ui = card(<Gancho />, s0, 0.9); }
      if (id === 's6') {
        B([[s0, OPEN, 'smile'], [at('h'), FWD, 'neutral'], [at('fds'), TWO, 'surprised', 'up'], [at('sete'), POINT, 'smug']]);
        st.ui = card(<Janela n={after('sete') ? 3 : after('fds') ? 2 : 1} t={t} />, after('h') ? c.h : s0, 1.0);
        if (after('sete')) set('sergio', {expr: 'shock'}); }
      if (id === 's7') {
        B([[s0, FWD, 'neutral'], [at('conta'), SPLIT, 'smile'], [at('res'), 'scratch', 'sad']]);
        st.ui = after('conta') ? card(<Barra n={after('res') ? 2 : after('menos') ? 1 : 0} />, c.conta, 1.0)
          : card(<Placa txt="LIBERA 6H DIA ÚTIL" col={BLUE} ico="⏰" />, s0, 1.0);
        if (after('res')) set('sergio', {expr: 'sad'}); }
      if (id === 's9') {
        B([[s0, OPEN, 'happy'], [at('saldo'), FWD, 'smile']]);
        st.ui = card(<Cofre n={after('saldo') ? 2 : 1} />, s0, 1.0);
        set('sergio', {expr: 'smile'}); }
      if (id === 's12') { on('sergio', {x: 880, expr: 'smile', look: -0.4}); on('bento', {x: 540, expr: 'happy', look: 0}); st.focus = ['bento'];
        B([[s0, TWO, 'happy', 'up'], [at('coment'), 'pointDown', 'smile'], [at('manda'), 'wave', 'happy']]);
        if (after('manda')) { P1('📲', 'MANDA PRA QUEM VENDE NO SÁBADO', '#5DFF8A', c.manda); st.ui = card(<R.ShareIcon s={220} />, c.manda, 1.0); }
        else { P1('💬', 'PROTEGE OU PRENDE?', '#FFD84D', s0); st.ui = card(<Escolha />, s0, 0.95); } }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={id !== 's1'} />;
};
