import React from 'react';
import {INK} from './props';
import {T} from './props2';

/* Objetos do EP "Comanda perdida" — todo texto com largura máxima */

export const Comanda: React.FC<{w?: number}> = ({w = 200}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 200 280" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={188} height={268} rx={14} fill="#FFF6DC" stroke={INK} strokeWidth={9} />
    <rect x={6} y={6} width={188} height={60} rx={12} fill="#E36AD0" stroke={INK} strokeWidth={9} />
    <T x={100} y={50} s={30} fill="#fff" max={160}>COMANDA</T>
    <T x={100} y={120} s={44} max={160}>Nº 127</T>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={30} y={150 + i * 28} width={i === 3 ? 80 : 140} height={10} rx={5} fill="#D8CFB8" />)}
    <rect x={130} y={236} width={44} height={22} fill="#1E120B" />
  </svg>
);

export const Placa: React.FC<{w?: number; small?: string; big?: string; color?: string}> =
  ({w = 560, small = 'COMANDA PERDIDA', big = 'R$ 300', color = '#E0443A'}) => (
    <svg width={w} height={w * 0.6} viewBox="0 0 560 336" style={{overflow: 'visible'}}>
      <rect x={8} y={8} width={544} height={320} rx={26} fill={color} stroke={INK} strokeWidth={12} />
      <rect x={30} y={30} width={500} height={276} rx={16} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" />
      <T x={280} y={110} s={52} fill="#fff" max={470}>{small}</T>
      <T x={280} y={262} s={150} fill="#FFE11A" max={470}>{big}</T>
    </svg>
  );

/* plaquinha rasgando ao meio (k: 0 inteira → 1 separada) */
export const PlacaRasgada: React.FC<{w?: number; k: number}> = ({w = 560, k}) => {
  const half = (side: -1 | 1) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: w * 0.6,
      clipPath: side < 0 ? 'polygon(0 0, 52% 0, 46% 30%, 54% 55%, 47% 80%, 50% 100%, 0 100%)' : 'polygon(52% 0, 100% 0, 100% 100%, 50% 100%, 47% 80%, 54% 55%, 46% 30%)',
      transform: `translate(${side * k * 160}px, ${k * k * 260}px) rotate(${side * k * 28}deg)`, opacity: 1 - Math.max(0, k - 0.75) * 4}}>
      <Placa w={w} />
    </div>
  );
  return <div style={{position: 'relative', width: w, height: w * 0.6}}>{half(-1)}{half(1)}</div>;
};

export const Cup: React.FC<{w?: number; color?: string}> = ({w = 150, color = '#8A3A1E'}) => (
  <svg width={w} height={w * 1.5} viewBox="0 0 150 225" style={{overflow: 'visible'}}>
    <path d="M100 0 L80 70" stroke="#E0443A" strokeWidth={10} strokeLinecap="round" />
    <path d="M20 60 H130 L116 216 H34 Z" fill="#E8F4F8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M28 96 H122 L114 208 H36 Z" fill={color} />
    {[0, 1, 2].map((i) => <circle key={i} cx={50 + i * 25} cy={130 + i * 22} r={6} fill="#fff" opacity={0.6} />)}
  </svg>
);

export const Beer: React.FC<{w?: number}> = ({w = 110}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 110 143" style={{overflow: 'visible'}}>
    <path d="M84 50 h12 a14 14 0 0 1 0 50 h-12" fill="none" stroke={INK} strokeWidth={9} />
    <rect x={10} y={30} width={76} height={106} rx={10} fill="#F2B040" stroke={INK} strokeWidth={8} />
    <path d="M6 34 q14 -30 30 -10 q14 -24 30 -4 q16 -14 24 8 v10 h-84 Z" fill="#FFF8E8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </svg>
);

export const CCTV: React.FC<{w?: number; denied?: boolean}> = ({w = 320, denied = false}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 320 256" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <rect x={140} y={10} width={30} height={60} fill="#5A6470" />
      <path d="M40 70 H260 L230 150 H60 Z" fill="#D8DEE4" />
      <circle cx={230} cy={110} r={24} fill="#1E2A36" />
    </g>
    <circle cx={60} cy={95} r={10} fill={denied ? '#E0443A' : '#2AF07A'} />
    {denied && <g transform="translate(160 205)">
      <rect x={-150} y={-38} width={300} height={76} rx={14} fill="#E0443A" stroke={INK} strokeWidth={7} />
      <T x={0} y={18} s={44} fill="#fff" max={270}>ACESSO NEGADO</T>
    </g>}
  </svg>
);

export const Battery: React.FC<{w?: number; blink?: boolean}> = ({w = 230, blink = false}) => (
  <svg width={w} height={w * 1.8} viewBox="0 0 230 414" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={218} height={402} rx={34} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={20} y={40} width={190} height={340} rx={12} fill="#141820" />
    <g transform="translate(115 190)">
      <rect x={-50} y={-90} width={100} height={180} rx={12} fill="none" stroke="#fff" strokeWidth={8} />
      <rect x={-20} y={-104} width={40} height={14} rx={4} fill="#fff" />
      <rect x={-38} y={62} width={76} height={16} rx={4} fill={blink ? '#FF4A3D' : '#7A2A2A'} />
    </g>
    <T x={115} y={340} s={64} fill={blink ? '#FF4A3D' : '#FFB0A8'} max={180}>5%</T>
  </svg>
);

export const CardMachine: React.FC<{w?: number; value: string; ok?: boolean}> = ({w = 300, value, ok = true}) => (
  <svg width={w} height={w * 1.5} viewBox="0 0 300 450" style={{overflow: 'visible'}}>
    <rect x={8} y={8} width={284} height={434} rx={34} fill="#2C3E50" stroke={INK} strokeWidth={10} />
    <rect x={30} y={30} width={240} height={170} rx={12} fill="#DCF4E4" />
    <T x={150} y={100} s={56} max={220}>{value}</T>
    <T x={150} y={160} s={30} fill={ok ? '#2c9877' : '#E0443A'} max={220}>{ok ? 'APROVADO ✓' : 'NEGADO'}</T>
    {[0, 1, 2, 3].map((j) => [0, 1, 2].map((i) => <rect key={`${i}${j}`} x={46 + i * 74} y={226 + j * 50} width={60} height={38} rx={8} fill="#5A7088" />))}
  </svg>
);

export const Notepad: React.FC<{w?: number; lines: string[]}> = ({w = 360, lines}) => (
  <svg width={w} height={w * 1.15} viewBox="0 0 360 414" style={{overflow: 'visible'}}>
    <rect x={10} y={30} width={340} height={374} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={9} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={50 + i * 52} cy={30} r={12} fill="#888" stroke={INK} strokeWidth={5} />)}
    {lines.map((l, i) => <T key={i} x={40} y={110 + i * 70} s={44} anchor="start" fill="#2f6fd0" max={280}>{l}</T>)}
  </svg>
);
