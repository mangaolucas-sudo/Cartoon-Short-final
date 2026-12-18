import React from 'react';
import {Img, staticFile} from 'remotion';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Valor} from './jprops';
import {PixCel} from './Pix';
import {Metade} from './Cnpj';
import {useStage, Render, Escritorio, Sala, Bg, Abs, Big, Balao, Cartao, CelMao, INK, RED, G, W, r, pop, hop,
  SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Motoboy: R$ 4.800 no Pix vira imposto em 2027?" — a rua com a moto do Rafa, a casa dele e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const RAFA: Spec = {skin: '#c08a5e', hair: 'short', hairCol: '#2a1a10', shirt: '#E8782A', pants: '#2b2b33', cap: '#C8362E', seed: 317};
const SPECS = {rafa: RAFA, bento: BENTO};
const ORDER = ['rafa', 'bento'];
export const STORY = new Set(Array.from({length: 12}, (_, i) => `m${i + 1}`));
const BLUE = '#1E3A8A';
const SY = 1100;

/* moto de entrega vista de lado, com a caixa térmica */
export const Moto: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <rect x={40} y={20} width={190} height={160} rx={18} fill="#E0443A" />
    <rect x={70} y={70} width={130} height={50} rx={10} fill="#FFFDF5" strokeWidth={6} />
    <text x={135} y={108} fontSize={34} textAnchor="middle" stroke="none">🍔</text>
    <path d="M60 180 H260 L300 250 H440 L470 170 H520 L500 260 Q480 300 420 300 H200 Q120 300 90 250 Z" fill="#2C4E9A" />
    <path d="M470 170 L450 80 H500" fill="none" strokeWidth={11} strokeLinecap="round" />
    <rect x={180} y={160} width={150} height={34} rx={16} fill="#2A2A30" />
    <circle cx={520} cy={190} r={20} fill="#FFD84D" strokeWidth={6} />
    {[130, 470].map((cx) => <g key={cx}><circle cx={cx} cy={300} r={70} fill="#2A2A30" /><circle cx={cx} cy={300} r={28} fill="#C9C2B8" strokeWidth={6} /></g>)}
  </g>
);
export const RuaMoto: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1300} fill="#BFE6F7" />
    {W(3, (i) => <ellipse key={i} cx={((t * 14 + i * 450) % 1400) - 150} cy={140 + i * 70} rx={110} ry={38} fill="#fff" />)}
    <g stroke={INK} strokeWidth={8}>
      {W(6, (i) => { const h = 520 + r(i + 7) * 360, x0 = -60 + i * 210;
        return <g key={i}><rect x={x0} y={1150 - h} width={200} height={h} fill={['#E8C9A0', '#C9D6E0', '#E8B4A0', '#D6E0C0'][i % 4]} />
          {W(Math.floor(h / 130), (k) => <g key={k}><rect x={x0 + 30} y={1150 - h + 40 + k * 130} width={50} height={70} fill="#8FC7E8" strokeWidth={5} />
            <rect x={x0 + 120} y={1150 - h + 40 + k * 130} width={50} height={70} fill="#8FC7E8" strokeWidth={5} /></g>)}</g>; })}
    </g>
    <rect x={-60} y={1150} width={1200} height={150} fill="#C9C2B8" stroke={INK} strokeWidth={8} />
    <rect x={-60} y={1300} width={1200} height={620} fill="#4A4A52" />
    {W(6, (i) => <rect key={i} x={-40 + i * 220} y={1700} width={120} height={18} fill="#FFD84D" />)}
    <Moto x={500} y={1080} s={0.95} />
  </Bg>
);
/* três dias de entrega riscados no calendário */
const Dias: React.FC = () => (
  <svg width={600} height={300} viewBox="0 0 600 300" style={{overflow: 'visible'}}>
    {W(3, (i) => <g key={i}><rect x={10 + i * 200} y={10} width={180} height={280} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
      <rect x={10 + i * 200} y={10} width={180} height={70} rx={22} fill={RED} stroke={INK} strokeWidth={9} />
      <Tx x={100 + i * 200} y={62} s={32} fill="#fff">DIA {i + 1}</Tx>
      <text x={100 + i * 200} y={200} fontSize={80} textAnchor="middle">🏍️</text>
      <path d={`M${40 + i * 200} 110 L${160 + i * 200} 260 M${160 + i * 200} 110 L${40 + i * 200} 260`} stroke={RED} strokeWidth={14} strokeLinecap="round" /></g>)}
  </svg>
);
/* moto, bike ou carro */
const Modos: React.FC = () => (
  <svg width={640} height={260} viewBox="0 0 640 260" style={{overflow: 'visible'}}>
    {[['🏍️', 'MOTO', '#FFD84D'], ['🚲', 'BIKE', '#9ED4F0'], ['🚗', 'CARRO', '#B8E6B0']].map(([e, l, col], i) =>
      <g key={i}><rect x={10 + i * 215} y={10} width={195} height={240} rx={26} fill={col} stroke={INK} strokeWidth={9} />
        <text x={107 + i * 215} y={140} fontSize={100} textAnchor="middle">{e}</text>
        <Tx x={107 + i * 215} y={215} s={38} fill={INK}>{l}</Tx></g>)}
  </svg>
);

export const MotoboyStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {rafa: [260], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <RuaMoto t={t} />;
  switch (id) {
    case 'm1': case 'm12': {
      on('rafa', {x: 250, expr: 'smile', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['rafa'];
      P1('🏍️', 'MOTOBOY: R$ 4.800 NO PIX', '#FFD84D', s0);
      st.ui = card(<PixCel v="R$ 4.800" de="ENTREGAS DO MÊS" />, s0, 1.0);
      if (after('imp')) { P1('😱', 'VIRA IMPOSTO EM 2027?', '#FF4D5A', c.imp);
        st.ui = card(<Valor v="IMPOSTO EM 2027? 😱" sub="R$ 4.800 POR MÊS NO PIX" col={RED} w={640} />, c.imp, 1.05);
        set('rafa', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.imp, 24)}); }
      break;
    }
    case 'm2': {
      on('rafa', {x: 250, expr: 'smile', look: 0.4}); st.focus = ['rafa'];
      P1('👋', 'ESSE É O RAFA, ENTREGADOR', '#FFFFFF', s0);
      st.ui = after('ano') ? card(<Valor v="R$ 57.600" sub="POR ANO" col={BLUE} w={560} />, c.ano, 1.05)
        : after('mes') ? card(<Valor v="R$ 4.800" sub="POR MÊS" w={560} />, c.mes, 1.0)
        : card(<Cartao title="🍔 ENTREGA" big="O DIA INTEIRO" col={BLUE} />, s0, 0.9);
      if (after('mes')) P1('💵', 'UNS R$ 4.800 POR MÊS', '#5DFF8A', c.mes);
      if (after('ano')) { P1('📊', 'R$ 57.600 POR ANO', '#FFD84D', c.ano); set('rafa', {expr: 'happy', dy: hop(f, c.ano, 18)}); }
      break;
    }
    case 'm3': {
      bg = <Sala t={t} />;
      on('rafa', {x: 330, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['rafa'];
      P1('📱', 'ELE VIU O VÍDEO DA DONA NEIDE', '#FFFFFF', s0);
      st.ui = after('dias') ? card(<Dias />, c.dias, 1.0)
        : after('v') ? card(<Valor v="– R$ 500 POR MÊS 😱" sub="10,5% PRO GOVERNO?" col={RED} w={640} />, c.v, 1.05)
        : after('fora') ? card(<R.Scale tilt={Math.min(1, (f - c.fora) / 14)} left="LIMITE 55" right="RAFA 57,6" />, c.fora, 1.3)
        : card(<Cartao title="📱 NO VÍDEO DA NEIDE" big="+ DE 55 MIL = IMPOSTO" col={RED} />, s0, 0.9);
      if (after('fora')) { P1('😨', 'PASSEI DOS 55 MIL!', '#FF4D5A', c.fora); set('rafa', {expr: 'worried', pose: undefined, hold: undefined}); }
      if (after('v')) { P1('💸', 'MAIS DE R$ 500 POR MÊS', '#FF4D5A', c.v); set('rafa', {expr: 'shock', pose: SHOCK, dy: Math.abs(Math.sin(t * 9)) * 10}); }
      if (after('dias')) { P1('📅', '3 DIAS DE ENTREGA PRO GOVERNO', '#FF4D5A', c.dias); st.stamp = big('3 DIAS!', c.dias + 4, RED, SY); }
      break;
    }
    case 'm10': {
      on('rafa', {x: 250, expr: 'happy', pose: CHEER, look: 0.4, dy: hop(f, s0 + 10, 26)}); st.focus = ['rafa'];
      P1('😮‍💨', 'O RAFA RESPIROU', '#5DFF8A', s0);
      if (after('v')) { P1('💪', 'OS R$ 500 FICAM COM ELE', '#5DFF8A', c.v); st.ui = card(<Valor v="R$ 500 💪" sub="FICAM NO BOLSO" w={560} />, c.v, 1.05); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('rafa', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'rafa'];
      if (id === 'm4') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (after('meta')) { P1('⚖️', 'METADE VERDADE, METADE MENTIRA', '#FFD84D', c.meta);
          st.ui = card(<Metade k={Math.min(1, Math.max(0, (f - c.meta - 30) / 10))} />, c.meta, 1.0); } }
      if (id === 'm5') { P1('✅', 'A VERDADE', '#5DFF8A', s0);
        st.ui = after('nn') ? card(<Cartao title="🧑‍🔧 ISSO É O" big="NANOEMPREENDEDOR" col={G} />, c.nn, 0.9)
          : after('nano') ? card(<Valor v="– DE R$ 55 MIL/ANO" sub="FICA DE FORA" w={620} />, c.nano, 1.05)
          : card(<Cartao title="📅 EM 2027" big="COMEÇA O IMPOSTO NOVO" col={BLUE} />, s0, 0.9);
        if (after('nano')) P1('🚪', 'MENOS DE 55 MIL: FICA DE FORA', '#5DFF8A', c.nano);
        if (after('nn')) P1('🧑‍🔧', 'É O NANOEMPREENDEDOR', '#5DFF8A', c.nn); }
      if (id === 'm6') { P1('❌', 'A MENTIRA', '#FF4D5A', s0);
        const n = after('gas') ? Math.min(3, 1 + Math.floor((f - c.gas) / 22)) : 0;
        st.ui = after('gas') ? card(<R.Checklist items={['GASOLINA', 'PNEU', 'MANUTENÇÃO']} n={n} />, c.gas, 0.85)
          : after('p25') ? card(<Valor v="SÓ 25%" sub="DO QUE RECEBE CONTA" w={620} />, c.p25, 1.05)
          : card(<Cartao title="🏍️ PRO MOTOBOY" big="NÃO CONTA TUDO" col={RED} />, s0, 0.9);
        if (s0 >= 0) st.stamp = big('MENTIRA!', s0 + 6, RED, SY);
        if (after('p25')) { st.stamp = undefined; P1('✂️', 'A LEI MANDA CONTAR SÓ 25%', '#5DFF8A', c.p25); set('rafa', {expr: 'surprised', dy: hop(f, c.p25, 18)}); }
        if (after('gas')) P1('⛽', 'O RESTO É CUSTO DE RODAR', '#FFD84D', c.gas); }
      if (id === 'm7') { P1('🧮', 'A CONTA DO RAFA', '#FFD84D', s0);
        st.ui = after('nano') ? card(<R.Scale tilt={-Math.min(1, (f - c.nano) / 12)} left="LIMITE 55" right="RAFA 14,4" />, c.nano, 1.3)
          : after('c') ? card(<Valor v="25% × 57.600 = 14.400" sub="O QUE CONTA" col={BLUE} w={660} />, c.c, 1.0)
          : card(<Valor v="R$ 57.600" sub="O RAFA RECEBE POR ANO" col={BLUE} w={560} />, s0, 1.0);
        if (after('c')) P1('🧮', 'DÁ R$ 14.400', '#5DFF8A', c.c);
        if (after('nano')) { P1('✅', 'BEM ABAIXO DOS 55 MIL', '#5DFF8A', c.nano); st.stamp = big('TÁ FORA!', c.nano, G, SY); set('rafa', {expr: 'happy', pose: CHEER, dy: hop(f, c.nano, 22)}); } }
      if (id === 'm8') { P1('💡', 'TRADUZINDO…', '#FFD84D', s0);
        st.ui = after('cnpj') ? card(<R.Checklist items={['SEM CNPJ', 'SEM NOTA', 'ATÉ O FIM DE 2028']} n={3} />, c.cnpj, 0.85)
          : after('v') ? card(<Valor v="ATÉ ~R$ 220 MIL" sub="POR ANO, FORA DO IMPOSTO NOVO" w={660} />, c.v, 1.05)
          : card(<Cartao title="🏍️ O ENTREGADOR PODE" big="RECEBER MUITO MAIS" col={G} />, s0, 0.9);
        if (after('v')) { P1('💰', 'PERTO DE R$ 220 MIL POR ANO', '#5DFF8A', c.v); set('rafa', {expr: 'happy', dy: hop(f, c.v, 18)}); }
        if (after('cnpj')) P1('📄', 'SEM CNPJ E SEM NOTA ATÉ 2028', '#5DFF8A', c.cnpj); }
      if (id === 'm9') { P1('⚠️', 'SÓ DUAS PEGADINHAS', '#FF4D5A', s0);
        st.ui = after('novo') ? card(<Cartao title="😮‍💨 O ALÍVIO É SÓ" big="DO IMPOSTO NOVO" col={G} />, c.novo, 0.9)
          : after('ir') ? card(<Cartao title="2️⃣ IMPOSTO DE RENDA" big="CONTINUA IGUAL" col={BLUE} />, c.ir, 0.9)
          : after('mei') ? card(<Cartao title="1️⃣ JÁ É MEI?" big="CONTINUA PAGANDO A GUIA" col={BLUE} />, c.mei, 0.9)
          : card(<Valor v="2 PEGADINHAS ⚠️" sub="PRESTA ATENÇÃO" col={RED} w={560} />, s0, 1.0);
        if (after('mei')) P1('1️⃣', 'JÁ É MEI? CONTINUA NO MEI', '#FFD84D', c.mei);
        if (after('ir')) P1('2️⃣', 'O IMPOSTO DE RENDA NÃO MUDA', '#FFD84D', c.ir);
        if (after('novo')) P1('✅', 'ALÍVIO SÓ DO IMPOSTO NOVO', '#5DFF8A', c.novo); }
      if (id === 'm11') { on('bento', {x: 300, expr: 'happy', pose: POINT, look: 0.4}); on('rafa', {x: 820, expr: 'happy', look: -0.4});
        if (after('manda')) {
          P1('📲', 'MANDA PRO MOTOBOY COM MEDO', '#5DFF8A', c.manda);
          st.ui = <>
            <Abs x={540} y={600} s={pop(f, c.manda) * 0.95}><Img src={staticFile('produto/mockup.png')} style={{width: 430, borderRadius: 28, border: '8px solid #262321'}} /></Abs>
            <Abs x={540} y={848} s={pop(f, c.manda + 8) * (1 + 0.05 * Math.sin(t * 8))}><Balao txt="KIT NA BIO 👆" col={G} s={48} /></Abs>
          </>;
        } else {
          P1('💬', after('coment') ? 'COMENTA AÍ 👇' : 'MOTO, BIKE OU CARRO?', '#FFD84D', after('coment') ? c.coment : s0);
          st.ui = card(<Modos />, s0, 1.0);
        } }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^m(4|5|6|7|8|9|11)$/.test(id)} />;
};
