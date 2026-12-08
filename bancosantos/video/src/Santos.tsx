import React from 'react';
import {FISCAL, CLIENTE, INV1, INV2, JUIZ, DONO, BENTO, POSES, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, BancoCentral, Agencia, Tribunal, Bg, Piso, Abs, Big, Cartao, CelMao, INK, RED, G, W, r, pop, hop,
  SHOCK, HOLD, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "Banco Santos: o quadro de 100 dólares" — o porto de contêineres, a agência, a mansão-galeria, o Banco Central,
   o depósito em Nova York, o tribunal e o escritório do Bento. O banqueiro é um personagem genérico e o quadro é uma
   pintura abstrata inventada (não reproduz a obra real). */
export const AGENTE: Spec = {skin: '#8a5a3c', hair: 'short', hairCol: '#1a100a', suit: {jacket: '#2A2A30', tie: '#2f6fd0'}, pants: '#2A2A30', seed: 311, label: 'ALFÂNDEGA'};
const SPECS = {ban: DONO, fis: FISCAL, ag: AGENTE, cli: CLIENTE, i1: INV1, i2: INV2, juiz: JUIZ, bento: BENTO};
const ORDER = ['i1', 'i2', 'juiz', 'fis', 'ag', 'cli', 'ban', 'bento'];
export const STORY = new Set(Array.from({length: 16}, (_, i) => `k${i + 1}`));

/* o quadro (abstrato, inventado) com etiqueta de valor */
export const Quadro: React.FC<{tag?: string; bad?: boolean; w?: number}> = ({tag, bad, w = 520}) => (
  <svg width={w} height={w * 1.08} viewBox="0 0 520 560" style={{overflow: 'visible'}}>
    <rect x={10} y={10} width={500} height={440} rx={10} fill="#C9A24A" stroke={INK} strokeWidth={12} />
    <rect x={50} y={50} width={420} height={360} fill="#F4E9D0" stroke={INK} strokeWidth={8} />
    <rect x={70} y={70} width={180} height={150} fill="#E0443A" stroke={INK} strokeWidth={7} />
    <circle cx={350} cy={170} r={80} fill="#FFD84D" stroke={INK} strokeWidth={7} />
    <path d="M90 380 L200 250 L300 330 L380 240 L450 380 Z" fill="#2f6fd0" stroke={INK} strokeWidth={7} />
    <path d="M110 120 l40 40 M150 120 l-40 40" stroke={INK} strokeWidth={9} />
    {tag && <g transform="translate(260 500)">
      <rect x={-200} y={-44} width={400} height={88} rx={16} fill={bad ? '#FFE3E0' : '#FFFDF5'} stroke={bad ? RED : INK} strokeWidth={8} />
      <Tx x={0} y={18} s={50} fill={bad ? RED : G} max={370}>{tag}</Tx></g>}
  </svg>
);
/* porto de contêineres */
const Cais: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1000} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 18 + i * 450) % 1400) - 150} cy={130 + i * 60} rx={110} ry={40} fill="#fff" />)}
    <g stroke={INK} strokeWidth={9}>
      <path d="M760 1000 V320 H800 V1000 M640 340 H1100 M1060 340 V520" fill="none" />
      <rect x={1030} y={520} width={60} height={50} fill="#FFD84D" />
    </g>
    <rect x={-60} y={880} width={1200} height={520} fill="#2f86c8" />
    <g transform={`translate(420 ${920 + Math.sin(t * 2) * 6})`} stroke={INK} strokeWidth={9}>
      <path d="M-480 0 H480 L420 160 H-420 Z" fill="#E0443A" />
      {W(4, (i) => W(2, (j) => <rect key={`${i}${j}`} x={-380 + i * 170} y={-130 + j * 65} width={160} height={62} fill={['#2c9877', '#FFD84D', '#2f6fd0', '#C9762E'][(i + j) % 4]} strokeWidth={6} />))}
    </g>
    <rect x={-60} y={1380} width={1200} height={40} fill="#6b4024" stroke={INK} strokeWidth={8} />
    <Piso y={1420} a="#A89880" b="#9A8A72" />
  </Bg>
);
/* mansão-galeria: parede cheia de quadros */
const Galeria: React.FC<{t: number; vazia?: boolean}> = ({t, vazia}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#F2EBDD" />
    <rect x={-60} y={0} width={1200} height={90} fill="#E2D6BE" />
    {W(3, (j) => W(3, (i) => { const x = 40 + i * 350, y = 180 + j * 330;
      return <g key={`${i}${j}`} stroke={INK} strokeWidth={8}>
        <rect x={x} y={y} width={300} height={250} fill={vazia && (i + j) % 2 === 0 ? 'none' : '#C9A24A'} strokeDasharray={vazia && (i + j) % 2 === 0 ? '18 14' : undefined} />
        {!(vazia && (i + j) % 2 === 0) && <><rect x={x + 22} y={y + 22} width={256} height={206} fill={['#F4B8C8', '#9FD8C2', '#FFE07A', '#BFE6F5'][(i + j * 2) % 4]} strokeWidth={5} />
          <circle cx={x + 90 + r(i + j * 3) * 120} cy={y + 110} r={46} fill={['#E0443A', '#2f6fd0', '#2c9877'][(i + j) % 3]} strokeWidth={5} /></>}
      </g>; }))}
    <Piso y={1400} a="#B88A5A" b="#A87A4A" />
  </Bg>
);
/* depósito em Nova York: caixotes e a placa */
const Deposito: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#5A5048" />
    {W(6, (i) => <rect key={i} x={-60 + i * 210} y={0} width={14} height={1400} fill="#4A4038" />)}
    <rect x={260} y={170} width={560} height={110} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
    <Tx x={540} y={248} s={56} fill="#1E3A8A" max={520}>🗽 DEPÓSITO · NOVA YORK</Tx>
    {W(3, (j) => W(3 - j, (i) => <g key={`${i}${j}`} stroke={INK} strokeWidth={8}>
      <rect x={-20 + i * 240 + j * 120} y={1170 - j * 210} width={220} height={200} fill="#C08A54" />
      <path d={`M${-20 + i * 240 + j * 120} ${1170 - j * 210} l220 200 M${200 + i * 240 + j * 120} ${1170 - j * 210} l-220 200`} strokeWidth={5} /></g>))}
    <circle cx={900} cy={420} r={160} fill="#FFE07A" opacity={0.18} />
    <Piso y={1400} a="#6A625A" b="#605850" />
  </Bg>
);

export const SantosStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {ban: [540], fis: [760], ag: [760], cli: [800], i1: [200, 0.54], i2: [880, 0.54], juiz: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big} = st;
  let bg: React.ReactNode = <Cais t={t} />;
  switch (id) {
    case 'k1': case 'k16': {
      const loop = id === 'k16';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      on('ban', {x: 820, expr: 'smug', pose: POINTL, look: -0.4}); st.focus = ['ban'];
      if (f >= ini) { P1('🖼️', 'UM QUADRO DE 8 MILHÕES DE DÓLARES…', '#FFD84D', ini);
        st.ui = <Abs x={360} y={660} s={(loop ? pop(f, ini) : 1) * 0.82}><Quadro tag={after('dec') ? 'US$ 100 ?!' : 'US$ 8 MILHÕES'} bad={after('dec')} /></Abs>; }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('desp')) P1('🚢', '…DESPACHADO PRA FORA DO BRASIL…', '#FFFFFF', c.desp);
      if (after('dec')) { P1('🏷️', '…DECLARADO COMO SE VALESSE US$ 100', '#FF4D5A', c.dec); set('ban', {expr: 'smug', pose: POSES.hips, dy: hop(f, c.dec, 22)}); }
      break;
    }
    case 'k2': {
      bg = <Agencia t={t} />;
      on('ban', {x: 760, expr: 'happy', pose: POINTL, look: -0.4}); on('cli', {x: 300, expr: 'smile', look: 0.4}); st.focus = ['ban', 'cli'];
      P1('📆', '2004', '#FFFFFF', s0); if (!after('pag')) st.stamp = big('2004', s0, '#1E3A8A');
      if (after('pag')) { P1('🤑', 'PAGAVA MAIS QUE OS OUTROS BANCOS', '#5DFF8A', c.pag); st.ui = card(<Valor v="RENDE MAIS 🤑" sub="QUE OS OUTROS BANCOS" w={600} />, c.pag, 0.95);
        set('cli', {expr: 'happy', pose: CHEER, dy: hop(f, c.pag, 26)}); }
      break;
    }
    case 'k3': case 'k4': {
      bg = <Galeria t={t} />;
      on('ban', {x: 540, expr: 'smug', pose: POSES.hips, look: 0}); st.focus = ['ban'];
      if (id === 'k3') { P1('🎨', 'O DONO ERA FAMOSO POR OUTRA COISA…', '#FFD84D', s0);
        if (after('arte')) { P1('🎨', 'ARTE', '#FFD84D', c.arte); st.stamp = big('ARTE!', c.arte, '#C9762E'); set('ban', {pose: CHEER, expr: 'happy'}); }
        if (after('mil')) { P1('🏛️', 'MILHARES DE OBRAS NUMA MANSÃO', '#FFFFFF', c.mil); st.ui = card(<Valor v="MILHARES 🖼️" sub="DE OBRAS NUMA MANSÃO EM SÃO PAULO" col="#C9762E" w={620} />, c.mil, 0.95); } }
      else { set('ban', {expr: 'worried', pose: POSES.shrug}); P1('💥', 'MAS O BANCO ESCONDIA UM ROMBO', '#FF4D5A', s0);
        st.ui = card(<Valor v="ROMBO: R$ 2 BI+ 💥" sub="ESCONDIDO NO BANCO" col={RED} w={620} />, s0 + 6, 0.95); }
      break;
    }
    case 'k5': {
      bg = <BancoCentral t={t} />;
      walkIn('fis', 1300, 760, s0, 18); set('fis', {expr: 'angry', pose: f >= s0 + 18 ? POINTL : POSES.walk, look: -0.4}); on('ban', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['fis', 'ban'];
      P1('🏛️', 'NOVEMBRO DE 2004: INTERVENÇÃO', '#6FB8FF', s0);
      st.ui = card(<Papel title="INTERVENÇÃO" lines={['O BANCO CENTRAL', 'ASSUME O CONTROLE', 'DO BANCO']} hi={0} color="#1E3A8A" />, s0 + 10, 0.85);
      if (after('fal')) { st.ui = null; P1('📉', 'DEPOIS VEIO A FALÊNCIA', '#FF4D5A', c.fal); st.stamp = big('FALIU!', c.fal, RED); set('ban', {expr: 'shock', pose: SHOCK, dy: hop(f, c.fal, 26)}); }
      break;
    }
    case 'k6': {
      bg = after('quad') ? <Galeria t={t} vazia /> : <Agencia t={t} />;
      if (!after('quad')) { on('cli', {x: 540, expr: 'worried', look: 0, s: 0.6}); on('i1', {x: 200, expr: 'worried', look: 0.4, s: 0.56}); on('i2', {x: 880, expr: 'worried', look: -0.4, s: 0.56}); st.focus = ['cli', 'i1', 'i2'];
        P1('🧍', 'QUEM TINHA DINHEIRO LÁ…', '#FFFFFF', s0);
        if (after('fila')) { P1('📋', '…ENTROU NUMA FILA DE CREDORES', '#FF4D5A', c.fila); st.ui = card(<Valor v="FILA DE CREDORES 📋" sub="ESPERANDO RECEBER" col={RED} w={620} />, c.fila, 0.95); } }
      else { on('ban', {x: 540, expr: 'smug', pose: POSES.shrug, look: 0}); st.focus = ['ban'];
        P1('🖼️', 'E OS QUADROS? MUITOS TINHAM SUMIDO', '#FFD84D', c.quad); st.ui = card(<Big txt="?" s={220} />, c.quad + 4, 1.0); }
      break;
    }
    case 'k7': {
      bg = <Deposito t={t} />;
      on('ag', {x: 760, expr: 'surprised', pose: POINTL, look: -0.4}); st.focus = ['ag'];
      P1('🗽', 'ACHADO NUM DEPÓSITO EM NOVA YORK', '#6FB8FF', s0);
      st.ui = <Abs x={360} y={800} s={pop(f, s0 + 6) * 0.9}><Quadro /></Abs>;
      if (after('pap')) { P1('📄', 'NOS PAPÉIS: US$ 100', '#FF4D5A', c.pap);
        st.ui = card(<Papel title="NOTA DE ENVIO" lines={['ITEM: 1 QUADRO', 'VALOR: US$ 100', '😈']} hi={1} color={RED} />, c.pap, 0.85);
        set('ag', {expr: 'shock', pose: SHOCK, dy: hop(f, c.pap, 26)}); }
      break;
    }
    case 'k8': {
      bg = <Tribunal t={t} />;
      on('juiz', {x: 760, expr: 'neutral', pose: POINTL, look: -0.4}); on('ban', {x: 300, expr: 'worried', look: 0.4}); st.focus = ['juiz', 'ban'];
      P1('🇧🇷', 'A OBRA VOLTOU PRO BRASIL', '#5DFF8A', s0); st.ui = card(<Cartao title="🇧🇷 DEVOLVIDA" big="VENDE E PAGA" sub="OS CREDORES" col={G} />, s0, 0.85);
      if (after('cond')) { st.ui = null; P1('⚖️', 'O DONO DO BANCO FOI CONDENADO', '#FF4D5A', c.cond); st.stamp = big('CONDENADO!', c.cond, RED); set('ban', {expr: 'shock', pose: SHOCK, dy: hop(f, c.cond, 26)}); set('juiz', {expr: 'angry'}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('cli', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'cli'];
      if (id === 'k9') { st.C.bento.show = false; st.hoje('cli', 'E SE O SEU BANCO QUEBRAR HOJE?'); }
      if (id === 'k10') st.bentoIn();
      if (id === 'k11') { P1('🛟', 'O FGC DEVOLVE ATÉ R$ 250 MIL', '#5DFF8A', s0);
        st.ui = card(<Valor v="ATÉ R$ 250 MIL 🛟" sub="POR CPF, EM CADA INSTITUIÇÃO" w={620} />, s0, 0.95); set('cli', {expr: 'happy', pose: CHEER, dy: hop(f, s0 + 8, 24)});
        if (after('epoca')) { P1('⏪', 'EM 2004 ERA SÓ R$ 20 MIL', '#FF4D5A', c.epoca); st.ui = card(<Valor v="EM 2004: R$ 20 MIL" sub="O LIMITE DO FGC NA ÉPOCA" col={RED} w={620} />, c.epoca, 0.95); set('cli', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'k12') { P1('🛡️', 'TETO: R$ 1 MILHÃO A CADA 4 ANOS', '#FFD84D', s0);
        st.ui = card(<Cartao title="🛡️ TETO DO FGC" big="R$ 1 MI / 4 ANOS" col="#1E3A8A" />, s0, 0.85);
        if (after('div')) { P1('🏦', 'DIVIDE ENTRE BANCOS DIFERENTES', '#5DFF8A', c.div); st.ui = card(<Cartao title="TEM MAIS QUE ISSO?" big="DIVIDE 🏦 🏦 🏦" sub="ENTRE BANCOS DIFERENTES" col={G} />, c.div, 0.85); set('cli', {expr: 'smile', pose: CHEER}); } }
      if (id === 'k13') { const n = [after('nota'), after('lim')].filter(Boolean).length;
        P1(n ? '✅' : '🚩', n ? 'CONFERE ANTES DE INVESTIR' : 'TAXA ALTA DEMAIS = MAIS RISCO', n ? '#5DFF8A' : '#FF4D5A', after('nota') ? c.nota : s0);
        st.ui = n ? card(<R.Checklist items={['NOTA DE RISCO', 'LIMITE DO FGC']} n={n} />, c.nota, 0.85)
          : card(<Cartao title="🚩 PAGA MUITO ACIMA?" big="= MAIS RISCO" sub="BANCO PEQUENO, TAXA ALTA" col={RED} x />, s0, 0.85);
        set('cli', {expr: n ? 'smile' : 'worried', pose: n ? PHONE : POSES.down, hold: n ? <CelMao /> : undefined}); }
      if (id === 'k14') { P1('📋', 'PASSOU DO LIMITE? VIRA CREDOR', '#FFD84D', s0);
        st.ui = card(<Papel title="MASSA FALIDA" lines={['VOCÊ VIRA CREDOR', 'ESPERA A VENDA', 'DOS BENS']} hi={after('venda') ? 1 : 0} color="#6b4024" />, s0, 0.85);
        if (after('anos')) { P1('⏳', 'PODE LEVAR ANOS', '#FF4D5A', c.anos); st.tag = <Abs x={540} y={980} s={pop(f, c.anos)}><Big txt="⏳" s={150} /></Abs>; set('cli', {expr: 'sad'}); } }
      if (id === 'k15') st.cta('SABIA DESSA?', 'O QUADRO DE US$ 100', 'MANDA PRA QUEM SÓ OLHA A TAXA DO CDB', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="SABIA DESSA? 🤔" sub="O QUADRO DE US$ 100" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^k1[1-5]$/.test(id)} />;
};
