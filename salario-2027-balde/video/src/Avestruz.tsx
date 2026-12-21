import React from 'react';
import {INV1, INV2, CLIENTE, EXEC, JUIZ, BENTO, POSES} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Sala, Tribunal, Bg, Piso, Abs, Big, Cartao, CelMao, INK, RED, G, W, r, pop, hop,
  SHOCK, HOLD, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "Avestruz Master: o golpe do avestruz" (Goiânia, 2005) — a fazenda, a empresa, a sala com a TV, o tribunal
   e o escritório do Bento. Personagens genéricos. */
const SPECS = {ele: INV1, dono: EXEC, i2: INV2, cli: CLIENTE, juiz: JUIZ, bento: BENTO};
const ORDER = ['i2', 'cli', 'juiz', 'dono', 'ele', 'bento'];
export const STORY = new Set(Array.from({length: 18}, (_, i) => `a${i + 1}`));

/* avestruz (svg em coordenadas locais, pé em 0,0); ghost = contorno tracejado (não existe) */
export const Ave: React.FC<{t?: number; ghost?: boolean; flip?: boolean}> = ({t = 0, ghost, flip}) => {
  const st = ghost ? {fill: 'none', strokeDasharray: '16 12'} : {};
  const bob = Math.sin(t * 4) * 8;
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined} stroke={INK} strokeWidth={9} strokeLinejoin="round" opacity={ghost ? 0.55 : 1}>
      <path d="M-30 -230 L-50 -40 L-80 0 M30 -230 L40 -40 L70 0" fill="none" stroke={ghost ? INK : '#E89A8A'} strokeWidth={16} strokeLinecap="round" strokeDasharray={ghost ? '16 12' : undefined} />
      <ellipse cx={0} cy={-300} rx={150} ry={100} fill="#2A2A30" {...st} />
      <path d="M-140 -330 Q-220 -380 -200 -260 Q-170 -300 -130 -280 Z" fill="#FFFDF5" {...st} />
      <path d={`M100 -350 Q120 -480 ${110 + bob / 2} -560`} fill="none" stroke={ghost ? INK : '#E89A8A'} strokeWidth={26} strokeLinecap="round" strokeDasharray={ghost ? '16 12' : undefined} />
      <ellipse cx={120 + bob / 2} cy={-590} rx={42} ry={34} fill={ghost ? 'none' : '#E89A8A'} {...st} />
      <path d={`M${156 + bob / 2} -592 L${210 + bob / 2} -580 L${156 + bob / 2} -572 Z`} fill={ghost ? 'none' : '#F2B040'} {...st} />
      {!ghost && <circle cx={132 + bob / 2} cy={-600} r={8} fill={INK} />}
    </g>
  );
};
/* chapéu de vaqueiro do dono */
const Chapeu: React.FC = () => (
  <g stroke={INK} strokeWidth={12}>
    <path d="M-230 20 Q0 80 230 20 Q200 -10 120 -10 Q110 -150 0 -130 Q-110 -150 -120 -10 Q-200 -10 -230 20 Z" fill="#B8864E" />
    <path d="M-118 -20 Q0 0 118 -20" fill="none" stroke="#6b4024" strokeWidth={18} />
  </g>
);
/* fazenda: pasto, cerca, celeiro e os avestruzes */
export const Fazenda: React.FC<{t: number; aves?: {x: number; s?: number; ghost?: boolean; flip?: boolean}[]}> = ({t, aves = []}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1000} fill="#9ED4F0" />
    <circle cx={180} cy={200} r={80} fill="#FFD84D" stroke={INK} strokeWidth={8} />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <path d="M-60 900 Q300 760 640 880 Q900 800 1140 860 V1000 H-60 Z" fill="#7BBF5A" stroke={INK} strokeWidth={8} />
    <g stroke={INK} strokeWidth={9}>
      <rect x={700} y={560} width={340} height={360} fill="#C0392B" /><path d="M680 570 L870 420 L1060 570 Z" fill="#8A2A20" />
      <rect x={800} y={720} width={140} height={200} fill="#FFFDF5" /><path d="M800 720 L940 920 M940 720 L800 920" strokeWidth={6} />
    </g>
    <rect x={-60} y={980} width={1200} height={940} fill="#8FCB6A" />
    {W(24, (i) => <path key={i} d={`M${-40 + r(i) * 1180} ${1040 + r(i + 4) * 860} l10 -26 l10 26`} fill="none" stroke="#5E9A3A" strokeWidth={6} />)}
    <g stroke={INK} strokeWidth={8}>
      {W(9, (i) => <rect key={i} x={-40 + i * 140} y={1020} width={22} height={150} fill="#C08A54" />)}
      <rect x={-60} y={1050} width={1200} height={20} fill="#C08A54" /><rect x={-60} y={1110} width={1200} height={20} fill="#C08A54" />
    </g>
    {aves.map((a, i) => <g key={i} transform={`translate(${a.x} 1400) scale(${a.s ?? 0.9})`}><Ave t={t + i} ghost={a.ghost} flip={a.flip} /></g>)}
  </Bg>
);
/* conta que não fecha: vendidos x existentes */
const Contagem: React.FC = () => (
  <svg width={640} height={430} viewBox="0 0 640 430" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={418} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 34 a28 28 0 0 1 28 -28 h572 a28 28 0 0 1 28 28 v62 H6 Z" fill={RED} stroke={INK} strokeWidth={10} />
    <Tx x={320} y={70} s={38} fill="#fff">📋 A CONTA NÃO FECHA</Tx>
    {[['VENDIDOS', 6], ['NA FAZENDA', 2]].map(([l, n]: any, j) => <g key={l}>
      <Tx x={36} y={186 + j * 150} s={34} anchor="start" fill={j ? G : RED}>{l}</Tx>
      {W(n, (i) => <g key={i} transform={`translate(${300 + i * 52} ${222 + j * 150}) scale(0.16)`}><Ave /></g>)}</g>)}
  </svg>
);
/* a pirâmide: quem entra depois paga quem entrou antes */
const Piramide: React.FC = () => (
  <svg width={700} height={520} viewBox="0 0 700 520" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={688} height={508} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    {W(4, (i) => { const w = 120 + i * 150, y = 60 + i * 100; return <g key={i}>
      <rect x={350 - w / 2} y={y} width={w} height={86} rx={10} fill={['#FFD84D', '#9FD8C2', '#6FB8FF', '#F4B8C8'][i]} stroke={INK} strokeWidth={7} />
      {W(i + 1, (k) => <text key={k} x={350 - (i * 40) + k * 80} y={y + 64} fontSize={46} textAnchor="middle">{i ? '🙂' : '🤑'}</text>)}</g>; })}
    <Tx x={350} y={496} s={30} fill={RED}>QUEM ENTRA DEPOIS PAGA QUEM ENTROU ANTES</Tx>
  </svg>
);

export const AvestruzStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {ele: [320], dono: [760], i2: [880, 0.56], cli: [540, 0.58], juiz: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big} = st;
  const hat = <Chapeu />;
  let bg: React.ReactNode = <Fazenda t={t} aves={[{x: 780}]} />;
  switch (id) {
    case 'a1': case 'a18': {
      const loop = id === 'a18';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      const sumiu = after('nunca');
      bg = <Fazenda t={t} aves={[{x: 790, ghost: sumiu}]} />;
      on('ele', {x: 330, expr: 'happy', pose: POINT, look: 0.4, dy: loop ? hop(f, ini, 24) : 0}); st.focus = ['ele'];
      if (f >= ini) { P1('🪶', 'ELE COMPROU UM AVESTRUZ PRA FICAR RICO…', '#5DFF8A', ini);
        st.ui = <Abs x={540} y={600} s={(loop ? pop(f, ini) : 1) * 1.05}><Valor v="MEU AVESTRUZ 🤑" sub="O INVESTIMENTO PRA FICAR RICO" w={620} /></Abs>; }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (sumiu) { P1('👻', '…E O AVESTRUZ NUNCA EXISTIU', '#FF4D5A', c.nunca); st.stamp = big('NÃO EXISTE!', c.nunca, RED); set('ele', {expr: 'shock', pose: SHOCK, dy: hop(f, c.nunca, 26)}); }
      break;
    }
    case 'a2': case 'a7': {
      bg = <Escritorio t={t} v="firma" titulo="🪶 INVESTIMENTO EM AVESTRUZ" />;
      on('dono', {x: 760, expr: 'smug', pose: POINTL, hat, look: -0.4}); st.focus = ['dono'];
      if (id === 'a2') { P1('📍', 'GOIÂNIA, ANOS 2000', '#FFFFFF', s0); if (!after('dif')) st.stamp = big('GOIÂNIA', s0, '#2c9877');
        if (after('dif')) { P1('🪶', 'UM INVESTIMENTO DIFERENTE', '#FFD84D', c.dif); st.ui = card(<Cartao title="🪶 INVESTIMENTO" big="COMPRE UM AVESTRUZ" sub="A GENTE CRIA PRA VOCÊ" col="#C9762E" />, c.dif, 0.85);
          on('ele', {x: 300, expr: 'surprised', look: 0.4}); st.focus = ['dono', 'ele']; } }
      else { set('dono', {x: 540, look: 0, pose: POSES.hips}); P1('🔺', 'MAS O RENDIMENTO NÃO VINHA DAS AVES', '#FF4D5A', s0);
        if (after('depois')) { P1('🔺', 'VINHA DE QUEM ENTRAVA DEPOIS', '#FF4D5A', c.depois); st.ui = card(<Piramide />, c.depois, 0.8); st.stamp = big('PIRÂMIDE!', c.depois + 8, RED, 1000); } }
      break;
    }
    case 'a3': case 'a4': {
      bg = <Fazenda t={t} aves={[{x: 640, s: 0.8}, {x: 900, s: 0.75, flip: true}, {x: 1060, s: 0.7}]} />;
      on('ele', {x: 260, expr: 'happy', look: 0.4}); on('dono', {x: 560, expr: 'smile', pose: POINT, hat, look: 0.3}); st.focus = ['ele', 'dono'];
      if (id === 'a3') { P1('💵', 'VOCÊ COMPRAVA AVESTRUZES…', '#FFFFFF', s0);
        if (after('cria')) P1('🏡', '…ELA CRIAVA NA FAZENDA', '#5DFF8A', c.cria);
        if (after('mes')) { P1('💸', 'E TE PAGAVA TODO MÊS', '#5DFF8A', c.mes); st.ui = card(<Valor v="💸 TODO MÊS" sub="NA SUA CONTA" w={560} />, c.mes, 0.95); set('ele', {pose: CHEER, dy: hop(f, c.mes, 26)}); } }
      else { P1('🤑', 'E PAGAVA BEM', '#5DFF8A', s0); set('ele', {pose: CHEER, expr: 'happy'});
        if (after('prom')) { P1('📈', 'A PROMESSA PASSAVA DE 10% AO MÊS', '#FFD84D', c.prom); st.ui = card(<Valor v="+10% AO MÊS 🤑" sub="A PROMESSA" w={600} />, c.prom, 1.0); set('ele', {dy: hop(f, c.prom, 26)}); } }
      break;
    }
    case 'a5': {
      bg = <Sala t={t} />;
      on('ele', {x: 760, expr: 'happy', pose: POINTL, look: -0.4}); st.focus = ['ele'];
      P1('📺', 'TINHA PROPAGANDA NA TV', '#FFD84D', s0); st.ui = card(<Cartao title="📺 NA TV" big="INVISTA EM AVESTRUZ!" sub="LUCRO TODO MÊS" col="#E0443A" />, s0, 0.85);
      if (after('faz')) P1('🚜', 'FAZENDA PRA VISITAR', '#5DFF8A', c.faz);
      if (after('pel')) { P1('🧸', 'E ATÉ AVESTRUZ DE PELÚCIA', '#FFD84D', c.pel);
        st.ui = <Abs x={420} y={700} s={pop(f, c.pel)}><svg width={360} height={460} viewBox="-230 -640 460 680" style={{overflow: 'visible'}}><Ave t={t} /></svg></Abs>;
        set('ele', {pose: CHEER, dy: hop(f, c.pel, 22)}); }
      break;
    }
    case 'a6': {
      bg = <Fazenda t={t} aves={[{x: 1000, s: 0.7}]} />;
      on('ele', {x: 540, expr: 'happy', pose: CHEER, s: 0.6}); on('i2', {x: 860, expr: 'happy', pose: CHEER, look: -0.4}); on('cli', {x: 220, expr: 'happy', pose: CHEER, look: 0.4, s: 0.56}); st.focus = ['ele', 'i2', 'cli'];
      P1('👥', '40 MIL PESSOAS ENTRARAM', '#5DFF8A', s0); st.ui = card(<Valor v="40 MIL 👥" sub="INVESTIDORES" w={560} />, s0, 1.0);
      if (after('vend')) { P1('🏠', 'VENDERAM CARRO, CASA, APOSENTADORIA', '#FF4D5A', c.vend); st.ui = card(<Cartao title="PRA INVESTIR, VENDERAM…" big="🚗 CARRO · 🏠 CASA" sub="E ATÉ A APOSENTADORIA" col={RED} />, c.vend, 0.85);
        ['ele', 'i2', 'cli'].forEach((k) => set(k, {pose: POSES.down, expr: 'worried'})); }
      break;
    }
    case 'a8': {
      bg = <Fazenda t={t} aves={[{x: 820, s: 0.8}, {x: 1040, s: 0.75, flip: true}]} />;
      on('dono', {x: 420, expr: 'smug', pose: POSES.hips, hat, look: 0.3}); st.focus = ['dono'];
      P1('📋', 'VENDIA MAIS AVESTRUZ DO QUE EXISTIA', '#FF4D5A', s0); st.ui = card(<Contagem />, s0 + 6, 0.85);
      break;
    }
    case 'a9': {
      bg = <Fazenda t={t} aves={[{x: 780, ghost: true}]} />;
      on('ele', {x: 360, expr: 'worried', look: 0.3}); st.focus = ['ele'];
      P1('📆', '2005: OS PAGAMENTOS PARARAM', '#FF4D5A', s0); if (!after('rombo')) st.stamp = big('2005', s0, '#1E3A8A');
      if (after('par')) set('ele', {expr: 'shock', pose: SHOCK, dy: hop(f, c.par, 26)});
      if (after('rombo')) { P1('💥', 'O ROMBO PASSOU DE R$ 1 BILHÃO', '#FF4D5A', c.rombo); st.ui = card(<Valor v="R$ 1 BI+ 💥" sub="O ROMBO" col={RED} w={560} />, c.rombo, 1.0); }
      break;
    }
    case 'a10': {
      bg = <Tribunal t={t} />;
      on('juiz', {x: 760, expr: 'angry', pose: POINTL, look: -0.4}); on('dono', {x: 300, expr: 'worried', hat, look: 0.4}); st.focus = ['dono', 'juiz'];
      P1('📉', 'A EMPRESA FALIU', '#FF4D5A', s0); if (!after('soc')) st.stamp = big('FALIU!', s0 + 4, RED);
      if (after('soc')) { P1('⚖️', 'ANOS DEPOIS, SÓCIOS CONDENADOS', '#FF4D5A', c.soc); st.stamp = big('CONDENADOS!', c.soc, RED); set('dono', {expr: 'shock', pose: SHOCK, dy: hop(f, c.soc, 26)}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('ele', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'ele'];
      if (id === 'a11') { st.C.bento.show = false; st.hoje('ele', 'E SE TE OFERECEREM ISSO HOJE?'); }
      if (id === 'a12') st.bentoIn();
      if (id === 'a13') { P1('📜', 'CRIAR, PLANTAR, ENGORDAR = CVM', '#FFD84D', s0);
        st.ui = card(<Cartao title="📜 INVESTIMENTO COLETIVO" big="REGISTRO NA CVM" sub="CRIAR · PLANTAR · ENGORDAR" col="#1E3A8A" />, after('cvm') ? c.cvm : s0, 0.85);
        if (after('cvm')) P1('🔍', 'PRECISA DE REGISTRO NA CVM', '#5DFF8A', c.cvm); }
      if (id === 'a14') { P1('🚩', 'LUCRO ALTO E GARANTIDO = PIRÂMIDE', '#FF4D5A', s0);
        st.ui = card(<Cartao title="🚩 SINAL DE PIRÂMIDE" big="LUCRO GARANTIDO" sub="ALTO, TODO MÊS" col={RED} x />, s0, 0.85);
        if (after('boi')) { P1('🐂', 'BOI, AVESTRUZ, CRIPTO: TANTO FAZ', '#FFD84D', c.boi); st.ui = card(<Big txt="🐂 🪶 ₿" s={150} />, c.boi, 1.0); set('ele', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'a15') { const n = [after('nome'), after('doc')].filter(Boolean).length;
        P1('🔍', 'PEDE PRA VER O QUE VOCÊ COMPROU', '#5DFF8A', s0);
        st.ui = card(<R.Checklist items={['NO SEU NOME', 'COM DOCUMENTO']} n={n} />, s0, 0.85); set('ele', {expr: 'smile', pose: PHONE, hold: <CelMao />});
        if (after('nao')) { P1('🙅', 'NÃO EXISTE? NÃO ENTRA', '#FF4D5A', c.nao); st.stamp = big('NÃO ENTRA!', c.nao, RED, 1000); } }
      if (id === 'a16') { const n = [after('comp'), after('bo'), after('adv')].filter(Boolean).length;
        P1(n ? '✅' : '🆘', n ? 'CAIU? FAZ ISSO' : 'CAIU?', n ? '#5DFF8A' : '#FF4D5A', after('comp') ? c.comp : s0);
        st.ui = card(<R.Checklist items={['CONTRATO E COMPROVANTES', 'BOLETIM (B.O.)', 'ADVOGADO/DEFENSORIA']} n={n} />, s0, 0.85); set('ele', {expr: n ? 'smile' : 'sad'}); }
      if (id === 'a17') st.cta('INVESTIRIA NUM AVESTRUZ?', 'LUCRO GARANTIDO', 'MANDA PRA QUEM ACREDITA EM LUCRO GARANTIDO', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="INVESTIRIA? 🤔" sub="NUM AVESTRUZ" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^a1[3-7]$/.test(id)} />;
};
