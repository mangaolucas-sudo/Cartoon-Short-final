import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, MARCOS, ESPOSA, FILHO, COLEGAS, RH, FILA, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {em as emW} from './fit';
import {Ctx} from './Scenes';

/* EP 13º salário — partes da HISTÓRIA no cenário cheio (câmera aberta, bonecos menores).
   As partes da lei ficam no estilo original (Scenes.tsx). Sem zoom: só cortes e deslocamento lateral. */
const INK = '#262321';
const FPS = 30;
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const Tx: React.FC<{x: number; y: number; s: number; fill: string; children: React.ReactNode; anchor?: string; max?: number}> =
  ({x, y, s, fill, children, anchor = 'middle', max}) => {
    const txt = typeof children === 'string' ? children : '';
    const size = max && txt ? Math.min(s, max / Math.max(0.1, emW(txt))) : s;
    return <text x={x} y={y} fontSize={size} fontFamily="InterD" fontWeight={900} fill={fill} stroke="none" textAnchor={anchor as any}>{children}</text>;
  };
const LIGHTS = ['#FF4D5A', '#FFD84D', '#5DFF8A', '#6FB8FF', '#FF8AD8'];
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
export const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r: rot = 0, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;

/* ---------------- árvore de Natal ---------------- */
const Arvore: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7}>
    <rect x={-22} y={-60} width={44} height={70} fill="#6B4024" />
    <rect x={-60} y={0} width={120} height={60} rx={10} fill="#C0392B" />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-170 + k * 40} ${-60 - k * 150} L0 ${-260 - k * 150} L${170 - k * 40} ${-60 - k * 150} Z`} fill={['#1F7A55', '#238A60', '#2c9877'][k]} />)}
    {W(16, (i) => { const k = i % 3; const yy = -100 - k * 150 - r(i) * 80; const half = (170 - k * 40) * (1 - (-(yy) - 60 - k * 150) / 200) * 0.85;
      const xx = (r(i + 9) * 2 - 1) * Math.max(10, half);
      const on = Math.floor(t * 3 + i) % 3 !== 0;
      return <circle key={i} cx={xx} cy={yy} r={14} fill={on ? LIGHTS[i % 5] : '#3A3A40'} strokeWidth={4}
        style={on ? {filter: `drop-shadow(0 0 10px ${LIGHTS[i % 5]})`} : undefined} />; })}
    <path d="M0 -640 l16 34 l38 4 l-28 26 l8 38 l-34 -20 l-34 20 l8 -38 l-28 -26 l38 -4 Z" fill="#FFD84D" strokeWidth={6}
      style={{filter: `drop-shadow(0 0 ${14 + Math.sin(t * 4) * 8}px #FFD84D)`}} />
  </g>
);
const Presentes: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    {[[-110, 0, 110, 90, '#2f6fd0', '#FFD84D'], [10, -10, 90, 100, '#E0443A', '#FFF3DC'], [-40, 30, 80, 60, '#9A6AC8', '#5DFF8A'], [100, 20, 70, 70, '#F2B040', '#E0443A']].map(([dx, dy, w, h, c, l], i) =>
      <g key={i}><rect x={(dx as number) - (w as number) / 2} y={(dy as number) - (h as number)} width={w as number} height={h as number} rx={6} fill={c as string} />
        <rect x={(dx as number) - 7} y={(dy as number) - (h as number)} width={14} height={h as number} fill={l as string} strokeWidth={3} />
        <path d={`M${dx} ${(dy as number) - (h as number)} q-22 -26 -30 -4 q14 8 30 4 q22 -26 30 -4 q-14 8 -30 4`} fill={l as string} strokeWidth={4} /></g>)}
  </g>
);
const Varal: React.FC<{y: number; t: number; x0?: number; x1?: number; sag?: number}> = ({y, t, x0 = -60, x1 = 1140, sag = 50}) => (
  <g>
    <path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} stroke={INK} strokeWidth={5} fill="none" />
    {W(18, (i) => { const k = (i + 0.5) / 18; const xx = x0 + (x1 - x0) * k; const yy = y + sag * 4 * k * (1 - k);
      const on = Math.floor(t * 4 + i * 1.7) % 2 === 0;
      return <ellipse key={i} cx={xx} cy={yy + 14} rx={9} ry={14} fill={on ? LIGHTS[i % 5] : '#4A4A52'} stroke={INK} strokeWidth={3}
        style={on ? {filter: `drop-shadow(0 0 9px ${LIGHTS[i % 5]})`} : undefined} />; })}
  </g>
);

/* ---------------- SALA DO MARCOS À NOITE (Natal) ---------------- */
export const SalaNatal: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1400} fill="#D9A86E" />
    {W(16, (i) => <rect key={i} x={-60 + i * 80} y={0} width={36} height={1400} fill="#CF9C62" />)}
    <rect x={-60} y={1100} width={1200} height={300} fill="#A8703F" />
    <rect x={-60} y={1090} width={1200} height={24} fill="#7A4A22" stroke={INK} strokeWidth={6} />
    {/* janela à noite com fogos ao longe */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={520} y={190} width={430} height={480} fill="#1B2A4A" />
      {W(14, (i) => <circle key={`s${i}`} cx={540 + r(i) * 390} cy={210 + r(i + 3) * 200} r={3} fill="#FFF6C9" strokeWidth={0} opacity={0.4 + 0.6 * ((Math.sin(t * 3 + i) + 1) / 2)} />)}
      {W(3, (i) => { const k = ((t * 0.45 + i / 3) % 1); const cx = 600 + i * 130, cy = 300 + (i % 2) * 70;
        return <g key={`f${i}`} strokeWidth={0} opacity={k < 0.75 ? 1 - k / 0.75 : 0}>
          {W(10, (j) => <circle key={j} cx={cx + Math.cos(j * 0.63) * 70 * k} cy={cy + Math.sin(j * 0.63) * 70 * k} r={5} fill={LIGHTS[(i + j) % 5]} />)}</g>; })}
      {W(6, (i) => <rect key={i} x={535 + i * 70} y={440 - (i % 3) * 60} width={60} height={230 + (i % 3) * 60} fill={['#2A3A5E', '#334470', '#26355A'][i % 3]} strokeWidth={4} />)}
      {W(12, (i) => <rect key={`w${i}`} x={548 + (i % 6) * 70} y={480 + Math.floor(i / 6) * 70} width={18} height={24} fill={r(i + 7) > 0.35 ? '#FFE29A' : '#3A4A70'} strokeWidth={0} />)}
      <path d="M735 190 V670 M520 430 H950" />
    </g>
    {[490, 960].map((x, k) => <path key={k} d={`M${x} 160 q${k ? 40 : -40} 300 ${k ? 10 : -10} 560 h${k ? 70 : -70} q${k ? 20 : -20} -280 ${k ? -10 : 10} -560 Z`}
      fill="#8E2A22" stroke={INK} strokeWidth={7} />)}
    <rect x={460} y={148} width={580} height={18} rx={9} fill="#6B4024" stroke={INK} strokeWidth={5} />
    <Varal y={110} t={t} />
    {/* estante */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-20} y={240} width={360} height={840} fill="#7A4A22" />
      {W(4, (j) => <g key={j}>
        <rect x={0} y={270 + j * 200} width={320} height={176} fill="#5A3418" strokeWidth={4} />
        {W(6, (i) => <rect key={i} x={12 + i * 50} y={270 + j * 200 + 176 - (96 + r(i + j * 7) * 60)} width={40} height={96 + r(i + j * 7) * 60}
          fill={['#E0443A', '#2f6fd0', '#F2B040', '#2c9877', '#9A6AC8', '#E8D7B0'][(i + j) % 6]} strokeWidth={3} />)}
      </g>)}
      <circle cx={170} cy={210} r={44} fill="none" stroke="#2c9877" strokeWidth={18} />
      <path d="M150 250 l20 -14 l20 14" fill="#E0443A" strokeWidth={4} />
    </g>
    {/* TV na parede com o jogo */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={370} y={720} width={130} height={90} rx={8} fill="#13233A" />
      <rect x={380} y={730} width={110} height={70} fill={Math.floor(t * 2) % 2 ? '#3CAB8A' : '#2c9877'} strokeWidth={0} />
    </g>
    {/* sofá */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={110} y={930} width={640} height={230} rx={40} fill="#2f5aa8" />
      <rect x={150} y={980} width={560} height={120} rx={30} fill="#3A6CC0" />
      <rect x={80} y={960} width={110} height={260} rx={40} fill="#2f5aa8" />
      <rect x={670} y={960} width={110} height={260} rx={40} fill="#2f5aa8" />
      <rect x={140} y={1120} width={580} height={110} rx={24} fill="#284C90" />
      <rect x={230} y={990} width={130} height={110} rx={22} fill="#E0443A" />
      <path d="M262 1020 l34 34 M296 1020 l-34 34" stroke="#FFF3DC" strokeWidth={8} />
    </g>
    {/* árvore + presentes */}
    <Arvore x={950} y={1280} s={1.12} t={t} />
    <Presentes x={900} y={1350} s={1} />
    {/* chão + tapete */}
    <rect x={-60} y={1300} width={1200} height={620} fill="#9A6A3C" />
    {W(14, (i) => <path key={i} d={`M-60 ${1300 + i * 46} H1140`} stroke="#86592F" strokeWidth={4} />)}
    <ellipse cx={500} cy={1580} rx={560} ry={150} fill="#7A2A22" stroke={INK} strokeWidth={8} />
    <ellipse cx={500} cy={1580} rx={470} ry={110} fill="none" stroke="#FFD84D" strokeWidth={10} strokeDasharray="30 20" />
    {/* abajur aceso */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={-20} y={1060} width={14} height={260} fill="#3A2A20" />
      <path d="M-70 1060 h130 l-30 -110 h-70 Z" fill="#FFD27A" style={{filter: 'drop-shadow(0 0 30px rgba(255,210,120,0.9))'}} />
    </g>
  </svg>
);

/* mesa da ceia em primeiro plano */
export const MesaCeia: React.FC<{t: number; bilhete: number; riscado: number}> = ({t, bilhete, riscado}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8}>
      <rect x={60} y={1330} width={960} height={70} rx={16} fill="#E0443A" />
      <path d="M60 1390 h960 v130 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 q-40 30 -80 0 Z" fill="#C0392B" />
      {/* chester */}
      <ellipse cx={540} cy={1300} rx={140} ry={54} fill="#FFFDF5" />
      <ellipse cx={540} cy={1270} rx={110} ry={62} fill="#D88A3A" />
      <path d="M640 1250 q40 -20 50 -50 M440 1250 q-40 -20 -50 -50" strokeWidth={14} stroke="#D88A3A" fill="none" />
      <circle cx={694} cy={1196} r={12} fill="#FFFDF5" strokeWidth={5} /><circle cx={386} cy={1196} r={12} fill="#FFFDF5" strokeWidth={5} />
      {/* pratos, taças, farofa, panetone */}
      {[180, 900].map((x, i) => <g key={i}><ellipse cx={x} cy={1345} rx={80} ry={22} fill="#FFFDF5" />
        <path d={`M${x + (i ? -120 : 120)} 1340 v-70 q-22 -10 -22 -40 h44 q0 30 -22 40`} fill="#BFE0E8" strokeWidth={5} /></g>)}
      <rect x={300} y={1260} width={90} height={70} rx={20} fill="#C98A3A" />
      <path d="M300 1270 q45 -40 90 0" fill="#7A4A22" />
      <ellipse cx={760} cy={1320} rx={60} ry={22} fill="#F2E2A0" />
      {/* velas */}
      {[250, 830].map((x, i) => <g key={i}><rect x={x - 10} y={1230} width={20} height={70} fill="#FFF3DC" strokeWidth={5} />
        <path d={`M${x} 1228 q${-10 + Math.sin(t * 9 + i) * 3} -16 0 -34 q${10 + Math.sin(t * 7) * 3} 16 0 34`} fill="#FFD84D" strokeWidth={3}
          style={{filter: 'drop-shadow(0 0 14px #FFB84D)'}} /></g>)}
    </g>
    {/* bilhetinho do orçamento */}
    {bilhete > 0 && <g transform={`translate(560 1470) rotate(-4) scale(${bilhete})`} stroke={INK} strokeWidth={7}>
      <rect x={-230} y={-80} width={460} height={170} rx={14} fill="#FFF6A8" />
      <Tx x={0} y={-30} s={36} fill="#7A4A2A">ORÇAMENTO DA CEIA</Tx>
      <Tx x={-112} y={50} s={42} fill="#9A9A9A">R$ 2.500</Tx>
      <Tx x={112} y={50} s={42} fill="#2c9877">R$ 1.998</Tx>
      {riscado > 0 && <path d={`M-205 34 L${-205 + 190 * Math.min(1, riscado)} 34`} stroke="#E0443A" strokeWidth={12} strokeLinecap="round" />}
    </g>}
  </svg>
);

/* ---------------- ESCRITÓRIO CHEIO ---------------- */
export const Escritorio: React.FC<{t: number; cheer: number}> = ({t, cheer}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#DDE6EC" />
    <rect x={-60} y={0} width={1200} height={150} fill="#C8D3DC" />
    {W(5, (i) => <rect key={i} x={-20 + i * 240} y={112} width={180} height={20} rx={8} fill="#FFFDF0" stroke={INK} strokeWidth={5} />)}
    {/* janelões com a cidade de dia */}
    <g stroke={INK} strokeWidth={8}>
      {[0, 1].map((k) => <g key={k}>
        <rect x={420 + k * 330} y={210} width={300} height={430} fill="#9FD6F2" />
        {W(4, (i) => <rect key={i} x={430 + k * 330 + i * 72} y={400 - ((i + k) % 3) * 60} width={62} height={240 + ((i + k) % 3) * 60}
          fill={['#C9D8E8', '#B8C8DC', '#D8E2EE'][(i + k) % 3]} strokeWidth={4} />)}
        <path d={`M${570 + k * 330} 210 V640`} />
      </g>)}
    </g>
    {/* quadro de metas + calendário */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={20} y={220} width={340} height={230} rx={10} fill="#FFFDF5" />
      <Tx x={190} y={280} s={40} fill="#2f6fd0">META DO MÊS</Tx>
      <path d="M60 400 L130 350 L200 380 L300 300" stroke="#2c9877" strokeWidth={10} fill="none" />
      <rect x={60} y={490} width={170} height={170} rx={12} fill="#FFFDF5" />
      <rect x={60} y={490} width={170} height={52} rx={12} fill="#E0443A" />
      <Tx x={145} y={530} s={34} fill="#fff">NOV</Tx>
      <Tx x={145} y={630} s={80} fill={INK}>30</Tx>
    </g>
    {/* relógio */}
    <g transform="translate(310 590)" stroke={INK} strokeWidth={6}>
      <circle r={46} fill="#FFFDF5" />
      <path d={`M0 0 L${Math.sin(t * 6) * 34} ${-Math.cos(t * 6) * 34}`} />
      <path d={`M0 0 L${Math.sin(t / 3) * 22} ${-Math.cos(t / 3) * 22}`} strokeWidth={9} />
    </g>
    {/* bebedouro e planta */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={1010} y={820} width={110} height={300} rx={14} fill="#E8EEF2" />
      <path d="M1020 820 q0 -130 45 -150 q45 20 45 150 Z" fill="#9FD6F2" />
      <rect x={1040} y={900} width={50} height={30} rx={8} fill="#2f6fd0" />
      <rect x={-40} y={1000} width={100} height={110} rx={12} fill="#C9553A" />
      <path d="M10 1000 q-60 -120 -20 -220 q30 90 20 220 q30 -140 80 -170 q-10 110 -80 170" fill="#3CAB8A" />
    </g>
    {/* fileira de mesas com colegas no computador */}
    {W(3, (i) => {
      const x = 150 + i * 330;
      const up = cheer > 0 ? Math.abs(Math.sin(t * 7 + i)) * 16 : 0;
      return (
        <g key={i}>
          <Person P={COLEGAS[i]} x={x} y={1020 - up} s={0.34} t={t} expr={cheer > 0 ? 'happy' : 'neutral'} look={0.2 * (i - 1)}
            pose={cheer > 0 ? {L: [165 - (i % 2) * 15, -20], R: [160, -25]} : {L: [40, -90], R: [40, -90]}} />
          <g stroke={INK} strokeWidth={7}>
            <rect x={x - 110} y={830} width={150} height={110} rx={10} fill="#2A2A30" />
            <rect x={x - 100} y={840} width={130} height={86} rx={4} fill={['#6FB8FF', '#5DFF8A', '#FFD84D'][i]} strokeWidth={0} opacity={0.85} />
            <rect x={x - 45} y={940} width={20} height={40} fill="#3A3A40" />
            <rect x={x - 160} y={975} width={320} height={40} rx={8} fill="#B07A48" />
            <rect x={x - 150} y={1015} width={300} height={120} fill="#8A5A2E" />
            <rect x={x + 60} y={950} width={40} height={30} rx={6} fill="#fff" strokeWidth={5} />
          </g>
        </g>
      );
    })}
    {/* chão */}
    <rect x={-60} y={1135} width={1200} height={800} fill="#B9C3CC" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 120} 1135 L${540 + (i - 5) * 420} 1920`} stroke="#A8B2BC" strokeWidth={5} />)}
    {W(6, (i) => <path key={`h${i}`} d={`M-60 ${1135 + i * i * 24} H1140`} stroke="#A8B2BC" strokeWidth={5} />)}
    {/* enfeite de Natal pequeno */}
    <Varal y={160} t={t} x0={400} x1={1100} sag={24} />
  </svg>
);

/* ---------------- RUA DE COMÉRCIO COM NATAL ---------------- */
const SHOPS: [string, string, string, string][] = [['PRESENTES', '#E0443A', '#FFF3DC', '🎁'], ['VIAGENS', '#2f6fd0', '#FFD34A', '✈️'],
  ['MERCADO', '#2c9877', '#FFFFFF', '🍗'], ['BANCO', '#5A6470', '#FFE29A', '🏦']];
export const RuaNatal: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <defs><linearGradient id="ceuN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4A8A" /><stop offset="1" stopColor="#F2A070" /></linearGradient></defs>
    <rect x={-60} y={0} width={1200} height={1300} fill="url(#ceuN)" />
    {W(9, (i) => <rect key={i} x={-60 + i * 140} y={240 + r(i) * 160} width={130} height={600} fill={['#7A6A8A', '#6A5A7A', '#8A7A9A'][i % 3]} stroke={INK} strokeWidth={5} />)}
    {W(18, (i) => <rect key={`bw${i}`} x={-40 + (i % 9) * 140} y={300 + r(i) * 160 + Math.floor(i / 9) * 80} width={30} height={34} fill="#FFE29A" opacity={0.8} />)}
    {SHOPS.map(([name, col, sign, ico], i) => {
      const x = 14 + i * 263;
      return (
        <g key={name} stroke={INK} strokeWidth={8}>
          <rect x={x} y={470} width={263} height={720} fill={['#E8D2B0', '#F2C58A', '#DCEEDD', '#D8DEE4'][i]} />
          {W(2, (k) => <g key={k}><rect x={x + 24 + k * 120} y={510} width={100} height={130} fill="#FFE29A" strokeWidth={6} />
            <rect x={x + 24 + k * 120} y={630} width={100} height={18} fill="#C0392B" strokeWidth={4} /></g>)}
          <rect x={x + 14} y={700} width={242} height={96} rx={12} fill={col} />
          <Tx x={x + 135} y={765} s={50} fill={sign} max={220}>{name}</Tx>
          {W(6, (k) => <path key={k} d={`M${x + k * 45} 810 h45 l-6 60 h-33 Z`} fill={k % 2 ? col : '#FFF6E8'} strokeWidth={5} />)}
          <rect x={x + 16} y={890} width={150} height={260} fill="#FFE8B8" strokeWidth={6} />
          <rect x={x + 178} y={890} width={78} height={300} fill="#6B4024" strokeWidth={6} />
          <circle cx={x + 217} cy={960} r={26} fill="none" stroke="#2c9877" strokeWidth={12} />
          <text x={x + 91} y={1040} fontSize={70} textAnchor="middle" stroke="none">{ico}</text>
          {i === 0 && <g><rect x={x + 24} y={1080} width={134} height={56} rx={6} fill="#FFD34A" strokeWidth={4} />
            <Tx x={x + 91} y={1120} s={26} fill="#E0443A">R$ 600</Tx></g>}
          {i === 1 && <g><rect x={x + 24} y={1080} width={134} height={56} rx={6} fill="#FFD34A" strokeWidth={4} />
            <Tx x={x + 91} y={1120} s={26} fill="#2f6fd0">R$ 1.200</Tx></g>}
        </g>
      );
    })}
    {/* varais de luz atravessando a rua */}
    <Varal y={420} t={t} sag={40} />
    <Varal y={230} t={t + 0.3} sag={60} />
    {/* calçada */}
    <rect x={-60} y={1190} width={1200} height={330} fill="#E2D6C2" stroke={INK} strokeWidth={6} />
    {W(16, (i) => <path key={i} d={`M${-60 + i * 80} 1190 l-30 330`} stroke="#CFC1AA" strokeWidth={4} />)}
    {W(4, (i) => <path key={`h${i}`} d={`M-60 ${1250 + i * 70} H1140`} stroke="#CFC1AA" strokeWidth={4} />)}
    <rect x={-60} y={1510} width={1200} height={26} fill="#B8AA96" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={1536} width={1200} height={400} fill="#5D6168" />
    {W(6, (i) => <rect key={i} x={-40 + i * 220} y={1700} width={120} height={16} rx={6} fill="#F2F2E8" />)}
    {/* pinheirinho na calçada e poste */}
    <Arvore x={960} y={1440} s={0.62} t={t} />
    <g stroke={INK} strokeWidth={7}>
      <rect x={20} y={640} width={20} height={880} fill="#3A3A40" />
      <path d="M30 650 q0 -50 70 -50 h20" fill="none" strokeWidth={14} />
      <path d="M100 590 h60 l-10 40 h-40 Z" fill="#FFE29A" style={{filter: 'drop-shadow(0 0 20px #FFE29A)'}} />
    </g>
  </svg>
);

/* ---------------- CORREDOR DO RH ---------------- */
export const CorredorRH: React.FC<{t: number}> = ({t}) => (
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>
    <rect x={-60} y={0} width={1200} height={1300} fill="#E8E0CC" />
    <rect x={-60} y={0} width={1200} height={150} fill="#D4CAB2" />
    {W(5, (i) => <rect key={i} x={-20 + i * 240} y={112} width={180} height={20} rx={8} fill="#FFFDF0" stroke={INK} strokeWidth={5} />)}
    <rect x={-60} y={1000} width={1200} height={140} fill="#B8A88A" />
    {/* porta do RH */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={480} y={580} width={300} height={560} fill="#8A5A2E" />
      <rect x={510} y={610} width={240} height={200} fill="#BFE0E8" strokeWidth={6} />
      <circle cx={740} cy={880} r={14} fill="#FFD84D" />
      <rect x={510} y={440} width={240} height={120} rx={16} fill="#2f6fd0" />
    </g>
    <Tx x={630} y={532} s={96} fill="#fff">RH</Tx>
    <g stroke={INK} strokeWidth={5}><rect x={540} y={650} width={180} height={60} rx={8} fill="#FFFDF5" /></g>
    <Tx x={630} y={692} s={30} fill="#E0443A">SENHA 47</Tx>
    {/* mural de avisos */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={20} y={300} width={380} height={300} rx={10} fill="#C98A52" />
      <rect x={45} y={330} width={160} height={110} fill="#FFF6A8" strokeWidth={4} transform="rotate(-3 125 385)" />
      <rect x={220} y={330} width={160} height={110} fill="#FFFDF5" strokeWidth={4} transform="rotate(2 300 385)" />
      <rect x={110} y={460} width={200} height={110} fill="#DCEEDD" strokeWidth={4} />
    </g>
    <Tx x={125} y={395} s={30} fill="#E0443A">13º</Tx>
    <Tx x={300} y={395} s={24} fill={INK}>FÉRIAS</Tx>
    <Tx x={210} y={525} s={26} fill="#2c9877">PONTO</Tx>
    {/* relógio + painel de senha */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={860} y={300} width={200} height={110} rx={12} fill="#13233A" />
    </g>
    <Tx x={960} y={378} s={64} fill={Math.floor(t * 1.5) % 2 ? '#FF4D5A' : '#FFD84D'}>047</Tx>
    {/* cadeiras de espera */}
    <g stroke={INK} strokeWidth={7}>
      {W(3, (i) => <g key={i}><rect x={-30 + i * 150} y={880} width={120} height={120} rx={14} fill="#E0443A" />
        <rect x={-30 + i * 150} y={980} width={120} height={36} rx={10} fill="#B8302A" /><rect x={-10 + i * 150} y={1016} width={14} height={100} fill="#3A3A40" /></g>)}
      <rect x={880} y={960} width={120} height={150} rx={14} fill="#C9553A" />
      <path d="M940 960 q-60 -140 -10 -240 q40 100 10 240 q40 -150 90 -180 q-10 120 -90 180" fill="#3CAB8A" />
    </g>
    <rect x={-60} y={1135} width={1200} height={800} fill="#CFC6B2" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 120} 1135 L${540 + (i - 5) * 420} 1920`} stroke="#BDB39E" strokeWidth={5} />)}
    {W(6, (i) => <path key={`h${i}`} d={`M-60 ${1135 + i * i * 24} H1140`} stroke="#BDB39E" strokeWidth={5} />)}
  </svg>
);

/* ---------------- objetos da história ---------------- */
/* celular grande com o app do banco (legível) */
export const AppBanco: React.FC<{label: string; value: string; color: string; ok?: boolean; loading?: number}> = ({label, value, color, ok, loading}) => (
  <svg width={320} height={560} viewBox="0 0 320 560" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={308} height={548} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={272} height={466} rx={16} fill="#F4F1EA" />
    <rect x={24} y={50} width={272} height={96} rx={16} fill="#7A3EA8" />
    <rect x={130} y={22} width={60} height={12} rx={6} fill="#4A4A52" />
    <text x={160} y={112} fontSize={40} fontFamily="InterD" fontWeight={900} fill="#fff" textAnchor="middle">MEU BANCO</text>
    <text x={160} y={210} fontSize={34} fontFamily="InterD" fontWeight={900} fill="#5A5A66" textAnchor="middle">13º SALÁRIO</text>
    <text x={160} y={254} fontSize={30} fontFamily="InterD" fontWeight={900} fill="#5A5A66" textAnchor="middle">{label}</text>
    {loading !== undefined
      ? <g transform="translate(160 350)">{W(8, (i) => <circle key={i} cx={Math.cos(i * 0.785) * 40} cy={Math.sin(i * 0.785) * 40} r={10}
          fill="#7A3EA8" opacity={((i + Math.floor(loading * 10)) % 8) / 8} />)}</g>
      : <text x={160} y={352} fontSize={70} fontFamily="InterD" fontWeight={900} fill={color} textAnchor="middle" textLength={value.length > 8 ? 250 : undefined}
          lengthAdjust="spacingAndGlyphs">{value}</text>}
    {ok && <g transform="translate(160 440)"><circle r={42} fill="#2c9877" stroke={INK} strokeWidth={7} />
      <path d="M-20 0 L-5 16 L22 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    {ok === false && <g transform="translate(160 440)"><circle r={42} fill="#E0443A" stroke={INK} strokeWidth={7} />
      <path d="M0 -22 V6 M0 22 v2" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>}
  </svg>
);
const Menos: React.FC<{txt?: string}> = ({txt = '−R$ 500'}) => (
  <div style={{background: '#E0443A', border: '8px solid #1E120B', borderRadius: 20, padding: '4px 24px', font: '900 70px InterD', color: '#fff', whiteSpace: 'nowrap'}}>{txt}</div>
);
const Contracheque: React.FC<{w?: number}> = ({w = 380}) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 380 360" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={348} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <rect x={6} y={6} width={368} height={70} rx={14} fill="#2f6fd0" stroke={INK} strokeWidth={9} />
    <text x={190} y={56} fontSize={40} fontFamily="InterD" fontWeight={900} fill="#fff" textAnchor="middle">CONTRACHEQUE</text>
    <text x={30} y={130} fontSize={30} fontFamily="InterD" fontWeight={900} fill="#5A5A66">MARCOS · NOV</text>
    <path d="M30 160 H350" stroke="#C8C0B0" strokeWidth={4} />
    <text x={30} y={230} fontSize={40} fontFamily="InterD" fontWeight={900} fill={INK}>SALÁRIO</text>
    <text x={190} y={310} fontSize={74} fontFamily="InterD" fontWeight={900} fill="#2c9877" textAnchor="middle">R$ 5.000</text>
  </svg>
);
const Pensa: React.FC<{ico: string; price: string}> = ({ico, price}) => (
  <svg width={250} height={210} viewBox="0 0 250 210" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={7} fill="#fff">
      <circle cx={30} cy={196} r={10} /><circle cx={52} cy={170} r={15} />
      <path d="M60 140 q-50 -10 -40 -60 q0 -50 60 -50 q20 -40 70 -26 q50 -10 70 30 q40 20 20 70 q0 40 -50 40 q-30 20 -70 6 q-40 14 -60 -10 Z" />
    </g>
    <text x={125} y={92} fontSize={64} textAnchor="middle">{ico}</text>
    <text x={128} y={146} fontSize={36} fontFamily="InterD" fontWeight={900} fill="#E0443A" textAnchor="middle">{price}</text>
  </svg>
);
const CelMao: React.FC<{glow?: boolean}> = ({glow}) => (
  <g transform="translate(-6 -70)">
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill={glow ? '#C9A8FF' : '#9A7AD0'} style={glow ? {filter: 'drop-shadow(0 0 16px #C9A8FF)'} : undefined} />
  </g>
);

export const STORY = new Set(['s1', 's2', 's3', 's4', 's5', 's13', 's15']);
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const PHONE_SHOCK: Pose = {L: [165, 20], R: [40, -125]};

type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '💸', t: 'VEIO R$ 500 MENOR?', c: '#FFD84D', a});

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const id = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0)?.id ?? 's1';
  const pan = Math.sin(t * 0.5) * 12;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let bg: React.ReactNode = null, fore: React.ReactNode = null, ui: React.ReactNode = null, back: React.ReactNode = null;
  let cam = 0; // corte lateral (sem zoom)
  let m = {x: 700, y: 1300, expr: 'neutral' as any, pose: POSES.down as Pose, walk: null as number | null, holdR: null as React.ReactNode, flip: false, dy: 0, look: -0.5, wig: 0};
  let pill: Pill = HOOK_PILL(0);

  if (id === 's1' || id === 's4' || id === 's15') {
    bg = <SalaNatal t={t} />;
    // estado do app
    let label = '2ª PARCELA', value = 'R$ 1.998', col = '#E0443A', ok: boolean | undefined = false, loading: number | undefined;
    let badge = -1;
    if (id === 's1') {
      badge = 3;
      m = {...m, expr: f >= 3 ? 'shock' : 'worried', pose: f >= 3 ? PHONE_SHOCK : PHONE, holdR: <CelMao glow />, dy: hop(f, 3, 30)};
      if (after('calma')) { pill = {i: '🤔', t: 'FOI O PATRÃO?', c: '#FFFFFF', a: c.calma}; m = {...m, expr: 'angry', pose: PHONE, dy: 0}; }
      if (after('patrao')) { pill = {i: '🙅', t: 'NÃO FOI O PATRÃO', c: '#5DFF8A', a: c.patrao}; m = {...m, expr: 'worried', pose: {L: [55, -95], R: [40, -125]}}; }
    } else if (id === 's4') {
      label = '2ª PARCELA'; value = 'R$ 2.500'; col = '#2c9877'; ok = undefined; loading = (f - s0) / 8;
      m = {...m, expr: 'happy', pose: PHONE, holdR: <CelMao glow />};
      pill = x.data.name === 'youtube' ? {i: '📆', t: 'E A 2ª PARCELA?', c: '#FFFFFF', a: s0} : {i: '📆', t: 'DIA 18 DE DEZEMBRO', c: '#FFFFFF', a: s0};
      if (after('n1998')) { loading = undefined; value = 'R$ 1.998'; col = '#E0443A'; ok = false; pill = {i: '😱', t: 'CAIU R$ 1.998', c: '#FF4D5A', a: c.n1998};
        m = {...m, expr: 'shock', pose: PHONE_SHOCK, dy: hop(f, c.n1998, 30)}; cam = -70; }
      if (after('menos')) { badge = c.menos; pill = {i: '💸', t: 'R$ 500 A MENOS', c: '#FF4D5A', a: c.menos}; m = {...m, expr: 'sad', pose: PHONE}; }
    } else {
      // loop: Marcos chega e abre o app no dia 18
      const wIn = f < s0 + 24;
      m = {...m, x: wIn ? interpolate(f, [s0, s0 + 24], [1250, 700], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 700,
        walk: wIn ? (f - s0) / 9 : null, pose: wIn ? POSES.walk : PHONE, expr: 'smile', holdR: wIn ? null : <CelMao glow />, flip: false};
      pill = {i: '📆', t: 'DIA 18...', c: '#FFFFFF', a: s0};
      label = '2ª PARCELA'; loading = (f - s0) / 8; ok = undefined;
      if (after('abriu')) pill = {i: '📱', t: 'ABRIU O APP DO BANCO', c: '#FFFFFF', a: c.abriu};
      if (after('menor')) { loading = undefined; value = 'R$ 1.998'; col = '#E0443A'; ok = false; m = {...m, expr: 'worried', pose: PHONE}; pill = HOOK_PILL(c.menor); }
    }
    const showApp = id !== 's15' || after('abriu');
    ui = <>
      {showApp && <Abs x={300} y={800} s={id === 's1' ? 1 : pop(f, id === 's15' ? c.abriu : s0)}><AppBanco label={label} value={value} color={col} ok={ok} loading={loading} /></Abs>}
      {badge >= 0 && f >= badge && <Abs x={420} y={interpolate(f, [badge, badge + 8], [430, 560], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))})} r={-8}>
        <Menos /></Abs>}
    </>;
  }

  if (id === 's2') {
    const cheer = after('redondo') ? 1 : 0;
    bg = <Escritorio t={t} cheer={cheer} />;
    pill = {i: '💼', t: 'SALÁRIO: R$ 5 MIL', c: '#FFFFFF', a: s0};
    m = {...m, x: 760, expr: 'smile', pose: POSES.hips};
    if (after('nov')) { pill = {i: '📅', t: 'NOVEMBRO: 1ª PARCELA', c: '#FFFFFF', a: c.nov}; cam = -60; m = {...m, pose: PHONE, holdR: <CelMao glow />, expr: 'happy'}; }
    if (after('p1')) pill = {i: '✅', t: 'R$ 2.500 NA CONTA', c: '#5DFF8A', a: c.p1};
    if (after('redondo')) { pill = {i: '🥳', t: 'REDONDINHO!', c: '#5DFF8A', a: c.redondo}; m = {...m, pose: {L: [160, 20], R: [40, -125]}, dy: hop(f, c.redondo, 34)}; }
    ui = !after('nov')
      ? <Abs x={320} y={790} s={pop(f, s0)} r={-3}><Contracheque /></Abs>
      : <Abs x={320} y={800} s={pop(f, c.nov)}><AppBanco label="1ª PARCELA" value={after('p1') ? 'R$ 2.500' : '...'} color="#2c9877" ok={after('p1') ? true : undefined} /></Abs>;
    if (cheer) fore = <>{W(14, (i) => { const k = ((f - c.redondo) / 40 + r(i)) % 1;
      return <div key={i} style={{position: 'absolute', left: 80 + r(i + 2) * 900, top: 200 + k * 1000, width: 18, height: 28, background: LIGHTS[i % 5],
        transform: `rotate(${k * 720 + i * 40}deg)`, border: '3px solid #262321'}} />; })}</>;
  }

  if (id === 's3') {
    bg = <RuaNatal t={t} />;
    const wIn = f < s0 + 26;
    m = {...m, x: wIn ? interpolate(f, [s0, s0 + 26], [-160, 640], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 640, y: 1330,
      walk: wIn ? (f - s0) / 9 : null, pose: wIn ? POSES.walk : {L: [8, 0], R: [150, 15]}, expr: 'happy', look: 0.4, flip: false};
    pill = {i: '🧮', t: 'ELE JÁ FEZ AS CONTAS', c: '#FFFFFF', a: s0};
    if (after('dez')) pill = {i: '➕', t: 'DEZEMBRO: + R$ 2.500', c: '#5DFF8A', a: c.dez};
    if (after('presente')) { pill = {i: '🛍️', t: 'JÁ GASTANDO TUDO', c: '#FFD84D', a: c.presente}; cam = 60; m = {...m, expr: 'smile', wig: 6}; }
    const bubbles: [string, string, string, number, number][] = [['presente', '🎁', 'R$ 600', 240, 640], ['viagem', '✈️', 'R$ 1.200', 510, 560], ['ceia', '🍗', 'R$ 700', 770, 640]];
    ui = <>{bubbles.map(([k, ico, p, bx, by]) => after(k) && <Abs key={k} x={bx - cam} y={by + Math.sin(t * 3 + bx) * 8} s={pop(f, c[k]) * 1.3}><Pensa ico={ico} price={p} /></Abs>)}</>;
    back = <>{FILA.slice(0, 3).map((sp, i) => { const px = ((i * 420 + t * (40 + i * 12)) % 1400) - 200;
      return <Person key={i} P={sp} x={px} y={1250} s={0.36} t={t} expr="smile" pose={POSES.walk} walk={t * 1.6 + i} look={0.6} />; })}</>;
  }

  if (id === 's5') {
    bg = <CorredorRH t={t} />;
    const wIn = f < s0 + 22;
    m = {...m, x: wIn ? interpolate(f, [s0, s0 + 22], [1250, 820], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 820, y: 1330,
      walk: wIn ? (f - s0) / 8 : null, pose: wIn ? POSES.walk : {L: [8, 0], R: [40, -125]}, expr: 'angry', look: -0.6,
      holdR: wIn ? null : <g transform="translate(-10 -80) rotate(-8)"><rect x={-60} y={-70} width={120} height={140} rx={8} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
        <rect x={-60} y={-70} width={120} height={30} rx={8} fill="#2f6fd0" stroke={INK} strokeWidth={6} /><path d="M-40 -10 h80 M-40 20 h60 M-40 46 h70" stroke="#9A9A9A" strokeWidth={8} /></g>};
    pill = {i: '🏢', t: 'DIRETO NO RH', c: '#FFFFFF', a: s0};
    if (after('erro')) { pill = {i: '😡', t: 'ERRO OU GOLPE?', c: '#FF4D5A', a: c.erro}; m = {...m, dy: hop(f, c.erro, 20), wig: 8}; cam = -50; }
    back = <>
      {FILA.slice(0, 3).map((sp, i) => <Person key={i} P={sp} x={70 + i * 150} y={1060} s={0.4} t={t} expr={i === 1 ? 'worried' : 'neutral'}
        pose={i === 1 ? POSES.shrug : POSES.down} look={0.5} />)}
      <Person P={RH} x={560} y={1150} s={0.46} t={t} expr={after('erro') ? 'surprised' : 'neutral'} look={0.6} pose={after('erro') ? POSES.shrug : POSES.down} />
    </>;
    if (after('erro')) ui = <Abs x={420 - cam} y={720} s={pop(f, c.erro)}>
      <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '10px 30px', font: '900 60px InterD', color: '#E0443A', whiteSpace: 'nowrap'}}>ERRO? GOLPE?</div></Abs>;
  }

  if (id === 's13') {
    bg = <SalaNatal t={t} />;
    pill = {i: '🍗', t: 'PLANEJA A CEIA', c: '#FFFFFF', a: s0};
    m = {...m, x: 540, y: 1250, expr: 'smile', pose: {L: [8, 0], R: [150, 15]}, look: 0};
    if (after('cheio')) { pill = {i: '✅', t: 'COM O VALOR CERTO', c: '#5DFF8A', a: c.cheio}; m = {...m, expr: 'happy', pose: POSES.hips}; }
    back = <>
      <Person P={ESPOSA} x={250} y={1240} s={0.52} t={t} expr="happy" look={0.5} pose={POSES.hips} />
      <Person P={FILHO} x={830} y={1250 - Math.abs(Math.sin(t * 5)) * 10} s={0.4} t={t} expr="happy" look={-0.5} pose={{L: [160, 20], R: [160, 20]}} />
    </>;
    fore = <MesaCeia t={t} bilhete={pop(f, s0 + 6)} riscado={after('cheio') ? (f - c.cheio) / 8 : 0} />;
  }

  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${pan + cam}px)`}}>
        {bg}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {back}
          <Person P={MARCOS} x={m.x} y={m.y - m.dy} s={0.6} t={t} expr={m.expr} pose={m.pose} walk={m.walk} look={m.look} flip={m.flip}
            holdR={m.holdR ?? undefined} wiggle={m.wig} />
        </svg>
        {fore}
      </div>
      {ui}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
