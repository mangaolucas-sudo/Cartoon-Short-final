import React from 'react';
import {Spec, BENTO} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Valor} from './jprops';
import {DiaStamp} from './mprops';
import {useStage, Render, Escritorio, Sala, Abs, INK, RED, G, W, pop, hop, SHOCK, POINT, CHEER} from './Kit';

/* EP "Salário mínimo 2027: +R$ 122. Sobra quanto?" — o balde furado.
   Valores: R$ 1.621 -> R$ 1.743 (+122); INPC 4,89% (~79); INSS ~9; 122 - 79 - 9 = 34 antes das contas. Personagens genéricos. */
export const ZE: Spec = {skin: '#c08a5e', hair: 'short', hairCol: '#2a1a10', shirt: '#5A7FA8', emblem: '#FFD84D', pants: '#3a3a44', seed: 613};
const SPECS = {ze: ZE, bento: BENTO};
const ORDER = ['ze', 'bento'];
export const STORY = new Set(Array.from({length: 10}, (_, i) => `b${i + 1}`));
const BLUE = '#1E3A8A', AGUA = '#5DB8F0';
const cl = (v: number) => Math.max(0, Math.min(1, v));

const stampTop = (f: number, txt: string, at: number, col: string, dur = 50) =>
  f >= at && f < at + dur ? <Abs x={540} y={330} s={0.52}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
const OPEN = {L: [70, -20] as [number, number], R: [70, -20] as [number, number]};
const SPLIT = {L: [100, -30] as [number, number], R: [100, -30] as [number, number]};
const FWD = {L: [8, 0] as [number, number], R: [72, -15] as [number, number]};
const FWDL = {L: [72, -15] as [number, number], R: [8, 0] as [number, number]};
const TWO = {L: [150, 15] as [number, number], R: [150, 15] as [number, number]};
const HOLD = {L: [8, 0] as [number, number], R: [22, -70] as [number, number]};
type Gest = [number, any, string, ('up' | null)?];
const gesto = (f: number, list: Gest[]) => {
  let g = list[0];
  for (const x of list) if (f >= x[0]) g = x;
  const alt = Math.floor((f - g[0]) / 150) % 2 === 1;
  return alt ? {pose: 'hips' as any, expr: 'smile', finger: null} : {pose: g[1], expr: g[2], finger: g[3] ?? null};
};

/* balde pequeno na mão, pingando moedas */
export const BaldeMao: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(0 -10)" stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M-60 40 Q0 -40 60 40" fill="none" strokeWidth={8} />
    <path d="M-70 40 H70 L56 170 H-56 Z" fill="#B8C4CC" />
    <rect x={-66} y={60} width={132} height={34} fill={AGUA} strokeWidth={5} />
    {[0, 1, 2].map((i) => { const y = 120 + ((t * 120 + i * 40) % 120);
      return <circle key={i} cx={-20 + i * 20} cy={y + 60} r={12} fill="#F2C94C" strokeWidth={5} />; })}
  </g>
);
/* balde grande: nível de água, copo entrando, furos vazando */
const BaldeGrande: React.FC<{lvl: number; cup: number; holes: number; t: number}> = ({lvl, cup, holes, t}) => {
  const top = 90, bot = 400, y = bot - (bot - top - 20) * lvl;
  const H = [[150, 300, '1 INFLAÇÃO'], [455, 250, '2 INSS'], [300, 395, '3 CONTAS']] as const;
  return (
    <svg width={640} height={470} viewBox="0 0 640 470" style={{overflow: 'visible'}}>
      <defs><clipPath id="bd"><path d="M140 90 H500 L460 400 H180 Z" /></clipPath></defs>
      <path d="M150 100 Q320 -40 490 100" fill="none" stroke={INK} strokeWidth={10} />
      <path d="M140 90 H500 L460 400 H180 Z" fill="#D7DEE3" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <rect x={100} y={y} width={440} height={400} fill={AGUA} clipPath="url(#bd)" />
      <path d="M140 90 H500 L460 400 H180 Z" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {cup > 0 && <g transform={`translate(${560 - 60 * cup} ${-30 + 30 * cup}) rotate(${-40 * cup})`} stroke={INK} strokeWidth={7}>
        <path d="M0 0 H70 L60 100 H10 Z" fill="#fff" /><rect x={6} y={20} width={58} height={50} fill={AGUA} strokeWidth={0} />
        <path d="M0 0 H70 L60 100 H10 Z" fill="none" /></g>}
      {H.slice(0, holes).map(([hx, hy, l], i) => {
        const side = hx < 320 ? -1 : 1;
        return <g key={i}>
          <circle cx={hx} cy={hy} r={13} fill={INK} />
          {lvl > 0.05 && W(3, (k) => { const p = ((t * 1.6 + k / 3) % 1); return <circle key={k} cx={hx + side * (20 + p * 60)} cy={hy + p * p * 120} r={10} fill={k === 1 ? '#F2C94C' : AGUA} stroke={INK} strokeWidth={4} />; })}
          <rect x={hx + side * 40 - (side < 0 ? 230 : 0)} y={hy - 84} width={230} height={62} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
          <Tx x={hx + side * 40 + (side < 0 ? -115 : 115)} y={hy - 40} s={36} fill="#fff">{l}</Tx>
        </g>;
      })}
    </svg>
  );
};
/* capa/frame 0: pergunta grande + balde furado */
const Gancho: React.FC<{t: number}> = ({t}) => (
  <svg width={760} height={640} viewBox="0 0 760 640" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={250} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={380} y={70} s={40} fill="#7A6A5A">SALÁRIO MÍNIMO 2027</Tx>
    <Tx x={380} y={160} s={96} fill={G}>+ R$ 122</Tx>
    <Tx x={380} y={232} s={58} fill={RED}>SOBRA QUANTO?</Tx>
    <g transform="translate(40 240) scale(0.85)"><BaldeGrande lvl={0.5} cup={0} holes={3} t={t} /></g>
  </svg>
);
/* manchete: +R$ 122 riscado -> REAJUSTE */
const Manchete: React.FC<{k: number}> = ({k}) => (
  <svg width={620} height={300} viewBox="0 0 620 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={288} rx={18} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <Tx x={310} y={66} s={34} fill="#7A6A5A">📰 SALÁRIO MÍNIMO 2027</Tx>
    <Tx x={310} y={170} s={92} fill={G}>+ R$ 122</Tx>
    <path d={`M120 140 H${120 + 380 * k}`} stroke={RED} strokeWidth={16} strokeLinecap="round" />
    <g opacity={k}><rect x={170} y={200} width={280} height={66} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
      <Tx x={310} y={246} s={40} fill="#fff">REAJUSTE</Tx></g>
  </svg>
);
/* conta do balde, linha por linha */
const Sobra: React.FC<{n: number}> = ({n}) => {
  const L: [string, string, string][] = [['REAJUSTE', '+ 122', G], ['INFLAÇÃO', '– 79', RED], ['INSS', '– 9', RED], ['ANTES DAS CONTAS', '= 34', BLUE]];
  return (
    <svg width={600} height={330} viewBox="0 0 600 330" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={588} height={318} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
      {L.slice(0, n).map(([a, b, c], i) => <g key={i}>
        {i === 3 && <path d="M40 238 H560" stroke={INK} strokeWidth={5} />}
        <Tx x={190} y={78 + i * 70 + (i === 3 ? 12 : 0)} s={36} fill="#7A6A5A">{a}</Tx>
        <Tx x={470} y={80 + i * 70 + (i === 3 ? 12 : 0)} s={50} fill={c}>{b.replace(/^([+–=]) /, '$1 R$ ')}</Tx></g>)}
    </svg>
  );
};
/* corrida: feijão +37% x salário +7,5% */
const Corrida: React.FC<{k: number}> = ({k}) => (
  <svg width={620} height={280} viewBox="0 0 620 280" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={268} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <text x={60} y={115} fontSize={56} textAnchor="middle">🫘</text>
    <rect x={110} y={70} width={430 * k} height={60} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
    {k > 0.45 && <Tx x={110 + 430 * k - 70} y={112} s={36} fill="#fff">+37%</Tx>}
    <text x={60} y={215} fontSize={56} textAnchor="middle">💵</text>
    <rect x={110} y={170} width={Math.max(10, 87 * k)} height={60} rx={12} fill={G} stroke={INK} strokeWidth={6} />
    <Tx x={110 + 87 * k + 80} y={212} s={36} fill={G}>+7,5%</Tx>
  </svg>
);
const Contas: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={230} viewBox="0 0 640 230" style={{overflow: 'visible'}}>
    {[['🏠', 'ALUGUEL'], ['💡', 'LUZ'], ['🛒', 'MERCADO'], ['💳', 'CARTÃO']].map(([e, l], i) => i < n &&
      <g key={l}><rect x={8 + i * 158} y={10} width={150} height={210} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
        <text x={83 + i * 158} y={100} fontSize={70} textAnchor="middle">{e}</text>
        <Tx x={83 + i * 158} y={150} s={26} fill={INK}>{l}</Tx><Tx x={83 + i * 158} y={200} s={36} fill={RED}>↑</Tx></g>)}
  </svg>
);
const Enquete: React.FC = () => (
  <svg width={660} height={250} viewBox="0 0 660 250" style={{overflow: 'visible'}}>
    {[[10, 'CONQUISTA', '🏆', G], [340, 'MIGALHA', '🍞', RED]].map(([x, l, e, c]: any) =>
      <g key={l}><rect x={x} y={10} width={310} height={230} rx={26} fill="#FFFDF5" stroke={c} strokeWidth={12} />
        <text x={x + 155} y={120} fontSize={90} textAnchor="middle">{e}</text><Tx x={x + 155} y={200} s={44} fill={c}>{l}</Tx></g>)}
  </svg>
);

export const BaldeStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {ze: [260], bento: [820]});
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  const at = (k: string) => (after(k) ? c[k] : 1e9);
  switch (id) {
    case 'b1': case 'b10': {
      const loop = id === 'b10';
      on('ze', {x: 280, expr: 'worried', pose: HOLD, hold: <BaldeMao t={t} />, look: 0.4});
      on('bento', {x: 830, expr: 'smile', pose: FWDL, look: -0.4}); st.focus = ['ze', 'bento'];
      if (loop || after('na')) P1('🪣', loop && after('sob') ? 'SOBROU QUANTO PRA VOCÊ?' : 'SALÁRIO MÍNIMO 2027', '#FFD84D', loop && after('sob') ? c.sob : s0);
      st.ui = after('na') ? card(<Manchete k={cl((f - c.na) / 10)} />, c.na, 1.05)
        : <Abs x={540} y={640} s={1.12}><Gancho t={t} /></Abs>;
      if (after('na')) set('ze', {expr: 'surprised'});
      B([[s0, FWDL, 'smile'], [at('na'), OPEN, 'smug']]);
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('ze', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: FWD, look: 0.4}); st.focus = ['bento', 'ze'];
      if (id === 'b2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0);
        if (f >= s0 + 18) B([[s0, OPEN, 'smile']]);
        st.ui = card(<Manchete k={1} />, s0, 1.0); }
      if (id === 'b3') {
        B([[s0, FWD, 'smile'], [at('d'), POINT, 'happy'], [at('par'), SPLIT, 'smug']]);
        st.ui = after('d') ? card(<Valor v="+ R$ 122/MÊS" sub="NO PAPEL" w={560} />, c.d, 1.05)
          : card(<Valor v="1.621 → 1.743" sub="SALÁRIO MÍNIMO (R$)" col={BLUE} w={600} />, s0, 1.05);
        if (after('d')) set('ze', {expr: 'happy', pose: CHEER, dy: hop(f, c.d, 20)});
        if (after('par')) { set('ze', {expr: 'smile', pose: FWD}); P1('🤔', 'PARECE AUMENTO, NÉ?', '#FFD84D', c.par); } }
      if (id === 'b4') {
        B([[s0, OPEN, 'smile'], [at('copo'), FWD, 'happy'], [at('furos'), TWO, 'surprised', 'up']]);
        const lvl = 0.45 + (after('copo') ? 0.25 * cl((f - c.copo) / 25) : 0);
        st.ui = card(<BaldeGrande lvl={lvl} cup={after('copo') && !after('furos') ? cl((f - c.copo) / 8) : 0} holes={after('furos') ? 3 : 0} t={t} />, s0, 0.95);
        if (after('furos')) { P1('🕳️', 'O BALDE TEM 3 FUROS', '#FF4D5A', c.furos); set('ze', {expr: 'shock', dy: hop(f, c.furos, 18)}); } }
      if (id === 'b5') {
        B([[s0, POINT, 'neutral', 'up'], [at('d79'), FWD, 'smile'], [at('fei'), SPLIT, 'surprised'], [at('corr'), 'scratch', 'smug']]);
        st.ui = after('fei') ? card(<Corrida k={cl((f - c.fei) / 25)} />, c.fei, 1.05)
          : after('d79') ? card(<Sobra n={2} />, c.d79, 1.0)
          : card(<BaldeGrande lvl={0.7} cup={0} holes={1} t={t} />, s0, 0.95);
        if (after('fei')) set('ze', {expr: 'shock'}); }
      if (id === 'b6') {
        B([[s0, TWO, 'neutral', 'up'], [at('inss'), FWD, 'smile']]);
        st.ui = after('inss') ? card(<Sobra n={after('cor') ? 4 : 3} />, c.inss, 1.0) : card(<BaldeGrande lvl={0.5} cup={0} holes={2} t={t} />, s0, 0.95);
        set('ze', {expr: 'worried'}); }
      if (id === 'b7') {
        B([[s0, OPEN, 'neutral'], [at('sub'), SPLIT, 'sad']]);
        st.ui = card(<Contas n={after('al') ? Math.min(4, 1 + Math.floor((f - c.al) / 18)) : 0} />, s0, 1.2);
        if (after('sub')) set('ze', {expr: 'sad'}); }
      if (id === 'b8') { P1('🪣', 'SOBRA QUASE NADA', '#FF4D5A', s0);
        B([[s0, FWD, 'neutral'], [at('feira'), 'scratch', 'sad'], [at('rep'), OPEN, 'smug']]);
        st.ui = card(<BaldeGrande lvl={0.08} cup={0} holes={3} t={t} />, s0, 0.95);
        set('ze', {expr: 'sad'});
        if (after('rep')) st.stamp = stampTop(f, 'REPOSIÇÃO?', c.rep, RED, 70); }
      if (id === 'b9') { on('ze', {x: 820, expr: 'smile', look: -0.4});
        B([[s0, OPEN, 'happy'], [at('coment'), 'pointDown', 'smile'], [at('manda'), 'wave', 'happy']]);
        if (after('manda')) { P1('📲', 'MANDA PRA QUEM JÁ GASTOU', '#5DFF8A', c.manda); st.ui = card(<R.ShareIcon s={220} />, c.manda, 1.0); }
        else { P1('💬', 'CONQUISTA OU MIGALHA?', '#FFD84D', s0); st.ui = card(<Enquete />, s0, 1.0); } }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^b(2|3|4|5|6|7|8|9)$/.test(id)} />;
};
