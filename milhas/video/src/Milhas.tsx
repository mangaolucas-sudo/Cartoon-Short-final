import React from 'react';
import {VIAJANTE, EXEC, JUIZ, INV1, INV2, BENTO, POSES} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Praia, Sala, Aeroporto, Tribunal, Abs, Big, Cartao, CelMao, MalaMao, INK, RED, G, W, pop, hop,
  SHOCK, HOLD, PHONE, POINT, POINTL, CHEER, WAVE} from './Kit';

/* EP "123 Milhas: a viagem que sumiu" — a sala dela, a agência de viagens, o aeroporto com voos cancelados,
   o tribunal da recuperação judicial e o escritório do Bento. Personagens genéricos. */
const SPECS = {via: VIAJANTE, exec: EXEC, juiz: JUIZ, i1: INV1, i2: INV2, bento: BENTO};
const ORDER = ['i1', 'i2', 'juiz', 'exec', 'via', 'bento'];
export const STORY = new Set(Array.from({length: 18}, (_, i) => `m${i + 1}`));

/* e-mail de cancelamento */
export const Email: React.FC = () => (
  <svg width={660} height={400} viewBox="0 0 660 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={388} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h596 a26 26 0 0 1 26 26 v58 H6 Z" fill="#1E3A8A" stroke={INK} strokeWidth={10} />
    <Tx x={330} y={66} s={36} fill="#fff">📧 NOVO E-MAIL</Tx>
    <Tx x={330} y={170} s={40} fill="#7A6A5A">SUA VIAGEM FOI…</Tx>
    <Tx x={330} y={290} s={96} fill={RED} max={600}>CANCELADA ❌</Tx>
  </svg>
);
/* gráfico do preço da passagem: a aposta (descer) x a realidade (subir) */
const Grafico: React.FC<{k: number; up: boolean}> = ({k, up}) => (
  <svg width={640} height={440} viewBox="0 0 640 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={428} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={66} s={36} fill="#7A6A5A">PREÇO DA PASSAGEM ✈️</Tx>
    <path d="M70 110 V380 H590" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d={up ? 'M90 330 L210 300 L320 250 L430 190 L560 120' : 'M90 140 L210 180 L320 240 L430 290 L560 350'} fill="none"
      stroke={up ? RED : G} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    {k >= 1 && <text x={560} y={up ? 112 : 342} fontSize={70} textAnchor="middle" dominantBaseline="middle">{up ? '📈' : '📉'}</text>}
  </svg>
);

export const MilhasStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {via: [540], exec: [760], juiz: [780], i1: [200, 0.54], i2: [880, 0.54], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  const k = (at: number, d = 24) => Math.min(1, Math.max(0, (f - at) / d));
  switch (id) {
    case 'm1': case 'm18': {
      const loop = id === 'm18';
      const ela = loop ? (after('ela') ? c.ela : 1e9) : 0;
      on('via', {x: 540, expr: 'happy', pose: PHONE, hold: <CelMao t={t} />, s: 0.62, dy: loop ? hop(f, ela, 24) : 0}); st.focus = ['via'];
      if (f >= ela) { P1('✈️', 'ELA PAGOU A VIAGEM DOS SONHOS…', '#5DFF8A', ela); st.ui = <Abs x={540} y={660} s={(loop ? pop(f, ela) : 1) * 1.1}><Valor v="VIAGEM PAGA ✅" sub="✈️ A VIAGEM DOS SONHOS" w={620} /></Abs>; }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('email')) { P1('📧', '…E UM E-MAIL CANCELOU TUDO', '#FF4D5A', c.email); st.ui = card(<Email />, c.email, 0.85);
        set('via', {expr: 'shock', hold: <CelMao buzz t={t} />, dy: hop(f, c.email, 26)}); }
      if (after('canc')) { set('via', {pose: SHOCK, hold: undefined}); st.stamp = big('CANCELADO!', c.canc, RED); }
      break;
    }
    case 'm2': case 'm3': case 'm4': case 'm5': {
      bg = <Escritorio t={t} v="firma" titulo="✈️ AGÊNCIA DE VIAGENS" />;
      on('exec', {x: 760, expr: 'smug', pose: POINTL, look: -0.4}); st.focus = ['exec'];
      if (id === 'm2') { P1('📆', 'AGOSTO DE 2023', '#FFFFFF', s0); if (!after('promo')) st.stamp = big('2023', s0, '#1E3A8A');
        if (after('promo')) { P1('🏷️', 'PACOTES PROMOCIONAIS', '#FFD84D', c.promo); st.ui = card(<Cartao title="🏷️ PROMO" big="DATA FLEXÍVEL" sub="VOCÊ NÃO ESCOLHE O DIA" col="#2f6fd0" />, c.promo, 0.85); }
        if (after('barato')) { P1('🤑', 'MUITO MAIS BARATOS', '#5DFF8A', c.barato); st.ui = card(<Valor v="BARATO DEMAIS 🤑" sub="PASSAGEM + HOTEL" w={620} />, c.barato, 0.95);
          on('via', {x: 300, expr: 'happy', pose: CHEER, look: 0.4, dy: hop(f, c.barato, 26)}); st.focus = ['via', 'exec']; } }
      if (id === 'm3') { on('via', {x: 300, expr: 'smile', pose: HOLD, hold: <MalaMao />, look: 0.4}); st.focus = ['via', 'exec'];
        P1('💸', 'PAGAVA HOJE…', '#FFD84D', s0); st.ui = card(<Cartao title="COMO FUNCIONAVA" big="PAGA HOJE 💸" col="#2f6fd0" />, s0, 0.85);
        if (after('viaj')) { P1('✈️', '…E VIAJAVA MESES DEPOIS', '#FFFFFF', c.viaj); st.ui = card(<Cartao title="COMO FUNCIONAVA" big="VIAJA DEPOIS ✈️" sub="MESES DEPOIS" col="#2f6fd0" />, c.viaj, 0.85); } }
      if (id === 'm4') { set('exec', {x: 540, pose: POSES.hips, look: 0}); P1('🎲', 'A EMPRESA APOSTAVA…', '#FFD84D', s0);
        st.ui = card(<Grafico k={k(s0 + 6, 30)} up={false} />, s0, 0.8);
        if (after('barat')) P1('📉', '…QUE A PASSAGEM IA BAIXAR', '#5DFF8A', c.barat); }
      if (id === 'm5') { set('exec', {x: 540, look: 0, expr: 'worried', pose: POSES.shrug}); P1('🙅', 'NÃO BAIXARAM', '#FF4D5A', s0);
        st.ui = card(<Grafico k={after('sub') ? k(c.sub, 14) : 0} up />, s0, 0.8);
        if (after('sub')) { P1('📈', 'AS PASSAGENS SUBIRAM', '#FF4D5A', c.sub); set('exec', {expr: 'shock', pose: SHOCK, dy: hop(f, c.sub, 26)}); st.stamp = big('SUBIU!', c.sub + 12, RED, 900); } }
      break;
    }
    case 'm6': case 'm7': {
      bg = <Aeroporto t={t} cancel={id === 'm7' ? 1 : after('susp') ? k(c.susp, 30) : 0} />;
      on('via', {x: 540, expr: 'worried', pose: HOLD, hold: <MalaMao />, look: 0}); st.focus = ['via'];
      if (id === 'm6') { P1('📆', 'E NUM DIA…', '#FFFFFF', s0);
        if (after('susp')) { P1('❌', 'SUSPENDEU OS PACOTES PROMO', '#FF4D5A', c.susp); set('via', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.susp, 26)}); }
        if (after('set')) { P1('🗓️', 'DE SETEMBRO A DEZEMBRO', '#FF4D5A', c.set); st.ui = card(<Valor v="SET ➜ DEZ ❌" sub="VIAGENS SUSPENSAS" col={RED} w={600} />, c.set, 0.9); } }
      else { set('via', {expr: 'angry', pose: POSES.hips, hold: undefined}); P1('💸', 'EM VEZ DE DEVOLVER O DINHEIRO…', '#FFD84D', s0);
        if (after('vou')) { P1('🎟️', '…OFERECEU VOUCHER', '#FF4D5A', c.vou); st.ui = card(<Valor v="VOUCHER 🎟️" sub="EM VEZ DO SEU DINHEIRO" col="#C9762E" w={600} />, c.vou, 0.95);
          set('via', {pose: SHOCK, expr: 'shock', dy: hop(f, c.vou, 26)}); } }
      break;
    }
    case 'm8': {
      bg = <Tribunal t={t} />;
      on('juiz', {x: 760, expr: 'neutral', pose: POINTL, look: -0.4}); on('exec', {x: 300, expr: 'worried', pose: POSES.shrug, look: 0.4}); st.focus = ['exec', 'juiz'];
      P1('📆', 'DIAS DEPOIS…', '#FFFFFF', s0);
      if (after('rj')) { P1('⚖️', 'PEDIU RECUPERAÇÃO JUDICIAL', '#FFD84D', c.rj); st.ui = card(<Papel title="RECUPERAÇÃO JUDICIAL" lines={['A EMPRESA PEDE', 'TEMPO PRA PAGAR', 'AS DÍVIDAS']} hi={0} color="#6b4024" />, c.rj, 0.85); }
      if (after('cred')) { P1('👥', 'CENTENAS DE MILHARES DE CREDORES', '#FF4D5A', c.cred); st.ui = card(<Valor v="+700 MIL 👥" sub="CREDORES" col={RED} w={600} />, c.cred, 0.95);
        set('exec', {show: false}); set('juiz', {show: false});
        on('i1', {x: 200, expr: 'angry', pose: SHOCK, look: 0.4, s: 0.56}); on('via', {x: 540, expr: 'angry', pose: POSES.hips, s: 0.58}); on('i2', {x: 880, expr: 'angry', pose: SHOCK, look: -0.4, s: 0.56}); st.focus = ['via', 'i1', 'i2']; }
      if (after('maior')) { P1('🙋', 'A MAIORIA, CONSUMIDOR COMUM', '#FFFFFF', c.maior); set('via', {pose: CHEER, expr: 'worried'}); }
      break;
    }
    case 'm9': {
      bg = <Praia t={t} />;
      on('via', {x: 540, expr: 'sad', look: 0}); st.focus = ['via'];
      const it = after('fam') ? ['VISITA À FAMÍLIA', '👨‍👩‍👧', c.fam] : after('lua') ? ['LUA DE MEL', '💍', c.lua] : ['FÉRIAS', '🏖️', s0];
      P1('😢', 'MUITA GENTE PERDEU…', '#FF4D5A', s0);
      st.ui = card(<Cartao title="PERDEU ❌" big={`${it[0]} ${it[1]}`} col={RED} x />, it[2] as number, 0.85);
      if (after('lua')) { on('i1', {x: 200, expr: 'sad', look: 0.4, s: 0.56}); on('i2', {x: 880, expr: 'sad', look: -0.4, s: 0.56}); st.focus = ['via', 'i1', 'i2']; }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('via', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'via'];
      if (id === 'm10') { st.C.bento.show = false; st.hoje('via', 'E SE CANCELAREM SUA VIAGEM HOJE?'); }
      if (id === 'm11') st.bentoIn();
      if (id === 'm12') { P1('🎟️', 'VOUCHER NÃO É OBRIGATÓRIO', '#FF4D5A', s0);
        st.ui = card(<Cartao title="🎟️ VOUCHER" big="NÃO É OBRIGADO" sub="VOCÊ ESCOLHE" col={RED} x />, s0, 0.85);
        if (after('volta')) { P1('💸', 'PODE PEDIR O DINHEIRO DE VOLTA', '#5DFF8A', c.volta); st.ui = card(<Valor v="DINHEIRO DE VOLTA 💸" sub="SERVIÇO NÃO ENTREGUE" w={620} />, c.volta, 0.95);
          set('via', {expr: 'happy', pose: CHEER, dy: hop(f, c.volta, 26)}); } }
      if (id === 'm13') { P1('💳', 'PAGOU NO CARTÃO?', '#FFD84D', s0); set('via', {pose: PHONE, hold: <CelMao />});
        st.ui = card(<Cartao title="💳 PAGOU NO CARTÃO?" big="CHARGEBACK" sub="CONTESTA A COMPRA NO BANCO" col="#2f6fd0" />, after('cb') ? c.cb : s0, 0.85);
        if (after('cb')) P1('🏦', 'CONTESTA A COMPRA NO BANCO', '#5DFF8A', c.cb);
        if (after('antes')) { P1('⏰', 'QUANTO ANTES, MELHOR', '#FFD84D', c.antes); st.tag = <Abs x={540} y={980} s={pop(f, c.antes)}><Big txt="⏰" s={150} /></Abs>; } }
      if (id === 'm14') { const n = [true, after('gov')].filter(Boolean).length;
        P1('📝', 'REGISTRA A RECLAMAÇÃO', '#5DFF8A', after('gov') ? c.gov : s0);
        st.ui = card(<R.Checklist items={['PROCON', 'CONSUMIDOR.GOV.BR']} n={n} />, s0, 0.85); set('via', {expr: 'smile', pose: PHONE, hold: <CelMao />}); }
      if (id === 'm15') { const n = after('lista') ? 2 : after('cred') ? 1 : 0;
        P1(n === 2 ? '🔍' : '⚖️', n === 2 ? 'CONFERE SEU NOME NA LISTA' : n ? 'VOCÊ VIRA CREDOR' : 'RECUPERAÇÃO JUDICIAL?', n ? '#5DFF8A' : '#FFD84D', n === 2 ? c.lista : n ? c.cred : s0);
        st.ui = card(<Papel title="LISTA DE CREDORES" lines={['VOCÊ VIRA CREDOR', 'CONFERE SEU NOME', 'E O VALOR']} hi={n - 1} color="#6b4024" />, s0, 0.85); }
      if (id === 'm16') { P1('💡', 'DICA DE OURO', '#FFD84D', s0);
        st.ui = card(<Cartao title="💡 DICA DE OURO" big="BARATO DEMAIS?" sub="PAGA HOJE, VIAJA DAQUI A 1 ANO" col="#C9762E" />, s0, 0.85);
        if (after('risco')) { P1('⚠️', 'É RISCO', '#FF4D5A', c.risco); st.stamp = big('RISCO!', c.risco, RED, 900); set('via', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'm17') st.cta('JÁ TEVE VIAGEM CANCELADA?', 'VIAGEM CANCELADA', 'MANDA PRA QUEM TÁ PAGANDO VIAGEM', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="JÁ TEVE? 🤔" sub="VIAGEM CANCELADA" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^m1[2-7]$/.test(id)} />;
};
