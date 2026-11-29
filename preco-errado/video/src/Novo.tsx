import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, PAULO, CAIXA, GERENTE, FILA, POSES} from './Person';
import {Pilula} from './legenda';
import * as R from './props3';
import * as P from './props';
import {Ctx} from './Scenes';

/* TESTE "mix": as partes em que a história é contada usam o cenário novo (cheio, câmera aberta, bonecos menores);
   as partes da lei continuam no estilo original. */
const INK = '#262321';
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const Tx: React.FC<{x: number; y: number; s: number; fill: string; children: React.ReactNode}> = ({x, y, s, fill, children}) =>
  <text x={x} y={y} fontSize={s} fontFamily="InterD" fontWeight={900} fill={fill} stroke="none" textAnchor="middle">{children}</text>;
const PROD = ['#E0443A', '#F2B040', '#2f6fd0', '#2c9877', '#E36A8E', '#FFF4DC', '#9A6AC8', '#E0662A'];

/* carrinho de compras */
export const Carrinho: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={6}>
    <path d="M-90 -120 L-70 -20 H70 L90 -110 Z" fill="#C9D3DC" />
    {W(4, (i) => <path key={i} d={`M${-70 + i * 45} -110 V-24`} strokeWidth={3} />)}
    {W(3, (i) => <rect key={`p${i}`} x={-60 + i * 40} y={-160 + (i % 2) * 14} width={34} height={50} fill={PROD[i + 2]} strokeWidth={3} />)}
    <path d="M90 -110 L110 -140" strokeWidth={8} />
    <circle cx={-55} cy={0} r={14} fill="#2A2A30" /><circle cx={55} cy={0} r={14} fill="#2A2A30" />
  </g>
);

/* ---------------- SUPERMERCADO POR DENTRO ---------------- */
export const Mercado: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1920} fill="#EDE4D2" />
    {/* teto com luminárias */}
    <rect x={-60} y={0} width={1200} height={150} fill="#D8CDB6" />
    {W(5, (i) => <g key={i}><rect x={-20 + i * 240} y={110} width={180} height={22} rx={8} fill="#FFFDF0" stroke={INK} strokeWidth={5} />
      <path d={`M${-20 + i * 240} 132 L${-80 + i * 240} 900 H${220 + i * 240} L${160 + i * 240} 132 Z`} fill="#FFFDF0" opacity={0.12} /></g>)}
    {/* placas dos corredores */}
    {[['HORTIFRUTI', '#2c9877'], ['BEBIDAS', '#2f6fd0'], ['LIMPEZA', '#9A6AC8']].map(([n, c], i) => (
      <g key={n} transform={`translate(${120 + i * 380} ${230 + Math.sin(t * 1.5 + i) * 5})`} stroke={INK} strokeWidth={6}>
        <path d="M0 -80 V-30" /><rect x={-130} y={-30} width={260} height={70} rx={12} fill={c} />
        <Tx x={0} y={18} s={38} fill="#fff">{n}</Tx>
      </g>
    ))}
    {/* prateleiras cheias */}
    {W(3, (k) => <g key={k} stroke={INK} strokeWidth={6}>
      <rect x={-40 + k * 380} y={320} width={340} height={600} fill="#B8A88A" />
      {W(5, (j) => <g key={j}>
        <rect x={-30 + k * 380} y={330 + j * 116} width={320} height={14} fill="#8A6A4A" strokeWidth={3} />
        {W(8, (i) => { const kind = (i + j * 3 + k) % 3; const x = -24 + k * 380 + i * 39; const base = 330 + j * 116; const c = PROD[(i + j + k) % 8];
          return kind === 0 ? <rect key={i} x={x} y={base - 70} width={34} height={70} rx={3} fill={c} strokeWidth={3} />
            : kind === 1 ? <path key={i} d={`M${x + 8} ${base} V${base - 60} q0 -10 6 -14 v-14 h6 v14 q6 4 6 14 V${base} Z`} fill={c} strokeWidth={3} />
            : <rect key={i} x={x + 2} y={base - 40} width={30} height={40} rx={8} fill={c} strokeWidth={3} />; })}
      </g>)}
    </g>)}
    {/* outros caixas ao fundo */}
    {[0, 1].map((k) => <g key={k} transform={`translate(${80 + k * 460} 0)`} stroke={INK} strokeWidth={6}>
      <rect x={0} y={980} width={300} height={110} fill="#8A5A3A" />
      <rect x={0} y={960} width={300} height={30} rx={8} fill="#3A3A40" />
      <rect x={230} y={880} width={70} height={80} rx={8} fill="#D8D2C4" />
      <path d="M150 880 V700" strokeWidth={5} />
      <rect x={110} y={660} width={80} height={60} rx={10} fill={k ? '#2c9877' : '#E0443A'} />
      <Tx x={150} y={705} s={40} fill="#fff">{String(k + 3)}</Tx>
    </g>)}
    {/* chão */}
    <rect x={-60} y={1090} width={1200} height={830} fill="#F2EEE4" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 120} 1090 L${540 + (i - 5) * 420} 1920`} stroke="#DCD4C4" strokeWidth={5} />)}
    {W(6, (i) => <path key={i} d={`M-60 ${1090 + i * i * 24} H1140`} stroke="#DCD4C4" strokeWidth={5} />)}
  </svg>
);

/* balcão do caixa em primeiro plano (desenhado POR CIMA da operadora) */
export const Balcao: React.FC<{t: number; price?: string; red?: boolean}> = ({t, price = 'R$ 0,40', red = false}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8}>
      <rect x={-20} y={1170} width={640} height={260} fill="#8A5A3A" />
      <rect x={-20} y={1138} width={640} height={44} rx={10} fill="#3A3A40" />
      {W(14, (i) => <rect key={i} x={((i * 48 - t * 60) % 672 + 672) % 672 - 40} y={1146} width={24} height={26} fill="#4A4A52" strokeWidth={2} />)}
      {/* compras andando na esteira */}
      {W(4, (i) => { const x = ((i * 160 - t * 60) % 640 + 640) % 640 - 20; return <rect key={`c${i}`} x={x} y={1070 - (i % 2) * 20} width={70} height={70 + (i % 2) * 20} rx={6} fill={PROD[i + 1]} strokeWidth={5} />; })}
      {/* registradora + pote de balas */}
      <rect x={430} y={1000} width={170} height={140} rx={14} fill="#D8D2C4" />
      <rect x={448} y={1016} width={134} height={54} rx={6} fill="#13233A" />
      <rect x={60} y={1020} width={110} height={118} rx={20} fill="#DCEEF4" />
      {W(8, (i) => <circle key={i} cx={78 + (i % 4) * 25} cy={1060 + Math.floor(i / 4) * 30} r={10} fill={PROD[i % 8]} strokeWidth={3} />)}
    </g>
    <Tx x={515} y={1056} s={30} fill={red ? '#FF4A3D' : '#7CF29A'}>{price}</Tx>
  </svg>
);


/* display do caixa voltado para o cliente (grande e legível) */
const Display: React.FC<{price: string; red: boolean; glow: boolean; label?: string}> = ({price, red, glow, label = 'TOTAL'}) => (
  <div style={{position: 'absolute', left: 515, top: 880, transform: 'translate(-50%, -50%)', filter: glow ? 'drop-shadow(0 0 30px rgba(255,60,40,0.95))' : 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>
    <svg width={300} height={150} viewBox="0 0 300 150" style={{overflow: 'visible'}}>
      <rect x={140} y={140} width={20} height={120} fill="#3A3A40" stroke={INK} strokeWidth={5} />
      <rect x={6} y={6} width={288} height={138} rx={18} fill="#13233A" stroke={INK} strokeWidth={9} />
      <text x={150} y={46} fontSize={24} fontFamily="InterD" fontWeight={900} fill="#9CC3FF" textAnchor="middle">{label}</text>
      <text x={150} y={116} fontSize={62} fontFamily="InterD" fontWeight={900} fill={red ? '#FF4A3D' : '#7CF29A'} textAnchor="middle">{price}</text>
    </svg>
  </div>
);
/* etiqueta pendurada na prateleira (grande e legível) */
const Etiqueta: React.FC<{stamp?: number; x?: number; y?: number}> = ({stamp = 0, x = 230, y = 640}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%) rotate(-4deg)', filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>
    <R.ShelfTag w={300} price="R$ 19,90" />
    {stamp > 0 && <div style={{position: 'absolute', left: 150, top: 70, transform: `translate(-50%, -50%) rotate(-12deg) scale(${1.22 - 0.22 * Math.min(1, stamp)})`}}>
      <P.Stamp text="VELHA" w={230} /></div>}
  </div>
);
const Check: React.FC<{x: number; y: number; ok?: boolean; s?: number}> = ({x, y, ok = true, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`}}><R.Check s={80} ok={ok} /></div>
);

const pop = (f: number, at: number) => (f < at ? 0 : Math.min(1, 0.4 + 0.6 * (1 + 2.70158 * (Math.min(1, (f - at) / 6) - 1) ** 3 + 1.70158 * (Math.min(1, (f - at) / 6) - 1) ** 2)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);

export const STORY = new Set(['s1', 's2', 's3', 's6', 's19']);

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c} = x;
  const id = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0)?.id ?? 's1';
  const pan = Math.sin(t * 0.5) * 12;
  // estado do caixa
  let price = 'R$ 32,90', red = true, glow = false, label = 'TOTAL';
  if (id === 's1') { const jump = f >= 4; price = jump ? 'R$ 32,90' : 'R$ 19,90'; red = jump; glow = jump && Math.floor(f / 4) % 2 === 0; }
  if (id === 's3') { label = 'PAGO ✓'; }
  if (id === 's19') { price = 'R$ 19,90'; red = false; }
  const loopEnd = id === 's19' && f >= c.olhou;
  // Paulo
  const paulo = (() => {
    if (id === 's1') return {expr: f >= 4 ? 'shock' : 'smile', pose: f >= 4 ? POSES.handsHead : POSES.hips, dy: hop(f, 4, 34)};
    if (id === 's2') return {expr: f >= c.pd ? 'shock' : 'worried', pose: f >= c.pd ? POSES.handsHead : POSES.shrug, dy: hop(f, c.pd, 26)};
    if (id === 's3') return {expr: f >= c.perdeu ? 'sad' : 'neutral', pose: f < s0 + 30 ? {L: [70, -20], R: [8, 0]} : POSES.down, dy: 0};
    if (id === 's6') return {expr: f >= c.naovale ? 'sad' : 'worried', pose: f >= c.velha ? POSES.shrug : POSES.give, dy: 0};
    return {expr: loopEnd ? 'shock' : 'neutral', pose: loopEnd ? POSES.handsHead : POSES.walk, dy: hop(f, c.olhou ?? 0, 30)};
  })();
  const walkIn = id === 's19' && f < s0 + 24;
  const px = walkIn ? interpolate(f, [s0, s0 + 24], [1250, 790], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 790;
  // gerente (só na cena 6)
  const gWalk = id === 's6' && f < s0 + 22;
  const gx = id === 's6' ? interpolate(f, [s0, s0 + 22], [-200, 150], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 0;
  // texto do topo (pílula)
  const pill = id === 's1' || id === 's2' ? {i: '🏷️', t: 'PAGA OU DEIXA?', c: '#FFD84D', a: id === 's1' ? 0 : s0}
    : id === 's3' ? (f >= c.perdeu ? {i: '💸', t: '+R$ 13 À TOA', c: '#FF4D5A', a: c.perdeu} : {i: '💳', t: 'O PAULO PAGOU', c: '#FFFFFF', a: s0})
    : id === 's6' ? (f >= c.naovale ? {i: '🚫', t: '"NÃO VALE"', c: '#FF4D5A', a: c.naovale} : {i: '👔', t: '"ETIQUETA VELHA"', c: '#FFFFFF', a: c.velha ?? s0})
    : loopEnd ? {i: '🏷️', t: 'PAGA OU DEIXA?', c: '#FFD84D', a: c.olhou} : {i: '🛒', t: 'NA SEMANA SEGUINTE...', c: '#FFFFFF', a: s0};
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px)`}}>
        <Mercado t={t} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {FILA.slice(0, 4).map((sp, i) => <Person key={i} P={sp} x={300 + (i % 2) * 460 + (i > 1 ? 70 : 0)} y={1080} s={0.28} t={t} expr="smile" pose={POSES.down} look={-0.5} />)}
          {[0, 1].map((i) => <Carrinho key={i} x={230 + i * 460} y={1088} s={0.42} />)}
          <Person P={CAIXA} x={300} y={1300} s={0.55} t={t} look={0.7}
            expr={id === 's2' ? 'smug' : id === 's3' ? 'smile' : 'neutral'}
            pose={id === 's2' ? POSES.hips : id === 's3' && f < s0 + 30 ? {L: [8, 0], R: [80, -40]} : POSES.down}
            talk={id === 's2' && f >= c.pd && f < c.pd + 50 ? 0.8 : 0} />
        </svg>
        <Balcao t={t} price={price} red={red} />
        <Display price={price} red={red} glow={glow} label={label} />
        {(id !== 's6' || true) && <Etiqueta stamp={id === 's6' && f >= (c.velha ?? 1e9) ? (f - c.velha) / 5 : 0} />}
        {id === 's1' && <Check x={360} y={590} />}
        {(id === 's1' && f >= 4) && <Check x={640} y={830} ok={false} s={pop(f, 4)} />}
        {id === 's2' && f >= c.pd && <div style={{position: 'absolute', left: 330, top: 780, transform: `translate(-50%, -50%) scale(${pop(f, c.pd)})`}}>
          <R.Balloon w={360} text="PAGA OU DEIXA." /></div>}
        {id === 's3' && f >= c.perdeu && <div style={{position: 'absolute', left: 640, top: 760, transform: `translate(-50%, -50%) rotate(-6deg) scale(${pop(f, c.perdeu)})`}}>
          <div style={{background: '#E0443A', border: '8px solid #1E120B', borderRadius: 20, padding: '4px 22px', font: '900 64px InterD', color: '#fff'}}>−R$ 13</div></div>}
        {id === 's6' && f >= c.naovale && <Check x={360} y={590} ok={false} s={pop(f, c.naovale)} />}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {id === 's6' && <Person P={GERENTE} x={gx} y={1360} s={0.6} t={t} expr="smug" look={0.6} walk={gWalk ? (f - s0) / 9 : null}
            pose={gWalk ? POSES.walk : {L: [8, 0], R: [150, 15]}} finger={gWalk ? null : 'up'} talk={f >= (c.velha ?? 1e9) && f < c.naovale + 25 ? 0.8 : 0} />}
          <Person P={PAULO} x={px} y={1330 - paulo.dy} s={0.6} t={t} expr={paulo.expr as any} look={-0.6} pose={walkIn ? POSES.walk : (paulo.pose as any)}
            walk={walkIn ? (f - s0) / 9 : null} />
        </svg>
        {/* primeiro plano */}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g stroke={INK} strokeWidth={8}>
            <rect x={-30} y={1560} width={460} height={420} rx={20} fill="#E0443A" />
            <rect x={-10} y={1520} width={420} height={60} rx={14} fill="#FFD34A" />
            {W(5, (i) => <circle key={i} cx={30 + i * 80} cy={1520} r={38} fill={['#F2B040', '#E36A8E', '#7CC36B', '#E0662A', '#FFD34A'][i]} strokeWidth={5} />)}
            <rect x={60} y={1640} width={280} height={90} rx={14} fill="#fff" />
            <path d="M760 1620 l40 -80 h180 l40 80 Z" fill="none" strokeWidth={12} />
            <rect x={720} y={1620} width={300} height={190} rx={18} fill="#2f6fd0" />
            {W(3, (i) => <rect key={i} x={750 + i * 85} y={1580} width={60} height={70} rx={8} fill={PROD[i + 3]} strokeWidth={5} />)}
          </g>
          <Tx x={200} y={1704} s={56} fill="#E0443A">OFERTA</Tx>
        </svg>
        {id === 's1' && f >= 4 && f < 18 && <div style={{position: 'absolute', left: 700, top: 980, transform: 'rotate(10deg)', font: '900 64px InterD', color: '#FFE11A',
          WebkitTextStroke: '12px #1A0E06', paintOrder: 'stroke fill'}}>BIP!</div>}
      </div>
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
