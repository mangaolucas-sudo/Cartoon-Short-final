import React from 'react';
import {POLICIA, JUIZ, CLIENTE, GERENTE_PAN, BENTO, POSES, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, BancoCentral, Porta, Tribunal, Bg, Piso, Abs, Big, Cartao, CelMao, SacoMao, MalaMao, INK, RED, G, W, r, pop, hop,
  SHOCK, HOLD, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "O túnel do Banco Central" (Fortaleza, 2005) — a fachada do BC, a loja de grama sintética, o túnel,
   o cofre, a concessionária, a polícia e o escritório do Bento. Personagens genéricos. */
export const LAD1: Spec = {skin: '#c98b5e', hair: 'short', hairCol: '#1a100a', shirt: '#8A6A4A', emblem: '#C9A86A', pants: '#4A3A2A', seed: 301, mustache: true, mustacheCol: '#1a100a'};
export const LAD2: Spec = {skin: '#e3a97f', hair: 'quiff', hairCol: '#5a2a14', shirt: '#5E7A3A', emblem: '#A8C86A', pants: '#3A3A30', seed: 302};
const SPECS = {l1: LAD1, l2: LAD2, pol: POLICIA, juiz: JUIZ, func: GERENTE_PAN, cli: CLIENTE, bento: BENTO};
const ORDER = ['l2', 'l1', 'pol', 'juiz', 'func', 'cli', 'bento'];
export const STORY = new Set(Array.from({length: 18}, (_, i) => `t${i + 1}`));

/* capacete com lanterna */
export const Capacete: React.FC = () => (
  <g stroke={INK} strokeWidth={12}>
    <path d="M-150 30 Q-150 -130 0 -130 Q150 -130 150 30 Z" fill="#FFD84D" />
    <rect x={-175} y={20} width={350} height={34} rx={14} fill="#E0B030" />
    <circle cx={0} cy={-40} r={34} fill="#FFFDF5" />
  </g>
);
/* pá na mão */
const PaMao: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${-20 + Math.sin(t * 10) * 18})`}>
    <path d="M0 -90 V90" stroke="#8A5A2E" strokeWidth={14} strokeLinecap="round" />
    <path d="M-34 90 H34 L24 150 Q0 168 -24 150 Z" fill="#AEB6C0" stroke={INK} strokeWidth={7} />
  </g>
);
/* loja de fachada: grama sintética */
const Loja: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={40} y={340} width={1000} height={1060} fill="#F2E4C8" />
      <rect x={80} y={380} width={920} height={170} rx={14} fill="#2c9877" />
      <rect x={120} y={640} width={420} height={360} fill="#BFE6F5" />
      {W(3, (i) => <g key={i}><ellipse cx={210 + i * 120} cy={930} rx={50} ry={50} fill="#5DBE5A" /><circle cx={210 + i * 120} cy={930} r={16} fill="#3A8A3A" /></g>)}
      <rect x={640} y={640} width={300} height={760} rx={8} fill="#8A5A2E" />
      <circle cx={900} cy={1040} r={14} fill="#FFD84D" />
    </g>
    <Tx x={540} y={490} s={78} fill="#FFFFFF">🌱 GRAMA SINTÉTICA</Tx>
    <rect x={-60} y={1380} width={1200} height={30} fill="#5DBE5A" stroke={INK} strokeWidth={6} />
    <Piso y={1410} a="#C9C2B4" b="#BDB5A6" />
  </Bg>
);
/* o túnel: corte da terra, escoras, lâmpadas; k = quanto já foi cavado, cofre = chegou no cofre */
export const Buraco: React.FC<{t: number; k?: number; cofre?: boolean}> = ({t, k = 1, cofre}) => {
  const end = -60 + 1200 * k;
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1920} fill="#7A4E2A" />
      {W(40, (i) => <circle key={i} cx={-40 + r(i) * 1180} cy={r(i + 9) * 1900} r={6 + r(i + 3) * 10} fill="#6A4222" />)}
      <rect x={-60} y={0} width={1200} height={230} fill="#9ED4F0" />
      <rect x={-60} y={230} width={1200} height={30} fill="#5A5A60" />
      <Tx x={540} y={190} s={40} fill="#1E3A8A">⬆️ RUA · A 1 QUARTEIRÃO DO BANCO CENTRAL</Tx>
      <path d={`M-60 760 H${end} Q${end + 60} 1120 ${end} 1480 H-60 Z`} fill="#C89A64" stroke={INK} strokeWidth={10} />
      {W(6, (i) => { const x = 40 + i * 200; return x < end - 40 ? <g key={i} stroke={INK} strokeWidth={8}>
        <rect x={x} y={770} width={34} height={700} fill="#8A5A2E" /><rect x={x - 60} y={770} width={154} height={30} fill="#8A5A2E" />
        <circle cx={x + 110} cy={840} r={18} fill={Math.sin(t * 5 + i) > -0.8 ? '#FFE07A' : '#B8A060'} />
        <circle cx={x + 110} cy={840} r={50} fill="#FFE07A" opacity={0.25} stroke="none" /></g> : null; })}
      {cofre && <g stroke={INK} strokeWidth={10}>
        <rect x={860} y={700} width={280} height={820} fill="#6E7782" />
        <circle cx={1000} cy={1110} r={130} fill="#AEB6C0" /><circle cx={1000} cy={1110} r={50} fill="#5B636D" />
      </g>}
      {cofre && <Tx x={1000} y={760} s={34} fill="#FFFFFF">COFRE</Tx>}
      <rect x={-60} y={1480} width={1200} height={440} fill="#6A4222" />
    </Bg>
  );
};
/* dentro do cofre: prateleiras de dinheiro (ou vazias) e o buraco no chão */
const CofreSala: React.FC<{t: number; vazio?: boolean}> = ({t, vazio}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#8A929C" />
    {W(4, (j) => <g key={j} stroke={INK} strokeWidth={8}><rect x={-60} y={360 + j * 240} width={1200} height={24} fill="#5B636D" />
      {!vazio && W(9, (k) => <rect key={k} x={-20 + k * 130} y={250 + j * 240} width={110} height={110} rx={6} fill={(k + j) % 2 ? '#7CC36B' : '#6AB45A'} strokeWidth={5} />)}</g>)}
    <Tx x={540} y={140} s={56} fill="#FFFFFF">🏦 COFRE · BANCO CENTRAL</Tx>
    <Piso y={1400} a="#6E7782" b="#646C76" />
    <ellipse cx={200} cy={1560} rx={150} ry={60} fill="#2A1A0E" stroke={INK} strokeWidth={8} />
  </Bg>
);
/* concessionária */
const Carro: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={8}>
    <path d="M-150 0 V-60 Q-140 -80 -90 -84 L-50 -140 H60 L110 -84 Q150 -80 150 -60 V0 Z" fill={c} />
    <path d="M-40 -128 H50 L90 -86 H-74 Z" fill="#BFE6F5" strokeWidth={6} />
    <circle cx={-90} cy={0} r={34} fill="#2A2A30" /><circle cx={90} cy={0} r={34} fill="#2A2A30" />
  </g>
);
const Concessionaria: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#E6EEF4" />
    <rect x={-60} y={150} width={1200} height={130} fill="#E0443A" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={238} s={60} fill="#FFFFFF">🚗 VEÍCULOS · À VISTA</Tx>
    {W(3, (i) => <rect key={i} x={0 + i * 360} y={360} width={320} height={620} fill="#BFE6F5" stroke={INK} strokeWidth={8} />)}
    <Carro x={240} y={1200} c="#2f6fd0" /><Carro x={840} y={1200} c="#FFD84D" />
    <Piso y={1400} a="#E8EEF2" b="#DCE4EA" />
  </Bg>
);

export const TunelStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {l1: [360], l2: [740], pol: [780], juiz: [780], func: [700], cli: [800], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big, balao} = st;
  const cap = <Capacete />;
  const dig = (k: string, xx: number, ph = 0) => on(k, {x: xx, expr: 'angry', pose: {L: [60 + Math.sin(t * 10 + ph) * 30, -40], R: [60 + Math.sin(t * 10 + ph) * 30, -40]}, hold: <PaMao t={t + ph} />, hat: cap, look: 0.3});
  let bg: React.ReactNode = <Buraco t={t} />;
  const kf = (at: number, d = 24) => Math.min(1, Math.max(0, (f - at) / d));
  switch (id) {
    case 't1': case 't18': {
      const loop = id === 't18';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      dig('l1', 300); dig('l2', 720, 1.5); st.focus = ['l1', 'l2'];
      if (f >= ini) { P1('⛏️', 'ELES CAVARAM UM TÚNEL DE 80 METROS…', '#FFD84D', ini);
        st.ui = <Abs x={540} y={560} s={(loop ? pop(f, ini) : 1) * 1.1}><Valor v="TÚNEL: 80 M ⛏️" sub="ATÉ O COFRE DO BANCO CENTRAL" col="#C9762E" w={620} /></Abs>; }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('lev')) { P1('💰', '…E LEVARAM R$ 164 MILHÕES', '#5DFF8A', c.lev); st.ui = card(<Valor v="R$ 164 MILHÕES 💰" sub="DO BANCO CENTRAL" w={620} />, c.lev, 0.95, 540, 560);
        ['l1', 'l2'].forEach((k, i) => set(k, {pose: CHEER, expr: 'happy', hold: undefined, dy: hop(f, c.lev + i * 3, 26)})); }
      break;
    }
    case 't2': {
      bg = <BancoCentral t={t} />;
      P1('📍', 'FORTALEZA, 2005', '#FFFFFF', s0); if (!after('alug')) st.stamp = big('2005', s0, '#1E3A8A');
      if (after('alug')) { walkIn('l1', -200, 300, c.alug, 18); set('l1', {expr: 'smug', look: 0.4, hold: f >= c.alug + 18 ? <MalaMao /> : undefined, pose: f >= c.alug + 18 ? HOLD : POSES.walk});
        walkIn('l2', -300, 120, c.alug + 6, 18); set('l2', {expr: 'smile', look: 0.4}); st.focus = ['l1'];
        P1('🏠', 'ALUGARAM UMA CASA AO LADO', '#FFD84D', c.alug); st.ui = card(<Valor v="1 QUARTEIRÃO 📍" sub="DO BANCO CENTRAL" w={600} />, c.alug, 0.95); }
      break;
    }
    case 't3': case 't4': {
      bg = <Loja t={t} />;
      on('l1', {x: 300, expr: 'happy', pose: POSES.wave, look: 0.3}); on('l2', {x: 780, expr: 'smile', pose: HOLD, look: -0.3}); st.focus = ['l1', 'l2'];
      if (id === 't3') { P1('🌱', 'ABRIRAM UMA LOJA DE GRAMA SINTÉTICA', '#5DFF8A', s0); st.tag = balao('🌱 PROMOÇÃO!', s0 + 6, 540, 1000, G); }
      else { set('l1', {expr: 'smug', pose: POSES.hips}); P1('🎭', 'MAS A LOJA ERA FACHADA', '#FF4D5A', s0);
        if (after('fach')) { st.stamp = big('FACHADA!', c.fach, RED); set('l2', {expr: 'smug', pose: {L: [8, 0], R: [150, -60]}}); }
        if (after('dentro')) { P1('🤫', 'LÁ DENTRO, ELES CAVAVAM', '#FFD84D', c.dentro); st.tag = balao('🤫 SHHH…', c.dentro, 540, 1000); } }
      break;
    }
    case 't5': case 't6': {
      bg = <Buraco t={t} k={id === 't5' ? 0.45 + 0.4 * kf(s0, 120) : 1} cofre={id === 't6'} />;
      dig('l1', 200); dig('l2', 560, 1.5); st.focus = ['l1', 'l2'];
      if (id === 't5') { P1('🌙', 'DIA E NOITE', '#FFFFFF', s0);
        if (after('meses')) { P1('📆', 'POR TRÊS MESES', '#FFD84D', c.meses); st.ui = card(<Valor v="3 MESES ⛏️" sub="CAVANDO SEM PARAR" col="#C9762E" w={560} />, c.meses, 0.95); }
        if (after('luz')) { P1('💡', 'COM LUZ E ATÉ VENTILAÇÃO', '#FFD84D', c.luz); st.ui = card(<Big txt="💡 🌀" s={150} />, c.luz, 1.0); } }
      else { P1('🗓️', 'NUM FIM DE SEMANA DE AGOSTO…', '#FFFFFF', s0);
        if (after('cofre')) { P1('🏦', '…CHEGOU EMBAIXO DO COFRE', '#5DFF8A', c.cofre); st.focus = ['l2']; set('l2', {expr: 'happy'}); }
        if (after('queb')) { P1('🔨', 'QUEBRARAM O CONCRETO', '#FF4D5A', c.queb); st.stamp = big('CRACK!', c.queb, RED); } }
      break;
    }
    case 't7': case 't8': {
      bg = <CofreSala t={t} vazio={id === 't8'} />;
      if (id === 't7') { on('l1', {x: 300, expr: 'happy', pose: HOLD, hold: <SacoMao />, hat: cap, look: 0.3}); on('l2', {x: 760, expr: 'happy', pose: HOLD, hold: <SacoMao />, hat: cap, look: -0.3}); st.focus = ['l1', 'l2'];
        P1('💰', 'LEVARAM MAIS DE 3 TONELADAS', '#5DFF8A', s0); st.ui = card(<Valor v="3 TONELADAS 💵" sub="DE NOTAS DE R$ 50" w={600} />, s0 + 4, 0.95); }
      else { on('func', {x: 620, expr: 'shock', pose: SHOCK, look: -0.3, dy: hop(f, s0 + 6, 28)}); st.focus = ['func'];
        P1('😱', 'SEGUNDA-FEIRA: COFRE VAZIO', '#FF4D5A', s0); if (!after('maior')) st.stamp = big('VAZIO!', s0 + 4, RED);
        if (after('maior')) { P1('🏆', 'O MAIOR FURTO DA HISTÓRIA DO BRASIL', '#FFD84D', c.maior); st.ui = card(<Valor v="MAIOR FURTO 🇧🇷" sub="DA HISTÓRIA DO BRASIL" col={RED} w={600} />, c.maior, 0.95); } }
      break;
    }
    case 't9': {
      bg = <Concessionaria t={t} />;
      on('l1', {x: 540, expr: 'smug', pose: HOLD, hold: <SacoMao />, look: 0}); st.focus = ['l1'];
      P1('🤔', 'O QUE ENTREGOU A QUADRILHA?', '#FFD84D', s0); st.ui = card(<Big txt="?" s={220} />, s0 + 4, 1.0);
      if (after('carros')) { P1('🚗', 'COMPRARAM VÁRIOS CARROS À VISTA', '#FF4D5A', c.carros); st.ui = card(<Valor v="🚗🚗🚗 À VISTA" sub="TUDO EM DINHEIRO VIVO 💵" col={RED} w={620} />, c.carros, 0.95);
        set('l1', {pose: CHEER, expr: 'happy', hold: undefined, dy: hop(f, c.carros, 26)}); }
      break;
    }
    case 't10': {
      bg = <Porta t={t} sirene placa="ESCONDERIJO" />;
      walkIn('pol', 1300, 760, s0, 16); set('pol', {expr: 'angry', pose: f >= s0 + 16 ? POINTL : POSES.walk, look: -0.4}); on('l1', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['pol', 'l1'];
      P1('🚓', 'A POLÍCIA FOI ATRÁS', '#6FB8FF', s0);
      if (after('presa')) { P1('🚔', 'MUITA GENTE FOI PRESA', '#6FB8FF', c.presa); set('l1', {expr: 'shock', pose: SHOCK, dy: hop(f, c.presa, 26)}); st.stamp = big('PRESOS!', c.presa, '#1E3A8A'); }
      if (after('parte')) { P1('💸', 'SÓ UMA PARTE DO DINHEIRO VOLTOU', '#FF4D5A', c.parte); st.ui = card(<Valor v="SÓ ~15% VOLTOU" sub="DO DINHEIRO FURTADO" col={RED} w={600} />, c.parte, 0.95); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('cli', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'cli'];
      if (id === 't11') { st.C.bento.show = false; st.hoje('cli', 'E SE ROUBAREM O SEU BANCO HOJE?'); }
      if (id === 't12') st.bentoIn();
      if (id === 't13') { P1('💳', 'SEU DINHEIRO NÃO FICA NO COFRE', '#5DFF8A', s0);
        st.ui = card(<Cartao title="💳 SUA CONTA" big="NÃO É O COFRE" sub="É UM REGISTRO: O BANCO TE DEVE" col="#1E3A8A" />, s0, 0.85);
        if (after('dev')) set('cli', {expr: 'happy', pose: CHEER, dy: hop(f, c.dev, 26)}); }
      if (id === 't14') { P1('⚖️', 'O BANCO RESPONDE', '#FFD84D', s0);
        st.ui = card(<Papel title="SÚMULA 479 · STJ" lines={['BANCO RESPONDE', 'POR FRAUDE E CRIME', 'NA OPERAÇÃO DELE']} hi={after('sum') ? 0 : -1} color="#6b4024" />, s0, 0.85); }
      if (id === 't15') { const n = [after('lista'), after('notas')].filter(Boolean).length;
        P1('🔐', n ? 'GUARDA A LISTA E AS NOTAS' : 'COFRE ALUGADO ARROMBADO?', n ? '#5DFF8A' : '#FFD84D', after('lista') ? c.lista : s0);
        st.ui = n ? card(<R.Checklist items={['LISTA DO QUE TEM', 'NOTAS E FOTOS']} n={n} />, c.lista, 0.85)
          : card(<Cartao title="🔐 COFRE ALUGADO" big="BANCO INDENIZA" sub="SE FOR ARROMBADO" col={G} />, after('ind') ? c.ind : s0, 0.85);
        set('cli', {expr: 'smile', pose: PHONE, hold: <CelMao />}); }
      if (id === 't16') { P1('⚠️', 'DINHEIRO DE CRIME? CUIDADO', '#FF4D5A', s0);
        st.ui = card(<Cartao title="⚠️ ATENÇÃO" big="DINHEIRO DE CRIME" sub="QUEM RECEBE SABENDO TAMBÉM RESPONDE" col={RED} x />, s0, 0.85);
        if (after('perd')) { P1('🚗', 'E PODE PERDER O QUE COMPROU', '#FF4D5A', c.perd); set('cli', {expr: 'shock', pose: SHOCK}); } }
      if (id === 't17') st.cta('JÁ CONHECIA ESSA HISTÓRIA?', 'O TÚNEL DO BC', 'MANDA PRA QUEM AMA FILME DE ASSALTO', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="JÁ CONHECIA? 🤔" sub="O TÚNEL DO BANCO CENTRAL" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^t1[3-7]$/.test(id)} />;
};
