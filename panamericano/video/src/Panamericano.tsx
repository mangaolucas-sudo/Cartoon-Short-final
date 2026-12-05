import React from 'react';
import {GERENTE_PAN, FISCAL, DONO, CLIENTE, JUIZ, BENTO, POSES} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, BancoCentral, Agencia, Tribunal, Abs, Big, Cartao, CelMao, SacoMao, INK, RED, G, pop, hop,
  SHOCK, HOLD, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "Banco Panamericano: o rombo escondido" — a agência, a sala da contabilidade, o Banco Central, o tribunal e o
   escritório do Bento. Personagens genéricos: nomes reais só aparecem como texto. */
const SPECS = {ger: GERENTE_PAN, fis: FISCAL, dono: DONO, cli: CLIENTE, juiz: JUIZ, bento: BENTO};
const ORDER = ['juiz', 'fis', 'dono', 'ger', 'cli', 'bento'];
export const STORY = new Set(Array.from({length: 17}, (_, i) => `b${i + 1}`));

/* o balanço: a mesma carteira contada duas vezes */
export const Balanco: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={430} viewBox="0 0 640 430" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={418} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 34 a28 28 0 0 1 28 -28 h572 a28 28 0 0 1 28 28 v62 H6 Z" fill="#1E3A8A" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={70} s={38} fill="#fff">📒 BALANÇO DO BANCO</Tx>
    {[0, 1].map((i) => <g key={i} opacity={i < n ? 1 : 0.15}>
      <rect x={40} y={130 + i * 130} width={560} height={100} rx={16} fill={i ? '#FFE3E0' : '#E6F5EC'} stroke={INK} strokeWidth={7} />
      <Tx x={320} y={196 + i * 130} s={42} fill={i ? RED : G}>{i ? '📄 A MESMA CARTEIRA 😈' : '📄 CARTEIRA DE CRÉDITO'}</Tx></g>)}
  </svg>
);

export const PanStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {ger: [540], fis: [760], dono: [540], cli: [300], juiz: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big, balao} = st;
  let bg: React.ReactNode = <Agencia t={t} />;
  switch (id) {
    case 'b1': case 'b17': {
      const loop = id === 'b17';
      const um = loop ? (after('um') ? c.um : 1e9) : 0;
      on('ger', {x: 540, expr: 'worried', pose: POSES.shrug, s: 0.62, dy: loop ? hop(f, um, 24) : 0}); st.focus = ['ger'];
      if (f >= um) { P1('💥', 'UM BANCO ESCONDEU UM ROMBO…', '#FF4D5A', um);
        st.ui = <Abs x={540} y={660} s={(loop ? pop(f, um) : 1) * 1.1}><Valor v="ROMBO: R$ 4 BI 💥" sub="ESCONDIDO NO BALANÇO" col={RED} w={620} /></Abs>; }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('grupo')) { P1('🏢', 'E O BANCO ERA DO GRUPO SILVIO SANTOS', '#FFD84D', c.grupo); set('ger', {x: 300, look: 0.4, expr: 'shock', pose: SHOCK});
        walkIn('dono', 1300, 780, c.grupo, 16); set('dono', {expr: 'smile', look: -0.4, pose: f >= c.grupo + 16 ? POSES.hips : POSES.walk}); st.focus = ['dono', 'ger'];
        st.ui = card(<Cartao title="🏢 O DONO DO BANCO" big="GRUPO SILVIO SANTOS" col="#C9762E" />, c.grupo, 0.85); }
      break;
    }
    case 'b2': {
      on('ger', {x: 760, expr: 'smile', pose: POINTL, look: -0.4}); on('cli', {x: 300, expr: 'smile', look: 0.4}); st.focus = ['ger', 'cli'];
      P1('📆', '2010', '#FFFFFF', s0); if (!after('emp')) st.stamp = big('2010', s0, '#1E3A8A');
      if (after('emp')) { P1('💸', 'EMPRESTAVA DINHEIRO', '#5DFF8A', c.emp); st.ui = card(<Valor v="EMPRÉSTIMO 💸" sub="O BANCO EMPRESTA" w={600} />, c.emp, 0.95); set('cli', {expr: 'happy', pose: HOLD, hold: <SacoMao />}); }
      if (after('vend')) { P1('🔄', 'DEPOIS VENDIA ESSAS DÍVIDAS', '#FFD84D', c.vend); st.ui = card(<Cartao title="🔄 VENDE AS DÍVIDAS" big="➜ OUTROS BANCOS" col="#2f6fd0" />, c.vend, 0.85); }
      if (after('norm')) { P1('✅', 'ATÉ AÍ, NORMAL', '#5DFF8A', c.norm); st.tag = balao('NORMAL ✅', c.norm, 540, 1000); }
      break;
    }
    case 'b3': case 'b4': {
      bg = <Escritorio t={t} v="conta" titulo="📒 CONTABILIDADE" escuro={id === 'b4' && after('real')} />;
      on('ger', {x: 760, expr: 'smug', pose: POINTL, look: -0.4}); st.focus = ['ger'];
      if (id === 'b3') { P1('🤫', 'MAS TINHA UM TRUQUE…', '#FF4D5A', s0); if (!after('cart')) st.tag = balao('🤫 SHHH…', s0 + 4, 540, 720);
        if (after('cart')) { P1('📄', 'VENDIA A CARTEIRA DE CRÉDITO…', '#FFD84D', c.cart); st.ui = card(<Balanco n={1} />, c.cart, 0.85); }
        if (after('cont')) { P1('😈', '…E CONTINUAVA CONTANDO ELA', '#FF4D5A', c.cont); st.ui = card(<Balanco n={2} />, c.cart, 0.85); set('ger', {pose: POSES.hips}); }
        if (after('dele')) st.stamp = big('2 VEZES!', c.dele, RED, 900); }
      else { set('ger', {x: 540, look: 0, pose: CHEER, expr: 'happy'}); P1('📄', 'NO PAPEL, O BANCO ERA RICO', '#5DFF8A', s0);
        st.ui = card(<Valor v="RICO 🤑" sub="NO PAPEL" w={560} />, s0, 0.95);
        if (after('real')) { P1('💥', 'NA VIDA REAL, O DINHEIRO NÃO EXISTIA', '#FF4D5A', c.real); st.ui = card(<Valor v="R$ 0 💥" sub="NA VIDA REAL" col={RED} w={560} />, c.real, 0.95);
          set('ger', {expr: 'shock', pose: SHOCK, dy: hop(f, c.real, 26)}); } }
      break;
    }
    case 'b5': case 'b6': {
      bg = <BancoCentral t={t} />;
      on('fis', {x: 760, expr: 'angry', pose: POINTL, look: -0.4}); on('ger', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['fis', 'ger'];
      if (id === 'b5') { st.C.ger.show = false; walkIn('fis', 1300, 540, s0, 18); set('fis', {look: 0}); st.focus = ['fis']; P1('📆', 'NOVEMBRO DE 2010', '#FFFFFF', s0);
        if (after('desc')) { P1('🔍', 'O BANCO CENTRAL DESCOBRIU', '#6FB8FF', c.desc); set('fis', {pose: POINT, expr: 'angry'}); st.stamp = big('DESCOBRIU!', c.desc, '#1E3A8A'); } }
      else { P1('💥', 'PRIMEIRO: R$ 2,5 BILHÕES', '#FF4D5A', s0); st.ui = card(<Valor v="R$ 2,5 BI 💥" sub="O ROMBO" col={RED} w={560} />, s0, 0.95);
        if (after('qua')) { P1('💥', 'DEPOIS, MAIS DE R$ 4 BILHÕES', '#FF4D5A', c.qua); st.ui = card(<Valor v="R$ 4 BI+ 💥" sub="O ROMBO CRESCEU" col={RED} w={560} />, c.qua, 1.05);
          set('ger', {expr: 'shock', pose: SHOCK, dy: hop(f, c.qua, 26)}); st.stamp = big('ROMBO!', c.qua + 10, RED, 900); } }
      break;
    }
    case 'b7': {
      bg = <Escritorio t={t} v="firma" titulo="🏢 GRUPO" />;
      on('dono', {x: 540, expr: 'worried', pose: POSES.shrug, look: 0}); st.focus = ['dono'];
      P1('🛟', 'PRA SALVAR O BANCO…', '#FFD84D', s0);
      if (after('fgc')) { P1('💰', 'EMPRÉSTIMO BILIONÁRIO DO FGC', '#FFD84D', c.fgc); st.ui = card(<Valor v="EMPRÉSTIMO 💰" sub="DO FGC (FUNDO GARANTIDOR)" col="#C9762E" w={600} />, c.fgc, 0.95); }
      if (after('gar')) { P1('🔒', 'TODAS AS EMPRESAS COMO GARANTIA', '#FF4D5A', c.gar); st.ui = card(<Cartao title="🔒 GARANTIA" big="TODAS AS EMPRESAS" col={RED} />, c.gar, 0.85); set('dono', {expr: 'shock', pose: SHOCK}); }
      if (after('tv')) { P1('📺', 'ATÉ A EMISSORA DE TV', '#FF4D5A', c.tv); st.ui = card(<Big txt="📺" s={200} />, c.tv, 1.0); st.stamp = big('ATÉ A TV!', c.tv + 6, RED, 900);
        set('dono', {dy: hop(f, c.tv, 26)}); }
      break;
    }
    case 'b8': {
      bg = <Tribunal t={t} />;
      on('juiz', {x: 760, expr: 'angry', pose: POINTL, look: -0.4}); on('ger', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['ger', 'juiz'];
      P1('🤝', 'NO ANO SEGUINTE: VENDIDO', '#FFD84D', s0); st.ui = card(<Cartao title="🤝 2011" big="VENDIDO AO BTG" col="#2f6fd0" />, s0, 0.85);
      if (after('cond')) { st.ui = null; P1('⚖️', 'EXECUTIVOS FORAM CONDENADOS', '#FF4D5A', c.cond); set('ger', {expr: 'shock', pose: SHOCK, dy: hop(f, c.cond, 26)}); st.stamp = big('CONDENADOS!', c.cond, RED); }
      break;
    }
    case 'b9': {
      on('cli', {x: 540, expr: 'happy', pose: CHEER, look: 0, dy: hop(f, s0 + 8, 26)}); st.focus = ['cli'];
      P1('😮‍💨', 'QUEM TINHA DINHEIRO LÁ…', '#FFFFFF', s0);
      if (after('nada')) { P1('✅', '…NÃO PERDEU NADA', '#5DFF8A', c.nada); st.ui = card(<Valor v="PERDEU: R$ 0 ✅" sub="QUEM TINHA DINHEIRO LÁ" w={620} />, c.nada, 0.95); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('cli', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'cli'];
      if (id === 'b10') { st.C.bento.show = false; st.hoje('cli', 'E SE O SEU BANCO TIVER UM ROMBO?'); }
      if (id === 'b11') st.bentoIn();
      if (id === 'b12') { P1('🏛️', 'O BANCO CENTRAL FISCALIZA', '#6FB8FF', s0);
        st.ui = card(<Cartao title="🏛️ BANCO CENTRAL" big="FISCALIZA 🔍" sub="E PODE INTERVIR ANTES DE QUEBRAR" col="#1E3A8A" />, s0, 0.85); }
      if (id === 'b13') { P1('🛟', 'QUEBROU? O FGC DEVOLVE', '#5DFF8A', after('fgc') ? c.fgc : s0);
        if (after('fgc')) { st.ui = card(<Valor v="ATÉ R$ 250 MIL" sub="POR CPF, EM CADA INSTITUIÇÃO" w={620} />, c.fgc, 0.95); set('cli', {expr: 'happy', pose: CHEER, dy: hop(f, c.fgc, 26)}); } }
      if (id === 'b14') { const no = after('nao');
        P1(no ? '❌' : '✅', no ? 'NÃO COBRE AÇÕES NEM FUNDOS' : 'O FGC COBRE', no ? '#FF4D5A' : '#5DFF8A', no ? c.nao : s0);
        st.ui = no ? card(<Cartao title="❌ FGC NÃO COBRE" big="AÇÕES E FUNDOS" col={RED} x />, c.nao, 0.85)
          : card(<Cartao title="✅ FGC COBRE" big="POUPANÇA · CDB · LCI" sub="E CONTA CORRENTE" col={G} />, s0, 0.85);
        if (after('aut')) { P1('🏛️', 'SÓ EM INSTITUIÇÃO AUTORIZADA', '#FFD84D', c.aut); st.ui = card(<Cartao title="⚠️ ATENÇÃO" big="SÓ AUTORIZADA" sub="PELO BANCO CENTRAL" col="#C9762E" />, c.aut, 0.85); }
        set('cli', {expr: no ? 'shock' : 'smile'}); }
      if (id === 'b15') { P1('🔍', 'CONFERE NO SITE DO BANCO CENTRAL', '#5DFF8A', s0); set('cli', {expr: 'smile', pose: PHONE, hold: <CelMao />});
        st.ui = card(<Cartao title="🔍 ANTES DE INVESTIR" big="É AUTORIZADO?" sub="CONFERE NO SITE DO BANCO CENTRAL" col={G} />, s0, 0.85); }
      if (id === 'b16') st.cta('SABIA DESSA?', 'ROMBO DE R$ 4 BI', 'MANDA PRA QUEM SÓ OLHA A TAXA DO CDB', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="SABIA DESSA? 🤔" sub="ROMBO DE R$ 4 BI" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^b1[2-6]$/.test(id)} />;
};
