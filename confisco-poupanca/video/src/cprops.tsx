import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Confisco da poupança". Tudo reto. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));

export type CMsg = {from: string; txt: string[]; red?: boolean; video?: boolean};
/* celular com o grupo da família / mensagens */
export const Grupo: React.FC<{w?: number; title?: string; msgs: CMsg[]; buzz?: number}> = ({w = 420, title = 'FAMÍLIA ❤️', msgs, buzz = 0}) => {
  let y = 170;
  return (
    <svg width={w} height={w * 1.5} viewBox="0 0 420 630" style={{overflow: 'visible'}}>
      <g transform={buzz ? `translate(${Math.sin(buzz * 9) * 6} 0)` : undefined}>
        <rect x={6} y={6} width={408} height={618} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
        <rect x={24} y={50} width={372} height={536} rx={14} fill="#ECE5DA" />
        <rect x={24} y={50} width={372} height={90} rx={14} fill="#1F7A55" />
        <Tx x={210} y={108} s={34} fill="#fff">{title}</Tx>
        {msgs.map((m, i) => {
          const h = 56 + m.txt.length * 38 + (m.video ? 120 : 0);
          const g = <g key={i} transform={`translate(40 ${y})`}>
            <rect width={340} height={h} rx={18} fill="#fff" stroke={m.red ? '#E0443A' : INK} strokeWidth={m.red ? 7 : 5} />
            <Tx x={18} y={36} s={22} anchor="start" fill="#2c9877">{m.from}</Tx>
            {m.video && <g transform="translate(18 50)"><rect width={304} height={110} rx={10} fill="#1E1E24" />
              <polygon points="140,30 140,80 180,55" fill="#fff" /><Tx x={152} y={104} s={20} fill="#FFD84D">▶ VÍDEO URGENTE</Tx></g>}
            {m.txt.map((l, j) => <Tx key={j} x={18} y={(m.video ? 190 : 72) + j * 38} s={28} anchor="start" fill={m.red ? '#E0443A' : INK} max={304}>{l}</Tx>)}
          </g>;
          y += h + 14;
          return g;
        })}
      </g>
    </svg>
  );
};

/* cartão da poupança */
export const Poupanca: React.FC<{w?: number; v?: string; lock?: number; sub?: string}> = ({w = 460, v = 'R$ 40.000', lock = 0, sub = 'JUNTOU A VIDA INTEIRA'}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 460 285" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={273} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={66} s={36} fill="#7A6A5A">🐷 POUPANÇA</Tx>
    <Tx x={230} y={170} s={92} fill={lock > 0.5 ? '#9A9AA6' : '#2c9877'} max={410}>{v}</Tx>
    <Tx x={230} y={240} s={30} fill={lock > 0.5 ? '#E0443A' : '#2c9877'}>{lock > 0.5 ? '🔒 TRAVADA' : sub}</Tx>
  </svg>
);

/* documento (medida provisória / projeto de lei) */
export const Doc: React.FC<{w?: number; title: string; lines: [string, boolean?][]; color?: string}> = ({w = 480, title, lines, color = '#1E3A8A'}) => (
  <svg width={w} height={w * 1.0} viewBox="0 0 480 480" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={468} height={468} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 26 a20 20 0 0 1 20 -20 h428 a20 20 0 0 1 20 20 v74 H6 Z" fill={color} stroke={INK} strokeWidth={10} />
    <Tx x={240} y={68} s={36} fill="#fff" max={420}>{title}</Tx>
    {lines.map(([l, ok], i) => (
      <g key={i} transform={`translate(0 ${140 + i * 104})`}>
        <rect x={30} y={0} width={420} height={84} rx={14} fill={ok === undefined ? '#F4F1EA' : ok ? '#DCF5E6' : '#FDE2DE'} stroke={ok === undefined ? '#C8C0B0' : ok ? '#2c9877' : '#E0443A'} strokeWidth={6} />
        <Tx x={50} y={54} s={32} anchor="start" max={330}>{l}</Tx>
        {ok !== undefined && <Tx x={418} y={56} s={40} fill={ok ? '#2c9877' : '#E0443A'}>{ok ? '✓' : '✗'}</Tx>}
      </g>
    ))}
  </svg>
);

/* calendário de ano */
export const Ano: React.FC<{w?: number; ano: string; sub?: string}> = ({w = 400, ano, sub}) => (
  <svg width={w} height={w * 1.05} viewBox="0 0 400 420" style={{overflow: 'visible'}}>
    <rect x={10} y={30} width={380} height={380} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M10 60 a30 30 0 0 1 30 -30 h320 a30 30 0 0 1 30 30 v60 H10 Z" fill="#E0443A" stroke={INK} strokeWidth={10} />
    <rect x={90} y={6} width={24} height={56} rx={12} fill="#8C8C8C" stroke={INK} strokeWidth={8} /><rect x={286} y={6} width={24} height={56} rx={12} fill="#8C8C8C" stroke={INK} strokeWidth={8} />
    <Tx x={200} y={100} s={42} fill="#fff">ANO</Tx>
    <Tx x={200} y={290} s={130}>{ano}</Tx>
    {sub && <Tx x={200} y={370} s={34} fill="#E0443A" max={340}>{sub}</Tx>}
  </svg>
);

/* site do Banco Central: Valores a Receber */
export const AppBC: React.FC<{w?: number; gratis?: boolean}> = ({w = 420, gratis}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <rect x={24} y={50} width={372} height={110} rx={14} fill="#1E3A8A" />
    <Tx x={210} y={98} s={28} fill="#fff">🏛️ BANCO CENTRAL</Tx>
    <Tx x={210} y={138} s={30} fill="#FFD84D">VALORES A RECEBER</Tx>
    <rect x={50} y={200} width={320} height={64} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
    <Tx x={70} y={244} s={28} anchor="start" fill="#7A6A5A">CPF: ***.***.***-**</Tx>
    <rect x={70} y={290} width={280} height={74} rx={37} fill="#2c9877" stroke={INK} strokeWidth={6} />
    <Tx x={210} y={338} s={32} fill="#fff">CONSULTAR</Tx>
    {gratis && <g><rect x={70} y={400} width={280} height={110} rx={22} fill="#DCF5E6" stroke="#2c9877" strokeWidth={7} />
      <Tx x={210} y={448} s={34} fill="#2c9877">✓ SITE OFICIAL</Tx>
      <Tx x={210} y={490} s={34} fill="#2c9877">É DE GRAÇA</Tx></g>}
  </svg>
);
