import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Leilão ocupado". Tudo reto. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));

const CasaMini: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <rect x={-90} y={-40} width={180} height={120} fill="#FFF3DC" />
    <path d="M-110 -30 L0 -110 L110 -30 Z" fill="#E0443A" />
    <rect x={-20} y={20} width={40} height={60} fill="#6B4024" /><rect x={-70} y={-10} width={36} height={30} fill="#BFE6FF" /><rect x={34} y={-10} width={36} height={30} fill="#BFE6FF" />
  </g>
);

/* site do leilão: avaliação x lance, martelo e carimbo ARREMATADO */
export const SiteLeilao: React.FC<{w?: number; lance?: boolean; arrematado?: number; ocupado?: boolean; aval?: string; valor?: string}> =
  ({w = 460, lance, arrematado = 0, ocupado, aval = 'R$ 400 MIL', valor = 'R$ 200 MIL'}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 460 598" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={586} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h396 a26 26 0 0 1 26 26 v64 H6 Z" fill="#6b4024" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={68} s={38} fill="#FFD84D">🔨 LEILÃO DE BANCO</Tx>
    <rect x={30} y={110} width={400} height={190} rx={14} fill="#BFE6FF" stroke={INK} strokeWidth={6} />
    <CasaMini x={230} y={220} s={1.05} />
    {ocupado && <g><rect x={290} y={122} width={130} height={44} rx={10} fill="#E0443A" stroke={INK} strokeWidth={5} /><Tx x={355} y={154} s={24} fill="#fff">OCUPADO</Tx></g>}
    <Tx x={40} y={350} s={28} anchor="start" fill="#7A6A5A">AVALIAÇÃO</Tx>
    <Tx x={420} y={350} s={36} anchor="end" fill={lance ? '#9A9AA6' : INK}>{aval}</Tx>
    {lance && <path d="M250 340 H420" stroke="#E0443A" strokeWidth={6} />}
    <Tx x={40} y={420} s={28} anchor="start" fill="#7A6A5A">LANCE</Tx>
    <Tx x={420} y={424} s={48} anchor="end" fill="#2c9877">{lance ? valor : '—'}</Tx>
    <rect x={60} y={470} width={340} height={84} rx={42} fill="#2c9877" stroke={INK} strokeWidth={7} />
    <Tx x={230} y={524} s={34} fill="#fff">DAR LANCE</Tx>
    {arrematado > 0 && <g transform={`translate(230 300) scale(${1.3 - 0.3 * Math.min(1, arrematado)})`}>
      <rect x={-200} y={-50} width={400} height={100} rx={16} fill="rgba(255,253,245,0.9)" stroke="#2c9877" strokeWidth={12} />
      <Tx x={0} y={20} s={50} fill="#2c9877" max={360}>ARREMATADO ✓</Tx></g>}
  </svg>
);

/* boleto do condomínio atrasado */
export const Boleto: React.FC<{w?: number}> = ({w = 460}) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 460 304" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={292} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={64} s={32} fill="#7A6A5A">CONDOMÍNIO EM ATRASO</Tx>
    <Tx x={230} y={170} s={96} fill="#E0443A">R$ 12 MIL</Tx>
    {W(26, (i) => <rect key={i} x={40 + i * 15} y={210} width={i % 3 ? 6 : 10} height={60} fill={INK} />)}
  </svg>
);

/* documento genérico com linhas e destaque */
export const Papel: React.FC<{w?: number; title: string; lines: string[]; hi?: number; color?: string; ok?: boolean}> = ({w = 460, title, lines, hi = -1, color = '#1E3A8A', ok}) => (
  <svg width={w} height={w * 1.0} viewBox="0 0 460 460" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={448} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 26 a20 20 0 0 1 20 -20 h408 a20 20 0 0 1 20 20 v70 H6 Z" fill={color} stroke={INK} strokeWidth={10} />
    <Tx x={230} y={66} s={34} fill="#fff" max={410}>{title}</Tx>
    {lines.map((l, i) => (
      <g key={i} transform={`translate(0 ${130 + i * 92})`}>
        {i === hi && <rect x={24} y={-6} width={412} height={78} rx={12} fill="#FFF6A8" stroke="#F2B040" strokeWidth={5} />}
        <Tx x={40} y={46} s={30} anchor="start" max={380} fill={i === hi ? '#7A4A2A' : '#5A5A66'}>{l}</Tx>
      </g>
    ))}
    {ok && <g transform="translate(380 400)"><circle r={40} fill="#2c9877" stroke={INK} strokeWidth={7} />
      <path d="M-18 0 L-5 14 L20 -14" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </svg>
);

/* calendário de 60 dias correndo */
export const Dias60: React.FC<{w?: number; k: number}> = ({w = 420, k}) => (
  <svg width={w} height={w * 1.05} viewBox="0 0 400 420" style={{overflow: 'visible'}}>
    <rect x={10} y={30} width={380} height={380} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M10 60 a30 30 0 0 1 30 -30 h320 a30 30 0 0 1 30 30 v60 H10 Z" fill="#2f6fd0" stroke={INK} strokeWidth={10} />
    <Tx x={200} y={100} s={40} fill="#fff">PRAZO PRA SAIR</Tx>
    <Tx x={200} y={300} s={150}>{Math.round(60 * Math.min(1, k))}</Tx>
    <Tx x={200} y={375} s={44} fill="#2f6fd0">DIAS</Tx>
  </svg>
);

/* taxímetro da taxa de ocupação */
export const Taxa: React.FC<{w?: number; meses: number}> = ({w = 460, meses}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 460 322" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={310} rx={26} fill="#1E1E24" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={66} s={32} fill="#FFD84D">TAXA DE OCUPAÇÃO</Tx>
    <Tx x={230} y={176} s={100} fill="#5DFF8A">+1%</Tx>
    <Tx x={230} y={226} s={34} fill="#9A9AA6">DO VALOR, POR MÊS</Tx>
    <Tx x={230} y={290} s={36} fill="#5DFF8A">{`${Math.max(1, Math.floor(meses))}º MÊS`}</Tx>
  </svg>
);

/* conta inteira do leilão */
export const ContaInteira: React.FC<{w?: number; n: number}> = ({w = 480, n}) => {
  const L: [string, string, string][] = [['LANCE', 'R$ 200 MIL', '#1E120B'], ['CONDOMÍNIO', '+ R$ 12 MIL', '#E0443A'], ['DESOCUPAR', '+ CUSTO', '#E0443A']];
  return (
    <svg width={w} height={w * 0.9} viewBox="0 0 480 432" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={468} height={420} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <Tx x={240} y={66} s={36} fill="#7A6A5A">🧮 A CONTA INTEIRA</Tx>
      {L.map(([l, v, c], i) => i < n && <g key={l} transform={`translate(0 ${110 + i * 80})`}>
        <Tx x={34} y={44} s={32} anchor="start">{l}</Tx><Tx x={446} y={44} s={32} anchor="end" fill={c}>{v}</Tx></g>)}
      {n >= 4 && <g><path d="M30 352 H450" stroke={INK} strokeWidth={5} strokeDasharray="12 8" />
        <Tx x={240} y={404} s={40} fill="#E0662A">BARATO? FAZ A CONTA!</Tx></g>}
    </svg>
  );
};
