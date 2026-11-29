import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Person, BENTO, POSES, Spec} from './Person';
import {em as emW} from './fit';

/* EXEMPLO de cenário "cheio" no estilo do kit novo, com os bonecos do Bento menores.
   0–4,4 s: sala de estar completa (Dona Lu recebe a mensagem falsa do "Procon")
   4,4–8 s: rua do centro cheia (Dr. Bento explica no canto, pequeno) */

const INK = '#262321';
const FPS = 30;
const DONA_LU: Spec = {skin: '#e8b58c', hair: 'bun', hairCol: '#c9c6c0', shirt: '#9A6AC8', emblem: '#FFE11A', pants: '#4A3A5A',
  glasses: true, seed: 51};
const PED: Spec[] = [
  {skin: '#e0a882', hair: 'quiff', hairCol: '#2a1a12', shirt: '#E0443A', pants: '#2b3550', seed: 61},
  {skin: '#a8714c', hair: 'long', hairCol: '#1a100a', shirt: '#F2B040', pants: '#355a9c', seed: 62},
  {skin: '#f0c7a0', hair: 'grey', hairCol: '#9a9a9a', shirt: '#4FA0B5', pants: '#5A4A3A', seed: 63},
  {skin: '#8a5a3c', hair: 'short', hairCol: '#1a100a', shirt: '#7CC36B', pants: '#2b2b33', seed: 64, cap: '#2f6fd0'},
  {skin: '#d9a07a', hair: 'bun', hairCol: '#6b3b1d', shirt: '#E36A8E', pants: '#2b3550', seed: 65},
];
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const Tx: React.FC<{x: number; y: number; s: number; fill: string; children: React.ReactNode; anchor?: string}> = ({x, y, s, fill, children, anchor = 'middle'}) =>
  <text x={x} y={y} fontSize={s} fontFamily="InterD" fontWeight={900} fill={fill} stroke="none" textAnchor={anchor as any}>{children}</text>;

/* ---------------- SALA DE ESTAR CHEIA ---------------- */
const Sala: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    {/* parede com papel listrado */}
    <rect x={-60} y={0} width={1200} height={1400} fill="#F2C58A" />
    {W(16, (i) => <rect key={i} x={-60 + i * 80} y={0} width={36} height={1400} fill="#EBB878" />)}
    <rect x={-60} y={1100} width={1200} height={300} fill="#C98A52" />
    <rect x={-60} y={1090} width={1200} height={24} fill="#8A5A2E" stroke={INK} strokeWidth={6} />
    {/* janela com a cidade */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={560} y={170} width={470} height={520} fill="#9FD6F2" />
      {W(7, (i) => <rect key={i} x={575 + i * 66} y={420 - (i % 3) * 70} width={56} height={270 + (i % 3) * 70} fill={['#C9D8E8', '#B8C8DC', '#D8E2EE'][i % 3]} strokeWidth={4} />)}
      {W(12, (i) => <rect key={`w${i}`} x={590 + (i % 6) * 70} y={470 + Math.floor(i / 6) * 70} width={20} height={26} fill="#FFF3C9" strokeWidth={0} />)}
      <circle cx={680 + Math.sin(t * 0.3) * 6} cy={260} r={40} fill="#FFE29A" strokeWidth={0} />
      <path d="M795 170 V690 M560 430 H1030" />
    </g>
    {/* cortinas */}
    {[530, 1040].map((x, k) => <path key={k} d={`M${x} 140 q${k ? 40 : -40} 300 ${k ? 10 : -10} 600 h${k ? 70 : -70} q${k ? 20 : -20} -300 ${k ? -10 : 10} -600 Z`}
      fill="#C0392B" stroke={INK} strokeWidth={7} />)}
    <rect x={500} y={128} width={570} height={18} rx={9} fill="#6B4024" stroke={INK} strokeWidth={5} />
    {/* estante com livros e plantas */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-20} y={220} width={380} height={860} fill="#8A5A2E" />
      {W(4, (j) => <g key={j}>
        <rect x={0} y={250 + j * 205} width={340} height={180} fill="#6B4024" strokeWidth={4} />
        {W(7, (i) => <rect key={i} x={10 + i * 44} y={250 + j * 205 + 180 - (100 + r(i + j * 7) * 60)} width={36} height={100 + r(i + j * 7) * 60}
          fill={['#E0443A', '#2f6fd0', '#F2B040', '#2c9877', '#9A6AC8', '#E36A8E', '#E8D7B0'][(i + j) % 7]} strokeWidth={3} />)}
      </g>)}
      <path d="M240 455 q20 -60 0 -110 q50 30 40 110 Z" fill="#3CAB8A" strokeWidth={4} />
      <rect x={225} y={455} width={60} height={50} fill="#C9553A" strokeWidth={4} />
    </g>
    {/* quadros */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={400} y={260} width={130} height={170} fill="#E8B94A" /><rect x={414} y={274} width={102} height={142} fill="#7CC36B" />
      <circle cx={465} cy={330} r={22} fill="#FFE29A" strokeWidth={3} />
    </g>
    {/* relógio */}
    <g transform="translate(465 560)" stroke={INK} strokeWidth={6}>
      <circle r={50} fill="#FFFDF5" />
      <path d={`M0 0 L${Math.sin(t * 6) * 36} ${-Math.cos(t * 6) * 36}`} />
      <path d={`M0 0 L${Math.sin(t / 3) * 24} ${-Math.cos(t / 3) * 24}`} strokeWidth={9} />
    </g>
    {/* luminária de chão */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={1000} y={760} width={14} height={560} fill="#3A2A20" />
      <path d="M940 760 h134 l-30 -120 h-74 Z" fill="#F2B040" />
      <ellipse cx={1007} cy={1320} rx={60} ry={16} fill="#3A2A20" />
    </g>
    {/* sofá */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={120} y={930} width={760} height={230} rx={40} fill="#2c9877" />
      <rect x={160} y={980} width={680} height={120} rx={30} fill="#3CAB8A" />
      <rect x={90} y={960} width={110} height={260} rx={40} fill="#2c9877" />
      <rect x={800} y={960} width={110} height={260} rx={40} fill="#2c9877" />
      <rect x={150} y={1120} width={700} height={110} rx={24} fill="#238466" />
      <rect x={250} y={990} width={140} height={110} rx={22} fill="#F2B040" />
      <rect x={140} y={1230} width={30} height={40} fill="#3A2A20" /><rect x={830} y={1230} width={30} height={40} fill="#3A2A20" />
    </g>
    {/* gato no sofá */}
    <g transform={`translate(700 ${1052 + Math.sin(t * 2) * 3})`} stroke={INK} strokeWidth={6}>
      <ellipse cx={0} cy={30} rx={70} ry={40} fill="#E8A04A" />
      <circle cx={-60} cy={0} r={34} fill="#E8A04A" />
      <path d="M-86 -22 l-6 -30 l22 18 Z M-46 -26 l10 -28 l8 30 Z" fill="#E8A04A" strokeWidth={5} />
      <path d={`M66 40 q40 ${-30 + Math.sin(t * 3) * 14} 20 -60`} fill="none" strokeWidth={12} stroke="#E8A04A" />
      <path d="M-72 0 h6 M-52 0 h6" strokeWidth={4} />
    </g>
    {/* chão de taco + tapete */}
    <rect x={-60} y={1300} width={1200} height={620} fill="#B07A48" />
    {W(14, (i) => <path key={i} d={`M-60 ${1300 + i * 46} H1140`} stroke="#9A6A3C" strokeWidth={4} />)}
    <ellipse cx={540} cy={1560} rx={560} ry={160} fill="#C0392B" stroke={INK} strokeWidth={8} />
    <ellipse cx={540} cy={1560} rx={470} ry={120} fill="none" stroke="#F2B040" strokeWidth={10} strokeDasharray="30 20" />
    {/* mesa de centro com caneca */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={330} y={1360} width={380} height={40} rx={14} fill="#8A5A2E" />
      <rect x={360} y={1398} width={20} height={90} fill="#6B4024" /><rect x={660} y={1398} width={20} height={90} fill="#6B4024" />
      <rect x={410} y={1300} width={56} height={60} rx={8} fill="#fff" />
      <path d="M466 1314 q24 0 24 20 q0 20 -24 20" fill="none" strokeWidth={7} />
    </g>
    {[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <path key={i} d={`M${428 + i * 8} ${1290 - k * 90} q10 -15 0 -30`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7 * (1 - k)} />; })}
  </svg>
);

/* ---------------- RUA DO CENTRO CHEIA ---------------- */
const SHOPS: [string, string, string, string][] = [['LOTÉRICA', '#2f6fd0', '#FFD34A', '🍀'], ['PADARIA', '#C9553A', '#FFF3DC', '🥖'],
  ['FARMÁCIA', '#2c9877', '#FFFFFF', '✚'], ['BANCO', '#5A6470', '#FFE29A', '🏦']];
const Rua: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7EC8F0" /><stop offset="1" stopColor="#FFE2B0" /></linearGradient></defs>
    <rect x={-60} y={0} width={1200} height={1300} fill="url(#ceu)" />
    {W(3, (i) => <g key={i} transform={`translate(${((i * 420 + t * 12) % 1500) - 200} ${90 + i * 60})`} fill="#fff" opacity={0.9}>
      <ellipse cx={0} cy={0} rx={80} ry={34} /><ellipse cx={60} cy={-16} rx={60} ry={30} /><ellipse cx={-50} cy={-10} rx={50} ry={26} /></g>)}
    {/* prédios ao fundo */}
    {W(9, (i) => <rect key={i} x={-60 + i * 140} y={260 + r(i) * 160} width={130} height={600} fill={['#D8B898', '#C9A888', '#E2C8A8'][i % 3]} stroke={INK} strokeWidth={5} />)}
    {/* fachadas das lojas */}
    {SHOPS.map(([name, col, sign, ico], i) => {
      const x = 14 + i * 263;
      return (
        <g key={name} stroke={INK} strokeWidth={8}>
          <rect x={x} y={470} width={263} height={720} fill={['#E8D2B0', '#F2C58A', '#DCEEDD', '#D8DEE4'][i]} />
          {W(2, (k) => <g key={k}><rect x={x + 24 + k * 120} y={510} width={100} height={130} fill="#9FD6F2" strokeWidth={6} />
            <rect x={x + 24 + k * 120} y={630} width={100} height={18} fill="#C0392B" strokeWidth={4} />
            {k === 1 && i % 2 === 0 && <path d={`M${x + 160} ${600} q20 -40 50 -20`} stroke="#3CAB8A" strokeWidth={10} fill="none" />}</g>)}
          <rect x={x + 14} y={700} width={242} height={96} rx={12} fill={col} />
          <Tx x={x + 135} y={765} s={name.length > 7 ? 42 : 50} fill={sign}>{name}</Tx>
          {/* toldo listrado */}
          {W(6, (k) => <path key={k} d={`M${x + k * 45} 810 h45 l-6 60 h-33 Z`} fill={k % 2 ? col : '#FFF6E8'} strokeWidth={5} />)}
          {/* vitrine + porta */}
          <rect x={x + 16} y={890} width={150} height={260} fill="#BFE0E8" strokeWidth={6} />
          <rect x={x + 178} y={890} width={78} height={300} fill="#6B4024" strokeWidth={6} />
          <text x={x + 91} y={1040} fontSize={70} textAnchor="middle">{ico}</text>
          {i === 0 && <g><rect x={x + 24} y={910} width={134} height={70} rx={6} fill="#FFD34A" strokeWidth={4} />
            <Tx x={x + 91} y={955} s={24} fill="#2f6fd0">MEGA R$ 50 MI</Tx></g>}
          {i === 3 && <g><rect x={x + 40} y={1000} width={80} height={130} rx={8} fill="#2A2A30" strokeWidth={5} />
            <rect x={x + 52} y={1014} width={56} height={40} fill="#4FD0E0" strokeWidth={3} /></g>}
        </g>
      );
    })}
    {/* calçada */}
    <rect x={-60} y={1190} width={1200} height={330} fill="#E2D6C2" stroke={INK} strokeWidth={6} />
    {W(16, (i) => <path key={i} d={`M${-60 + i * 80} 1190 l-30 330`} stroke="#CFC1AA" strokeWidth={4} />)}
    {W(4, (i) => <path key={i} d={`M-60 ${1250 + i * 70} H1140`} stroke="#CFC1AA" strokeWidth={4} />)}
    <rect x={-60} y={1510} width={1200} height={26} fill="#B8AA96" stroke={INK} strokeWidth={6} />
    {/* rua + carro */}
    <rect x={-60} y={1536} width={1200} height={400} fill="#5D6168" />
    {W(6, (i) => <rect key={i} x={-40 + i * 220} y={1700} width={120} height={16} rx={6} fill="#F2F2E8" />)}
    <g transform="translate(560 1560)" stroke={INK} strokeWidth={8}>
      <path d="M0 120 Q10 20 120 10 H360 Q440 20 470 120 Z" fill="#E0443A" />
      <path d="M90 40 Q110 20 150 20 H330 Q370 22 390 60 Z" fill="#BFE0E8" />
      <circle cx={110} cy={130} r={44} fill="#2A2A30" /><circle cx={380} cy={130} r={44} fill="#2A2A30" />
    </g>
    {/* poste, árvore, ponto de ônibus, lixeira */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={20} y={640} width={20} height={880} fill="#3A3A40" />
      <path d="M30 650 q0 -50 70 -50 h20" fill="none" strokeWidth={14} />
      <path d="M100 590 h60 l-10 40 h-40 Z" fill="#FFE29A" />
      <rect x={880} y={1060} width={30} height={460} fill="#6B4024" />
      <circle cx={895} cy={980} r={120} fill="#3CAB8A" /><circle cx={830} cy={1040} r={80} fill="#2c9877" /><circle cx={970} cy={1030} r={84} fill="#2c9877" />
      <rect x={720} y={1360} width={60} height={110} rx={10} fill="#2c9877" />
      <rect x={1040} y={1080} width={16} height={430} fill="#3A3A40" />
      <rect x={1000} y={1080} width={96} height={70} rx={8} fill="#2f6fd0" />
    </g>
    <text x={1048} y={1135} fontSize={44} textAnchor="middle">🚌</text>
    {/* pombos */}
    {[0, 1].map((i) => <g key={i} transform={`translate(${380 + i * 70} ${1490 + (Math.floor(t * 3 + i) % 2) * 4})`} stroke={INK} strokeWidth={4}>
      <ellipse rx={22} ry={14} fill="#9AA3AD" /><circle cx={18} cy={-12} r={9} fill="#9AA3AD" /></g>)}
  </svg>
);

/* ---------------- legenda no estilo do kit novo ---------------- */
type Wd = {w: string; s: number; e: number};
const SAMPLE = 'A Dona Lu reclamou no Procon. No dia seguinte, chegou uma mensagem: você tem dois mil e oitocentos de reembolso. Calma, que o Bento conta: o Procon não pede Pix.';
const WORDS: Wd[] = (() => {
  let t = 0.1; const out: Wd[] = [];
  SAMPLE.split(' ').forEach((w) => { const d = 0.18 + w.length * 0.025; out.push({w, s: t, e: t + d}); t += d + (/[.,:]$/.test(w) ? 0.14 : 0.03); });
  const k = 7.7 / t; return out.map((x) => ({w: x.w, s: x.s * k, e: x.e * k}));
})();
const KEY: Record<string, string> = {procon: '#D68CFF', reembolso: '#5DFF8A', pix: '#FF4D5A', bento: '#FFD84D'};
const groups = (() => {
  const g: number[][] = []; let cur: number[] = [];
  WORDS.forEach((w, i) => {
    cur.push(i);
    const nxt = WORDS[i + 1];
    const brk = /[.,!?:]$/.test(w.w) || cur.length === 3 || (cur.length === 2 && nxt && !/[.,!?:]$/.test(nxt.w) && !!WORDS[i + 2] && /[.!?:]$/.test(WORDS[i + 2].w));
    if (brk) { g.push(cur); cur = []; }
  });
  if (cur.length) g.push(cur);
  // nunca deixa uma palavra sozinha: junta com o grupo vizinho
  const endsSentence = (gr: number[]) => /[.!?:]$/.test(WORDS[gr[gr.length - 1]].w);
  for (let i = 0; i < g.length; i++) {
    if (g[i].length !== 1) continue;
    const prevOk = i > 0 && !endsSentence(g[i - 1]);
    if (i + 1 < g.length && !endsSentence(g[i]) ) {           // junta com a frase seguinte (pegando 1 palavra emprestada se preciso)
      if (g[i + 1].length < 3) { g[i + 1] = [...g[i], ...g[i + 1]]; g.splice(i, 1); i--; }
      else { g[i] = [...g[i], g[i + 1][0]]; g[i + 1] = g[i + 1].slice(1); }
    } else if (prevOk && g[i - 1].length < 3) { g[i - 1] = [...g[i - 1], ...g[i]]; g.splice(i, 1); i--; }
  }
  return g;
})();
const Legenda: React.FC<{t: number}> = ({t}) => {
  const gi = groups.findIndex((g, i) => t >= WORDS[g[0]].s && (i + 1 >= groups.length || t < WORDS[groups[i + 1][0]].s));
  if (gi < 0) return null;
  const g = groups[gi];
  const age = (t - WORDS[g[0]].s) * FPS;
  const k = Math.min(1, age / 5); const sc = 0.55 + 0.45 * (1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2);
  const txt = g.map((i) => WORDS[i].w.replace(/[.,;:]+$/, '').toUpperCase()).join(' ');
  const size = Math.min(92, 940 / (emW(txt) + g.length * 0.28));
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 1200, transform: `translateY(-50%) scale(${sc})`, textAlign: 'center', whiteSpace: 'nowrap',
      font: `900 ${size}px/1.1 InterD`, WebkitTextStroke: `${size * 0.21}px #100818`, paintOrder: 'stroke fill'}}>
      {g.map((i) => {
        const w = WORDS[i]; const n = w.w.toLowerCase().replace(/[^a-zà-ú]/g, '');
        const active = t >= w.s && t < Math.max(w.e, w.s + 0.14);
        const col = KEY[n] ?? (active ? '#FFD84D' : '#FFFFFF');
        return <span key={i} style={{color: col, display: 'inline-block', margin: '0 13px', transform: `translateY(${active ? -6 : 0}px)`}}>
          {w.w.replace(/[.,;:]+$/, '').toUpperCase()}</span>;
      })}
    </div>
  );
};

/* ---------------- texto do topo em pílula (como o HUD do kit) ---------------- */
const Pilula: React.FC<{em: string; txt: string; col: string; age: number}> = ({em, txt, col, age}) => {
  const k = Math.min(1, age / 6); const sc = 0.4 + 0.6 * (1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${sc})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(20,10,30,0.84)', border: `6px solid ${col}`, borderRadius: 60,
        padding: '14px 36px', font: `900 ${Math.min(70, 800 / emW(txt))}px InterD`, color: col, whiteSpace: 'nowrap'}}><span>{em}</span>{txt}</div>
    </div>
  );
};

/* celular com a mensagem falsa */
const Celular: React.FC<{k: number}> = ({k}) => (
  <svg width={250} height={440} viewBox="0 0 250 440" style={{overflow: 'visible'}}>
    <rect x={5} y={5} width={240} height={430} rx={34} fill="#2A2A30" stroke={INK} strokeWidth={9} />
    <rect x={20} y={40} width={210} height={360} rx={12} fill="#ECE5DA" />
    <rect x={20} y={40} width={210} height={64} rx={12} fill="#2c9877" />
    <text x={125} y={84} fontSize={26} fontFamily="InterD" fontWeight={900} fill="#fff" textAnchor="middle">PROCON ✔</text>
    {k > 0 && <g opacity={Math.min(1, k * 3)} transform={`translate(0 ${(1 - Math.min(1, k * 3)) * 20})`}>
      <rect x={32} y={124} width={186} height={150} rx={16} fill="#fff" stroke={INK} strokeWidth={4} />
      <text x={125} y={168} fontSize={22} fontFamily="InterD" fontWeight={900} fill={INK} textAnchor="middle">Você tem</text>
      <text x={125} y={212} fontSize={34} fontFamily="InterD" fontWeight={900} fill="#2c9877" textAnchor="middle">R$ 2.800</text>
      <text x={125} y={252} fontSize={22} fontFamily="InterD" fontWeight={900} fill={INK} textAnchor="middle">de reembolso</text>
      <rect x={52} y={296} width={146} height={54} rx={27} fill="#E0443A" stroke={INK} strokeWidth={4} />
      <text x={125} y={332} fontSize={26} fontFamily="InterD" fontWeight={900} fill="#fff" textAnchor="middle">PAGAR PIX</text>
    </g>}
  </svg>
);

export const Exemplo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const [h] = React.useState(() => delayRender('fontes'));
  React.useEffect(() => {
    const ff = [new FontFace('InterD', `url(${staticFile('fonts/InterDisplay-Black.otf')})`, {weight: '900'}),
      new FontFace('Inter', `url(${staticFile('fonts/Inter-Black.otf')})`, {weight: '900'})];
    Promise.all(ff.map((x) => x.load())).then((l) => { l.forEach((x) => (document as any).fonts.add(x)); continueRender(h); });
  }, [h]);
  const cena2 = t >= 4.4;
  const pan = Math.sin(t * 0.5) * 12;
  const msg = interpolate(t, [2.4, 3.0], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pulo = t >= 3.0 && t < 3.35 ? Math.sin(Math.PI * (t - 3.0) / 0.35) * 30 : 0;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${pan}px)`}}>
        {!cena2 ? <Sala t={t} /> : <Rua t={t} />}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {!cena2 ? (
            <Person P={DONA_LU} x={640} y={1360 - pulo} s={0.6} t={t} expr={t >= 3.0 ? 'shock' : 'smile'}
              pose={t >= 3.0 ? {L: [40, -125], R: [150, 60]} : {L: [40, -125], R: [40, 70]}}
              holdL={<g transform="translate(-30 -110) scale(0.24)"><Celular k={msg} /></g>} />
          ) : (
            <>
              {/* pedestres ao fundo, andando */}
              {PED.map((sp, i) => {
                const dir = i % 2 ? 1 : -1;
                const x = ((r(i) * 1300 + t * (60 + i * 14) * dir) % 1300 + 1300) % 1300 - 110;
                return <Person key={i} P={sp} x={x} y={1290 + (i % 2) * 18} s={0.3} t={t} expr="smile" flip={dir < 0} walk={t * 1.6 + i} pose={POSES.walk} />;
              })}
              <Person P={DONA_LU} x={300} y={1370} s={0.56} t={t} expr="worried" pose={{L: [40, -125], R: [40, 70]}}
                holdL={<g transform="translate(-30 -110) scale(0.24)"><Celular k={1} /></g>} look={0.8} />
              <Person P={BENTO} x={interpolate(t, [4.4, 5.1], [1250, 760], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)})} y={1380} s={0.6} t={t}
                expr={t < 5.1 ? 'smile' : t > 6.6 ? 'angry' : 'smug'} walk={t < 5.1 ? t * 3 : null}
                pose={t < 5.1 ? POSES.walk : t > 6.6 ? {L: [8, 0], R: [150, 15]} : POSES.give} finger={t > 6.6 ? 'up' : null}
                talk={t > 5.2 ? 0.8 : 0} look={-0.6} />
            </>
          )}
        </svg>
      </AbsoluteFill>
      {/* texto do topo */}
      {!cena2 ? (t < 2.4 ? <Pilula em="📝" txt="RECLAMOU NO PROCON" col="#FFFFFF" age={f} /> : <Pilula em="📱" txt="R$ 2.800 DE VOLTA?" col="#5DFF8A" age={f - 72} />)
        : (t < 6.6 ? <Pilula em="🎩" txt="CALMA, QUE O BENTO CONTA" col="#FFD84D" age={f - 132} /> : <Pilula em="🚫" txt="PROCON NÃO PEDE PIX" col="#FF4D5A" age={f - 198} />)}
      <Legenda t={t} />
      {/* selo de ficção: pequeno e só no fim */}
      {t > 7.0 && <div style={{position: 'absolute', left: 0, right: 150, top: 1600, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: 'rgba(20,8,2,0.6)', color: '#FFE2B0', font: '900 22px Inter', padding: '6px 14px', borderRadius: 12}}>História fictícia baseada em golpe real</div>
      </div>}
    </AbsoluteFill>
  );
};
