import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, CIDA13, OSVALDO, JUNINHO, JUNINHO_E, GOLPISTA, BANCARIO, BENTO, POSES, Pose, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {DiaStamp, Folha} from './mprops';
import {Valor, Chat, NaoPede} from './jprops';
import {ListaGel, App, Prazos, Dez, Holerite, Meses, Lista13, CalAmigo} from './dprops';
import {INK, FY, r, W, ease, pop, hop, Abs, Svg, Bg, Floor, Casa, Agencia, AgenciaFrente, Golpe, CelMao, PapelMao, Balao, Tag, PilulaH,
  SHOCK, HOLD, PHONE, POINT, POINTL, CROSS, CHEER, WAVE, R2, CX, CY} from './Jair';
import {camera, cutFlash} from './camera';

/* Vídeo longo 16:9 "O 13º da Dona Cida" — cada frase vira cena.
   Cenários: padaria do seu Osvaldo (dia / madrugada / festa do amigo secreto), cozinha da Cida, agência (gerente),
   sala do golpista (tela dividida) e ceia de Natal. O Dr. Bento entra na história. Tudo reto. */
const FPS = 30;
const G = '#209869', RED = '#E0443A', BLUE = '#1E3A8A';

/* ---------------- PADARIA DO SEU OSVALDO ---------------- */
export const Padaria: React.FC<{t: number; mode?: 'dia' | 'cedo' | 'festa'}> = ({t, mode = 'dia'}) => {
  const cedo = mode === 'cedo';
  return (
    <Bg>
      <rect x={-100} y={0} width={2120} height={860} fill={cedo ? '#B89A78' : '#F6E3C2'} />
      {W(23, (i) => W(3, (j) => <rect key={`${i}-${j}`} x={-100 + i * 92} y={600 + j * 88} width={92} height={88} fill={(i + j) % 2 ? (cedo ? '#9AA8B0' : '#D6EAF2') : (cedo ? '#B8BEC0' : '#FFFDF5')} stroke={cedo ? '#8A9096' : '#C8D8DE'} strokeWidth={3} />))}
      {/* letreiro */}
      <g stroke={INK} strokeWidth={9}><rect x={-40} y={150} width={520} height={110} rx={18} fill="#8A4A22" /></g>
      <Tx x={220} y={198} s={40} fill="#FFE07A">🥖 PADARIA</Tx><Tx x={220} y={244} s={30} fill="#FFFDF5">DO SEU OSVALDO</Tx>
      {/* prateleiras de pão */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={-60} y={270} width={560} height={350} fill="#C08A54" />
        {W(3, (j) => <rect key={j} x={-60} y={360 + j * 110} width={560} height={18} fill="#8A5A2E" />)}
      </g>
      {W(3, (j) => W(5, (i) => <ellipse key={`${i}-${j}`} cx={-10 + i * 108} cy={336 + j * 110} rx={46} ry={24} fill={['#E8A85A', '#D08A3A', '#F2C27A'][(i + j) % 3]} stroke={INK} strokeWidth={5} />))}
      {/* janela */}
      <g stroke={INK} strokeWidth={9}>
        <rect x={1560} y={210} width={400} height={360} fill={cedo ? '#1B2142' : '#9ED4F0'} />
        <path d="M1760 210 V570 M1560 390 H1960" />
      </g>
      {cedo ? W(10, (i) => <circle key={i} cx={1590 + r(i) * 340} cy={240 + r(i + 7) * 130} r={4} fill="#FFF6C9" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)
        : <circle cx={1870} cy={290} r={44} fill="#FFE07A" stroke={INK} strokeWidth={6} />}
      {/* relógio */}
      <circle cx={1330} cy={300} r={60} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
      <path d={`M1330 300 L${1330 + Math.sin(t * 2) * 42} ${300 - Math.cos(t * 2) * 42}`} stroke={INK} strokeWidth={6} />
      {cedo && <path d="M1330 300 L1366 300" stroke={INK} strokeWidth={8} />}
      {/* quadro de preços */}
      <g stroke={INK} strokeWidth={7}><rect x={640} y={220} width={540} height={260} rx={12} fill="#2A3A2A" /></g>
      {['PÃO FRANCÊS · R$ 0,90', 'CAFÉ · R$ 4,00', 'PINGADO · R$ 5,50', 'SONHO · R$ 6,00'].map((l, i) => <Tx key={l} x={910} y={280 + i * 56} s={32} fill="#F4F1EA">{l}</Tx>)}
      {/* vitrine (atrás das pessoas) */}
      <g stroke={INK} strokeWidth={9}>
        <rect x={560} y={640} width={900} height={220} fill="#D8B98A" />
        <rect x={580} y={560} width={860} height={90} rx={10} fill="#CFE8F0" opacity={0.85} />
        <rect x={1290} y={500} width={140} height={70} rx={8} fill="#5A5A66" />
      </g>
      {W(7, (i) => <circle key={i} cx={630 + i * 115} cy={612} r={26} fill={['#E8A85A', '#F2C27A', '#E36A8E'][i % 3]} stroke={INK} strokeWidth={4} />)}
      {mode === 'festa' && <>
        <path d="M-100 30 Q960 150 2020 30" stroke="#2c9877" strokeWidth={22} fill="none" />
        {W(22, (i) => { const k = (i + 0.5) / 22; return <circle key={i} cx={-100 + 2120 * k} cy={30 + 240 * k * (1 - k) + 14} r={12}
          fill={['#E0443A', '#FFD84D', '#6FB8FF', '#5DFF8A'][i % 4]} opacity={0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)} />; })}
        <g stroke={INK} strokeWidth={7}><rect x={640} y={220} width={540} height={260} rx={12} fill="#C0392B" /></g>
        <Tx x={910} y={330} s={54} fill="#FFE07A">🎁 AMIGO SECRETO</Tx>
        <Tx x={910} y={410} s={40} fill="#fff">DA PADARIA</Tx>
      </>}
      <Floor y={860} a={cedo ? '#7A6048' : '#B8865A'} b={cedo ? '#6A5240' : '#A8764A'} />
      {cedo && <rect x={-100} y={0} width={2120} height={1080} fill="#1A1040" opacity={0.22} />}
    </Bg>
  );
};

/* ---------------- COZINHA DA CIDA (Casa + lista na geladeira) ---------------- */
export const Cozinha: React.FC<{t: number; done?: number}> = ({t, done = 0}) => (
  <>
    <Casa t={t} />
    <Svg>
      <g transform="translate(40 250)"><rect x={0} y={0} width={110} height={130} rx={6} fill="#FFF6C9" stroke={INK} strokeWidth={5} />
        <circle cx={55} cy={6} r={10} fill={RED} stroke={INK} strokeWidth={3} />
        {W(3, (i) => <g key={i}><rect x={14} y={36 + i * 30} width={80} height={8} rx={4} fill="#9A8A70" />
          {i < done && <path d={`M10 ${40 + i * 30} H100`} stroke={RED} strokeWidth={5} />}</g>)}</g>
    </Svg>
  </>
);

/* ---------------- CEIA DE NATAL (noite) ---------------- */
const Ceia: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={860} fill="#E8C9A0" />
    {W(14, (i) => <path key={i} d={`M${-100 + i * 160} 0 V860`} stroke="#DDBB90" strokeWidth={14} />)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={160} y={160} width={460} height={360} fill="#1B2142" /><path d="M390 160 V520 M160 340 H620" />
    </g>
    {W(12, (i) => <circle key={i} cx={190 + r(i) * 400} cy={190 + r(i + 3) * 300} r={4} fill="#FFF6C9" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
    <path d="M-100 40 Q960 140 2020 40" stroke="#2c9877" strokeWidth={22} fill="none" />
    {W(22, (i) => { const k = (i + 0.5) / 22; return <circle key={i} cx={-100 + 2120 * k} cy={40 + 200 * k * (1 - k) + 14} r={12}
      fill={['#E0443A', '#FFD84D', '#6FB8FF', '#5DFF8A'][i % 4]} opacity={0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)} />; })}
    {/* árvore */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={1700} y={760} width={60} height={100} fill="#8A5A2E" />
      <path d="M1730 300 L1560 560 H1900 Z" fill="#2c9877" /><path d="M1730 420 L1520 760 H1940 Z" fill="#2c9877" />
    </g>
    <text x={1730} y={320} fontSize={70} textAnchor="middle">⭐</text>
    {W(9, (i) => <circle key={i} cx={1590 + (i % 3) * 140 + (i > 5 ? 20 : 0)} cy={500 + Math.floor(i / 3) * 90} r={16} fill={['#E0443A', '#FFD84D', '#6FB8FF'][i % 3]} stroke={INK} strokeWidth={4}
      opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />)}
    {W(3, (i) => <rect key={`g${i}`} x={1560 + i * 120} y={790} width={90} height={70} rx={8} fill={['#E36A8E', '#6FB8FF', '#FFD84D'][i]} stroke={INK} strokeWidth={6} />)}
    <Floor y={860} a="#8A5A2E" b="#7A4A22" />
  </Bg>
);
const MesaCeia: React.FC = () => (
  <Svg><g stroke={INK} strokeWidth={9}>
    <rect x={300} y={800} width={1200} height={40} fill="#C0392B" /><rect x={320} y={840} width={1160} height={240} fill="#E8D7B0" />
    <ellipse cx={900} cy={780} rx={140} ry={50} fill="#C9762E" /><ellipse cx={900} cy={800} rx={170} ry={22} fill="#FFFDF5" />
    {W(4, (i) => <ellipse key={i} cx={440 + i * 300 + (i > 1 ? 120 : 0)} cy={796} rx={70} ry={16} fill="#FFFDF5" />)}
    <rect x={560} y={720} width={30} height={80} rx={6} fill="#FFFDF5" /><rect x={1210} y={720} width={30} height={80} rx={6} fill="#FFFDF5" />
  </g>
  <circle cx={575} cy={712} r={12} fill="#FFD84D" /><circle cx={1225} cy={712} r={12} fill="#FFD84D" /></Svg>
);

/* ---------------- peças de mão ---------------- */
const CupMao: React.FC = () => (
  <g transform="translate(0 -70)"><rect x={-34} y={-30} width={68} height={70} rx={10} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    <path d="M34 -14 q30 0 30 22 q0 22 -30 22" fill="none" stroke={INK} strokeWidth={6} />
    <path d="M-10 -44 q8 -12 0 -24 M10 -44 q8 -12 0 -24" stroke="#C8C0B0" strokeWidth={5} fill="none" /></g>
);
const PanoMao: React.FC = () => (
  <g transform="translate(0 -60)"><rect x={-50} y={-30} width={100} height={60} rx={10} fill="#6FB8FF" stroke={INK} strokeWidth={6} />
    <path d="M-36 -10 H36 M-36 10 H36" stroke="#4A90D0" strokeWidth={5} /></g>
);
const PresenteMao: React.FC = () => (
  <g transform="translate(0 -80)"><rect x={-56} y={-40} width={112} height={90} rx={8} fill="#E0443A" stroke={INK} strokeWidth={6} />
    <rect x={-10} y={-40} width={20} height={90} fill="#FFD84D" stroke={INK} strokeWidth={4} />
    <path d="M0 -40 q-30 -34 -40 -6 q20 10 40 6 q30 -34 40 -6 q-20 10 -40 6" fill="#FFD84D" stroke={INK} strokeWidth={5} /></g>
);
const BIG = (k: string, txt: string, col: string) => <div style={{font: '900 130px Inter', color: col, WebkitTextStroke: '14px #1A0E06', paintOrder: 'stroke fill'}}>{txt}</div>;

type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; hold?: React.ReactNode; walk?: number | null; dy: number; look: number};
type Place = 'padaria' | 'padaria_c' | 'casa' | 'agencia' | 'ceia' | 'festa';
type Pill = {i: string; t: string; c: string; a: number};

export const CidaStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 'h1';
  const place: Place = ((sc as any)?.bg?.[0]?.kind ?? 'padaria') as Place;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  const nOf = (ks: string[]) => ks.filter((k) => after(k)).length;
  const mk = (xx: number, s = 0.62): Who => ({show: false, x: xx, y: FY, s, expr: 'neutral', pose: POSES.down, dy: 0, look: 0, walk: null});
  const C: Record<string, Who> = {cida: mk(700), osv: mk(1250), jun: mk(1300), golp: mk(480), ger: mk(480), bento: mk(1250)};
  const on = (k: string, o: Partial<Who> = {}) => { C[k] = {...C[k], show: true, ...o}; };
  const set = (k: string, o: Partial<Who>) => { C[k] = {...C[k], ...o}; };
  let ui: React.ReactNode = null, mid: React.ReactNode = null, stamp: React.ReactNode = null, tags: React.ReactNode = null;
  let pill: Pill = {i: '💰', t: 'O 13º DA DONA CIDA', c: '#5DFF8A', a: 0};
  let focus: string[] = ['cida'];
  let split: null | 'golpe' | 'agencia' = null;
  let done = 0, junE = false;
  const big = (txt: string, at: number, col?: string, y = 330) => f >= at && f < at + 40 ? <Abs x={960} y={y}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
  const card = (node: React.ReactNode, at = s0, s = 0.8, xx = CX, yy = CY) => <Abs x={xx} y={yy} s={pop(f, at) * s * 1.22}>{node}</Abs>;
  const walkIn = (k: string, from: number, to: number, at: number, dur = 20) => {
    const wk = Math.min(1, Math.max(0, (f - at) / dur));
    C[k] = {...C[k], show: f >= at, x: interpolate(wk, [0, 1], [from, to], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - at) / 9 : null, pose: wk < 1 ? POSES.walk : C[k].pose};
  };
  const P1 = (i: string, tt: string, cc: string, a: number) => { pill = {i, t: tt, c: cc, a}; };
  const balao = (txt: string, at: number, xx: number, col?: string, s = 46) => <Abs x={xx} y={330} s={pop(f, at)}><Balao txt={txt} col={col} s={s} /></Abs>;
  const bentoIn = (xx = 900, look = -0.3) => { on('bento', {x: xx, expr: 'smile', pose: POINTL, look}); };

  switch (id) {
    case 'h1': {
      on('cida', {x: 640, expr: after('quatro') ? 'shock' : 'happy', pose: after('quatro') ? SHOCK : CHEER, dy: hop(f, 2, 26) + (after('quatro') ? hop(f, c.quatro, 30) : 0)});
      ui = card(<Valor v="13º SALÁRIO" sub="ESPEROU O ANO INTEIRO" />, s0, 0.78, CX - 80, CY);
      P1('💰', 'A DONA CIDA ESPEROU O 13º O ANO INTEIRO', '#5DFF8A', 0);
      if (after('quatro')) { P1('⚠️', 'EM UMA SEMANA, 4 PESSOAS…', '#FF4D5A', c.quatro); stamp = big('4 PESSOAS', c.quatro, RED); }
      break;
    }
    case 'h2': case 'h3': {
      P1('⚠️', '4 PESSOAS QUERIAM O 13º DELA', '#FF4D5A', s0);
      on('cida', {x: 760, expr: 'shock', pose: SHOCK});
      const acc: [string, string, number, string][] = [['osv', 'PATRÃO', 330, 'patrao'], ['golp', 'GOLPISTA', 1160, 'golp'], ['ger', 'GERENTE', 1430, 'ger'], ['jun', 'FILHO', 1700, 'filho']];
      acc.forEach(([k, , xx, cue]) => { if (id === 'h3' || after(cue)) on(k, {x: xx, expr: k === 'jun' ? 'smug' : 'angry', pose: k === 'osv' ? POINT : POINTL, look: k === 'osv' ? 0.5 : -0.5}); });
      tags = <>{acc.map(([k, lab, xx, cue]) => C[k].show && <Abs key={k} x={xx} y={420} s={id === 'h3' ? 1 : pop(f, c[cue])}><Tag txt={lab} col="#FF4D5A" /></Abs>)}</>;
      const cur = [...acc].reverse().find(([, , , cue]) => after(cue));
      if (id === 'h2' && cur) P1('👉', cur[1] === 'FILHO' ? 'E O PRÓPRIO FILHO' : cur[1] === 'PATRÃO' ? 'O PATRÃO' : cur[1] === 'GOLPISTA' ? 'UM GOLPISTA' : 'O GERENTE DO BANCO', '#FF4D5A', c[cur[3]]);
      focus = ['cida', 'osv', 'golp', 'ger', 'jun'];
      if (id === 'h3') {
        P1('⚖️', 'QUEM TINHA RAZÃO?', '#FFD84D', s0);
        mid = <Abs x={960} y={260} s={pop(f, s0)}><R2 /></Abs>;
        if (after('fica')) P1('👀', 'FICA ATÉ O FINAL', '#FFD84D', c.fica);
      }
      break;
    }
    case 'b1': {
      on('cida', {x: 640, expr: 'smile', pose: POSES.down});
      if (!after('quatro')) { on('osv', {x: 1250, expr: 'smile', look: -0.4}); P1('🥖', '3 ANOS NA PADARIA DO SEU OSVALDO', '#FFD84D', s0);
        tags = <><Abs x={640} y={400} s={pop(f, s0) * 0.85}><Tag txt="DONA CIDA" col="#5DFF8A" /></Abs><Abs x={1250} y={400} s={pop(f, s0 + 8) * 0.85}><Tag txt="SEU OSVALDO · PATRÃO" col="#FF9A4A" /></Abs></>; }
      else {
        set('cida', {x: 900});
        P1('🕓', 'ACORDA ÀS 4 DA MANHÃ', '#FFFFFF', c.quatro); stamp = big('04:00', c.quatro, BLUE);
        if (after('cafe')) { P1('☕', 'ABRE A LOJA E FAZ O CAFÉ', '#FFD84D', c.cafe); set('cida', {pose: HOLD, hold: <CupMao />}); }
        if (after('limpa')) { P1('🧽', 'E LIMPA TUDO ANTES DO 1º CLIENTE', '#6FB8FF', c.limpa); set('cida', {pose: {L: [8, 0], R: [90 + Math.sin(t * 10) * 30, -20]}, hold: <PanoMao />}); }
      }
      focus = ['cida', 'osv'];
      break;
    }
    case 'b2': case 'b3': {
      on('cida', {x: 640, expr: 'smile', pose: id === 'b3' ? POINTL : POSES.hips, look: id === 'b3' ? -0.5 : 0.3});
      const n = id === 'b3' ? 3 : nOf(['cartao', 'escola', 'ceia']);
      P1('📝', id === 'b3' ? 'A LISTA PRONTA NA GELADEIRA' : ['ELA TINHA UM PLANO', 'PAGAR O CARTÃO ATRASADO', 'MATERIAL DA ESCOLA', 'E A CEIA DE NATAL'][n], '#FFD84D',
        id === 'b3' ? s0 : [s0, c.cartao, c.escola, c.ceia][n]);
      ui = card(<ListaGel n={Math.max(n, id === 'b2' ? 0 : 3)} />, s0, 0.85, 1450, 470);
      break;
    }
    case 'c1': {
      on('cida', {x: 640, expr: after('nada') ? 'shock' : 'smile', pose: after('app') ? PHONE : POSES.down, hold: after('app') ? <CelMao /> : undefined, dy: after('nada') ? hop(f, c.nada, 24) : 0});
      P1('📆', '30/11: DIA DA 1ª PARCELA', '#FFFFFF', s0); stamp = big('30 DE NOVEMBRO', s0, '#E0662A');
      if (after('app')) { P1('📱', 'ABRIU O APP DO BANCO…', '#FFFFFF', c.app); ui = card(<App top="🏦 13º SALÁRIO" v={after('nada') ? 'R$ 0,00' : '…'} sub={after('nada') ? 'NADA CAIU' : 'CARREGANDO'} col={RED} />, c.app, 0.7, 1400, 480); }
      if (after('nada')) P1('😶', 'NADA.', '#FF4D5A', c.nada);
      break;
    }
    case 'c2': case 'c3': case 'c4': {
      on('osv', {x: 1200, expr: 'smug', pose: CROSS, look: -0.5});
      on('cida', {x: 640, expr: 'worried', look: 0.5});
      focus = ['osv', 'cida'];
      if (id === 'c2') { walkIn('cida', -200, 640, s0, 22); P1('🥖', 'FOI FALAR COM O SEU OSVALDO', '#FFD84D', s0); if (after('resp')) P1('🗣️', 'E ELE RESPONDEU…', '#FF9A4A', c.resp); set('osv', {expr: after('resp') ? 'smug' : 'neutral', pose: after('resp') ? CROSS : POSES.down}); }
      if (id === 'c3') { P1('😒', '"ESSE ANO TÁ DIFÍCIL"', '#FF9A4A', s0); mid = balao(after('jan') ? '13º SÓ EM JANEIRO 🙄' : 'ESSE ANO TÁ DIFÍCIL…', after('jan') ? c.jan : s0 + 3, 1200);
        if (after('jan')) { P1('📆', '"13º SÓ EM JANEIRO"', '#FF4D5A', c.jan); set('cida', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'c4') { P1('😡', '"SE FICAR RECLAMANDO…"', '#FF4D5A', s0); set('osv', {expr: 'angry', pose: POINTL}); set('cida', {expr: 'shock', pose: SHOCK});
        mid = balao(after('fila') ? 'TEM FILA QUERENDO SEU LUGAR!' : 'SE FICAR RECLAMANDO…', after('fila') ? c.fila : s0 + 3, 1150, RED, 42);
        if (after('fila')) P1('🚪', '"TEM FILA QUERENDO SEU LUGAR"', '#FF4D5A', c.fila); }
      break;
    }
    case 'c5': {
      on('cida', {x: 960, expr: 'sad', pose: {L: [28, 25], R: [28, 25]}});
      P1('😢', 'VOLTOU PRO BALCÃO SEGURANDO O CHORO', '#6FB8FF', s0);
      mid = <Abs x={1030} y={420 + ((f - s0) % 20) * 3} s={pop(f, s0 + 10) * 0.6}><div style={{fontSize: 60}}>💧</div></Abs>;
      break;
    }
    case 'e1': {
      on('cida', {x: 560, expr: 'surprised', pose: SHOCK, look: 0.5});
      walkIn('bento', 2100, 1100, s0, 18); if (f >= s0 + 18) set('bento', {pose: {L: [8, 0], R: [95, -95]}, expr: 'smile', look: -0.4});
      P1('✋', 'CALMA, QUE O BENTO CONTA', '#FFD84D', s0);
      focus = ['bento', 'cida'];
      break;
    }
    case 'e2': case 'e3': case 'e4': case 'e5': case 'e6': case 'e7': case 'e8': case 'e9': case 'e10': case 'e11': {
      on('cida', {x: 480, expr: 'worried', look: 0.5}); bentoIn(900);
      focus = ['bento', 'cida'];
      if (id === 'e2') { P1('🚫', '13º NÃO É FAVOR DO PATRÃO', '#FF4D5A', s0);
        if (after('lei')) { P1('⚖️', 'É LEI!', '#5DFF8A', c.lei); stamp = big('É LEI!', c.lei, G); set('bento', {expr: 'angry', dy: hop(f, c.lei, 24)}); set('cida', {expr: 'surprised'}); } }
      if (id === 'e3') { P1('📕', 'LEI 4.090, DE 1962', '#FFD84D', s0);
        ui = card(<Papel title="LEI 4.090 / 1962" lines={['13º SALÁRIO', 'É OBRIGATÓRIO', 'HÁ MAIS DE 60 ANOS']} hi={Math.min(2, Math.floor((f - s0) / 30))} color="#6b4024" />, s0, 0.8); }
      if (id === 'e4') { const n = 1 + nOf(['dom']);
        P1(n === 2 ? '🧹' : '🪪', n === 2 ? 'VALE PRA EMPREGADA DOMÉSTICA' : 'CARTEIRA ASSINADA = TEM DIREITO', '#5DFF8A', n === 2 ? c.dom : s0);
        ui = card(<R.Checklist items={['CARTEIRA ASSINADA', 'EMPREGADA DOMÉSTICA']} n={n} />, s0, 0.72, CX, 470); set('cida', {expr: n === 2 ? 'happy' : 'neutral'}); }
      if (id === 'e5') { const n = 1 + nOf(['seg']);
        P1('📆', n === 2 ? '2ª PARCELA: ATÉ 20 DE DEZEMBRO' : '1ª PARCELA: ATÉ 30 DE NOVEMBRO', '#FFD84D', n === 2 ? c.seg : s0);
        ui = card(<Prazos n={n} />, s0, 0.8); }
      if (id === 'e6') { const k = nOf(['dom', 'sexta']);
        P1(k === 2 ? '✅' : k === 1 ? '😬' : '📆', k === 2 ? 'TEM QUE PAGAR ATÉ SEXTA, DIA 18' : k === 1 ? 'DIA 20 CAI NUM DOMINGO' : 'E EM 2026…', k === 2 ? '#5DFF8A' : '#FFD84D', [s0, c.dom, c.sexta][k]);
        ui = card(<Dez k={k} />, s0, 0.72, CX, 470); }
      if (id === 'e7') { P1('💸', 'ATRASOU? MULTA POR FUNCIONÁRIO', '#FF4D5A', s0);
        ui = card(after('multa') ? <Valor v="MULTA 💸" sub="POR CADA FUNCIONÁRIO" col={RED} w={560} /> : <Valor v="ATRASOU?" sub="E SE O PATRÃO…" col={RED} w={560} />, after('multa') ? c.multa : s0, 0.8); }
      if (id === 'e8') { P1(after('anon') ? '🕶️' : '📢', after('anon') ? 'PODE SER ANÔNIMA' : 'DENÚNCIA NO MINISTÉRIO DO TRABALHO', '#FFD84D', after('anon') ? c.anon : s0);
        ui = card(<Folha title="MINISTÉRIO DO TRABALHO" big="DENÚNCIA 📢" sub={after('anon') ? 'PODE SER ANÔNIMA 🕶️' : 'ATRASO DO 13º'} color={BLUE} ok={after('anon')} />, s0, 0.85); }
      if (id === 'e9') { set('cida', {x: 330}); set('bento', {x: 760, pose: POINT, look: 0.4}); on('osv', {x: 1300, expr: 'angry', pose: POINTL, look: -0.5});
        P1('➕', 'E TEM MAIS…', '#FFFFFF', s0);
        if (after('ameaca')) { P1('🙅', 'AMEAÇAR DEMITIR NÃO RESOLVE', '#FF4D5A', c.ameaca); mid = balao('RECLAMOU? RUA! 😡', c.ameaca, 1300, RED); set('osv', {expr: f > c.ameaca + 40 ? 'worried' : 'angry', pose: f > c.ameaca + 40 ? POSES.down : POINTL}); }
        focus = ['bento', 'osv', 'cida']; }
      if (id === 'e10') { const n = 1 + nOf(['ferias', 'aviso', 'multa']);
        P1('📄', ['13º PROPORCIONAL', 'FÉRIAS COM 1/3', 'AVISO PRÉVIO', 'MULTA DE 40% DO FGTS'][n - 1], '#FFD84D', [s0, c.ferias, c.aviso, c.multa][n - 1]);
        ui = card(<Lista13 title="DEMITIU SEM JUSTA CAUSA? PAGA:" items={[['✓ 13º PROPORCIONAL', G], ['✓ FÉRIAS + 1/3', G], ['✓ AVISO PRÉVIO', G], ['✓ MULTA DE 40% DO FGTS', G]]} n={n} head={BLUE} />, s0, 0.7, CX, 470); }
      if (id === 'e11') { P1('✊', 'COBRAR O QUE É SEU NÃO É JUSTA CAUSA', '#5DFF8A', s0); stamp = big('NÃO É JUSTA CAUSA', s0, G, 360);
        set('cida', {expr: 'happy', pose: CHEER, dy: Math.abs(Math.sin(t * 8)) * 20}); }
      break;
    }
    case 'f1': {
      on('cida', {x: 520, expr: 'smug', pose: POINT, look: 0.5});
      on('osv', {x: 1100, expr: 'neutral', pose: HOLD, hold: <PapelMao />, look: -0.3});
      P1('🖨️', 'IMPRIMIU E COLOCOU NO CAIXA', '#FFFFFF', s0);
      if (after('leu')) { P1('🤔', 'O SEU OSVALDO LEU… E COÇOU A CABEÇA', '#FF9A4A', c.leu); set('osv', {expr: 'worried', pose: {L: [8, 0], R: [60, -175]}, hold: undefined}); }
      if (after('caiu')) { P1('✅', 'NO DIA SEGUINTE, A 1ª PARCELA CAIU', '#5DFF8A', c.caiu); set('cida', {expr: 'happy', pose: CHEER});
        ui = card(<App top="🏦 13º SALÁRIO" v="1ª PARCELA ✓" sub="DEPOSITADA" col={G} />, c.caiu, 0.7, 1560, 480); }
      focus = ['osv', 'cida'];
      break;
    }
    case 'f2': {
      on('cida', {x: 960, expr: 'worried'});
      P1('⏸️', 'MAS A SEMANA SÓ ESTAVA COMEÇANDO', '#FF4D5A', s0); stamp = big('MAS…', s0, RED, 360);
      break;
    }
    case 'g1': case 'g2': {
      on('cida', {x: 640, expr: id === 'g2' ? 'surprised' : 'smile', pose: PHONE, hold: <CelMao buzz={id === 'g1' && after('msg')} t={t} />, look: 0.4});
      if (id === 'g1') { P1('🍽️', 'NA HORA DO ALMOÇO…', '#FFFFFF', s0); if (after('msg')) { P1('📱', 'CHEGOU UMA MENSAGEM', '#FFD84D', c.msg);
        ui = card(<Chat title="BANCO OFICIAL ✅" msgs={[{de: 'BANCO 💰', txt: 'Olá, Cida! 🎁'}]} />, c.msg, 0.62, 1450, 470); } }
      if (id === 'g2') { P1('🏦', 'FOTO DE BANCO E LETRA BONITA', '#FFD84D', s0);
        ui = card(<Chat title="BANCO OFICIAL ✅" msgs={[{de: 'BANCO 💰', txt: 'Olá, Cida! 🎁'}, ...(after('antec') ? [{de: 'BANCO 💰', txt: 'Antecipe seu 13º HOJE!'}, {de: 'BANCO 💰', txt: '👉 bit.ly/13-agora'}] : [])]} />, s0, 0.62, 1450, 470);
        if (after('antec')) P1('💸', '"ANTECIPE A 2ª PARCELA HOJE"', '#FF9A4A', c.antec); }
      break;
    }
    case 'g3': {
      split = 'golpe';
      on('golp', {x: 480, expr: 'smug', pose: PHONE, hold: <CelMao />, look: 0.4});
      on('cida', {x: 1440, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: -0.4});
      P1('🔗', '"CLIQUE NO LINK…"', '#FF9A4A', s0);
      if (after('cod')) { P1('🔢', '"…E CONFIRME O CÓDIGO DO SMS"', '#FF4D5A', c.cod); ui = card(<Folha title="💬 SMS" big="CÓDIGO: 4821" sub="NÃO COMPARTILHE" color={RED} />, c.cod, 0.72, 960, 420); }
      focus = ['golp', 'cida'];
      break;
    }
    case 'g5': case 'g6': case 'g7': case 'g8': case 'g9': {
      on('cida', {x: 480, expr: 'shock', pose: SHOCK, look: 0.5}); bentoIn(900); set('bento', {expr: 'angry'});
      focus = ['bento', 'cida'];
      if (id === 'g5') { P1('🔁', 'ESSE GOLPE VOLTA TODO FIM DE ANO', '#FF4D5A', s0); ui = card(<Dez k={0} marks={[]} />, s0, 0.62, CX, 470); }
      if (id === 'g6') { set('cida', {expr: 'worried', pose: POSES.down});
        P1(after('banco') ? '🏦' : '🏢', after('banco') ? 'BANCO NÃO MANDA LINK' : 'EMPRESA NÃO PEDE SENHA, CÓDIGO OU TAXA', '#FF4D5A', after('banco') ? c.banco : s0);
        ui = card(<NaoPede title="NINGUÉM DE VERDADE PEDE" items={['SENHA', 'CÓDIGO', 'TAXA', 'LINK']} hi={after('banco') ? 3 : -1} />, s0, 0.72, CX, 480); }
      if (id === 'g7') { P1('🔑', 'O CÓDIGO DO SMS É A CHAVE DA CONTA', '#FFD84D', s0);
        ui = card(after('entrega') ? <Folha title="PASSOU O CÓDIGO?" big="📱 ENTREGOU TUDO" sub="O CELULAR INTEIRO" color={RED} /> : <Folha title="CÓDIGO DO SMS" big="🔑 = CHAVE" sub="DA SUA CONTA" color={BLUE} />, after('entrega') ? c.entrega : s0, 0.85);
        if (after('entrega')) P1('😱', 'ENTREGOU O CELULAR PRO GOLPISTA', '#FF4D5A', c.entrega); }
      if (id === 'g8') { const n = 1 + nOf(['bo', 'med']); set('cida', {expr: 'worried', pose: POSES.down}); set('bento', {expr: 'smile'});
        P1(['☎️', '🚓', '↩️'][n - 1], ['CAIU? LIGA PRO BANCO NA HORA', 'FAZ O BOLETIM DE OCORRÊNCIA', 'PIX? PEDE O MED AO BANCO'][n - 1], '#5DFF8A', [s0, c.bo, c.med][n - 1]);
        ui = card(<R.Checklist items={['LIGA PRO BANCO', 'BOLETIM DE OCORRÊNCIA', 'MED DO PIX']} n={n} />, s0, 0.72, CX, 470); }
      if (id === 'g9') { set('cida', {expr: 'neutral', pose: POSES.down}); set('bento', {expr: 'smile'});
        P1(after('rapido') ? '⚡' : '⏳', after('rapido') ? 'QUANTO MAIS RÁPIDO, MELHOR' : 'ATÉ 80 DIAS PRA CONTESTAR', '#FFD84D', after('rapido') ? c.rapido : s0);
        ui = card(<P.Calendar top="MED DO PIX" day="80" sub="DIAS" w={360} />, s0, 0.8, CX, 430); }
      break;
    }
    case 'g10': {
      on('cida', {x: 640, expr: 'smug', pose: PHONE, hold: <CelMao />, look: 0.4});
      P1(after('bloq') ? '🚫' : '🗑️', after('bloq') ? 'E BLOQUEOU O NÚMERO' : 'A DONA CIDA APAGOU A MENSAGEM', '#5DFF8A', after('bloq') ? c.bloq : s0);
      ui = card(<App top="💬 BANCO OFICIAL ✅" v={after('bloq') ? 'BLOQUEADO 🚫' : 'APAGADA 🗑️'} col={RED} />, s0, 0.7, 1400, 480);
      break;
    }
    case 'i1': {
      on('cida', {x: 640, expr: after('banco') ? 'surprised' : 'smile', pose: after('banco') ? PHONE : POSES.hips, hold: after('banco') ? <CelMao buzz t={t} /> : undefined, look: 0.4});
      P1('📆', '3 DIAS DEPOIS…', '#FFFFFF', s0); stamp = big('3 DIAS DEPOIS', s0, BLUE);
      if (after('banco')) { P1('📞', 'QUEM LIGOU FOI O PRÓPRIO BANCO', '#6FB8FF', c.banco); ui = card(<App top="📞 CHAMADA" v="BANCO 🏦" sub="GERENTE" col={BLUE} />, c.banco, 0.7, 1400, 480); }
      break;
    }
    case 'i2': case 'i3': {
      split = 'agencia';
      on('ger', {x: 480, expr: 'happy', pose: PHONE, hold: <CelMao />, look: 0.4});
      on('cida', {x: 1440, expr: 'smile', pose: PHONE, hold: <CelMao />, look: -0.4});
      focus = ['ger', 'cida'];
      if (id === 'i2') { P1('😊', 'O GERENTE LIGOU TODO SIMPÁTICO', '#6FB8FF', s0);
        if (after('benef')) { P1('🎁', '"A SENHORA TEM UM BENEFÍCIO"', '#FFD84D', c.benef); ui = card(<Folha title="🎁 BENEFÍCIO" big="LIBERADO ✓" sub="PARA DONA CIDA" color={G} />, c.benef, 0.72, 960, 420); } }
      if (id === 'i3') { P1('💸', '"ANTECIPAÇÃO DO 13º"', '#FFD84D', s0);
        ui = card(<Folha title="🎁 ANTECIPAÇÃO DO 13º" big={after('aceitar') ? 'ACEITAR ✓' : 'CAI AGORA'} sub="É SÓ ACEITAR" color={G} ok={after('aceitar')} />, s0, 0.72, 960, 420);
        if (after('aceitar')) P1('👆', '"É SÓ ACEITAR"', '#5DFF8A', c.aceitar);
        if (after('presente')) { P1('🎁', 'PARECE PRESENTE…', '#FFD84D', c.presente); set('cida', {expr: 'happy'}); } }
      break;
    }
    case 'i4': case 'i5': case 'i6': case 'i7': case 'i8': case 'i9': {
      on('cida', {x: 480, expr: 'worried', look: 0.5}); bentoIn(900);
      focus = ['bento', 'cida'];
      if (id === 'i4') { P1('👀', 'MAS PRESTA ATENÇÃO', '#FFD84D', s0);
        if (after('emp')) { P1('🏦', 'ANTECIPAÇÃO = EMPRÉSTIMO', '#FF4D5A', c.emp); stamp = big('EMPRÉSTIMO!', c.emp, RED); set('cida', {expr: 'shock', pose: SHOCK}); }
        if (after('juros')) { P1('💸', 'TEM JUROS', '#FF4D5A', c.juros); ui = card(<Valor v="+ JUROS 💸" sub="ANTECIPAÇÃO DO 13º" col={RED} w={560} />, c.juros, 0.8); } }
      if (id === 'i5') { const n = 1 + nOf(['caro']);
        P1(n === 2 ? '📈' : '💵', n === 2 ? 'E DEPOIS COBRA MAIS CARO' : 'TE ADIANTA UM DINHEIRO QUE JÁ ERA SEU', n === 2 ? '#FF4D5A' : '#5DFF8A', n === 2 ? c.caro : s0);
        ui = card(<Lista13 title="O BANCO…" items={[['💵 ADIANTA O QUE JÁ É SEU', G], ['📈 E COBRA MAIS CARO', RED]]} n={n} head={BLUE} />, s0, 0.75); }
      if (id === 'i6') { P1('📆', 'A 2ª PARCELA JÁ IA CAIR DIA 18', '#FFD84D', s0); ui = card(<Dez k={0} marks={[18]} />, s0, 0.62, CX, 470);
        if (after('juros')) { P1('🤔', 'PRA QUE PAGAR JUROS POR UNS DIAS?', '#FF4D5A', c.juros); set('cida', {expr: 'neutral', pose: {L: [70, -20], R: [70, -20]}}); } }
      if (id === 'i7') { P1('🧮', 'OUTRA CONTA QUE QUASE NINGUÉM FAZ', '#FFD84D', s0); ui = card(<Folha title="ATENÇÃO" big="🧮 OUTRA CONTA" sub="QUE QUASE NINGUÉM FAZ" color={BLUE} />, s0, 0.85); }
      if (id === 'i8') { P1('💳', 'O CARTÃO DELA ESTAVA ATRASADO', '#FFFFFF', s0);
        if (after('rot')) { P1('🔥', 'NO ROTATIVO', '#FF4D5A', c.rot); }
        ui = card(after('caro') ? <Folha title="JUROS DO ROTATIVO" big="DOS MAIS CAROS 🔥" sub="DO PAÍS" color={RED} /> : <Valor v={after('rot') ? 'ROTATIVO 🔥' : 'CARTÃO 💳'} sub="ATRASADO" col={RED} w={560} />, after('caro') ? c.caro : after('rot') ? c.rot : s0, 0.8);
        if (after('caro')) { P1('🔥', 'UM DOS JUROS MAIS CAROS DO PAÍS', '#FF4D5A', c.caro); set('cida', {expr: 'shock', pose: SHOCK}); } }
      if (id === 'i9') { const n = 1 + nOf(['contas', 'pres']); set('cida', {expr: 'smile'});
        P1(['1️⃣', '2️⃣', '3️⃣'][n - 1], ['PRIMEIRO: A DÍVIDA MAIS CARA', 'DEPOIS: AS CONTAS DO MÊS', 'SÓ DEPOIS: OS PRESENTES'][n - 1], '#5DFF8A', [s0, c.contas, c.pres][n - 1]);
        ui = card(<Lista13 title="A ORDEM CERTA DO 13º" items={[['1º 🔥 DÍVIDA MAIS CARA', RED], ['2º 🧾 CONTAS DO MÊS', BLUE], ['3º 🎁 PRESENTES', G]]} n={n} />, s0, 0.75); }
      break;
    }
    case 'k1': case 'k2': {
      on('cida', {x: 640, expr: 'smile', pose: PHONE, hold: <CelMao />, look: 0.4});
      if (id === 'k1') { P1('📆', '18 DE DEZEMBRO: A 2ª PARCELA', '#FFFFFF', s0); stamp = big('18 DE DEZEMBRO', s0, G);
        ui = card(<App top="🏦 13º SALÁRIO" v={after('menor') ? 'MENOR?! 😱' : '2ª PARCELA ✓'} sub={after('menor') ? 'QUE A PRIMEIRA' : 'DEPOSITADA'} col={after('menor') ? RED : G} />, s0, 0.7, 1400, 480);
        if (after('susto')) { P1('😨', 'E A DONA CIDA LEVOU UM SUSTO', '#FF4D5A', c.susto); set('cida', {expr: 'surprised'}); }
        if (after('menor')) { P1('📉', 'VEIO MENOR QUE A PRIMEIRA', '#FF4D5A', c.menor); set('cida', {expr: 'shock', dy: hop(f, c.menor, 24)}); } }
      if (id === 'k2') { set('cida', {expr: 'angry', pose: CROSS, hold: undefined}); P1('😠', 'ACHOU QUE O PATRÃO ROUBOU DE NOVO', '#FF4D5A', s0);
        mid = balao('O SEU OSVALDO ME ROUBOU?! 😠', s0 + 3, 700, RED, 42);
        if (after('nao')) { walkIn('bento', 2100, 1200, c.nao, 14); set('bento', {expr: 'smile', look: -0.4}); if (f >= c.nao + 14) set('bento', {pose: {L: [8, 0], R: [95, -95]}}); P1('✋', 'NÃO ROUBOU', '#5DFF8A', c.nao); set('cida', {expr: 'surprised', pose: POSES.down}); mid = null; }
        focus = ['cida', 'bento']; }
      break;
    }
    case 'k3': case 'k4': case 'k5': case 'k6': case 'k7': case 'k8': {
      on('cida', {x: 480, expr: 'neutral', look: 0.5}); bentoIn(900);
      focus = ['bento', 'cida'];
      if (id === 'k3') { const n = after('seg') ? 3 : 1;
        P1(n === 3 ? '➖' : '✅', n === 3 ? 'OS DESCONTOS FICAM PRA 2ª' : '1ª PARCELA: SEM DESCONTO NENHUM', n === 3 ? '#FF4D5A' : '#5DFF8A', n === 3 ? c.seg : s0);
        ui = card(<Holerite n={n} />, s0, 0.75); }
      if (id === 'k4') { P1('🧾', 'SAI O INSS E O IMPOSTO DE RENDA', '#FF4D5A', s0); ui = card(<Holerite n={3} />, s0, 0.75);
        if (after('novid')) { P1('🆕', 'E AQUI TEM NOVIDADE', '#FFD84D', c.novid); stamp = big('NOVIDADE!', c.novid, '#E0662A'); } }
      if (id === 'k5') { P1('📆', 'DESDE 2026…', '#FFFFFF', s0);
        ui = card(<Valor v={after('isento') ? 'ISENTO ✓' : 'ATÉ R$ 5 MIL'} sub={after('isento') ? 'IR: QUEM GANHA ATÉ R$ 5 MIL' : 'POR MÊS'} col={G} w={560} />, after('isento') ? c.isento : s0, 0.8);
        if (after('isento')) { P1('🎉', 'ATÉ R$ 5 MIL POR MÊS: ISENTO DE IR', '#5DFF8A', c.isento); set('cida', {expr: 'happy', pose: CHEER, dy: Math.abs(Math.sin(t * 8)) * 20}); } }
      if (id === 'k6') { set('cida', {expr: 'happy'}); P1(after('certo') ? '✅' : '🧾', after('certo') ? 'A CONTA FECHOU CERTINHO' : 'PRA DONA CIDA, SÓ SAIU O INSS', '#5DFF8A', after('certo') ? c.certo : s0);
        ui = card(<Holerite n={3} isento />, s0, 0.75); }
      if (id === 'k7') { const n = Math.min(12, Math.max(0, Math.floor((f - s0) / 5)));
        P1('📅', after('mes') ? 'O 13º É CONTADO POR MÊS' : 'UMA REGRA QUE POUCA GENTE SABE', '#FFD84D', after('mes') ? c.mes : s0);
        ui = card(<Meses n={n} />, s0, 0.75); }
      if (id === 'k8') { const st = nOf(['prop', 'falta']);
        P1(['🗓️', '⏳', '🚫'][st], ['15 DIAS OU MAIS = 1/12', 'ENTROU NO MEIO DO ANO? PROPORCIONAL', 'FALTA SEM JUSTIFICATIVA TIRA O MÊS'][st], st === 2 ? '#FF4D5A' : '#FFD84D', [s0, c.prop, c.falta][st]);
        ui = card(<Meses n={st === 1 ? 6 : 12} falta={st === 2 ? 4 : -1} />, s0, 0.75); }
      break;
    }
    case 'l1': case 'l2': {
      on('cida', {x: 560, expr: 'happy', pose: id === 'l1' && !after('filho') ? PHONE : POSES.down, hold: id === 'l1' && !after('filho') ? <CelMao /> : undefined, look: 0.4});
      on('jun', {x: 1150, expr: 'smile', pose: POSES.hips, look: -0.5});
      focus = ['cida', 'jun'];
      if (id === 'l1') { P1('💳', 'DINHEIRO NA CONTA, CARTÃO PAGO', '#5DFF8A', s0);
        if (!after('filho')) { C.jun.show = false; ui = card(<App top="💳 CARTÃO" v="PAGO ✓" sub="FATURA ZERADA" col={G} />, s0, 0.7, 1400, 480); }
        else { walkIn('jun', 2100, 1150, c.filho, 20); P1('👦', 'APARECEU O FILHO, O JUNINHO', '#6FB8FF', c.filho);
          tags = <Abs x={1150} y={400} s={pop(f, c.filho + 20) * 0.85}><Tag txt="JUNINHO · FILHO" col="#6FB8FF" /></Abs>; } }
      if (id === 'l2') { set('jun', {expr: 'happy', pose: {L: [70, -20], R: [70, -20]}});
        const st = nOf(['cel', 'juro']);
        P1(['🙏', '📱', '🤞'][st], ['"MÃE, ME EMPRESTA SEU NOME?"', '"CELULAR PARCELADO NO SEU CARTÃO"', '"EU PAGO TODO MÊS. JURO!"'][st], '#FFD84D', [s0, c.cel, c.juro][st]);
        mid = balao(['MÃE, ME EMPRESTA SEU NOME? 🙏', 'COMPRO NO SEU CARTÃO 📱', 'PAGO TODO MÊS. JURO! 🤞'][st], [s0 + 2, c.cel, c.juro][st], 1150, INK, 42);
        set('cida', {expr: st === 2 ? 'worried' : 'surprised'}); }
      break;
    }
    case 'l3': case 'l4': case 'l5': {
      on('cida', {x: 330, expr: 'worried', look: 0.5}); on('jun', {x: 1300, expr: 'smug', pose: POSES.hips, look: -0.5}); bentoIn(780, 0.3); set('bento', {pose: POINT});
      focus = ['bento', 'cida', 'jun'];
      if (id === 'l3') { P1('💔', 'AQUI MUITA FAMÍLIA SE ENROLA', '#FF4D5A', s0);
        if (after('assina')) { P1('✍️', 'QUEM ASSINA A COMPRA É QUEM DEVE', '#FFD84D', c.assina); ui = card(<Papel title="COMPRA PARCELADA" lines={['NO NOME DA CIDA', 'QUEM ASSINA', 'É QUEM DEVE ✍️']} hi={2} color={BLUE} />, c.assina, 0.68, 1600, 420); } }
      if (id === 'l4') { set('jun', {expr: 'worried'}); P1('🙈', 'SE O JUNINHO PARAR DE PAGAR…', '#FF4D5A', s0);
        if (after('cobra')) { P1('📞', 'O BANCO COBRA A DONA CIDA', '#FF4D5A', c.cobra); set('cida', {expr: 'shock', pose: SHOCK}); }
        if (after('serasa')) { P1('🚫', 'O NOME NO SERASA É O DELA', '#FF4D5A', c.serasa); ui = card(<Folha title="SERASA" big="NOME SUJO ✗" sub="CPF DA DONA CIDA" color={RED} />, c.serasa, 0.72, 1600, 420); } }
      if (id === 'l5') { P1('🔁', 'O 13º PAGOU UMA DÍVIDA…', '#FFD84D', s0);
        ui = card(after('outra') ? <Valor v="DÍVIDA NOVA ✗" sub="O COMEÇO DE OUTRA" col={RED} w={560} /> : <Valor v="DÍVIDA PAGA ✓" sub="COM O 13º" w={560} />, after('outra') ? c.outra : s0, 0.68, 1600, 420);
        if (after('outra')) { P1('😩', '…E VIRA O COMEÇO DE OUTRA', '#FF4D5A', c.outra); set('cida', {expr: 'sad'}); } }
      break;
    }
    case 'l6': {
      on('cida', {x: 640, expr: after('ideia') ? 'happy' : 'angry', pose: after('ideia') ? {L: [8, 0], R: [95, -95]} : CROSS, look: 0.4});
      on('jun', {x: 1250, expr: after('ideia') ? 'surprised' : 'sad', look: -0.5});
      focus = ['cida', 'jun'];
      P1('🙅', 'A DONA CIDA DISSE NÃO', '#FF4D5A', s0); stamp = big('NÃO!', s0, RED, 360);
      if (after('ideia')) { P1('💡', 'MAS DEU UMA IDEIA', '#FFD84D', c.ideia); mid = <Abs x={700} y={300 + Math.sin(t * 5) * 8} s={pop(f, c.ideia)}><div style={{fontSize: 120}}>💡</div></Abs>; }
      break;
    }
    case 'l7': {
      junE = true;
      on('jun', {x: 640, expr: 'happy', pose: CHEER, dy: Math.abs(Math.sin(t * 7)) * 16, look: 0.3});
      on('cida', {x: 1080, expr: 'smile', pose: POSES.hips, look: -0.4}); on('osv', {x: 1450, expr: 'smile', look: -0.4});
      P1('🛵', 'ENTREGADOR NO FIM DE SEMANA', '#FF9A4A', s0);
      if (after('vista')) { P1('💵', 'JUNTA E COMPRA À VISTA', '#5DFF8A', c.vista); ui = card(<Valor v="À VISTA ✓" sub="COM O DINHEIRO DELE" w={520} />, c.vista, 0.7, 1500, 300); }
      focus = ['jun', 'cida', 'osv'];
      break;
    }
    case 'm1': case 'm2': {
      on('osv', {x: 260, expr: 'smile', look: 0.4}); on('cida', {x: 560, expr: 'happy', pose: POSES.hips, look: 0.2}); junE = true; on('jun', {x: 860, expr: 'happy', look: -0.3});
      focus = ['cida', 'osv', 'jun'];
      if (id === 'm1') { P1('📋', '30 DIAS DEPOIS, O RESUMO', '#FFD84D', s0); stamp = big('30 DIAS DEPOIS', s0, G); }
      if (id === 'm2') { const n = 1 + nOf(['golp', 'ger', 'cart', 'jun']);
        const L: [string, string, string][] = [['✅', 'O PATRÃO PAGOU NO PRAZO', '#5DFF8A'], ['🚫', 'O GOLPISTA FICOU SEM NADA', '#FF4D5A'], ['🙅', 'O GERENTE FICOU SEM COMISSÃO', '#FF4D5A'], ['💳', 'O CARTÃO DA CIDA ZEROU', '#5DFF8A'], ['📱', 'JUNINHO COMPROU À VISTA', '#5DFF8A']];
        P1(L[n - 1][0], L[n - 1][1], L[n - 1][2], [s0, c.golp, c.ger, c.cart, c.jun][n - 1]);
        if (n === 1 && f > s0 + 60) set('osv', {pose: {L: [70, -20], R: [8, 0]}, expr: 'worried'});
        ui = card(<Lista13 title="📋 RESUMO" items={[['✓ PATRÃO PAGOU NO PRAZO', G], ['✗ GOLPISTA: SEM NADA', RED], ['✗ GERENTE: SEM COMISSÃO', RED], ['✓ CARTÃO DA CIDA: ZERADO', G], ['✓ JUNINHO: COMPROU À VISTA', G]]} n={n} />, s0, 0.68, 1480, 480); }
      break;
    }
    case 'm3': case 'n1': {
      on('cida', {x: 700, expr: 'happy', pose: id === 'n1' ? POSES.pointDown : CHEER, look: 0.2}); junE = false; on('jun', {x: 1100, expr: 'happy', look: -0.3});
      focus = ['cida', 'jun'];
      if (id === 'm3') { P1('🎄', 'A CEIA DE NATAL SAIU!', '#5DFF8A', s0); done = after('lista') ? Math.min(3, 1 + Math.floor((f - c.lista) / 8)) : 0;
        if (after('lista')) { P1('✅', 'COM A LISTA TODA RISCADA', '#5DFF8A', c.lista); ui = card(<ListaGel n={3} done={done} />, c.lista, 0.72, 1500, 420); } }
      if (id === 'n1') { set('jun', {show: false}); set('cida', {x: 760});
        P1(after('coment') ? '💬' : after('pat') ? '😒' : '🤔', after('coment') ? 'COMENTA AÍ!' : after('pat') ? 'OU O PATRÃO TÁ ENROLANDO?' : 'JÁ RECEBEU O SEU 13º?', '#FFD84D', after('coment') ? c.coment : after('pat') ? c.pat : s0);
        ui = card(<Valor v={after('pat') ? 'ENROLANDO? 😒' : 'JÁ RECEBEU?'} sub="E O SEU 13º…" w={560} />, after('pat') ? c.pat : s0, 0.8, 1450, 380);
        if (after('coment')) mid = <Abs x={1450} y={680} s={pop(f, c.coment)}><P.Comment w={300} lines={2} /></Abs>; }
      break;
    }
    case 'n2': {
      on('bento', {x: 760, expr: 'smile', pose: after('inscr') ? WAVE(t) : POSES.pointDown});
      focus = ['bento'];
      P1(after('manda') ? '📲' : after('inscr') ? '⭐' : '👍', after('manda') ? 'MANDA PRA QUEM ESPERA O 13º' : after('inscr') ? 'SE INSCREVE NO BENTO CONTAÊ' : 'DEIXA O LIKE', after('inscr') && !after('manda') ? '#FFD84D' : '#5DFF8A',
        after('manda') ? c.manda : after('inscr') ? c.inscr : s0);
      ui = <>
        <Abs x={1400} y={360} s={pop(f, s0) * (1 + 0.06 * Math.sin(t * 7))}><div style={{fontSize: 150}}>👍</div></Abs>
        {after('inscr') && <Abs x={1400} y={600} s={pop(f, c.inscr)}><P.FollowBtn w={440} done={f >= c.inscr + 12} /></Abs>}
        {after('manda') && <Abs x={1720} y={380} s={pop(f, c.manda)}><R.ShareIcon s={180} /></Abs>}
      </>;
      break;
    }
    case 'n3': {
      on('cida', {x: 520, expr: 'smug', pose: after('cal') ? POINT : HOLD, hold: after('cal') ? undefined : <PresenteMao />, look: 0.4});
      on('osv', {x: 900, expr: after('verm') ? 'shock' : after('cal') ? 'surprised' : 'happy', pose: after('verm') ? SHOCK : after('cal') ? HOLD : POSES.down,
        hold: after('cal') && !after('verm') ? <PapelMao /> : undefined, dy: after('verm') ? hop(f, c.verm, 30) : 0, look: -0.4});
      focus = after('verm') ? ['osv'] : ['cida', 'osv'];
      P1('🎁', 'AMIGO SECRETO DA PADARIA', '#5DFF8A', s0);
      if (after('osv')) P1('🤔', 'O QUE O SEU OSVALDO GANHOU?', '#FFD84D', c.osv);
      if (after('cal')) { P1('📅', 'UM CALENDÁRIO', '#FFD84D', c.cal); ui = card(<CalAmigo k={after('verm') ? Math.min(1, (f - c.verm) / 10) : 0} />, c.cal, 0.78, 1480, 440); }
      if (after('verm')) P1('🔴', '30/11 E 18/12 MARCADOS EM VERMELHO', '#FF4D5A', c.verm);
      break;
    }
  }

  // câmera: cada troca de plano alterna o rosto em foco
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  let si = 0; shots.forEach((s: any, i: number) => { if (Math.round(s.at * FPS) <= f) si = i; });
  const vis = focus.filter((k) => C[k]?.show);
  const fk = vis.length ? vis[si % vis.length] : 'cida';
  const fp = C[fk];
  const cam = camera(f, shots, sc?.punch ?? [], {x: fp.x, y: fp.y - fp.dy - fp.s * 740}, 1.25);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const lawScene = /^(e([2-9]|1[01])|g[5-9]|i[4-9]|k[3-8]|l[345]|n2)$/.test(id);
  const SPEC: Record<string, Spec> = {cida: CIDA13, osv: OSVALDO, jun: junE ? JUNINHO_E : JUNINHO, golp: GOLPISTA, ger: BANCARIO, bento: BENTO};
  const order = ['ger', 'golp', 'osv', 'jun', 'bento', 'cida'];
  const draw = (ks: string[]) => ks.filter((k) => C[k].show).map((k) => {
    const w = C[k];
    return <Person key={k} P={SPEC[k]} x={w.x} y={w.y - w.dy} s={w.s} t={t} expr={w.expr} pose={w.pose} look={w.look} walk={w.walk ?? null}
      holdR={w.hold ?? undefined} talk={k === 'bento' && lawScene && speaking ? 0.85 : 0} />;
  });
  const bgOf = (p: Place) => p === 'padaria' ? <Padaria t={t} /> : p === 'padaria_c' ? <Padaria t={t} mode="cedo" /> : p === 'festa' ? <Padaria t={t} mode="festa" />
    : p === 'ceia' ? <Ceia t={t} /> : p === 'agencia' ? <Agencia t={t} /> : <Cozinha t={t} done={id === 'm3' ? done : 0} />;
  const leftKey = split === 'golpe' ? 'golp' : 'ger';
  const scene = split
    ? <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, width: 1920}}>{split === 'golpe' ? <Golpe t={t} /> : <><Agencia t={t} /></>}<Svg>{draw([leftKey])}</Svg>
          {split === 'agencia' && <AgenciaFrente />}</div></div>
      <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -960, top: 0, width: 1920, height: 1080}}><Cozinha t={t} /><Svg>{draw(['cida'])}</Svg></div></div>
      <div style={{position: 'absolute', left: 952, top: 0, width: 16, height: 1080, background: '#FFE11A', boxShadow: '0 0 0 6px #1A0E06'}} />
    </>
    : <>
      {bgOf(place)}
      <Svg>{draw(order)}</Svg>
      {place === 'ceia' && <MesaCeia />}
    </>;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: split ? undefined : cam.transform, transformOrigin: cam.transformOrigin}}>
        {scene}
        {place === 'padaria_c' && id === 'f2' && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(60,0,80,0.05) 30%, rgba(20,0,30,0.55) 100%)'}} />}
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {tags}
      {mid}
      {ui}
      {stamp}
      <PilulaH icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
