import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Dois milhões por engano". Tudo reto. */
const INK = '#1E120B';

/* celular com o Pix recebido / conta bloqueada */
export const PixRecebido: React.FC<{w?: number; blocked?: boolean; calls?: boolean}> = ({w = 420, blocked, calls}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <rect x={24} y={50} width={372} height={90} rx={14} fill={blocked ? '#E0443A' : '#2c9877'} />
    <Tx x={210} y={108} s={34} fill="#fff">{blocked ? '🔒 CONTA BLOQUEADA' : '✅ PIX RECEBIDO'}</Tx>
    <Tx x={210} y={220} s={30} fill="#5A5A66">{blocked ? 'SALDO INDISPONÍVEL' : 'VOCÊ RECEBEU'}</Tx>
    <Tx x={210} y={310} s={58} fill={blocked ? '#9A9AA6' : '#2c9877'} max={350}>R$ 2.000.000,00</Tx>
    <Tx x={210} y={380} s={26} fill="#7A6A5A">DE: EMPRESA XPTO LTDA</Tx>
    {calls !== undefined && <g><rect x={60} y={420} width={300} height={100} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
      <Tx x={210} y={482} s={34} fill={INK}>📞 0 LIGAÇÕES</Tx></g>}
    {blocked && <g><rect x={60} y={420} width={300} height={100} rx={20} fill="#FDE2DE" stroke="#E0443A" strokeWidth={7} />
      <Tx x={210} y={482} s={34} fill="#E0443A">POR ORDEM JUDICIAL</Tx></g>}
  </svg>
);

/* carimbo grande do dia */
export const DiaStamp: React.FC<{txt: string; k: number; col?: string}> = ({txt, k, col = '#1E3A8A'}) => (
  <div style={{transform: `scale(${k < 1 ? 1.4 - 0.4 * k : 1})`, font: '900 120px/1 Inter', color: col, background: 'rgba(255,253,245,0.94)', border: `14px solid ${col}`,
    borderRadius: 26, padding: '6px 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 0 rgba(0,0,0,0.3)'}}>{txt}</div>
);

/* balão de sonho */
export const Sonho: React.FC<{ico: string; txt: string}> = ({ico, txt}) => (
  <svg width={300} height={220} viewBox="0 0 300 220" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={7} fill="#fff">
      <circle cx={40} cy={206} r={10} /><circle cx={66} cy={180} r={16} />
      <path d="M70 150 q-60 -10 -50 -66 q0 -56 70 -56 q24 -44 82 -30 q56 -10 80 34 q46 22 22 80 q0 46 -58 46 q-34 22 -80 6 q-46 16 -66 -14 Z" />
    </g>
    <text x={150} y={102} fontSize={70} textAnchor="middle">{ico}</text>
    <Tx x={152} y={158} s={30} fill="#2c9877">{txt}</Tx>
  </svg>
);

/* papel (contrato, passagem, intimação) */
export const Folha: React.FC<{w?: number; title: string; big: string; sub?: string; color?: string; ok?: boolean}> = ({w = 420, title, big, sub, color = '#1E3A8A', ok}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 420 336" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={324} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 28 a22 22 0 0 1 22 -22 h364 a22 22 0 0 1 22 22 v64 H6 Z" fill={color} stroke={INK} strokeWidth={10} />
    <Tx x={210} y={64} s={32} fill="#fff" max={380}>{title}</Tx>
    <Tx x={210} y={190} s={64} fill={color} max={370}>{big}</Tx>
    {sub && <Tx x={210} y={262} s={30} fill="#5A5A66" max={370}>{sub}</Tx>}
    {ok && <g transform="translate(360 280)"><circle r={34} fill="#2c9877" stroke={INK} strokeWidth={6} />
      <path d="M-15 0 L-4 12 L17 -12" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </svg>
);

/* pilha de contas */
export const Contas: React.FC<{w?: number; n: number}> = ({w = 440, n}) => {
  const L: [string, string][] = [['ENTRADA DO CARRO', 'R$ 80 MIL'], ['VIAGEM', 'R$ 40 MIL'], ['DEVOLVER', 'R$ 2 MILHÕES']];
  return (
    <svg width={w} height={w * 1.05} viewBox="0 0 440 462" style={{overflow: 'visible'}}>
      {L.map(([l, v], i) => i < n && (
        <g key={l} transform={`translate(30 ${20 + i * 140})`}>
          <rect width={380} height={124} rx={16} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
          <Tx x={190} y={48} s={28} fill="#7A6A5A">{l}</Tx>
          <Tx x={190} y={102} s={50} fill="#E0443A">{v}</Tx>
        </g>
      ))}
    </svg>
  );
};

/* devolução pelo mesmo caminho */
export const Devolve: React.FC<{w?: number; k: number}> = ({w = 560, k}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 560 336" style={{overflow: 'visible'}}>
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 340} 40)`}>
        <rect width={220} height={220} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
        <text x={110} y={120} fontSize={90} textAnchor="middle">{i ? '🏢' : '📱'}</text>
        <Tx x={110} y={190} s={28} fill="#5A5A66">{i ? 'QUEM ERROU' : 'VOCÊ'}</Tx>
      </g>
    ))}
    <path d={`M230 150 H${230 + 100 * Math.min(1, k)}`} stroke="#2c9877" strokeWidth={14} strokeLinecap="round" />
    {k >= 1 && <path d="M310 125 L335 150 L310 175" fill="none" stroke="#2c9877" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
    <rect x={60} y={278} width={440} height={56} rx={28} fill="#2c9877" stroke={INK} strokeWidth={6} />
    <Tx x={280} y={318} s={30} fill="#fff">DEVOLVE PELO MESMO PIX ✓</Tx>
  </svg>
);
