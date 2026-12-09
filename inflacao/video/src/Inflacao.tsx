import React from 'react';
import {BENTO, POSES, REPOSITOR, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Note, PriceGun} from './props2';
import {PriceTag} from './props';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Agencia, Bg, Piso, Abs, Big, Cartao, SacoMao, INK, RED, G, W, pop, hop,
  SHOCK, POINT, POINTL, CHEER} from './Kit';

/* EP "O preço mudava de manhã pra tarde" (hiperinflação → Plano Real) — o supermercado dos anos 80,
   a agência do banco e o escritório do Bento. Personagens genéricos. */
export const LURDES: Spec = {skin: '#e3b08a', hair: 'bun', hairCol: '#6b3b1d', shirt: '#E36A8E', emblem: '#FFE11A', pants: '#4A3A5A', seed: 181, glasses: true};
const SPECS = {dona: LURDES, rep: REPOSITOR, bento: BENTO};
const ORDER = ['rep', 'dona', 'bento'];
export const STORY = new Set(Array.from({length: 19}, (_, i) => `i${i + 1}`));

/* maquininha de remarcar preço na mão */
const MaqMao: React.FC = () => (
  <g transform="translate(0 -60)" stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M-50 -40 H60 Q80 -40 80 -20 V10 H-50 Z" fill="#F07A22" />
    <rect x={-36} y={-30} width={84} height={24} rx={5} fill="#2B2B2B" />
    <path d="M10 10 L0 80 H34 L40 10 Z" fill="#C55A14" />
  </g>
);
/* preço de cada produto da prateleira: sobe a cada remarcação */
const preco = (base: number, k: number) => Math.round(base * 1.3 ** k).toLocaleString('pt-BR');
/* supermercado dos anos 80: prateleiras com produtos e etiquetas que mudam */
export const MercadoAntigo: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const cols = ['#E0443A', '#F2B040', '#2f6fd0', '#2c9877', '#7A3EA8', '#E0662A'];
  const nomes = ['ARROZ', 'FEIJÃO', 'ÓLEO', 'CAFÉ', 'AÇÚCAR', 'LEITE'];
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1400} fill="#F4E3C8" />
      <rect x={-60} y={120} width={1200} height={140} fill="#E0662A" stroke={INK} strokeWidth={8} />
      <Tx x={540} y={216} s={66} fill="#FFFDF5">🛒 SUPERMERCADO</Tx>
      {/* relógio de parede */}
      <g transform="translate(980 340)" stroke={INK} strokeWidth={8}>
        <circle r={54} fill="#FFFDF5" />
        <path d={`M0 0 L${Math.sin(t * 0.8) * 34} ${-Math.cos(t * 0.8) * 34} M0 0 L${Math.sin(t * 6) * 44} ${-Math.cos(t * 6) * 44}`} strokeLinecap="round" />
      </g>
      {W(3, (j) => <g key={j}>
        <rect x={-60} y={560 + j * 230} width={1200} height={24} fill="#8A5A2E" stroke={INK} strokeWidth={6} />
        {W(6, (i) => { const x = -10 + i * 190; const c = cols[(i + j * 2) % 6];
          return <g key={i} stroke={INK} strokeWidth={6}>
            <path d={`M${x} ${560 + j * 230} V${440 + j * 230} Q${x + 70} ${420 + j * 230} ${x + 140} ${440 + j * 230} V${560 + j * 230} Z`} fill="#FFF4DC" />
            <rect x={x + 14} y={470 + j * 230} width={112} height={44} rx={8} fill={c} strokeWidth={4} />
            <Tx x={x + 70} y={502 + j * 230} s={22} fill="#fff" max={100}>{nomes[(i + j) % 6]}</Tx>
            <rect x={x + 18} y={590 + j * 230} width={104} height={48} rx={6} fill="#FFE07A" strokeWidth={4} />
            <Tx x={x + 70} y={626 + j * 230} s={30} max={92}>{preco(20 + ((i * 7 + j * 13) % 9) * 10, k)}</Tx>
          </g>; })}
      </g>)}
      <Piso y={1400} a="#E8DCC0" b="#D9C8A8" />
    </Bg>
  );
};
/* carrinho cheio */
const Carrinho: React.FC = () => (
  <svg width={520} height={420} viewBox="0 0 520 420" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      {W(7, (i) => <rect key={i} x={70 + i * 56} y={60 - (i % 3) * 30} width={60} height={110 + (i % 3) * 30} rx={8} fill={['#E0443A', '#F2B040', '#2f6fd0', '#2c9877', '#7A3EA8', '#E0662A', '#FFF4DC'][i]} />)}
      <path d="M20 40 H70 L110 300 H440 L480 120 H80" fill="#B8C8D8" fillOpacity={0.6} />
      <circle cx={150} cy={360} r={34} fill="#3A3A40" /><circle cx={400} cy={360} r={34} fill="#3A3A40" />
    </g>
  </svg>
);
/* cédulas lado a lado (estilizadas, sem reproduzir as reais) */
const Notas: React.FC<{items: [string, string][]; n: number}> = ({items, n}) => (
  <div style={{display: 'grid', gridTemplateColumns: '440px 440px', gap: 24, width: 904}}>
    {items.map(([nome, v], i) => <div key={nome} style={{opacity: i < n ? 1 : 0, transform: `scale(${i < n ? 1 : 0.6})`}}><Note w={440} name={nome} head={v} /></div>)}
  </div>
);

export const InflacaoStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {dona: [320], rep: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big} = st;
  const maq = <MaqMao />;
  let bg: React.ReactNode = <MercadoAntigo t={t} />;
  const ago = (at: number) => (f >= at ? f - at : -1);
  switch (id) {
    case 'i1': case 'i19': {
      const loop = id === 'i19';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      bg = <MercadoAntigo t={t} k={after('tarde') ? 1 : 0} />;
      on('dona', {x: 300, expr: 'happy', pose: POINT, look: 0.4, dy: loop ? hop(f, ini, 24) : 0}); st.focus = ['dona'];
      if (f >= ini) {
        P1('☀️', 'DE MANHÃ: O ARROZ…', '#FFD84D', ini);
        st.ui = card(<PriceTag item="ARROZ 5 KG" prices={['100', '140']} idx={0} local={[after('tarde') ? ago(c.tarde) : -1]} />, loop ? ini : -8, 1.1);
      } else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('tarde')) { P1('🌇', 'À TARDE…', '#FFD84D', c.tarde); walkIn('rep', 1200, 800, c.tarde - 10, 10); set('rep', {pose: POINTL, hold: maq, look: -0.4, expr: 'neutral'}); st.focus = ['rep', 'dona']; }
      if (after('caro')) { P1('💸', '…JÁ CUSTAVA MAIS CARO', '#FF4D5A', c.caro); st.stamp = big('MAIS CARO!', c.caro, RED, 930); set('dona', {expr: 'shock', pose: SHOCK, dy: hop(f, c.caro, 26)}); }
      break;
    }
    case 'i2': {
      bg = <Agencia t={t} />;
      on('dona', {x: 600, expr: 'neutral', look: 0.2}); st.focus = ['dona'];
      P1('📼', 'BRASIL, FINAL DOS ANOS 80', '#FFFFFF', s0); if (!after('dona')) st.stamp = big('ANOS 80', s0, '#7A3EA8');
      if (after('dona')) { P1('💵', 'DONA LURDES RECEBIA O SALÁRIO…', '#5DFF8A', c.dona); set('dona', {expr: 'happy', pose: POSES.down, hold: <SacoMao />}); st.ui = card(<Valor v="SALÁRIO 💵" sub="DIA DO PAGAMENTO" w={520} />, c.dona, 1.0); }
      if (after('corre')) { P1('🏃‍♀️', '…E SAÍA CORRENDO', '#FFD84D', c.corre); st.ui = null; walkIn('dona', 600, 1250, c.corre, 30); set('dona', {hold: <SacoMao />, expr: 'worried'}); }
      break;
    }
    case 'i3': {
      on('dona', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['dona'];
      P1('⏳', 'NÃO DAVA PRA ESPERAR NEM UM DIA', '#FF4D5A', s0);
      if (!after('maq')) st.ui = card(<R.Clock w={300} t={t} speed={6} />, s0 + 3, 1.0);
      if (after('maq')) { P1('🏷️', 'O FUNCIONÁRIO DA MAQUININHA', '#FFD84D', c.maq); walkIn('rep', 1200, 790, c.maq, 14); set('rep', {hold: maq, look: -0.4, expr: 'smile', pose: POINTL}); st.focus = ['rep', 'dona'];
        st.ui = card(<PriceGun w={300} press={Math.abs(Math.sin(t * 6))} />, c.maq + 8, 1.0); set('dona', {expr: 'shock', pose: SHOCK}); }
      break;
    }
    case 'i4': {
      const n = after('etiq') ? Math.min(3, 1 + Math.floor((f - c.etiq) / 12)) : 0;
      bg = <MercadoAntigo t={t} k={n} />;
      on('rep', {x: 640, expr: 'smile', pose: POINTL, hold: maq, look: -0.4, dy: n ? hop(f, c.etiq + (n - 1) * 12, 14) : 0}); on('dona', {x: 250, expr: 'worried', look: 0.4}); st.focus = ['rep', 'dona'];
      P1('🏷️', 'DE PRATELEIRA EM PRATELEIRA', '#FFD84D', s0);
      if (after('etiq')) { P1('🏷️', 'ETIQUETA NOVA', '#FF4D5A', c.etiq);
        st.ui = card(<PriceTag item="FEIJÃO 1 KG" prices={['50', '65', '80', '95']} idx={0} local={[0, 1, 2].map((i) => ago(c.etiq + i * 12))} />, c.etiq, 0.95); }
      break;
    }
    case 'i5': {
      bg = <MercadoAntigo t={t} k={after('duas') ? 5 : 4} />;
      on('rep', {x: 760, expr: 'smile', pose: POINTL, hold: maq, look: -0.4}); on('dona', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['rep', 'dona'];
      P1('📆', 'TODO DIA', '#FFD84D', s0); if (!after('duas')) st.stamp = big('TODO DIA!', s0, RED);
      if (after('duas')) { P1('🕘', 'ÀS VEZES, 2 VEZES NO MESMO DIA', '#FF4D5A', c.duas); st.ui = card(<Valor v="2X NO DIA 🏷️" sub="MANHÃ E TARDE" col={RED} w={560} />, c.duas, 1.0);
        set('dona', {expr: 'shock', pose: SHOCK, dy: hop(f, c.duas, 22)}); }
      break;
    }
    case 'i6': {
      bg = <MercadoAntigo t={t} k={6} />;
      on('dona', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['dona'];
      P1('📅', 'MARÇO DE 1990', '#FFFFFF', s0); if (!after('p80')) st.stamp = big('MARÇO 1990', s0, '#1E3A8A');
      if (after('p80')) { P1('📈', 'MAIS DE 80% NUM ÚNICO MÊS', '#FF4D5A', c.p80); st.ui = card(<Valor v="+80% 📈" sub="EM UM ÚNICO MÊS" col={RED} w={560} />, c.p80, 1.05);
        set('dona', {expr: 'shock', pose: SHOCK, dy: hop(f, c.p80, 26)}); }
      break;
    }
    case 'i7': {
      bg = <MercadoAntigo t={t} k={7} />;
      on('dona', {x: 320, expr: 'surprised', pose: POINT, look: 0.4}); st.focus = ['dona'];
      P1('🗓️', 'NO COMEÇO DO MÊS: 100', '#5DFF8A', s0);
      st.ui = card(<Cartao title="🛒 O MESMO PRODUTO" big={after('c180') ? '100 → 180' : '100'} sub={after('c180') ? 'DO COMEÇO AO FIM DO MÊS' : 'NO COMEÇO DO MÊS'} col={after('c180') ? RED : G} x={after('c180')} />, after('c180') ? c.c180 : s0, 0.9);
      if (after('c180')) { P1('💸', 'NO FINAL DO MÊS: 180', '#FF4D5A', c.c180); set('dona', {expr: 'shock', pose: SHOCK, dy: hop(f, c.c180, 24)}); }
      break;
    }
    case 'i8': {
      on('dona', {x: 330, expr: 'worried', look: 0.4}); st.focus = ['dona'];
      P1('🫠', 'O DINHEIRO DERRETIA NA MÃO', '#FF4D5A', s0);
      if (!after('carr')) { const m = Math.max(0.35, 1 - Math.max(0, f - s0 - 6) / 60);
        st.ui = <Abs x={540} y={640} s={pop(f, s0 + 3) * m * 1.25}><Note w={500} name="CRUZADO NOVO" head="100" /></Abs>; }
      if (after('carr')) { P1('🛒', 'QUEM PODIA, ENCHIA O CARRINHO', '#FFD84D', c.carr); st.ui = card(<Carrinho />, c.carr, 1.0); set('dona', {expr: 'happy', pose: CHEER, dy: hop(f, c.carr, 22)}); }
      break;
    }
    case 'i9': {
      bg = <Agencia t={t} />;
      on('dona', {x: 820, expr: 'surprised', look: -0.4}); st.focus = ['dona'];
      P1('🔄', 'O PAÍS TROCOU DE MOEDA VÁRIAS VEZES', '#FFD84D', s0);
      if (after('moedas')) { const n = Math.min(4, 1 + Math.floor((f - c.moedas) / 18));
        st.ui = <Abs x={540} y={680} s={1.0}><Notas items={[['CRUZADO', '1.000'], ['CRUZADO NOVO', '500'], ['CRUZEIRO', '5.000'], ['CRUZEIRO REAL', '50.000']]} n={n} /></Abs>;
        set('dona', {expr: n >= 4 ? 'shock' : 'surprised', pose: n >= 4 ? SHOCK : POSES.down}); }
      break;
    }
    case 'i10': {
      bg = <Agencia t={t} />;
      on('dona', {x: 330, expr: 'neutral', look: 0.4}); st.focus = ['dona'];
      P1('📅', 'ATÉ QUE, EM 1994…', '#FFFFFF', s0); if (!after('urv')) st.stamp = big('1994', s0, '#1E3A8A');
      if (after('urv') && !after('real')) { P1('🧮', '…VEIO A URV', '#FFD84D', c.urv); st.ui = card(<Cartao title="🧮 1º DE MARÇO DE 1994" big="URV" sub="UNIDADE REAL DE VALOR" col="#1E3A8A" />, c.urv, 0.9); }
      if (after('real')) { P1('🎉', 'JULHO: NASCEU O REAL', '#5DFF8A', c.real); st.ui = <Abs x={540} y={640} s={pop(f, c.real) * 1.15}><Note w={500} name="REAL" head="1" /></Abs>;
        set('dona', {expr: 'happy', pose: CHEER, dy: hop(f, c.real, 26)}); }
      break;
    }
    case 'i11': {
      bg = <Agencia t={t} />;
      on('dona', {x: 820, expr: 'surprised', look: -0.4}); st.focus = ['dona'];
      P1('💱', 'R$ 1 = CR$ 2.750', '#FFD84D', s0);
      st.ui = <Abs x={480} y={680} s={pop(f, s0 + 3) * 1.15}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <Note w={440} name="REAL" head="1" /><Big txt="=" s={110} />
        {after('v') && <Note w={480} name="CRUZEIRO REAL" head="2.750" />}</div></Abs>;
      if (after('v')) set('dona', {expr: 'shock', pose: SHOCK, dy: hop(f, c.v, 22)});
      break;
    }
    case 'i12': {
      bg = <MercadoAntigo t={t} k={1} />;
      on('dona', {x: 320, expr: 'happy', look: 0.4}); st.focus = ['dona'];
      P1('🤔', 'E A INFLAÇÃO ACABOU?', '#FFD84D', s0); if (!after('nao')) st.ui = <Abs x={540} y={640} s={pop(f, s0 + 3)}><Big txt="?" s={220} /></Abs>;
      if (after('nao')) { st.stamp = big('NÃO!', c.nao, RED, 930); set('dona', {expr: 'shock', pose: SHOCK}); }
      if (after('dev')) { P1('🐢', 'SÓ FICOU MAIS DEVAGAR', '#FFD84D', c.dev); st.ui = card(<Valor v="🐢 MAIS DEVAGAR" sub="MAS NÃO PAROU" w={560} />, c.dev, 1.0); }
      if (after('come')) { P1('😬', 'E AINDA COME O SEU DINHEIRO', '#FF4D5A', c.come); const m = Math.max(0.45, 1 - (f - c.come) / 40);
        st.ui = <Abs x={540} y={640} s={pop(f, c.come) * m * 1.3}><Note w={500} name="REAL" head="100" /></Abs>; set('dona', {expr: 'worried', pose: POSES.down}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('dona', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'dona'];
      if (id === 'i13') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'i14') { P1('📈', 'INFLAÇÃO = PREÇO SUBINDO', '#FFD84D', s0);
        st.ui = card(after('enc') ? <Valor v="RENDE MENOS? 📉" sub="SEU DINHEIRO ENCOLHE" col={RED} w={600} />
          : <Cartao title="📈 INFLAÇÃO" big="PREÇO SUBINDO" sub="COM O TEMPO" col="#1E3A8A" />, after('enc') ? c.enc : s0, 0.9);
        if (after('enc')) { P1('📉', 'RENDE MENOS QUE ELA? ENCOLHE', '#FF4D5A', c.enc); set('dona', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'i15') { P1('🏦', 'PARADO NA CONTA CORRENTE: ZERO', '#FF4D5A', s0);
        st.ui = card(after('ano') ? <Valor v="COMPRA MENOS 🛒" sub="A CADA ANO" col={RED} w={600} />
          : <Cartao title="🏦 CONTA CORRENTE" big="RENDE ZERO" sub="DINHEIRO PARADO" col={RED} x />, after('ano') ? c.ano : s0, 0.9);
        if (after('ano')) P1('📉', 'TODO ANO, COMPRA UM POUCO MENOS', '#FF4D5A', c.ano); }
      if (id === 'i16') { const n = after('liq') ? 2 : 1;
        P1('🛟', 'RESERVA DE EMERGÊNCIA', '#5DFF8A', s0);
        st.ui = card(<R.Checklist items={['RENDER PELO MENOS A INFLAÇÃO', 'LIQUIDEZ: SACAR QUANDO PRECISAR']} n={n} />, s0, 0.85); set('dona', {expr: 'smile'}); }
      if (id === 'i17') { P1('🔍', 'ALUGUEL, SALÁRIO, APOSENTADORIA', '#FFD84D', s0);
        st.ui = card(after('ind') ? <Cartao title="🔍 CONFERE O ÍNDICE" big={after('diz') ? 'GANHOU OU PERDEU?' : 'DO REAJUSTE'} sub="ALUGUEL · SALÁRIO · APOSENTADORIA" col={G} />
          : <Cartao title="📄 NO REAJUSTE" big="DE QUANTO FOI?" sub="ALUGUEL · SALÁRIO · APOSENTADORIA" col="#1E3A8A" />, after('ind') ? c.ind : s0, 0.85);
        if (after('ind')) P1('🔍', 'CONFERE O ÍNDICE', '#5DFF8A', c.ind);
        if (after('diz')) { P1('⚖️', 'ELE DIZ SE VOCÊ GANHOU OU PERDEU', '#FFD84D', c.diz); set('dona', {expr: 'surprised'}); } }
      if (id === 'i18') st.cta('LEMBRA DA MAQUININHA?', 'NA SUA CASA', 'MANDA PROS SEUS PAIS', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="LEMBRA? 🤔" sub="DA MAQUININHA" w={560} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^i1[4-8]$/.test(id)} />;
};
