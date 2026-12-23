import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Metade} from './Cnpj';
import {useStage, Render, Escritorio, Sala, Abs, Balao, Cartao, INK, RED, G, pop, hop, SHOCK, POINT, CHEER} from './Kit';

/* EP "Paga imposto até pra morrer? Tem saída?" — Marcos, trabalhador genérico.
   História fictícia baseada em situação real. Sem política. */
export const MARCOS: Spec = {skin: '#c48a62', hair: 'short', hairCol: '#2a1a10', shirt: '#C0703A', emblem: '#E8B48A', pants: '#3A4050', seed: 301};
const SPECS = {marcos: MARCOS, bento: BENTO};
const ORDER = ['marcos', 'bento'];
export const STORY = new Set(Array.from({length: 11}, (_, i) => `m${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A', PURPLE = '#6A3FA0';
const SY = 1100;

/* a conta do Marcos: cada ação vira um imposto */
const CONTA: [string, string, string][] = [['💼', 'GANHOU SALÁRIO', 'IR'], ['🛒', 'GASTOU', 'IMPOSTO'], ['🏠', 'COMPROU CASA', 'ITBI'],
  ['🏡', 'MORA NELA', 'IPTU'], ['⚰️', 'MORREU (HERANÇA)', 'ITCMD']];
const Conta: React.FC<{n: number}> = ({n}) => (
  <svg width={660} height={500} viewBox="0 0 660 500" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={488} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h588 a30 30 0 0 1 30 30 v54 H6 Z" fill={RED} stroke={INK} strokeWidth={10} />
    <Tx x={330} y={66} s={34} fill="#fff">🧮 AS CONTAS DO MARCOS</Tx>
    {CONTA.map(([e, a, b], i) => (
      <g key={a} opacity={i < n ? 1 : 0.12} transform={`translate(0 ${110 + i * 76})`}>
        <Tx x={60} y={46} s={38}>{e}</Tx>
        <Tx x={100} y={44} s={30} anchor="start" fill={INK} max={300}>{a}</Tx>
        <Tx x={430} y={44} s={34} fill={INK}>➜</Tx>
        <rect x={470} y={6} width={160} height={56} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
        <Tx x={550} y={46} s={30} fill="#fff" max={140}>{b}</Tx>
      </g>
    ))}
  </svg>
);

/* imposto seletivo: o "imposto do pecado" */
const Seletivo: React.FC<{n: number}> = ({n}) => (
  <svg width={660} height={420} viewBox="0 0 660 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h588 a30 30 0 0 1 30 30 v54 H6 Z" fill={PURPLE} stroke={INK} strokeWidth={10} />
    <Tx x={330} y={66} s={32} fill="#fff" max={600}>😈 2027: IMPOSTO SELETIVO</Tx>
    {[['🚬', 'CIGARRO'], ['🍺', 'BEBIDA ALCOÓLICA'], ['🥤', 'REFRIGERANTE'], ['🎰', 'APOSTA']].map(([e, l], i) => (
      <g key={l} opacity={i < n ? 1 : 0.12} transform={`translate(${30 + (i % 2) * 305} ${115 + Math.floor(i / 2) * 145})`}>
        <rect x={0} y={0} width={290} height={128} rx={20} fill="#F1E8FA" stroke={INK} strokeWidth={6} />
        <Tx x={145} y={62} s={52}>{e}</Tx>
        <Tx x={145} y={108} s={26} fill={INK} max={260}>{l}</Tx>
      </g>
    ))}
  </svg>
);

/* casa vendida -> casa nova em 180 dias */
const Casa: React.FC<{x: number; col: string; tag: string}> = ({x, col, tag}) => (
  <g transform={`translate(${x} 0)`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M10 120 L110 30 L210 120 Z" fill="#B84A3A" />
    <rect x={30} y={118} width={160} height={130} fill={col} />
    <rect x={92} y={170} width={40} height={78} fill="#6A4A2A" />
    <rect x={44} y={146} width={36} height={36} fill="#9ED4F0" strokeWidth={6} />
    <rect x={20} y={258} width={180} height={50} rx={12} fill="#fff" strokeWidth={6} />
    <Tx x={110} y={294} s={26} fill={INK} max={160}>{tag}</Tx>
  </g>
);
const Troca: React.FC<{k: number; isento: boolean}> = ({k, isento}) => (
  <svg width={660} height={440} viewBox="0 0 660 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={428} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <g transform="translate(0 6)">
      <Casa x={20} col="#F2D9A0" tag="VENDIDA 💰" />
      <g opacity={k}>
        <circle cx={330} cy={150} r={62} fill="#fff" stroke={INK} strokeWidth={8} />
        <Tx x={330} y={146} s={40} fill={BLUE}>180</Tx><Tx x={330} y={182} s={22} fill={INK}>DIAS</Tx>
        <Tx x={330} y={260} s={50} fill={INK}>➜</Tx>
        <Casa x={420} col="#BFE3C8" tag="CASA NOVA 🏡" />
      </g>
    </g>
    {isento && <g transform="rotate(-5 330 380)"><rect x={150} y={338} width={360} height={80} rx={18} fill={G} stroke={INK} strokeWidth={8} />
      <Tx x={330} y={392} s={40} fill="#fff">IR: ISENTO ✅</Tx></g>}
  </svg>
);

/* prejuízo da bolsa que vira desconto no lucro depois */
const Bolsa: React.FC<{k: number}> = ({k}) => (
  <svg width={660} height={420} viewBox="0 0 660 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M60 330 H620 M60 330 V60" stroke="#B8B0A0" strokeWidth={6} />
    <path d="M70 110 L170 150 L240 260 L300 300" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    <rect x={110} y={330} width={200} height={60} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
    <Tx x={210} y={372} s={28} fill="#fff">PREJUÍZO</Tx>
    <g opacity={k}>
      <path d="M330 300 L420 220 L500 150 L600 80" fill="none" stroke={G} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={370} y={330} width={250} height={60} rx={14} fill={G} stroke={INK} strokeWidth={6} />
      <Tx x={495} y={372} s={26} fill="#fff">LUCRO DEPOIS</Tx>
      <rect x={250} y={36} width={260} height={64} rx={16} fill={BLUE} stroke={INK} strokeWidth={6} />
      <Tx x={380} y={80} s={28} fill="#fff">DESCONTA ✂️</Tx>
    </g>
  </svg>
);

/* enquete A/B */
const AB: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={400} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={388} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={36} fill={INK} max={580}>SABIA DE ALGUMA DESSAS? 🤔</Tx>
    {[['A', 'JÁ SABIA', BLUE], ['B', 'VOU USAR AGORA', G]].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.35} transform={`translate(0 ${i * 130})`}>
        <rect x={40} y={120} width={560} height={104} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={172} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={188} s={46} fill={col}>{l}</Tx>
        <Tx x={370} y={186} s={40} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

export const ImpostoStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {marcos: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
  switch (id) {
    case 'm1': case 'm11': {
      const loop = id === 'm11';
      bg = <Sala t={t} />;
      const n = after('mor') ? 5 : after('mora') ? 4 : after('casa') ? 3 : after('gas') ? 2 : after('sal') ? 1 : 0;
      on('marcos', {x: 330, expr: n >= 3 ? 'worried' : 'neutral', look: 0.4, dy: n ? hop(f, [c.sal, c.gas, c.casa, c.mora, c.mor][n - 1], 14) : 0}); st.focus = ['marcos'];
      P1('🧮', 'O MARCOS FEZ AS CONTAS…', '#FFD84D', s0);
      st.ui = card(<Conta n={n} />, loop ? s0 : -8, 0.85, 540, 640);
      if (after('mor')) { P1('⚰️', 'ATÉ A HERANÇA PAGA IMPOSTO!', '#FF4D5A', c.mor); set('marcos', {expr: 'shock'}); }
      if (after('ate')) { P1('😱', '"ATÉ PRA MORRER?!"', '#FF4D5A', c.ate); set('marcos', {expr: 'shock', pose: SHOCK, dy: Math.abs(Math.sin(t * 10)) * 10});
        st.ui = <Abs x={700} y={640} s={pop(f, c.ate) * 1.2}><Balao txt="NÃO TEM SAÍDA?!" col={RED} /></Abs>; st.stamp = big('PÂNICO!', c.ate + 10, RED, SY); }
      break;
    }
    default: {
      on('marcos', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'marcos'];
      if (id === 'm2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (after('meta')) { P1('⚖️', 'METADE VERDADE, METADE MENTIRA', '#FFD84D', c.meta); st.ui = card(<Metade k={Math.min(1, (f - c.meta - 20) / 8)} />, c.meta, 0.9); } }
      if (id === 'm3') { P1('✅', 'A VERDADE: IMPOSTO EM QUASE TUDO', '#5DFF8A', s0);
        st.ui = after('d13') ? card(<Cartao title="📄 13º SALÁRIO" big="IR + INSS" sub="DESCONTADOS NA FONTE" col={BLUE} />, c.d13, 0.9)
          : card(<Cartao title="🎁 PRESENTE DE NATAL" big="IMPOSTO EMBUTIDO" sub="JÁ VEM NO PREÇO" col={RED} />, after('natal') ? c.natal : s0, 0.9);
        if (after('natal')) P1('🎁', 'ATÉ NO PRESENTE DE NATAL', '#FF4D5A', c.natal);
        if (after('d13')) { P1('📄', 'NO 13º: IR E INSS', '#FFD84D', c.d13); set('marcos', {expr: 'sad'}); } }
      if (id === 'm4') { P1('📅', 'E EM 2027…', '#FFD84D', s0);
        const k = after('pec') ? Math.min(4, Math.floor((f - c.pec) / 18) + 1) : 0;
        st.ui = card(<Seletivo n={k} />, after('sel') ? c.sel : s0, 0.88);
        if (after('sel')) { P1('😈', 'O "IMPOSTO DO PECADO"', '#FF4D5A', c.sel); set('marcos', {expr: 'shock', dy: hop(f, c.sel, 18)}); } }
      if (id === 'm5') { P1('❌', 'AGORA, A MENTIRA:', '#FF4D5A', s0);
        st.ui = after('saida') ? card(<Cartao title="✅ A VERDADE É QUE" big="TEM SAÍDA" sub="E É DENTRO DA LEI ⚖️" col={G} />, c.saida, 0.9)
          : card(<Cartao title="❌ A MENTIRA" big="NÃO TEM SAÍDA" col={RED} x />, s0, 0.9);
        if (after('saida')) { P1('⚖️', 'TEM SAÍDA, DENTRO DA LEI', '#5DFF8A', c.saida); set('marcos', {expr: 'happy', pose: CHEER, dy: hop(f, c.saida, 22)}); st.stamp = big('TEM SAÍDA!', c.saida + 4, G, SY); } }
      if (id === 'm6') { P1('🏠', 'VENDEU A CASA COM LUCRO?', '#FFD84D', s0); set('marcos', {expr: 'surprised'});
        st.ui = card(<Troca k={after('d180') ? Math.min(1, (f - c.d180) / 8) : 0} isento={after('isento')} />, s0, 0.88);
        if (after('d180')) P1('⏱️', 'COMPROU OUTRA EM ATÉ 180 DIAS?', '#FFD84D', c.d180);
        if (after('isento')) { P1('✅', 'NÃO PAGA IR SOBRE ESSE LUCRO', '#5DFF8A', c.isento); set('marcos', {expr: 'happy'}); } }
      if (id === 'm7') { P1('📉', 'PERDEU DINHEIRO NA BOLSA?', '#FF4D5A', s0); set('marcos', {expr: after('desc') ? 'happy' : 'sad'});
        st.ui = after('v20') ? card(<Cartao title="📈 VENDEU ATÉ R$ 20 MIL/MÊS EM AÇÕES" big="LUCRO ISENTO" sub="SEM DAY TRADE" col={G} />, c.v20, 0.9)
          : card(<Bolsa k={after('desc') ? Math.min(1, (f - c.desc) / 8) : 0} />, s0, 0.88);
        if (after('some')) P1('🙅', 'O PREJUÍZO NÃO SOME', '#FFD84D', c.some);
        if (after('desc')) P1('✂️', 'DESCONTA DO LUCRO DEPOIS', '#5DFF8A', c.desc);
        if (after('v20')) { P1('💰', 'ATÉ R$ 20 MIL NO MÊS: ISENTO', '#5DFF8A', c.v20); set('marcos', {pose: CHEER, dy: hop(f, c.v20, 20)}); } }
      if (id === 'm8') { P1('📝', 'ERROU A DECLARAÇÃO?', '#FF4D5A', s0); set('marcos', {expr: after('multa') ? 'happy' : 'worried'});
        st.ui = after('multa') ? card(<Cartao title="✏️ CORRIGIU ANTES?" big="FOGE DA MULTA PESADA" col={G} />, c.multa, 0.9)
          : card(<Cartao title="📝 ERROU A DECLARAÇÃO?" big="CORRIGE ANTES" sub="DA RECEITA TE CHAMAR" col={ORANGE} />, after('corr') ? c.corr : s0, 0.9);
        if (after('corr')) P1('✏️', 'CORRIGE ANTES DA RECEITA TE CHAMAR', '#FFD84D', c.corr);
        if (after('multa')) P1('✅', 'E FOGE DA MULTA PESADA', '#5DFF8A', c.multa); }
      if (id === 'm9') { P1('💡', 'IMPOSTO A GENTE PAGA…', '#FFD84D', s0); set('marcos', {expr: 'happy'});
        st.ui = card(<Cartao title="💡 MAS IMPOSTO A MAIS…" big={after('sabe') ? 'SÓ PAGA QUEM NÃO SABE' : '…'} col={BLUE} />, after('sabe') ? c.sabe : s0, 0.9);
        if (after('sabe')) P1('🧠', 'SÓ PAGA QUEM NÃO SABE', '#FFD84D', c.sabe); }
      if (id === 'm10') { on('bento', {x: 540, expr: 'smile', pose: POINT}); st.C.marcos.show = false; st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('a') ? 'COMENTA A OU B!' : 'E VOCÊ?', '#FFD84D', after('a') ? c.a : s0);
        st.ui = card(<AB n={after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.9); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^m([2-9]|10)$/.test(id)} />;
};
