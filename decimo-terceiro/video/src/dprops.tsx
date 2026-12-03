import React from 'react';
import {Tx} from './pixprops';

/* Objetos do vídeo longo "O 13º da Dona Cida". Tudo reto. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));

/* lista presa na geladeira (riscando os itens) */
export const ListaGel: React.FC<{w?: number; n?: number; done?: number}> = ({w = 380, n = 3, done = 0}) => {
  const L = ['💳 PAGAR O CARTÃO', '✏️ MATERIAL ESCOLAR', '🍗 CEIA DE NATAL'];
  return (
    <svg width={w} height={w * 1.1} viewBox="0 0 380 418" style={{overflow: 'visible'}}>
      <rect x={10} y={14} width={360} height={396} rx={10} fill="#FFF6C9" stroke={INK} strokeWidth={8} />
      <circle cx={190} cy={22} r={20} fill="#E0443A" stroke={INK} strokeWidth={5} />
      <Tx x={190} y={96} s={40} fill="#1E3A8A">COM O 13º:</Tx>
      {W(n, (i) => <g key={i} transform={`translate(0 ${170 + i * 84})`}>
        <Tx x={36} y={0} s={30} anchor="start" fill={INK} max={310}>{L[i]}</Tx>
        {i < done && <path d="M30 -10 H350" stroke="#E0443A" strokeWidth={8} strokeLinecap="round" />}
      </g>)}
    </svg>
  );
};

/* celular com o app do banco */
export const App: React.FC<{w?: number; top?: string; v: string; sub?: string; col?: string}> = ({w = 380, top = '🏦 SALDO', v, sub, col = '#209869'}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#F4F1EA" />
    <rect x={24} y={48} width={332} height={84} rx={14} fill="#1E3A8A" />
    <Tx x={190} y={102} s={32} fill="#fff" max={300}>{top}</Tx>
    <Tx x={190} y={260} s={56} fill={col} max={310}>{v}</Tx>
    {sub && <Tx x={190} y={340} s={26} fill="#7A6A5A" max={310}>{sub}</Tx>}
  </svg>
);

/* prazos das duas parcelas */
export const Prazos: React.FC<{w?: number; n?: number}> = ({w = 600, n = 2}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 600 372" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={588} height={360} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 34 a28 28 0 0 1 28 -28 h532 a28 28 0 0 1 28 28 v56 H6 Z" fill="#1E3A8A" stroke={INK} strokeWidth={10} />
    <Tx x={300} y={66} s={36} fill="#fff">📆 PRAZOS DO 13º</Tx>
    {[['1ª PARCELA', 'ATÉ 30/11'], ['2ª PARCELA', 'ATÉ 20/12']].map(([a, b], i) => <g key={a} opacity={i < n ? 1 : 0.15} transform={`translate(0 ${150 + i * 120})`}>
      <Tx x={40} y={20} s={40} anchor="start" fill="#7A6A5A">{a}</Tx>
      <Tx x={560} y={20} s={50} anchor="end" fill="#209869">{b}</Tx></g>)}
  </svg>
);

/* calendário de dezembro: 20 é domingo, paga até sexta 18 */
export const Dez: React.FC<{w?: number; k?: number; marks?: number[]}> = ({w = 560, k = 0, marks}) => {
  const days = Array.from({length: 35}, (_, i) => i - 1);  // 1/12/2026 é terça
  const red = marks ?? (k >= 2 ? [18] : []);
  return (
    <svg width={w} height={w * 0.92} viewBox="0 0 560 516" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={548} height={504} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <path d="M6 32 a26 26 0 0 1 26 -26 h496 a26 26 0 0 1 26 26 v58 H6 Z" fill="#E0443A" stroke={INK} strokeWidth={10} />
      <Tx x={280} y={66} s={38} fill="#fff">DEZEMBRO 2026</Tx>
      {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => <Tx key={i} x={58 + i * 74} y={130} s={26} fill={i === 0 ? '#E0443A' : '#7A6A5A'}>{d}</Tx>)}
      {days.map((d, i) => d >= 1 && d <= 31 && <g key={i}>
        {red.includes(d) && <circle cx={58 + (i % 7) * 74} cy={168 + Math.floor(i / 7) * 70} r={30} fill="none" stroke="#E0443A" strokeWidth={7} />}
        {d === 20 && k >= 1 && <circle cx={58 + (i % 7) * 74} cy={168 + Math.floor(i / 7) * 70} r={30} fill="#FFE0DC" stroke="#E0443A" strokeWidth={5} />}
        <Tx x={58 + (i % 7) * 74} y={178 + Math.floor(i / 7) * 70} s={28} fill={i % 7 === 0 ? '#E0443A' : INK}>{d}</Tx>
        {d === 20 && k >= 2 && <path d={`M${36 + (i % 7) * 74} ${146 + Math.floor(i / 7) * 70} l44 44 m0 -44 l-44 44`} stroke="#E0443A" strokeWidth={7} strokeLinecap="round" />}
      </g>)}
    </svg>
  );
};

/* holerite: 1ª parcela sem desconto, 2ª com INSS (IR isento) */
export const Holerite: React.FC<{w?: number; n?: number; isento?: boolean}> = ({w = 600, n = 3, isento}) => {
  const L: [string, string, string][] = [['1ª PARCELA', 'SEM DESCONTO', '#209869'], ['2ª PARCELA', '– INSS', '#E0443A'],
    ['', isento ? 'IR: ISENTO ✓' : '– IMPOSTO DE RENDA', isento ? '#209869' : '#E0443A']];
  return (
    <svg width={w} height={w * 0.7} viewBox="0 0 600 420" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={588} height={408} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <path d="M6 30 a24 24 0 0 1 24 -24 h540 a24 24 0 0 1 24 24 v56 H6 Z" fill="#6b4024" stroke={INK} strokeWidth={10} />
      <Tx x={300} y={64} s={36} fill="#fff">🧾 HOLERITE DO 13º</Tx>
      {L.map(([a, b, c], i) => <g key={i} opacity={i < n ? 1 : 0.12} transform={`translate(0 ${160 + i * 92})`}>
        <Tx x={40} y={10} s={34} anchor="start" fill="#7A6A5A">{a}</Tx>
        <Tx x={560} y={10} s={40} anchor="end" fill={c} max={330}>{b}</Tx>
        {i < 2 && <path d="M30 46 H570" stroke="#E8DCC6" strokeWidth={4} />}</g>)}
    </svg>
  );
};

/* 12 meses: cada mês com 15 dias ou mais vale 1/12 */
export const Meses: React.FC<{w?: number; n: number; falta?: number}> = ({w = 620, n, falta = -1}) => {
  const M = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  return (
    <svg width={w} height={w * 0.62} viewBox="0 0 620 384" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={608} height={372} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <Tx x={310} y={66} s={38} fill="#1E3A8A">CADA MÊS = 1/12 DO 13º</Tx>
      {M.map((m, i) => { const on = i < n && i !== falta; return <g key={m} transform={`translate(${44 + (i % 6) * 92} ${110 + Math.floor(i / 6) * 124})`}>
        <rect width={78} height={100} rx={12} fill={i === falta ? '#FFE0DC' : on ? '#E3F5EC' : '#F0EBE0'} stroke={i === falta ? '#E0443A' : on ? '#2c9877' : '#C8C0B0'} strokeWidth={5} />
        <Tx x={39} y={40} s={22} fill="#7A6A5A">{m}</Tx>
        <Tx x={39} y={82} s={30} fill={i === falta ? '#E0443A' : on ? '#2c9877' : '#C8C0B0'}>{i === falta ? '✗' : on ? '✓' : '·'}</Tx></g>; })}
    </svg>
  );
};

/* lista genérica com marcações (resumo, ordem de pagamento) */
export const Lista13: React.FC<{w?: number; title: string; items: [string, string][]; n: number; head?: string}> = ({w = 620, title, items, n, head = '#209869'}) => {
  const h = 110 + items.length * 84;
  return (
    <svg width={w} height={w * h / 620} viewBox={`0 0 620 ${h}`} style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={608} height={h - 12} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <path d="M6 32 a26 26 0 0 1 26 -26 h556 a26 26 0 0 1 26 26 v56 H6 Z" fill={head} stroke={INK} strokeWidth={10} />
      <Tx x={310} y={66} s={36} fill="#fff" max={560}>{title}</Tx>
      {items.map(([a, c], i) => <g key={i} opacity={i < n ? 1 : 0.15} transform={`translate(0 ${150 + i * 84})`}>
        <Tx x={40} y={10} s={36} anchor="start" fill={c} max={540}>{a}</Tx></g>)}
    </svg>
  );
};

/* calendário do amigo secreto: 30/11 e 18/12 em vermelho */
export const CalAmigo: React.FC<{w?: number; k?: number}> = ({w = 520, k = 1}) => (
  <svg width={w} height={w * 0.82} viewBox="0 0 520 426" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={508} height={414} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h456 a26 26 0 0 1 26 26 v56 H6 Z" fill="#2c9877" stroke={INK} strokeWidth={10} />
    <Tx x={260} y={66} s={36} fill="#fff">🎁 CALENDÁRIO 2027</Tx>
    {[['NOV', '30', '1ª PARCELA'], ['DEZ', '18', '2ª PARCELA']].map(([m, d, s], i) => <g key={m} transform={`translate(${40 + i * 240} 120)`}>
      <rect width={200} height={240} rx={18} fill="#FFF" stroke={INK} strokeWidth={6} />
      <Tx x={100} y={50} s={34} fill="#7A6A5A">{m}</Tx>
      <Tx x={100} y={160} s={100} fill={INK}>{d}</Tx>
      <Tx x={100} y={216} s={24} fill="#E0443A">{s}</Tx>
      {k > 0 && <ellipse cx={100} cy={124} rx={80 * Math.min(1, k)} ry={66 * Math.min(1, k)} fill="none" stroke="#E0443A" strokeWidth={10} />}
    </g>)}
  </svg>
);
