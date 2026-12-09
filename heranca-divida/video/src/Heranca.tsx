import React from 'react';
import {BENTO, BANCARIO, POSES, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Sala, Abs, Big, Balao, Cartao, CelMao, INK, RED, G, W, pop, hop,
  SHOCK, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "O pai morreu e o banco cobrou o filho" — a casa do Rafa, o escritório de cobrança do banco e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const RAFA: Spec = {skin: '#d9a07a', hair: 'short', hairCol: '#1a100a', shirt: '#2A2A30', emblem: '#8A8A90', pants: '#2b3550', seed: 191};
const SPECS = {rafa: RAFA, banco: BANCARIO, bento: BENTO};
const ORDER = ['banco', 'rafa', 'bento'];
export const STORY = new Set(Array.from({length: 16}, (_, i) => `h${i + 1}`));

/* retrato do pai com a faixa de luto */
export const Retrato: React.FC = () => (
  <svg width={360} height={420} viewBox="0 0 360 420" style={{overflow: 'visible'}}>
    <rect x={8} y={8} width={344} height={404} rx={12} fill="#8A5A2E" stroke={INK} strokeWidth={10} />
    <rect x={36} y={36} width={288} height={348} fill="#CFE3EE" stroke={INK} strokeWidth={6} />
    <g stroke={INK} strokeWidth={7}>
      <path d="M70 384 Q180 250 290 384 Z" fill="#5A6470" />
      <path d="M160 300 L180 340 L200 300" fill="#FFFDF5" strokeWidth={5} />
      <circle cx={180} cy={200} r={74} fill="#e3b08a" />
      <path d="M108 190 Q112 120 180 120 Q248 120 252 190 Q236 150 180 150 Q124 150 108 190 Z" fill="#c9c6c0" />
      <path d="M150 236 Q180 250 210 236" fill="none" strokeWidth={6} strokeLinecap="round" />
      <path d="M140 222 Q180 232 220 222" fill="#c9c6c0" strokeWidth={5} />
    </g>
    <circle cx={152} cy={196} r={7} fill={INK} /><circle cx={208} cy={196} r={7} fill={INK} />
    <path d="M250 8 L352 110 V160 L200 8 Z" fill="#1A1A1E" stroke={INK} strokeWidth={6} />
  </svg>
);
/* chamada do banco no celular */
const Ligacao: React.FC<{t: number}> = ({t}) => (
  <svg width={340} height={480} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#1E1E24" />
    <Tx x={190} y={120} s={28} fill="#C8C0B0">CHAMADA RECEBIDA</Tx>
    <circle cx={190} cy={220} r={64} fill="#1E3A8A" stroke="#fff" strokeWidth={5} />
    <text x={190} y={244} fontSize={66} textAnchor="middle">🏦</text>
    <Tx x={190} y={340} s={46} fill="#fff">BANCO</Tx>
    <Tx x={190} y={382} s={24} fill="#C8C0B0">COBRANÇA</Tx>
    {[100, 280].map((x, i) => <g key={x}><circle cx={x} cy={440} r={38} fill={i ? '#2c9877' : '#E0443A'} stroke="#fff" strokeWidth={4} />
      <text x={x} y={458} fontSize={42} textAnchor="middle" transform={i ? `rotate(${Math.sin(t * 22) * 12} ${x} 440)` : undefined}>📞</text></g>)}
  </svg>
);
/* as dívidas do pai */
const Dividas: React.FC<{n: number}> = ({n}) => (
  <svg width={620} height={470} viewBox="0 0 620 470" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={458} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 30 a24 24 0 0 1 24 -24 h560 a24 24 0 0 1 24 24 v66 H6 Z" fill={RED} stroke={INK} strokeWidth={10} />
    <Tx x={310} y={70} s={38} fill="#fff">📄 DÍVIDAS DO FALECIDO</Tx>
    {([['💳 CARTÃO', 'R$ 22 MIL'], ['🏦 EMPRÉSTIMO', 'R$ 40 MIL'], ['📉 CHEQUE ESPECIAL', 'R$ 18 MIL']] as [string, string][]).map(([a, b], i) => i < n && <g key={a}>
      <Tx x={40} y={180 + i * 100} s={38} anchor="start" fill="#3A3A40">{a}</Tx>
      <Tx x={580} y={180 + i * 100} s={42} anchor="end" fill={RED}>{b}</Tx>
      {i < 2 && <path d={`M40 ${214 + i * 100} H580`} stroke="#D8CFC0" strokeWidth={4} />}</g>)}
  </svg>
);

export const HerancaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {rafa: [330], banco: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'h1': case 'h16': {
      const loop = id === 'h16';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      on('rafa', {x: 330, expr: 'sad', look: 0.4, dy: loop ? hop(f, ini, 20) : 0}); st.focus = ['rafa'];
      if (f >= ini) { P1('🕯️', 'O PAI MORREU…', '#FFFFFF', ini); st.ui = card(<Retrato />, loop ? ini : -8, 1.0); }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('div')) { P1('💸', '…E DEIXOU R$ 80 MIL DE DÍVIDA', '#FF4D5A', c.div); st.ui = card(<Valor v="R$ 80 MIL 💸" sub="DE DÍVIDA" col={RED} w={580} />, c.div, 1.05); }
      if (after('banco')) { P1('📞', 'NO DIA SEGUINTE, O BANCO LIGOU', '#FF4D5A', c.banco); st.ui = card(<Ligacao t={t} />, c.banco, 1.0);
        set('rafa', {expr: 'shock', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, c.banco, 24)}); }
      break;
    }
    case 'h2': {
      on('rafa', {x: 330, expr: 'sad', look: 0.4}); st.focus = ['rafa'];
      P1('🖤', 'AINDA DE LUTO…', '#FFFFFF', s0); st.ui = card(<Retrato />, s0, 0.9);
      if (after('tel')) { P1('📞', '…QUANDO O TELEFONE TOCOU', '#FFD84D', c.tel); st.ui = card(<Ligacao t={t} />, c.tel, 1.0);
        set('rafa', {expr: 'surprised', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, c.tel, 20)}); }
      break;
    }
    case 'h3': case 'h4': {
      bg = <Escritorio t={t} v="conta" titulo="🏦 COBRANÇA" />;
      on('banco', {x: 760, expr: 'smug', pose: PHONE, hold: <CelMao />, look: -0.4}); st.focus = ['banco'];
      if (id === 'h3') { P1('📞', 'DO OUTRO LADO, UMA VOZ SÉRIA', '#FFFFFF', s0);
        if (after('fil') && !after('sua')) st.ui = <Abs x={520} y={700} s={pop(f, c.fil) * 1.35}><Balao txt="É FILHO DO FALECIDO?" /></Abs>;
        if (after('sua')) { P1('😠', '"A DÍVIDA AGORA É SUA"', '#FF4D5A', c.sua); st.ui = <Abs x={520} y={700} s={pop(f, c.sua) * 1.35}><Balao txt="A DÍVIDA AGORA É SUA!" col={RED} /></Abs>; set('banco', {expr: 'angry', dy: hop(f, c.sua, 18)}); } }
      else { const n = 1 + (after('emp') ? 1 : 0) + (after('che') ? 1 : 0); set('banco', {pose: POINTL, hold: undefined});
        P1('📄', 'CARTÃO, EMPRÉSTIMO, CHEQUE ESPECIAL', '#FF4D5A', s0); st.ui = card(<Dividas n={n} />, s0, 0.85); }
      break;
    }
    case 'h5': {
      on('rafa', {x: 330, expr: 'shock', pose: SHOCK, look: 0.4, dy: after('v') ? hop(f, c.v, 26) : 0}); st.focus = ['rafa'];
      P1('🧮', 'TUDO SOMADO…', '#FFFFFF', s0);
      if (after('v')) { P1('😱', 'R$ 80 MIL', '#FF4D5A', c.v); st.ui = card(<Valor v="R$ 80.000 😱" sub="TUDO SOMADO" col={RED} w={600} />, c.v, 1.05); st.stamp = big('80 MIL!', c.v + 6, RED, 930); }
      break;
    }
    case 'h6': {
      on('rafa', {x: 330, expr: 'shock', pose: SHOCK, look: 0.4, dy: Math.abs(Math.sin(t * 9)) * 10}); st.focus = ['rafa'];
      P1('😰', 'O RAFA ENTROU EM PÂNICO', '#FF4D5A', s0);
      if (after('alug')) { P1('🏠', 'MAL TINHA PRO ALUGUEL', '#FF4D5A', c.alug); st.ui = card(<Valor v="ALUGUEL 🏠" sub="MAL DAVA PRA PAGAR" col={RED} w={560} />, c.alug, 1.0); }
      if (after('pesq')) { P1('🔍', 'EMPRÉSTIMO PRA PAGAR A DÍVIDA?', '#FF4D5A', c.pesq);
        st.ui = card(<Cartao title="🔍 PESQUISANDO…" big="EMPRÉSTIMO" sub="PRA PAGAR A DÍVIDA DO PAI" col={RED} x />, c.pesq, 0.9);
        set('rafa', {expr: 'worried', pose: PHONE, hold: <CelMao />, dy: 0}); }
      break;
    }
    case 'h7': {
      on('rafa', {x: 330, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['rafa'];
      P1('✋', 'MAS ESPERA…', '#FFD84D', s0); if (!after('obr')) st.stamp = big('ESPERA!', s0, '#1E3A8A');
      if (after('obr')) { P1('🤔', 'ELE É OBRIGADO A PAGAR?', '#FFD84D', c.obr); st.ui = <Abs x={540} y={640} s={pop(f, c.obr)}><Big txt="?" s={220} /></Abs>; }
      break;
    }
    case 'h14': {
      on('rafa', {x: 540, expr: 'happy', pose: CHEER, look: 0, dy: hop(f, s0 + 10, 28)}); st.focus = ['rafa'];
      P1('🙌', 'NÃO PAGOU UM CENTAVO', '#5DFF8A', s0); st.ui = card(<Valor v="R$ 0 💪" sub="DO PRÓPRIO BOLSO" w={520} />, s0, 1.05);
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('rafa', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'rafa'];
      if (id === 'h8') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'h9') { P1('🚫', 'DÍVIDA NÃO PASSA DE PAI PRA FILHO', '#5DFF8A', s0);
        st.ui = after('her') ? card(<Valor v="💰 🏠 🚗" sub="A HERANÇA QUE PAGA" w={560} />, c.her, 1.0)
          : after('paga') ? card(<Cartao title="⚰️ QUEM PAGA?" big="O QUE ELE DEIXOU" sub="O ESPÓLIO" col="#1E3A8A" />, c.paga, 0.9)
          : card(<Cartao title="🚫 PAI → FILHO" big="NÃO PASSA" sub="A DÍVIDA NÃO É SUA" col={G} />, s0, 0.9);
        if (after('paga')) P1('⚰️', 'PAGA COM O QUE O FALECIDO DEIXOU', '#FFD84D', c.paga);
        if (after('her')) P1('🏠', 'DINHEIRO, CASA, CARRO', '#5DFF8A', c.her);
        if (after('bolso')) { P1('👛', 'NÃO O SEU BOLSO', '#5DFF8A', c.bolso); st.stamp = big('NÃO SEU BOLSO!', c.bolso, G, 930); set('rafa', {expr: 'happy', dy: hop(f, c.bolso, 20)}); } }
      if (id === 'h10') { P1('📏', 'O LIMITE É A HERANÇA', '#FFD84D', s0);
        st.ui = card(<Cartao title="📏 O LIMITE" big="O TAMANHO DA HERANÇA" col="#1E3A8A" />, s0, 0.9);
        if (after('d100')) { P1('⚖️', 'BENS: 100 MIL · DÍVIDA: 80 MIL', '#FFD84D', c.d100); st.ui = card(<R.Scale tilt={-Math.min(1, (f - c.d100) / 12)} left="BENS 100" right="DÍVIDA 80" />, c.d100, 0.95); }
        if (after('sob')) { P1('✅', 'PAGA E SOBRAM 20 PROS HERDEIROS', '#5DFF8A', c.sob); st.ui = card(<Valor v="SOBRAM R$ 20 MIL" sub="PROS HERDEIROS" w={600} />, c.sob, 1.0); set('rafa', {expr: 'happy'}); }
        if (after('nada')) { P1('🤷', 'NÃO DEIXOU NADA?', '#FFD84D', c.nada); st.ui = card(<R.Scale tilt={Math.min(1, (f - c.nada) / 12)} left="BENS 0" right="DÍVIDA 80" />, c.nada, 0.95); }
        if (after('ning')) { P1('🙅', 'NINGUÉM PAGA', '#5DFF8A', c.ning); if (!after('art')) st.stamp = big('NINGUÉM PAGA!', c.ning, G, 930); set('rafa', {expr: 'happy', pose: CHEER, dy: hop(f, c.ning, 22)}); }
        if (after('art')) { P1('📕', 'ARTIGO 1.792 DO CÓDIGO CIVIL', '#FFD84D', c.art); st.ui = card(<Cartao title="📕 CÓDIGO CIVIL" big="ARTIGO 1.792" sub="O HERDEIRO SÓ RESPONDE ATÉ A HERANÇA" col="#1E3A8A" />, c.art, 0.9); } }
      if (id === 'h11') { P1('📂', 'ABRE O INVENTÁRIO', '#5DFF8A', s0);
        st.ui = card(after('cred') ? <Cartao title="🧾 OS CREDORES" big="COBRAM NO INVENTÁRIO" sub="ANTES DE DIVIDIR OS BENS" col={G} />
          : <Cartao title="📂 O CERTO É" big="ABRIR O INVENTÁRIO" sub="COM UM ADVOGADO OU NO CARTÓRIO" col="#1E3A8A" />, after('cred') ? c.cred : s0, 0.9);
        if (after('cred')) P1('🧾', 'OS CREDORES COBRAM LÁ', '#FFD84D', c.cred); }
      if (id === 'h12') { P1('🛡️', 'TINHA SEGURO PRESTAMISTA?', '#FFD84D', s0);
        st.ui = card(after('quita') ? <Valor v="DÍVIDA QUITADA ✅" sub="O SEGURO PAGA" w={620} />
          : <Cartao title="🛡️ CONFERE O CONTRATO" big="SEGURO PRESTAMISTA" sub="DO EMPRÉSTIMO" col="#1E3A8A" />, after('quita') ? c.quita : s0, 0.9);
        if (after('quita')) { P1('✅', 'O SEGURO QUITA A DÍVIDA', '#5DFF8A', c.quita); st.stamp = big('QUITADA!', c.quita, G, 930); set('rafa', {expr: 'happy', dy: hop(f, c.quita, 20)}); } }
      if (id === 'h13') { P1('🚨', 'COBRANDO O HERDEIRO?', '#FF4D5A', s0);
        st.ui = card(after('proc') ? <R.Checklist items={['PROCON', 'BANCO CENTRAL']} n={2} />
          : <Cartao title="📞 COBRANDO O HERDEIRO" big="COMO SE FOSSE DELE" sub="COM AMEAÇA" col={RED} x />, after('proc') ? c.proc : s0, 0.85);
        if (after('abus')) { P1('🚫', 'É COBRANÇA ABUSIVA', '#FF4D5A', c.abus); if (!after('proc')) st.stamp = big('ABUSIVA!', c.abus, RED, 930); set('rafa', {expr: 'angry'}); }
        if (after('proc')) { P1('📢', 'RECLAMA NO PROCON E NO BANCO CENTRAL', '#5DFF8A', c.proc); set('rafa', {expr: 'smile'}); } }
      if (id === 'h15') st.cta('SABIA DISSO?', 'DÍVIDA DE HERANÇA', 'MANDA PRA QUEM PRECISA SABER', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="SABIA DISSO? 🤔" sub="DÍVIDA NÃO PASSA" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^h(9|1[0-35])$/.test(id)} />;
};
