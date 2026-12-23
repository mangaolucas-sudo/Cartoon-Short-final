import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Valor} from './jprops';
import {PixCel, Golpe} from './Pix';
import {useStage, Render, Escritorio, Sala, Bg, Piso, Abs, Big, Cartao, CelMao, INK, RED, G, W, r, pop, hop,
  SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Motorista de app vai pagar imposto no Pix?" — a rua com o carro do Júlio, a casa dele e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const JULIO: Spec = {skin: '#a8714c', hair: 'short', hairCol: '#1a100a', shirt: '#4A7A9A', pants: '#2b2b33', cap: '#2A2A30', seed: 221};
const SPECS = {julio: JULIO, bento: BENTO};
const ORDER = ['julio', 'bento'];
export const STORY = new Set(Array.from({length: 12}, (_, i) => `d${i + 1}`));
const BLUE = '#1E3A8A';
const SY = 1100;

/* carro de aplicativo visto de lado */
export const Carro: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <path d="M20 250 Q20 170 90 160 L180 150 Q250 70 330 66 H470 Q540 70 600 150 L660 160 Q720 170 720 250 V290 H20 Z" fill="#D8D2C8" />
    <path d="M200 150 Q260 92 330 90 H390 V150 Z" fill="#9ED4F0" strokeWidth={7} />
    <path d="M410 90 H470 Q525 94 570 150 H410 Z" fill="#9ED4F0" strokeWidth={7} />
    <path d="M400 150 V280" fill="none" strokeWidth={6} />
    <rect x={250} y={180} width={60} height={14} rx={7} fill="#8A847A" strokeWidth={5} />
    <rect x={450} y={180} width={60} height={14} rx={7} fill="#8A847A" strokeWidth={5} />
    <rect x={690} y={190} width={34} height={26} rx={6} fill="#FFD84D" strokeWidth={5} />
    <rect x={16} y={190} width={30} height={26} rx={6} fill="#E0443A" strokeWidth={5} />
    <rect x={430} y={104} width={70} height={36} rx={8} fill="#FFFDF5" strokeWidth={5} />
    <text x={465} y={132} fontSize={26} textAnchor="middle" stroke="none">📍</text>
    {[170, 570].map((cx) => <g key={cx}><circle cx={cx} cy={290} r={64} fill="#2A2A30" /><circle cx={cx} cy={290} r={26} fill="#C9C2B8" strokeWidth={6} /></g>)}
  </g>
);
/* rua da cidade com o carro estacionado */
export const Rua: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1300} fill="#BFE6F7" />
    {W(3, (i) => <ellipse key={i} cx={((t * 14 + i * 450) % 1400) - 150} cy={140 + i * 70} rx={110} ry={38} fill="#fff" />)}
    <g stroke={INK} strokeWidth={8}>
      {W(6, (i) => { const h = 520 + r(i + 3) * 360, x0 = -60 + i * 210;
        return <g key={i}><rect x={x0} y={1150 - h} width={200} height={h} fill={['#E8C9A0', '#C9D6E0', '#E8B4A0', '#D6E0C0'][i % 4]} />
          {W(Math.floor(h / 130), (k) => <g key={k}><rect x={x0 + 30} y={1150 - h + 40 + k * 130} width={50} height={70} fill="#8FC7E8" strokeWidth={5} />
            <rect x={x0 + 120} y={1150 - h + 40 + k * 130} width={50} height={70} fill="#8FC7E8" strokeWidth={5} /></g>)}</g>; })}
    </g>
    <rect x={-60} y={1150} width={1200} height={150} fill="#C9C2B8" stroke={INK} strokeWidth={8} />
    <rect x={-60} y={1300} width={1200} height={620} fill="#4A4A52" />
    {W(6, (i) => <rect key={i} x={-40 + i * 220} y={1700} width={120} height={18} fill="#FFD84D" />)}
    <Carro x={430} y={1170} s={0.95} />
  </Bg>
);
/* app de corrida no celular */
const AppCel: React.FC = () => (
  <svg width={340} height={480} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#E8EEF2" />
    <path d="M24 200 Q120 150 190 220 T356 210" fill="none" stroke="#B8C4CC" strokeWidth={30} />
    <path d="M70 330 Q150 250 220 280 T310 150" fill="none" stroke="#1E5BD8" strokeWidth={10} strokeLinecap="round" strokeDasharray="2 18" />
    <text x={310} y={150} fontSize={50} textAnchor="middle">📍</text>
    <text x={70} y={350} fontSize={50} textAnchor="middle">🚗</text>
    <rect x={44} y={370} width={292} height={100} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
    <Tx x={190} y={408} s={24} fill="#7A6A5A">CORRIDA FINALIZADA</Tx>
    <Tx x={190} y={452} s={38} fill={G}>R$ 32,50</Tx>
  </svg>
);

export const MotoristaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {julio: [300], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Rua t={t} />;
  switch (id) {
    case 'd1': case 'd12': {
      const loop = id === 'd12';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      on('julio', {x: 260, expr: 'smile', pose: PHONE, hold: <CelMao />, look: 0.4, dy: loop ? hop(f, ini, 20) : 0}); st.focus = ['julio'];
      if (f >= ini) { P1('🚗', '10 HORAS POR DIA NO APLICATIVO', '#FFD84D', ini); st.ui = card(<AppCel />, loop ? ini : -8, 1.0); }
      else P1('🔁', 'POR ISSO…', '#FFFFFF', s0);
      if (after('gov')) { P1('😱', '10% DE TUDO PRO GOVERNO?', '#FF4D5A', c.gov); st.ui = card(<Valor v="– 10% DE TUDO 😱" sub="PRO GOVERNO?" col={RED} w={600} />, c.gov, 1.05);
        set('julio', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.gov, 24)}); }
      break;
    }
    case 'd2': {
      on('julio', {x: 260, expr: 'smile', look: 0.4}); st.focus = ['julio'];
      P1('👋', 'ESSE É O JÚLIO, MOTORISTA DE APP', '#FFFFFF', s0);
      if (after('mes')) { P1('💵', 'UNS R$ 7 MIL POR MÊS', '#5DFF8A', c.mes); st.ui = card(<Valor v="R$ 7 MIL" sub="POR MÊS" w={560} />, c.mes, 1.0); }
      if (after('pix')) { P1('📲', 'TUDO NO PIX', '#5DFF8A', c.pix); st.ui = card(<PixCel v="R$ 32,50" de="CORRIDA" />, c.pix, 1.0); set('julio', {pose: PHONE, hold: <CelMao />}); }
      if (after('ano')) { P1('📊', 'R$ 84 MIL POR ANO', '#FFD84D', c.ano); st.ui = card(<Valor v="R$ 84 MIL" sub="POR ANO" col={BLUE} w={560} />, c.ano, 1.05); set('julio', {pose: undefined, hold: undefined}); }
      break;
    }
    case 'd3': {
      bg = <Sala t={t} />;
      on('julio', {x: 330, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['julio'];
      P1('📱', 'ELE VIU O VÍDEO DA DONA NEIDE', '#FFFFFF', s0);
      st.ui = after('v') ? card(<Valor v="– R$ 8.820 😱" sub="POR ANO" col={RED} w={560} />, c.v, 1.05)
        : after('conta') ? card(<Valor v="10,5% × R$ 84 MIL" sub="FEZ A CONTA" col={BLUE} w={620} />, c.conta, 1.0)
        : after('fora') ? card(<R.Scale tilt={Math.min(1, (f - c.fora) / 14)} left="LIMITE 55" right="JÚLIO 84" />, c.fora, 1.3)
        : after('cbs') ? card(<Cartao title="📱 NO VÍDEO DA NEIDE" big="+ DE 55 MIL = CBS" col={RED} />, c.cbs, 0.9)
        : null;
      if (after('cbs')) P1('🧾', 'MAIS DE 55 MIL PAGA CBS', '#FF4D5A', c.cbs);
      if (after('fora')) { P1('😨', 'ESTOU FORA DO LIMITE?', '#FF4D5A', c.fora); set('julio', {expr: 'worried', pose: undefined, hold: undefined}); }
      if (after('conta')) P1('🧮', '10,5% DE R$ 84 MIL…', '#FFD84D', c.conta);
      if (after('v')) { P1('💸', 'QUASE R$ 9 MIL POR ANO', '#FF4D5A', c.v); st.stamp = big('QUASE 9 MIL!', c.v + 4, RED, SY);
        set('julio', {expr: 'shock', pose: SHOCK, dy: Math.abs(Math.sin(t * 9)) * 10}); }
      break;
    }
    case 'd4': {
      bg = <Sala t={t} />;
      on('julio', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['julio'];
      P1('🤔', 'MAS É ISSO MESMO?', '#FFD84D', s0);
      st.ui = <Abs x={540} y={640} s={pop(f, s0)}><Big txt="?" s={220} /></Abs>;
      break;
    }
    case 'd10': {
      on('julio', {x: 260, expr: 'happy', pose: CHEER, look: 0.4, dy: hop(f, s0 + 10, 26)}); st.focus = ['julio'];
      P1('😮‍💨', 'O JÚLIO RESPIROU ALIVIADO', '#5DFF8A', s0);
      if (after('v')) { P1('💪', 'OS R$ 9 MIL NO BOLSO', '#5DFF8A', c.v); st.ui = card(<Valor v="R$ 9 MIL 💪" sub="CONTINUAM NO BOLSO" w={560} />, c.v, 1.05); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('julio', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'julio'];
      if (id === 'd5') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'd6') { P1('1️⃣', 'MOTORISTA DE APP TEM REGRA ESPECIAL', '#5DFF8A', s0);
        const n = after('gas') ? Math.min(3, 1 + Math.floor((f - c.gas) / 25)) : 0;
        st.ui = after('gas') ? card(<R.Checklist items={['GASOLINA', 'CARRO', 'MANUTENÇÃO']} n={n} />, c.gas, 0.85)
          : after('p25') ? card(<Valor v="SÓ 25%" sub="DO QUE RECEBE CONTA PRO LIMITE" w={620} />, c.p25, 1.05)
          : card(<Cartao title="🚗 MOTORISTA DE APP" big="REGRA ESPECIAL" col={BLUE} />, s0, 0.9);
        if (after('p25')) { P1('✂️', 'SÓ 25% CONTA PRO LIMITE', '#5DFF8A', c.p25); set('julio', {expr: 'surprised', dy: hop(f, c.p25, 18)}); }
        if (after('gas')) P1('⛽', 'O RESTO VAI PRO CARRO', '#FFD84D', c.gas); }
      if (id === 'd7') { P1('2️⃣', 'A CONTA DO JÚLIO', '#FFD84D', s0);
        st.ui = after('nano') ? card(<R.Scale tilt={-Math.min(1, (f - c.nano) / 12)} left="LIMITE 55" right="JÚLIO 21" />, c.nano, 1.3)
          : after('c') ? card(<Valor v="25% × 84 MIL = 21 MIL" sub="O QUE CONTA" col={BLUE} w={640} />, c.c, 1.0)
          : card(<Valor v="R$ 84 MIL" sub="O JÚLIO RECEBE POR ANO" col={BLUE} w={560} />, s0, 1.0);
        if (after('c')) P1('🧮', 'DÁ R$ 21 MIL', '#5DFF8A', c.c);
        if (after('nano')) { P1('✅', 'NÃO PAGA CBS', '#5DFF8A', c.nano); st.stamp = big('TÁ FORA!', c.nano, G, SY); set('julio', {expr: 'happy', pose: CHEER, dy: hop(f, c.nano, 22)}); } }
      if (id === 'd8') { P1('3️⃣', 'NA PRÁTICA…', '#FFD84D', s0);
        st.ui = after('cnpj') ? card(<R.Checklist items={['SEM CNPJ', 'SEM NOTA', 'ATÉ 2028']} n={3} />, c.cnpj, 0.85)
          : after('mes') ? card(<Valor v="+ DE R$ 18 MIL" sub="POR MÊS" w={560} />, c.mes, 1.05)
          : after('v') ? card(<Valor v="ATÉ R$ 220 MIL" sub="POR ANO, FORA DA CBS" w={620} />, c.v, 1.05)
          : card(<Cartao title="🚗 O MOTORISTA PODE" big="RECEBER MUITO MAIS" col={G} />, s0, 0.9);
        if (after('v')) { P1('💰', 'ATÉ UNS R$ 220 MIL POR ANO', '#5DFF8A', c.v); set('julio', {expr: 'happy', dy: hop(f, c.v, 18)}); }
        if (after('mes')) P1('📅', 'MAIS DE R$ 18 MIL POR MÊS', '#5DFF8A', c.mes);
        if (after('cnpj')) P1('📄', 'SEM CNPJ E SEM NOTA ATÉ 2028', '#5DFF8A', c.cnpj); }
      if (id === 'd9') { P1('4️⃣', 'ATENÇÃO!', '#FF4D5A', s0);
        st.ui = after('msg') ? card(<Golpe />, c.msg, 1.1)
          : after('ir') ? card(<Cartao title="📄 IMPOSTO DE RENDA" big="CONTINUA IGUAL" col={BLUE} />, c.ir, 0.9)
          : card(<Cartao title="⚠️ ISSO É SOBRE" big="O IMPOSTO NOVO" sub="A CBS" col={BLUE} />, s0, 0.9);
        if (after('ir')) P1('📄', 'O IMPOSTO DE RENDA NÃO MUDA', '#FFD84D', c.ir);
        if (after('msg')) P1('🚨', 'COBRANDO IMPOSTO DO PIX?', '#FF4D5A', c.msg);
        if (after('golpe')) { P1('🚫', 'É GOLPE!', '#FF4D5A', c.golpe); set('julio', {expr: 'shock', dy: hop(f, c.golpe, 22)}); } }
      if (id === 'd11') st.cta('RODA EM APP?', 'MOTORISTA E A REFORMA', 'MANDA PRO MOTORISTA QUE VOCÊ CONHECE', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="RODA EM APP? 🚗" sub="COMENTA AÍ" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^d(6|7|8|9|11)$/.test(id)} />;
};
