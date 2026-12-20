import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Valor} from './jprops';
import {Esconderijo} from './Golpe';
import {useStage, Render, Escritorio, Sala, Agencia, Bg, Abs, Big, Balao, Cartao, CelMao, INK, RED, G, pop, hop, SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Hacker invadiu a Caixa: e o seu dinheiro?" — caso real (dez/2026) contado com o Seu Zé, personagem genérico.
   História fictícia baseada em situação real. Sem logo de banco. */
export const ZE: Spec = {skin: '#d9a582', hair: 'grey', hairCol: '#d8d4cc', shirt: '#6A7F9A', emblem: '#B8C6D6', pants: '#4A4038', seed: 271};
const HACKER: Spec = {skin: '#b8916e', hair: 'short', hairCol: '#1a100a', shirt: '#24242A', emblem: '#3A3A44', pants: '#1E1E24', cap: '#1A1A20', seed: 281};
const SPECS = {hacker: HACKER, ze: ZE, bento: BENTO};
const ORDER = ['hacker', 'ze', 'bento'];
export const STORY = new Set(Array.from({length: 11}, (_, i) => `h${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A';
const SY = 1100;
const TYPE: {L: [number, number]; R: [number, number]} = {L: [40, -80], R: [40, -80]};

/* cofre do banco com Pix saindo */
export const Cofre: React.FC<{t: number; k: number; label?: string}> = ({t, k, label = 'CONTA INTERNA'}) => (
  <svg width={640} height={460} viewBox="0 0 640 460" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={30} y={60} width={340} height={340} rx={30} fill="#8A94A6" />
      <rect x={60} y={90} width={280} height={280} rx={20} fill="#A8B2C2" />
      <circle cx={200} cy={230} r={70} fill="#6A7486" />
      {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M200 230 L${200 + Math.cos((a + t * 40) * Math.PI / 180) * 62} ${230 + Math.sin((a + t * 40) * Math.PI / 180) * 62}`} strokeWidth={8} />)}
      <circle cx={200} cy={230} r={18} fill={INK} />
    </g>
    <rect x={70} y={10} width={260} height={50} rx={12} fill={BLUE} stroke={INK} strokeWidth={7} />
    <Tx x={200} y={46} s={28} fill="#fff" max={240}>{label}</Tx>
    {[0, 1, 2].map((i) => {
      const p = ((t * 1.4 + i / 3) % 1) * k;
      return k > 0 && <g key={i} transform={`translate(${380 + p * 220} ${130 + i * 100 - p * 30})`} opacity={1 - p * 0.6}>
        <rect x={-6} y={-30} width={140} height={60} rx={14} fill="#2CC4A0" stroke={INK} strokeWidth={6} />
        <Tx x={64} y={12} s={30} fill="#fff">PIX →</Tx>
      </g>;
    })}
  </svg>
);

/* mesa do hacker em primeiro plano */
const Mesa: React.FC<{t: number; pix: boolean}> = ({t, pix}) => (
  <Bg>
    <g transform="translate(380 820) scale(0.85)">
      <rect x={40} y={6} width={540} height={340} rx={20} fill="#2A2A30" stroke={INK} strokeWidth={10} />
      <rect x={62} y={28} width={496} height={296} rx={8} fill="#0E1A14" />
      <Tx x={310} y={90} s={32} fill="#5DFF8A">{'>'} ACESSO: CONTA INTERNA</Tx>
      {pix && [0, 1, 2].map((i) => <Tx key={i} x={100} y={160 + i * 52} s={30} anchor="start" fill="#5DFF8A">PIX ENVIADO ✓ R$ ••.•••.•••</Tx>)}
      {!pix && <Tx x={310} y={200} s={60} fill="#5DFF8A">{Math.floor(t * 4) % 2 ? '█' : ' '}</Tx>}
      <path d="M6 360 H614 L580 420 H40 Z" fill="#8A8A90" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    </g>
    <rect x={-60} y={1240} width={1200} height={40} fill="#3A3A44" stroke={INK} strokeWidth={9} />
    <rect x={-60} y={1280} width={1200} height={650} fill="#2C2C34" stroke={INK} strokeWidth={9} />
  </Bg>
);

/* SMS falso */
const SmsFalso: React.FC = () => (
  <svg width={380} height={532} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#ECE5DA" />
    <Tx x={190} y={96} s={26} fill="#7A6A5A">SMS · AGORA</Tx>
    <rect x={40} y={124} width={300} height={300} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
    <Tx x={190} y={172} s={26} fill={RED}>⚠️ URGENTE</Tx>
    <Tx x={190} y={222} s={26} fill={INK} max={270}>SUA CONTA FOI</Tx>
    <Tx x={190} y={258} s={26} fill={INK} max={270}>AFETADA PELO</Tx>
    <Tx x={190} y={294} s={26} fill={INK} max={270}>ATAQUE HACKER</Tx>
    <rect x={70} y={322} width={240} height={70} rx={16} fill="#2f6fd0" stroke={INK} strokeWidth={5} />
    <Tx x={190} y={368} s={28} fill="#fff">CLIQUE AQUI 🔗</Tx>
  </svg>
);

/* barra de recuperação */
const Recupera: React.FC<{k: number}> = ({k}) => (
  <svg width={620} height={300} viewBox="0 0 620 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={288} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={310} y={70} s={34} fill={INK}>💰 RECUPERADO</Tx>
    <rect x={40} y={110} width={540} height={80} rx={20} fill="#E8E0D0" stroke={INK} strokeWidth={7} />
    <rect x={44} y={114} width={532 * 0.9 * k} height={72} rx={16} fill={G} />
    <Tx x={310} y={166} s={44} fill={k > 0.5 ? '#fff' : INK}>{Math.round(90 * k)}%</Tx>
    <Tx x={310} y={250} s={26} fill="#7A6A5A">SEGUNDO A IMPRENSA</Tx>
  </svg>
);

/* enquete A/B do final */
const AB: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={400} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={388} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={36} fill={INK} max={580}>MEDO DE DEIXAR NO BANCO? 🤔</Tx>
    {[['A', 'FIQUEI', RED], ['B', 'TÔ TRANQUILO', G]].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.35} transform={`translate(0 ${i * 130})`}>
        <rect x={40} y={120} width={560} height={104} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={172} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={188} s={46} fill={col}>{l}</Tx>
        <Tx x={370} y={188} s={44} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

export const HackerStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {ze: [330], hacker: [250], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  switch (id) {
    case 'h1': case 'h11': {
      const loop = id === 'h11';
      on('ze', {x: 330, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['ze'];
      P1('📰', 'O SEU ZÉ VIU NO JORNAL', '#FFD84D', s0);
      st.ui = card(<Cartao title="📰 URGENTE" big="HACKER INVADE BANCO" sub="R$ 140 MILHÕES VIA PIX" col={RED} />, loop ? s0 : -8, 0.92);
      if (after('mi') && !after('corre')) { P1('💸', 'R$ 140 MILHÕES PELO PIX', '#FF4D5A', c.mi); st.ui = card(<Cofre t={t} k={1} label="BANCO" />, c.mi, 0.9);
        set('ze', {expr: 'shock', dy: hop(f, c.mi, 20)}); }
      if (after('corre')) { bg = <Agencia t={t} />; P1('🏃', 'CORREU PRO BANCO', '#FF4D5A', c.corre);
        set('ze', {expr: 'shock', pose: SHOCK, hold: undefined, dy: Math.abs(Math.sin(t * 12)) * 14}); st.ui = null; }
      if (after('saca')) { P1('😱', '"QUERO SACAR TUDO!"', '#FF4D5A', c.saca);
        st.ui = <Abs x={700} y={640} s={pop(f, c.saca) * 1.2}><Balao txt="QUERO SACAR TUDO!" col={RED} /></Abs>; st.stamp = big('PÂNICO!', c.saca + 10, RED, SY); }
      break;
    }
    case 'h3': {
      bg = <Esconderijo t={t} />; st.fg = <Mesa t={t} pix={after('pix')} />;
      on('hacker', {x: 250, expr: 'smug', pose: TYPE, look: 0.5, dy: 40}); st.focus = ['hacker'];
      P1('🧑‍💻', 'SEGUNDO AS REPORTAGENS…', '#FFD84D', s0);
      if (after('int')) { P1('🏦', 'UMA CONTA INTERNA DO BANCO', '#FF4D5A', c.int); st.stamp = big('CONTA INTERNA!', c.int + 4, RED, 640); }
      if (after('pix')) { P1('💸', 'E MANDARAM O DINHEIRO PELO PIX', '#FF4D5A', c.pix); set('hacker', {expr: 'happy'}); }
      break;
    }
    case 'h6': {
      on('ze', {x: 330, expr: 'happy', look: 0.4}); st.focus = ['ze'];
      P1('😮‍💨', 'O SEU ZÉ TÁ SEGURO?', '#5DFF8A', s0);
      st.ui = card(<Cartao title="✅ A CONTA DO SEU ZÉ" big="TÁ SEGURA" col={G} />, s0, 0.9);
      if (after('perigo')) { P1('⚠️', 'O PERIGO AGORA É OUTRO', '#FF4D5A', c.perigo); set('ze', {expr: 'worried', dy: hop(f, c.perigo, 18)});
        st.ui = <Abs x={540} y={640} s={pop(f, c.perigo)}><Big txt="⚠️" s={220} /></Abs>; }
      break;
    }
    case 'h7': {
      on('ze', {x: 330, expr: 'worried', pose: PHONE, hold: <CelMao buzz={after('msg')} t={t} />, look: 0.4}); st.focus = ['ze'];
      P1('🎣', 'GOLPISTA ADORA NOTÍCIA ASSIM', '#FF4D5A', s0);
      if (after('msg')) { P1('📲', 'JÁ JÁ CHEGA MENSAGEM…', '#FFD84D', c.msg); st.ui = card(<SmsFalso />, c.msg, 0.95); }
      if (after('link')) { P1('🚫', 'BANCO NÃO MANDA LINK', '#5DFF8A', c.link); set('ze', {expr: 'surprised', pose: undefined, hold: undefined});
        st.ui = card(<Cartao title="🏦 O BANCO" big="NÃO MANDA LINK" sub="PRA VOCÊ PROTEGER A CONTA" col={RED} x />, c.link, 0.9); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('ze', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'ze'];
      if (id === 'h2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (after('real')) { P1('✅', 'O ATAQUE FOI REAL…', '#FFD84D', c.real); st.ui = card(<Cartao title="📰 O ATAQUE" big="FOI REAL" col={ORANGE} />, c.real, 0.9); }
        if (after('nao')) { P1('🙅', '…MAS NÃO NA CONTA DO SEU ZÉ', '#5DFF8A', c.nao); set('ze', {expr: 'surprised', dy: hop(f, c.nao, 16)});
          st.ui = card(<Cartao title="📰 O ATAQUE FOI REAL" big="MAS NÃO NA SUA CONTA" col={G} />, c.nao, 0.9); } }
      if (id === 'h4') { P1('🏦', 'A CAIXA DIZ:', '#FFD84D', s0);
        st.ui = after('rec') ? card(<Recupera k={Math.min(1, (f - c.rec) / 30)} />, c.rec, 0.95)
          : card(<Cartao title="🏦 SEGUNDO A CAIXA" big="NENHUM CLIENTE" sub="PERDEU DINHEIRO" col={G} />, after('cli') ? c.cli : s0, 0.9);
        if (after('cli')) { P1('✅', 'NENHUM CLIENTE PERDEU DINHEIRO', '#5DFF8A', c.cli); set('ze', {expr: 'happy'}); }
        if (after('rec')) P1('💰', 'UNS 90% JÁ RECUPERADOS', '#5DFF8A', c.rec); }
      if (id === 'h5') { P1('🔎', 'A POLÍCIA FEDERAL INVESTIGA', '#FFD84D', s0);
        st.ui = card(<Cartao title="🔎 POLÍCIA FEDERAL" big="INVESTIGA" sub={after('dentro') ? 'SUSPEITA: AJUDA DE DENTRO?' : ' '} col={BLUE} />, s0, 0.9);
        if (after('dentro')) { P1('🕵️', 'SUSPEITA DE AJUDA DE DENTRO', '#FF4D5A', c.dentro); set('ze', {expr: 'shock', dy: hop(f, c.dentro, 18)}); } }
      if (id === 'h8') { P1('🤔', 'E SE SUMIR DA SUA CONTA?', '#FFD84D', s0);
        st.ui = after('just') ? card(<Cartao title="⚖️ A JUSTIÇA JÁ DECIDIU" big="RISCO DO BANCO" sub="SÚMULA 479 DO STJ" col={G} />, c.just, 0.9)
          : after('resp') ? card(<Cartao title="💸 FRAUDE NO SISTEMA DO BANCO?" big="O BANCO RESPONDE" col={G} />, c.resp, 0.9)
          : <Abs x={540} y={640} s={pop(f, s0 + 4)}><Big txt="?" s={220} /></Abs>;
        if (after('resp')) { P1('🏦', 'O BANCO RESPONDE', '#5DFF8A', c.resp); set('ze', {expr: 'happy'}); }
        if (after('just')) P1('⚖️', 'O RISCO É DO BANCO, NÃO DO CLIENTE', '#5DFF8A', c.just); }
      if (id === 'h9') { P1('↩️', 'CAIU NUM GOLPE DE PIX?', '#FF4D5A', s0);
        st.ui = card(<Cartao title="↩️ CAIU NUM GOLPE DE PIX?" big="PEDE O MED" sub={after('d80') ? 'EM ATÉ 80 DIAS, NO SEU BANCO' : ' '} col={G} />, after('med') ? c.med : s0, 0.9);
        if (after('med')) P1('📲', 'PEDE O MED NO SEU BANCO', '#5DFF8A', c.med);
        if (after('d80')) { P1('📅', 'EM ATÉ 80 DIAS', '#FFD84D', c.d80); set('ze', {expr: 'happy', pose: CHEER, dy: hop(f, c.d80, 20)}); } }
      if (id === 'h10') { on('bento', {x: 540, expr: 'smile', pose: POINT}); st.C.ze.show = false; st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('a') ? 'COMENTA A OU B!' : 'E VOCÊ?', '#FFD84D', after('a') ? c.a : s0);
        st.ui = card(<AB n={after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.9); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^h(2|4|5|8|9|10)$/.test(id)} />;
};
