import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Metade} from './Cnpj';
import {useStage, Render, Escritorio, Bg, Piso, Abs, Balao, Cartao, INK, RED, G, pop, hop, SHOCK, POINT, CHEER} from './Kit';

/* EP "Salário mínimo: Brasil x Portugal x Flórida" — três primos genéricos.
   História fictícia baseada em situação real. Valores de dez/2026. */
export const CAIO: Spec = {skin: '#c48a62', hair: 'short', hairCol: '#2a1a10', shirt: '#2E9A55', emblem: '#F2D23A', pants: '#2F3E66', seed: 321};
export const BIA: Spec = {skin: '#e3b48e', hair: 'long', hairCol: '#5a3420', shirt: '#C8362E', emblem: '#2E8A4A', pants: '#3A4050', seed: 331};
export const LEO: Spec = {skin: '#a8714c', hair: 'quiff', hairCol: '#1a100a', shirt: '#2C4E9A', emblem: '#E8E8F0', pants: '#4A4038', seed: 341};
const SPECS = {caio: CAIO, bia: BIA, leo: LEO, bento: BENTO};
const ORDER = ['caio', 'bia', 'leo', 'bento'];
export const STORY = new Set(Array.from({length: 13}, (_, i) => `t${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A';
const SY = 1100;
const PX = {caio: 200, bia: 540, leo: 880};
const SC = 0.5;

/* três janelas: Brasil, Portugal, Flórida */
const Tres: React.FC<{t: number}> = ({t}) => (
  <Bg>
    {[['#FFE9A8', '#2E9A55', '🇧🇷 BRASIL', 230], ['#F6D2CC', '#C8362E', '🇵🇹 PORTUGAL', 200], ['#CFE0FA', '#2C4E9A', '🇺🇸 FLÓRIDA', 170]].map(([bg, col, l, cx]: any, i) => (
      <g key={l} transform={`translate(${-60 + i * 400} 0)`}>
        <rect x={0} y={0} width={400} height={1400} fill={bg} stroke={INK} strokeWidth={8} />
        <rect x={cx - 140} y={860} width={280} height={76} rx={18} fill={col} stroke={INK} strokeWidth={7} />
        <Tx x={cx} y={910} s={32} fill="#fff" max={250}>{l}</Tx>
      </g>
    ))}
    <Piso y={1400} a="#C9A87A" b="#BF9C6C" />
  </Bg>
);

/* iPhone + palpite */
const Palpite: React.FC<{k: number}> = ({k}) => (
  <svg width={640} height={420} viewBox="0 0 640 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <rect x={40} y={40} width={120} height={220} rx={24} fill="#2A2A30" stroke={INK} strokeWidth={8} />
    <rect x={54} y={64} width={92} height={170} rx={10} fill="#6A8AD8" />
    <circle cx={128} cy={84} r={12} fill="#111" />
    <Tx x={400} y={110} s={40} fill={INK} max={420}>📱 IPHONE 18 PRO</Tx>
    <Tx x={400} y={180} s={44} fill={RED} max={420}>QUEM COMPRA</Tx>
    <Tx x={400} y={232} s={44} fill={RED} max={420}>PRIMEIRO?</Tx>
    <g opacity={k}>
      {[['A', 'CAIO 🇧🇷', '#2E9A55'], ['B', 'BIA 🇵🇹', '#C8362E'], ['C', 'LÉO 🇺🇸', '#2C4E9A']].map(([l, n, col], i) => (
        <g key={l} transform={`translate(${30 + i * 196} 290)`}>
          <rect x={0} y={0} width={184} height={96} rx={18} fill={col} stroke={INK} strokeWidth={6} />
          <Tx x={36} y={62} s={42} fill="#fff">{l}</Tx>
          <Tx x={116} y={60} s={26} fill="#fff" max={110}>{n}</Tx>
        </g>
      ))}
    </g>
  </svg>
);

/* corrida até o iPhone */
const ROWS: [string, string, string, string, number, string][] = [
  ['🇧🇷', 'CAIO', 'R$ 1.621', 'iPhone R$ 11.999', 1, '7+ MESES'],
  ['🇵🇹', 'BIA', '€ 920', 'iPhone € 1.499', 0.22, '1,5 MÊS'],
  ['🇺🇸', 'LÉO', 'US$ 15/H', 'iPhone ~US$ 1.200', 0.07, '~2 SEMANAS'],
];
const Corrida: React.FC<{n: number; k: number}> = ({n, k}) => (
  <svg width={680} height={480} viewBox="0 0 680 480" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={668} height={468} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h608 a30 30 0 0 1 30 30 v54 H6 Z" fill={BLUE} stroke={INK} strokeWidth={10} />
    <Tx x={340} y={66} s={32} fill="#fff" max={620}>⏱️ SALÁRIO MÍNIMO ATÉ O IPHONE</Tx>
    {ROWS.map(([fl, nm, sal, ip, w, tm], i) => {
      const on = i < n, kk = i === n - 1 ? k : 1;
      const col = i === 0 ? RED : i === 1 ? ORANGE : G;
      return <g key={nm} opacity={on ? 1 : 0.15} transform={`translate(0 ${110 + i * 120})`}>
        <Tx x={50} y={50} s={44}>{fl}</Tx>
        <Tx x={90} y={30} s={26} anchor="start" fill={INK}>{nm} · {sal}</Tx>
        <Tx x={90} y={58} s={20} anchor="start" fill="#7A6A5A">{ip}</Tx>
        <rect x={300} y={14} width={340} height={56} rx={14} fill="#EEE6D8" stroke={INK} strokeWidth={5} />
        {on && <rect x={303} y={17} width={Math.max(30, 334 * w * kk)} height={50} rx={11} fill={col} />}
        {on && <Tx x={470} y={52} s={28} fill={w * kk > 0.45 ? '#fff' : INK}>{tm}</Tx>}
      </g>;
    })}
  </svg>
);

/* barra salário x aluguel */
const Aluguel: React.FC<{cidade: string; sal: string; alu: string; r: number; k: number; nota: string}> = ({cidade, sal, alu, r, k, nota}) => (
  <svg width={660} height={420} viewBox="0 0 660 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h588 a30 30 0 0 1 30 30 v54 H6 Z" fill={RED} stroke={INK} strokeWidth={10} />
    <Tx x={330} y={66} s={32} fill="#fff" max={600}>🏠 ALUGUEL EM {cidade}</Tx>
    <Tx x={40} y={150} s={28} anchor="start" fill={INK}>💼 SALÁRIO MÍNIMO · {sal}</Tx>
    <rect x={40} y={166} width={400} height={54} rx={12} fill={G} stroke={INK} strokeWidth={6} />
    <Tx x={40} y={272} s={28} anchor="start" fill={INK}>🏠 APTO DE 1 QUARTO · {alu}</Tx>
    <rect x={40} y={288} width={Math.max(10, 400 * r * k)} height={54} rx={12} fill={r > 1 ? RED : ORANGE} stroke={INK} strokeWidth={6} />
    <path d="M440 150 V360" stroke={INK} strokeWidth={4} strokeDasharray="10 8" />
    <Tx x={330} y={392} s={24} fill={r > 1 ? RED : '#7A6A5A'} max={600}>{nota}</Tx>
  </svg>
);

/* descontos */
const Descontos: React.FC<{n: number}> = ({n}) => (
  <svg width={660} height={380} viewBox="0 0 660 380" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={368} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h588 a30 30 0 0 1 30 30 v54 H6 Z" fill={INK} stroke={INK} strokeWidth={10} />
    <Tx x={330} y={66} s={32} fill="#fff">✂️ IMPOSTO TEM EM TODO LUGAR</Tx>
    {[['🇵🇹 BIA', '-11% SEGURANÇA SOCIAL'], ['🇧🇷 CAIO', '- INSS'], ['🇺🇸 LÉO', '- IMPOSTO FEDERAL']].map(([a, b], i) => (
      <g key={a} opacity={i < n ? 1 : 0.12} transform={`translate(0 ${110 + i * 84})`}>
        <Tx x={50} y={46} s={32} anchor="start" fill={INK}>{a}</Tx>
        <rect x={250} y={4} width={370} height={60} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
        <Tx x={435} y={46} s={28} fill="#fff" max={350}>{b}</Tx>
      </g>
    ))}
  </svg>
);

/* enquete A/B/C */
const ABC: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={470} viewBox="0 0 640 470" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={458} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={70} s={36} fill={INK} max={580}>E VOCÊ? 🤔</Tx>
    {[['A', 'FICAVA NO BRASIL 🇧🇷', '#2E9A55'], ['B', 'IA PRA PORTUGAL 🇵🇹', '#C8362E'], ['C', 'IA PROS EUA 🇺🇸', '#2C4E9A']].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.3} transform={`translate(0 ${i * 120})`}>
        <rect x={40} y={100} width={560} height={100} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={150} r={34} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={166} s={44} fill={col}>{l}</Tx>
        <Tx x={370} y={164} s={36} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

export const PrimosStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {caio: [PX.caio, SC], bia: [PX.bia, SC], leo: [PX.leo, SC], bento: [300, 0.6]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
  const trio = (expr: any = 'neutral') => { on('caio', {x: PX.caio, s: SC, expr, look: 0.2}); on('bia', {x: PX.bia, s: SC, expr}); on('leo', {x: PX.leo, s: SC, expr, look: -0.2}); };
  const duo = (k: 'caio' | 'bia' | 'leo', expr: any) => { on('bento', {x: 280, s: 0.6, expr: 'smile', pose: POINT, look: 0.4}); on(k, {x: 800, s: 0.6, expr, look: -0.4}); st.focus = ['bento', k]; };
  switch (id) {
    case 't1': case 't13': {
      const loop = id === 't13';
      bg = <Tres t={t} />; trio('neutral'); st.focus = ['caio', 'bia', 'leo'];
      P1('👨‍👩‍👦', 'TRÊS PRIMOS, SALÁRIO MÍNIMO', '#FFD84D', s0);
      if (after('caio')) set('caio', {expr: 'happy', dy: hop(f, c.caio, 18)});
      if (after('bia')) set('bia', {expr: 'happy', dy: hop(f, c.bia, 18)});
      if (after('leo')) set('leo', {expr: 'happy', dy: hop(f, c.leo, 18)});
      st.ui = card(<Palpite k={loop ? 0 : after('chuta') ? Math.min(1, (f - c.chuta) / 8) : 0} />, loop ? s0 : -8, 0.85, 540, 600);
      if (after('iph')) P1('📱', 'QUEM COMPRA UM IPHONE PRIMEIRO?', '#FF4D5A', c.iph);
      if (after('chuta')) { P1('👇', 'CHUTA AÍ: A, B OU C!', '#5DFF8A', c.chuta); st.stamp = big('CHUTA AÍ! 👇', c.chuta + 4, G, SY); }
      break;
    }
    default: {
      on('bento', {x: 300, s: 0.6, expr: 'smile', pose: POINT, look: 0.4});
      on('caio', {x: 600, s: 0.45, expr: 'neutral', look: -0.3}); on('bia', {x: 770, s: 0.45, expr: 'neutral', look: -0.3}); on('leo', {x: 940, s: 0.45, expr: 'neutral', look: -0.3});
      st.focus = ['bento'];
      if (id === 't2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (after('meta')) { P1('⚖️', 'METADE VERDADE, METADE MENTIRA', '#FFD84D', c.meta); st.ui = card(<Metade k={Math.min(1, (f - c.meta - 20) / 8)} />, c.meta, 0.9); } }
      if (id === 't3' || id === 't4' || id === 't5') {
        const n = id === 't3' ? 1 : id === 't4' ? 2 : 3;
        const key = id === 't3' ? 'm7' : id === 't4' ? 'm15' : 's2';
        const k = after(key) ? Math.min(1, (f - c[key]) / (id === 't3' ? 40 : 14)) : 0;
        st.ui = card(<Corrida n={after(key) || after('ip') ? n : n - 1} k={k} />, s0, 0.86, 540, 620);
        if (id === 't3') { duo('caio', after('m7') ? 'sad' : 'neutral'); P1('🇧🇷', 'CAIO: R$ 1.621 POR MÊS', '#FFD84D', s0);
          if (after('ip')) P1('📱', 'IPHONE AQUI: R$ 11.999', '#FF4D5A', c.ip);
          if (after('m7')) { P1('😩', 'MAIS DE 7 MESES DE SALÁRIO', '#FF4D5A', c.m7); st.stamp = big('7 MESES?!', c.m7 + 6, RED, SY); } }
        if (id === 't4') { duo('bia', after('m15') ? 'happy' : 'neutral'); P1('🇵🇹', 'BIA: € 920 POR MÊS', '#FFD84D', s0);
          if (after('ip')) P1('📱', 'IPHONE LÁ: € 1.499', '#FFD84D', c.ip);
          if (after('m15')) P1('🙂', 'UM MÊS E MEIO DE SALÁRIO', '#5DFF8A', c.m15); }
        if (id === 't5') { duo('leo', after('s2') ? 'happy' : 'neutral'); P1('🇺🇸', 'LÉO: US$ 15 POR HORA', '#FFD84D', s0);
          if (after('s2')) { P1('🏆', 'UMAS 2 SEMANAS DE TRABALHO', '#5DFF8A', c.s2); set('leo', {pose: CHEER, dy: hop(f, c.s2 + 30, 22)}); } }
      }
      if (id === 't6') { duo('caio', 'worried'); P1('🤔', 'POR QUE TANTA DIFERENÇA?', '#FFD84D', s0);
        st.ui = card(<Cartao title="🇧🇷 IPHONE NO BRASIL" big={after('imp') ? 'IMPOSTO + DÓLAR' : '?'} sub={after('caro') ? 'UM DOS MAIS CAROS DO MUNDO' : ' '} col={RED} />, after('imp') ? c.imp : s0, 0.9);
        if (after('imp')) P1('💸', 'IMPOSTO E DÓLAR ALTO', '#FF4D5A', c.imp);
        if (after('caro')) P1('🌎', 'UM DOS MAIS CAROS DO MUNDO', '#FF4D5A', c.caro); }
      if (id === 't7') { st.C.caio.show = false; on('bia', {x: 560, s: 0.6, expr: 'happy', pose: CHEER, look: 0.1}); on('leo', {x: 860, s: 0.6, expr: 'happy', pose: CHEER, look: -0.3}); st.focus = ['bia', 'leo'];
        P1('🤑', '"QUEM MORA FORA TÁ RICO!"', '#5DFF8A', s0);
        st.ui = <Abs x={700} y={640} s={pop(f, s0 + 4) * 1.1}><Balao txt="TÁ RICO! 🤑" col={G} /></Abs>;
        if (after('ment')) { P1('❌', 'AÍ QUE VEM A MENTIRA', '#FF4D5A', c.ment); set('bia', {expr: 'shock', pose: SHOCK}); set('leo', {expr: 'shock', pose: SHOCK});
          st.ui = null; st.stamp = big('MENTIRA!', c.ment + 4, RED, 640); } }
      if (id === 't8') { duo('bia', after('mais') ? 'shock' : 'worried'); st.C.caio.show = false; st.C.leo.show = false; P1('🇵🇹', 'ALUGUEL EM LISBOA', '#FFD84D', s0);
        st.ui = card(<Aluguel cidade="LISBOA" sal="€ 920" alu="~€ 1.350" r={1350 / 920} k={after('alu') ? Math.min(1, (f - c.alu) / 20) : 0} nota={after('mais') ? 'MAIS QUE O SALÁRIO INTEIRO!' : ' '} />, s0, 0.88);
        if (after('alu')) P1('🏠', 'APTO DE 1 QUARTO: UNS € 1.350', '#FF4D5A', c.alu);
        if (after('mais')) { P1('😱', 'MAIS QUE O SALÁRIO DA BIA', '#FF4D5A', c.mais); set('bia', {pose: SHOCK, dy: hop(f, c.mais, 18)}); } }
      if (id === 't9') { duo('leo', after('met') ? 'worried' : 'neutral'); st.C.caio.show = false; st.C.bia.show = false; P1('🇺🇸', 'E NA FLÓRIDA?', '#FFD84D', s0);
        st.ui = card(<Aluguel cidade="ORLANDO" sal="~US$ 2.600" alu="~US$ 1.500" r={1500 / 2600} k={after('met') ? Math.min(1, (f - c.met) / 16) : 0.3} nota={after('met') ? 'MAIS DA METADE DO SALÁRIO' : ' '} />, s0, 0.88);
        if (after('met')) P1('🏠', 'ALUGUEL: MAIS DA METADE', '#FF4D5A', c.met); }
      if (id === 't10') { P1('✂️', 'E IMPOSTO TEM EM TODO LUGAR', '#FFD84D', s0);
        st.ui = card(<Descontos n={after('leo') ? 3 : after('caio') ? 2 : after('bia') ? 1 : 0} />, s0, 0.88);
        if (after('bia')) P1('🇵🇹', 'BIA: 11% PRA PREVIDÊNCIA', '#FF4D5A', c.bia);
        if (after('caio')) P1('🇧🇷', 'CAIO: DESCONTA INSS', '#FF4D5A', c.caio);
        if (after('leo')) P1('🇺🇸', 'LÉO: IMPOSTO FEDERAL', '#FF4D5A', c.leo); }
      if (id === 't11') { P1('💡', 'MORAL DA HISTÓRIA', '#FFD84D', s0); ['caio', 'bia', 'leo'].forEach((k) => set(k, {expr: 'surprised'}));
        st.ui = card(<Cartao title="💡 LÁ FORA COMPRA MAIS IPHONE, MAS A CASA CUSTA MAIS" big={after('sobra') ? 'OLHA O QUE SOBRA' : after('entra') ? 'NÃO OLHA SÓ O QUE ENTRA' : 'CASA CUSTA MAIS 🏠'} col={BLUE} />, after('sobra') ? c.sobra : after('entra') ? c.entra : s0, 0.9);
        if (after('sobra')) { P1('🧠', 'OLHA O QUE SOBRA', '#5DFF8A', c.sobra); ['caio', 'bia', 'leo'].forEach((k) => set(k, {expr: 'happy'})); } }
      if (id === 't12') { st.C.caio.show = false; st.C.bia.show = false; st.C.leo.show = false; on('bento', {x: 540, s: 0.6, expr: 'smile', pose: POINT}); st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('manda') ? 'MANDA PRO AMIGO QUE VAI EMBORA 📲' : after('a') ? 'COMENTA A, B OU C!' : 'E VOCÊ?', after('manda') ? '#5DFF8A' : '#FFD84D', after('manda') ? c.manda : after('a') ? c.a : s0);
        st.ui = after('manda') ? <Abs x={540} y={640} s={pop(f, c.manda) * (1 + 0.04 * Math.sin(t * 8))}><Balao txt="MANDA PRO AMIGO! 📲" col={G} s={60} /></Abs>
          : card(<ABC n={after('c') ? 3 : after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.88); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={!/^t(1|13)$/.test(id)} />;
};
