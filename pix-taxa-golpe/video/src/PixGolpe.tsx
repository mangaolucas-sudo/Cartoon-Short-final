import React from 'react';
import {Img, staticFile} from 'remotion';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {Metade} from './Cnpj';
import {useStage, Render, Escritorio, Sala, Abs, Balao, Cartao, CelMao, INK, RED, G, pop, hop, SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Taxa do Pix em 2027? O golpe que usa a Receita" — Dona Cida, aposentada genérica.
   História fictícia baseada em situação real. */
export const CIDA: Spec = {skin: '#d9a582', hair: 'bun', hairCol: '#cfcac2', shirt: '#B05A7A', emblem: '#E2A8BE', pants: '#4A4058', seed: 311};
const SPECS = {cida: CIDA, bento: BENTO};
const ORDER = ['cida', 'bento'];
export const STORY = new Set(Array.from({length: 13}, (_, i) => `p${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A', ZAP = '#1FA855', PIX = '#2CC4A0';
const SY = 1100;

/* mensagem falsa no WhatsApp */
export const ZapFalso: React.FC<{k: number}> = ({k}) => (
  <svg width={420} height={600} viewBox="0 0 420 600" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={588} rx={48} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={506} rx={14} fill="#ECE5DA" />
    <rect x={24} y={50} width={372} height={70} fill={ZAP} />
    <circle cx={66} cy={85} r={22} fill="#fff" />
    <Tx x={66} y={95} s={26}>🏛️</Tx>
    <Tx x={98} y={80} s={24} anchor="start" fill="#fff">RECEITA FEDERAL ✔️</Tx>
    <Tx x={98} y={108} s={18} anchor="start" fill="#D8F5E2">online</Tx>
    <g opacity={k}>
      <rect x={42} y={140} width={336} height={300} rx={18} fill="#fff" stroke={INK} strokeWidth={4} />
      <Tx x={210} y={184} s={26} fill={RED}>⚠️ URGENTE</Tx>
      <Tx x={210} y={226} s={24} fill={INK} max={300}>TAXA DO PIX 2027</Tx>
      <Tx x={210} y={282} s={46} fill={RED}>R$ 89,90</Tx>
      <Tx x={210} y={330} s={22} fill={INK} max={300}>OU SEU CPF SERÁ</Tx>
      <Tx x={210} y={358} s={22} fill={INK} max={300}>BLOQUEADO</Tx>
      <rect x={80} y={376} width={260} height={50} rx={14} fill={PIX} stroke={INK} strokeWidth={4} />
      <Tx x={210} y={410} s={24} fill="#fff">PAGAR AGORA 💸</Tx>
    </g>
  </svg>
);

/* banco -> Receita: total do mês */
const Informa: React.FC<{k: number}> = ({k}) => (
  <svg width={660} height={360} viewBox="0 0 660 360" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={648} height={348} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={130} y={150} s={110}>🏦</Tx><Tx x={130} y={220} s={30} fill={INK}>BANCO</Tx>
    <Tx x={530} y={150} s={110}>🏛️</Tx><Tx x={530} y={220} s={30} fill={INK}>RECEITA</Tx>
    <Tx x={330} y={130} s={70} fill={INK}>➜</Tx>
    <g opacity={k}>
      <rect x={200} y={248} width={260} height={74} rx={16} fill={BLUE} stroke={INK} strokeWidth={7} />
      <Tx x={330} y={296} s={32} fill="#fff">TOTAL DO MÊS</Tx>
      <Tx x={330} y={200} s={24} fill={RED}>NÃO CADA PIX</Tx>
    </g>
  </svg>
);

/* Pix recebido com selo */
const PixRec: React.FC<{icon: string; de: string; val: string; tag?: string; tagCol?: string; note?: string}> = ({icon, de, val, tag, tagCol = G, note}) => (
  <svg width={620} height={420} viewBox="0 0 620 420" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={608} height={408} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h548 a30 30 0 0 1 30 30 v54 H6 Z" fill={PIX} stroke={INK} strokeWidth={10} />
    <Tx x={310} y={66} s={32} fill="#fff">💠 PIX RECEBIDO</Tx>
    <Tx x={90} y={190} s={90}>{icon}</Tx>
    <Tx x={170} y={160} s={30} anchor="start" fill="#7A6A5A" max={420}>{de}</Tx>
    <Tx x={170} y={214} s={46} anchor="start" fill={INK} max={420}>{val}</Tx>
    {tag && <g transform="rotate(-4 310 300)"><rect x={90} y={252} width={440} height={84} rx={18} fill={tagCol} stroke={INK} strokeWidth={8} />
      <Tx x={310} y={308} s={38} fill="#fff" max={410}>{tag}</Tx></g>}
    {note && <Tx x={310} y={386} s={22} fill="#7A6A5A" max={560}>{note}</Tx>}
  </svg>
);

/* resumo */
const Resumo: React.FC<{golpe: boolean}> = ({golpe}) => (
  <svg width={640} height={440} viewBox="0 0 640 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={428} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h568 a30 30 0 0 1 30 30 v54 H6 Z" fill={G} stroke={INK} strokeWidth={10} />
    <Tx x={320} y={66} s={32} fill="#fff">✅ NÃO É RENDA</Tx>
    {['🔁 SÓ MUDA DE LUGAR', '↩️ VOLTA PRA VOCÊ', '👨‍👩‍👧 VEM DA FAMÍLIA'].map((l, i) => <Tx key={l} x={60} y={150 + i * 62} s={34} anchor="start" fill={INK} max={540}>{l}</Tx>)}
    <g opacity={golpe ? 1 : 0.12}><rect x={40} y={330} width={560} height={80} rx={18} fill={RED} stroke={INK} strokeWidth={8} />
      <Tx x={320} y={384} s={32} fill="#fff" max={520}>🚫 TAXA POR MENSAGEM = GOLPE</Tx></g>
  </svg>
);

/* enquete A/B */
const AB: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={400} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={388} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={34} fill={INK} max={580}>JÁ RECEBEU ESSA MENSAGEM? 🤔</Tx>
    {[['A', 'JÁ RECEBI', RED], ['B', 'NUNCA VI', G]].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.35} transform={`translate(0 ${i * 130})`}>
        <rect x={40} y={120} width={560} height={104} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={172} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={188} s={46} fill={col}>{l}</Tx>
        <Tx x={370} y={186} s={40} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

export const PixStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {cida: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
  const casa = () => { bg = <Sala t={t} />; on('cida', {x: 800, expr: 'happy', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'cida']; };
  switch (id) {
    case 'p1': case 'p13': {
      const loop = id === 'p13';
      bg = <Sala t={t} />;
      on('cida', {x: 300, expr: 'surprised', pose: PHONE, hold: <CelMao buzz={!after('taxa')} t={t} />, look: 0.4}); st.focus = ['cida'];
      P1('📲', 'A DONA CIDA RECEBEU NO WHATSAPP…', '#FFD84D', s0);
      st.ui = card(<ZapFalso k={loop ? 1 : Math.min(1, Math.max(0, (f - (c.msg ?? s0)) / 8))} />, loop ? s0 : -8, 0.82, 700, 640);
      if (after('taxa')) P1('💸', '"TAXA DO PIX 2027: R$ 89,90"', '#FF4D5A', c.taxa);
      if (after('cpf')) { P1('😨', '"OU SEU CPF SERÁ BLOQUEADO"', '#FF4D5A', c.cpf); set('cida', {expr: 'shock', dy: hop(f, c.cpf, 20)}); }
      if (after('mao')) { P1('👆', 'ELA JÁ IA PAGAR…', '#FF4D5A', c.mao); set('cida', {expr: 'worried'}); st.stamp = big('QUASE!', c.mao + 6, RED, SY); }
      break;
    }
    case 'p5': {
      casa(); P1('💠', 'E OS PIX QUE A DONA CIDA RECEBE?', '#FFD84D', s0);
      st.ui = card(<PixRec icon="🎁" de="DO FILHO · PRESENTE" val="R$ 500,00" tag={after('renda') ? 'NÃO É RENDA ✅' : undefined}
        note={after('doa') ? 'VALOR ALTO PODE PAGAR IMPOSTO DE DOAÇÃO (ESTADO)' : undefined} />, after('filho') ? c.filho : s0, 0.9);
      if (after('renda')) { P1('🎁', 'PRESENTE DE FAMÍLIA: SEM IR', '#5DFF8A', c.renda); set('cida', {pose: CHEER, dy: hop(f, c.renda, 20)}); }
      if (after('doa')) P1('🏛️', 'VALOR ALTO: IMPOSTO DE DOAÇÃO NO ESTADO', '#FFD84D', c.doa);
      break;
    }
    case 'p6': {
      casa(); P1('🎂', 'OS NETOS DEVOLVERAM A PARTE DO BOLO', '#FFD84D', s0);
      st.ui = card(<PixRec icon="🎂" de="DOS NETOS · BOLO" val="A PARTE DELES" tag={after('reemb') ? 'REEMBOLSO ✅' : undefined} />, s0, 0.9);
      if (after('reemb')) P1('↩️', 'É REEMBOLSO, NÃO É RENDA', '#5DFF8A', c.reemb);
      break;
    }
    case 'p7': {
      casa(); P1('🔁', 'DA POUPANÇA PRA OUTRO BANCO', '#FFD84D', s0);
      st.ui = card(<PixRec icon="🔁" de="DA PRÓPRIA POUPANÇA" val="PRO OUTRO BANCO" tag={after('lugar') ? 'MESMO DINHEIRO ✅' : undefined} />, s0, 0.9);
      if (after('lugar')) P1('🔁', 'SÓ MUDOU DE LUGAR', '#5DFF8A', c.lugar);
      break;
    }
    case 'p8': {
      casa(); P1('🧊', 'VENDEU A GELADEIRA VELHA', '#FFD84D', s0);
      st.ui = card(<PixRec icon="🧊" de="GELADEIRA VELHA" val="POR MENOS QUE PAGOU" tag={after('sem') ? 'SEM LUCRO, SEM IMPOSTO ✅' : undefined} />, s0, 0.9);
      if (after('sem')) { P1('✅', 'SEM LUCRO, SEM IMPOSTO', '#5DFF8A', c.sem); set('cida', {pose: CHEER, dy: hop(f, c.sem, 20)}); }
      break;
    }
    default: {
      on('cida', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'cida'];
      if (id === 'p2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (after('meta')) { P1('⚖️', 'METADE VERDADE, METADE MENTIRA', '#FFD84D', c.meta); st.ui = card(<Metade k={Math.min(1, (f - c.meta - 20) / 8)} />, c.meta, 0.9); } }
      if (id === 'p3') { P1('✅', 'A VERDADE: O BANCO INFORMA', '#5DFF8A', s0);
        st.ui = card(<Informa k={after('total') ? Math.min(1, (f - c.total) / 8) : 0} />, s0, 0.9);
        if (after('total')) P1('📊', 'O TOTAL DO MÊS, NÃO CADA PIX', '#FFD84D', c.total); }
      if (id === 'p4') { P1('❌', 'A MENTIRA:', '#FF4D5A', s0);
        st.ui = after('zap') ? card(<Cartao title="🏛️ A RECEITA NÃO COBRA" big="POR WHATSAPP" sub="NEM POR SMS" col={RED} x />, c.zap, 0.9)
          : card(<Cartao title="💸 TAXA DO PIX" big="NÃO EXISTE" sub="A PRÓPRIA RECEITA JÁ DESMENTIU" col={RED} x />, after('nao') ? c.nao : s0, 0.9);
        if (after('nao')) { P1('🚫', 'NÃO EXISTE TAXA DO PIX', '#5DFF8A', c.nao); set('cida', {expr: 'surprised', dy: hop(f, c.nao, 18)}); }
        if (after('zap')) P1('📵', 'RECEITA NÃO COBRA POR WHATSAPP', '#FF4D5A', c.zap);
        if (after('golpe')) { P1('🚨', 'ISSO É GOLPE!', '#FF4D5A', c.golpe); set('cida', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'p9') { P1('⚠️', 'AGORA, ATENÇÃO:', '#FF4D5A', s0);
        st.ui = card(<Cartao title="⚠️ PIX DE TRABALHO OU VENDA COM LUCRO" big="É RENDA, SIM" sub={after('dec') ? 'E TEM QUE DECLARAR' : ' '} col={ORANGE} />, s0, 0.9);
        if (after('dec')) P1('📝', 'E TEM QUE DECLARAR', '#FFD84D', c.dec); }
      if (id === 'p10') { P1('🧠', 'RESUMINDO:', '#FFD84D', s0); set('cida', {expr: 'happy'});
        st.ui = card(<Resumo golpe={after('golpe')} />, s0, 0.9);
        if (after('golpe')) P1('🚫', 'TAXA DO PIX POR MENSAGEM = GOLPE', '#FF4D5A', c.golpe); }
      if (id === 'p11') { on('bento', {x: 540, expr: 'smile', pose: POINT}); st.C.cida.show = false; st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('a') ? 'COMENTA A OU B!' : 'E VOCÊ?', '#FFD84D', after('a') ? c.a : s0);
        st.ui = card(<AB n={after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.9); }
      if (id === 'p12') { on('bento', {x: 300, expr: 'happy', pose: POINT, look: 0.4}); on('cida', {x: 820, expr: 'happy', look: -0.4});
        P1('📘', 'GUIA PIX SEM MEDO 2027', '#FFD84D', after('guia') ? c.guia : s0);
        st.ui = <>
          <Abs x={540} y={600} s={pop(f, after('guia') ? c.guia : s0) * 0.95}><Img src={staticFile('produto/mockup.png')} style={{width: 430, borderRadius: 28, border: '8px solid #262321'}} /></Abs>
          {after('bio') && <Abs x={540} y={848} s={pop(f, c.bio) * (1 + 0.05 * Math.sin(t * 8))}><Balao txt="LINK NA BIO 👆" col={G} s={48} /></Abs>}
        </>;
        if (after('bio')) P1('👆', 'O LINK TÁ NA BIO', '#5DFF8A', c.bio); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={!/^p(1|13)$/.test(id)} />;
};
