import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Valor, Chat} from './jprops';
import {useStage, Render, Escritorio, Sala, Abs, Big, Cartao, CelMao, INK, RED, G, pop, hop, SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Vai pagar 5% a mais nas compras online?" — a Cláudia e a Cide-Digital.
   História fictícia baseada em situação real. Personagens genéricos, sem marcas. */
export const CLAUDIA: Spec = {skin: '#e0b090', hair: 'long', hairCol: '#5a3420', shirt: '#B07A8A', emblem: '#D8B4BE', pants: '#3A4050', seed: 261};
const SPECS = {claudia: CLAUDIA, bento: BENTO};
const ORDER = ['claudia', 'bento'];
export const STORY = new Set(Array.from({length: 12}, (_, i) => `c${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A';
const SY = 1100;

/* blusinha desenhada */
const Blusa: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M-60 -90 L-120 -60 L-150 0 L-100 25 L-85 0 V110 H85 V0 L100 25 L150 0 L120 -60 L60 -90 Q0 -40 -60 -90 Z" fill="#E36A8E" />
    <path d="M-30 -78 Q0 -50 30 -78" fill="none" strokeWidth={6} />
  </g>
);

/* a plataforma gigante com o selo de 5% */
const Caixa: React.FC<{n: number; t: number}> = ({n, t}) => (
  <svg width={600} height={460} viewBox="0 0 600 460" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <path d="M40 140 L300 70 L560 140 L300 210 Z" fill="#D9A866" />
      <path d="M40 140 L300 210 V440 L40 370 Z" fill="#C08A4E" />
      <path d="M560 140 L300 210 V440 L560 370 Z" fill="#A8743E" />
    </g>
    <Tx x={170} y={262} s={30} fill="#fff" max={220}>PLATAFORMA</Tx>
    <Tx x={170} y={300} s={30} fill="#fff" max={220}>GIGANTE</Tx>
    {['MARKETPLACE', 'LOJA DE APPS', 'ANÚNCIOS'].map((l, i) => n > i && (
      <g key={l} transform={`translate(430 ${240 + i * 62})`}>
        <rect x={-110} y={-26} width={220} height={50} rx={10} fill={['#FFD84D', '#6FB8FF', '#5DFF8A'][i]} stroke={INK} strokeWidth={6} />
        <Tx x={0} y={10} s={24} fill={INK} max={200}>{l}</Tx>
      </g>
    ))}
    <g transform={`translate(520 70) rotate(${Math.sin(t * 4) * 6})`}>
      <circle r={70} fill={RED} stroke={INK} strokeWidth={8} />
      <circle r={54} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="8 6" />
      <Tx x={0} y={20} s={56} fill="#fff">5%</Tx>
    </g>
  </svg>
);

/* a blusinha dividida: vendedor x plataforma */
const Divisao: React.FC<{k: number; n: number}> = ({k, n}) => (
  <svg width={640} height={520} viewBox="0 0 640 520" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={508} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <g transform="translate(320 120) scale(0.62)"><Blusa /></g>
    <Tx x={320} y={232} s={40} fill={INK}>BLUSINHA · R$ 100</Tx>
    <rect x={40} y={270} width={476 * k + 0.01} height={90} rx={14} fill={G} stroke={INK} strokeWidth={7} />
    {k > 0.5 && <Tx x={40 + 238 * k} y={328} s={36} fill="#fff">VENDEDOR R$ 85</Tx>}
    {n >= 1 && <><rect x={516} y={270} width={84} height={90} rx={14} fill={ORANGE} stroke={INK} strokeWidth={7} />
      <Tx x={558} y={328} s={34} fill="#fff">15</Tx>
      <Tx x={500} y={400} s={26} fill={ORANGE} max={260}>PLATAFORMA: COMISSÃO + TAXAS</Tx></>}
    {n >= 2 && <Tx x={320} y={460} s={40} fill={INK}>5% DE R$ 15 = {n >= 3 ? '' : '?'}</Tx>}
    {n >= 3 && <Tx x={530} y={462} s={50} fill={RED}>R$ 0,75</Tx>}
  </svg>
);

/* etiqueta de preço: R$ 105 riscado */
const Etiqueta: React.FC = () => (
  <svg width={560} height={340} viewBox="0 0 560 340" style={{overflow: 'visible'}}>
    <path d="M90 20 H540 V320 H90 L10 170 Z" fill="#FFE9A0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <circle cx={80} cy={170} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
    <Tx x={320} y={110} s={54} fill="#7A6A5A">R$ 105</Tx>
    <path d="M190 92 H450" stroke={RED} strokeWidth={10} strokeLinecap="round" />
    <Tx x={320} y={230} s={84} fill={G} max={400}>R$ 100,80</Tx>
    <Tx x={320} y={290} s={30} fill="#7A6A5A">SE REPASSAR TUDO</Tx>
  </svg>
);

/* exemplos de plataformas (só nomes, sem logos) */
const GRUPOS: [string, string, string[]][] = [
  ['🛒 MARKETPLACES', '#FFD84D', ['MERCADO LIVRE', 'SHOPEE', 'AMAZON']],
  ['📢 ANÚNCIOS', '#6FB8FF', ['GOOGLE', 'INSTAGRAM', 'TIKTOK']],
  ['📱 APPS E SERVIÇOS', '#5DFF8A', ['UBER', 'IFOOD', 'LOJAS DE APPS']],
];
const Plataformas: React.FC<{n: number}> = ({n}) => (
  <svg width={660} height={560} viewBox="0 0 660 560" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={548} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 34 a28 28 0 0 1 28 -28 h592 a28 28 0 0 1 28 28 v58 H6 Z" fill={BLUE} stroke={INK} strokeWidth={10} />
    <Tx x={330} y={66} s={34} fill="#fff" max={600}>EXEMPLOS QUE PODEM ENTRAR</Tx>
    {GRUPOS.map(([g, col, itens], i) => n > i && (
      <g key={g} transform={`translate(0 ${130 + i * 132})`}>
        <Tx x={40} y={10} s={26} anchor="start" fill="#7A6A5A">{g}</Tx>
        {itens.map((it, j) => <g key={it} transform={`translate(${40 + j * 196} 26)`}>
          <rect width={184} height={64} rx={14} fill={col} stroke={INK} strokeWidth={6} />
          <Tx x={92} y={42} s={26} fill={INK} max={168}>{it}</Tx></g>)}
      </g>
    ))}
    <Tx x={330} y={536} s={22} fill="#7A6A5A" max={600}>* LISTA OFICIAL SERÁ PUBLICADA PELA RECEITA FEDERAL</Tx>
  </svg>
);

/* enquete A/B do final */
const AB: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={400} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={388} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={38} fill={INK} max={580}>VAI CHEGAR NO SEU BOLSO? 🤔</Tx>
    {[['A', 'VAI SIM', RED], ['B', 'NEM VOU SENTIR', G]].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.35} transform={`translate(0 ${i * 130})`}>
        <rect x={40} y={120} width={560} height={104} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={172} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={188} s={46} fill={col}>{l}</Tx>
        <Tx x={370} y={188} s={44} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

const MSGS = [{de: 'TIA LU', txt: 'URGENTE!! 🚨'}, {de: 'TIA LU', txt: 'TUDO ONLINE VAI TER +5% 😱'}];

export const CideStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {claudia: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'c1': case 'c12': {
      on('claudia', {x: 330, expr: 'happy', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['claudia'];
      P1('🛒', 'A CLÁUDIA IA COMPRAR UMA BLUSINHA', '#FFD84D', s0);
      st.ui = card(<Cartao title="🛒 CARRINHO" big="BLUSINHA R$ 100" col={BLUE} />, id === 'c12' ? s0 : -8, 0.9);
      if (after('msg')) { P1('📲', 'MENSAGEM NO GRUPO DA FAMÍLIA', '#FFD84D', c.msg); set('claudia', {expr: 'surprised', hold: <CelMao buzz t={t} />});
        st.ui = card(<Chat title="FAMÍLIA 👨‍👩‍👧" msgs={after('cinco') ? MSGS : MSGS.slice(0, 1)} />, c.msg, 1.1); }
      if (after('cinco')) { P1('😱', '"TUDO ONLINE VAI TER 5%!"', '#FF4D5A', c.cinco); set('claudia', {expr: 'worried'}); }
      if (after('conta') || after('c105')) { const at = after('conta') ? c.conta : c.c105;
        P1('🧮', 'ELA FEZ A CONTA…', '#FFD84D', at); set('claudia', {expr: 'worried', hold: undefined, pose: undefined});
        st.ui = card(<Valor v="R$ 100 + 5%" sub="DÁ QUANTO?" col={RED} w={560} />, at, 1.0); }
      if (after('c105')) { P1('😱', '"VOU PAGAR R$ 105?!"', '#FF4D5A', c.c105); set('claudia', {expr: 'shock', pose: SHOCK, dy: hop(f, c.c105, 24)});
        st.ui = card(<Valor v="R$ 105?! 😱" sub="R$ 100 + 5%" col={RED} w={560} />, c.c105, 1.05); st.stamp = big('R$ 105?!', c.c105 + 4, RED, SY); }
      break;
    }
    case 'c6': {
      on('claudia', {x: 330, expr: 'surprised', look: 0.4}); st.focus = ['claudia'];
      P1('👕', 'OLHA A BLUSINHA', '#FFD84D', s0);
      const n = after('v75') ? 3 : after('pct') ? 2 : after('v15') ? 1 : 0;
      const k = after('v85') ? Math.min(1, (f - c.v85) / 10) : 0;
      st.ui = card(<Divisao k={k} n={n} />, s0, 0.95);
      if (after('v85')) P1('🧑‍💼', 'R$ 85 VÃO PRO VENDEDOR', '#5DFF8A', c.v85);
      if (after('v15')) P1('🏢', 'R$ 15 FICAM COM A PLATAFORMA', '#FFD84D', c.v15);
      if (after('pct')) P1('🧮', 'OS 5% SÃO SÓ SOBRE OS 15', '#FFD84D', c.pct);
      if (after('v75')) { P1('😮', 'DÁ 75 CENTAVOS', '#5DFF8A', c.v75); set('claudia', {expr: 'happy', pose: CHEER, dy: hop(f, c.v75, 24)}); st.stamp = big('R$ 0,75', c.v75 + 4, G, SY); }
      break;
    }
    case 'c8': {
      on('claudia', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['claudia'];
      P1('⚠️', 'MAS TEM UM PORÉM', '#FFD84D', s0);
      st.ui = after('pre') ? card(<Etiqueta />, c.pre, 0.95)
        : after('sobe') ? card(<Cartao title="🏷️ O VENDEDOR" big="SOBE O PREÇO" x />, c.sobe, 0.9)
        : after('rep') ? card(<Cartao title="🏢 A PLATAFORMA" big="PODE REPASSAR" sub="SUBINDO A COMISSÃO DO VENDEDOR" col={ORANGE} />, c.rep, 0.9)
        : <Abs x={540} y={640} s={pop(f, s0 + 4)}><Big txt="!" s={220} /></Abs>;
      if (after('rep')) P1('🏢', 'A PLATAFORMA PODE REPASSAR', '#FF4D5A', c.rep);
      if (after('sobe')) { P1('🏷️', 'E O VENDEDOR SOBE O PREÇO', '#FF4D5A', c.sobe); set('claudia', {expr: 'sad'}); }
      if (after('pre')) { P1('🏷️', 'MESMO ASSIM: UNS R$ 100,80', '#5DFF8A', c.pre); set('claudia', {expr: 'smile', dy: hop(f, c.pre, 18)}); }
      break;
    }
    case 'c7': {
      bg = <Escritorio t={t} v="firma" titulo="🏢 PLATAFORMA GIGANTE" />;
      on('claudia', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'claudia'];
      P1('🏢', 'SÓ PAGA EMPRESA GIGANTE', '#FFD84D', s0);
      st.ui = after('peq') ? card(<Cartao title="✅ PEQUENO VENDEDOR" big="NÃO PAGA" sub="E VOCÊ NÃO PAGA DIRETO" col={G} />, c.peq, 0.9)
        : after('br') ? card(<Cartao title="🇧🇷 E AINDA" big="+ R$ 100 MI" sub="POR ANO AQUI NO BRASIL" col={BLUE} />, c.br, 0.9)
        : after('eur') ? card(<Cartao title="🌎 FATURA NO MUNDO" big="+ 750 MI DE EUROS" sub="POR ANO" col={BLUE} />, c.eur, 0.9)
        : card(<Plataformas n={3} />, s0, 0.82, 540, 660);
      if (after('peq')) { P1('✅', 'PEQUENO VENDEDOR NÃO PAGA', '#5DFF8A', c.peq); set('claudia', {expr: 'happy', dy: hop(f, c.peq, 18)}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('claudia', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'claudia'];
      if (id === 'c2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'c3') { P1('⚖️', 'METADE VERDADE…', '#5DFF8A', s0);
        st.ui = card(<Cartao title="🔍 5% EM TUDO?" big="METADE VERDADE" sub={after('ment') ? 'METADE MENTIRA' : ' '} col={G} />, s0, 0.9);
        if (after('ment')) { P1('❌', '…METADE MENTIRA', '#FF4D5A', c.ment); set('claudia', {expr: 'surprised', dy: hop(f, c.ment, 16)}); } }
      if (id === 'c4') { P1('✅', 'A VERDADE', '#5DFF8A', s0);
        st.ui = after('mkt') ? card(<Plataformas n={Math.min(3, 1 + Math.floor((f - c.mkt) / 18))} />, c.mkt, 0.82, 540, 660)
          : after('gig') ? card(<Caixa n={0} t={t} />, c.gig, 0.95)
          : card(<Cartao title="🏛️ O CONGRESSO APROVOU" big="CIDE-DIGITAL" sub="TAXA DE 5%" col={BLUE} />, after('cong') ? c.cong : s0, 0.9);
        if (after('cong')) P1('🏛️', 'O CONGRESSO APROVOU A CIDE-DIGITAL', '#FFD84D', c.cong);
        if (after('gig')) P1('🏢', '5% NAS PLATAFORMAS GIGANTES', '#FFD84D', c.gig);
        if (after('mkt')) P1('🏷️', 'EXEMPLOS: MERCADO LIVRE, SHOPEE, AMAZON…', '#FFD84D', c.mkt); }
      if (id === 'c5') { P1('❌', 'A MENTIRA', '#FF4D5A', s0);
        st.ui = after('plat') ? card(<Cartao title="🏢 QUEM PAGA" big="A PLATAFORMA" sub={after('ganha') ? 'SÓ SOBRE O QUE ELA GANHA' : ' '} col={G} />, c.plat, 0.9)
          : card(<Cartao title="🛒 NO SEU CARRINHO" big="NÃO É 5%" x />, s0, 0.9);
        if (after('plat')) { P1('🏢', 'QUEM PAGA É A PLATAFORMA', '#5DFF8A', c.plat); set('claudia', {expr: 'surprised'}); }
        if (after('ganha')) P1('💰', 'SÓ SOBRE O QUE ELA GANHA', '#5DFF8A', c.ganha); }
      if (id === 'c9') { P1('📅', 'E QUANDO COMEÇA?', '#FFD84D', s0);
        st.ui = after('abr') ? card(<Cartao title="📅 SE SANCIONADA EM DEZEMBRO" big="ABRIL DE 2027" sub="COMEÇA A COBRANÇA" col={BLUE} />, c.abr, 0.9)
          : card(<Cartao title="📜 O PROJETO" big="AGUARDA SANÇÃO" sub="O PRESIDENTE PODE SANCIONAR OU VETAR" col={ORANGE} />, s0, 0.9);
        if (after('abr')) P1('📅', 'SÓ EM ABRIL DE 2027', '#FFD84D', c.abr); }
      if (id === 'c10') { P1('💡', 'OU SEJA…', '#FFD84D', s0);
        st.ui = after('menos') ? card(<Valor v="MENOS DE R$ 1 ✅" sub="NÃO É R$ 5 A MAIS" w={600} />, c.menos, 1.0)
          : card(<Valor v="R$ 5 A MAIS? ❌" sub="NA BLUSINHA DE R$ 100" col={RED} w={600} />, s0, 1.0);
        if (after('menos')) { P1('✅', 'É MENOS DE R$ 1', '#5DFF8A', c.menos); set('claudia', {expr: 'happy', pose: CHEER, dy: hop(f, c.menos, 22)}); } }
      if (id === 'c11') { on('bento', {x: 540, expr: 'smile', pose: POINT}); st.C.claudia.show = false; st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('a') ? 'COMENTA A OU B!' : 'E VOCÊ?', '#FFD84D', after('a') ? c.a : s0);
        st.ui = card(<AB n={after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.9); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^c(2|3|4|5|7|9|10|11)$/.test(id)} />;
};
