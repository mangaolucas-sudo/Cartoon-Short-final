import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "R$ 412 à toa": extrato, cartões de valor, contador, streamings, app de cancelamento, sacolas. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));

export type Linha = {l: string; v: string; on?: number; bad?: boolean};
export const LINHAS: Linha[] = [
  {l: '3 STREAMINGS', v: '−R$ 85'}, {l: 'ACADEMIA', v: '−R$ 99'}, {l: 'TAXAS DE ENTREGA', v: '−R$ 140'},
  {l: 'SEGURO DO CARTÃO', v: '−R$ 29,90', bad: true}, {l: 'PACOTE DO BANCO', v: '−R$ 58', bad: true},
];
/* extrato no notebook: linhas marcadas (on 0→1 risca de marca-texto) + total */
export const Extrato: React.FC<{w?: number; lines: Linha[]; total?: string; totalOn?: number; nova?: number}> = ({w = 460, lines, total, totalOn = 0, nova = 0}) => {
  const H = 150 + lines.length * 76 + (nova > 0 ? 76 : 0) + (total ? 110 : 20);
  return (
    <svg width={w} height={w * H / 500} viewBox={`0 0 500 ${H}`} style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={488} height={H - 12} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <path d="M6 32 a26 26 0 0 1 26 -26 h436 a26 26 0 0 1 26 26 v70 H6 Z" fill="#7A3EA8" stroke={INK} strokeWidth={10} />
      <Tx x={250} y={72} s={38} fill="#fff">🏦 EXTRATO DO MÊS</Tx>
      {[...lines, ...(nova > 0 ? [{l: 'COBRANÇA NOVA ???', v: '−R$ 39,90', on: nova, bad: true}] : [])].map((ln, i) => {
        const y = 130 + i * 76; const on = Math.max(0, Math.min(1, ln.on ?? 0));
        return (
          <g key={i}>
            {on > 0 && <rect x={22} y={y} width={456 * on} height={62} rx={10} fill={ln.bad ? 'rgba(224,68,58,0.28)' : 'rgba(255,216,77,0.55)'} />}
            {ln.bad && on >= 1 && <g transform={`translate(50 ${y + 31})`}><circle r={20} fill="#E0443A" stroke={INK} strokeWidth={4} />
              <path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>}
            <Tx x={ln.bad && on >= 1 ? 80 : 36} y={y + 44} s={30} anchor="start" max={ln.bad && on >= 1 ? 220 : 260}>{ln.l}</Tx>
            <Tx x={466} y={y + 44} s={32} anchor="end" fill="#E0443A">{ln.v}</Tx>
          </g>
        );
      })}
      {total && <g opacity={Math.min(1, totalOn)}>
        <path d={`M24 ${H - 112} H476`} stroke={INK} strokeWidth={5} strokeDasharray="12 8" />
        <rect x={40} y={H - 96} width={420} height={76} rx={18} fill="#E0443A" stroke={INK} strokeWidth={7} />
        <Tx x={250} y={H - 44} s={46} fill="#fff">{total}</Tx>
      </g>}
    </svg>
  );
};

/* cartão grande de valor (salário, saldo, total) */
export const Valor: React.FC<{w?: number; top: string; v: string; col?: string; sub?: string}> = ({w = 460, top, v, col = '#2c9877', sub}) => (
  <svg width={w} height={w * (sub ? 0.62 : 0.5)} viewBox={`0 0 460 ${sub ? 285 : 230}`} style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={sub ? 273 : 218} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={70} s={36} fill="#7A6A5A">{top}</Tx>
    <Tx x={230} y={170} s={92} fill={col} max={410}>{v}</Tx>
    {sub && <Tx x={230} y={245} s={34} fill={col}>{sub}</Tx>}
  </svg>
);

/* contador que rola até o valor */
export const Contador: React.FC<{w?: number; k: number; to: number; prefix?: string; suffix?: string; col?: string}> = ({w = 520, k, to, prefix = '−R$ ', suffix = '', col = '#E0443A'}) => {
  const v = Math.round(to * Math.min(1, Math.max(0, k)));
  return (
    <svg width={w} height={w * 0.42} viewBox="0 0 520 218" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={508} height={206} rx={30} fill="#1E1E24" stroke={INK} strokeWidth={10} />
      <Tx x={260} y={140} s={110} fill={col} max={470}>{`${prefix}${v.toLocaleString('pt-BR')}${suffix}`}</Tx>
      <Tx x={260} y={192} s={30} fill="#9A9AA6">{suffix ? '' : 'POR MÊS'}</Tx>
    </svg>
  );
};

/* três streamings (marcas genéricas) */
export const Streams: React.FC<{w?: number; cut?: number[]}> = ({w = 600, cut = [0, 0, 0]}) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 600 252" style={{overflow: 'visible'}}>
    {[['TV+', '#E0443A'], ['FLIX', '#2f6fd0'], ['PLAY', '#2c9877']].map(([n, c], i) => {
      const k = Math.min(1, cut[i] ?? 0);
      return (
        <g key={n} transform={`translate(${10 + i * 200} 0)`}>
          <g transform={`translate(0 ${k * 60})`} opacity={1 - k * 0.6}>
            <rect x={0} y={20} width={180} height={210} rx={22} fill={c} stroke={INK} strokeWidth={8} />
            <Tx x={90} y={140} s={48} fill="#fff">{n}</Tx>
            <Tx x={90} y={200} s={26} fill="#FFE8B8">R$ 28/MÊS</Tx>
          </g>
          {k > 0 && <path d={`M-10 ${125} L${-10 + 200 * k} 125`} stroke="#fff" strokeWidth={10} strokeDasharray="14 10" />}
        </g>
      );
    })}
  </svg>
);

/* app com botão de cancelar e canais */
export const CancelApp: React.FC<{w?: number; done?: number; press?: boolean}> = ({w = 420, done = 0, press}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <rect x={24} y={50} width={372} height={90} rx={14} fill="#1E3A8A" />
    <Tx x={210} y={108} s={32} fill="#fff">🏦 MEU BANCO</Tx>
    <Tx x={210} y={200} s={30} fill="#5A5A66">PACOTE DE SERVIÇOS</Tx>
    <Tx x={210} y={262} s={56} fill="#E0443A">R$ 58/MÊS</Tx>
    {done <= 0
      ? <g transform={press ? 'translate(210 380) scale(0.93) translate(-210 -380)' : undefined}>
          <rect x={60} y={340} width={300} height={84} rx={42} fill={press ? '#B8302A' : '#E0443A'} stroke={INK} strokeWidth={7} />
          <Tx x={210} y={394} s={34} fill="#fff">CANCELAR</Tx></g>
      : <g opacity={Math.min(1, done)}>
          <rect x={44} y={320} width={332} height={130} rx={22} fill="#DCF5E6" stroke="#2c9877" strokeWidth={7} />
          <Tx x={210} y={378} s={40} fill="#2c9877">✓ CANCELADO</Tx>
          <Tx x={210} y={424} s={32} fill="#2c9877">NA HORA</Tx>
        </g>}
  </svg>
);

/* sacolas de delivery empilhando */
export const Sacolas: React.FC<{w?: number; n: number}> = ({w = 360, n}) => (
  <svg width={w} height={w} viewBox="0 0 360 360" style={{overflow: 'visible'}}>
    {W(Math.min(8, n), (i) => {
      const x = 70 + (i % 4) * 72, y = 300 - Math.floor(i / 4) * 110;
      return <g key={i} stroke={INK} strokeWidth={6}>
        <path d={`M${x - 30} ${y} l6 -80 h48 l6 80 Z`} fill={['#E0443A', '#F2B040', '#2c9877', '#9A6AC8'][i % 4]} />
        <path d={`M${x - 14} ${y - 80} q14 -26 28 0`} fill="none" />
      </g>;
    })}
  </svg>
);
