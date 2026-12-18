import React from 'react';
import {Img, staticFile} from 'remotion';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Valor} from './jprops';
import {PixCel} from './Pix';
import {Metade} from './Cnpj';
import {DiaStamp} from './mprops';
import * as P from './props';
import {useStage, Render, Escritorio, Sala, Bg, Abs, Big, Balao, Cartao, CelMao, INK, RED, G, W, r, pop, hop,
  SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Motoboy: R$ 4.800 no Pix vira imposto em 2027?" — a rua com a moto do Rafa, a casa dele e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const RAFA: Spec = {skin: '#c08a5e', hair: 'short', hairCol: '#2a1a10', shirt: '#E8782A', pants: '#2b2b33', cap: '#C8362E', seed: 317};
const SPECS = {rafa: RAFA, bento: BENTO};
const ORDER = ['rafa', 'bento'];
export const STORY = new Set(Array.from({length: 12}, (_, i) => `m${i + 1}`));
const BLUE = '#1E3A8A';
/* carimbo no terço superior, no lugar da barra de título: nunca sobre rosto, no máx. 40% da largura */
const stampTop = (f: number, txt: string, at: number, col: string, dur = 45) =>
  f >= at && f < at + dur ? <Abs x={540} y={330} s={0.52}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
/* gestos do Bento: [frame, pose, expr, dedo]; nenhuma pose passa de 5 s sem trocar */
const OPEN = {L: [70, -20] as [number, number], R: [70, -20] as [number, number]};
const SPLIT = {L: [100, -30] as [number, number], R: [100, -30] as [number, number]};
const TWO = {L: [150, 15] as [number, number], R: [150, 15] as [number, number]};
type Gest = [number, any, string, ('up' | null)?];
const gesto = (f: number, list: Gest[]) => {
  let g = list[0];
  for (const x of list) if (f >= x[0]) g = x;
  const alt = Math.floor((f - g[0]) / 150) % 2 === 1;
  return alt ? {pose: 'hips' as any, expr: 'smile', finger: null} : {pose: g[1], expr: g[2], finger: g[3] ?? null};
};
/* faixa fina do guia, acima da legenda */
const FaixaGuia: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1335, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: '#209869', color: '#fff', font: '900 46px Inter', padding: '8px 30px', borderRadius: 14, border: '6px solid #262321'}}>📘 GUIA PIX 2027: LINK NA BIO 👆</div>
  </div>
);

/* moto de entrega vista de lado: roda traseira à esquerda, garfo e guidão à direita, caixa atrás do banco */
export const Moto: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M120 300 L150 170 H230" fill="none" strokeWidth={12} />
    <rect x={30} y={40} width={180} height={140} rx={16} fill="#E0443A" />
    <rect x={62} y={82} width={116} height={50} rx={10} fill="#FFFDF5" strokeWidth={6} />
    <text x={120} y={120} fontSize={34} textAnchor="middle" stroke="none">🍔</text>
    <path d="M150 300 Q190 255 260 260 H330" fill="none" strokeWidth={10} />
    <path d="M90 300 H250 Q290 300 300 285" fill="none" stroke="#8A847A" strokeWidth={16} />
    <path d="M90 300 H250 Q290 300 300 285" fill="none" strokeWidth={4} />
    <rect x={250} y={225} width={90} height={60} rx={12} fill="#8A847A" />
    <path d="M200 215 Q210 175 260 175 H340 L390 135 H440 Q455 185 420 220 Q380 250 330 245 H230 Q205 245 200 215 Z" fill="#2C4E9A" />
    <rect x={215} y={150} width={140} height={34} rx={16} fill="#2A2A30" />
    <path d="M420 120 L485 300" fill="none" stroke="#B8B2A8" strokeWidth={18} />
    <path d="M420 120 L485 300" fill="none" strokeWidth={4} />
    <path d="M425 120 L410 70" fill="none" strokeWidth={10} />
    <path d="M370 70 H440" fill="none" strokeWidth={14} />
    <rect x={355} y={60} width={40} height={22} rx={10} fill="#2A2A30" strokeWidth={6} />
    <circle cx={455} cy={150} r={22} fill="#FFD84D" strokeWidth={7} />
    <path d="M425 255 Q485 215 545 255" fill="#2C4E9A" strokeWidth={8} />
    {[120, 485].map((cx) => <g key={cx}><circle cx={cx} cy={300} r={70} fill="#2A2A30" /><circle cx={cx} cy={300} r={28} fill="#C9C2B8" strokeWidth={6} /></g>)}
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
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  let bg: React.ReactNode = <RuaMoto t={t} />;
  let faixa = false;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  switch (id) {
    case 'm1': case 'm12': {
      /* frame 0: profissão + valor + Pix, e a pergunta */
      on('rafa', {x: 250, expr: 'smile', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['rafa'];
      P1('🏍️', 'MOTOBOY: R$ 4.800 NO PIX', '#FFD84D', s0);
      st.ui = <Abs x={540} y={640} s={1.26}><Valor v="VIRA IMPOSTO?" sub="EM 2027 😱" col={RED} w={600} /></Abs>;
      if (after('imp')) set('rafa', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.imp, 24)});
      break;
    }
    case 'm2': {
      on('rafa', {x: 250, expr: 'smile', look: 0.4}); st.focus = ['rafa'];
      st.ui = after('ano') ? card(<Valor v="R$ 57.600" sub="POR ANO" col={BLUE} w={560} />, c.ano, 1.05)
        : after('mes') ? card(<Valor v="R$ 4.800" sub="POR MÊS" w={560} />, c.mes, 1.0)
        : card(<Valor v="🍔 🏍️" sub="ENTREGADOR" col={BLUE} w={460} />, s0, 1.0);
      if (after('ano')) set('rafa', {expr: 'happy', dy: hop(f, c.ano, 18)});
      break;
    }
    case 'm3': {
      bg = <Sala t={t} />;
      on('rafa', {x: 330, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['rafa'];
      st.ui = after('dias') ? card(<Dias />, c.dias, 1.0)
        : after('v') ? card(<Valor v="– R$ 504/MÊS" sub="10,5%" col={RED} w={560} />, c.v, 1.05)
        : after('fora') ? card(<R.Scale tilt={Math.min(1, (f - c.fora) / 14)} left="LIMITE 55" right="RAFA 57,6" />, c.fora, 1.3)
        : card(<Cartao title="📱 VÍDEO DA NEIDE" big="+ DE 55 MIL?" col={RED} />, s0, 0.9);
      if (after('fora')) set('rafa', {expr: 'worried', pose: undefined, hold: undefined});
      if (after('v')) set('rafa', {expr: 'shock', pose: SHOCK, dy: Math.abs(Math.sin(t * 9)) * 10});
      if (after('dias')) st.stamp = stampTop(f, '3 DIAS!', c.dias + 4, RED);
      break;
    }
    case 'm10': {
      on('rafa', {x: 250, expr: 'happy', pose: CHEER, look: 0.4, dy: hop(f, s0 + 10, 26)}); st.focus = ['rafa'];
      if (after('v')) st.ui = card(<Valor v="R$ 504 💪" sub="FICAM NO BOLSO" w={560} />, c.v, 1.05);
      faixa = true;
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('rafa', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'rafa'];
      if (id === 'm4') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (f >= s0 + 18) B([[s0, OPEN, 'smile'], [after('meta') ? c.meta : 1e9, SPLIT, 'smug']]);
        if (after('meta')) { P1('⚖️', 'METADE VERDADE, METADE MENTIRA', '#FFD84D', c.meta);
          st.ui = card(<Metade k={Math.min(1, Math.max(0, (f - c.meta - 30) / 10))} />, c.meta, 1.0); } }
      if (id === 'm5') {
        B([[s0, POINT, 'happy', 'up'], [c.nano, OPEN, 'smile'], [c.nn, POINT, 'happy']]);
        st.ui = after('nn') ? card(<Cartao title="🧑‍🔧 ISSO É O" big="NANOEMPREENDEDOR" col={G} />, c.nn, 0.9)
          : after('nano') ? card(<Valor v="– DE R$ 55 MIL" sub="POR ANO = FORA ✅" w={600} />, c.nano, 1.05)
          : card(<Valor v="2027" sub="IMPOSTO NOVO" col={BLUE} w={460} />, s0, 1.05);
        if (after('nano')) set('rafa', {expr: 'surprised'}); }
      if (id === 'm6') {
        B([[s0, POINT, 'smug', 'up'], [c.p25, POINT, 'happy'], [c.gas, OPEN, 'smile']]);
        const n = after('gas') ? Math.min(3, 1 + Math.floor((f - c.gas) / 22)) : 0;
        st.ui = after('gas') ? card(<R.Checklist items={['GASOLINA', 'PNEU', 'MANUTENÇÃO']} n={n} />, c.gas, 0.85)
          : after('p25') ? card(<Valor v="SÓ 25%" sub="CONTA PRO LIMITE" w={560} />, c.p25, 1.05)
          : card(<Valor v="🏍️ ≠ TUDO" sub="PRO MOTOBOY" col={RED} w={460} />, s0, 1.05);
        st.stamp = stampTop(f, 'MENTIRA!', s0 + 6, RED);
        if (after('p25')) set('rafa', {expr: 'surprised', dy: hop(f, c.p25, 18)}); }
      if (id === 'm7') {
        B([[s0, 'scratch', 'neutral'], [c.c, POINT, 'smile'], [c.nano, TWO, 'happy']]);
        st.ui = after('nano') ? card(<R.Scale tilt={-Math.min(1, (f - c.nano) / 12)} left="LIMITE 55" right="RAFA 14,4" rcol="#5DFF8A" />, c.nano, 1.3)
          : after('c') ? card(<Valor v="25% × 57.600" sub="= R$ 14.400" w={600} />, c.c, 1.0)
          : card(<Valor v="R$ 57.600" sub="POR ANO" col={BLUE} w={560} />, s0, 1.0);
        if (after('nano')) { P1('✅', 'BEM ABAIXO DOS 55 MIL', '#5DFF8A', c.nano); st.stamp = stampTop(f, 'TÁ FORA!', c.nano + 50, G, 60);
          set('rafa', {expr: 'happy', pose: CHEER, dy: hop(f, c.nano, 22)}); } }
      if (id === 'm8') {
        B([[s0, OPEN, 'smile'], [c.v, POINT, 'happy'], [c.cnpj, 'hips', 'happy']]);
        st.ui = after('cnpj') ? card(<R.Checklist items={['SEM CNPJ', 'SEM NOTA', 'ATÉ O FIM DE 2028']} n={3} />, c.cnpj, 0.85)
          : after('v') ? card(<Valor v="PERTO DE R$ 220 MIL" sub="POR ANO ✅" w={660} />, c.v, 1.05)
          : card(<Valor v="🏍️ 💰" sub="RECEBER MAIS" col={G} w={460} />, s0, 1.05);
        if (after('v')) set('rafa', {expr: 'happy', dy: hop(f, c.v, 18)}); }
      if (id === 'm9') {
        B([[s0, 'scratch', 'worried'], [c.mei, POINT, 'smile', 'up'], [c.ir, TWO, 'smile', 'up'], [c.novo, OPEN, 'happy']]);
        st.ui = after('novo') ? card(<Valor v="SÓ O NOVO ✅" sub="ALÍVIO" w={520} />, c.novo, 1.05)
          : after('ir') ? card(<Cartao title="2️⃣ IMPOSTO DE RENDA" big="IGUAL" col={BLUE} />, c.ir, 0.9)
          : after('mei') ? card(<Cartao title="1️⃣ JÁ É MEI?" big="GUIA DO MEI" col={BLUE} />, c.mei, 0.9)
          : card(<Valor v="⚠️ 2" sub="PEGADINHAS" col={RED} w={420} />, s0, 1.05); }
      if (id === 'm11') { on('rafa', {x: 820, expr: 'happy', look: -0.4}); faixa = true;
        B([[s0, OPEN, 'happy'], [c.coment, 'pointDown', 'smile'], [c.manda, 'wave', 'happy']]);
        if (after('manda')) { P1('📲', 'MANDA PRO MOTOBOY COM MEDO', '#5DFF8A', c.manda); st.ui = card(<R.ShareIcon s={220} />, c.manda, 1.0); }
        else { P1('💬', 'MOTO, BIKE OU CARRO?', '#FFD84D', s0); st.ui = card(<Modos />, s0, 1.0); } }
    }
  }
  if (faixa) st.tag = <FaixaGuia />;
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^m(4|5|6|7|8|9|11)$/.test(id)} />;
};
