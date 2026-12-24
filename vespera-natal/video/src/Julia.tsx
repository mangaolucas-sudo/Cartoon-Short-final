import React from 'react';
import {interpolate} from 'remotion';
import {BENTO, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as R from './props3';
import {Valor} from './jprops';
import {DiaStamp} from './mprops';
import {useStage, Render, Escritorio, Sala, Abs, INK, RED, G, W, pop, hop, SHOCK, PHONE, POINT, POINTL, CHEER} from './Kit';
import {CelMao} from './Kit';

/* EP "Vende R$ 8 mil, lucra R$ 2 mil: vai pagar imposto em 2027?" — a Júlia, vendedora online, entre caixas.
   História fictícia baseada em situação real. Personagens genéricos, sem logo de marketplace. */
export const JULIA: Spec = {skin: '#d9a07a', hair: 'bun', hairCol: '#3a2216', shirt: '#E8782A', pants: '#355a9c', seed: 412};
const SPECS = {julia: JULIA, bento: BENTO};
const ORDER = ['julia', 'bento'];
export const STORY = new Set(Array.from({length: 11}, (_, i) => `j${i + 1}`));
const BLUE = '#1E3A8A', YEL = '#F2B705';
const cl = (v: number) => Math.max(0, Math.min(1, v));

/* carimbo no terço superior (no lugar da barra), máx. 40% da largura, nunca sobre rosto */
const stampTop = (f: number, txt: string, at: number, col: string, dur = 50) =>
  f >= at && f < at + dur ? <Abs x={540} y={330} s={0.52}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
/* gestos do Bento: troca a cada evento e no máximo a cada 5 s */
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

/* caixa de papelão com fita */
const Caixa: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <rect x={x} y={y} width={w} height={h} rx={6} fill="#C9935A" />
    <rect x={x + w / 2 - 14} y={y} width={28} height={h} fill="#E8D7A8" strokeWidth={4} />
    <path d={`M${x + 14} ${y + h - 30} h40`} stroke="#8A5A2A" strokeWidth={6} />
  </g>
);
/* quarto/estoque da Júlia: caixas empilhadas e rolo de fita */
export const Estoque: React.FC<{t: number}> = ({t}) => (
  <>
    <Sala t={t} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <Caixa x={-20} y={1150} w={200} h={150} /><Caixa x={10} y={1010} w={170} h={140} /><Caixa x={30} y={890} w={130} h={120} />
      <Caixa x={880} y={1140} w={220} h={160} /><Caixa x={900} y={990} w={170} h={150} />
      <Caixa x={190} y={1210} w={130} h={90} />
      <g stroke={INK} strokeWidth={7}><circle cx={985} cy={950} r={34} fill="#E8D7A8" /><circle cx={985} cy={950} r={14} fill="#F4E3C8" /></g>
    </svg>
  </>
);
/* celular: ENTROU R$ 8.000 */
export const CelEntrou: React.FC = () => (
  <svg width={300} height={440} viewBox="0 0 300 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={288} height={428} rx={40} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={44} width={252} height={350} rx={14} fill="#FFFDF5" />
    <rect x={24} y={44} width={252} height={70} rx={14} fill="#2E9A8A" />
    <Tx x={150} y={92} s={30} fill="#fff">◆ PIX</Tx>
    <circle cx={150} cy={175} r={40} fill="#fff" stroke={G} strokeWidth={9} />
    <path d="M130 176 l14 14 l26 -28" fill="none" stroke={G} strokeWidth={10} strokeLinecap="round" />
    <Tx x={150} y={265} s={36} fill="#7A6A5A">ENTROU</Tx>
    <Tx x={150} y={330} s={52} fill={G}>R$ 8.000</Tx>
  </svg>
);
/* cofrinho: SOBROU R$ 2.000 */
const Cofrinho: React.FC = () => (
  <svg width={360} height={300} viewBox="0 0 360 300" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <ellipse cx={180} cy={140} rx={140} ry={100} fill="#F5A6B8" />
      <circle cx={318} cy={130} r={34} fill="#F5A6B8" /><circle cx={312} cy={124} r={5} fill={INK} /><circle cx={326} cy={136} r={5} fill={INK} />
      <path d="M120 50 l20 -36 l24 34" fill="#F5A6B8" />
      <rect x={140} y={34} width={80} height={14} rx={7} fill={INK} />
      {[90, 150, 220, 270].map((x) => <rect key={x} x={x - 14} y={220} width={28} height={50} rx={8} fill="#F5A6B8" />)}
      <circle cx={250} cy={110} r={9} fill={INK} />
    </g>
    <rect x={40} y={110} width={260} height={74} rx={16} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
    <Tx x={170} y={162} s={44} fill={G}>R$ 2.000</Tx>
  </svg>
);
/* pilha de dinheiro que encolhe: saídas voando para fora */
const SAIDAS = ['PRODUTO', 'TAXA', 'FRETE', 'ANÚNCIO'];
const Pilha: React.FC<{f: number; ats: number[]}> = ({f, ats}) => {
  const n = ats.filter((a) => f >= a).length;
  const val = 8000 - 1500 * n;
  const h = 40 + (val / 8000) * 300;
  return (
    <svg width={640} height={420} viewBox="0 0 640 420" style={{overflow: 'visible'}}>
      <g stroke={INK} strokeWidth={8}>
        <rect x={60} y={380 - h} width={220} height={h} rx={10} fill="#7BC67E" />
        {W(Math.max(1, Math.round(h / 34)), (i) => <path key={i} d={`M60 ${380 - i * 34} h220`} strokeWidth={4} />)}
        <rect x={140} y={380 - h} width={60} height={h} fill="#E8D7A8" strokeWidth={4} />
      </g>
      <rect x={40} y={384} width={260} height={30} rx={8} fill="#8A5A2A" stroke={INK} strokeWidth={6} />
      <Tx x={170} y={330 - h} s={64} fill={val > 2000 ? INK : G}>R$ {val.toLocaleString('pt-BR')}</Tx>
      {ats.map((a, i) => {
        if (f < a - 2) return null;
        const k = cl((f - a) / 18);
        const x = 360 + k * 40, y = 60 + i * 80 - k * 10;
        return <g key={i} opacity={1 - cl((f - a - 40) / 15) * 0.0}>
          <rect x={x - 20} y={y} width={290} height={70} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
          <Tx x={x + 125} y={y + 50} s={40} fill="#fff">– {SAIDAS[i]}</Tx>
        </g>;
      })}
    </svg>
  );
};
/* lupa da lei: ENTRA com lupa, SOBRA com X */
const Lupa: React.FC<{xk: number; lk: number}> = ({xk, lk}) => (
  <svg width={660} height={300} viewBox="0 0 660 300" style={{overflow: 'visible'}}>
    {[[20, 'ENTRA', 'R$ 8.000', G], [350, 'SOBRA', 'R$ 2.000', '#7A6A5A']].map(([x, l, v, c]: any) =>
      <g key={l}><rect x={x} y={40} width={290} height={220} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
        <Tx x={x + 145} y={110} s={40} fill="#7A6A5A">{l}</Tx><Tx x={x + 145} y={200} s={56} fill={c}>{v}</Tx></g>)}
    <g opacity={xk} stroke={RED} strokeWidth={18} strokeLinecap="round"><path d="M380 70 L610 230 M610 70 L380 230" /></g>
    <g opacity={lk} transform={`translate(${70 + (1 - lk) * 60} 0)`} stroke={INK} strokeWidth={10}>
      <circle cx={95} cy={150} r={110} fill="rgba(158,212,240,0.25)" stroke={YEL} strokeWidth={18} />
      <path d="M175 230 L240 295" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    </g>
  </svg>
);
/* régua do limite: barra da Júlia contra o teto */
const Regua: React.FC<{lim: number; limTxt: string; val: number; k: number; max: number; ok: boolean}> = ({lim, limTxt, val, k, max, ok}) => {
  const X = (v: number) => 30 + (v / max) * 580;
  const bw = X(val * k) - 30;
  return (
    <svg width={660} height={330} viewBox="0 0 660 330" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={648} height={318} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
      <Tx x={330} y={66} s={34} fill={INK}>{limTxt}</Tx>
      <rect x={30} y={110} width={X(lim) - 30} height={70} rx={12} fill={ok ? '#CDEFD6' : '#FFE9A8'} stroke={INK} strokeWidth={6} />
      <rect x={30} y={190} width={Math.max(0, bw)} height={70} rx={12} fill={ok ? '#3DBE6B' : (val * k > lim ? RED : '#F2B705')} stroke={INK} strokeWidth={6} />
      <path d={`M${X(lim)} 96 V290`} stroke={YEL} strokeWidth={10} strokeDasharray="14 10" />
      <Tx x={X(lim)} y={314} s={34} fill="#8A6A00">{lim} MIL</Tx>
      {k > 0.6 && <Tx x={Math.min(560, 30 + bw / 2 + 20)} y={240} s={36} fill="#fff">JÚLIA {Math.round(val * k)} MIL</Tx>}
    </svg>
  );
};
/* lucro x faturamento */
const LucroFat: React.FC<{k: number}> = ({k}) => (
  <svg width={660} height={260} viewBox="0 0 660 260" style={{overflow: 'visible'}}>
    {[[10, 'SÓ O LUCRO', '❌', RED, 1], [340, 'FATURAMENTO', '✅', G, k]].map(([x, l, e, c, o]: any) =>
      <g key={l} opacity={o}><rect x={x} y={10} width={310} height={240} rx={26} fill="#FFFDF5" stroke={c} strokeWidth={12} />
        <text x={x + 155} y={120} fontSize={90} textAnchor="middle">{e}</text><Tx x={x + 155} y={205} s={40} fill={c}>{l}</Tx></g>)}
  </svg>
);
/* CTA: faturo / lucro */
const Comenta: React.FC = () => (
  <svg width={660} height={250} viewBox="0 0 660 250" style={{overflow: 'visible'}}>
    {[[10, 'FATURO', BLUE], [340, 'LUCRO', G]].map(([x, l, c]: any) =>
      <g key={l}><rect x={x} y={10} width={310} height={230} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
        <rect x={x} y={10} width={310} height={70} rx={26} fill={c} stroke={INK} strokeWidth={9} />
        <Tx x={x + 155} y={60} s={32} fill="#fff">💬 COMENTA</Tx>
        <Tx x={x + 155} y={140} s={46} fill={c}>{l}</Tx><Tx x={x + 155} y={210} s={46} fill={INK}>R$ ____</Tx></g>)}
  </svg>
);
/* balão de pensamento da Júlia */
const Pensa: React.FC = () => (
  <svg width={600} height={260} viewBox="0 0 600 260" style={{overflow: 'visible'}}>
    <rect x={10} y={10} width={580} height={190} rx={90} fill="#fff" stroke={INK} strokeWidth={9} />
    <circle cx={120} cy={225} r={18} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={90} cy={252} r={10} fill="#fff" stroke={INK} strokeWidth={6} />
    <Tx x={300} y={92} s={40} fill={INK}>"GANHO POUCO…</Tx><Tx x={300} y={152} s={40} fill={G}>TÔ FORA, NÉ?" 🤔</Tx>
  </svg>
);

export const JuliaStory: React.FC<{x: Ctx}> = ({x}) => {
  const st = useStage(x, SPECS, {julia: [260], bento: [820]});
  const {f, t, s0, c, id, after, on, set, P1, card} = st;
  let bg: React.ReactNode = <Estoque t={t} />;
  const B = (list: Gest[]) => set('bento', gesto(f, list));
  const at = (k: string) => (after(k) ? c[k] : 1e9);
  switch (id) {
    case 'j1': case 'j11': {
      const loop = id === 'j11';
      on('julia', {x: 280, expr: 'smile', pose: PHONE, hold: <CelMao />, look: 0.4});
      on('bento', {x: 830, expr: 'smile', pose: FWDL, look: -0.4}); st.focus = ['julia', 'bento'];
      if (loop && !after('imp')) {
        /* cena-chave repetida: a pilha encolhendo */
        set('julia', {expr: 'worried', pose: undefined, hold: undefined});
        st.ui = <Abs x={520} y={620} s={1.2}><Pilha f={f} ats={[s0 + 4, s0 + 12, s0 + 20, s0 + 28]} /></Abs>;
        B([[s0, OPEN, 'smile']]);
      } else {
        P1('📦', 'VENDE 8 MIL, LUCRA 2 MIL: IMPOSTO EM 2027?', '#FFD84D', loop ? c.imp : s0);
        st.ui = after('sob') && !loop ? card(<Cofrinho />, c.sob, 1.15)
          : <Abs x={540} y={620} s={1.15}><CelEntrou /></Abs>;
        if (after('sob') && !loop) P1('🐷', 'MAS SÓ SOBRAM R$ 2 MIL', '#5DFF8A', c.sob);
        if (after('imp')) { P1('😱', 'VAI PAGAR IMPOSTO EM 2027?', '#FF4D5A', c.imp); set('julia', {expr: 'shock', pose: SHOCK, hold: undefined, dy: hop(f, c.imp, 22)});
          if (!loop) st.ui = <Abs x={540} y={620} s={1.15}><CelEntrou /></Abs>; }
        B([[s0, FWDL, 'smile'], [at('sob'), 'hips', 'smug'], [at('imp'), OPEN, 'surprised']]);
      }
      break;
    }
    case 'j2': {
      on('julia', {x: 280, expr: 'happy', look: 0.4}); st.focus = ['julia'];
      const ats = [at('prod'), at('taxa'), at('frete'), at('anun')];
      st.ui = <Abs x={520} y={620} s={pop(f, s0) * 1.2}><Pilha f={f} ats={ats} /></Abs>;
      if (after('prod')) set('julia', {expr: 'worried'});
      if (after('fim')) { set('julia', {expr: 'sad'}); st.stamp = stampTop(f, 'SOBROU 2 MIL', c.fim, G, 60); }
      break;
    }
    case 'j3': {
      on('julia', {x: 300, expr: 'smug', look: 0.4, pose: {L: [8, 0], R: [168, 8]}}); st.focus = ['julia'];
      st.ui = card(<Pensa />, s0, 1.05);
      break;
    }
    default: {
      bg = <Escritorio t={t} v="lei" titulo="⚖️ BENTO CONTAÊ" />;
      on('julia', {x: 800, expr: 'worried', look: -0.4}); on('bento', {x: 300, expr: 'smile', pose: POINT, look: 0.4}); st.focus = ['bento', 'julia'];
      if (id === 'j4') { st.bentoIn(); P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0);
        if (f >= s0 + 18) B([[s0, OPEN, 'smile'], [at('peg'), POINT, 'smug', 'up']]);
        if (after('peg')) st.ui = card(<Valor v="PEGADINHA 👀" w={560} col={RED} />, c.peg, 1.0); }
      if (id === 'j5') { P1('🔎', 'A LEI OLHA O QUE ENTRA', '#FFD84D', s0);
        B([[s0, 'scratch', 'neutral'], [at('entra'), POINT, 'happy']]);
        st.ui = card(<Lupa xk={after('sobra') ? cl((f - c.sobra) / 6) : 0} lk={after('entra') ? cl((f - c.entra) / 8) : 0} />, s0, 1.05);
        if (after('entra')) set('julia', {expr: 'surprised'}); }
      if (id === 'j6') {
        B([[s0, FWD, 'smile'], [at('ano'), TWO, 'surprised']]);
        st.ui = after('ano') ? card(<Valor v="R$ 96.000" sub="POR ANO" col={BLUE} w={560} />, c.ano, 1.05)
          : card(<Valor v="8.000 × 12" sub="POR MÊS × 12 MESES" col={BLUE} w={560} />, s0, 1.05);
        if (after('ano')) set('julia', {expr: 'shock', dy: hop(f, c.ano, 18)}); }
      if (id === 'j7') {
        B([[s0, OPEN, 'neutral'], [at('lim'), FWD, 'smile'], [at('pas'), SPLIT, 'surprised'], [at('sob24'), 'scratch', 'neutral']]);
        const pAt = c.pas ?? (c.lim !== undefined ? c.lim + 40 : 1e9);
        const k = f >= pAt ? cl((f - pAt) / 20) : 0;
        st.ui = card(<Regua lim={55} limTxt="NANO: ABAIXO DE R$ 55.000" val={96} k={k} max={120} ok={false} />, s0, 1.12);
        if (after('pas')) { st.stamp = stampTop(f, 'PASSOU!', c.pas + 20, RED); set('julia', {expr: 'shock', pose: SHOCK, dy: hop(f, c.pas + 20, 20)}); }
        if (after('sob24')) st.stamp = stampTop(f, 'SOBRA: 24 MIL/ANO', c.sob24, '#7A6A5A', 70); }
      if (id === 'j8') { P1('🚪', 'TEM SAÍDA: MEI', '#5DFF8A', s0);
        B([[s0, OPEN, 'happy'], [at('mei'), POINT, 'happy'], [at('das'), CHEER, 'happy']]);
        const k = after('mei') ? cl((f - c.mei) / 20) : 0;
        st.ui = card(<Regua lim={110} limTxt="MEI 2027: ATÉ R$ 110.000" val={96} k={k} max={120} ok />, s0, 1.12);
        if (after('mei')) set('julia', {expr: 'happy', pose: CHEER, dy: hop(f, c.mei + 20, 22)});
        if (after('das')) st.stamp = stampTop(f, 'DAS FIXO ✅', c.das, G, 90); }
      if (id === 'j9') {
        B([[s0, FWD, 'neutral'], [at('fat'), POINT, 'smile', 'up']]);
        st.ui = card(<LucroFat k={after('fat') ? cl((f - c.fat) / 8) : 0} />, s0, 1.05);
        set('julia', {expr: 'surprised'}); }
      if (id === 'j10') { on('julia', {x: 820, expr: 'happy', look: -0.4});
        B([[s0, OPEN, 'happy'], [at('coment'), 'pointDown', 'smile'], [at('manda'), 'wave', 'happy']]);
        if (after('manda')) { P1('📲', 'MANDA PRA QUEM VENDE ONLINE', '#5DFF8A', c.manda); st.ui = card(<R.ShareIcon s={220} />, c.manda, 1.0); }
        else { P1('💬', 'FATURA QUANTO? SOBRA QUANTO?', '#FFD84D', s0); st.ui = card(<Comenta />, s0, 1.0); } }
    }
  }
  return <Render x={x} st={st} specs={SPECS} order={ORDER} bg={bg} talk={/^j(4|5|6|7|8|9|10)$/.test(id)} />;
};
