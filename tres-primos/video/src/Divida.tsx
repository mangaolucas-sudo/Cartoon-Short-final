import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Sala, Aeroporto, Tribunal, Agencia, Abs, Big, Balao, Cartao, CelMao, MalaMao, INK, RED, G, pop, hop,
  SHOCK, PHONE, POINT, CHEER, HOLD} from './Kit';

/* EP "Foi morar fora, a dívida some?" — o Rafa vai pra Portugal e volta 5 anos depois.
   História fictícia baseada em situação real. Personagens genéricos. */
export const RAFA: Spec = {skin: '#d9a07a', hair: 'quiff', hairCol: '#3a2414', shirt: '#5E8C7A', emblem: '#9CC3B2', pants: '#3A4050', seed: 251};
const SPECS = {rafa: RAFA, bento: BENTO};
const ORDER = ['rafa', 'bento'];
export const STORY = new Set(Array.from({length: 14}, (_, i) => `d${i + 1}`));
const BLUE = '#1E3A8A';
const SY = 1100;
const IDA = ['LISBOA', 'PORTO', 'MADRI', 'PARIS', 'LONDRES'];
const VOLTA = ['LISBOA', 'MIAMI', 'SANTIAGO', 'ROMA', 'TÓQUIO'];

const brl = (n: number) => 'R$ ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* passaporte genérico, com carimbo opcional */
export const Passaporte: React.FC<{carimbo?: number}> = ({carimbo = 0}) => (
  <svg width={380} height={500} viewBox="0 0 380 500" style={{overflow: 'visible'}}>
    <rect x={8} y={8} width={364} height={484} rx={26} fill="#1F2E58" stroke={INK} strokeWidth={10} />
    <rect x={30} y={30} width={320} height={440} rx={16} fill="none" stroke="#C9A646" strokeWidth={4} />
    <Tx x={190} y={120} s={44} fill="#E8C766">PASSAPORTE</Tx>
    <circle cx={190} cy={270} r={84} fill="none" stroke="#E8C766" strokeWidth={8} />
    <ellipse cx={190} cy={270} rx={36} ry={84} fill="none" stroke="#E8C766" strokeWidth={6} />
    <path d="M106 270 H274 M120 225 H260 M120 315 H260" stroke="#E8C766" strokeWidth={6} />
    <Tx x={190} y={420} s={30} fill="#E8C766">PASSPORT</Tx>
    {carimbo > 0 && <g transform={`translate(190 260) rotate(-18) scale(${1.5 - 0.5 * carimbo})`} opacity={carimbo}>
      <rect x={-200} y={-58} width={400} height={116} rx={14} fill="rgba(255,255,255,0.85)" stroke={RED} strokeWidth={12} />
      <Tx x={0} y={22} s={60} fill={RED}>APREENDIDO</Tx>
    </g>}
  </svg>
);

/* enquete A/B do final */
const AB: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={400} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={388} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={40} fill={INK}>JÁ PENSOU EM SUMIR? 🤔</Tx>
    {[['A', 'JÁ PENSEI', RED], ['B', 'PREFIRO NEGOCIAR', G]].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.35} transform={`translate(0 ${i * 130})`}>
        <rect x={40} y={120} width={560} height={104} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={172} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={188} s={46} fill={col}>{l}</Tx>
        <Tx x={370} y={188} s={44} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

export const DividaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {rafa: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'd1': case 'd14': {
      on('rafa', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['rafa'];
      P1('💳', 'O RAFA DEVIA R$ 40 MIL NO CARTÃO', '#FF4D5A', s0);
      st.ui = card(<Valor v="R$ 40.000 😬" sub="FATURA DO CARTÃO" col={RED} w={560} />, id === 'd14' ? s0 : -8, 1.05);
      if (after('ideia') && !after('port')) {
        P1('💡', 'E TEVE UMA IDEIA…', '#FFD84D', c.ideia); set('rafa', {expr: 'smug', dy: hop(f, c.ideia, 18)});
        st.ui = <Abs x={540} y={620} s={pop(f, c.ideia)}><div style={{fontSize: 230}}>💡</div></Abs>;
      }
      if (after('port')) {
        bg = <Aeroporto t={t} voos={IDA} />;
        P1('✈️', 'FOI MORAR EM PORTUGAL', '#FFD84D', c.port);
        set('rafa', {expr: 'happy', pose: HOLD, hold: <MalaMao />, dy: hop(f, c.port, 20)});
        st.ui = after('acha') ? <Abs x={700} y={640} s={pop(f, c.acha) * 1.1}><Balao txt="LÁ O BANCO NÃO ME ACHA!" /></Abs> : null;
      }
      break;
    }
    case 'd2': {
      bg = <Aeroporto t={t} titulo="🛬 CHEGADAS" voos={VOLTA} ok="POUSOU" />;
      on('rafa', {x: 330, expr: 'neutral', pose: HOLD, hold: <MalaMao />, look: 0.4}); st.focus = ['rafa'];
      P1('📅', '5 ANOS DEPOIS, ELE VOLTOU', '#FFD84D', s0);
      st.ui = card(<Cartao title="⏳ O TEMPO PASSOU" big="5 ANOS DEPOIS" col={BLUE} />, s0, 0.9);
      if (after('ser')) { P1('📱', 'ABRIU O SERASA…', '#FFD84D', c.ser); set('rafa', {pose: PHONE, hold: <CelMao />, expr: 'worried'});
        st.ui = card(<Cartao title="📱 CONSULTA DO CPF" big="…" sub="CARREGANDO" col={BLUE} />, c.ser, 0.9); }
      if (after('limpo')) { P1('✅', 'E O NOME TAVA LIMPO!', '#5DFF8A', c.limpo); set('rafa', {expr: 'surprised', dy: hop(f, c.limpo, 18)});
        st.ui = card(<Cartao title="📱 CONSULTA DO CPF" big="NOME LIMPO ✅" col={G} />, c.limpo, 0.95); }
      if (after('certo')) { P1('🥳', '"DEU CERTO!"', '#5DFF8A', c.certo); set('rafa', {expr: 'happy', pose: CHEER, hold: undefined, dy: hop(f, c.certo, 26)}); }
      if (after('sumiu')) { P1('🎉', '"A DÍVIDA SUMIU!"', '#5DFF8A', c.sumiu); st.stamp = big('SUMIU?', c.sumiu, G, SY); }
      break;
    }
    case 'd7': case 'd8': {
      bg = <Tribunal t={t} />;
      on('rafa', {x: 330, expr: id === 'd7' ? 'worried' : 'shock', look: 0.4, pose: id === 'd8' ? SHOCK : undefined}); st.focus = ['rafa'];
      if (id === 'd7') {
        P1('⚖️', 'E SE O BANCO FOR PRA JUSTIÇA?', '#FFD84D', s0);
        st.ui = card(<R.Gavel angle={Math.sin(Math.min(1, (f - s0) / 10) * Math.PI) * -25} />, s0, 0.9);
        if (after('rel')) { P1('⏸️', 'O RELÓGIO DOS 5 ANOS PARA', '#FF4D5A', c.rel);
          st.ui = card(<R.Clock t={c.rel / 30} w={300} />, c.rel, 1.0); st.stamp = big('PRAZO PARADO!', c.rel + 8, RED, SY); }
        if (after('edit')) { P1('📨', 'TE CHAMA ATÉ POR EDITAL', '#FF4D5A', c.edit); set('rafa', {expr: 'shock', dy: hop(f, c.edit, 18)});
          st.ui = card(<Cartao title="📨 CITAÇÃO POR EDITAL" big="TE ACHA" sub="MESMO MORANDO FORA" col={BLUE} />, c.edit, 0.9); }
      } else {
        P1('👨‍⚖️', 'AÍ O JUIZ PODE…', '#FF4D5A', s0);
        if (after('pass')) { P1('🛂', 'ATÉ APREENDER O PASSAPORTE', '#FF4D5A', c.pass);
          st.ui = card(<Passaporte carimbo={Math.min(1, Math.max(0, (f - c.pass - 6) / 5))} />, c.pass, 0.95); set('rafa', {dy: hop(f, c.pass, 24)}); }
        else if (after('stf')) { P1('⚖️', 'O STF JÁ DECIDIU', '#FFD84D', c.stf);
          st.ui = card(<Cartao title="⚖️ O STF JÁ DECIDIU" big="EM ALGUNS CASOS…" col={BLUE} />, c.stf, 0.9); set('rafa', {expr: 'worried', pose: undefined}); }
        else if (after('carro')) { P1('🚗', 'PENHORAR O CARRO', '#FF4D5A', c.carro);
          st.ui = card(<Cartao title="🚗 O CARRO" big="PENHORADO" x />, c.carro, 0.9); st.stamp = big('PENHORA!', c.carro, RED, SY); }
        else if (after('blq')) { P1('🔒', 'BLOQUEAR A CONTA AQUI', '#FF4D5A', c.blq);
          st.ui = card(<Cartao title="🔒 CONTA NO BRASIL" big="BLOQUEADA" x />, c.blq, 0.9); }
      }
      break;
    }
    case 'd11': {
      bg = <Agencia t={t} />;
      on('rafa', {x: 330, expr: 'worried', look: 0.4, pose: PHONE, hold: <CelMao />}); st.focus = ['rafa'];
      P1('🏦', 'MAS O BANCO NÃO ESQUECE', '#FF4D5A', s0);
      st.ui = card(<Cartao title="📋 LISTA INTERNA DO BANCO" big="RAFA ❌" sub="CLIENTE QUE NÃO PAGOU" col={RED} />, after('lista') ? c.lista : s0, 0.9);
      if (after('lista')) P1('📋', 'O RAFA FICA NA LISTA INTERNA', '#FF4D5A', c.lista);
      if (after('cart')) { P1('🚫', 'SEM CARTÃO NEM EMPRÉSTIMO', '#FF4D5A', c.cart); set('rafa', {expr: 'sad', pose: undefined, hold: undefined});
        st.ui = card(<Cartao title="💳 CARTÃO E EMPRÉSTIMO" big="RECUSADO" x />, c.cart, 0.9); st.stamp = big('RECUSADO!', c.cart + 4, RED, SY); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('rafa', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'rafa'];
      if (id === 'd3') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'd4') { P1('⚖️', 'METADE VERDADE…', '#5DFF8A', s0);
        st.ui = card(<Cartao title="🔍 A DÍVIDA SUMIU?" big="METADE VERDADE" sub={after('ment') ? 'METADE MENTIRA' : ' '} col={G} />, s0, 0.9);
        if (after('ment')) { P1('❌', '…METADE MENTIRA', '#FF4D5A', c.ment); set('rafa', {expr: 'surprised', dy: hop(f, c.ment, 16)}); } }
      if (id === 'd5') { P1('✅', 'A VERDADE', '#5DFF8A', s0);
        st.ui = after('lista') ? card(<Cartao title="✅ PASSOU DE 5 ANOS" big="SAI DA LISTA" sub="DE NEGATIVADOS" col={G} />, c.lista, 0.9)
          : card(<Cartao title="✅ A VERDADE" big="MÁX. 5 ANOS" sub="NEGATIVADO NO SERASA" col={G} />, s0, 0.9);
        if (after('lista')) { P1('📋', 'SAI DA LISTA', '#5DFF8A', c.lista); set('rafa', {expr: 'happy'}); } }
      if (id === 'd6') { P1('❌', 'A MENTIRA: A DÍVIDA NÃO SOME', '#FF4D5A', s0);
        if (after('juros')) { const k = Math.min(1, (f - c.juros) / 45);
          st.ui = card(<Valor v={`${brl(40000 + 40000 * k)} 📈`} sub="CRESCENDO COM JUROS" col={RED} w={600} />, c.juros, 1.0);
          P1('📈', 'CONTINUA NO BANCO, COM JUROS', '#FF4D5A', c.juros); set('rafa', {expr: 'shock', pose: SHOCK}); }
        else st.ui = card(<Cartao title="❌ A MENTIRA" big="A DÍVIDA NÃO SOME" x />, s0, 0.9); }
      if (id === 'd9') { on('bento', {x: 320, expr: 'smug', pose: POINT}); set('rafa', {expr: 'shock'});
        P1('🛂', 'O SERASA NÃO TEM PASSAPORTE…', '#FFD84D', s0);
        st.ui = card(<Passaporte carimbo={after('juiz') ? Math.min(1, (f - c.juiz) / 5) : 0} />, s0, 0.9);
        if (after('juiz')) { P1('👨‍⚖️', '…MAS O JUIZ PODE PEGAR O SEU', '#FF4D5A', c.juiz); set('rafa', {pose: SHOCK, dy: hop(f, c.juiz, 24)}); } }
      if (id === 'd10') { P1('🤔', 'E SE O BANCO NÃO FOI PRA JUSTIÇA?', '#FFD84D', s0);
        st.ui = after('ning') ? card(<Cartao title="🚫 NINGUÉM PODE COBRAR" big="NEM NA JUSTIÇA" sub="NEM LIGANDO" col={G} />, c.ning, 0.9)
          : after('presc') ? card(<Cartao title="⏳ 5 ANOS SEM PROCESSO" big="PRESCREVEU" col={G} />, c.presc, 0.9)
          : <Abs x={540} y={640} s={pop(f, s0 + 4)}><Big txt="?" s={220} /></Abs>;
        if (after('presc')) { P1('⏳', 'A DÍVIDA PRESCREVE', '#5DFF8A', c.presc); set('rafa', {expr: 'happy', dy: hop(f, c.presc, 18)}); st.stamp = big('PRESCREVEU!', c.presc + 4, G, SY); }
        if (after('ning')) P1('🚫', 'NINGUÉM PODE MAIS COBRAR', '#5DFF8A', c.ning); }
      if (id === 'd12') { P1('🏃', 'FUGIR NÃO RESOLVE', '#FF4D5A', s0);
        st.ui = after('fei') ? card(<Valor v="DESCONTO 🏷️" sub="FEIRÃO PRA QUITAR" w={560} />, c.fei, 1.0)
          : after('neg') ? card(<Cartao title="🤝 NEGOCIAR" big="RESOLVE" col={G} />, c.neg, 0.9)
          : card(<Cartao title="🏃 FUGIR" big="NÃO RESOLVE" x />, s0, 0.9);
        if (after('neg')) { P1('🤝', 'NEGOCIAR RESOLVE', '#5DFF8A', c.neg); set('rafa', {expr: 'happy'}); }
        if (after('fei')) P1('🏷️', 'FEIRÃO COM DESCONTO PRA QUITAR', '#5DFF8A', c.fei); }
      if (id === 'd13') { on('bento', {x: 540, expr: 'smile', pose: POINT}); st.C.rafa.show = false; st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('a') ? 'COMENTA A OU B!' : 'E VOCÊ?', '#FFD84D', after('a') ? c.a : s0);
        st.ui = card(<AB n={after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.9); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^d(3|4|5|6|9|10|12|13)$/.test(id)} />;
};
