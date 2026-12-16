import React from 'react';
import {Img, staticFile} from 'remotion';
import {BENTO} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Abs, Cartao, INK, RED, G, pop, hop, SHOCK, POINT, CHEER} from './Kit';

/* Promo 20 s do guia "Pix e a reforma tributária" — Bento falando para a câmera.
   Imagens reais do produto em public/produto (capa, planilha, banner). */
const SPECS = {bento: BENTO};
const ORDER = ['bento'];
export const STORY = new Set(['p1', 'p2', 'p3', 'p4']);
const BLUE = '#1E3A8A', YEL = '#FFD84D';
const PERFIS = ['CLT', 'AUTÔNOMO', 'VENDEDOR', 'APP', 'MEI'];

/* capa ou página do guia */
const Pagina: React.FC<{p: number}> = ({p}) => p === 0 ? (
  <g>
    <rect x={0} y={0} width={300} height={420} rx={18} fill={BLUE} stroke={INK} strokeWidth={9} />
    <rect x={0} y={40} width={300} height={70} fill={YEL} stroke={INK} strokeWidth={7} />
    <Tx x={150} y={88} s={30} fill={INK} max={270}>GUIA DO BENTO</Tx>
    <Tx x={150} y={170} s={40} fill="#fff" max={260}>PIX E A</Tx>
    <Tx x={150} y={218} s={40} fill="#fff" max={260}>REFORMA</Tx>
    <circle cx={150} cy={300} r={52} fill="#e8b48c" stroke={INK} strokeWidth={6} />
    <circle cx={130} cy={292} r={16} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={170} cy={292} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M118 322 Q150 306 182 322 Q150 332 118 322 Z" fill="#3a2414" stroke={INK} strokeWidth={4} />
    <Tx x={150} y={398} s={30} fill={YEL}>2027</Tx>
  </g>
) : (
  <g>
    <rect x={0} y={0} width={300} height={420} rx={18} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <Tx x={150} y={56} s={32} fill={BLUE} max={260}>{['', 'CLT', 'AUTÔNOMO', 'MEI'][p]}</Tx>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={30} y={86 + i * 34} width={i % 2 ? 200 : 240} height={14} rx={7} fill="#D8CFC0" />)}
    <rect x={30} y={240} width={240} height={140} rx={14} fill="#EAF6EF" stroke={G} strokeWidth={5} />
    <Tx x={150} y={280} s={22} fill={G}>EXEMPLO DE CONTA</Tx>
    <Tx x={150} y={336} s={34} fill={INK}>R$ 4.200 × 12</Tx>
  </g>
);

/* guia folheando + perfis aparecendo */
const Guia: React.FC<{p: number; n: number; conta: boolean}> = ({p, n, conta}) => (
  <svg width={680} height={480} viewBox="0 0 680 480" style={{overflow: 'visible'}}>
    <image href={staticFile('produto/capa.png')} x={10} y={20} width={320} height={423} />
    {PERFIS.map((t, i) => n > i && (
      <g key={t} transform={`translate(360 ${30 + i * 78})`}>
        <rect width={300} height={62} rx={14} fill={YEL} stroke={INK} strokeWidth={6} />
        <Tx x={150} y={42} s={t === 'APP' ? 26 : 30} fill={INK} max={250}>{t === 'APP' ? 'MOTORISTA DE APP' : t}</Tx>
      </g>
    ))}
    {conta && <g transform="translate(360 425)"><rect width={300} height={52} rx={14} fill={G} stroke={INK} strokeWidth={6} />
      <Tx x={150} y={36} s={26} fill="#fff">🧮 COM EXEMPLO DE CONTA</Tx></g>}
  </svg>
);

/* planilha com semáforo */
const ROWS: [string, string][] = [['JAN', 'R$ 3.900'], ['FEV', 'R$ 4.200'], ['MAR', 'R$ 4.600']];
const Planilha: React.FC<{n: number; luz: number}> = ({n, luz}) => (
  <svg width={680} height={500} viewBox="0 0 680 500" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={668} height={488} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h616 a26 26 0 0 1 26 26 v58 H6 Z" fill={G} stroke={INK} strokeWidth={10} />
    <Tx x={340} y={66} s={34} fill="#fff">📊 PLANILHA DO BENTO</Tx>
    {ROWS.map(([m, v], i) => n > i && <g key={m} transform={`translate(40 ${120 + i * 66})`}>
      <rect width={420} height={56} fill={i % 2 ? '#F1EADF' : '#fff'} stroke="#C8C0B0" strokeWidth={3} />
      <Tx x={20} y={38} s={30} anchor="start" fill="#7A6A5A">{m}</Tx>
      <Tx x={400} y={38} s={30} anchor="end" fill={INK}>{v}</Tx></g>)}
    {n > 3 && <g transform="translate(40 330)">
      <rect width={420} height={64} rx={10} fill="#FFF3C4" stroke={INK} strokeWidth={5} />
      <Tx x={20} y={42} s={28} anchor="start" fill={INK}>NO ANO</Tx>
      <Tx x={400} y={42} s={30} anchor="end" fill={INK}>R$ 50.400</Tx>
      <Tx x={210} y={110} s={26} fill="#7A6A5A">LIMITE: R$ 55.000</Tx></g>}
    <g transform="translate(570 270)">
      <rect x={-62} y={-150} width={124} height={300} rx={30} fill="#2A2A30" stroke={INK} strokeWidth={8} />
      {['#E0443A', '#FFC21A', '#2CC46B'].map((c, i) => <circle key={c} cx={0} cy={-90 + i * 90} r={36} fill={c} stroke={INK} strokeWidth={5}
        opacity={luz === i ? 1 : 0.22} />)}
    </g>
  </svg>
);

export const PromoStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {bento: [540, 0.62]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  const bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
  on('bento', {x: 540, expr: 'smile', pose: POINT, look: 0}); st.focus = ['bento'];
  switch (id) {
    case 'p1': {
      set('bento', {expr: 'shock', pose: SHOCK, dy: hop(f, 2, 20)});
      P1('😱', 'IMPOSTO NO PIX EM 2027?', '#FF4D5A', s0);
      st.ui = card(<Valor v="IMPOSTO NO PIX? 😱" sub="EM 2027" col={RED} w={620} />, -8, 1.3);
      if (after('mito')) { P1('❌', 'ISSO NÃO EXISTE!', '#FF4D5A', c.mito); set('bento', {expr: 'smug', pose: POINT, dy: 0});
        st.stamp = big('MITO!', c.mito, RED, 640); }
      if (after('muda')) { P1('👀', 'MAS UMA COISA MUDA DE VERDADE', '#FFD84D', c.muda); st.stamp = null;
        st.ui = card(<Cartao title="👀 MAS ATENÇÃO" big="ALGO MUDA" sub="E QUASE NINGUÉM EXPLICA" col={BLUE} />, c.muda, 0.9); set('bento', {expr: 'surprised'}); }
      break;
    }
    case 'p2': {
      const fl = after('guia') && !after('clt') ? 1 + Math.floor((f - c.guia) / 9) % 3 : 0;
      const n = after('mei') ? 5 : after('app') ? 4 : after('ven') ? 3 : after('aut') ? 2 : after('clt') ? 1 : 0;
      P1('📘', 'GUIA PIX SEM MEDO 2027', '#FFD84D', s0);
      if (after('clt')) P1('👥', 'O QUE MUDA PRA CADA UM', '#FFD84D', c.clt);
      st.ui = after('clt') ? card(<Guia p={fl} n={n} conta={after('conta')} />, c.clt, 0.85)
        : after('guia') ? <Abs x={540} y={660} s={pop(f, c.guia)}><Img src={staticFile('produto/mockup.png')} style={{width: 560, borderRadius: 28, border: '8px solid #262321'}} /></Abs>
        : card(<Valor v="PIX SEM MEDO 2027 📘" sub="O GUIA DO BENTO" col={BLUE} w={620} />, s0, 1.0);
      set('bento', {expr: 'happy'});
      break;
    }
    case 'p3': {
      const n = after('soma') ? Math.min(4, 1 + Math.floor((f - c.soma) / 8)) : 0;
            P1('🎁', 'BÔNUS: PLANILHA', '#5DFF8A', s0);
      if (after('avisa')) P1('🚦', 'AVISA SE TÁ PERTO DO LIMITE', '#FFD84D', c.avisa);
      st.ui = <Abs x={540} y={620} s={pop(f, s0) * (after('avisa') ? 1 + 0.03 * Math.sin(t * 10) : 1)}><Img src={staticFile('produto/planilha.png')} style={{width: 660, borderRadius: 30, border: '8px solid #262321'}} /></Abs>;
      if (after('lim')) { set('bento', {expr: 'surprised', dy: hop(f, c.lim, 18)}); }
      break;
    }
    case 'p4': {
      set('bento', {expr: 'happy', pose: {L: [8, 0], R: [95, -95]}});
      P1('👆', 'LINK NA BIO', '#FFD84D', s0);
      st.ui = <>
        <Abs x={540} y={500} s={pop(f, s0)}><Img src={staticFile('produto/banner.png')} style={{width: 960, borderRadius: 24, border: '7px solid #262321'}} /></Abs>
        <Abs x={540} y={790} s={pop(f, s0 + 4) * 0.95 * (1 + 0.06 * Math.sin(t * 8))}><Valor v="LINK NA BIO 👆" sub="E-BOOK + PLANILHA BÔNUS" w={600} /></Abs>
      </>;
      if (after('medo')) { P1('💚', 'RECEBE SEM MEDO!', '#5DFF8A', c.medo); set('bento', {pose: CHEER, dy: hop(f, c.medo, 24)}); }
      break;
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk />;
};
