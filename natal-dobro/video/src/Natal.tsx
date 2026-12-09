import React from 'react';
import {BENTO, POSES, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Sonho} from './mprops';
import {Valor} from './jprops';
import {useStage, Render, Escritorio, Sala, Bg, Piso, Abs, Cartao, CelMao, INK, RED, G, W, r, pop, hop,
  SHOCK, PHONE, POINT, POINTL, CHEER} from './Kit';

/* EP "Trabalhou no Natal, recebe em dobro?" — a loja enfeitada, a casa do Júnior e o escritório do Bento.
   História fictícia baseada em situação real. Personagens genéricos. */
export const JUNIOR: Spec = {skin: '#c98b5e', hair: 'quiff', hairCol: '#2a1a12', shirt: '#2c9877', emblem: '#FFE11A', pants: '#2b3550', seed: 171, label: 'LOJA'};
export const PATRAO: Spec = {skin: '#e3b08a', hair: 'grey', hairCol: '#c9c6c0', suit: {jacket: '#3A3A40', tie: RED}, pants: '#3A3A40', seed: 172, mustache: true, mustacheCol: '#8a8a8a'};
const SPECS = {ele: JUNIOR, patrao: PATRAO, bento: BENTO};
const ORDER = ['patrao', 'ele', 'bento'];
export const STORY = new Set(Array.from({length: 15}, (_, i) => `n${i + 1}`));

/* gorro de Papai Noel (coordenadas do chapéu do Kit) */
export const Gorro: React.FC = () => (
  <g stroke={INK} strokeWidth={12} strokeLinejoin="round">
    <path d="M-190 10 Q-120 -230 60 -250 Q200 -250 250 -80 L190 -60 Q150 -170 60 -150 Q120 -60 190 10 Z" fill={RED} />
    <rect x={-215} y={-20} width={430} height={80} rx={40} fill="#FFFDF5" />
    <circle cx={225} cy={-60} r={52} fill="#FFFDF5" />
  </g>
);

/* loja de presentes enfeitada pro Natal: vitrine, árvore com pisca-pisca, prateleira de presentes e balcão */
export const LojaNatal: React.FC<{t: number; noite?: boolean}> = ({t, noite}) => {
  const blink = (i: number) => (Math.floor(t * 3 + i) % 3 === 0 ? 1 : 0.35);
  const bulbs = ['#FF4D5A', '#FFD84D', '#5DFF8A', '#6FB8FF'];
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1400} fill={noite ? '#E6D3B8' : '#F6E7D2'} />
      <rect x={-60} y={130} width={1200} height={130} fill="#2c9877" stroke={INK} strokeWidth={8} />
      <Tx x={540} y={218} s={60} fill="#FFFDF5">🎁 PRESENTES</Tx>
      {/* varal de luzes */}
      <path d="M-60 300 Q180 380 420 300 Q660 380 900 300 Q1020 340 1140 300" fill="none" stroke="#2A5A2A" strokeWidth={8} />
      {W(13, (i) => { const x = -40 + i * 92; const y = 300 + Math.sin(((x + 60) / 480) * Math.PI) ** 2 * 60 + 14;
        return <circle key={i} cx={x} cy={y} r={14} fill={bulbs[i % 4]} opacity={blink(i)} stroke={INK} strokeWidth={4} />; })}
      {/* vitrine */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={20} y={430} width={380} height={480} rx={12} fill={noite ? '#1E2A44' : '#9ED4F0'} />
        <path d="M210 430 V910 M20 670 H400" />
      </g>
      {noite ? W(14, (i) => <circle key={i} cx={40 + r(i) * 340} cy={450 + r(i + 3) * 200} r={4} fill="#FFFDF5" />)
        : W(2, (i) => <ellipse key={i} cx={100 + i * 190} cy={520 + i * 40} rx={60} ry={22} fill="#fff" />)}
      {noite && <circle cx={330} cy={500} r={34} fill="#FFF2B0" />}
      {/* prateleira de presentes */}
      <g stroke={INK} strokeWidth={7}>
        {W(3, (j) => <g key={j}><rect x={450} y={560 + j * 150} width={300} height={18} fill="#8A5A2E" />
          {W(3, (k) => <g key={k}><rect x={466 + k * 96} y={490 + j * 150} width={80} height={70} fill={['#E0443A', '#2f6fd0', '#F2B040', '#7A3EA8'][(k + j) % 4]} />
            <path d={`M${506 + k * 96} ${490 + j * 150} v70`} stroke="#FFFDF5" strokeWidth={8} /></g>)}</g>)}
      </g>
      {/* árvore */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={905} y={1250} width={70} height={120} fill="#6b4024" />
        {W(3, (i) => <path key={i} d={`M${940} ${600 + i * 190} L${760 - i * 40} ${900 + i * 190} H${1120 + i * 40} Z`} fill={['#3E9A4A', '#2F8A3E', '#257A34'][i]} />)}
      </g>
      <text x={940} y={640} fontSize={110} textAnchor="middle">⭐</text>
      {W(12, (i) => <circle key={i} cx={830 + r(i + 9) * 220} cy={760 + (i % 6) * 95} r={16} fill={bulbs[i % 4]} opacity={blink(i + 2)} stroke={INK} strokeWidth={4} />)}
      {/* balcão com caixa */}
      <g stroke={INK} strokeWidth={9}>
        <rect x={-60} y={1060} width={560} height={40} fill="#8A5A2E" />
        <rect x={-60} y={1100} width={540} height={300} fill="#A8703F" />
        <rect x={60} y={960} width={180} height={100} rx={12} fill="#3A3A40" />
        <rect x={80} y={975} width={140} height={45} rx={6} fill="#5DFF8A" strokeWidth={5} />
      </g>
      <Piso y={1400} a="#D9C8A8" b="#CBB894" />
    </Bg>
  );
};

/* página do calendário: 'x' = não é feriado, 'ok' = feriado */
const Cal: React.FC<{mes: string; dia: string; sub: string; mark?: 'x' | 'ok'; k?: number}> = ({mes, dia, sub, mark, k = 1}) => (
  <svg width={300} height={330} viewBox="0 0 300 330" style={{overflow: 'visible'}}>
    <rect x={8} y={20} width={284} height={300} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <path d="M8 44 a24 24 0 0 1 24 -24 h236 a24 24 0 0 1 24 24 v56 H8 Z" fill={mark === 'ok' ? G : RED} stroke={INK} strokeWidth={9} />
    <Tx x={150} y={82} s={40} fill="#fff">{mes}</Tx>
    <Tx x={150} y={230} s={130}>{dia}</Tx>
    <Tx x={150} y={296} s={28} fill={mark === 'ok' ? G : '#7A4A2A'} max={260}>{sub}</Tx>
    {mark === 'x' && k > 0 && <path d="M40 120 L260 290 M260 120 L40 290" stroke={RED} strokeWidth={20} strokeLinecap="round" opacity={0.9}
      strokeDasharray={300} strokeDashoffset={300 * (1 - k)} />}
    {mark === 'ok' && k > 0 && <ellipse cx={150} cy={190} rx={110} ry={90} fill="none" stroke={G} strokeWidth={14} strokeDasharray={640} strokeDashoffset={640 * (1 - k)} />}
  </svg>
);
const Cals: React.FC<{items: React.ReactNode[]}> = ({items}) => <div style={{display: 'flex', gap: 30}}>{items}</div>;

/* holerite de dezembro sem o dobro */
const Holerite: React.FC<{nada?: boolean}> = ({nada}) => (
  <svg width={620} height={470} viewBox="0 0 620 470" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={458} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 30 a24 24 0 0 1 24 -24 h560 a24 24 0 0 1 24 24 v66 H6 Z" fill="#1E3A8A" stroke={INK} strokeWidth={10} />
    <Tx x={310} y={70} s={38} fill="#fff">🧾 HOLERITE · DEZEMBRO</Tx>
    {[['SALÁRIO', 'R$ 2.000'], ['DIA 24 EM DOBRO', nada ? 'R$ 0' : '???'], ['TOTAL', 'R$ 2.000']].map(([a, b], i) => <g key={a}>
      <Tx x={40} y={180 + i * 100} s={38} anchor="start" fill={i === 1 ? RED : '#3A3A40'}>{a}</Tx>
      <Tx x={580} y={180 + i * 100} s={42} anchor="end" fill={i === 1 ? RED : '#3A3A40'}>{b}</Tx>
      {i < 2 && <path d={`M40 ${214 + i * 100} H580`} stroke="#D8CFC0" strokeWidth={4} />}</g>)}
  </svg>
);

export const NatalStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {ele: [330], patrao: [780], bento: [320]});
  const {f, t, s0, c, id, after, on, set, walkIn, P1, card, big} = st;
  const gorro = <Gorro />;
  let bg: React.ReactNode = <LojaNatal t={t} />;
  const k = (at: number) => Math.min(1, Math.max(0, (f - at) / 10));
  switch (id) {
    case 'n1': case 'n15': {
      const loop = id === 'n15';
      const ini = loop ? (after('ini') ? c.ini : 1e9) : 0;
      bg = <LojaNatal t={t} noite />;
      on('ele', {x: 330, expr: 'happy', pose: POINT, look: 0.4, hat: gorro, dy: loop ? hop(f, ini, 24) : 0}); st.focus = ['ele'];
      if (f >= ini) { P1('🎄', 'TRABALHOU NA VÉSPERA DE NATAL…', '#5DFF8A', ini);
        if (after('dobro')) st.ui = card(<Valor v="EM DOBRO? 💰" sub="ACHOU QUE IA GANHAR" w={600} />, c.dobro, 1.0); }
      else P1('🔁', 'TUDO COMEÇOU ASSIM…', '#FFFFFF', s0);
      if (after('nao')) { P1('❌', 'NÃO GANHOU', '#FF4D5A', c.nao); st.ui = null; st.stamp = big('NÃO GANHOU!', c.nao, RED); set('ele', {expr: 'shock', pose: SHOCK, dy: hop(f, c.nao, 26)}); }
      if (after('certo')) { walkIn('patrao', 1200, 790, c.certo - 12, 12); set('patrao', {expr: 'smug', pose: POSES.hips, look: -0.4}); st.focus = ['patrao', 'ele'];
        P1('😏', '…E O PATRÃO ESTAVA CERTO', '#FFD84D', c.certo); }
      break;
    }
    case 'n2': {
      bg = <LojaNatal t={t} noite />;
      on('ele', {x: 360, expr: 'neutral', look: 0.3, hat: gorro}); st.focus = ['ele'];
      P1('📅', '24 DE DEZEMBRO', '#FFFFFF', s0);
      if (!after('fechou')) st.ui = card(<Cal mes="DEZ" dia="24" sub="VÉSPERA DE NATAL" />, s0 + 3, 1.0);
      if (after('fechou')) { P1('🔑', 'FECHOU A LOJA ÀS 22H', '#FFD84D', c.fechou); st.ui = card(<Valor v="🕙 22H" sub="FECHOU A LOJA" w={520} />, c.fechou, 1.0);
        set('ele', {pose: PHONE, hold: <CelMao />}); }
      if (after('cans')) { P1('😮‍💨', 'CANSADO, MAS FELIZ', '#5DFF8A', c.cans); set('ele', {expr: 'happy', pose: CHEER, hold: undefined, dy: hop(f, c.cans + 8, 20)}); }
      break;
    }
    case 'n3': {
      bg = <LojaNatal t={t} noite />;
      on('ele', {x: 300, expr: 'happy', look: 0.4, hat: gorro}); st.focus = ['ele'];
      P1('💭', 'NA CABEÇA DELE…', '#FFFFFF', s0);
      st.ui = <Abs x={640} y={640} s={pop(f, s0 + 3) * 1.8}><Sonho ico="💰" txt="PAGO EM DOBRO!" /></Abs>;
      if (after('dobro')) { P1('🤑', '…ESSE DIA IA VIR EM DOBRO', '#5DFF8A', c.dobro); set('ele', {pose: CHEER, dy: hop(f, c.dobro, 26)}); }
      break;
    }
    case 'n4': {
      bg = <Sala t={t} />;
      on('ele', {x: 760, expr: 'happy', pose: PHONE, hold: <CelMao />, look: -0.4}); st.focus = ['ele'];
      P1('💵', 'CHEGOU O SALÁRIO', '#5DFF8A', s0);
      if (after('hol')) { P1('🧾', 'CADÊ O DOBRO?', '#FFD84D', c.hol); st.ui = card(<Holerite nada={after('nada')} />, c.hol, 0.85); set('ele', {expr: 'surprised'}); }
      if (after('nada')) { P1('😶', 'NÃO TINHA NADA', '#FF4D5A', c.nada); st.stamp = big('NADA!', c.nada, RED, 930); set('ele', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.nada, 26)}); }
      break;
    }
    case 'n5': {
      bg = <LojaNatal t={t} />;
      walkIn('ele', -200, 300, s0, 16); if (f >= s0 + 16) set('ele', {expr: 'angry', pose: POINT, look: 0.4});
      on('patrao', {x: 790, expr: 'neutral', look: -0.4}); st.focus = ['ele', 'patrao'];
      P1('😤', 'FOI RECLAMAR COM O PATRÃO', '#FF4D5A', s0);
      if (after('fer') && !after('que')) st.ui = st.balao('TRABALHEI NO FERIADO!', c.fer, 470, 700, RED);
      if (after('que')) { P1('🤨', '"QUE FERIADO?"', '#FFD84D', c.que); st.ui = st.balao('QUE FERIADO? 🤨', c.que, 640, 700);
        set('patrao', {expr: 'smug', pose: POSES.hips, dy: hop(f, c.que, 18)}); set('ele', {expr: 'surprised', pose: POSES.down}); }
      break;
    }
    case 'n6': {
      bg = <LojaNatal t={t} />;
      on('patrao', {x: 790, expr: 'smug', pose: POINTL, look: -0.4}); on('ele', {x: 290, expr: 'worried', look: 0.4}); st.focus = ['patrao', 'ele'];
      P1('📅', 'VÉSPERA DE NATAL…', '#FFFFFF', s0);
      const its = [<Cal key="a" mes="DEZ" dia="24" sub="NÃO É FERIADO" mark="x" k={after('nac') ? k(c.nac) : 0} />];
      if (after('d31')) its.push(<Cal key="b" mes="DEZ" dia="31" sub="NÃO É FERIADO" mark="x" k={k(c.d31 + 4)} />);
      st.ui = card(<Cals items={its} />, s0 + 3, 1.0);
      if (after('nac')) { P1('🚫', 'NÃO É FERIADO NACIONAL', '#FF4D5A', c.nac); st.stamp = big('NÃO É FERIADO!', c.nac, RED, 930); set('ele', {expr: 'shock', pose: SHOCK, dy: hop(f, c.nac, 22)}); }
      if (after('d31')) P1('🚫', 'NEM O DIA 31', '#FF4D5A', c.d31);
      if (after('norm')) P1('💼', 'DIAS NORMAIS DE TRABALHO', '#FFD84D', c.norm);
      break;
    }
    case 'n7': {
      bg = <LojaNatal t={t} />;
      on('ele', {x: 300, expr: 'surprised', look: 0.4, hat: gorro}); on('patrao', {x: 800, expr: 'worried', look: -0.4}); st.focus = ['ele', 'patrao'];
      P1('🎄', 'MAS O DIA 25 É FERIADO', '#5DFF8A', s0);
      const its = [<Cal key="a" mes="DEZ" dia="25" sub="FERIADO ✅" mark="ok" k={k(s0 + 6)} />];
      if (after('jan')) its.push(<Cal key="b" mes="JAN" dia="1º" sub="FERIADO ✅" mark="ok" k={k(c.jan + 4)} />);
      st.ui = card(<Cals items={its} />, s0 + 3, 1.0);
      if (after('jan')) P1('🎆', 'E O 1º DE JANEIRO TAMBÉM', '#5DFF8A', c.jan);
      if (after('muda')) { P1('🔄', 'E AÍ A HISTÓRIA MUDA', '#FFD84D', c.muda); st.stamp = big('AÍ MUDA!', c.muda, G, 930); set('ele', {expr: 'happy', dy: hop(f, c.muda, 22)}); }
      break;
    }
    case 'n8': {
      bg = <LojaNatal t={t} />;
      on('ele', {x: 330, expr: 'neutral', look: 0.4, hat: gorro}); st.focus = ['ele'];
      P1('📅', 'TRABALHOU NO 25 SEM FOLGA?', '#FFFFFF', s0);
      st.ui = card(<Cal mes="DEZ" dia="25" sub="SEM FOLGA" mark="ok" k={1} />, s0 + 3, 1.0);
      if (after('dobro')) { P1('💰', 'TEM QUE RECEBER EM DOBRO', '#5DFF8A', c.dobro); st.ui = card(<Valor v="EM DOBRO 💰" sub="TEM QUE RECEBER" w={600} />, c.dobro, 1.0);
        set('ele', {expr: 'happy', pose: CHEER, dy: hop(f, c.dobro, 26)}); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('ele', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'ele'];
      if (id === 'n9') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0); }
      if (id === 'n10') { P1('📜', 'FERIADO SEM FOLGA = DOBRO', '#5DFF8A', s0);
        st.ui = card(after('lei') ? <Cartao title="📜 ESTÁ NA LEI" big="LEI 605 · SÚMULA 146" sub="TRIBUNAL SUPERIOR DO TRABALHO" col="#1E3A8A" />
          : <Cartao title="📜 TRABALHOU NO FERIADO?" big="SEM FOLGA = DOBRO" sub="FOLGA COMPENSATÓRIA OU PAGA EM DOBRO" col={G} />, after('lei') ? c.lei : s0, 0.85);
        if (after('lei')) P1('⚖️', 'LEI 605 E SÚMULA 146 DO TST', '#FFD84D', c.lei); set('ele', {expr: 'surprised'}); }
      if (id === 'n11') { P1('➕', 'O DOBRO É ALÉM DO SALÁRIO', '#5DFF8A', s0);
        st.ui = card(<Valor v="SALÁRIO + DOBRO" sub="O FERIADO VEM À PARTE" w={620} />, s0, 1.0);
        if (after('inc')) { P1('🙅', '"JÁ ESTAVA INCLUÍDO"? NÃO VALE', '#FF4D5A', c.inc); st.stamp = big('NÃO VALE!', c.inc, RED, 930); } }
      if (id === 'n12') { P1('📋', 'CONFERE A CONVENÇÃO COLETIVA', '#FFD84D', s0);
        st.ui = card(after('muitas') ? <Cartao title="📋 CONVENÇÃO COLETIVA" big="FOLGA OU ADICIONAL" sub="ÀS VEZES ATÉ NO 24 E NO 31" col={G} />
          : <Cartao title="📋 DA SUA CATEGORIA" big="CONVENÇÃO COLETIVA" sub="O SINDICATO TEM O TEXTO" col="#1E3A8A" />, after('muitas') ? c.muitas : s0, 0.85);
        if (after('muitas')) { P1('🎁', 'MUITAS DÃO FOLGA OU ADICIONAL', '#5DFF8A', c.muitas); set('ele', {expr: 'happy'}); } }
      if (id === 'n13') { const n = [after('esc'), after('rh'), after('jus')].filter(Boolean).length;
        P1(n ? '✅' : '🆘', n ? 'NÃO PAGARAM? FAZ ISSO' : 'NÃO PAGARAM?', n ? '#5DFF8A' : '#FF4D5A', after('esc') ? c.esc : s0);
        st.ui = card(<R.Checklist items={['ESCALA, PONTO, MENSAGENS', 'RH E SINDICATO', 'JUSTIÇA DO TRABALHO']} n={n} />, s0, 0.85); set('ele', {expr: n ? 'smile' : 'sad'}); }
      if (id === 'n14') st.cta('VAI TRABALHAR NO NATAL?', 'PLANTÃO NO NATAL', 'MANDA PRA QUEM VAI PEGAR PLANTÃO', <R.ShareIcon s={220} />, <P.Comment w={420} lines={2} />,
        () => <Valor v="VAI TRABALHAR? 🤔" sub="NO NATAL" w={600} />);
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^n1[0-4]$/.test(id)} />;
};
