import React from 'react';
import {BENTO} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Valor} from './jprops';
import {NEIDE} from './Pix';
import {useStage, Render, Escritorio, Sala, Abs, Big, Cartao, CelMao, INK, RED, G, pop, hop,
  SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Faturou mais de 55 mil? E agora?" — parte 2 do Pix no CPF. A casa da Dona Neide, a obra da cliente e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
const SPECS = {neide: NEIDE, bento: BENTO};
const ORDER = ['neide', 'bento'];
export const STORY = new Set(Array.from({length: 14}, (_, i) => `m${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A';
const SY = 1100;

/* a guia fixa do MEI */
export const Guia: React.FC = () => (
  <svg width={560} height={400} viewBox="0 0 560 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={548} height={388} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 26 a20 20 0 0 1 20 -20 h508 a20 20 0 0 1 20 20 v66 H6 Z" fill={G} stroke={INK} strokeWidth={10} />
    <Tx x={280} y={66} s={38} fill="#fff">📄 GUIA DO MEI</Tx>
    <Tx x={40} y={160} s={32} anchor="start" fill="#7A6A5A">VALOR</Tx>
    <Tx x={520} y={160} s={44} anchor="end" fill={G}>FIXO</Tx>
    <Tx x={40} y={230} s={32} anchor="start" fill="#7A6A5A">TODO MÊS</Tx>
    <Tx x={520} y={230} s={44} anchor="end" fill={INK}>{'< R$ 100'}</Tx>
    {Array.from({length: 34}, (_, i) => <rect key={i} x={40 + i * 14} y={286} width={i % 3 ? 6 : 10} height={70} fill={INK} />)}
  </svg>
);
/* celular com o MEI aberto */
const MeiCel: React.FC = () => (
  <svg width={340} height={480} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#FFFDF5" />
    <rect x={24} y={48} width={332} height={86} rx={14} fill={BLUE} />
    <Tx x={190} y={104} s={34} fill="#fff">MEI</Tx>
    <circle cx={190} cy={220} r={58} fill={G} stroke={INK} strokeWidth={6} />
    <path d="M160 222 L182 244 L222 198" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    <Tx x={190} y={330} s={36} fill={INK}>CNPJ ABERTO</Tx>
    <Tx x={190} y={392} s={46} fill={G}>GRÁTIS</Tx>
    <Tx x={190} y={448} s={26} fill="#7A6A5A">PELO CELULAR</Tx>
  </svg>
);

export const MeiStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {neide: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'm1': case 'm14': {
      const loop = id === 'm14';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      on('neide', {x: 330, expr: 'surprised', look: 0.4, dy: loop ? hop(f, ini, 20) : 0}); st.focus = ['neide'];
      if (f >= ini) { P1('📈', 'PASSOU DOS R$ 55 MIL POR ANO', '#FFD84D', ini); st.ui = card(<Valor v="+ DE R$ 55 MIL 📈" sub="FATUROU NO ANO" col={BLUE} w={620} />, loop ? ini : -8, 1.05); }
      else P1('🔁', 'POR ISSO…', '#FFFFFF', s0);
      if (after('v')) { P1('😱', 'MAIS DE R$ 7 MIL PRO GOVERNO?', '#FF4D5A', c.v); st.ui = card(<Valor v="– R$ 7 MIL 😱" sub="PRO GOVERNO?" col={RED} w={580} />, c.v, 1.05);
        set('neide', {expr: 'shock', pose: SHOCK, dy: hop(f, c.v, 24)}); }
      break;
    }
    case 'm2': {
      on('neide', {x: 330, expr: 'happy', look: 0.4}); st.focus = ['neide'];
      P1('🧹', 'LEMBRA DA DONA NEIDE?', '#FFFFFF', s0);
      if (after('obra')) { P1('🏗️', 'FAXINA PÓS-OBRA', '#FFD84D', c.obra); st.ui = card(<Cartao title="🏗️ NOVO SERVIÇO" big="FAXINA PÓS-OBRA" col={BLUE} />, c.obra, 0.9); }
      if (after('exp')) { P1('🚀', 'O TRABALHO EXPLODIU', '#5DFF8A', c.exp); st.ui = card(<Valor v="EXPLODIU 🚀" sub="O TRABALHO" w={560} />, c.exp, 1.0); set('neide', {pose: CHEER, dy: hop(f, c.exp, 24)}); }
      break;
    }
    case 'm3': {
      on('neide', {x: 330, expr: 'happy', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['neide'];
      P1('💵', 'R$ 6 MIL POR MÊS', '#5DFF8A', s0); st.ui = card(<Valor v="R$ 6 MIL" sub="POR MÊS" w={560} />, s0, 1.0);
      if (after('ano')) { P1('📊', 'R$ 72 MIL POR ANO', '#FFD84D', c.ano); st.ui = card(<Valor v="R$ 72 MIL" sub="POR ANO" col={BLUE} w={560} />, c.ano, 1.05); }
      if (after('sus')) { P1('😨', 'E AÍ VEIO O SUSTO', '#FF4D5A', c.sus); set('neide', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.sus, 24)}); }
      break;
    }
    case 'm4': {
      on('neide', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['neide'];
      P1('⚖️', 'PASSOU DE R$ 55 MIL…', '#FF4D5A', s0);
      st.ui = card(<R.Scale tilt={Math.min(1, (f - s0) / 14)} left="LIMITE 55" right="NEIDE 72" />, s0, 1.3);
      if (after('contrib')) { P1('🧾', '…VIRA CONTRIBUINTE', '#FF4D5A', c.contrib); st.stamp = big('CONTRIBUINTE!', c.contrib, RED, SY); set('neide', {expr: 'shock', dy: hop(f, c.contrib, 20)}); }
      break;
    }
    case 'm5': {
      on('neide', {x: 330, expr: 'shock', pose: SHOCK, look: 0.4, dy: Math.abs(Math.sin(t * 9)) * 10}); st.focus = ['neide'];
      P1('🧮', 'ELA FEZ A CONTA', '#FFFFFF', s0);
      if (after('conta')) { P1('🧮', '10,5% DE R$ 72 MIL…', '#FFD84D', c.conta); st.ui = card(<Valor v="10,5% × R$ 72 MIL" sub="FEZ A CONTA" col={BLUE} w={620} />, c.conta, 1.0); }
      if (after('v')) { P1('💸', 'MAIS DE R$ 7.500 POR ANO', '#FF4D5A', c.v); st.ui = card(<Valor v="– R$ 7.560 💸" sub="POR ANO" col={RED} w={560} />, c.v, 1.05); st.stamp = big('7 MIL POR ANO!', c.v + 4, RED, SY); }
      break;
    }
    case 'm6': {
      on('neide', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['neide'];
      P1('🤔', 'MAS SERÁ QUE É ISSO MESMO?', '#FFD84D', s0);
      st.ui = <Abs x={540} y={640} s={pop(f, s0)}><Big txt="?" s={220} /></Abs>;
      break;
    }
    case 'm12': {
      on('neide', {x: 330, expr: 'happy', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['neide'];
      P1('📲', 'ABRIU O MEI NO CELULAR, DE GRAÇA', '#5DFF8A', s0); st.ui = card(<MeiCel />, s0, 1.0);
      if (after('v')) { P1('💪', 'MENOS DE R$ 1.200 POR ANO', '#5DFF8A', c.v); st.ui = card(<Valor v="< R$ 1.200 💪" sub="POR ANO, EM VEZ DE 7.500" w={620} />, c.v, 1.05);
        set('neide', {pose: CHEER, hold: undefined, dy: hop(f, c.v, 26)}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('neide', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'neide'];
      if (id === 'm7') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'm8') { P1('1️⃣', 'PASSOU DE 55 MIL? TEM SAÍDA', '#5DFF8A', s0);
        st.ui = after('folga') ? card(<R.Scale tilt={-Math.min(1, (f - c.folga) / 12)} left="MEI 110" right="NEIDE 72" />, c.folga, 1.3)
          : after('lim') ? card(<Valor v="R$ 110 MIL" sub="LIMITE DO MEI EM 2027" w={600} />, c.lim, 1.05)
          : after('mei') ? card(<Cartao title="🚪 A SAÍDA" big="O MEI" sub="MICROEMPREENDEDOR INDIVIDUAL" col={G} />, c.mei, 0.9)
          : card(<Cartao title="📈 PASSOU DE 55 MIL" big="TEM SAÍDA" col={BLUE} />, s0, 0.9);
        if (after('mei')) { P1('💼', 'O MEI', '#5DFF8A', c.mei); set('neide', {expr: 'surprised'}); }
        if (after('lim')) P1('📈', 'LIMITE SOBE PRA R$ 110 MIL', '#5DFF8A', c.lim);
        if (after('folga')) { P1('✅', 'OS 72 MIL CABEM COM FOLGA', '#5DFF8A', c.folga); set('neide', {expr: 'happy', dy: hop(f, c.folga, 18)}); } }
      if (id === 'm9') { P1('2️⃣', 'O MEI NÃO PAGA 10,5%', '#5DFF8A', s0);
        st.ui = after('igual') ? card(<Cartao title="FATURA 2 MIL OU 9 MIL" big="A GUIA É A MESMA" col={G} />, c.igual, 0.9)
          : after('guia') ? card(<Guia />, c.guia, 1.0)
          : card(<Cartao title="💸 10,5% DO FATURAMENTO?" big="NÃO PAGA" col={RED} x />, s0, 0.9);
        if (after('guia')) { P1('📄', 'GUIA FIXA: MENOS DE R$ 100', '#5DFF8A', c.guia); set('neide', {expr: 'happy', dy: hop(f, c.guia, 18)}); }
        if (after('igual')) P1('🟰', 'A GUIA É A MESMA', '#5DFF8A', c.igual); }
      if (id === 'm10') { P1('3️⃣', 'A GUIA NÃO É SÓ IMPOSTO', '#FFD84D', s0);
        const n = after('dir') ? Math.min(3, 1 + Math.floor((f - c.dir) / 30)) : 0;
        st.ui = after('dir') ? card(<R.Checklist items={['APOSENTADORIA', 'AUXÍLIO-DOENÇA', 'SALÁRIO-MATERNIDADE']} n={n} />, c.dir, 0.85)
          : after('inss') ? card(<Cartao title="🏛️ A GUIA CONTA" big="PRO INSS" col={BLUE} />, c.inss, 0.9)
          : card(<Guia />, s0, 0.9);
        if (after('inss')) P1('🏛️', 'CONTA PRO INSS', '#5DFF8A', c.inss);
        if (after('dir')) { P1('🛡️', 'DIREITOS DO INSS', '#5DFF8A', c.dir); set('neide', {expr: 'happy'}); } }
      if (id === 'm11') { P1('4️⃣', 'ESTOUROU O LIMITE DO MEI?', '#FF4D5A', s0);
        st.ui = after('anota') ? card(<Cartao title="📒 ENTÃO ANOTA" big="TUDO QUE RECEBE" col={G} />, c.anota, 0.9)
          : after('mais') ? card(<Cartao title="🚨 PASSOU DE 20%" big="VIRA MICROEMPRESA" sub="PAGA A DIFERENÇA DO ANO" col={RED} />, c.mais, 0.9)
          : after('c20') ? card(<Cartao title="⚠️ ATÉ 20% ACIMA" big="GUIA COMPLEMENTAR" col={ORANGE} />, c.c20, 0.9)
          : card(<Valor v="+ DE R$ 110 MIL?" sub="ESTOUROU O LIMITE" col={RED} w={600} />, s0, 1.0);
        if (after('c20')) P1('⚠️', 'ATÉ 20%: GUIA COMPLEMENTAR', '#FFD84D', c.c20);
        if (after('mais')) { P1('🚨', 'MAIS DE 20%: VIRA MICROEMPRESA', '#FF4D5A', c.mais); set('neide', {expr: 'shock', dy: hop(f, c.mais, 18)}); }
        if (after('anota')) { P1('📒', 'ANOTA TUDO QUE VOCÊ RECEBE', '#5DFF8A', c.anota); set('neide', {expr: 'smile'}); } }
      if (id === 'm13') st.cta('JÁ É MEI?', 'PASSOU DE 55 MIL', 'MANDA PRA QUEM TÁ CRESCENDO', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="JÁ É MEI? 💼" sub="COMENTA AÍ" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^m(8|9|1[013])$/.test(id)} />;
};
