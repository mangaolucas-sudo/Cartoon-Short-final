import React from 'react';
import {INK} from './props';
import {T} from './props2';

/* Objetos do EP "Bilhete premiado" — todo texto com largura máxima */

const ticketBody = (w: number) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 560 280" style={{overflow: 'visible', display: 'block'}}>
    <path d="M10 10 H550 V110 a30 30 0 0 0 0 60 V270 H10 V170 a30 30 0 0 0 0 -60 Z" fill="#FFD84A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M150 20 V260" stroke="#C99A1E" strokeWidth={5} strokeDasharray="10 10" />
    {[0, 1, 2].map((i) => <path key={i} transform={`translate(80 ${70 + i * 70}) scale(${i === 1 ? 1.2 : 0.9})`}
      d="M0 -24 L7 -7 L24 -7 L10 4 L15 22 L0 11 L-15 22 L-10 4 L-24 -7 L-7 -7 Z" fill="#E0662A" stroke={INK} strokeWidth={4} />)}
    <T x={350} y={92} s={52} fill="#B8302A" max={370}>PREMIADO</T>
    <T x={350} y={190} s={84} fill={INK} max={370}>R$ 500.000</T>
    <T x={350} y={245} s={26} fill="#8A6A2A" max={370}>Nº 07 · 21 · 44 · 58</T>
  </svg>
);

export const Bilhete: React.FC<{w?: number; shine?: number}> = ({w = 560, shine = 0}) => (
  <div style={{position: 'relative', width: w, height: w * 0.5}}>
    {ticketBody(w)}
    {shine > 0 && <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 8, pointerEvents: 'none',
      WebkitMaskImage: 'linear-gradient(#000,#000)'}}>
      <div style={{position: 'absolute', top: -40, bottom: -40, width: 70, left: `${-20 + shine * 120}%`, transform: 'rotate(18deg)',
        background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.85), rgba(255,255,255,0))'}} />
    </div>}
  </div>
);

/* bilhete rasgando ao meio (k: 0 inteiro → 1 separado) */
export const BilheteRasgado: React.FC<{w?: number; k: number}> = ({w = 520, k}) => {
  const half = (side: -1 | 1) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: w * 0.5,
      clipPath: side < 0 ? 'polygon(0 0, 52% 0, 47% 30%, 54% 55%, 46% 80%, 50% 100%, 0 100%)' : 'polygon(52% 0, 100% 0, 100% 100%, 50% 100%, 46% 80%, 54% 55%, 47% 30%)',
      transform: `translate(${side * k * 150}px, ${k * k * 220}px) rotate(${side * k * 26}deg)`, opacity: 1 - Math.max(0, k - 0.8) * 5}}>
      {ticketBody(w)}
    </div>
  );
  return <div style={{position: 'relative', width: w, height: w * 0.5}}>{half(-1)}{half(1)}</div>;
};

export const Documento: React.FC<{w?: number; x?: number}> = ({w = 420, x = 1}) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 420 277" style={{overflow: 'visible'}}>
    <rect x={8} y={8} width={404} height={261} rx={20} fill="#DCEEDD" stroke={INK} strokeWidth={9} />
    <rect x={8} y={8} width={404} height={56} rx={16} fill="#2c9877" stroke={INK} strokeWidth={9} />
    <T x={210} y={48} s={30} fill="#fff" max={370}>DOCUMENTO</T>
    <rect x={30} y={86} width={110} height={140} rx={10} fill="#C9C2B8" stroke={INK} strokeWidth={5} />
    <circle cx={85} cy={136} r={26} fill="#8A7A6A" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={164} y={100 + i * 36} width={i === 3 ? 120 : 220} height={14} rx={7} fill="#9AB8A0" />)}
    {x > 0 && <g stroke="#E0443A" strokeWidth={22} strokeLinecap="round" opacity={x}>
      <path d={`M40 40 L${40 + 340 * Math.min(1, x * 2)} ${40 + 200 * Math.min(1, x * 2)}`} />
      {x > 0.5 && <path d={`M380 40 L${380 - 340 * Math.min(1, (x - 0.5) * 2)} ${40 + 200 * Math.min(1, (x - 0.5) * 2)}`} />}
    </g>}
  </svg>
);

export const PhoneCheck: React.FC<{w?: number; ok: number}> = ({w = 260, ok}) => (
  <svg width={w} height={w * 1.8} viewBox="0 0 260 468" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={248} height={456} rx={36} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={22} y={44} width={216} height={380} rx={12} fill={ok > 0 ? '#E8F8EE' : '#DCEAF2'} />
    <T x={130} y={100} s={26} fill="#5A6470" max={200}>CONFERINDO...</T>
    <rect x={50} y={130} width={160 * Math.min(1, ok + 0.3)} height={16} rx={8} fill="#2c9877" />
    {ok > 0 && <g transform={`translate(130 260) scale(${Math.min(1, ok * 1.4)})`}>
      <circle r={70} fill="#2c9877" stroke={INK} strokeWidth={8} />
      <path d="M-34 2 L-10 26 L38 -24" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    </g>}
    {ok > 0 && <T x={130} y={386} s={40} fill="#2c9877" max={200}>PREMIADO</T>}
  </svg>
);

export const CartaoPedido: React.FC<{w?: number}> = ({w = 600}) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 600 330" style={{overflow: 'visible'}}>
    <rect x={8} y={8} width={584} height={314} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
    <T x={300} y={110} s={48} fill={INK} max={530}>Ele só quer de você:</T>
    <T x={300} y={250} s={130} fill="#E0443A" max={530}>R$ 2.000</T>
  </svg>
);

export const Botoes: React.FC<{w?: number; pulse: number}> = ({w = 640, pulse}) => (
  <svg width={w} height={w * 0.36} viewBox="0 0 640 230" style={{overflow: 'visible'}}>
    {[['AJUDA', '#2c9877', 0], ['CORRE?', '#E0443A', 1]].map(([t, c, i]) => (
      <g key={t as string} transform={`translate(${(i as number) * 330 + 150} 115) scale(${1 + 0.05 * Math.sin(pulse + (i as number) * Math.PI)})`}>
        <rect x={-140} y={-80} width={280} height={160} rx={36} fill={c as string} stroke={INK} strokeWidth={10} />
        <rect x={-120} y={-68} width={240} height={40} rx={20} fill="#fff" opacity={0.25} />
        <T x={0} y={26} s={70} fill="#fff" max={240}>{t as string}</T>
      </g>
    ))}
  </svg>
);

export const Selo: React.FC<{w?: number}> = ({w = 520}) => (
  <svg width={w} height={w * 0.3} viewBox="0 0 520 156" style={{overflow: 'visible'}}>
    <rect x={8} y={8} width={504} height={140} rx={26} fill="#1A0E06" stroke="#FFE11A" strokeWidth={8} />
    <T x={260} y={98} s={62} fill="#FFE11A" max={460}>O BENTO RESOLVE</T>
  </svg>
);
