import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Valor} from './jprops';
import {DiaStamp} from './mprops';
import {PixCel} from './Pix';
import {useStage, Render, Escritorio, Sala, Abs, CelMao, INK, RED, G, W, pop, hop, SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Caiu R$ 3 mil errado na conta da diarista. Devolver pode dar prejuízo?" — golpe do Pix errado.
   História fictícia baseada em situação real. Personagens genéricos, sem logo de banco. Golpista só como sombra/mão. */
export const CLEUSA: Spec = {skin: '#b97a52', hair: 'bun', hairCol: '#6a5a52', shirt: '#7FB3D5', pants: '#3a4a6a', seed: 512};
const SPECS = {cleusa: CLEUSA, bento: BENTO};
const ORDER = ['cleusa', 'bento'];
export const STORY = new Set(Array.from({length: 11}, (_, i) => `c${i + 1}`));
const BLUE = '#1E3A8A';
const cl = (v: number) => Math.max(0, Math.min(1, v));

const stampTop = (f: number, txt: string, at: number, col: string, dur = 50) =>
  f >= at && f < at + dur ? <Abs x={540} y={330} s={0.52}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
const OPEN = {L: [70, -20] as [number, number], R: [70, -20] as [number, number]};
const SPLIT = {L: [100, -30] as [number, number], R: [100, -30] as [number, number]};
const FWD = {L: [8, 0] as [number, number], R: [72, -15] as [number, number]};
const FWDL = {L: [72, -15] as [number, number], R: [8, 0] as [number, number]};
const TWO = {L: [150, 15] as [number, number], R: [150, 15] as [number, number]};
type Gest = [number, any, string, ('up' | null)?];
const gesto = (f: number, list: Gest[]) => {
  let g = list[0];
  for (const x of list) if (f >= x[0]) g = x;
  const alt = Math.floor((f - g[0]) / 150) % 2 === 1;
  return alt ? {pose: 'hips' as any, expr: 'smile', finger: null} : {pose: g[1], expr: g[2], finger: g[3] ?? null};
};

/* pano de limpeza no ombro (desenhado no espaço da cabeça) */
const Pano: React.FC = () => (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <path d="M-250 470 Q-200 430 -130 460 L-120 640 Q-170 660 -230 640 Z" fill="#F2C94C" />
    <path d="M-235 520 H-135 M-232 570 H-128" stroke="#D9A92A" strokeWidth={8} />
  </g>
);
/* conversa com desconhecido: mão-sombra do golpista e chave destacada */
const Chat: React.FC<{k: number; u: number}> = ({k, u}) => (
  <svg width={620} height={420} viewBox="0 0 620 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <rect x={6} y={6} width={608} height={80} rx={30} fill="#3A3A44" stroke={INK} strokeWidth={9} />
    <circle cx={60} cy={46} r={26} fill="#15151A" /><Tx x={250} y={60} s={32} fill="#fff">DESCONHECIDO ❓</Tx>
    <rect x={30} y={110} width={520} height={200} rx={24} fill="#E9F0F6" stroke={INK} strokeWidth={6} />
    <Tx x={290} y={160} s={34} fill={INK}>MANDEI ERRADO 😢</Tx>
    <Tx x={290} y={210} s={32} fill={INK}>DEVOLVE NESSA OUTRA CHAVE:</Tx>
    <rect x={70} y={228} width={440} height={60} rx={14} fill={k > 0 ? '#FFE1DE' : '#fff'} stroke={k > 0 ? RED : '#B8C4CC'} strokeWidth={k > 0 ? 8 : 4} />
    <Tx x={290} y={270} s={34} fill={k > 0 ? RED : '#7A6A5A'}>🔑 OUTRA CHAVE ⚠️</Tx>
    <g opacity={u}><rect x={150} y={330} width={320} height={60} rx={16} fill={RED} stroke={INK} strokeWidth={6} />
      <Tx x={310} y={372} s={34} fill="#fff">É URGENTE!! 🙏</Tx></g>
    <g transform="translate(560 360)"><path d="M0 0 q30 -60 60 -20 l20 -60 q14 -20 26 4 l-10 70 q30 30 10 70 h-90 z" fill="#15151A" stroke="none" opacity={0.85} /></g>
  </svg>
);
/* armadilha: pix novo para outra conta */
const Envio: React.FC<{k: number}> = ({k}) => (
  <svg width={640} height={300} viewBox="0 0 640 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={288} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <Tx x={320} y={66} s={36} fill="#7A6A5A">📤 PIX NOVO</Tx>
    <Tx x={180} y={170} s={62} fill={RED}>R$ 3.000</Tx>
    <path d={`M330 150 H${330 + 110 * k}`} stroke={RED} strokeWidth={14} strokeLinecap="round" />
    <path d={`M${330 + 110 * k} 128 l26 22 l-26 22`} fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k} />
    <Tx x={530} y={170} s={32} fill={INK} max={150}>OUTRA</Tx><Tx x={530} y={210} s={32} fill={INK} max={150}>CONTA ❓</Tx>
    <Tx x={320} y={262} s={32} fill={RED}>SAIU DO BOLSO DELA</Tx>
  </svg>
);
/* banco do golpista contesta e o valor original é debitado */
const Contesta: React.FC<{k: number}> = ({k}) => (
  <svg width={640} height={300} viewBox="0 0 640 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={288} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <rect x={6} y={6} width={628} height={80} rx={28} fill={BLUE} stroke={INK} strokeWidth={9} />
    <Tx x={320} y={60} s={36} fill="#fff">🏦 CONTESTAÇÃO: "FRAUDE"</Tx>
    <Tx x={320} y={160} s={40} fill="#7A6A5A">PIX ORIGINAL BLOQUEADO</Tx>
    <g opacity={k}><Tx x={320} y={248} s={72} fill={RED}>– R$ 3.000</Tx></g>
  </svg>
);
/* a conta, uma linha por vez */
const Conta: React.FC<{a: number; b: number}> = ({a, b}) => (
  <svg width={640} height={300} viewBox="0 0 640 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={288} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <Tx x={180} y={110} s={44} fill="#7A6A5A">ENTROU</Tx><Tx x={460} y={110} s={60} fill={G}>+ 3.000</Tx>
    <g opacity={a}><Tx x={180} y={210} s={44} fill="#7A6A5A">SAIU</Tx><Tx x={460} y={210} s={60} fill={RED}>– 6.000</Tx></g>
    <g opacity={b}><Tx x={320} y={268} s={30} fill="#7A6A5A">PIX NOVO 3.000 + CONTESTAÇÃO 3.000</Tx></g>
  </svg>
);
const Prejuizo: React.FC = () => (
  <svg width={640} height={260} viewBox="0 0 640 260" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={248} rx={28} fill={RED} stroke={INK} strokeWidth={10} />
    <Tx x={320} y={110} s={66} fill="#fff">– R$ 3.000</Tx>
    <Tx x={320} y={170} s={38} fill="#fff">DO SEU BOLSO</Tx>
    <Tx x={320} y={225} s={38} fill="#FFE11A">= 1 MÊS DE FAXINA 🧽</Tx>
  </svg>
);
/* o jeito certo: botão Devolver na própria transação */
const Devolver: React.FC<{tap: number; back: number}> = ({tap, back}) => (
  <svg width={660} height={440} viewBox="0 0 660 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={330} height={428} rx={40} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={44} width={294} height={352} rx={14} fill="#FFFDF5" />
    <Tx x={171} y={100} s={26} fill="#7A6A5A">PIX RECEBIDO</Tx>
    <Tx x={171} y={160} s={48} fill={G}>R$ 3.000</Tx>
    <Tx x={171} y={205} s={22} fill="#7A6A5A">DE: QUEM MANDOU</Tx>
    <rect x={50} y={270} width={242} height={80} rx={18} fill={tap > 0 ? '#1B7A50' : G} stroke={INK} strokeWidth={7} />
    <Tx x={171} y={322} s={40} fill="#fff">↩ DEVOLVER</Tx>
    <text x={230 + (1 - tap) * 40} y={400 + (1 - tap) * 30} fontSize={90} opacity={tap > 0 ? 1 : 0.0}>👆</text>
    <g opacity={back}>
      <path d={`M340 300 Q470 300 480 200`} fill="none" stroke={G} strokeWidth={14} strokeLinecap="round" />
      <path d="M455 215 L480 185 L505 215" fill="none" stroke={G} strokeWidth={14} strokeLinecap="round" />
      <rect x={380} y={60} width={270} height={120} rx={22} fill="#E3F6EA" stroke={G} strokeWidth={8} />
      <Tx x={515} y={112} s={34} fill={G}>CONTA DE</Tx><Tx x={515} y={156} s={34} fill={G}>ORIGEM ✅</Tx>
    </g>
  </svg>
);
const Selo: React.FC = () => (
  <svg width={600} height={230} viewBox="0 0 600 230" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={588} height={218} rx={110} fill={G} stroke={INK} strokeWidth={10} />
    <Tx x={300} y={100} s={44} fill="#fff">✅ ASSIM NINGUÉM</Tx>
    <Tx x={300} y={165} s={50} fill="#FFE11A">COBRA 2 VEZES</Tx>
  </svg>
);
const Nunca: React.FC<{k: number}> = ({k}) => (
  <svg width={620} height={260} viewBox="0 0 620 260" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={248} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <Tx x={310} y={110} s={46} fill={INK}>📤 PIX NOVO PARA</Tx>
    <Tx x={310} y={175} s={46} fill={INK}>OUTRA CHAVE</Tx>
    <g opacity={k} stroke={RED} strokeWidth={20} strokeLinecap="round"><path d="M60 40 L560 220 M560 40 L60 220" /></g>
  </svg>
);
const Enquete: React.FC = () => (
  <svg width={660} height={250} viewBox="0 0 660 250" style={{overflow: 'visible'}}>
    {[[10, 'DEVOLVERIA', 'NA HORA', '↩️', BLUE], [340, 'DESCON-', 'FIARIA', '👀', RED]].map(([x, a, b, e, c]: any) =>
      <g key={a}><rect x={x} y={10} width={310} height={230} rx={26} fill="#FFFDF5" stroke={c} strokeWidth={12} />
        <text x={x + 155} y={95} fontSize={70} textAnchor="middle">{e}</text>
        <Tx x={x + 155} y={160} s={40} fill={c}>{a}</Tx><Tx x={x + 155} y={210} s={40} fill={c}>{b}</Tx></g>)}
  </svg>
);

export const CleusaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {cleusa: [260], bento: [820]});
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  let bg: React.ReactNode = <Sala t={t} />;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  const at = (k: string) => (after(k) ? c[k] : 1e9);
  const cle = (o: any) => on('cleusa', {hat: <Pano />, ...o});
  switch (id) {
    case 'c1': case 'c11': {
      const loop = id === 'c11';
      cle({x: 280, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4});
      on('bento', {x: 830, expr: 'smile', pose: FWDL, look: -0.4}); st.focus = ['cleusa', 'bento'];
      if (loop && !after('dev')) {
        /* cena-chave repetida: pix novo e contestação */
        const mid = s0 + 30;
        st.ui = f < mid ? card(<Envio k={cl((f - s0) / 10)} />, s0, 1.05) : card(<Contesta k={cl((f - mid - 4) / 6)} />, mid, 1.05);
        set('cleusa', {expr: f < mid ? 'worried' : 'shock'});
        B([[s0, OPEN, 'surprised']]);
      } else {
        P1('📲', 'CAIU R$ 3 MIL ERRADO NA CONTA', '#FFD84D', loop ? c.dev : s0);
        st.ui = <Abs x={540} y={640} s={1.2}><PixCel v="R$ 3.000" de="DE: DESCONHECIDO" /></Abs>;
        if (after('dev')) { P1('😨', 'DEVOLVER PODE DAR PREJUÍZO?', '#FF4D5A', c.dev); set('cleusa', {expr: 'shock', dy: hop(f, c.dev, 20)}); }
        B([[s0, FWDL, 'smile'], [at('dev'), OPEN, 'surprised']]);
      }
      break;
    }
    case 'c2': {
      cle({x: 300, expr: 'smile', look: 0.4}); st.focus = ['cleusa'];
      st.ui = after('pix') ? card(<PixCel v="R$ 3.000" de="DE: DESCONHECIDO" />, c.pix, 1.1)
        : card(<Valor v="R$ 3.000/MÊS" sub="FAXINA 🧽" col={BLUE} w={560} />, s0, 1.05);
      if (after('pix')) set('cleusa', {expr: 'surprised', pose: PHONE, hold: <CelMao />, dy: hop(f, c.pix, 16)});
      break;
    }
    case 'c3': {
      cle({x: 300, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['cleusa'];
      st.ui = card(<Chat k={after('chave') ? 1 : 0} u={after('urg') ? cl((f - c.urg) / 6) : 0} />, s0, 1.05);
      if (after('urg')) set('cleusa', {expr: 'worried'});
      break;
    }
    case 'c4': {
      cle({x: 300, expr: 'worried', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['cleusa'];
      st.ui = card(<Envio k={cl((f - s0) / 30) * 0.6} />, s0, 1.05);
      break;
    }
    case 'c6': {
      cle({x: 300, expr: 'worried', pose: PHONE, hold: <CelMao />, look: 0.4}); st.focus = ['cleusa'];
      st.ui = after('cont') ? card(<Contesta k={after('blq') ? cl((f - c.blq) / 8) : 0} />, c.cont, 1.05)
        : card(<Envio k={cl((f - s0) / 12)} />, s0, 1.05);
      if (after('cont')) set('cleusa', {expr: 'surprised', pose: undefined, hold: undefined});
      if (after('blq')) { set('cleusa', {expr: 'shock', pose: SHOCK, dy: hop(f, c.blq, 20)}); st.stamp = stampTop(f, 'BLOQUEADO!', c.blq + 10, RED); }
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      cle({x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: FWD, look: 0.4}); st.focus = ['bento', 'cleusa'];
      if (id === 'c5') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0);
        if (f >= s0 + 18) B([[s0, OPEN, 'smile'], [at('golpe'), POINT, 'smug', 'up']]);
        if (after('golpe')) { P1('🚨', 'AÍ ESTÁ O GOLPE', '#FF4D5A', c.golpe); st.ui = card(<Valor v="GOLPE 🚨" sub="DO PIX ERRADO" col={RED} w={520} />, c.golpe, 1.05); } }
      if (id === 'c7') {
        B([[s0, FWD, 'neutral'], [at('sai'), SPLIT, 'surprised'], [at('bolso'), OPEN, 'sad']]);
        st.ui = after('bolso') ? card(<Prejuizo />, c.bolso, 1.05)
          : card(<Conta a={after('sai') ? cl((f - c.sai) / 6) : 0} b={after('sai') ? cl((f - c.sai - 15) / 8) : 0} />, s0, 1.05);
        if (after('sai')) set('cleusa', {expr: 'shock', pose: SHOCK, dy: hop(f, c.sai, 18)});
        if (after('bolso')) set('cleusa', {expr: 'sad', pose: undefined}); }
      if (id === 'c8') { P1('✅', 'O JEITO CERTO: BOTÃO DEVOLVER', '#5DFF8A', s0);
        B([[s0, 'scratch', 'neutral'], [at('bot'), FWD, 'smile'], [at('volta'), POINT, 'happy'], [at('ning'), CHEER, 'happy']]);
        st.ui = after('ning') ? card(<Selo />, c.ning, 1.05)
          : card(<Devolver tap={after('bot') ? cl((f - c.bot) / 8) : 0} back={after('volta') ? cl((f - c.volta) / 10) : 0} />, s0, 0.95);
        if (after('bot')) set('cleusa', {expr: 'surprised'});
        if (after('ning')) set('cleusa', {expr: 'happy', pose: CHEER, dy: hop(f, c.ning, 20)}); }
      if (id === 'c9') {
        B([[s0, POINT, 'neutral', 'up'], [at('pressa'), SPLIT, 'smile']]);
        st.ui = card(<Nunca k={after('x') ? cl((f - c.x) / 6) : 0} />, s0, 1.05);
        set('cleusa', {expr: 'smile'}); }
      if (id === 'c10') { cle({x: 820, expr: 'happy', look: -0.4});
        B([[s0, OPEN, 'happy'], [at('coment'), 'pointDown', 'smile'], [at('manda'), 'wave', 'happy']]);
        if (after('manda')) { P1('📲', 'MANDA PRA QUEM RECEBE PIX', '#5DFF8A', c.manda); st.ui = card(<R.ShareIcon s={220} />, c.manda, 1.0); }
        else { P1('💬', 'DEVOLVERIA OU DESCONFIARIA?', '#FFD84D', s0); st.ui = card(<Enquete />, s0, 1.0); } }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^c(5|7|8|9|10)$/.test(id)} />;
};
