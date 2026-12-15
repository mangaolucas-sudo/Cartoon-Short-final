import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Sala, Bg, Piso, Abs, Big, Balao, Cartao, CelMao, INK, RED, G, W, pop, hop,
  SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "O banco ligou… só que não era o banco" — loja fantasma + falsa central.
   A casa do Seu Tonico, o esconderijo do golpista e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const TONICO: Spec = {skin: '#e3b08a', hair: 'grey', hairCol: '#d8d4cc', shirt: '#8A6A4A', emblem: '#E8D7B0', pants: '#5A4A3A', seed: 241};
export const GOLPISTA: Spec = {skin: '#c9a07a', hair: 'short', hairCol: '#1a100a', shirt: '#2A2A30', emblem: '#55555E', pants: '#1E1E24', cap: '#1E1E24', seed: 231};
const SPECS = {tonico: TONICO, golpista: GOLPISTA, bento: BENTO};
const ORDER = ['golpista', 'tonico', 'bento'];
export const STORY = new Set(Array.from({length: 15}, (_, i) => `g${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A';
const SY = 1100;
const TYPE: {L: [number, number]; R: [number, number]} = {L: [40, -80], R: [40, -80]};

/* esconderijo escuro do golpista */
const Esconderijo: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#454A63" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={640} y={300} width={340} height={260} rx={8} fill="#1A1C26" />
      <path d="M640 430 H980 M810 300 V560" stroke="#3A3D4E" strokeWidth={6} />
      <rect x={80} y={380} width={220} height={300} fill="#3A3D4E" />
      <path d="M100 420 H280 M100 470 H260 M100 520 H280" stroke="#55596E" strokeWidth={10} />
    </g>
    <path d="M190 0 V170" stroke={INK} strokeWidth={6} />
    <path d="M130 170 H250 L220 220 H160 Z" fill="#E8B94A" stroke={INK} strokeWidth={7} />
    <path d="M160 220 L40 900 H340 L220 220 Z" fill="#FFE9A0" opacity={0.12 + Math.sin(t * 3) * 0.02} />
    <g stroke={INK} strokeWidth={9}>
      <rect x={-60} y={1180} width={1200} height={40} fill="#5A4A3A" />
      <rect x={-60} y={1220} width={1200} height={180} fill="#4A3A2E" />
    </g>
    <Piso y={1400} a="#3A3A44" b="#33333C" />
  </Bg>
);
/* notebook do golpista com o que aparece na tela */
const Notebook: React.FC<{tela: 'loja' | 'dados' | 'compra'}> = ({tela}) => (
  <svg width={620} height={450} viewBox="0 0 620 450" style={{overflow: 'visible'}}>
    <rect x={40} y={6} width={540} height={360} rx={20} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={62} y={28} width={496} height={316} rx={8} fill="#FFFDF5" />
    <path d="M6 380 H614 L580 440 H40 Z" fill="#8A8A90" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {tela === 'loja' && <g>
      <rect x={62} y={28} width={496} height={64} rx={8} fill={RED} />
      <Tx x={310} y={72} s={34} fill="#fff">🔥 MEGA OFERTA DE NATAL</Tx>
      <text x={170} y={230} fontSize={110} textAnchor="middle">🍟</text>
      <Tx x={410} y={150} s={30} fill="#7A6A5A">AIR FRYER</Tx>
      <Tx x={410} y={196} s={30} fill="#7A6A5A" >DE R$ 600</Tx>
      <path d="M340 186 H480" stroke={RED} strokeWidth={5} />
      <Tx x={410} y={260} s={62} fill={G}>R$ 99</Tx>
      <rect x={300} y={286} width={220} height={44} rx={12} fill={G} stroke={INK} strokeWidth={4} />
      <Tx x={410} y={318} s={26} fill="#fff">COMPRAR</Tx>
    </g>}
    {tela === 'dados' && <g>
      <rect x={62} y={28} width={496} height={64} rx={8} fill="#1E1E24" />
      <Tx x={310} y={72} s={32} fill="#5DFF8A">💳 DADOS CAPTURADOS</Tx>
      <Tx x={90} y={150} s={30} anchor="start" fill={INK}>NOME: ANTÔNIO</Tx>
      <Tx x={90} y={205} s={30} anchor="start" fill={INK}>CARTÃO: •••• 4821</Tx>
      <Tx x={90} y={260} s={30} anchor="start" fill={INK}>VALIDADE: ••/••</Tx>
      <Tx x={90} y={315} s={30} anchor="start" fill={INK}>TELEFONE: ✅</Tx>
    </g>}
    {tela === 'compra' && <g>
      <rect x={62} y={28} width={496} height={64} rx={8} fill={BLUE} />
      <Tx x={310} y={72} s={32} fill="#fff">📱 LOJA DE ELETRÔNICOS</Tx>
      <Tx x={310} y={150} s={30} fill="#7A6A5A">CÓDIGO: ••••••</Tx>
      <circle cx={310} cy={215} r={38} fill={G} stroke={INK} strokeWidth={5} />
      <path d="M292 216 L305 229 L330 200" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <Tx x={310} y={295} s={34} fill={G}>COMPRA APROVADA</Tx>
      <Tx x={310} y={334} s={30} fill={INK}>CELULAR · R$ 9.800</Tx>
    </g>}
  </svg>
);
/* chamada da "central" */
export const Chamada: React.FC<{t: number}> = ({t}) => (
  <svg width={340} height={480} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#1E1E24" />
    <Tx x={190} y={120} s={28} fill="#C8C0B0">CHAMADA RECEBIDA</Tx>
    <circle cx={190} cy={220} r={64} fill={BLUE} stroke="#fff" strokeWidth={5} />
    <text x={190} y={244} fontSize={66} textAnchor="middle">🏦</text>
    <Tx x={190} y={336} s={40} fill="#fff">CENTRAL</Tx>
    <Tx x={190} y={376} s={26} fill="#C8C0B0">DO SEU BANCO</Tx>
    {[100, 280].map((x, i) => <g key={x}><circle cx={x} cy={440} r={38} fill={i ? '#2c9877' : '#E0443A'} stroke="#fff" strokeWidth={4} />
      <text x={x} y={458} fontSize={42} textAnchor="middle" transform={i ? `rotate(${Math.sin(t * 22) * 12} ${x} 440)` : undefined}>📞</text></g>)}
  </svg>
);
/* SMS com o código */
const Sms: React.FC = () => (
  <svg width={340} height={480} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#ECE5DA" />
    <Tx x={190} y={100} s={28} fill="#7A6A5A">SMS · AGORA</Tx>
    <rect x={44} y={140} width={292} height={220} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
    <Tx x={190} y={190} s={26} fill="#7A6A5A" max={260}>SEU CÓDIGO É</Tx>
    <Tx x={190} y={260} s={60} fill={INK}>482 913</Tx>
    <Tx x={190} y={320} s={22} fill={RED} max={260}>NÃO COMPARTILHE</Tx>
  </svg>
);
/* cartão de crédito com o pagamento */
const Pago: React.FC = () => (
  <svg width={560} height={340} viewBox="0 0 560 340" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={548} height={328} rx={30} fill={BLUE} stroke={INK} strokeWidth={10} />
    <rect x={50} y={70} width={80} height={60} rx={10} fill="#E8B94A" stroke={INK} strokeWidth={5} />
    <Tx x={50} y={200} s={40} anchor="start" fill="#fff">•••• •••• •••• 4821</Tx>
    <rect x={300} y={240} width={220} height={70} rx={16} fill={G} stroke={INK} strokeWidth={5} />
    <Tx x={410} y={288} s={34} fill="#fff">PAGO ✅</Tx>
  </svg>
);

export const GolpeStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {tonico: [330], golpista: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'g1': case 'g15': {
      const loop = id === 'g15';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      on('tonico', {x: 330, expr: 'happy', look: 0.4, dy: loop ? hop(f, ini, 20) : 0}); st.focus = ['tonico'];
      if (f >= ini) { P1('🍟', 'COMPROU UMA AIR FRYER DE R$ 99', '#5DFF8A', ini); st.ui = card(<Notebook tela="loja" />, loop ? ini : -8, 0.95); }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('lig')) { P1('📞', '3 DIAS DEPOIS, O BANCO LIGOU', '#FFD84D', c.lig); st.ui = card(<Chamada t={t} />, c.lig, 1.0);
        set('tonico', {expr: 'surprised', pose: PHONE, hold: <CelMao buzz t={t} />}); }
      if (after('nao')) { P1('🚨', 'SÓ QUE NÃO ERA O BANCO', '#FF4D5A', c.nao); st.stamp = big('GOLPE!', c.nao, RED, SY);
        set('tonico', {expr: 'shock', dy: hop(f, c.nao, 22)}); }
      break;
    }
    case 'g2': {
      on('tonico', {x: 330, expr: 'smile', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['tonico'];
      P1('👴', 'O SEU TONICO É APOSENTADO', '#FFFFFF', s0);
      if (after('anun')) { P1('📱', 'VIU UM ANÚNCIO NO CELULAR', '#FFD84D', c.anun); st.ui = card(<Notebook tela="loja" />, c.anun, 0.9); }
      if (after('preco')) { P1('🤑', 'DE R$ 600 POR R$ 99', '#5DFF8A', c.preco); set('tonico', {expr: 'happy', dy: hop(f, c.preco, 18)}); }
      if (after('paga')) { P1('💳', 'PAGOU NO CARTÃO', '#FFD84D', c.paga); st.ui = card(<Pago />, c.paga, 0.95); set('tonico', {pose: undefined, hold: undefined}); }
      break;
    }
    case 'g3': {
      on('tonico', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['tonico'];
      P1('📦', 'A AIR FRYER NUNCA CHEGOU', '#FF4D5A', s0);
      st.ui = card(<Cartao title="📦 A ENTREGA" big="NUNCA CHEGOU" col={RED} x />, s0, 0.9);
      if (after('tel')) { P1('📞', 'AÍ O TELEFONE TOCOU', '#FFD84D', c.tel); st.ui = card(<Chamada t={t} />, c.tel, 1.0);
        set('tonico', {expr: 'surprised', pose: PHONE, hold: <CelMao buzz t={t} />, dy: hop(f, c.tel, 18)}); }
      break;
    }
    case 'g4': case 'g5': {
      bg = <Esconderijo t={t} />;
      on('golpista', {x: 330, expr: 'smug', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['golpista'];
      if (id === 'g4') {
        P1('🦹', 'DO OUTRO LADO, O GOLPISTA', '#FF4D5A', s0);
        const fala = after('foi') ? 'FOI O SENHOR?' : after('compra') ? 'COMPRA DE R$ 9.800!' : 'AQUI É DA CENTRAL!';
        const at = after('foi') ? c.foi : after('compra') ? c.compra : s0 + 6;
        st.ui = <Abs x={560} y={640} s={pop(f, at) * 1.2}><Balao txt={fala} /></Abs>;
        if (after('compra')) P1('🎭', '"DETECTAMOS UMA COMPRA"', '#FF4D5A', c.compra);
        if (after('nao')) { P1('😱', 'O SEU TONICO: "NÃO!"', '#FFD84D', c.nao); st.stamp = big('NÃO FUI EU!', c.nao, '#1E3A8A', SY); }
      } else {
        P1('🎣', 'AGORA VEM A ISCA', '#FF4D5A', s0);
        st.ui = after('cod') ? card(<Sms />, c.cod + 20, 1.0) : <Abs x={560} y={640} s={pop(f, s0) * 1.2}><Balao txt="ME FALA O CÓDIGO!" col={RED} /></Abs>;
        if (after('cod') && f < c.cod + 20) st.ui = <Abs x={560} y={640} s={1.2}><Balao txt="ME FALA O CÓDIGO!" col={RED} /></Abs>;
        if (after('cod')) P1('🔢', 'ME FALA O CÓDIGO DO SMS', '#FF4D5A', c.cod);
      }
      break;
    }
    case 'g6': {
      const casa = after('fat');
      if (!casa) {
        bg = <Esconderijo t={t} />;
        on('golpista', {x: 330, expr: 'smug', pose: TYPE, look: 0.4}); st.focus = ['golpista'];
        P1('⌨️', 'O GOLPISTA DIGITOU O CÓDIGO…', '#FF4D5A', s0);
        st.ui = card(<Notebook tela={after('apr') ? 'compra' : 'dados'} />, after('apr') ? c.apr : s0, 0.95);
        if (after('apr')) { P1('✅', '…E A COMPRA FOI APROVADA', '#FF4D5A', c.apr); set('golpista', {expr: 'happy', pose: CHEER, dy: hop(f, c.apr, 22)}); }
      } else {
        on('tonico', {x: 330, expr: 'shock', pose: SHOCK, look: 0.4, dy: Math.abs(Math.sin(t * 9)) * 10}); st.focus = ['tonico'];
        P1('💸', 'R$ 9.800 NA FATURA', '#FF4D5A', c.fat); st.ui = card(<Valor v="R$ 9.800 😱" sub="NA FATURA" col={RED} w={560} />, c.fat, 1.05);
        st.stamp = big('R$ 9.800!', c.fat + 4, RED, SY);
      }
      break;
    }
    case 'g7': {
      on('tonico', {x: 330, expr: 'sad', look: 0.4}); st.focus = ['tonico'];
      P1('😞', 'ACHOU QUE TINHA PERDIDO TUDO', '#FFFFFF', s0);
      if (after('paga')) { P1('🤔', 'ELE TEM QUE PAGAR?', '#FFD84D', c.paga); st.ui = <Abs x={540} y={640} s={pop(f, c.paga)}><Big txt="?" s={220} /></Abs>; set('tonico', {expr: 'worried'}); }
      break;
    }
    case 'g9': {
      bg = <Esconderijo t={t} />;
      on('golpista', {x: 330, expr: 'smug', pose: TYPE, look: 0.4}); st.focus = ['golpista'];
      P1('1️⃣', 'A LOJA ERA A ISCA', '#FF4D5A', s0);
      st.ui = card(<Notebook tela={after('dados') ? 'dados' : 'loja'} />, after('dados') ? c.dados : s0, 0.95);
      if (after('isca')) st.stamp = big('LOJA FALSA!', c.isca, RED, SY);
      if (after('dados')) { P1('💳', 'O PREÇO BAIXO ERA PRA ROUBAR OS DADOS', '#FF4D5A', c.dados); set('golpista', {expr: 'happy'}); }
      break;
    }
    case 'g13': {
      on('tonico', {x: 330, expr: 'happy', look: 0.4}); st.focus = ['tonico'];
      P1('📢', 'CONTESTOU E RECLAMOU NO PROCON', '#5DFF8A', s0);
      st.ui = card(<Cartao title="📢 O SEU TONICO" big="CONTESTOU" sub="E RECLAMOU NO PROCON" col={G} />, s0, 0.9);
      if (after('est')) { P1('✅', 'O BANCO ESTORNOU OS R$ 9.800', '#5DFF8A', c.est); st.ui = card(<Valor v="+ R$ 9.800 ✅" sub="ESTORNADO" w={560} />, c.est, 1.05);
        set('tonico', {pose: CHEER, dy: hop(f, c.est, 26)}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('tonico', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'tonico'];
      if (id === 'g8') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'g10') { P1('2️⃣', 'BANCO NUNCA LIGA PEDINDO CÓDIGO', '#FF4D5A', s0);
        st.ui = after('desl') ? card(<Cartao title="📞 DESLIGA" big="E LIGA VOCÊ" sub="NO NÚMERO ATRÁS DO CARTÃO" col={G} />, c.desl, 0.9)
          : card(<Cartao title="🏦 O BANCO NUNCA PEDE" big="CÓDIGO OU SENHA" sub="NEM PRA INSTALAR APLICATIVO" col={RED} x />, s0, 0.9);
        if (after('desl')) { P1('📞', 'DESLIGA E LIGA VOCÊ', '#5DFF8A', c.desl); set('tonico', {expr: 'surprised'}); } }
      if (id === 'g11') { P1('3️⃣', 'CAIU NO GOLPE? FAZ ISSO NA HORA', '#FFD84D', s0);
        const n = after('bo') ? 3 : after('cont') ? 2 : after('blq') ? 1 : 0;
        st.ui = card(<R.Checklist items={['BLOQUEIA O CARTÃO', 'CONTESTA NO APP', 'BOLETIM DE OCORRÊNCIA']} n={n} />, s0, 0.85); }
      if (id === 'g12') { P1('4️⃣', 'O BANCO TEM QUE DEVOLVER?', '#FFD84D', s0);
        st.ui = after('apos') ? card(<R.Scale tilt={Math.min(1, (f - c.apos) / 14)} left="GASTA 500" right="COMPRA 9.800" />, c.apos, 1.3)
          : after('stj') ? card(<Cartao title="⚖️ O STJ JÁ DECIDIU" big="FORA DO PERFIL?" sub="O BANCO TINHA QUE BARRAR" col={BLUE} />, c.stj, 0.9)
          : card(<Cartao title="⚖️ O BANCO DEVOLVE?" big="NÃO É AUTOMÁTICO" col={ORANGE} />, after('auto') ? c.auto : s0, 0.9);
        if (after('stj')) P1('⚖️', 'O STJ JÁ DECIDIU', '#FFD84D', c.stj);
        if (after('apos')) P1('👴', 'NUNCA GASTOU MAIS DE R$ 500', '#FFD84D', c.apos);
        if (after('fora')) { P1('🚫', 'ISSO É FORA DO PERFIL', '#5DFF8A', c.fora); st.stamp = big('FORA DO PERFIL!', c.fora, G, SY); set('tonico', {expr: 'happy', dy: hop(f, c.fora, 20)}); } }
      if (id === 'g14') st.cta('JÁ LIGARAM PRA VOCÊ?', 'GOLPE DA FALSA CENTRAL', 'MANDA PRA SUA MÃE', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="JÁ TE LIGARAM? 📞" sub="COMENTA AÍ" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^g(1[0-24]|8)$/.test(id)} />;
};
