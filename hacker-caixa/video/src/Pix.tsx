import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {ChatPhone} from './props5';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Sala, Abs, Big, Cartao, CelMao, INK, RED, G, pop, hop,
  SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Recebe Pix no CPF? E a reforma tributária?" — a casa da Dona Neide, a casa da cliente e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const NEIDE: Spec = {skin: '#b9825a', hair: 'bun', hairCol: '#2a1a12', shirt: '#3E8ED0', apron: '#F2C744', pants: '#2b3550', seed: 211};
const SPECS = {neide: NEIDE, bento: BENTO};
const ORDER = ['neide', 'bento'];
export const STORY = new Set(Array.from({length: 15}, (_, i) => `p${i + 1}`));
const BLUE = '#1E3A8A';

/* celular com o Pix recebido */
export const PixCel: React.FC<{v?: string; de?: string}> = ({v = 'R$ 150,00', de = 'DE: CLIENTE'}) => (
  <svg width={340} height={480} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#FFFDF5" />
    <rect x={24} y={48} width={332} height={86} rx={14} fill="#32BCAD" />
    <Tx x={190} y={104} s={34} fill="#fff">◆ PIX</Tx>
    <circle cx={190} cy={220} r={58} fill="#2c9877" stroke={INK} strokeWidth={6} />
    <path d="M160 222 L182 244 L222 198" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    <Tx x={190} y={330} s={30} fill="#7A6A5A">PIX RECEBIDO</Tx>
    <Tx x={190} y={392} s={54} fill="#209869" max={310}>{v}</Tx>
    <Tx x={190} y={448} s={26} fill="#7A6A5A">{de}</Tx>
  </svg>
);
/* mensagem falsa de "notificação" */
export const Golpe: React.FC = () => (
  <svg width={360} height={500} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#ECE5DA" />
    <Tx x={190} y={100} s={28} fill="#7A6A5A">SMS · AGORA</Tx>
    <rect x={44} y={130} width={292} height={250} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
    <Tx x={190} y={185} s={30} fill={RED}>⚠️ URGENTE</Tx>
    <Tx x={190} y={235} s={26} fill={INK} max={260}>SEU PIX FOI</Tx>
    <Tx x={190} y={272} s={26} fill={INK} max={260}>NOTIFICADO</Tx>
    <Tx x={190} y={340} s={26} fill="#1E5BD8" max={260}>clique-aqui.xyz</Tx>
    <path d="M70 352 H310" stroke="#1E5BD8" strokeWidth={4} />
    <Tx x={190} y={440} s={24} fill="#7A6A5A">REGULARIZE HOJE</Tx>
  </svg>
);
const MSGS = [{me: false, text: '🚨 REFORMA!'}, {me: false, text: 'PIX PAGA IMPOSTO'}, {me: false, text: 'ABRIR CNPJ!'}];

export const PixStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {neide: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'p1': case 'p15': {
      const loop = id === 'p15';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      on('neide', {x: 330, expr: 'happy', pose: PHONE, hold: <CelMao />, look: 0.4, dy: loop ? hop(f, ini, 20) : 0}); st.focus = ['neide'];
      if (f >= ini) { P1('📲', 'ELA RECEBE TUDO NO PIX', '#5DFF8A', ini); st.ui = card(<PixCel />, loop ? ini : -8, 1.0); }
      else P1('🔁', 'POR ISSO…', '#FFFFFF', s0);
      if (after('gov')) { P1('😱', 'MAIS DE 10% PRO GOVERNO?', '#FF4D5A', c.gov); st.ui = card(<Valor v="MAIS DE 10% 😱" sub="PRO GOVERNO EM 2027?" col={RED} w={600} />, c.gov, 1.05);
        set('neide', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.gov, 24)}); }
      break;
    }
    case 'p2': {
      on('neide', {x: 330, expr: 'smile', look: 0.4}); st.focus = ['neide'];
      P1('👋', 'ESSA É A DONA NEIDE', '#FFFFFF', s0);
      if (after('dia')) { P1('🧹', 'DIARISTA', '#FFD84D', c.dia); st.ui = card(<Cartao title="🧹 PROFISSÃO" big="DIARISTA" sub="POR CONTA PRÓPRIA" col={BLUE} />, c.dia, 0.9); }
      if (after('mil')) { P1('💵', 'UNS R$ 3 MIL POR MÊS', '#5DFF8A', c.mil); st.ui = card(<Valor v="R$ 3 MIL" sub="POR MÊS" w={560} />, c.mil, 1.0); }
      if (after('cpf')) { P1('📲', 'TUDO NO PIX, NO CPF', '#5DFF8A', c.cpf); st.ui = card(<PixCel v="R$ 200,00" de="PIX NO CPF" />, c.cpf, 1.0);
        set('neide', {pose: PHONE, hold: <CelMao />}); }
      break;
    }
    case 'p3': {
      on('neide', {x: 300, expr: 'surprised', pose: PHONE, hold: <CelMao buzz t={t} />, look: 0.4}); st.focus = ['neide'];
      P1('💬', 'MENSAGEM NO GRUPO DA FAMÍLIA', '#FFFFFF', s0);
      const n = after('cnpj') ? 3 : after('pix') ? 2 : after('ref') ? 1 : 0;
      st.ui = card(<ChatPhone w={420} title="FAMÍLIA 👨‍👩‍👧" msgs={MSGS.slice(0, n)} />, s0, 0.95);
      if (after('ref')) P1('🚨', 'REFORMA TRIBUTÁRIA!', '#FF4D5A', c.ref);
      if (after('pix')) P1('💸', 'PIX VAI PAGAR IMPOSTO?', '#FF4D5A', c.pix);
      if (after('cnpj')) { P1('📄', 'E VAI TER QUE ABRIR CNPJ?', '#FF4D5A', c.cnpj); set('neide', {expr: 'shock', dy: hop(f, c.cnpj, 22)}); }
      break;
    }
    case 'p4': {
      on('neide', {x: 330, expr: 'shock', pose: SHOCK, look: 0.4, dy: Math.abs(Math.sin(t * 9)) * 10}); st.focus = ['neide'];
      P1('😰', 'ELA ENTROU EM PÂNICO', '#FF4D5A', s0);
      if (after('conta')) { P1('🧮', '10% DE R$ 3 MIL…', '#FFD84D', c.conta); st.ui = card(<Valor v="10% × R$ 3 MIL" sub="FEZ A CONTA" col={BLUE} w={600} />, c.conta, 1.0); }
      if (after('v')) { P1('💸', 'R$ 300 POR MÊS', '#FF4D5A', c.v); st.ui = card(<Valor v="– R$ 300 💸" sub="POR MÊS" col={RED} w={560} />, c.v, 1.05); st.stamp = big('300 POR MÊS!', c.v + 4, RED, 1100); }
      break;
    }
    case 'p5': {
      on('neide', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['neide'];
      P1('🤔', 'MAS É ISSO MESMO?', '#FFD84D', s0);
      st.ui = after('parte') ? card(<Cartao title="🔍 A MENSAGEM" big="METADE VERDADE" sub="METADE MENTIRA" col={BLUE} />, c.parte, 0.9)
        : <Abs x={540} y={640} s={pop(f, s0)}><Big txt="?" s={220} /></Abs>;
      if (after('parte')) P1('⚖️', 'UMA PARTE É VERDADE, A OUTRA NÃO', '#FFD84D', c.parte);
      break;
    }
    case 'p10': case 'p13': {
      on('neide', {x: 330, expr: 'happy', look: 0.4}); st.focus = ['neide'];
      if (id === 'p10') {
        P1('📊', 'ELA FATURA R$ 36 MIL POR ANO', '#FFD84D', s0); st.ui = card(<Valor v="R$ 36 MIL" sub="POR ANO" col={BLUE} w={560} />, s0, 1.0);
        if (after('fora')) { P1('✅', 'ELA ESTÁ FORA!', '#5DFF8A', c.fora); st.ui = card(<R.Scale tilt={-Math.min(1, (f - c.fora) / 12)} left="LIMITE 55" right="NEIDE 36" />, c.fora, 1.3);
          st.stamp = big('TÁ FORA!', c.fora, G, 1100); set('neide', {pose: CHEER, dy: hop(f, c.fora, 24)}); }
      } else {
        P1('😮‍💨', 'A DONA NEIDE RESPIROU ALIVIADA', '#5DFF8A', s0); set('neide', {pose: CHEER, dy: hop(f, s0 + 10, 26)});
        if (after('v')) { P1('💪', 'OS R$ 300 FICAM COM ELA', '#5DFF8A', c.v); st.ui = card(<Valor v="R$ 300 💪" sub="CONTINUAM COM ELA" w={560} />, c.v, 1.05); }
      }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('neide', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'neide'];
      if (id === 'p6') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'p7') { P1('1️⃣', 'NÃO EXISTE IMPOSTO SOBRE O PIX', '#5DFF8A', s0);
        st.ui = after('fat') ? card(<Cartao title="📊 O QUE CONTA" big="QUANTO VOCÊ FATURA" sub="NÃO COMO VOCÊ RECEBE" col={G} />, c.fat, 0.9)
          : after('rf') ? card(<Cartao title="🏛️ RECEITA FEDERAL" big="JÁ DESMENTIU" sub="NÃO EXISTE TAXA DO PIX" col={BLUE} />, c.rf, 0.9)
          : card(<Cartao title="💸 IMPOSTO SOBRE O PIX?" big="NÃO EXISTE" col={RED} x />, s0, 0.9);
        if (!after('rf')) st.stamp = big('FALSO!', s0 + 8, RED, 930);
        if (after('rf')) P1('🏛️', 'A RECEITA FEDERAL DESMENTIU', '#FFD84D', c.rf);
        if (after('fat')) { P1('📊', 'CONTA QUANTO VOCÊ FATURA', '#5DFF8A', c.fat); set('neide', {expr: 'surprised'}); } }
      if (id === 'p8') { P1('2️⃣', 'EM 2027 COMEÇA A CBS', '#FFD84D', s0);
        st.ui = after('ali') ? card(<Valor v="10,5%" sub="ALÍQUOTA DE REFERÊNCIA" col={RED} w={560} />, c.ali, 1.05)
          : card(<Cartao title="📅 2027" big="COMEÇA A CBS" sub="O NOVO IMPOSTO FEDERAL" col={BLUE} />, s0, 0.9);
        if (after('ali')) { P1('📈', 'ALÍQUOTA DE 10,5%', '#FF4D5A', c.ali); set('neide', {expr: 'shock', dy: hop(f, c.ali, 18)}); } }
      if (id === 'p9') { P1('3️⃣', 'QUEM FATURA POUCO FICA DE FORA', '#5DFF8A', s0);
        st.ui = after('cnpj') ? card(<R.Checklist items={['SEM CNPJ', 'SEM NOTA', 'ATÉ 2028']} n={3} />, c.cnpj, 0.85)
          : after('lim') ? card(<Valor v="ATÉ R$ 55 MIL" sub="POR ANO: NÃO PAGA CBS" w={600} />, c.lim, 1.0)
          : after('nano') ? card(<Cartao title="🐜 NANOEMPREENDEDOR" big="FICA DE FORA" sub="QUEM FATURA POUCO" col={G} />, c.nano, 0.9)
          : card(<Cartao title="🙋 POR CONTA PRÓPRIA" big="FATURA POUCO?" col={BLUE} />, s0, 0.9);
        if (after('nano')) { P1('🐜', 'É O NANOEMPREENDEDOR', '#5DFF8A', c.nano); set('neide', {expr: 'happy', dy: hop(f, c.nano, 18)}); }
        if (after('lim')) P1('💰', 'MENOS DE R$ 55 MIL POR ANO', '#5DFF8A', c.lim);
        if (after('cnpj')) P1('📄', 'SEM CNPJ E SEM NOTA ATÉ 2028', '#5DFF8A', c.cnpj); }
      if (id === 'p11') { P1('4️⃣', 'PASSOU DE R$ 55 MIL?', '#FF4D5A', s0);
        st.ui = after('guia') ? card(<Cartao title="📄 O IMPOSTO" big="GUIA FIXA" sub="TODO MÊS" col={G} />, c.guia, 0.9)
          : after('mei') ? card(<Valor v="MEI: R$ 110 MIL" sub="LIMITE POR ANO EM 2027" w={620} />, c.mei, 1.0)
          : card(<Cartao title="⚠️ PASSOU DE 55 MIL" big="VIRA CONTRIBUINTE" col={RED} />, s0, 0.9);
        if (after('saida')) { P1('🚪', 'MAS TEM SAÍDA', '#5DFF8A', c.saida); set('neide', {expr: 'surprised'}); }
        if (after('mei')) { P1('💼', 'O MEI SOBE PRA R$ 110 MIL', '#5DFF8A', c.mei); set('neide', {expr: 'happy', dy: hop(f, c.mei, 18)}); }
        if (after('guia')) P1('📄', 'GUIA FIXA TODO MÊS', '#5DFF8A', c.guia); }
      if (id === 'p12') { P1('🚨', 'ATENÇÃO!', '#FF4D5A', s0);
        st.ui = after('link') ? card(<Cartao title="🔗 LINK SUSPEITO" big="NÃO CLICA" sub="A RECEITA NÃO MANDA ISSO" col={RED} x />, c.link, 0.9)
          : card(<Golpe />, s0, 1.1);
        if (after('golpe')) { P1('🚫', 'É MENTIRA E PODE SER GOLPE', '#FF4D5A', c.golpe); if (!after('link')) st.stamp = big('GOLPE!', c.golpe, RED, 930); set('neide', {expr: 'shock', dy: hop(f, c.golpe, 22)}); }
        if (after('link')) P1('🙅', 'NÃO CLICA NO LINK', '#FF4D5A', c.link); }
      if (id === 'p14') st.cta('RECEBE NO CPF?', 'PIX E REFORMA', 'MANDA PRA QUEM TRABALHA POR CONTA', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="RECEBE NO CPF? 📲" sub="COMENTA AÍ" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^p(7|8|9|11|12|14)$/.test(id)} />;
};
