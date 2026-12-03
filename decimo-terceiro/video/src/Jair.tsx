import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, JAIR, TONHAO, CIDA, BETO, LIMA, NEIDE, JUCA, GOLPISTA, LOTERICO, BANCARIO, BENTO, POSES, Pose, Spec} from './Person';
import {Ctx} from './Scenes';
import {Tx} from './pixprops';
import * as P from './props';
import * as R from './props3';
import {Papel} from './lprops';
import {DiaStamp, Folha} from './mprops';
import {Bilhete, Bolas, Valor, Chat, Divide, Metade, Imposto, Saldo, TaxaFalsa, NaoPede, Jornal, Resumo, ListaBolao} from './jprops';
import {camera, cutFlash} from './camera';
import {em as emW} from './fit';

/* Vídeo longo 16:9 "Ganhou R$ 1 bilhão na Mega da Virada" — cada frase vira cena.
   Cenários: portaria (dia / noite de 31/12), lotérica, sala do Jair (normal / "pensamento ruim"), casa, agência,
   sala do golpista (tela dividida) e almoço de domingo. O Dr. Bento entra na história.
   Câmera viva só na cena (troca de plano a cada ~1,5 s alternando o rosto em foco); cartões e textos fixos e retos. */
export const INK = '#262321';
const FPS = 30;
export const FY = 1010;
export const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
export const ease = (k: number) => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
export const pop = (f: number, at: number) => (f < at ? 0 : 0.4 + 0.6 * ease(Math.min(1, (f - at) / 6)));
export const hop = (f: number, at: number, h = 30) => (f >= at && f < at + 10 ? Math.sin(Math.PI * (f - at) / 10) * h : 0);
export const Abs: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) =>
  s <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`,
    filter: 'drop-shadow(0 10px 0 rgba(0,0,0,0.3))'}}>{children}</div>;
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;
export const Bg: React.FC<{children: React.ReactNode}> = ({children}) =>
  <svg width={2120} height={1080} viewBox="-100 0 2120 1080" style={{position: 'absolute', left: -100, top: 0}}>{children}</svg>;
export const Floor: React.FC<{y: number; a: string; b: string}> = ({y, a, b}) => <>
  <rect x={-100} y={y} width={2120} height={1080 - y + 20} fill={a} />
  {W(14, (i) => W(4, (j) => <rect key={`${i}-${j}`} x={-100 + i * 160} y={y + j * 70} width={160} height={70} fill={(i + j) % 2 ? b : a} />))}
</>;

/* ---------------- PORTARIA DO PRÉDIO ---------------- */
export const Portaria: React.FC<{t: number; noite?: boolean}> = ({t, noite}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={860} fill={noite ? '#C9B48E' : '#EADBB8'} />
    {W(12, (i) => <path key={i} d={`M${-100 + i * 180} 0 V860`} stroke={noite ? '#BBA57E' : '#DCCBA4'} strokeWidth={10} />)}
    {/* porta de vidro para a rua */}
    <g stroke={INK} strokeWidth={10}>
      <rect x={120} y={140} width={560} height={720} fill={noite ? '#1B2142' : '#9ED4F0'} />
      {noite ? W(14, (i) => <circle key={i} cx={150 + r(i) * 500} cy={170 + r(i + 4) * 260} r={4} fill="#FFF6C9" strokeWidth={0} opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)
        : W(3, (i) => <ellipse key={i} cx={150 + ((t * 25 + i * 190) % 540)} cy={210 + i * 50} rx={70} ry={24} fill="#fff" strokeWidth={0} />)}
      <rect x={140} y={560} width={520} height={300} fill={noite ? '#2A3050' : '#B9D6B0'} strokeWidth={0} />
      {W(4, (i) => <rect key={`p${i}`} x={160 + i * 130} y={440 + (i % 2) * 40} width={100} height={420 - (i % 2) * 40} fill={noite ? '#3A4060' : '#C9D6DC'} strokeWidth={4} />)}
      <path d="M400 140 V860" />
      <rect x={380} y={480} width={14} height={90} rx={6} fill="#C8D0D8" /><rect x={406} y={480} width={14} height={90} rx={6} fill="#C8D0D8" />
    </g>
    {/* caixas de correio e elevador */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={760} y={220} width={360} height={260} fill="#B0BCC6" />
      {W(12, (i) => <rect key={i} x={776 + (i % 4) * 86} y={236 + Math.floor(i / 4) * 80} width={74} height={64} fill="#D0D8E0" strokeWidth={4} />)}
      <rect x={1500} y={180} width={360} height={680} fill="#C8D0D8" />
      <path d="M1680 180 V860" strokeWidth={6} />
      <rect x={1590} y={110} width={180} height={56} rx={10} fill="#2A2A30" />
    </g>
    <Tx x={1680} y={150} s={34} fill="#FF7A3A">{noite ? '🎄 31' : '▲ 3'}</Tx>
    {/* quadro de avisos */}
    <g stroke={INK} strokeWidth={7}>
      <rect x={1180} y={240} width={260} height={220} fill="#C08A54" />
      <rect x={1200} y={262} width={100} height={80} fill="#FFFDF5" strokeWidth={4} /><rect x={1320} y={262} width={100} height={110} fill="#FFE07A" strokeWidth={4} />
      <rect x={1210} y={360} width={110} height={80} fill="#BFE0E8" strokeWidth={4} />
    </g>
    {noite && <>
      <path d="M-100 40 Q960 140 2020 40" stroke="#2c9877" strokeWidth={22} fill="none" />
      {W(22, (i) => { const k = (i + 0.5) / 22; return <circle key={i} cx={-100 + 2120 * k} cy={40 + 200 * k * (1 - k) + 14} r={12}
        fill={['#E0443A', '#FFD84D', '#6FB8FF', '#5DFF8A'][i % 4]} opacity={0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)} style={{filter: 'drop-shadow(0 0 8px #FFD84D)'}} />; })}
      <g stroke={INK} strokeWidth={7}><path d="M1950 860 L1880 860 L1915 560 Z" fill="#2c9877" /><path d="M1800 860 L2030 860 L1915 640 Z" fill="#2c9877" /></g>
      <text x={1915} y={590} fontSize={60} textAnchor="middle">⭐</text>
    </>}
    {/* balcão da portaria */}
    <rect x={-100} y={840} width={2120} height={24} fill="#8A5A2E" />
    <Floor y={864} a={noite ? '#8E7A5A' : '#B8A07A'} b={noite ? '#9A8664' : '#C6AE88'} />
  </Bg>
);
/* ---------------- LOTÉRICA ---------------- */
export const Loterica: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={860} fill="#1E66C8" />
    <rect x={-100} y={0} width={2120} height={120} fill="#F2B040" stroke={INK} strokeWidth={8} />
    <Tx x={960} y={88} s={64} fill="#1E3A8A">🍀 LOTÉRICA DA ESQUINA 🍀</Tx>
    {[['MEGA DA VIRADA', 'R$ 1 BILHÃO', '#209869'], ['BOLÃO', 'FAÇA O SEU', '#E0662A'], ['ÚLTIMO DIA', 'ATÉ 22H', '#E0443A']].map(([a, b, c], i) => (
      <g key={a} transform={`translate(${-20 + i * 700} 170)`} stroke={INK} strokeWidth={8}>
        <rect width={560} height={300} rx={20} fill={c} />
        <Tx x={280} y={110} s={52} fill="#fff">{a}</Tx>
        <Tx x={280} y={220} s={i ? 64 : 74} fill="#FFE07A">{b}</Tx>
      </g>
    ))}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-100} y={560} width={2120} height={40} fill="#C8D0D8" />
      <rect x={1440} y={470} width={200} height={90} rx={10} fill="#2A2A30" /><rect x={1456} y={484} width={168} height={60} fill="#5DFF8A" strokeWidth={0} />
    </g>
    <circle cx={260} cy={520} r={44} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    <path d={`M260 520 L${260 + Math.sin(t * 3) * 32} ${520 - Math.cos(t * 3) * 32}`} stroke={INK} strokeWidth={5} />
    <Floor y={860} a="#D2DAE0" b="#BCC4CC" />
  </Bg>
);
const LotericaFrente: React.FC = () => (
  <Svg><g stroke={INK} strokeWidth={9}>
    <rect x={900} y={700} width={1100} height={50} fill="#8C949C" />
    <rect x={920} y={750} width={1060} height={330} fill="#B0BCC6" />
    <rect x={980} y={800} width={940} height={90} rx={10} fill="#1E66C8" strokeWidth={6} />
  </g><Tx x={1450} y={862} s={46} fill="#FFE07A">APOSTAS · BOLÕES</Tx></Svg>
);
/* ---------------- SALA DO JAIR ---------------- */
export const Sala: React.FC<{t: number; dark?: boolean; tv?: number}> = ({t, dark, tv = 0}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={860} fill={dark ? '#4A3A6A' : '#B9D6B0'} />
    {W(14, (i) => <path key={i} d={`M${-100 + i * 160} 0 V860`} stroke={dark ? '#42345E' : '#A8C69E'} strokeWidth={16} />)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={1240} y={140} width={520} height={400} fill={dark ? '#1B2142' : '#9ED4F0'} />
      <path d="M1500 140 V540 M1240 340 H1760" />
      {!dark && <circle cx={1660} cy={230} r={50} fill="#FFE07A" strokeWidth={6} />}
      {/* TV com o sorteio */}
      <rect x={60} y={300} width={500} height={320} rx={24} fill="#2A2A30" />
      <rect x={84} y={324} width={452} height={272} rx={10} fill={dark ? '#3A2A50' : '#1E3A2A'} />
      <rect x={200} y={620} width={220} height={30} fill="#2A2A30" /><rect x={20} y={650} width={580} height={210} fill="#8A5A2E" />
      {W(3, (i) => <rect key={i} x={50 + i * 190} y={680} width={170} height={150} rx={8} fill="#A8703F" strokeWidth={5} />)}
      {/* quadro + relógio */}
      <rect x={720} y={180} width={300} height={200} fill="#FFFDF5" /><rect x={740} y={200} width={260} height={160} fill="#F2B040" strokeWidth={4} />
      <circle cx={1120} cy={260} r={60} fill="#FFFDF5" />
      <path d={`M1120 260 L${1120 + Math.sin(t * 2) * 42} ${260 - Math.cos(t * 2) * 42}`} strokeWidth={6} />
    </g>
    {W(Math.min(6, tv), (i) => <g key={i}><circle cx={140 + i * 68} cy={460} r={28} fill="#FFFDF5" stroke={INK} strokeWidth={4} /></g>)}
    {tv === 0 && <Tx x={310} y={470} s={46} fill="#5DFF8A">MEGA 🍀</Tx>}
    <Floor y={860} a={dark ? '#4A2A3A' : '#8A5A2E'} b={dark ? '#3A2030' : '#7A4A22'} />
    <ellipse cx={960} cy={980} rx={760} ry={90} fill={dark ? '#5A2A4A' : '#E8B94A'} stroke={INK} strokeWidth={8} />
  </Bg>
);
export const Sofa: React.FC<{dark?: boolean}> = ({dark}) => (
  <Svg><g stroke={INK} strokeWidth={10}>
    <rect x={640} y={760} width={760} height={140} rx={40} fill={dark ? '#5A1A30' : '#8E2A22'} />
    <rect x={600} y={700} width={110} height={260} rx={40} fill={dark ? '#6A2038' : '#A8392E'} />
    <rect x={1330} y={700} width={110} height={260} rx={40} fill={dark ? '#6A2038' : '#A8392E'} />
    <rect x={660} y={880} width={720} height={80} rx={20} fill={dark ? '#6A2038' : '#A8392E'} />
  </g></Svg>
);
/* ---------------- CASA (cozinha/copa do Jair e da Neide) ---------------- */
export const Casa: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={860} fill="#F2E3C0" />
    {W(23, (i) => W(3, (j) => <rect key={`${i}-${j}`} x={-100 + i * 92} y={600 + j * 88} width={92} height={88} fill={(i + j) % 2 ? '#DCEFE6' : '#FFFDF5'} stroke="#C8D8CE" strokeWidth={3} />))}
    <g stroke={INK} strokeWidth={9}>
      <rect x={760} y={150} width={420} height={330} fill="#9ED4F0" /><path d="M970 150 V480 M760 315 H1180" />
      <path d="M740 130 h460 v80 q-115 40 -230 0 q-115 40 -230 0 Z" fill="#E0662A" />
      <rect x={-60} y={180} width={300} height={680} rx={24} fill="#F4F6F8" /><path d="M-60 420 H240" /><rect x={200} y={260} width={16} height={110} rx={6} fill="#B0BCC6" />
      <rect x={1380} y={560} width={720} height={40} fill="#B0BCC6" /><rect x={1400} y={600} width={680} height={260} fill="#E8D7B0" />
      {W(3, (i) => <rect key={i} x={1420 + i * 220} y={620} width={200} height={220} rx={10} fill="#F2E3C0" strokeWidth={6} />)}
      <rect x={1450} y={240} width={520} height={200} fill="#C08A54" />
      {W(5, (i) => <rect key={`v${i}`} x={1480 + i * 95} y={300 - (i % 2) * 20} width={60} height={120 + (i % 2) * 20} rx={10} fill={['#E0443A', '#2c9877', '#F2B040', '#6FB8FF', '#E36A8E'][i]} strokeWidth={5} />)}
    </g>
    <path d="M960 0 V90" stroke={INK} strokeWidth={5} /><circle cx={960} cy={110} r={24} fill="#FFF6C9" stroke={INK} strokeWidth={5} />
    <Floor y={860} a="#C0392B" b="#A8302A" />
  </Bg>
);
/* ---------------- AGÊNCIA ---------------- */
export const Agencia: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={860} fill="#E6EEF6" />
    <rect x={-100} y={90} width={2120} height={110} fill="#1E66C8" stroke={INK} strokeWidth={8} />
    <Tx x={960} y={170} s={64} fill="#FFFFFF">🏦 AGÊNCIA BANCÁRIA · PRÊMIOS</Tx>
    <g stroke={INK} strokeWidth={8}>
      <rect x={60} y={260} width={420} height={240} rx={14} fill="#2A2A30" />
      <rect x={1500} y={280} width={420} height={420} rx={14} fill="#BFE0E8" />
      <rect x={1560} y={340} width={300} height={180} fill="#2A2A30" /><rect x={1576} y={356} width={268} height={148} fill="#6FB8FF" strokeWidth={0} />
      <rect x={1620} y={560} width={180} height={110} rx={10} fill="#8C949C" />
    </g>
    <Tx x={270} y={340} s={36} fill="#FFD84D">SENHA</Tx>
    <Tx x={270} y={450} s={100} fill="#5DFF8A">{`P${String(10 + (Math.floor(t / 3) % 20)).padStart(3, '0')}`}</Tx>
    <g stroke={INK} strokeWidth={6}>{W(3, (i) => <g key={i}><rect x={620 + i * 260} y={280} width={220} height={300} rx={12} fill="#F4F6F8" /><Tx x={730 + i * 260} y={340} s={30} fill="#1E3A8A">{`CAIXA ${i + 1}`}</Tx></g>)}</g>
    <Floor y={860} a="#D2DAE0" b="#BCC4CC" />
  </Bg>
);
export const AgenciaFrente: React.FC = () => (
  <Svg><g stroke={INK} strokeWidth={9}>
    <rect x={560} y={680} width={820} height={44} fill="#8C949C" /><rect x={580} y={724} width={780} height={360} fill="#B0BCC6" />
  </g></Svg>
);
/* ---------------- SALA DO GOLPISTA ---------------- */
export const Golpe: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={1080} fill="#1A1420" />
    {W(10, (i) => <rect key={i} x={-60 + i * 210} y={120 + (i % 3) * 60} width={170} height={110} rx={10} fill="#2A2A36" stroke="#000" strokeWidth={5} />)}
    {W(10, (i) => <rect key={`s${i}`} x={-48 + i * 210} y={132 + (i % 3) * 60} width={146} height={86} fill={Math.floor(t * 4 + i) % 3 ? '#3A6A9A' : '#E0443A'} opacity={0.6} />)}
    <path d="M960 0 V300" stroke="#000" strokeWidth={5} /><circle cx={960} cy={320} r={26} fill="#FFE07A" style={{filter: 'drop-shadow(0 0 40px #FFE07A)'}} />
    <path d="M934 330 L600 1080 H1320 L986 330 Z" fill="#FFE07A" opacity={0.08} />
    <rect x={200} y={800} width={1520} height={60} fill="#3A2A20" stroke="#000" strokeWidth={8} />
    {W(6, (i) => <g key={`c${i}`} transform={`translate(${300 + i * 240} 760)`}><rect x={-30} y={-26} width={60} height={50} rx={8} fill="#2A2A30" stroke="#000" strokeWidth={4} />
      <rect x={-22} y={-18} width={44} height={34} fill={i % 2 ? '#5DFF8A' : '#6FB8FF'} /></g>)}
  </Bg>
);
/* ---------------- ALMOÇO DE DOMINGO (quintal) ---------------- */
const Almoco: React.FC<{t: number}> = ({t}) => (
  <Bg>
    <rect x={-100} y={0} width={2120} height={760} fill="#9ED4F0" />
    <circle cx={1750} cy={150} r={80} fill="#FFE07A" stroke={INK} strokeWidth={8} />
    {W(3, (i) => <ellipse key={i} cx={((t * 20 + i * 700) % 2300) - 200} cy={140 + i * 50} rx={130} ry={44} fill="#fff" />)}
    <g stroke={INK} strokeWidth={9}>
      <rect x={-100} y={300} width={1000} height={560} fill="#F2D9A8" />
      <path d="M-140 320 L400 120 L940 320 Z" fill="#C0392B" />
      <rect x={140} y={480} width={220} height={380} fill="#8A5A2E" />
      <rect x={520} y={480} width={260} height={200} fill="#BFE0E8" /><path d="M650 480 v200 M520 580 h260" strokeWidth={6} />
      {/* churrasqueira */}
      <rect x={1500} y={420} width={300} height={440} fill="#C0392B" /><rect x={1460} y={380} width={380} height={60} fill="#8A3A1A" />
      <rect x={1560} y={520} width={180} height={120} fill="#2A2A30" />
    </g>
    {W(5, (i) => { const k = (t * 0.8 + i / 5) % 1; return <circle key={i} cx={1650 + Math.sin(t * 2 + i) * 20} cy={360 - k * 260} r={22 + k * 30} fill="#D8DEE4" opacity={0.6 * (1 - k)} />; })}
    {W(16, (i) => <path key={i} d={`M${-100 + i * 135} 760 l40 -70 l40 70`} fill="#5BAA4E" stroke={INK} strokeWidth={5} />)}
    <rect x={-100} y={760} width={2120} height={340} fill="#7CC36B" />
    <rect x={-100} y={860} width={2120} height={240} fill="#C9A26A" />
  </Bg>
);
const MesaAlmoco: React.FC = () => (
  <Svg><g stroke={INK} strokeWidth={9}>
    <rect x={240} y={800} width={760} height={40} fill="#C08A54" /><rect x={260} y={840} width={720} height={200} fill="#E8D7B0" />
    {W(3, (i) => <ellipse key={i} cx={380 + i * 240} cy={796} rx={70} ry={16} fill="#FFFDF5" />)}
    <ellipse cx={620} cy={786} rx={110} ry={30} fill="#8A3A1A" />
  </g></Svg>
);

/* ---------------- peças de mão e balões ---------------- */
export const CelMao: React.FC<{buzz?: boolean; t?: number}> = ({buzz, t = 0}) => (
  <g transform={`translate(${buzz ? Math.sin(t * 60) * 5 : -6} -70)`}>
    <rect x={-38} y={-60} width={76} height={130} rx={14} fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <rect x={-28} y={-48} width={56} height={100} rx={6} fill="#5DFF8A" />
  </g>
);
export const BilMao: React.FC = () => (
  <g transform="translate(0 -80)"><rect x={-70} y={-44} width={140} height={88} rx={8} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    <rect x={-70} y={-44} width={140} height={24} rx={8} fill="#209869" stroke={INK} strokeWidth={6} />
    {W(6, (i) => <circle key={i} cx={-50 + i * 20} cy={10} r={7} fill="#E8F6EE" stroke="#209869" strokeWidth={3} />)}</g>
);
export const NotaMao: React.FC = () => (
  <g transform="translate(0 -70)"><rect x={-66} y={-34} width={132} height={68} rx={8} fill="#7CC36B" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={0} r={20} fill="#A8DC98" stroke={INK} strokeWidth={4} /><text x={0} y={10} fontSize={28} textAnchor="middle" fontWeight={900}>$</text></g>
);
export const PapelMao: React.FC = () => (
  <g transform="translate(0 -90)"><rect x={-56} y={-72} width={112} height={144} rx={8} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    {W(5, (i) => <rect key={i} x={-40} y={-50 + i * 22} width={i === 4 ? 50 : 80} height={8} rx={4} fill="#C8C0B0" />)}</g>
);
export const Balao: React.FC<{txt: string; col?: string; s?: number}> = ({txt, col = '#1E120B', s = 48}) => (
  <div style={{background: '#fff', border: '8px solid #1E120B', borderRadius: 30, padding: '8px 26px', font: `900 ${s}px InterD`, color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
export const Tag: React.FC<{txt: string; col?: string}> = ({txt, col = '#FFD84D'}) => (
  <div style={{background: 'rgba(20,10,30,0.86)', border: `5px solid ${col}`, borderRadius: 40, padding: '6px 20px', font: '900 34px InterD', color: col, whiteSpace: 'nowrap'}}>{txt}</div>
);
export const PilulaH: React.FC<{icon: string; txt: string; col: string; age: number}> = ({icon, txt, col, age}) => {
  const k = Math.min(1, Math.max(0, age) / 6); const sc = 0.4 + 0.6 * ease(k);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 78, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${sc})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(20,10,30,0.84)', border: `6px solid ${col}`, borderRadius: 60,
        padding: '10px 34px', font: `900 ${Math.min(60, 1100 / emW(txt))}px InterD`, color: col, whiteSpace: 'nowrap'}}><span>{icon}</span>{txt}</div>
    </div>
  );
};

type Who = {show: boolean; x: number; y: number; s: number; expr: any; pose: Pose; hold?: React.ReactNode; walk?: number | null; dy: number; look: number; tag?: React.ReactNode};
export const SHOCK: Pose = {L: [110, -40], R: [110, -40]};
export const HOLD: Pose = {L: [8, 0], R: [40, -110]};
export const PHONE: Pose = {L: [8, 0], R: [40, -125]};
export const POINT: Pose = {L: [8, 0], R: [150, 15]};
export const POINTL: Pose = {L: [150, 15], R: [8, 0]};
export const CROSS: Pose = {L: [20, -110], R: [20, -110]};
export const CHEER: Pose = {L: [165, 20], R: [165, 20]};
export const WAVE = (t: number): Pose => ({L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25 + Math.sin(t * 9) * 10]});
type Place = 'portaria' | 'portaria_n' | 'loterica' | 'sala' | 'sala_d' | 'casa' | 'agencia' | 'golpe' | 'almoco';
type Pill = {i: string; t: string; c: string; a: number};
export const CX = 1530, CY = 450;  /* lugar dos cartões (lado direito) */

export const STORY_IDS = ['h1', 'h2', 'h3', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'c1', 'c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9',
  'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'g1', 'g2', 'g3', 'g4', 'g5', 'i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'j1', 'j2', 'j3', 'j4', 'j5', 'j6', 'k1', 'k2', 'l1', 'm1', 'm2', 'm3'];

export const JairStory: React.FC<{x: Ctx}> = ({x}) => {
  const {f, t, s0, c, end} = x;
  const sc = x.data.scenes.find((s) => Math.round(s.start * FPS) === s0);
  const id = sc?.id ?? 'h1';
  const place: Place = ((sc as any)?.bg?.[0]?.kind ?? 'portaria') as Place;
  const after = (k: string) => c[k] !== undefined && f >= c[k];
  const nOf = (ks: string[]) => ks.filter((k) => after(k)).length;
  const mk = (xx: number, s = 0.62): Who => ({show: false, x: xx, y: FY, s, expr: 'neutral', pose: POSES.down, dy: 0, look: 0, walk: null});
  const C: Record<string, Who> = {
    jair: mk(760), tonhao: mk(380), cida: mk(1150), beto: mk(1400), lima: mk(1650), neide: mk(1150), juca: mk(1400),
    golp: mk(1650), bento: mk(1250), atend: mk(1450, 0.58),
  };
  const on = (k: string, o: Partial<Who> = {}) => { C[k] = {...C[k], show: true, ...o}; };
  let ui: React.ReactNode = null, mid: React.ReactNode = null, stamp: React.ReactNode = null, tags: React.ReactNode = null;
  let pill: Pill = {i: '💰', t: 'O PORTEIRO GANHOU R$ 1 BILHÃO', c: '#5DFF8A', a: 0};
  let focus: string[] = ['jair'];
  let tv = 0, split = false;
  const big = (txt: string, at: number, col?: string, y = 330) => f >= at && f < at + 40 ? <Abs x={960} y={y}><DiaStamp txt={txt} k={Math.min(1, (f - at) / 5)} col={col} /></Abs> : null;
  const card = (node: React.ReactNode, at = s0, s = 0.8, xx = CX, yy = CY) => <Abs x={xx} y={yy} s={pop(f, at) * s * 1.22}>{node}</Abs>;
  const walkIn = (k: string, from: number, to: number, at: number, dur = 20) => {
    const wk = Math.min(1, Math.max(0, (f - at) / dur));
    C[k] = {...C[k], show: f >= at, x: interpolate(wk, [0, 1], [from, to], {easing: Easing.out(Easing.quad)}), walk: wk < 1 ? (f - at) / 9 : null, pose: wk < 1 ? POSES.walk : C[k].pose};
  };
  const workers5 = (y = FY) => { on('jair', {x: 330}); on('tonhao', {x: 650, y}); on('cida', {x: 960, y}); on('beto', {x: 1270, y}); on('lima', {x: 1590, y}); };

  switch (id) {
    case 'h1': {
      on('jair', {x: 700, expr: after('trinta') ? 'worried' : 'shock', pose: HOLD, hold: <BilMao />, dy: hop(f, 2, 30) + hop(f, c.bi, 30)});
      ui = <Abs x={CX - 120} y={CY - 20} s={0.95}><Valor v="R$ 1 BILHÃO" sub="MEGA DA VIRADA · BOLÃO" /></Abs>;
      if (after('trinta')) { pill = {i: '📆', t: '30 DIAS DEPOIS…', c: '#FF4D5A', a: c.trinta}; stamp = big('30 DIAS DEPOIS', c.trinta, '#E0443A'); }
      break;
    }
    case 'h2': case 'h3': {
      pill = {i: '⚠️', t: '4 PESSOAS QUERIAM O DINHEIRO', c: '#FF4D5A', a: s0};
      on('jair', {x: 760, expr: 'shock', pose: HOLD, hold: <BilMao />});
      const acc: [string, string, number, string][] = [['tonhao', 'COLEGA', 330, 'h2'], ['neide', 'ESPOSA', 1160, 'esposa'], ['juca', 'IRMÃO', 1430, 'irmao'], ['golp', '???', 1700, 'homem']];
      acc.forEach(([k, lab, xx, cue]) => { const a = cue === 'h2' ? s0 : c[cue]; if (id === 'h3' || f >= a) on(k, {x: xx, expr: 'angry', pose: k === 'tonhao' ? POINT : POINTL, look: k === 'tonhao' ? 0.5 : -0.5}); });
      tags = <>{acc.map(([k, lab, xx, cue]) => C[k].show && <Abs key={k} x={xx} y={420} s={id === 'h3' ? 1 : pop(f, cue === 'h2' ? s0 : c[cue])}><Tag txt={lab} col="#FF4D5A" /></Abs>)}</>;
      focus = ['jair', 'tonhao', 'neide', 'juca', 'golp'];
      if (id === 'h3') {
        pill = {i: '⚖️', t: 'QUEM TINHA RAZÃO?', c: '#FFD84D', a: s0};
        mid = <Abs x={960} y={260} s={pop(f, s0)}><R2 /></Abs>;
        if (after('fica')) pill = {i: '👀', t: 'FICA ATÉ O FINAL', c: '#FFD84D', a: c.fica};
      }
      break;
    }
    case 'b1': case 'b2': {
      workers5();
      ['jair', 'tonhao', 'cida', 'beto', 'lima'].forEach((k) => (C[k] = {...C[k], expr: 'smile'}));
      focus = ['jair', 'tonhao', 'cida', 'beto', 'lima'];
      if (id === 'b1') {
        pill = {i: '🎄', t: '31 DE DEZEMBRO, NA PORTARIA', c: '#FFFFFF', a: s0};
        stamp = big('31/12', s0, '#C0392B');
        if (after('bolao')) pill = {i: '🎟️', t: '5 FUNCIONÁRIOS FIZERAM UM BOLÃO', c: '#5DFF8A', a: c.bolao};
        if (after('dez')) { pill = {i: '💵', t: 'R$ 10 CADA UM', c: '#5DFF8A', a: c.dez}; C.jair = {...C.jair, pose: HOLD, hold: <NotaMao />}; }
      } else {
        const L: [string, string, string, string][] = [['jair', 'JAIR · PORTEIRO', 'b2', '#FFD84D'], ['tonhao', 'TONHÃO · MANUTENÇÃO', 'tonhao', '#FF9A4A'], ['cida', 'DONA CIDA · LIMPEZA', 'cida', '#5DFF8A'],
          ['beto', 'BETO · GARAGEM', 'beto', '#C89AFF'], ['lima', 'SEU LIMA · ZELADOR', 'lima', '#FFFFFF']];
        let last = L[0];
        tags = <>{L.map((l, i) => { const a = l[2] === 'b2' ? s0 : c[l[2]]; if (f < a) return null; last = l;
          return <Abs key={l[0]} x={C[l[0]].x} y={i % 2 ? 360 : 420} s={pop(f, a) * 0.82}><Tag txt={l[1]} col={l[3]} /></Abs>; })}</>;
        L.forEach((l) => { const a = l[2] === 'b2' ? s0 : c[l[2]]; if (f >= a && f < a + 20) C[l[0]] = {...C[l[0]], pose: WAVE(t), expr: 'happy'}; });
        const cur = [...L].reverse().find((l) => f >= (l[2] === 'b2' ? s0 : c[l[2]])) ?? L[0];
        pill = {i: '👷', t: cur[1], c: cur[3], a: cur[2] === 'b2' ? s0 : c[cur[2]]};
        focus = [cur[0]];
      }
      break;
    }
    case 'b3': {
      pill = {i: '😬', t: 'O TONHÃO ESTAVA SEM DINHEIRO', c: '#FF9A4A', a: s0};
      on('tonhao', {x: 520, expr: 'worried', pose: PHONE, hold: <CelMao />, look: 0.5}); on('jair', {x: 930, expr: 'neutral', look: -0.5});
      const msgs = [{de: 'TONHÃO', txt: 'tô sem grana hoje 😩'}, ...(after('msg') ? [{de: 'TONHÃO', txt: 'Jair, paga minha parte? 🙏'}, {de: 'TONHÃO', txt: 'te devolvo amanhã!'}] : [])];
      ui = card(<Chat msgs={msgs} />, s0, 0.82, CX, 520);
      if (after('msg')) pill = {i: '📱', t: '"PAGA A MINHA PARTE?"', c: '#FFD84D', a: c.msg};
      focus = ['tonhao', 'jair'];
      break;
    }
    case 'b4': {
      pill = {i: '💸', t: 'O JAIR PAGOU A PARTE DELE', c: '#5DFF8A', a: s0};
      on('tonhao', {x: 520, expr: 'happy', pose: CHEER, look: 0.5}); on('jair', {x: 930, expr: 'smile', pose: {L: [70, -20], R: [8, 0]}, look: -0.5});
      ui = card(<Folha title="BOLÃO" big="JAIR PAGOU ✓" sub="A COTA DO TONHÃO" color="#209869" ok />, s0, 0.85);
      focus = ['jair', 'tonhao'];
      break;
    }
    case 'b5': case 'b6': {
      on('atend', {x: 1450, y: 900, expr: 'smile', look: -0.6});
      on('jair', {x: 640, expr: 'smile', pose: id === 'b6' ? {L: [8, 0], R: [28, 25]} : HOLD, hold: id === 'b5' && after('reg') ? <BilMao /> : undefined, look: 0.4});
      if (id === 'b5') {
        pill = {i: '🕘', t: '9 DA NOITE, NA LOTÉRICA', c: '#FFFFFF', a: s0};
        stamp = big('21:00', s0, '#1E3A8A');
        if (after('reg')) { pill = {i: '🎟️', t: 'APOSTA REGISTRADA', c: '#5DFF8A', a: c.reg}; ui = card(<Bilhete />, c.reg, 0.95, 1130, 420); }
      } else {
        pill = {i: '👖', t: 'O BILHETE FICOU NO BOLSO DELE', c: '#FFD84D', a: s0};
        ui = card(<Bilhete />, s0, 0.8, 1130, 400);
        mid = <Abs x={760} y={560 + Math.sin(t * 8) * 10} s={pop(f, s0 + 6)}><div style={{font: '900 110px Inter', color: '#FFE11A', WebkitTextStroke: '14px #1A0E06', paintOrder: 'stroke fill'}}>⬇</div></Abs>;
      }
      focus = ['jair', 'atend'];
      break;
    }
    case 'c1': case 'c2': case 'c3': case 'c4': {
      on('jair', {x: 1020, y: 930, expr: 'neutral', pose: HOLD, hold: <BilMao />});
      if (id === 'c1') {
        pill = {i: '☀️', t: '1º DE JANEIRO, 11 DA MANHÃ', c: '#FFD84D', a: s0}; stamp = big('1º DE JANEIRO', s0, '#E0662A');
        C.jair = {...C.jair, expr: 'smile', pose: POSES.down, hold: undefined};
      }
      if (id === 'c2') { pill = {i: '🛋️', t: 'CONFERINDO O BILHETE NO SOFÁ', c: '#FFFFFF', a: s0}; ui = card(<Bilhete />, s0 + 8, 0.85, CX, 420); }
      if (id === 'c3') {
        tv = nOf(['n1', 'n2', 'n3', 'n4', 'n5', 'n6']);
        pill = {i: '🎱', t: ['1', '1… 2', '1… 2… 3', '1… 2… 3… 4', '1… 2… 3… 4… 5', '1… 2… 3… 4… 5… 6!'][Math.max(0, tv - 1)], c: tv === 6 ? '#5DFF8A' : '#FFFFFF', a: s0};
        ui = <Abs x={960} y={300} s={0.95}><Bolas n={tv} /></Abs>;
        C.jair = {...C.jair, expr: tv >= 6 ? 'shock' : tv >= 4 ? 'surprised' : 'neutral', dy: tv >= 6 ? hop(f, c.n6, 30) : 0, pose: tv >= 6 ? SHOCK : HOLD, hold: tv >= 6 ? undefined : <BilMao />};
      }
      if (id === 'c4') {
        tv = 6;
        pill = {i: '🏆', t: 'UM BILHETE SÓ NO BRASIL INTEIRO', c: '#5DFF8A', a: s0};
        C.jair = {...C.jair, expr: 'happy', pose: CHEER, hold: undefined, dy: Math.abs(Math.sin(t * 8)) * 26};
        ui = card(<Valor v={after('bi') ? 'R$ 1 BILHÃO' : 'ÚNICO GANHADOR'} sub={after('bi') ? 'MEGA DA VIRADA' : 'BRASIL INTEIRO'} />, after('bi') ? c.bi : s0, 0.85);
        if (after('bi')) pill = {i: '🤑', t: 'R$ 1 BILHÃO!', c: '#5DFF8A', a: c.bi};
        if (after('bi')) mid = <>{W(18, (i) => { const k = ((f - c.bi) / 40 + r(i)) % 1; return <div key={i} style={{position: 'absolute', left: r(i + 3) * 1920, top: -40 + k * 1100, width: 22, height: 34,
          background: ['#FFD84D', '#5DFF8A', '#E36A8E', '#6FB8FF'][i % 4], transform: `rotate(${k * 720}deg)`}} />; })}</>;
      }
      focus = ['jair'];
      break;
    }
    case 'd1': case 'd2': case 'd3': case 'd4': {
      on('jair', {x: 1020, y: 930, expr: 'smug', pose: HOLD, hold: <BilMao />});
      if (id === 'd1') pill = {i: '😈', t: 'O PRIMEIRO PENSAMENTO RUIM', c: '#C89AFF', a: s0};
      if (id === 'd2') { pill = {i: '👖', t: '"O BILHETE TÁ NO MEU BOLSO"', c: '#C89AFF', a: s0}; C.jair = {...C.jair, pose: {L: [8, 0], R: [28, 25]}, hold: undefined};
        mid = <Abs x={720} y={330} s={pop(f, s0 + 3)}><Balao txt="TÁ NO MEU BOLSO… 😏" /></Abs>; }
      if (id === 'd3') { pill = {i: '🤫', t: '"O TONHÃO NEM PAGOU"', c: '#C89AFF', a: s0};
        mid = <Abs x={720} y={330} s={pop(f, after('recibo') ? c.recibo : s0 + 3)}><Balao txt={after('recibo') ? 'NINGUÉM TEM RECIBO… 🤫' : 'O TONHÃO NEM PAGOU…'} /></Abs>; }
      if (id === 'd4') { pill = {i: '😈', t: '"E SE EU FICAR COM TUDO?"', c: '#FF4D5A', a: s0}; C.jair = {...C.jair, pose: CROSS, hold: undefined, expr: 'smug'};
        mid = <Abs x={720} y={330} s={pop(f, s0 + 2)}><Balao txt="E SE EU FICAR COM TUDO? 😈" col="#E0443A" /></Abs>; }
      focus = ['jair'];
      break;
    }
    case 'e1': case 'e2': case 'e3': case 'e4': case 'e5': case 'e6': case 'e7': case 'e8': {
      on('jair', {x: 480, expr: 'worried', look: 0.5}); on('bento', {x: 900, expr: 'smile', pose: POINT, look: -0.3});
      focus = ['bento', 'jair'];
      if (id === 'e1') {
        pill = {i: '✋', t: 'CALMA, QUE O BENTO CONTA', c: '#FFD84D', a: s0};
        walkIn('bento', 2100, 900, s0, 18); C.jair = {...C.jair, expr: 'shock', pose: SHOCK};
        if (f >= s0 + 18) C.bento = {...C.bento, pose: {L: [8, 0], R: [95, -95]}};
      }
      if (id === 'e2') { pill = {i: '🤝', t: 'BOLÃO INFORMAL TAMBÉM É ACORDO', c: '#5DFF8A', a: s0};
        ui = card(<Papel title="BOLÃO INFORMAL" lines={['SEM RECIBO DA CAIXA', 'CONTINUA SENDO', after('acordo') ? 'UM ACORDO ✓' : '']} hi={after('acordo') ? 2 : 0} color="#209869" />, s0, 0.82); }
      if (id === 'e3') { pill = {i: '🗣️', t: 'ACORDO VALE ATÉ DE BOCA', c: '#FFD84D', a: s0};
        ui = card(<Folha title="ACORDO" big="VALE DE BOCA 🗣️" sub="NÃO PRECISA DE PAPEL" color="#1E3A8A" ok />, s0, 0.9); }
      if (id === 'e4') { const n = 1 + nOf(['print', 'planilha', 'test']);
        pill = after('prova') ? {i: '✅', t: 'TUDO ISSO É PROVA', c: '#5DFF8A', a: c.prova} : {i: '📱', t: ['A MENSAGEM NO GRUPO', 'O PRINT', 'A PLANILHA', 'A TESTEMUNHA'][n - 1], c: '#FFFFFF', a: [s0, c.print, c.planilha, c.test][n - 1]};
        ui = card(<R.Checklist items={['MENSAGEM', 'PRINT', 'PLANILHA', 'TESTEMUNHA']} n={n} />, s0, 0.78, CX, 470); }
      if (id === 'e5') {
        pill = {i: '⚖️', t: 'SUMIU COM O BILHETE? PROCESSO', c: '#FF4D5A', a: s0};
        C.bento = {...C.bento, x: 760, pose: POINTL, expr: 'angry', look: -0.5}; C.jair = {...C.jair, x: 380, expr: after('proc') ? 'shock' : 'worried', pose: after('proc') ? SHOCK : POSES.down};
        if (after('proc')) { [['tonhao', 1120], ['cida', 1350], ['beto', 1580], ['lima', 1810]].forEach(([k, xx], i) => on(k as string, {x: xx as number, s: 0.56, expr: 'angry', pose: POINTL, look: -0.6, dy: hop(f, c.proc + i * 7, 20)}));
          pill = {i: '📄', t: 'PROCESSADO POR CADA COLEGA', c: '#FF4D5A', a: c.proc};
          ui = <Abs x={1460} y={300} s={pop(f, c.proc) * 0.7}><Folha title="JUSTIÇA" big="4 PROCESSOS" sub="UM DE CADA COLEGA" color="#6b4024" /></Abs>; }
        focus = ['jair', 'bento', 'tonhao'];
      }
      if (id === 'e6') {
        on('tonhao', {x: 250, expr: 'smile', look: 0.6}); C.jair = {...C.jair, x: 530}; C.bento = {...C.bento, x: 930};
        const n = 1 + nOf(['pagou', 'dentro']);
        pill = n === 3 ? {i: '✅', t: 'O TONHÃO ESTÁ DENTRO', c: '#5DFF8A', a: c.dentro} : {i: '🙋', t: 'PEDIU PRA VOCÊ PAGAR', c: '#FFFFFF', a: n === 2 ? c.pagou : s0};
        ui = card(<R.Checklist items={['ELE PEDIU', 'VOCÊ PAGOU', 'ESTÁ DENTRO']} n={n} />, s0, 0.78, CX, 470);
        if (n === 3) C.tonhao = {...C.tonhao, expr: 'happy', pose: CHEER};
        focus = ['bento', 'tonhao', 'jair'];
      }
      if (id === 'e7') {
        pill = {i: '💵', t: 'ELE TE DEVE R$ 10', c: '#5DFF8A', a: s0};
        ui = <>{card(<Valor v="R$ 10" sub="O TONHÃO TE DEVE" w={520} />, s0, 0.8, CX, 330)}
          {after('nao') && card(<Valor v="R$ 200 MI" sub="VOCÊ NÃO DEVE A ELE" col="#E0443A" w={520} />, c.nao, 0.8, CX, 590)}</>;
        if (after('nao')) pill = {i: '🙅', t: 'NÃO: VOCÊ DEVE A ELE R$ 200 MI', c: '#FF4D5A', a: c.nao};
      }
      if (id === 'e8') {
        pill = {i: '💰', t: 'R$ 200 MILHÕES, SIM', c: '#5DFF8A', a: s0};
        ui = card(<Divide k={after('div') ? Math.min(1, (f - c.div) / 20) : 0.2} />, s0, 0.82);
        if (after('div')) pill = {i: '➗', t: '1 BILHÃO DIVIDIDO POR 5', c: '#5DFF8A', a: c.div};
      }
      break;
    }
    case 'e9': {
      workers5();
      const yay = after('deu');
      ['tonhao', 'cida', 'beto', 'lima'].forEach((k, i) => (C[k] = {...C[k], expr: yay ? 'happy' : 'neutral', pose: yay ? CHEER : POSES.down, dy: yay ? Math.abs(Math.sin(t * 8 + i)) * 22 : 0, look: -0.4}));
      C.jair = {...C.jair, expr: yay ? 'happy' : 'neutral', pose: PHONE, hold: <CelMao />, look: 0.4};
      pill = yay ? {i: '🎉', t: '"DEU A GENTE!"', c: '#5DFF8A', a: c.deu} : {i: '😮‍💨', t: 'O JAIR RESPIROU…', c: '#FFFFFF', a: s0};
      ui = card(<Chat msgs={[{de: 'JAIR', txt: 'gente…', eu: true}, ...(yay ? [{de: 'JAIR', txt: 'DEU A GENTE!! 🎉🎉', eu: true}, {de: 'DONA CIDA', txt: 'MENTIRA?!?! 😱'}] : [])]} />, s0, 0.5, 960, 300);
      focus = ['jair', 'tonhao', 'cida', 'beto', 'lima'];
      break;
    }
    case 'f1': {
      on('jair', {x: 1020, y: 930, expr: 'worried', pose: POSES.down});
      pill = {i: '⏸️', t: 'MAS A HISTÓRIA NÃO ACABOU', c: '#FF4D5A', a: s0}; stamp = big('MAS…', s0, '#E0443A', 360);
      break;
    }
    case 'f2': case 'f3': case 'f4': case 'f5': case 'f6': case 'f7': case 'f8': case 'f9': {
      on('jair', {x: 420, expr: 'neutral', look: 0.5}); on('neide', {x: 820, expr: 'angry', pose: CROSS, look: -0.5});
      focus = ['jair', 'neide'];
      if (id === 'f2') {
        pill = {i: '👩', t: 'A ESPOSA, DONA NEIDE', c: '#E36A8E', a: s0};
        C.jair = {...C.jair, x: 640}; C.neide = {...C.neide, x: 1180};
        if (after('brig')) { pill = {i: '⛈️', t: 'BRIGANDO HAVIA MESES', c: '#FF4D5A', a: c.brig}; C.jair = {...C.jair, expr: 'angry', pose: POINT};
          mid = <Abs x={910} y={300} s={pop(f, c.brig)}><R.RainCloud w={320} t={t} /></Abs>; }
      }
      if (id === 'f3') {
        C.jair = {...C.jair, x: 640, expr: 'smug', look: 0.3}; C.neide = {...C.neide, x: 1180};
        pill = {i: '🤔', t: 'E O JAIR PENSOU…', c: '#C89AFF', a: s0};
        if (after('div')) { pill = {i: '😏', t: '"DIVÓRCIO E FICA TUDO COMIGO"', c: '#C89AFF', a: c.div};
          mid = <Abs x={640} y={330} s={pop(f, c.div)}><Balao txt="DIVÓRCIO = TUDO MEU? 😏" /></Abs>; }
      }
      if (['f4', 'f5', 'f6', 'f7', 'f8', 'f9'].includes(id)) { on('bento', {x: 1170, expr: 'smile', pose: POINTL, look: -0.4}); focus = ['bento', 'jair', 'neide']; }
      if (id === 'f4') { pill = {i: '🚫', t: 'NÃO FICA!', c: '#FF4D5A', a: s0}; stamp = big('✗ NÃO FICA', s0, '#E0443A', 360); C.bento = {...C.bento, expr: 'angry', dy: hop(f, s0, 26)}; C.jair = {...C.jair, expr: 'shock', pose: SHOCK}; }
      if (id === 'f5') { pill = {i: '💍', t: 'COMUNHÃO PARCIAL DE BENS', c: '#FFD84D', a: s0};
        ui = card(<Papel title="CASAMENTO" lines={['COMUNHÃO PARCIAL', 'DE BENS', after('maioria') ? 'O REGIME DA MAIORIA' : '']} hi={after('maioria') ? 2 : 0} color="#1E3A8A" />, s0, 0.8, 1640); }
      if (id === 'f6') { pill = {i: '🎟️', t: 'PRÊMIO = FATO EVENTUAL', c: '#FFD84D', a: s0};
        ui = card(<Papel title="PRÊMIO DE LOTERIA" lines={['É BEM ADQUIRIDO', after('fato') ? 'POR FATO EVENTUAL' : 'POR…', '']} hi={after('fato') ? 1 : -1} color="#209869" />, s0, 0.8, 1640); }
      if (id === 'f7') { const hi = after('casal') ? 2 : after('comunhao') ? 1 : 0;
        pill = hi === 2 ? {i: '💑', t: 'É DO CASAL', c: '#5DFF8A', a: c.casal} : {i: '📕', t: 'CÓDIGO CIVIL, ART. 1.660', c: '#FFD84D', a: hi ? c.comunhao : s0};
        ui = card(<Papel title="CÓDIGO CIVIL · ART. 1.660, II" lines={['FATO EVENTUAL', 'ENTRA NA COMUNHÃO', 'É DO CASAL']} hi={hi} color="#6b4024" />, s0, 0.8, 1640);
        C.neide = {...C.neide, expr: hi === 2 ? 'smug' : 'neutral'}; }
      if (id === 'f8') { const k = after('metade') ? Math.min(1, (f - c.metade) / 12) : 0.0001;
        pill = after('metade') ? {i: '💗', t: 'A METADE CONTINUA DA NEIDE', c: '#E36A8E', a: c.metade} : {i: '📝', t: 'DIVÓRCIO NO DIA SEGUINTE?', c: '#FFFFFF', a: s0};
        ui = card(<Metade k={k * 1} />, s0, 0.78, 1640); C.neide = {...C.neide, expr: after('metade') ? 'happy' : 'neutral', pose: after('metade') ? POSES.hips : CROSS}; C.jair = {...C.jair, expr: 'worried'}; }
      if (id === 'f9') {
        C.jair = {...C.jair, expr: 'worried', pose: {L: [28, 25], R: [28, 25]}};
        pill = {i: '🙈', t: 'ESCONDER DINHEIRO SÓ PIORA', c: '#FF4D5A', a: s0};
        if (after('justica')) { pill = {i: '⚖️', t: 'VIRA BRIGA NA JUSTIÇA', c: '#FF4D5A', a: c.justica}; ui = card(<R.Gavel w={300} angle={f < c.justica + 8 ? -30 + (f - c.justica) * 4 : 0} />, c.justica, 0.9, 1640); }
        if (after('recebe')) { pill = {i: '💗', t: 'E ELA RECEBE DO MESMO JEITO', c: '#E36A8E', a: c.recebe}; ui = card(<Folha title="NO FIM" big="NEIDE RECEBE ✓" sub="A METADE DELA" color="#E36A8E" ok />, c.recebe, 0.85, 1640); C.neide = {...C.neide, expr: 'smug', pose: POSES.hips}; }
      }
      break;
    }
    case 'g1': {
      on('jair', {x: 760, expr: 'happy', pose: {L: [8, 0], R: [70, -20]}, look: 0.5}); on('neide', {x: 1100, expr: 'happy', pose: {L: [70, -20], R: [8, 0]}, look: -0.5});
      pill = {i: '💑', t: 'O JAIR DESISTIU DO DIVÓRCIO', c: '#E36A8E', a: s0};
      mid = <Abs x={930} y={330 + Math.sin(t * 4) * 10} s={pop(f, s0 + 4)}><div style={{fontSize: 120}}>❤️</div></Abs>;
      focus = ['jair', 'neide'];
      break;
    }
    case 'g2': case 'g3': case 'g4': case 'g5': {
      on('atend', {x: 960, y: 880, expr: 'smile'});
      on('jair', {x: 330, expr: 'smile', pose: HOLD, hold: <BilMao />, look: 0.5}); on('neide', {x: 600, expr: 'smile', look: 0.5});
      focus = ['jair', 'neide', 'atend'];
      if (id === 'g2') { pill = {i: '🏦', t: 'FORAM JUNTOS NA AGÊNCIA', c: '#6FB8FF', a: s0}; walkIn('jair', -200, 330, s0, 20); walkIn('neide', -400, 600, s0, 22); if (f < s0 + 20) C.jair = {...C.jair, hold: undefined}; }
      if (id !== 'g2') { on('bento', {x: 1330, expr: 'smile', pose: POINTL, look: -0.4}); focus = ['bento', 'jair']; }
      if (id === 'g3') {
        pill = after('agencia') ? {i: '🏦', t: 'SÓ NUMA AGÊNCIA DA CAIXA', c: '#6FB8FF', a: c.agencia} : {i: '⚠️', t: 'AQUI MUITA GENTE SE ENGANA', c: '#FFD84D', a: s0};
        const n = nOf(['doc', 'cpf', 'bil']);
        if (n) { ui = card(<R.Checklist items={['DOCUMENTO', 'CPF', 'BILHETE']} n={n} />, c.doc, 0.62, 1665, 470); pill = {i: '🪪', t: 'DOCUMENTO, CPF E BILHETE', c: '#5DFF8A', a: c.doc}; }
      }
      if (id === 'g4') {
        pill = {i: '⏳', t: 'PRAZO: 90 DIAS', c: '#FFD84D', a: s0};
        ui = card(<P.Calendar top="PRAZO" day="90" sub="DIAS" w={360} />, s0, 0.8, 1660, 430);
        if (after('passou')) { pill = {i: '❌', t: 'PASSOU DISSO, PERDEU', c: '#FF4D5A', a: c.passou}; ui = card(<Bilhete x />, c.passou, 0.75, 1660, 430); C.jair = {...C.jair, expr: 'shock', pose: SHOCK, hold: undefined}; }
      }
      if (id === 'g5') {
        const n = 1 + nOf(['trinta', 'nao']);
        pill = after('decl') ? {i: '📝', t: 'MAS TEM QUE DECLARAR', c: '#FFD84D', a: c.decl} : n === 3 ? {i: '✅', t: 'VOCÊ NÃO PAGA DE NOVO', c: '#5DFF8A', a: c.nao} : n === 2 ? {i: '🧾', t: 'IR DE 30% JÁ DESCONTADO', c: '#FF4D5A', a: c.trinta} : {i: '🧾', t: 'E O IMPOSTO?', c: '#FFFFFF', a: s0};
        ui = card(after('decl') ? <Folha title="IMPOSTO DE RENDA" big="DECLARAR ✓" sub="NO ANO SEGUINTE" color="#1E3A8A" /> : <Imposto n={n} />, after('decl') ? c.decl : s0, 0.72, 1650, 440);
      }
      break;
    }
    case 'i1': case 'i2': case 'i4': case 'i5': case 'i6': {
      on('jair', {x: 600, expr: 'happy', pose: PHONE, hold: <CelMao />, look: 0.4});
      focus = ['jair'];
      if (id === 'i1') { pill = {i: '💰', t: 'DINHEIRO NA CONTA', c: '#5DFF8A', a: s0}; ui = card(<Saldo v="R$ 200.000.000,00" />, s0, 0.82, 1300, 470); }
      if (id === 'i2') {
        if (after('ger')) { on('golp', {x: 480, expr: 'smug', pose: PHONE, hold: <CelMao />, look: 0.4}); C.jair = {...C.jair, x: 1440, look: -0.4}; }
        pill = {i: '📞', t: 'NO MESMO DIA, O TELEFONE TOCOU', c: '#FFFFFF', a: s0};
        C.jair = {...C.jair, expr: 'surprised', hold: <CelMao buzz t={t} />};
        if (after('ger')) { split = true; pill = {i: '🕴️', t: '"AQUI É O GERENTE DA CAIXA"', c: '#FF9A4A', a: c.ger}; }
      }
      if (['i4', 'i5', 'i6'].includes(id)) { on('bento', {x: 1060, expr: 'angry', pose: POINTL, look: -0.4}); C.jair = {...C.jair, x: 520, expr: 'shock', pose: SHOCK, hold: undefined}; focus = ['bento', 'jair']; }
      if (id === 'i4') pill = {i: '🚨', t: 'É GOLPE!', c: '#FF4D5A', a: s0};
      if (id === 'i5') { pill = after('liga') ? {i: '📵', t: 'NÃO LIGA PEDINDO PIX', c: '#FF4D5A', a: c.liga} : {i: '🚫', t: 'A CAIXA NÃO COBRA TAXA', c: '#FF4D5A', a: s0};
        ui = card(<NaoPede items={['TAXA', 'PIX', 'SENHA', 'CÓDIGO']} hi={after('liga') ? 1 : 0} />, s0, 0.78, 1580, 480); C.jair = {...C.jair, expr: 'worried', pose: POSES.down}; }
      if (id === 'i6') { pill = {i: '☎️', t: 'DESLIGA E LIGA VOCÊ PRA AGÊNCIA', c: '#5DFF8A', a: s0}; C.jair = {...C.jair, expr: 'smile', pose: PHONE, hold: <CelMao />};
        ui = card(<Folha title="📞 DESLIGOU?" big="LIGA VOCÊ" sub="PRO NÚMERO DA AGÊNCIA" color="#209869" ok />, s0, 0.85, 1580); }
      break;
    }
    case 'i3': case 'i7': {
      split = true;
      on('jair', {x: 1440, expr: 'surprised', pose: PHONE, hold: <CelMao />, look: -0.4});
      on('golp', {x: 480, expr: 'smug', pose: PHONE, hold: <CelMao />, look: 0.4});
      focus = ['golp', 'jair'];
      if (id === 'i3') {
        pill = {i: '💸', t: '"PRA LIBERAR O RESTANTE DO PRÊMIO…"', c: '#FF9A4A', a: s0};
        if (after('taxa')) { pill = {i: '💸', t: '"TAXA DE R$ 20 MIL"', c: '#FF4D5A', a: c.taxa}; ui = card(<TaxaFalsa pix={after('pix')} />, c.taxa, 0.8, 960, 400); }
        if (after('pix')) { pill = {i: '📲', t: '"PODE FAZER UM PIX?"', c: '#FF4D5A', a: c.pix}; C.jair = {...C.jair, expr: 'worried'}; }
      } else {
        C.golp = {...C.golp, expr: 'sad', pose: CROSS, hold: undefined}; C.jair = {...C.jair, expr: 'smug', pose: POSES.hips, hold: undefined};
        pill = {i: '🎯', t: 'GOLPISTA ADORA GANHADOR', c: '#FF4D5A', a: s0};
        if (after('vaza')) { pill = {i: '📰', t: 'O NOME VAZA RÁPIDO', c: '#FFD84D', a: c.vaza}; ui = card(<Jornal />, c.vaza, 0.8, 960, 420); }
      }
      break;
    }
    case 'j1': case 'j2': case 'j3': case 'j4': case 'j5': case 'j6': {
      on('jair', {x: 450, y: 960, expr: 'smile', look: 0.4}); on('neide', {x: 780, y: 960, expr: 'smile', look: 0.3});
      on('juca', {x: 1250, y: 980, expr: 'smug', pose: POSES.hips, look: -0.5});
      focus = ['juca', 'jair'];
      if (id === 'j1') {
        pill = {i: '☎️', t: 'O JAIR DESLIGOU…', c: '#FFFFFF', a: s0};
        if (!after('irmao')) C.juca = {...C.juca, show: false}; else { walkIn('juca', 2100, 1250, c.irmao, 22); pill = {i: '🕶️', t: 'APARECEU O IRMÃO, O JUCA', c: '#FFD84D', a: c.irmao}; C.jair = {...C.jair, expr: 'surprised'}; }
        if (after('cinco')) { pill = {i: '👻', t: 'SUMIDO HAVIA 5 ANOS', c: '#FFD84D', a: c.cinco}; stamp = big('5 ANOS SUMIDO', c.cinco, '#7A3EA8', 330); }
      }
      if (id === 'j2') { pill = {i: '🙏', t: '"ME EMPRESTA R$ 5 MILHÕES?"', c: '#FF4D5A', a: s0}; C.juca = {...C.juca, expr: 'happy', pose: {L: [70, -20], R: [70, -20]}};
        mid = <Abs x={1250} y={330} s={pop(f, s0 + 3)}><Balao txt="ME EMPRESTA R$ 5 MILHÕES? 🙏" s={44} /></Abs>; C.jair = {...C.jair, expr: 'shock'}; }
      if (['j3', 'j4', 'j5'].includes(id)) { on('bento', {x: 960, y: 980, expr: 'smile', pose: POINTL, look: -0.3}); C.juca = {...C.juca, x: 1300}; focus = ['bento', 'juca', 'jair']; }
      if (id === 'j3') {
        pill = after('briga') ? {i: '😡', t: 'SEM PAPEL, VIRA BRIGA', c: '#FF4D5A', a: c.briga} : after('emp') ? {i: '📝', t: 'EMPRÉSTIMO? CONTRATO ESCRITO', c: '#5DFF8A', a: c.emp} : {i: '💔', t: 'AQUI MUITA FAMÍLIA ACABA', c: '#FF4D5A', a: s0};
        if (after('emp')) ui = card(<Papel title="EMPRÉSTIMO" lines={['CONTRATO ESCRITO', 'VALOR E PRAZO', 'ASSINATURA ✍️']} hi={after('briga') ? -1 : 0} color="#1E3A8A" ok />, c.emp, 0.72, 1680, 440);
      }
      if (id === 'j4') { const hi = after('paga') ? 2 : after('itcmd') ? 1 : 0;
        pill = hi === 2 ? {i: '💸', t: 'QUEM RECEBE PAGA O ITCMD', c: '#FF4D5A', a: c.paga} : hi === 1 ? {i: '🏛️', t: 'DOAÇÃO TEM IMPOSTO: ITCMD', c: '#FFD84D', a: c.itcmd} : {i: '🎁', t: 'PRESENTE É DOAÇÃO', c: '#FFFFFF', a: s0};
        ui = card(<Papel title="DOAÇÃO" lines={['PRESENTE = DOAÇÃO', 'IMPOSTO ESTADUAL: ITCMD', 'QUEM RECEBE PAGA']} hi={hi} color="#7A3EA8" />, s0, 0.72, 1680, 440); }
      if (id === 'j5') { pill = after('receita') ? {i: '👀', t: 'PROBLEMA COM A RECEITA', c: '#FF4D5A', a: c.receita} : {i: '📄', t: 'DINHEIRO SEM PAPEL ENTRE PARENTES', c: '#FFFFFF', a: s0};
        ui = card(<Folha title="RECEITA FEDERAL" big="DE OLHO 👀" sub="DINHEIRO SEM PAPEL" color="#E0443A" />, after('receita') ? c.receita : s0, 0.85, 1680); }
      if (id === 'j6') {
        pill = {i: '📝', t: 'O JAIR FEZ CONTRATO', c: '#5DFF8A', a: s0};
        C.jair = {...C.jair, x: 760, pose: {L: [70, -20], R: [8, 0]}, expr: 'smug'};
        C.juca = {...C.juca, x: 1150, pose: HOLD, hold: <PapelMao />, expr: 'neutral'};
        if (after('leu')) { pill = {i: '😳', t: 'O JUCA LEU…', c: '#FFD84D', a: c.leu}; C.juca = {...C.juca, expr: 'shock'}; }
        if (after('desist')) { pill = {i: '🏃', t: 'E DESISTIU DO EMPRÉSTIMO', c: '#FF4D5A', a: c.desist}; const wk = Math.min(1, (f - c.desist) / 24);
          C.juca = {...C.juca, x: 1150 + wk * 1000, walk: (f - c.desist) / 7, pose: POSES.walk, hold: undefined, expr: 'worried'}; C.jair = {...C.jair, expr: 'happy', pose: POSES.hips}; }
      }
      break;
    }
    case 'k1': case 'k2': case 'l1': {
      on('jair', {x: 520, expr: 'happy', pose: POSES.hips, look: 0.4});
      on('tonhao', {x: 220, expr: 'happy', look: 0.5}); on('neide', {x: 820, expr: 'happy', look: -0.3});
      focus = ['jair', 'tonhao', 'neide'];
      if (id === 'k1') { pill = {i: '📋', t: '30 DIAS DEPOIS, O RESUMO', c: '#FFD84D', a: s0}; stamp = big('30 DIAS DEPOIS', s0, '#209869', 330); }
      if (id === 'k2') { const n = 1 + nOf(['neide', 'golp', 'irmao']);
        pill = [{i: '✅', t: 'O TONHÃO RECEBEU A PARTE DELE', c: '#5DFF8A', a: s0}, {i: '💑', t: 'A NEIDE FICOU COM A METADE', c: '#E36A8E', a: c.neide}, {i: '🚫', t: 'O GOLPISTA FICOU SEM NADA', c: '#FF4D5A', a: c.golp}, {i: '💨', t: 'E O IRMÃO SUMIU DE NOVO', c: '#C89AFF', a: c.irmao}][n - 1];
        if (after('pazes')) C.neide = {...C.neide, pose: {L: [70, -20], R: [8, 0]}};
        ui = card(<Resumo n={n} />, s0, 0.78, 1500, 470); C.tonhao = {...C.tonhao, pose: CHEER}; }
      if (id === 'l1') {
        on('cida', {x: 1080, expr: 'happy', look: -0.4}); C.neide = {...C.neide, show: false};
        pill = after('so') ? {i: '🎟️', t: 'BOLÃO? NUNCA MAIS PAGANDO PELOS OUTROS', c: '#FFD84D', a: c.so} : after('visit') ? {i: '🤝', t: 'CONTINUA VISITANDO OS COLEGAS', c: '#5DFF8A', a: c.visit} : {i: '📈', t: 'INVESTIU E PAGOU AS CONTAS', c: '#5DFF8A', a: s0};
        if (after('so')) ui = card(<Folha title="LIÇÃO DO BOLÃO" big="SÓ COM RECIBO" sub="CADA UM PAGA A SUA COTA" color="#209869" ok />, c.so, 0.85, 1560, 440);
        else ui = card(<Valor v="INVESTIU ✓" sub="E PAGOU AS CONTAS" w={520} />, s0, 0.8, 1560, 440);
      }
      break;
    }
    case 'm1': {
      on('jair', {x: 760, expr: 'smile', pose: POSES.pointDown, look: 0});
      pill = after('coment') ? {i: '💬', t: 'COMENTA AÍ!', c: '#FFD84D', a: c.coment} : {i: '🤔', t: 'VOCÊ CONTARIA PRA FAMÍLIA?', c: '#FFD84D', a: s0};
      ui = card(<Valor v="CONTARIA?" sub="SE VOCÊ GANHASSE A MEGA…" w={560} />, s0, 0.85, 1450, 400);
      if (after('coment')) mid = <Abs x={1450} y={680} s={pop(f, c.coment)}><P.Comment w={300} lines={2} /></Abs>;
      break;
    }
    case 'm2': {
      on('bento', {x: 760, expr: 'smile', pose: after('inscr') ? WAVE(t) : POSES.pointDown});
      focus = ['bento'];
      pill = after('manda') ? {i: '📲', t: 'MANDA PRA QUEM VAI FAZER BOLÃO', c: '#FFFFFF', a: c.manda} : after('inscr') ? {i: '⭐', t: 'SE INSCREVE NO BENTO CONTAÊ', c: '#FFD84D', a: c.inscr} : {i: '👍', t: 'DEIXA O LIKE', c: '#5DFF8A', a: s0};
      ui = <>
        <Abs x={1400} y={360} s={pop(f, s0) * (1 + 0.06 * Math.sin(t * 7))}><div style={{fontSize: 150}}>👍</div></Abs>
        {after('inscr') && <Abs x={1400} y={600} s={pop(f, c.inscr)}><P.FollowBtn w={440} done={f >= c.inscr + 12} /></Abs>}
        {after('manda') && <Abs x={1720} y={380} s={pop(f, c.manda)}><R.ShareIcon s={180} /></Abs>}
      </>;
      break;
    }
    case 'm3': {
      on('tonhao', {x: 620, expr: 'happy', pose: HOLD, hold: <PapelMao />, look: 0.4});
      on('jair', {x: 1000, expr: after('esq') ? 'shock' : 'smile', pose: after('esq') ? SHOCK : POSES.down, dy: after('esq') ? hop(f, c.esq, 30) : 0, look: -0.4});
      pill = after('esq') ? {i: '😱', t: 'ESQUECEU O NOME DO JAIR!', c: '#FF4D5A', a: c.esq} : after('tonhao') ? {i: '🔧', t: 'O TONHÃO ORGANIZOU O BOLÃO', c: '#FF9A4A', a: c.tonhao} : {i: '📆', t: 'NO ANO SEGUINTE…', c: '#FFFFFF', a: s0};
      stamp = big('1 ANO DEPOIS', s0, '#1E3A8A', 330);
      if (f >= s0 + 40) ui = card(<ListaBolao />, s0 + 40, 0.8, 1500, 470);
      focus = after('esq') ? ['jair'] : ['tonhao', 'jair'];
      break;
    }
  }

  // câmera: cada troca de plano alterna o rosto em foco
  const shots = (x.data as any).shots?.filter((s: any) => s.at >= (sc?.start ?? 0) - 0.01 && s.at < end / FPS) ?? [];
  let si = 0; shots.forEach((s: any, i: number) => { if (Math.round(s.at * FPS) <= f) si = i; });
  const vis = focus.filter((k) => C[k]?.show);
  const fk = vis.length ? vis[si % vis.length] : 'jair';
  const fp = C[fk];
  const cam = camera(f, shots, sc?.punch ?? [], {x: fp.x, y: fp.y - fp.dy - fp.s * 740}, 1.25);
  const flash = cutFlash(f, shots);
  const speaking = x.data.words.some((w) => w.s <= t && t <= w.e);
  const lawScene = /^(e[2-8]|f[4-9]|g[345]|i[456]|j[345]|m2)$/.test(id);
  const SPEC: Record<string, Spec> = {jair: JAIR, tonhao: TONHAO, cida: CIDA, beto: BETO, lima: LIMA, neide: NEIDE, juca: JUCA, golp: GOLPISTA, bento: BENTO,
    atend: place === 'loterica' ? LOTERICO : BANCARIO};
  const order = ['atend', 'lima', 'beto', 'cida', 'tonhao', 'golp', 'neide', 'juca', 'bento', 'jair'];
  const drawAll = 0;
  const draw = (ks: string[]) => ks.filter((k) => C[k].show).map((k) => {
    const w = C[k];
    return <Person key={k} P={SPEC[k]} x={w.x} y={w.y - w.dy} s={w.s} t={t} expr={w.expr} pose={w.pose} look={w.look} walk={w.walk ?? null}
      holdR={w.hold ?? undefined} talk={k === 'bento' && lawScene && speaking ? 0.85 : 0} />;
  });
  const bgOf = (p: Place) => p === 'portaria' ? <Portaria t={t} /> : p === 'portaria_n' ? <Portaria t={t} noite /> : p === 'loterica' ? <Loterica t={t} />
    : p === 'sala' ? <Sala t={t} tv={tv} /> : p === 'sala_d' ? <Sala t={t} dark tv={6} /> : p === 'agencia' ? <Agencia t={t} /> : p === 'almoco' ? <Almoco t={t} />
    : p === 'golpe' ? <Golpe t={t} /> : <Casa t={t} />;
  const scene = split
    ? <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, width: 1920, transform: 'translateX(0px)'}}><Golpe t={t} /><Svg>{draw(['golp'])}</Svg></div></div>
      <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -960, top: 0, width: 1920, height: 1080}}><Casa t={t} /><Svg>{draw(['jair'])}</Svg></div></div>
      <div style={{position: 'absolute', left: 952, top: 0, width: 16, height: 1080, background: '#FFE11A', boxShadow: '0 0 0 6px #1A0E06'}} />
    </>
    : <>
      {bgOf(place)}
      {place === 'loterica' && <><Svg>{draw(['atend'])}</Svg><LotericaFrente /><Svg>{draw(order.filter((k) => k !== 'atend'))}</Svg></>}
      {place === 'agencia' && <><Svg>{draw(['atend'])}</Svg><AgenciaFrente /><Svg>{draw(order.filter((k) => k !== 'atend'))}</Svg></>}
      {(place === 'sala' || place === 'sala_d') && <>{['c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4', 'f1'].includes(id)
        ? <><Svg>{draw(order)}</Svg><Sofa dark={place === 'sala_d'} /></> : <Svg>{draw(order)}</Svg>}</>}
      {place === 'almoco' && <><MesaAlmoco /><Svg>{draw(order)}</Svg></>}
      {!['loterica', 'agencia', 'sala', 'sala_d', 'almoco'].includes(place) && <Svg>{draw(order)}</Svg>}
    </>;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: split ? undefined : cam.transform, transformOrigin: cam.transformOrigin}}>
        {scene}
        {place === 'sala_d' && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 55% 50%, rgba(60,0,80,0.05) 30%, rgba(20,0,30,0.55) 100%)'}} />}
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

/* "?" grande da pergunta */
export const R2: React.FC = () => (
  <div style={{font: '900 200px/1 Inter', color: '#FFE11A', WebkitTextStroke: '20px #1A0E06', paintOrder: 'stroke fill'}}>? ⚖️ ?</div>
);
