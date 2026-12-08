import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, RAFAEL, ROSA, CLAUDIO, TABELIAO, BANCARIO, BENTO, POSES, Pose} from './Person';
import {Pilula} from './legenda';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {DiaStamp} from './mprops';
import {PixMae, Procuracao, Cartao, ContaMae, Disque, Chamada, LuzCortada} from './rprops';
import {camera, cutFlash} from './camera';

/* EP "Mandava R$ 3 mil pra mãe… e ela vivia sem nada" — a história contada em cenas, frase a frase.
   Escritório na capital, casinha no interior (dia / noite de Natal), cozinha da Dona Rosa (geladeira),
   sala, garagem do Cláudio, cartório, banco e delegacia. O Dr. Bento entra na história.
   Câmera viva só na cena; cartões, carimbos e textos fixos e retos. */
const INK = '#262321';
const FPS = 30;
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
const Abs: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
const Bg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1200} height={1920} viewBox="-60 0 1200 1920" style={{position: 'absolute', left: -60, top: 0}}>{children}</svg>;

/* ---------------- ESCRITÓRIO NA CAPITAL (prédios na janela) ---------------- */
const Escritorio: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#DCE4EA" />
    <rect x={-20} y={150} width={1120} height={760} fill="#8FC3E8" stroke={INK} strokeWidth={10} />
    {W(9, (i) => { const h = 260 + r(i) * 380; const x = -10 + i * 126; return <g key={i}>
      <rect x={x} y={900 - h} width={110} height={h} fill={['#5A6B80', '#6F8299', '#4D5D70'][i % 3]} stroke={INK} strokeWidth={5} />
      {W(Math.floor(h / 70), (j) => <rect key={j} x={x + 16 + (j % 2) * 48} y={930 - h + j * 60} width={30} height={30} fill={(i + j) % 3 ? '#CFE6F5' : '#FFE29A'} />)}</g>; })}
    {W(3, (i) => <circle key={`n${i}`} cx={((t * 30 + i * 400) % 1300) - 100} cy={220 + i * 40} r={40} fill="#fff" opacity={0.8} />)}
    <path d="M540 150 V910 M-20 520 H1100" stroke={INK} strokeWidth={10} />
    <rect x={-60} y={1100} width={1200} height={30} fill="#B0BCC6" />
    <rect x={-60} y={1420} width={1200} height={520} fill="#9AA6B2" />
    {W(10, (i) => <path key={i} d={`M${540 + (i - 5) * 130} 1420 L${540 + (i - 5) * 380} 1920`} stroke="#8A96A2" strokeWidth={4} />)}
    {/* planta */}
    <rect x={20} y={1260} width={110} height={160} rx={12} fill="#C9553A" stroke={INK} strokeWidth={7} />
    <path d="M75 1260 q-70 -150 -20 -280 q40 120 20 280 q40 -160 110 -190 q-20 130 -110 190" fill="#3CAB8A" stroke={INK} strokeWidth={7} />
  </Bg>
);
const Mesa: React.FC = () => (
  <Svg>
    <g stroke={INK} strokeWidth={9}>
      <rect x={200} y={1330} width={760} height={60} rx={10} fill="#C08A54" />
      <rect x={240} y={1390} width={40} height={250} fill="#8A5A2E" /><rect x={880} y={1390} width={40} height={250} fill="#8A5A2E" />
      <rect x={300} y={1150} width={250} height={160} rx={12} fill="#2A2A30" />
      <rect x={316} y={1166} width={218} height={128} fill="#6FB8FF" strokeWidth={0} />
      <rect x={400} y={1310} width={50} height={24} fill="#2A2A30" />
      <rect x={600} y={1280} width={70} height={50} rx={8} fill="#FFFDF5" /><path d="M670 1290 q24 6 0 26" fill="none" strokeWidth={6} />
    </g>
  </Svg>
);

/* ---------------- CASINHA NO INTERIOR (dia ou noite de Natal) ---------------- */
const Casa: React.FC<{t: number; noite?: boolean}> = ({t, noite}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill={noite ? '#1B2142' : '#9ED4F0'} />
    {noite ? W(24, (i) => <circle key={i} cx={-40 + r(i) * 1160} cy={40 + r(i + 7) * 500} r={3 + r(i + 2) * 3} fill="#FFF6C9" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)
      : <><circle cx={950} cy={180} r={90} fill="#FFE07A" stroke={INK} strokeWidth={8} />
        {W(3, (i) => <ellipse key={i} cx={((t * 20 + i * 450) % 1400) - 150} cy={160 + i * 70} rx={110} ry={40} fill="#fff" />)}</>}
    {/* morros e mato */}
    <path d="M-60 900 Q200 720 460 880 T1140 840 V1400 H-60 Z" fill={noite ? '#22402E' : '#7CC36B'} stroke={INK} strokeWidth={8} />
    {/* casinha */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={150} y={700} width={780} height={620} fill={noite ? '#C9A27A' : '#F2D9A8'} />
      <path d="M100 720 L540 420 L980 720 Z" fill="#C0392B" />
      <rect x={460} y={950} width={170} height={370} fill="#8A5A2E" />
      <circle cx={600} cy={1140} r={10} fill="#FFD84D" />
      {[240, 720].map((x) => <g key={x}><rect x={x} y={860} width={140} height={150} fill={noite ? '#FFD27A' : '#BFE0E8'} />
        <path d={`M${x + 70} 860 v150 M${x} 935 h140`} strokeWidth={6} /></g>)}
    </g>
    {noite && <>
      <path d="M100 720 L540 420 L980 720" stroke={INK} strokeWidth={4} fill="none" />
      {W(16, (i) => { const k = i / 15; const x = 100 + 880 * k; const y = k < 0.5 ? 720 - 600 * k : 420 + 600 * (k - 0.5);
        return <circle key={i} cx={x} cy={y + 14} r={11} fill={['#E0443A', '#FFD84D', '#5DFF8A', '#6FB8FF'][i % 4]} opacity={0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)}
          style={{filter: `drop-shadow(0 0 10px ${['#E0443A', '#FFD84D', '#5DFF8A', '#6FB8FF'][i % 4]})`}} />; })}
      <circle cx={545} cy={1010} r={50} fill="none" stroke="#2c9877" strokeWidth={22} />
      <circle cx={545} cy={968} r={12} fill="#E0443A" stroke={INK} strokeWidth={4} />
    </>}
    {/* chão de terra + cerquinha */}
    <rect x={-60} y={1320} width={1200} height={620} fill={noite ? '#5A4630' : '#C9A26A'} />
    {W(14, (i) => <rect key={i} x={-50 + i * 90} y={1240} width={26} height={110} fill="#F4EFE4" stroke={INK} strokeWidth={5} />)}
    <rect x={-60} y={1270} width={1200} height={18} fill="#F4EFE4" stroke={INK} strokeWidth={5} />
  </Bg>
);

/* ---------------- COZINHA DA DONA ROSA (geladeira à esquerda) ---------------- */
type Gel = 'fechada' | 'ovo' | 'cheia';
export const Cozinha: React.FC<{t: number; gel: Gel; abre: number}> = ({t, gel, abre}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#F2E3C0" />
    {/* azulejos */}
    {W(13, (i) => W(5, (j) => <rect key={`${i}-${j}`} x={-60 + i * 92} y={900 + j * 92} width={92} height={92} fill={(i + j) % 2 ? '#DCEFE6' : '#FFFDF5'} stroke="#C8D8CE" strokeWidth={3} />))}
    {/* janela com cortininha */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={540} y={260} width={360} height={300} fill="#9ED4F0" />
      <path d="M720 260 V560 M540 410 H900" />
      <path d="M520 240 h400 v80 q-100 40 -200 0 q-100 40 -200 0 Z" fill="#E36A8E" />
    </g>
    {/* calendário de santo + filtro de barro */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={410} y={300} width={100} height={140} rx={6} fill="#FFFDF5" /><rect x={410} y={300} width={100} height={60} rx={6} fill="#6FB8FF" />
      <rect x={950} y={680} width={130} height={180} rx={40} fill="#C9553A" /><rect x={990} y={640} width={50} height={50} rx={10} fill="#A8452E" />
    </g>
    {/* bancada + pia */}
    <g stroke={INK} strokeWidth={9}>
      <rect x={420} y={860} width={720} height={40} fill="#B0BCC6" />
      <rect x={440} y={900} width={680} height={460} fill="#E8D7B0" />
      {W(3, (i) => <rect key={i} x={460 + i * 220} y={930} width={200} height={400} rx={10} fill="#F2E3C0" strokeWidth={6} />)}
      <path d="M640 860 v-60 q0 -30 40 -30 h40" fill="none" strokeWidth={10} />
    </g>
    {/* lâmpada pendurada */}
    <path d="M540 0 V170" stroke={INK} strokeWidth={5} />
    <circle cx={540} cy={200} r={32} fill="#FFF6C9" stroke={INK} strokeWidth={6} />
    <g transform="translate(110 0)">
    {/* geladeira velha */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={-30} y={560} width={360} height={820} rx={30} fill="#F4F6F8" />
      <path d="M-30 820 H330" />
      {abre >= 0.15 && <g>
        <rect x={-10} y={580} width={320} height={780} rx={18} fill={gel === 'cheia' ? '#FFFBE6' : '#BFD3E2'} />
        {[780, 980, 1180].map((y) => <path key={y} d={`M-10 ${y} H310`} strokeWidth={6} />)}
        {gel === 'ovo' && <g><ellipse cx={150} cy={940} rx={34} ry={44} fill="#FFF3D6" strokeWidth={7} />
          <ellipse cx={138} cy={925} rx={9} ry={13} fill="#fff" strokeWidth={0} />
          {[0, 1, 2].map((i) => <text key={i} x={110 + i * 50} y={870 - (i % 2) * 20} fontSize={30} stroke="none" opacity={0.5 + 0.5 * Math.sin(t * 6 + i * 2)}>✨</text>)}</g>}
        {gel === 'cheia' && <>
          {W(4, (i) => <rect key={`a${i}`} x={10 + i * 74} y={680} width={60} height={96} rx={10} fill={['#E0443A', '#2c9877', '#F2B040', '#6FB8FF'][i]} strokeWidth={5} />)}
          {W(3, (i) => <ellipse key={`b${i}`} cx={60 + i * 100} cy={950} rx={44} ry={28} fill={['#F2B040', '#C0392B', '#7CC36B'][i]} strokeWidth={5} />)}
          {W(5, (i) => <ellipse key={`c${i}`} cx={40 + i * 56} cy={1150} rx={22} ry={28} fill="#FFFDF5" strokeWidth={5} />)}
          <rect x={20} y={1220} width={260} height={110} rx={14} fill="#E8B94A" strokeWidth={5} />
        </>}
      </g>}
      {abre < 1 && <g><rect x={-30} y={560} width={Math.max(40, 360 * (1 - abre))} height={820} rx={30} fill="#E8ECEF" />
        {abre < 0.5 && <path d={`M-30 820 H${-30 + Math.max(40, 360 * (1 - abre))}`} />}
        <rect x={-30 + Math.max(40, 360 * (1 - abre)) - 40} y={640} width={20} height={120} rx={8} fill="#B0BCC6" /></g>}
    </g>
    </g>
    {abre >= 0.15 && gel !== 'fechada' && <path d="M440 600 L810 1500 L80 1500 Z" fill="#EAF6FF" opacity={0.22} />}
    {/* piso */}
    <rect x={-60} y={1380} width={1200} height={560} fill="#C0392B" />
    {W(8, (i) => W(6, (j) => <rect key={`p${i}-${j}`} x={-60 + i * 150} y={1380 + j * 100} width={150} height={100} fill={(i + j) % 2 ? '#A8302A' : '#C0392B'} />))}
  </Bg>
);

/* ---------------- SALA DA DONA ROSA ---------------- */
const Sala: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#B9D6B0" />
    {W(16, (i) => <path key={i} d={`M${-60 + i * 80} 0 V1400`} stroke="#A8C69E" strokeWidth={14} />)}
    <g stroke={INK} strokeWidth={8}>
      {/* quadro de santa ceia + retrato dos filhos */}
      <rect x={120} y={260} width={360} height={220} fill="#E8D7B0" /><rect x={140} y={280} width={320} height={180} fill="#C9A26A" />
      {W(5, (i) => <circle key={i} cx={180 + i * 60} cy={380} r={20} fill="#E3A97F" strokeWidth={4} />)}
      <rect x={620} y={240} width={200} height={250} rx={100} fill="#FFFDF5" />
      <circle cx={690} cy={360} r={34} fill="#d9a07a" strokeWidth={4} /><circle cx={760} cy={360} r={34} fill="#d9a07a" strokeWidth={4} />
      {/* relógio de parede */}
      <circle cx={960} cy={360} r={70} fill="#FFFDF5" />
      <path d={`M960 360 L${960 + Math.sin(t * 2) * 50} ${360 - Math.cos(t * 2) * 50}`} strokeWidth={6} />
      {/* sofá */}
      <rect x={-20} y={1000} width={1120} height={150} rx={50} fill="#8E2A22" />
      <rect x={-20} y={1130} width={1120} height={230} rx={30} fill="#A8392E" />
      {/* TV de tubo */}
      <rect x={880} y={720} width={240} height={200} rx={20} fill="#3A3A40" /><rect x={900} y={740} width={170} height={150} rx={14} fill="#6FB8FF" />
    </g>
    <rect x={-60} y={1360} width={1200} height={580} fill="#8A5A2E" />
    {W(12, (i) => <path key={i} d={`M-60 ${1380 + i * 48} H1140`} stroke="#7A4A22" strokeWidth={4} />)}
    <ellipse cx={540} cy={1640} rx={520} ry={130} fill="#E8B94A" stroke={INK} strokeWidth={8} />
  </Bg>
);

/* ---------------- GARAGEM DO CLÁUDIO (carro zero com laço) ---------------- */
const Garagem: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1420} fill="#8C949C" />
    {W(8, (i) => <rect key={i} x={-60} y={120 + i * 110} width={1200} height={100} fill={i % 2 ? '#99A1A9' : '#8C949C'} stroke="#7A8288" strokeWidth={4} />)}
    <rect x={-60} y={0} width={1200} height={110} fill="#5A6066" stroke={INK} strokeWidth={8} />
    {/* lâmpada */}
    <path d="M540 110 V180" stroke={INK} strokeWidth={5} /><path d="M490 220 h100 l-20 -40 h-60 Z" fill="#FFE07A" stroke={INK} strokeWidth={6} />
    <path d="M490 220 L200 1400 H880 L590 220 Z" fill="#FFF6C9" opacity={0.14} />
    {/* ferramentas */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={60} y={420} width={260} height={200} fill="#C08A54" />
      {W(5, (i) => <rect key={i} x={80 + i * 48} y={450} width={18} height={120} fill={['#E0443A', '#2f6fd0', '#F2B040', '#2c9877', '#9A6AC8'][i]} />)}
    </g>
    <rect x={-60} y={1400} width={1200} height={540} fill="#6A7076" />
    {W(6, (i) => <path key={i} d={`M-60 ${1440 + i * 80} H1140`} stroke="#5E6468" strokeWidth={4} />)}
    {/* carro zero */}
    <g transform="translate(500 1180) scale(0.9)" stroke={INK} strokeWidth={9}>
      <path d="M-380 120 Q-370 0 -210 -20 L-120 -120 H160 L260 -20 Q390 0 390 120 Z" fill="#F4F6F8" />
      <path d="M-100 -100 H140 L215 -20 H-175 Z" fill="#BFE0E8" />
      <path d="M-20 -100 V-20" strokeWidth={7} />
      <circle cx={-220} cy={130} r={66} fill="#2A2A30" /><circle cx={230} cy={130} r={66} fill="#2A2A30" />
      <circle cx={-220} cy={130} r={24} fill="#C8D0D8" /><circle cx={230} cy={130} r={24} fill="#C8D0D8" />
      <path d="M10 -120 V120 M-380 40 H390" stroke="#E0443A" strokeWidth={20} />
      <path d="M10 -120 q-70 -70 -104 -22 q46 22 104 22 q70 -70 104 -22 q-46 22 -104 22" fill="#E0443A" />
      <rect x={300} y={20} width={80} height={30} rx={6} fill="#FFE07A" />
    </g>
    {W(6, (i) => { const k = (t * 1.5 + i / 6) % 1; return <text key={i} x={180 + i * 120} y={1000 - k * 200} fontSize={50} opacity={1 - k}>✨</text>; })}
  </Bg>
);

/* ---------------- CARTÓRIO / BANCO / DELEGACIA (balcões) ---------------- */
export const Balcao: React.FC<{kind: 'cartorio' | 'banco'; t: number}> = ({kind, t}) => {
  const cart = kind === 'cartorio';
  return (
    <Bg>
      <rect x={-60} y={0} width={1200} height={1420} fill={cart ? '#EFE6D2' : '#E6EEF6'} />
      <rect x={-60} y={160} width={1200} height={110} fill={cart ? '#6b4024' : '#1E3A8A'} stroke={INK} strokeWidth={8} />
      <Tx x={540} y={236} s={60} fill="#FFD84D">{cart ? '📜 CARTÓRIO DE NOTAS' : '🏦 AGÊNCIA BANCÁRIA'}</Tx>
      {cart ? <g stroke={INK} strokeWidth={7}>
        {W(2, (k) => <g key={k} transform={`translate(${k ? 760 : 40} 340)`}><rect width={280} height={520} fill="#8A5A2E" />
          {W(4, (j) => <rect key={j} x={20} y={20 + j * 124} width={240} height={104} fill="#A8703F" strokeWidth={4} />)}
          {W(8, (j) => <rect key={`f${j}`} x={34 + (j % 4) * 58} y={36 + Math.floor(j / 4) * 124} width={44} height={70} fill="#F4EFE4" strokeWidth={3} />)}</g>)}
        <rect x={400} y={340} width={280} height={300} fill="#FFFDF5" /><Tx x={540} y={440} s={34} fill={INK}>SENHAS</Tx>
        <Tx x={540} y={560} s={110} fill="#E0443A">{String(40 + Math.floor(t / 3) % 10).padStart(3, '0')}</Tx>
      </g> : <g stroke={INK} strokeWidth={7}>
        {W(3, (i) => <g key={i} transform={`translate(${30 + i * 350} 340)`}><rect width={320} height={420} rx={14} fill="#BFE0E8" />
          <rect x={40} y={60} width={240} height={160} fill="#2A2A30" /><rect x={56} y={76} width={208} height={128} fill="#6FB8FF" strokeWidth={0} />
          <rect x={90} y={260} width={140} height={110} rx={10} fill="#8C949C" /></g>)}
      </g>}
      <rect x={-60} y={1080} width={1200} height={50} fill={cart ? '#5A3418' : '#B0BCC6'} stroke={INK} strokeWidth={8} />
      <rect x={-60} y={1130} width={1200} height={290} fill={cart ? '#8A5A2E' : '#D0D8E0'} stroke={INK} strokeWidth={8} />
      <rect x={-60} y={1420} width={1200} height={520} fill={cart ? '#C9B08A' : '#C8D0D8'} />
      {W(8, (i) => W(5, (j) => <rect key={`${i}-${j}`} x={-60 + i * 150} y={1420 + j * 110} width={146} height={106} fill={(i + j) % 2 ? (cart ? '#BFA47C' : '#BCC4CC') : (cart ? '#D2BA94' : '#D2DAE0')} />))}
    </Bg>
  );
};
const BalcaoFrente: React.FC<{kind: 'cartorio' | 'banco'}> = ({kind}) => (
  <Svg>
    <g stroke={INK} strokeWidth={9}>
      <rect x={-20} y={1240} width={520} height={60} fill={kind === 'cartorio' ? '#5A3418' : '#8C949C'} />
      <rect x={0} y={1300} width={480} height={340} fill={kind === 'cartorio' ? '#7A4A22' : '#B0BCC6'} />
      <rect x={60} y={1350} width={360} height={110} rx={10} fill={kind === 'cartorio' ? '#8A5A2E' : '#C8D0D8'} strokeWidth={6} />
    </g>
  </Svg>
);
const Delegacia: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-60} y={0} width={1200} height={1400} fill="#9ED4F0" />
    {W(3, (i) => <ellipse key={i} cx={((t * 25 + i * 430) % 1400) - 150} cy={130 + i * 60} rx={110} ry={38} fill="#fff" />)}
    <g stroke={INK} strokeWidth={10}>
      <rect x={20} y={420} width={1040} height={900} fill="#F4EFE4" />
      <rect x={60} y={460} width={960} height={160} rx={16} fill="#1E3A8A" />
      <rect x={420} y={920} width={240} height={400} fill="#5A6B80" /><path d="M540 920 V1320" strokeWidth={6} />
      {[100, 740].map((x) => <g key={x}><rect x={x} y={720} width={240} height={200} fill="#BFE0E8" /><path d={`M${x + 120} 720 v200 M${x} 820 h240`} strokeWidth={6} /></g>)}
      <rect x={500} y={330} width={80} height={90} fill="#E0443A" />
    </g>
    <circle cx={540} cy={330} r={30} fill={Math.floor(t * 3) % 2 ? '#E0443A' : '#2f6fd0'} style={{filter: 'drop-shadow(0 0 20px #6FB8FF)'}} />
    <Tx x={540} y={530} s={50} fill="#fff">DELEGACIA DO IDOSO</Tx>
    <Tx x={540} y={590} s={34} fill="#FFD84D">👵 PROTEÇÃO À PESSOA IDOSA 👴</Tx>
    <rect x={-60} y={1320} width={1200} height={620} fill="#B0BCC6" />
    {W(10, (i) => <path key={i} d={`M${-60 + i * 130} 1320 v620`} stroke="#9AA6B2" strokeWidth={5} />)}
  </Bg>
);

const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#5DFF8A" />
  </g>
);
const Presente: React.FC = () => (
  <g transform="translate(0 -60)" stroke={INK} strokeWidth={7}>
    <rect x={-70} y={-60} width={140} height={120} rx={10} fill="#E0443A" />
    <path d="M0 -60 V60 M-70 0 H70" stroke="#FFD84D" strokeWidth={14} />
    <path d="M0 -60 q-40 -40 -60 -10 q30 14 60 10 q40 -40 60 -10 q-30 14 -60 10" fill="#FFD84D" />
  </g>
);
const CartaoMao: React.FC = () => <g transform="translate(-10 -110)"><foreignObject x={-75} y={-48} width={150} height={96}><Cartao /></foreignObject></g>;
const Balao: React.FC<{txt: string; col?: string; s?: number}> = ({txt, col = '#1E120B', s = 48}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: `900 ${s}px InterD`, color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);

export const STORY = new Set(Array.from({length: 19}, (_, i) => `s${i + 1}`));
const SHOCK: Pose = {L: [110, -40], R: [110, -40]};
const PHONE: Pose = {L: [8, 0], R: [40, -125]};
const HOLD: Pose = {L: [8, 0], R: [40, -110]};
const POINT: Pose = {L: [8, 0], R: [150, 15]};
const CROSS: Pose = {L: [20, -110], R: [20, -110]};
type Pill = {i: string; t: string; c: string; a: number};
const HOOK_PILL = (a: number): Pill => ({i: '💔', t: 'CADÊ O DINHEIRO DA MÃE?', c: '#FF4D5A', a});
type Place = 'cozinha' | 'escritorio' | 'casa' | 'natal' | 'sala' | 'garagem' | 'cartorio' | 'banco' | 'delegacia';
type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; holdR?: React.ReactNode; walk?: number | null; dy: number; look: number; flip?: boolean};
const who = (x: number, y: number, s: number, look = 0): Who => ({show: false, x, y, s, expr: 'neutral', pose: POSES.down, dy: 0, look, walk: null});

export const NovoStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 's1';
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  let ui: React.ReactNode = null, tag: React.ReactNode = null, stamp: React.ReactNode = null;
  let place: Place = 'cozinha';
  let gel: Gel = 'ovo', abre = 1, escuro = 0;
  // na cozinha: geladeira à esquerda, Rosa no meio, Rafael à direita
  let ra = {...who(780, 1520, 0.62, -0.5), show: true};
  let ro = {...who(470, 1520, 0.54, 0.4), show: true};
  let cl = who(780, 1520, 0.62, -0.4);
  let b = who(540, 1520, 0.62, 0.5);
  let extra: React.ReactNode = null;
  let focus: 'ra' | 'ro' | 'cl' | 'b' = 'ra';
  let pill: Pill = HOOK_PILL(0);
  const big = (txt: string, at: number, col?: string) => f >= at && f < at + 40 ? <Abs x={540} y={640}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;

  if (id === 's1') {
    ra = {...ra, expr: 'shock', pose: SHOCK, dy: hop(f, 2, 32)};
    ro = {...ro, expr: 'sad', pose: POSES.down};
    ui = <Abs x={540} y={640} s={0.74}><PixMae /></Abs>;
  }
  if (id === 's2') {
    place = 'escritorio'; ro.show = false;
    pill = {i: '🏙️', t: 'FOI TRABALHAR NA CAPITAL', c: '#FFFFFF', a: s0};
    ra = {...ra, x: 760, y: 1440, s: 0.6, expr: 'smile', pose: {L: [8, 0], R: [95, -95]}};
  }
  if (id === 's3') {
    const casa = after('rosa');
    place = casa ? 'casa' : 'escritorio';
    pill = {i: '📲', t: 'TODO MÊS: R$ 3 MIL PRA MÃE', c: '#5DFF8A', a: s0};
    const meses = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV'];
    const mi = Math.min(meses.length - 1, Math.floor((f - s0) / 8));
    if (!casa) { ro.show = false; ra = {...ra, x: 760, y: 1440, s: 0.6, expr: 'happy', pose: PHONE, holdR: <CelMao />}; }
    else { ra.show = false; ro = {...ro, x: 760, y: 1560, s: 0.56, expr: 'smile', pose: {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25 + Math.sin(t * 9) * 10]}};
      pill = {i: '👵', t: 'PRA DONA ROSA, NO INTERIOR', c: '#FFD84D', a: c.rosa}; focus = 'ro'; }
    ui = <Abs x={casa ? 300 : 300} y={640} s={0.66}><PixMae mes={meses[mi]} /></Abs>;
  }
  if (id === 's4') {
    place = 'sala'; ra.show = false;
    pill = {i: '👨', t: 'QUEM CUIDAVA DO DINHEIRO?', c: '#FFFFFF', a: s0};
    ro = {...ro, x: 330, y: 1560, expr: 'smile'};
    cl = {...cl, show: true, x: 760, y: 1560, expr: 'smile', pose: POSES.hips};
    if (after('claudio')) { pill = {i: '👨', t: 'O IRMÃO: CLÁUDIO', c: '#FFD84D', a: c.claudio}; cl = {...cl, expr: 'smug', pose: {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25]}};
      tag = <Abs x={760} y={820} s={pop(f, c.claudio)}><Balao txt="CLÁUDIO 😏" /></Abs>; }
    focus = 'cl';
  }
  if (id === 's5') {
    place = 'sala'; ra.show = false;
    pill = {i: '💳', t: 'TINHA O CARTÃO DA MÃE', c: '#FFD84D', a: s0};
    ro = {...ro, x: 330, y: 1560, expr: 'smile'};
    cl = {...cl, show: true, x: 760, y: 1560, expr: 'smug', pose: HOLD, holdR: <CartaoMao />};
    if (after('procuracao')) { pill = {i: '📜', t: 'E UMA PROCURAÇÃO', c: '#FFD84D', a: c.procuracao};
      ui = <Abs x={540} y={640} s={pop(f, c.procuracao) * 0.8}><Procuracao /></Abs>; }
    focus = 'cl';
  }
  if (id === 's6') {
    place = 'natal'; ro.show = false;
    pill = {i: '🎄', t: 'NO NATAL…', c: '#FFFFFF', a: s0};
    stamp = big('NATAL 🎄', s0, '#C0392B');
    const wk = Math.min(1, (f - s0) / 24);
    ra = {...ra, x: interpolate(wk, [0, 1], [1250, 760], {easing: Easing.out(Easing.quad)}), y: 1580, s: 0.6, expr: 'happy', pose: wk < 1 ? POSES.walk : HOLD, holdR: <Presente />, walk: wk < 1 ? (f - s0) / 9 : null, look: -0.6};
    if (after('surpresa')) pill = {i: '🎁', t: 'CHEGOU DE SURPRESA', c: '#5DFF8A', a: c.surpresa};
  }
  if (id === 's7') {
    gel = 'ovo';
    abre = after('abriu') ? Math.min(1, (f - c.abriu) / 8) : 0;
    pill = {i: '🚪', t: 'ABRIU A GELADEIRA…', c: '#FFFFFF', a: s0};
    ra = {...ra, expr: 'smile', pose: {L: [8, 0], R: [95, -95]}};
    ro = {...ro, expr: 'worried'};
    if (after('ovo')) { pill = {i: '🥚', t: 'SÓ UM OVO', c: '#FFD84D', a: c.ovo}; ra = {...ra, expr: 'shock', pose: SHOCK, dy: hop(f, c.ovo, 30)}; }
    if (after('luz')) { pill = {i: '💡', t: 'A LUZ FOI CORTADA', c: '#FF4D5A', a: c.luz}; escuro = Math.min(1, (f - c.luz) / 6);
      ra = {...ra, expr: 'shock', pose: {L: [40, -110], R: [40, -125]}}; ui = <Abs x={540} y={640} s={pop(f, c.luz) * 0.8}><LuzCortada /></Abs>; }
  }
  if (id === 's8') {
    escuro = 1; gel = 'ovo';
    pill = {i: '🤫', t: 'A MÃE FALOU BAIXINHO', c: '#FFFFFF', a: s0};
    ro = {...ro, expr: 'sad', pose: CROSS}; ra = {...ra, expr: 'worried', pose: POSES.down};
    focus = 'ro';
    if (after('claudio')) { pill = {i: '😔', t: '"O DINHEIRO NÃO DEU"', c: '#FF4D5A', a: c.claudio};
      tag = <Abs x={540} y={700} s={pop(f, c.claudio)}><Balao txt="O CLÁUDIO DISSE QUE NÃO DEU…" s={42} /></Abs>; }
  }
  if (id === 's9') {
    place = 'garagem'; ro.show = false;
    pill = {i: '🏠', t: 'NA GARAGEM DO CLÁUDIO…', c: '#FFFFFF', a: s0};
    ra = {...ra, x: 170, y: 1620, s: 0.6, expr: 'worried', pose: POSES.down, look: 0.6};
    cl = {...cl, show: true, x: 840, y: 1620, s: 0.6, expr: 'smug', pose: POSES.hips};
    focus = 'ra';
    if (after('carro')) { pill = {i: '🚗', t: 'UM CARRO ZERO!', c: '#FF4D5A', a: c.carro}; ra = {...ra, expr: 'shock', pose: SHOCK, dy: hop(f, c.carro, 30)}; }
  }
  // ---- o Bento entra na cozinha (luz de volta) ----
  if (['s10', 's11', 's12', 's13', 's18'].includes(id)) {
    b.show = true; ro = {...ro, x: 300}; abre = 0; gel = 'fechada'; focus = 'b';
  }
  if (id === 's10') {
    pill = {i: '✋', t: 'CALMA, QUE O BENTO CONTA', c: '#FFD84D', a: s0};
    const wk = Math.min(1, (f - s0) / 18);
    b = {...b, x: interpolate(wk, [0, 1], [-150, 560], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - s0) / 9 : null, pose: wk < 1 ? POSES.walk : {L: [8, 0], R: [95, -95]}, expr: 'smile'};
    ra = {...ra, expr: 'worried', pose: POSES.shrug}; ro = {...ro, expr: 'sad'};
  }
  if (id === 's11') {
    pill = {i: '🚨', t: 'DESVIAR DINHEIRO DE IDOSO', c: '#FF4D5A', a: s0};
    b = {...b, x: 560, pose: POINT, expr: 'angry'};
    ra = {...ra, expr: 'worried'}; ro = {...ro, expr: 'worried'};
  }
  if (id === 's12') {
    pill = {i: '⚖️', t: 'ESTATUTO DA PESSOA IDOSA', c: '#FFD84D', a: s0};
    b = {...b, x: 560, pose: POINT, expr: 'smug'};
    ra = {...ra, expr: 'neutral'}; ro = {...ro, expr: 'worried'};
    const hi = after('anos') ? 2 : 1;
    const cw = x.data.words.find((w) => w.w.toLowerCase().startsWith('crime'));
    const ca = Math.max(s0, cw ? Math.round(cw.s * FPS) + 40 : s0);
    if (f >= ca) ui = <Abs x={540} y={640} s={pop(f, ca) * 0.85}><Papel title="ESTATUTO · ART. 102" lines={['DESVIAR BENS DE IDOSO', 'É CRIME', after('anos') ? '1 A 4 ANOS DE RECLUSÃO' : '']} hi={hi} color="#6b4024" /></Abs>;
    if (after('anos')) pill = {i: '⛓️', t: '1 A 4 ANOS DE RECLUSÃO', c: '#FF4D5A', a: c.anos};
  }
  if (id === 's13') {
    pill = {i: '👨‍👩‍👦', t: 'NÃO ADIANTA SER FILHO', c: '#FF4D5A', a: s0};
    b = {...b, x: 560, pose: {L: [8, 0], R: [150, 15]}, expr: 'angry'};
    ra.show = false; cl = {...cl, show: true, x: 820, expr: 'shock', pose: SHOCK, dy: hop(f, s0 + 2, 26)};
    ro = {...ro, expr: 'worried'};
    ui = <Abs x={540} y={640} s={pop(f, s0) * 0.85}><Papel title="ESTATUTO · ART. 95" lines={['É FILHO? É IRMÃO?', 'NÃO LIVRA NINGUÉM', after('familia') ? 'RESPONDE DO MESMO JEITO' : '']} hi={after('familia') ? 2 : 1} color="#E0443A" /></Abs>;
    if (after('familia')) pill = {i: '🚫', t: 'FAMÍLIA NÃO LIVRA NINGUÉM', c: '#FF4D5A', a: c.familia};
  }
  if (id === 's14') {
    place = 'cartorio';
    pill = {i: '✅', t: 'ENTÃO, FAZ ASSIM:', c: '#5DFF8A', a: s0};
    extra = <Person P={TABELIAO} x={240} y={1500} s={0.56} t={t} expr="smile" look={0.6} pose={POSES.down} />;
    b = {...b, show: true, x: 600, y: 1600, s: 0.6, pose: POINT, expr: 'smile'};
    ra.show = false; ro = {...ro, x: 860, y: 1600, s: 0.54, expr: 'neutral', look: -0.6};
    focus = 'b';
    if (after('cartorio')) { pill = {i: '📜', t: '1. CANCELA A PROCURAÇÃO', c: '#5DFF8A', a: c.cartorio};
      ui = <Abs x={540} y={640} s={pop(f, c.cartorio) * 0.8}><Procuracao cancel={after('cancela') ? Math.min(1, (f - c.cancela) / 5) : 0} /></Abs>; }
    if (after('cancela')) ro = {...ro, expr: 'happy'};
  }
  if (id === 's15') {
    place = 'banco';
    pill = {i: '🏦', t: '2. CONTA SÓ DA MÃE', c: '#5DFF8A', a: s0};
    extra = <Person P={BANCARIO} x={240} y={1500} s={0.56} t={t} expr="smile" look={0.6} pose={{L: [8, 0], R: [70, -20]}} />;
    b = {...b, show: true, x: 600, y: 1600, s: 0.6, pose: POINT, expr: 'smile'};
    ra.show = false; ro = {...ro, x: 860, y: 1600, s: 0.54, expr: 'smile', look: -0.6, pose: HOLD, holdR: <CartaoMao />};
    focus = 'ro';
    ui = <Abs x={540} y={640} s={pop(f, s0) * 0.8}><ContaMae k={after('acesso') ? Math.min(1, (f - c.acesso) / 5) : 0} /></Abs>;
    if (after('acesso')) pill = {i: '🔒', t: 'SÓ ELA TEM ACESSO', c: '#5DFF8A', a: c.acesso};
  }
  if (id === 's16') {
    place = 'delegacia';
    pill = {i: '📢', t: '3. DENUNCIA', c: '#FFD84D', a: s0};
    b = {...b, show: true, x: 330, y: 1620, s: 0.6, pose: POINT, expr: 'angry'};
    ro.show = false; ra = {...ra, x: 790, y: 1620, s: 0.6, expr: 'neutral', pose: PHONE, holdR: <CelMao />, look: -0.5};
    focus = 'ra';
    const n = after('disque') ? Math.min(3, 1 + Math.floor((f - c.disque) / 5)) : 0;
    ui = <Abs x={540} y={640} s={pop(f, s0) * 0.72}><Disque n={n} t={t} /></Abs>;
    if (after('disque')) pill = {i: '📞', t: 'DISQUE 100', c: '#FFD84D', a: c.disque};
    if (after('delegacia')) pill = {i: '🚓', t: 'OU DELEGACIA DO IDOSO', c: '#6FB8FF', a: c.delegacia};
  }
  if (id === 's17') {
    pill = {i: '🗓️', t: 'TUDO ISSO NUMA SEMANA', c: '#5DFF8A', a: s0};
    stamp = big('1 SEMANA', s0, '#2c9877');
    gel = 'fechada'; abre = 0;
    ra = {...ra, expr: 'happy', pose: POSES.hips}; ro = {...ro, expr: 'smile'};
    if (f >= s0 + 40 && !after('geladeira')) ui = <Abs x={540} y={640} s={pop(f, s0 + 40) * 0.72}><R.Checklist items={['PROCURAÇÃO ✗', 'CONTA DA MÃE', 'DENÚNCIA']} n={3} /></Abs>;
    if (after('geladeira')) { gel = 'cheia'; abre = Math.min(1, (f - c.geladeira) / 8); pill = {i: '🥰', t: 'GELADEIRA CHEIA DE NOVO', c: '#5DFF8A', a: c.geladeira};
      ro = {...ro, expr: 'happy', pose: {L: [135, -45], R: [135, -45]}, dy: Math.abs(Math.sin(t * 7)) * 10}; focus = 'ro'; }
  }
  if (id === 's18') {
    pill = {i: '📲', t: 'MANDA PRA QUEM CUIDA DOS PAIS', c: '#FFFFFF', a: s0};
    gel = 'cheia'; abre = 0;
    b = {...b, x: 560, pose: after('segue') ? {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25]} : POSES.pointDown, expr: 'smile'};
    ra = {...ra, expr: 'smile', pose: POSES.hips}; ro = {...ro, expr: 'happy'};
    ui = <>
      <Abs x={540} y={after('segue') ? 560 : 660} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={220} /></Abs>
      {after('segue') && <Abs x={540} y={790} s={pop(f, c.segue)}><P.FollowBtn w={440} done={f >= c.segue + 12} /></Abs>}
    </>;
    if (after('segue')) pill = {i: '⭐', t: 'SEGUE O BENTO CONTAÊ', c: '#FFD84D', a: c.segue};
  }
  if (id === 's19') {
    gel = 'cheia'; abre = 0;
    pill = {i: '📆', t: 'NO MÊS SEGUINTE…', c: '#FFFFFF', a: s0};
    ro = {...ro, expr: 'surprised', pose: PHONE, holdR: <CelMao buzz t={t} />}; ra = {...ra, expr: 'neutral'};
    focus = 'ro';
    ui = <Abs x={540} y={640} s={pop(f, s0 + 3) * 0.66}><Chamada t={t} /></Abs>;
    if (after('empresta')) { pill = {i: '💳', t: '"ME EMPRESTA O CARTÃO?"', c: '#FF4D5A', a: c.empresta};
      ui = null; tag = <Abs x={540} y={660} s={pop(f, c.empresta)}><Balao txt="ME EMPRESTA O CARTÃO? 🙏" col="#E0443A" s={44} /></Abs>;
      ra = {...ra, expr: 'shock', pose: SHOCK, dy: hop(f, c.empresta, 30)}; ro = {...ro, expr: 'worried'}; focus = 'ra'; }
  }

  const fp = focus === 'b' ? b : focus === 'ro' ? ro : focus === 'cl' ? cl : ra;
  const faceX = fp.x;
  const faceY = fp.y - fp.dy - fp.s * 740;
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  const cam = camera(f, shots, sc?.punch ?? [], {x: faceX, y: faceY}, 1.1);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const bg = place === 'escritorio' ? <Escritorio t={t} /> : place === 'casa' ? <Casa t={t} /> : place === 'natal' ? <Casa t={t} noite />
    : place === 'sala' ? <Sala t={t} /> : place === 'garagem' ? <Garagem t={t} /> : place === 'cartorio' ? <Balcao kind="cartorio" t={t} />
    : place === 'banco' ? <Balcao kind="banco" t={t} /> : place === 'delegacia' ? <Delegacia t={t} /> : <Cozinha t={t} gel={gel} abre={abre} />;
  const draw = (P_: any, w: Who, talk = 0) => w.show &&
    <Person P={P_} x={w.x} y={w.y - w.dy} s={w.s} t={t} expr={w.expr} pose={w.pose} look={w.look} walk={w.walk ?? null} holdR={w.holdR ?? undefined} talk={talk} />;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: cam.transform, transformOrigin: cam.transformOrigin}}>
        {bg}
        <Svg>
          {extra}
        </Svg>
        {(place === 'cartorio' || place === 'banco') && <BalcaoFrente kind={place} />}
        <Svg>
          {draw(ROSA, ro)}
          {draw(CLAUDIO, cl)}
          {draw(BENTO, b, focus === 'b' && speaking && id !== 's10' ? 0.85 : 0)}
          {draw(RAFAEL, ra)}
        </Svg>
        {escuro > 0 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 20% 55%, rgba(10,14,40,${0.35 * escuro}) 0%, rgba(5,6,20,${0.62 * escuro}) 70%)`}} />}
      </div>
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,248,230,${flash})`}} />}
      {ui}
      {tag}
      {stamp}
      <Pilula icon={pill.i} txt={pill.t} col={pill.c} age={pill.a === 0 && f < 6 ? 6 : f - pill.a} />
    </>
  );
};
