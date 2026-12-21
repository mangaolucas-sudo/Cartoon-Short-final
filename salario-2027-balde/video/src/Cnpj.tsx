import React from 'react';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import {useStage, Render, Escritorio, Bg, Abs, Big, Balao, Cartao, CelMao, Piso, INK, RED, G, pop, hop, SHOCK, PHONE, POINT, CHEER} from './Kit';

/* EP "Imposto novo no CPF em 2027? O CNPJ técnico" — Lívia, psicóloga genérica que atende pelo CPF.
   História fictícia baseada em situação real. */
export const LIVIA: Spec = {skin: '#c98e6a', hair: 'long', hairCol: '#2a1810', shirt: '#4F8F8A', emblem: '#A8D4CE', pants: '#3A4050', seed: 291};
const SPECS = {livia: LIVIA, bento: BENTO};
const ORDER = ['livia', 'bento'];
export const STORY = new Set(Array.from({length: 12}, (_, i) => `c${i + 1}`));
const BLUE = '#1E3A8A', ORANGE = '#E0662A', TEAL = '#2A8A84';
const SY = 1100;
const PROF: [string, string][] = [['🩺', 'MÉDICO'], ['🦷', 'DENTISTA'], ['⚖️', 'ADVOGADO'], ['🧠', 'PSICÓLOGO'], ['🥗', 'NUTRICIONISTA'],
  ['🦴', 'FISIOTERAPEUTA'], ['🏋️', 'PERSONAL'], ['🧮', 'CONTADOR'], ['👷', 'ENGENHEIRO'], ['📐', 'ARQUITETO']];

/* consultório: divã, planta, quadro */
const Consultorio: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#E4EEE8" />
    <rect x={-60} y={0} width={1200} height={110} fill="#D2E2DA" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={640} y={300} width={360} height={420} rx={10} fill="#9ED4F0" />
      <path d="M820 300 V720 M640 510 H1000" />
      <rect x={90} y={330} width={300} height={220} rx={8} fill="#F6EBD2" />
      <rect x={120} y={360} width={240} height={160} rx={4} fill="#fff" strokeWidth={5} />
      <circle cx={240} cy={470} r={26} fill="#E0B04A" strokeWidth={5} />
      <path d="M150 400 H330 M170 430 H310" strokeWidth={6} stroke="#B8B0A0" />
    </g>
    {/* divã */}
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <path d="M560 1060 Q560 960 660 960 H1080 V1150 H560 Z" fill="#8A5A9A" />
      <rect x={540} y={1120} width={560} height={150} rx={24} fill="#7A4A8A" />
      <rect x={570} y={1260} width={30} height={60} fill="#4A2E1E" /><rect x={1040} y={1260} width={30} height={60} fill="#4A2E1E" />
    </g>
    {/* planta */}
    <g stroke={INK} strokeWidth={8} transform={`rotate(${Math.sin(t * 1.6) * 1.5} 60 1300)`}>
      {[-50, -20, 10, 40].map((a, i) => <ellipse key={i} cx={60 + a} cy={1080 - i % 2 * 40} rx={34} ry={90} fill="#4FA060" transform={`rotate(${a} ${60 + a} 1160)`} />)}
      <path d="M10 1200 H110 L96 1320 H24 Z" fill="#C8744A" />
    </g>
    <Piso y={1400} a="#B89A78" b="#AE8F6C" />
  </Bg>
);

/* metade verdade / metade mentira */
export const Metade: React.FC<{k: number}> = ({k}) => (
  <svg width={660} height={300} viewBox="0 0 660 300" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={324} height={288} rx={28} fill={G} stroke={INK} strokeWidth={10} />
    <rect x={330} y={6} width={324} height={288} rx={28} fill={RED} stroke={INK} strokeWidth={10} opacity={k} />
    <Tx x={168} y={110} s={70} fill="#fff">✅</Tx><Tx x={168} y={190} s={36} fill="#fff">METADE</Tx><Tx x={168} y={240} s={40} fill="#fff">VERDADE</Tx>
    <g opacity={k}><Tx x={492} y={110} s={70} fill="#fff">❌</Tx><Tx x={492} y={190} s={36} fill="#fff">METADE</Tx><Tx x={492} y={240} s={40} fill="#fff">MENTIRA</Tx></g>
  </svg>
);

/* CPF -> CNPJ técnico */
const CpfCnpj: React.FC<{k: number}> = ({k}) => (
  <svg width={680} height={300} viewBox="0 0 680 300" style={{overflow: 'visible'}}>
    <rect x={6} y={50} width={250} height={170} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <rect x={6} y={50} width={250} height={56} rx={20} fill="#6A7F9A" stroke={INK} strokeWidth={9} />
    <Tx x={131} y={92} s={34} fill="#fff">CPF</Tx>
    <circle cx={60} cy={160} r={30} fill="#E8D8C4" stroke={INK} strokeWidth={6} />
    <path d="M110 150 H230 M110 180 H200" stroke="#B8B0A0" strokeWidth={10} strokeLinecap="round" />
    <g opacity={k}>
      <Tx x={320} y={160} s={80} fill={INK}>➜</Tx>
      <g transform={`translate(0 ${(1 - k) * 30})`}>
        <rect x={384} y={30} width={290} height={210} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
        <rect x={384} y={30} width={290} height={62} rx={22} fill={BLUE} stroke={INK} strokeWidth={10} />
        <Tx x={529} y={74} s={38} fill="#fff">CNPJ</Tx>
        <Tx x={529} y={160} s={44} fill={BLUE}>TÉCNICO</Tx>
        <Tx x={529} y={210} s={24} fill="#7A6A5A">2027</Tx>
      </g>
    </g>
  </svg>
);

/* porta do nanoempreendedor */
const Porta: React.FC<{lim: boolean; mei: boolean; t: number}> = ({lim, mei, t}) => (
  <svg width={520} height={560} viewBox="0 0 520 560" style={{overflow: 'visible'}}>
    <rect x={40} y={60} width={440} height={490} rx={16} fill="#5A3A22" stroke={INK} strokeWidth={10} />
    <rect x={80} y={100} width={360} height={450} fill="#FFF3C8" stroke={INK} strokeWidth={8} />
    <path d={`M80 100 L${200 + Math.sin(t * 2) * 6} 140 V520 L80 550 Z`} fill="#8A5A32" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={30} y={0} width={460} height={80} rx={16} fill={TEAL} stroke={INK} strokeWidth={9} />
    <Tx x={260} y={54} s={36} fill="#fff" max={430}>NANOEMPREENDEDOR</Tx>
    {lim && <g><rect x={205} y={200} width={250} height={130} rx={16} fill="#fff" stroke={INK} strokeWidth={7} />
      <Tx x={330} y={244} s={26} fill={INK}>MENOS DE</Tx><Tx x={330} y={286} s={34} fill={G} max={220}>R$ 55 MIL</Tx><Tx x={330} y={318} s={24} fill={INK}>POR ANO</Tx></g>}
    {mei && <g transform="rotate(-6 260 420)"><rect x={70} y={370} width={380} height={100} rx={16} fill={RED} stroke={INK} strokeWidth={8} />
      <Tx x={260} y={416} s={30} fill="#fff">SÓ ATIVIDADE</Tx><Tx x={260} y={454} s={30} fill="#fff">PERMITIDA AO MEI</Tx></g>}
  </svg>
);

/* profissões barradas (aparecem conforme a narração) */
const Barrados: React.FC<{n: number; fora: boolean}> = ({n, fora}) => (
  <svg width={700} height={500} viewBox="0 0 700 500" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={688} height={488} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h628 a30 30 0 0 1 30 30 v54 H6 Z" fill={fora ? RED : TEAL} stroke={INK} strokeWidth={10} />
    <Tx x={350} y={66} s={34} fill="#fff" max={640}>{fora ? '🚫 FORA DO NANO' : '🚪 QUEM PASSA NA PORTA?'}</Tx>
    {PROF.map(([e, p], i) => {
      const col = i % 2, row = Math.floor(i / 2), on = i < n;
      return <g key={p} transform={`translate(${30 + col * 330} ${110 + row * 74})`} opacity={on ? 1 : 0.15}>
        <rect x={0} y={0} width={310} height={62} rx={14} fill={on ? '#FBE3E0' : '#EEE'} stroke={INK} strokeWidth={5} />
        <Tx x={36} y={44} s={32}>{e}</Tx>
        <Tx x={70} y={42} s={26} anchor="start" fill={INK} max={190}>{p}</Tx>
        {on && <Tx x={284} y={44} s={30}>🚫</Tx>}
      </g>;
    })}
  </svg>
);

/* checklist da mentira */
const Check: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={440} viewBox="0 0 640 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={428} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 36 a30 30 0 0 1 30 -30 h568 a30 30 0 0 1 30 30 v54 H6 Z" fill={BLUE} stroke={INK} strokeWidth={10} />
    <Tx x={320} y={66} s={34} fill="#fff">📇 CNPJ TÉCNICO</Tx>
    {[['✅', 'NÃO É EMPRESA'], ['✅', 'NÃO É MEI'], ['✅', 'GRÁTIS NO GOV.BR'], ['✅', 'IR E INSS: TUDO IGUAL']].map(([e, s], i) => (
      <g key={s} opacity={i < n ? 1 : 0.12} transform={`translate(0 ${i * 82})`}>
        <Tx x={70} y={158} s={44}>{e}</Tx>
        <Tx x={120} y={156} s={38} anchor="start" fill={INK} max={480}>{s}</Tx>
      </g>
    ))}
  </svg>
);

/* etiquetas de desconto */
const Desconto: React.FC<{n: number}> = ({n}) => (
  <svg width={680} height={440} viewBox="0 0 680 440" style={{overflow: 'visible'}}>
    {[['-30%', 'PROFISSÃO', 'REGULAMENTADA', ORANGE], ['ATÉ -60%', 'ALGUNS SERVIÇOS', 'DE SAÚDE', G]].map(([v, a, b, col], i) => (
      <g key={v} opacity={i < n ? 1 : 0.15} transform={`translate(${i * 345} ${i * 40}) rotate(${i ? 4 : -4} 165 200)`}>
        <path d="M20 40 H290 L330 200 L290 360 H20 Z" fill={col} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={280} cy={200} r={16} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
        <Tx x={145} y={160} s={i ? 48 : 70} fill="#fff" max={240}>{v}</Tx>
        <Tx x={145} y={240} s={26} fill="#fff" max={240}>{a}</Tx>
        <Tx x={145} y={278} s={26} fill="#fff" max={240}>{b}</Tx>
        <Tx x={145} y={320} s={22} fill="#fff" max={240}>NA CBS E NO IBS</Tx>
      </g>
    ))}
  </svg>
);

/* enquete A/B */
const AB: React.FC<{n: number}> = ({n}) => (
  <svg width={640} height={400} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={388} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={74} s={36} fill={INK} max={580}>TRABALHA PELO CPF? 🤔</Tx>
    {[['A', 'VOU TIRAR O CNPJ', BLUE], ['B', 'NEM SABIA DISSO', RED]].map(([l, txt, col], i) => (
      <g key={l} opacity={n > i ? 1 : 0.35} transform={`translate(0 ${i * 130})`}>
        <rect x={40} y={120} width={560} height={104} rx={22} fill={col} stroke={INK} strokeWidth={8} />
        <circle cx={104} cy={172} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        <Tx x={104} y={188} s={46} fill={col}>{l}</Tx>
        <Tx x={370} y={186} s={40} fill="#fff" max={440}>{txt}</Tx>
      </g>
    ))}
  </svg>
);

export const CnpjStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {livia: [330], bento: [320]});
  const {f, t, s0, c, id, after, on, set, P1, card, big} = st;
  let bg: React.ReactNode = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
  switch (id) {
    case 'c1': case 'c12': {
      const loop = id === 'c12';
      bg = <Consultorio t={t} />;
      on('livia', {x: 330, expr: 'surprised', pose: PHONE, hold: <CelMao buzz={!after('imp')} t={t} />, look: 0.4}); st.focus = ['livia'];
      P1('🧠', 'A LÍVIA É PSICÓLOGA', '#FFD84D', s0);
      st.ui = card(<Cartao title="📲 VIU NO CELULAR" big="IMPOSTO NOVO NO CPF" sub="EM 2027 · VAI TER QUE TIRAR CNPJ!" col={RED} />, loop ? s0 : -8, 0.92);
      if (after('cel')) P1('📲', 'ATENDE PELO CPF E VIU NO CELULAR…', '#FFD84D', c.cel);
      if (after('imp')) { P1('😨', 'IMPOSTO NOVO NO SEU CPF?', '#FF4D5A', c.imp); set('livia', {expr: 'shock', dy: hop(f, c.imp, 20)}); }
      if (after('emp')) { P1('😱', '"VOU VIRAR EMPRESA?"', '#FF4D5A', c.emp); set('livia', {expr: 'shock', pose: SHOCK, hold: undefined, dy: Math.abs(Math.sin(t * 10)) * 10});
        st.ui = <Abs x={700} y={640} s={pop(f, c.emp) * 1.2}><Balao txt="VOU VIRAR EMPRESA?!" col={RED} /></Abs>; st.stamp = big('PÂNICO!', c.emp + 10, RED, SY); }
      if (after('fecha')) { P1('🛋️', '"VOU FECHAR O CONSULTÓRIO?"', '#FF4D5A', c.fecha);
        st.ui = <Abs x={700} y={640} s={pop(f, c.fecha) * 1.2}><Balao txt="E O MEU CONSULTÓRIO?!" col={RED} /></Abs>; }
      break;
    }
    default: {
      on('livia', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 320, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'livia'];
      if (id === 'c2') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO EXPLICA', '#FFD84D', s0);
        if (after('meta')) { P1('⚖️', 'METADE VERDADE, METADE MENTIRA', '#FFD84D', c.meta); st.ui = card(<Metade k={Math.min(1, (f - c.meta - 20) / 8)} />, c.meta, 0.9); } }
      if (id === 'c3') { P1('✅', 'A VERDADE:', '#5DFF8A', s0);
        st.ui = card(<Cartao title="📅 EM 2027" big="COMEÇA A CBS" sub={after('ibs') ? 'E O IBS ENTRA EM TESTE: 0,1%' : 'IMPOSTO FEDERAL DA REFORMA'} col={BLUE} />, after('cbs') ? c.cbs : s0, 0.9);
        if (after('cbs')) P1('🏛️', 'CBS: IMPOSTO FEDERAL NOVO', '#FFD84D', c.cbs);
        if (after('ibs')) { P1('🧪', 'IBS EM TESTE: 0,1%', '#FFD84D', c.ibs); set('livia', {expr: 'surprised'}); } }
      if (id === 'c4') { P1('🧾', 'QUEM TRABALHA PELO CPF E É CONTRIBUINTE…', '#FFD84D', s0);
        st.ui = card(<CpfCnpj k={after('cnpj') ? Math.min(1, (f - c.cnpj) / 8) : 0} />, s0, 0.9);
        if (after('cnpj')) { P1('📇', '…PRECISA DO CNPJ TÉCNICO', '#FF4D5A', c.cnpj); set('livia', {expr: 'shock', dy: hop(f, c.cnpj, 16)}); } }
      if (id === 'c5') { P1('🚪', 'UMA PORTA DE SAÍDA: O NANO', '#5DFF8A', s0);
        st.ui = card(<Porta lim={after('lim')} mei={false} t={t} />, after('porta') ? c.porta : s0, 0.82, 540, 620);
        if (after('lim')) { P1('💰', 'MENOS DE R$ 55 MIL POR ANO: FICA DE FORA', '#5DFF8A', c.lim); set('livia', {expr: 'happy', pose: CHEER, dy: hop(f, c.lim, 20)}); } }
      if (id === 'c6') {
        const n = after('fora') ? 10 : !after('lista') ? 0 : Math.min(9, Math.floor((f - c.lista) / ((c.fora - c.lista) / 9)) + 1);
        P1('⚠️', 'SÓ QUE TEM UM DETALHE…', '#FF4D5A', s0);
        if (!after('lista')) st.ui = card(<Porta lim mei={after('mei')} t={t} />, s0, 0.82, 540, 620);
        if (after('mei')) P1('🚫', 'SÓ PRA ATIVIDADE QUE PODE SER MEI', '#FF4D5A', c.mei);
        if (after('lista')) { st.ui = card(<Barrados n={n} fora={after('fora')} />, c.lista, 0.8, 540, 640); P1('👩‍⚕️', 'PROFISSÃO REGULAMENTADA…', '#FF4D5A', c.lista);
          set('livia', {expr: n >= 4 ? 'shock' : 'worried', dy: hop(f, c.lista + Math.round((c.fora - c.lista) / 3), 18)}); }
        if (after('fora')) { P1('🚫', 'FICAM FORA DA LISTA', '#FF4D5A', c.fora); st.stamp = big('FORA!', c.fora + 4, RED, SY); } }
      if (id === 'c7') { P1('📚', 'PELA MAIORIA DOS ESPECIALISTAS', '#FFD84D', s0); set('livia', {expr: 'sad'});
        st.ui = card(<Cartao title="📚 SEGUNDO A MAIORIA DOS ESPECIALISTAS" big="MESMO FATURANDO POUCO" sub="HÁ QUEM DISCORDE" col={ORANGE} />, s0, 0.9);
        if (after('pouco')) P1('📉', 'MESMO FATURANDO POUCO', '#FF4D5A', c.pouco); }
      if (id === 'c8') {
        const n = after('ir') ? 4 : after('gov') ? 3 : after('mei') ? 2 : after('emp') ? 1 : 0;
        P1('❌', 'AGORA, A MENTIRA:', '#FF4D5A', s0); st.ui = card(<Check n={n} />, s0, 0.9);
        if (after('emp')) { P1('🏢', 'NÃO VIRA EMPRESA', '#5DFF8A', c.emp); set('livia', {expr: 'surprised', dy: hop(f, c.emp, 16)}); }
        if (after('gov')) P1('🆓', 'É DE GRAÇA, PELO GOV.BR', '#5DFF8A', c.gov);
        if (after('ir')) { P1('🧾', 'IMPOSTO DE RENDA E INSS: IGUAIS', '#5DFF8A', c.ir); set('livia', {expr: 'happy'}); } }
      if (id === 'c9') { P1('🏷️', 'E TEM DESCONTO!', '#5DFF8A', s0);
        st.ui = card(<Desconto n={after('d60') ? 2 : after('d30') ? 1 : 0} />, s0, 0.85, 540, 640);
        if (after('d30')) { P1('🏷️', 'PROFISSÃO REGULAMENTADA: -30%', '#5DFF8A', c.d30); set('livia', {expr: 'happy', pose: CHEER, dy: hop(f, c.d30, 20)}); }
        if (after('d60')) P1('🩺', 'ALGUNS SERVIÇOS DE SAÚDE: ATÉ -60%', '#5DFF8A', c.d60); }
      if (id === 'c10') { P1('🔎', 'E A TAL MULTA DE R$ 2 MIL?', '#FFD84D', s0);
        st.ui = after('cont') ? card(<Cartao title="🤝 NA DÚVIDA" big="FALA COM UM CONTADOR" sub="ANTES DE ENTRAR EM PÂNICO" col={G} />, c.cont, 0.9)
          : card(<Cartao title="📄 MULTA DE R$ 2 MIL?" big={after('nao') ? 'NÃO ACHEI NA NORMA' : '?'} sub={after('nao') ? 'EM NENHUMA NORMA OFICIAL' : ' '} col={ORANGE} x={after('nao')} />, s0, 0.9);
        if (after('nao')) P1('🔎', 'NÃO ACHEI EM NENHUMA NORMA OFICIAL', '#FFD84D', c.nao);
        if (after('cont')) { P1('🤝', 'FALA COM UM CONTADOR', '#5DFF8A', c.cont); set('livia', {expr: 'happy'}); } }
      if (id === 'c11') { on('bento', {x: 540, expr: 'smile', pose: POINT}); st.C.livia.show = false; st.focus = ['bento'];
        P1(after('a') ? '💬' : '🤔', after('a') ? 'COMENTA A OU B!' : 'E VOCÊ?', '#FFD84D', after('a') ? c.a : s0);
        st.ui = card(<AB n={after('b') ? 2 : after('a') ? 1 : 0} />, s0, 0.9); }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^c([2-9]|10|11)$/.test(id)} />;
};
