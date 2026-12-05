import React from 'react';
import {FARAO, INV1, INV2, POLICIA, JUIZ, CLIENTE, BENTO, POSES} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Praia, Porta, Tribunal, Abs, Big, Cartao, SacoMao, CelMao, INK, RED, G, W, pop, hop,
  SHOCK, HOLD, PHONE, POINT, POINTL, CHEER, WAVE} from './Kit';

/* EP "O Faraó dos Bitcoins" — pirâmide disfarçada de cripto. Praia de Cabo Frio, escritório com telas de ₿,
   a porta com a sirene da PF, o tribunal e o escritório do Bento. */
const SPECS = {far: FARAO, i1: INV1, i2: INV2, pol: POLICIA, juiz: JUIZ, mod: CLIENTE, bento: BENTO};
const ORDER = ['i1', 'i2', 'pol', 'juiz', 'mod', 'far', 'bento'];
export const STORY = new Set(Array.from({length: 19}, (_, i) => `f${i + 1}`));

/* toucado de faraó (nemes) por cima da cabeça */
export const Nemes: React.FC = () => (
  <g stroke={INK} strokeWidth={12} strokeLinejoin="round">
    <path d="M-150 120 L-130 -60 Q0 -170 130 -60 L150 120 L100 120 L90 -10 Q0 -80 -90 -10 L-100 120 Z" fill="#FFD84D" />
    {W(4, (i) => <path key={i} d={`M${-140 + i * 6} ${-20 + i * 34} H${-100 + i * 2} M${100 - i * 2} ${-20 + i * 34} H${140 - i * 6}`} stroke="#1E3A8A" strokeWidth={14} />)}
    <circle cx={0} cy={-100} r={22} fill="#2f6fd0" />
  </g>
);
/* a pirâmide: poucos no topo recebem, muitos na base pagam */
const Piramide: React.FC<{n: number}> = ({n}) => (
  <svg width={700} height={520} viewBox="0 0 700 520" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={688} height={508} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    {W(4, (i) => { const w = 120 + i * 150, y = 60 + i * 100; return <g key={i} opacity={i < n ? 1 : 0.15}>
      <rect x={350 - w / 2} y={y} width={w} height={86} rx={10} fill={['#FFD84D', '#9FD8C2', '#6FB8FF', '#F4B8C8'][i]} stroke={INK} strokeWidth={7} />
      {W(i + 1, (k) => <text key={k} x={350 - (i * 40) + k * 80} y={y + 64} fontSize={46} textAnchor="middle">{i ? '🙂' : '🤑'}</text>)}</g>; })}
    <Tx x={350} y={496} s={30} fill={RED}>{n >= 4 ? 'QUEM ENTRA DEPOIS PAGA QUEM ENTROU ANTES' : ''}</Tx>
  </svg>
);

export const FaraoStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {far: [540], i1: [200, 0.54], i2: [880, 0.54], pol: [780], juiz: [780], mod: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big, balao} = st;
  const nem = <Nemes />;
  let bg: React.ReactNode = <Praia t={t} />;
  switch (id) {
    case 'f1': case 'f19': {
      const loop = id === 'f19';
      on('far', {x: 540, expr: 'smug', pose: POSES.hips, hat: nem, s: 0.62}); st.focus = ['far'];
      const dez = loop ? (after('dez') ? c.dez : 1e9) : 0;
      if (!loop || after('ele')) P1('🤑', 'ELE PROMETIA 10% DE LUCRO POR MÊS…', '#FFD84D', loop ? c.ele : 0);
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (f >= dez) st.ui = <Abs x={540} y={660} s={(loop ? pop(f, dez) : 1) * 1.1}><Valor v="10% AO MÊS 🤑" sub="LUCRO GARANTIDO" w={620} /></Abs>;
      if (after('acred')) { P1('🙋', 'E MILHARES DE PESSOAS ACREDITARAM', '#5DFF8A', c.acred); set('far', {pose: CHEER, expr: 'happy'});
        on('i1', {x: 170, expr: 'happy', pose: CHEER, look: 0.5, dy: hop(f, c.acred, 24)}); on('i2', {x: 910, expr: 'happy', pose: CHEER, look: -0.5, dy: hop(f, c.acred + 3, 24)}); }
      break;
    }
    case 'f2': case 'f4': {
      if (id === 'f2') { on('far', {x: 540, expr: 'smile', pose: HOLD, look: 0}); st.focus = ['far']; P1('🌴', 'RIO DE JANEIRO', '#FFFFFF', s0);
        st.ui = card(<Big txt="🍽️" s={140} />, s0 + 4, 0.8, 540, 640);
        if (after('ex')) { P1('🍽️', 'UM EX-GARÇOM…', '#FFFFFF', c.ex); st.tag = balao('EX-GARÇOM', c.ex, 540, 800); }
        if (after('far')) { st.ui = null; st.tag = null; set('far', {hat: nem, expr: 'smug', pose: POSES.hips}); P1('👑', 'VIRA O FARAÓ DOS BITCOINS', '#FFD84D', c.far); st.stamp = big('FARAÓ!', c.far, '#C9762E'); } }
      else { on('i1', {x: 260, expr: 'happy', pose: HOLD, hold: <SacoMao />, look: 0.4, s: 0.6}); st.focus = ['i1'];
        P1('✨', 'PARECIA MÁGICA', '#FFD84D', s0);
        if (after('cabo')) P1('🏖️', 'CABO FRIO: TODO MUNDO CONHECIA ALGUÉM', '#FFFFFF', c.cabo);
        if (after('viz')) { P1('👀', 'QUEM VIA O LUCRO DO VIZINHO…', '#FFD84D', c.viz); walkIn('i2', 1300, 800, c.viz, 20); set('i2', {expr: 'surprised', look: -0.4, s: 0.6}); st.focus = ['i2', 'i1'];
          if (f >= c.viz + 20) set('i2', {pose: CHEER, expr: 'happy'}); }
        if (after('tamb')) P1('🏃', '…ENTRAVA TAMBÉM', '#5DFF8A', c.tamb); }
      break;
    }
    case 'f3': case 'f5': case 'f6': case 'f7': {
      bg = <Escritorio t={t} v="cripto" titulo="₿ GAS · CRIPTO" />;
      on('far', {x: 760, expr: 'smug', pose: POINTL, hat: nem, look: -0.4}); st.focus = ['far'];
      if (id === 'f3') { on('i1', {x: 300, expr: 'smile', look: 0.4}); st.focus = ['far', 'i1']; P1('₿', 'INVESTIA EM CRIPTOMOEDA', '#FFD84D', s0);
        if (after('mil')) { P1('💵', 'VOCÊ ENTREGAVA MIL REAIS', '#FFFFFF', c.mil); st.ui = card(<Valor v="R$ 1.000" sub="VOCÊ ENTREGA" w={520} />, c.mil, 0.95); set('i1', {pose: HOLD, hold: <SacoMao />}); }
        if (after('cem')) { P1('📈', 'E TODO MÊS CAÍAM 100', '#5DFF8A', c.cem); st.ui = card(<Valor v="+R$ 100" sub="TODO MÊS NA CONTA" w={520} />, c.cem, 0.95); set('i1', {pose: CHEER, expr: 'happy', hold: undefined, dy: hop(f, c.cem, 26)}); } }
      if (id === 'f5') { set('far', {x: 540, pose: POSES.hips, look: 0}); P1('🤫', 'MAS TINHA UM TRUQUE…', '#FF4D5A', s0); st.tag = balao('🤫 SHHH…', s0 + 4, 540, 720); }
      if (id === 'f6') { P1('🔺', 'O LUCRO DE QUEM ENTROU ANTES…', '#FFD84D', s0);
        st.ui = card(<Piramide n={after('depois') ? 4 : 2 + Math.min(1, Math.floor((f - s0) / 20))} />, s0, 0.8);
        if (after('depois')) P1('🔺', '…ERA PAGO POR QUEM ENTROU DEPOIS', '#FF4D5A', c.depois); }
      if (id === 'f7') { P1('🔺', 'ISSO TEM NOME', '#FFFFFF', s0); set('far', {expr: 'worried', pose: POSES.shrug});
        if (after('pir')) { P1('🔺', 'PIRÂMIDE', '#FF4D5A', c.pir); st.stamp = big('PIRÂMIDE!', c.pir, RED); set('far', {expr: 'shock', pose: SHOCK, dy: hop(f, c.pir, 26)}); } }
      break;
    }
    case 'f8': case 'f9': {
      bg = <Porta t={t} sirene />;
      if (id === 'f8') { P1('📆', '2021', '#FFFFFF', s0); st.stamp = big('2021', s0, '#1E3A8A');
        if (after('pf')) { walkIn('pol', 1300, 760, c.pf, 18); set('pol', {expr: 'angry', look: -0.4}); P1('🚓', 'A POLÍCIA FEDERAL…', '#6FB8FF', c.pf); st.focus = ['pol']; }
        if (after('porta')) { P1('🚪', 'BATEU NA PORTA', '#FF4D5A', c.porta); set('pol', {pose: POINTL}); st.stamp = big('TOC TOC!', c.porta, RED, 900); } }
      else { on('pol', {x: 760, expr: 'angry', pose: POINTL, look: -0.4}); on('far', {x: 300, expr: 'shock', pose: SHOCK, hat: nem, look: 0.4}); st.focus = ['far', 'pol'];
        P1('💰', 'O ESQUEMA MOVIMENTOU BILHÕES', '#FFD84D', s0); st.ui = card(<Valor v="R$ BILHÕES" sub="MOVIMENTADOS NO ESQUEMA" col="#C9762E" w={560} />, s0 + 6, 0.95);
        if (after('nunca')) { st.ui = null; P1('😢', 'E MUITA GENTE NUNCA MAIS VIU O DINHEIRO', '#FF4D5A', c.nunca); set('far', {show: false});
          on('i1', {x: 260, expr: 'sad', look: 0.4, s: 0.6}); on('i2', {x: 760, expr: 'sad', look: -0.4, s: 0.6}); set('pol', {show: false}); st.focus = ['i1', 'i2']; } }
      break;
    }
    case 'f10': {
      bg = <Tribunal t={t} />;
      on('juiz', {x: 760, expr: 'angry', pose: POINTL, look: -0.4}); on('far', {x: 300, expr: 'worried', hat: nem, look: 0.4}); st.focus = ['juiz', 'far'];
      P1('📆', '2025', '#FFFFFF', s0); st.stamp = big('2025', s0, '#6b4024');
      if (after('cond')) { P1('⚖️', 'CONDENADO', '#FF4D5A', c.cond); set('far', {expr: 'shock', pose: SHOCK, dy: hop(f, c.cond, 26)}); }
      if (after('anos')) { P1('⛓️', 'MAIS DE 19 ANOS DE PRISÃO', '#FF4D5A', c.anos); st.ui = card(<Valor v="19 ANOS" sub="DE PRISÃO" col={RED} w={520} />, c.anos, 1.0); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('mod', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'mod'];
      if (id === 'f11') { st.C.bento.show = false; st.hoje('mod', 'E SE TE OFERECEREM ISSO HOJE?'); }
      if (id === 'f12') st.bentoIn();
      if (id === 'f13') { P1('🔺', 'PIRÂMIDE É CRIME', '#FF4D5A', s0);
        st.ui = card(<Papel title="LEI 1.521/1951" lines={['PIRÂMIDE FINANCEIRA', 'É CRIME CONTRA A', 'ECONOMIA POPULAR']} hi={0} color={RED} />, s0, 0.85);
        if (after('golpe')) { P1('🚫', 'NÃO É INVESTIMENTO, É GOLPE', '#FF4D5A', c.golpe); set('mod', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'f14') { P1('🚩', 'SINAL 1: LUCRO ALTO E GARANTIDO', '#FF4D5A', after('s1') ? c.s1 : s0);
        st.ui = card(<Cartao title="🚩 SINAL 1" big="LUCRO GARANTIDO" sub="ALTO DEMAIS" col={RED} x />, s0, 0.85);
        if (after('poup')) { P1('🐷', 'POUPANÇA: MENOS DE 1% AO MÊS', '#5DFF8A', c.poup);
          st.ui = card(<Cartao title="POUPANÇA x PROMESSA" big="< 1%  x  10%" sub="AO MÊS" col="#1E3A8A" />, c.poup, 0.85); }
        if (after('ment')) { P1('🤥', 'QUEM PROMETE 10% ESTÁ MENTINDO', '#FF4D5A', c.ment); st.stamp = big('MENTIRA!', c.ment, RED, 900); set('mod', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'f15') { P1('🚩', 'SINAL 2: GANHA MAIS SE TROUXER GENTE', '#FF4D5A', s0);
        st.ui = card(<Cartao title="🚩 SINAL 2" big="TRAGA AMIGOS 👥" sub="E GANHE MAIS" col={RED} x />, s0, 0.85); set('mod', {expr: 'worried', pose: POSES.shrug}); }
      if (id === 'f16') { P1('🚩', 'SINAL 3: SEM REGISTRO', '#FF4D5A', s0);
        st.ui = card(<Cartao title="🚩 SINAL 3" big="SEM REGISTRO" col={RED} x />, s0, 0.85);
        if (after('cvm')) { P1('🔍', 'CONSULTA A CVM E O BANCO CENTRAL', '#5DFF8A', c.cvm); st.ui = card(<Cartao title="🔍 ANTES DE INVESTIR" big="CVM + BC" sub="CONSULTA O REGISTRO" col={G} />, c.cvm, 0.85);
          set('mod', {expr: 'happy', pose: PHONE, hold: <CelMao />}); } }
      if (id === 'f17') { const n = [after('comp'), after('bo'), after('adv')].filter(Boolean).length;
        P1('🆘', n ? 'CAIU? FAZ ISSO' : 'CAIU?', n ? '#5DFF8A' : '#FF4D5A', after('comp') ? c.comp : s0);
        st.ui = card(<R.Checklist items={['COMPROVANTES', 'BOLETIM (B.O.)', 'ADVOGADO/DEFENSORIA']} n={n} />, s0, 0.85); set('mod', {expr: n ? 'smile' : 'sad'}); }
      if (id === 'f18') st.cta('JÁ TE OFERECERAM LUCRO GARANTIDO?', 'LUCRO GARANTIDO', 'MANDA PRA QUEM TÁ INVESTINDO NISSO', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="JÁ TE OFERECERAM? 🤔" sub="LUCRO GARANTIDO" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^f1[3-8]$/.test(id)} />;
};
