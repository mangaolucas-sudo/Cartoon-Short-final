import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Person, BENTO, POSES, Spec} from './Person';
import {Legenda, Pilula, SeloFiccao, fakeWords, makeGroups} from './legenda';

/* EXEMPLO 2 — "troco em bala"
   0–4,4 s: supermercado cheio por dentro (caixa dá o troco em balas)
   4,4–8 s: estacionamento do mercado ao entardecer (Dr. Bento explica) */

const INK = '#262321';
const FPS = 30;
const RAFA: Spec = {skin: '#d9a07a', hair: 'quiff', hairCol: '#2a1a12', shirt: '#E0662A', emblem: '#FFE11A', pants: '#2b3550', seed: 71};
const CAIXA: Spec = {skin: '#a8714c', hair: 'bun', hairCol: '#2a1a12', shirt: '#2f6fd0', emblem: '#FFD34A', pants: '#2b2b33', seed: 72, label: 'CAIXA'};
const PED: Spec[] = [
  {skin: '#e0a882', hair: 'long', hairCol: '#4a2414', shirt: '#7CC36B', pants: '#2b3550', seed: 81},
  {skin: '#8a5a3c', hair: 'short', hairCol: '#1a100a', shirt: '#E36A8E', pants: '#355a9c', seed: 82},
  {skin: '#f0c7a0', hair: 'grey', hairCol: '#9a9a9a', shirt: '#F2B040', pants: '#5A4A3A', seed: 83},
  {skin: '#c98b5e', hair: 'quiff', hairCol: '#2a1a12', shirt: '#4FA0B5', pants: '#2b2b33', seed: 84, cap: '#E0443A'},
  {skin: '#d9a07a', hair: 'bun', hairCol: '#6b3b1d', shirt: '#9A6AC8', pants: '#2b3550', seed: 85},
];
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const Tx: React.FC<{x: number; y: number; s: number; fill: string; children: React.ReactNode}> = ({x, y, s, fill, children}) =>
  <text x={x} y={y} fontSize={s} fontFamily="InterD" fontWeight={900} fill={fill} stroke="none" textAnchor="middle">{children}</text>;
const PROD = ['#E0443A', '#F2B040', '#2f6fd0', '#2c9877', '#E36A8E', '#FFF4DC', '#9A6AC8', '#E0662A'];

/* carrinho de compras */
const Carrinho: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={6}>
    <path d="M-90 -120 L-70 -20 H70 L90 -110 Z" fill="#C9D3DC" />
    {W(4, (i) => <path key={i} d={`M${-70 + i * 45} -110 V-24`} strokeWidth={3} />)}
    {W(3, (i) => <rect key={`p${i}`} x={-60 + i * 40} y={-160 + (i % 2) * 14} width={34} height={50} fill={PROD[i + 2]} strokeWidth={3} />)}
    <path d="M90 -110 L110 -140" strokeWidth={8} />
    <circle cx={-55} cy={0} r={14} fill="#2A2A30" /><circle cx={55} cy={0} r={14} fill="#2A2A30" />
  </g>
);

/* ---------------- SUPERMERCADO POR DENTRO ---------------- */
const Mercado: React.FC<{t: number}> = ({t}) => (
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
const Balcao: React.FC<{t: number}> = ({t}) => (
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
    <Tx x={515} y={1056} s={30} fill="#7CF29A">R$ 0,40</Tx>
  </svg>
);

/* ---------------- ESTACIONAMENTO AO ENTARDECER ---------------- */
const Estacionamento: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs>
      <linearGradient id="tarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2A6A" /><stop offset="0.45" stopColor="#E0663A" /><stop offset="0.7" stopColor="#FFC56A" /></linearGradient>
      <radialGradient id="luz"><stop offset="0" stopColor="#FFE8A8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFE8A8" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-60} y={0} width={1200} height={1300} fill="url(#tarde)" />
    {W(20, (i) => <circle key={i} cx={r(i) * 1200 - 60} cy={r(i + 4) * 260} r={2 + r(i + 8) * 2} fill="#fff" opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />)}
    {/* fachada do mercado */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={20} y={430} width={1040} height={700} fill="#E8D2B0" />
      <rect x={20} y={430} width={1040} height={70} fill="#C9553A" />
      <rect x={180} y={520} width={720} height={140} rx={20} fill="#1E1E24" />
      {W(4, (i) => <rect key={i} x={60 + i * 250} y={700} width={200} height={260} fill="#FFE29A" strokeWidth={6} />)}
      <rect x={430} y={800} width={220} height={330} fill="#BFE0E8" />
      <path d="M540 800 V1130" />
    </g>
    <g opacity={0.85 + 0.15 * Math.sin(t * 18)}>
      <circle cx={540} cy={590} r={260} fill="url(#luz)" />
      <Tx x={540} y={625} s={96} fill="#FFB8EC">SUPER BOM</Tx>
    </g>
    {W(4, (i) => <g key={i}>{W(3, (j) => <rect key={j} x={74 + i * 250} y={716 + j * 80} width={172} height={70} rx={4} fill={PROD[(i + j) % 8]} opacity={0.5} />)}</g>)}
    {/* estacionamento */}
    <rect x={-60} y={1130} width={1200} height={790} fill="#4A4E56" />
    {W(6, (i) => <path key={i} d={`M${-40 + i * 220} 1180 l-60 260`} stroke="#F2F2E8" strokeWidth={10} />)}
    {[[60, '#2f6fd0'], [740, '#7CC36B']].map(([x, c]) => (
      <g key={x as number} transform={`translate(${x} 1250)`} stroke={INK} strokeWidth={8}>
        <path d="M0 120 Q10 20 120 10 H300 Q370 20 400 120 Z" fill={c as string} />
        <path d="M80 40 Q100 22 140 22 H280 Q320 24 340 60 Z" fill="#BFE0E8" />
        <circle cx={100} cy={130} r={40} fill="#2A2A30" /><circle cx={310} cy={130} r={40} fill="#2A2A30" />
        <circle cx={392} cy={86} r={12} fill="#FFE29A" />
      </g>
    ))}
    {/* postes com luz */}
    {[0, 1030].map((x) => <g key={x}>
      <ellipse cx={x + 10} cy={1460} rx={180} ry={40} fill="url(#luz)" />
      <rect x={x} y={560} width={20} height={900} fill="#2A2A30" stroke={INK} strokeWidth={5} />
      <circle cx={x + 10} cy={560} r={26} fill="#FFE8A8" stroke={INK} strokeWidth={5} />
    </g>)}
    {/* baia de carrinhos */}
    <g stroke={INK} strokeWidth={6}><rect x={700} y={1120} width={300} height={16} fill="#C9553A" /></g>
    <Carrinho x={760} y={1180} s={0.5} /><Carrinho x={800} y={1180} s={0.5} /><Carrinho x={840} y={1180} s={0.5} />
  </svg>
);

const SAMPLE = 'O Rafa pagou no mercado, e o troco veio em bala. Quarenta centavos em bala. Calma, que o Bento conta: troco é em dinheiro, não em bala.';
const WORDS = fakeWords(SAMPLE, 0.1, 7.8);
const GROUPS = makeGroups(WORDS);
const KEYS = {bala: '#FF4D5A', dinheiro: '#5DFF8A', bento: '#FFD84D', centavos: '#FFD84D', quarenta: '#FFD84D'};

/* balas voando da mão da caixa para a mão do Rafa */
const Balas: React.FC<{k: number}> = ({k}) => (
  <>{W(4, (i) => {
    const u = Math.min(1, Math.max(0, k * 1.4 - i * 0.12));
    if (u <= 0) return null;
    const x = 380 + u * 280 + i * 10, y = 880 - Math.sin(u * Math.PI) * 140 + i * 6;
    return <div key={i} style={{position: 'absolute', left: x, top: y, fontSize: 52, transform: `rotate(${u * 400}deg)`}}>🍬</div>;
  })}</>
);

export const Exemplo2: React.FC = () => {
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
  const balas = interpolate(t, [1.9, 2.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const susto = t >= 2.8 && t < 3.15 ? Math.sin(Math.PI * (t - 2.8) / 0.35) * 28 : 0;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${pan}px)`}}>
        {!cena2 ? <>
          <Mercado t={t} />
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {/* fila nos outros caixas, ao fundo */}
            {PED.slice(0, 4).map((sp, i) => <g key={i}>
              <Person P={sp} x={300 + (i % 2) * 460 + (i > 1 ? 70 : 0)} y={1080} s={0.28} t={t} expr="smile" pose={POSES.down} look={-0.5} />
            </g>)}
            {[0, 1].map((i) => <Carrinho key={i} x={230 + i * 460} y={1088} s={0.42} />)}
            {/* a operadora atrás do balcão */}
            <Person P={CAIXA} x={300} y={1300} s={0.55} t={t} expr={t > 1.9 && t < 3.2 ? 'smug' : 'smile'} look={0.7}
              pose={t > 1.7 && t < 2.9 ? {L: [8, 0], R: [80, -40]} : POSES.down} talk={t > 1.0 && t < 2.6 ? 0.7 : 0} />
          </svg>
          <Balcao t={t} />
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <Person P={RAFA} x={790} y={1330 - susto} s={0.6} t={t} expr={t >= 2.8 ? 'surprised' : 'smile'} look={-0.7}
              pose={t >= 2.6 ? {L: [70, -30], R: [150, 60]} : {L: [40, 70], R: [40, 70]}} />
          </svg>
          <Balas k={balas} />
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
        </> : <>
          <Estacionamento t={t} />
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {/* gente saindo com sacolas e carrinho */}
            {PED.map((sp, i) => {
              const dir = i % 2 ? 1 : -1;
              const x = ((r(i) * 1300 + t * (55 + i * 12) * dir) % 1300 + 1300) % 1300 - 110;
              return <g key={i}>
                <Person P={sp} x={x} y={1205 + (i % 2) * 22} s={0.3} t={t} expr="smile" flip={dir < 0} walk={t * 1.6 + i} pose={POSES.walk} />
                {i === 2 && <Carrinho x={x + 60 * dir} y={1225} s={0.36} flip={dir < 0} />}
              </g>;
            })}
            <Person P={RAFA} x={300} y={1330} s={0.58} t={t} expr="worried" look={0.8} pose={{L: [60, -100], R: [40, 70]}} />
            <Person P={BENTO} x={interpolate(t, [4.4, 5.1], [1250, 760], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)})} y={1345} s={0.6} t={t}
              expr={t < 5.1 ? 'smile' : t > 6.5 ? 'angry' : 'smug'} walk={t < 5.1 ? t * 3 : null}
              pose={t < 5.1 ? POSES.walk : t > 6.5 ? {L: [8, 0], R: [150, 15]} : POSES.give} finger={t > 6.5 ? 'up' : null}
              talk={t > 5.2 ? 0.8 : 0} look={-0.6} />
          </svg>
          <div style={{position: 'absolute', left: 300 - 150, top: 1330 - 0.58 * 520, fontSize: 44}}>🍬🍬</div>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <g stroke={INK} strokeWidth={9}>
              <path d="M-40 1980 V1680 Q40 1560 260 1540 H520 Q700 1560 760 1680 V1980 Z" fill="#E0443A" />
              <path d="M60 1660 Q120 1600 260 1595 H500 Q620 1600 660 1660 Z" fill="#BFE0E8" />
              <circle cx={40} cy={1760} r={26} fill="#FFE29A" /><circle cx={680} cy={1760} r={26} fill="#FFE29A" />
              <rect x={880} y={1420} width={18} height={400} fill="#3A3A40" />
              <rect x={830} y={1380} width={118} height={118} rx={14} fill="#2f6fd0" />
            </g>
            <Tx x={889} y={1462} s={60} fill="#fff">P</Tx>
          </svg>
        </>}
      </AbsoluteFill>
      {!cena2 ? (t < 1.9 ? <Pilula icon="🛒" txt="TROCO DE R$ 0,40" col="#FFFFFF" age={f} /> : <Pilula icon="🍬" txt="VIROU BALA?" col="#FF4D5A" age={f - 57} />)
        : (t < 6.5 ? <Pilula icon="🎩" txt="CALMA, QUE O BENTO CONTA" col="#FFD84D" age={f - 132} /> : <Pilula icon="🪙" txt="TROCO É EM DINHEIRO" col="#5DFF8A" age={f - 195} />)}
      <Legenda t={t} words={WORDS} groups={GROUPS} keys={KEYS} />
      {t > 7.0 && <SeloFiccao />}
    </AbsoluteFill>
  );
};
