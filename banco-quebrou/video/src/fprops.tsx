import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Banco quebrou": app do banco, CDB, escudo do FGC, produtos cobertos, divisão dos R$ 300 mil,
   calendário de meses, cofres em dois bancos, app do FGC. Tudo reto. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const brl = (v: number) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

/* app do banco fictício: saldo, gráfico e estado travado */
export const AppBanco: React.FC<{w?: number; saldo: number; frozen?: number; grow?: number; offer?: boolean}> = ({w = 420, saldo, frozen = 0, grow = 0, offer}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <rect x={24} y={50} width={372} height={90} rx={14} fill={offer ? '#E0662A' : '#C08A1E'} />
    <Tx x={210} y={108} s={32} fill="#fff">{offer ? '🔥 BANCO NOVO' : '🏦 BANCO RENDÃO'}</Tx>
    {offer ? <>
      <Tx x={210} y={220} s={34} fill="#5A5A66">CDB PAGANDO</Tx>
      <Tx x={210} y={320} s={92} fill="#E0443A">150%</Tx>
      <Tx x={210} y={380} s={40} fill="#E0443A">DO CDI 🔥</Tx>
      <rect x={70} y={430} width={280} height={74} rx={37} fill="#2c9877" stroke={INK} strokeWidth={6} />
      <Tx x={210} y={478} s={32} fill="#fff">INVESTIR</Tx>
    </> : <>
      <Tx x={210} y={196} s={28} fill="#5A5A66">CDB · 140% DO CDI</Tx>
      <Tx x={210} y={270} s={64} fill={frozen > 0.5 ? '#9A9AA6' : '#2c9877'} max={340}>{brl(saldo)}</Tx>
      {frozen <= 0.5 && <g>
        <path d={`M60 470 ${W(8, (i) => `L${60 + (i + 1) * 38} ${470 - (i + 1) * 12 * Math.min(1, grow + 0.3) - (i % 2) * 6}`).join(' ')}`} fill="none" stroke="#2c9877" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 480 H372" stroke="#C8C0B0" strokeWidth={4} />
        <Tx x={210} y={530} s={30} fill="#2c9877">▲ RENDENDO</Tx>
      </g>}
      {frozen > 0.5 && <g opacity={Math.min(1, (frozen - 0.5) * 2)}>
        <rect x={50} y={310} width={320} height={190} rx={20} fill="#FDE2DE" stroke="#E0443A" strokeWidth={7} />
        <Tx x={210} y={392} s={70}>🔒</Tx>
        <Tx x={210} y={462} s={36} fill="#E0443A">INDISPONÍVEL</Tx>
      </g>}
    </>}
  </svg>
);

/* cartão do CDB "turbinado" */
export const CdbCard: React.FC<{w?: number}> = ({w = 440}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 440 273" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={428} height={261} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={220} y={70} s={36} fill="#7A6A5A">CDB DO BANCO RENDÃO</Tx>
    <Tx x={220} y={170} s={96} fill="#E0662A">140%</Tx>
    <Tx x={220} y={232} s={40} fill="#E0662A">DO CDI 🔥</Tx>
  </svg>
);

/* escudo do FGC com régua até R$ 250 mil */
export const EscudoFGC: React.FC<{w?: number; fill?: number; juros?: boolean}> = ({w = 520, fill = 0, juros}) => (
  <svg width={w} height={w * 1.05} viewBox="0 0 520 546" style={{overflow: 'visible'}}>
    <path d="M260 10 L480 80 V260 Q480 440 260 536 Q40 440 40 260 V80 Z" fill="#1E3A8A" stroke={INK} strokeWidth={12} />
    <path d="M260 46 L446 104 V260 Q446 412 260 496 Q74 412 74 260 V104 Z" fill="#2f6fd0" />
    <Tx x={260} y={170} s={110} fill="#FFD84D">FGC</Tx>
    <Tx x={260} y={222} s={28} fill="#fff">FUNDO GARANTIDOR</Tx>
    <Tx x={260} y={256} s={28} fill="#fff">DE CRÉDITOS</Tx>
    {fill > 0 && <g>
      <rect x={110} y={300} width={300} height={60} rx={30} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={116} y={306} width={288 * Math.min(1, fill)} height={48} rx={24} fill="#2c9877" />
      <Tx x={260} y={345} s={30} fill={fill > 0.55 ? '#fff' : INK}>ATÉ R$ 250 MIL</Tx>
      <Tx x={260} y={405} s={28} fill="#FFD84D">POR CPF · POR BANCO</Tx>
      {juros && <Tx x={260} y={450} s={28} fill="#5DFF8A">+ JUROS ✓</Tx>}
    </g>}
  </svg>
);

/* produtos cobertos */
export const PRODUTOS = ['CONTA CORRENTE', 'POUPANÇA', 'CDB', 'LCI', 'LCA'];
export const Produtos: React.FC<{w?: number; n: number}> = ({w = 600, n}) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 600 570" style={{overflow: 'visible'}}>
    {PRODUTOS.map((p, i) => (
      <g key={p} transform={`translate(0 ${i * 112})`} opacity={i < n ? 1 : 0.2}>
        <rect x={6} y={6} width={588} height={96} rx={22} fill={i < n ? '#FFFDF5' : '#E8E0CC'} stroke={INK} strokeWidth={8} />
        <Tx x={40} y={70} s={46} anchor="start">{p}</Tx>
        {i < n && <g transform="translate(540 54)"><circle r={32} fill="#2c9877" stroke={INK} strokeWidth={6} />
          <path d="M-14 0 L-4 11 L16 -12" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>
    ))}
  </svg>
);

/* pilha de 6 maços (R$ 50 mil cada): 5 verdes voltam, 1 vai pra fila */
export const Divisao: React.FC<{w?: number; k: number; fila?: number}> = ({w = 600, k, fila = 0}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 600 540" style={{overflow: 'visible'}}>
    {W(6, (i) => {
      const last = i === 5;
      const dy = last ? -60 * fila : 0, dx = last ? 40 * fila : 0;
      return (
        <g key={i} transform={`translate(${10 + dx} ${450 - i * 74 + dy})`} opacity={last ? 1 - 0.3 * fila : 1}>
          <rect width={300} height={66} rx={12} fill={last && k > 0.5 ? '#F2B9B4' : '#7CC36B'} stroke={INK} strokeWidth={7} />
          <circle cx={46} cy={33} r={20} fill={last && k > 0.5 ? '#E8A09A' : '#A8DC98'} stroke={INK} strokeWidth={4} />
          <Tx x={180} y={46} s={36} fill={INK}>R$ 50 MIL</Tx>
        </g>
      );
    })}
    {k > 0 && <g opacity={Math.min(1, k)}>
      <rect x={330} y={300} width={260} height={84} rx={20} fill="#2c9877" stroke={INK} strokeWidth={7} />
      <Tx x={460} y={340} s={30} fill="#fff">R$ 250 MIL</Tx>
      <Tx x={460} y={372} s={26} fill="#fff">VOLTAM ✓</Tx>
    </g>}
    {fila > 0.5 && <g>
      <rect x={330} y={30} width={260} height={84} rx={20} fill="#E0443A" stroke={INK} strokeWidth={7} />
      <Tx x={460} y={70} s={30} fill="#fff">R$ 50 MIL</Tx>
      <Tx x={460} y={102} s={26} fill="#fff">NA FILA ⏳</Tx>
    </g>}
  </svg>
);

/* calendário de meses passando */
export const Meses: React.FC<{w?: number; k: number}> = ({w = 520, k}) => {
  const ms = ['NOV', 'DEZ', 'JAN'];
  const i = Math.min(2, Math.floor(k * 3));
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 520 416" style={{overflow: 'visible'}}>
      {ms.map((m, j) => (
        <g key={m} transform={`translate(${20 + j * 170} 40)`} opacity={j <= i ? 1 : 0.25}>
          <rect width={150} height={170} rx={18} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
          <rect width={150} height={52} rx={18} fill={j === 2 ? '#2c9877' : '#E0443A'} stroke={INK} strokeWidth={8} />
          <Tx x={75} y={38} s={30} fill="#fff">{m}</Tx>
          <Tx x={75} y={130} s={60}>{j === 2 ? '💸' : '⏳'}</Tx>
        </g>
      ))}
      <rect x={60} y={270} width={400} height={90} rx={45} fill="#1E1E24" stroke={INK} strokeWidth={8} />
      <Tx x={260} y={330} s={44} fill="#FFD84D">≈ 2 MESES</Tx>
    </svg>
  );
};

/* dinheiro dividido em dois bancos */
export const DoisCofres: React.FC<{w?: number; k: number}> = ({w = 620, k}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 620 384" style={{overflow: 'visible'}}>
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 320} 0)`} opacity={Math.min(1, k * 2)}>
        <path d="M30 110 L150 40 L270 110 Z" fill={i ? '#2f6fd0' : '#9A6AC8'} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {W(4, (j) => <rect key={j} x={56 + j * 52} y={120} width={30} height={110} fill="#E8E0CC" stroke={INK} strokeWidth={6} />)}
        <rect x={30} y={230} width={240} height={30} fill="#C8C0B0" stroke={INK} strokeWidth={6} />
        <Tx x={150} y={100} s={30} fill="#fff">{i ? 'BANCO B' : 'BANCO A'}</Tx>
        <rect x={40} y={280} width={220} height={60} rx={30} fill="#2c9877" stroke={INK} strokeWidth={6} />
        <Tx x={150} y={322} s={32} fill="#fff">R$ 150 MIL ✓</Tx>
      </g>
    ))}
  </svg>
);

/* celular com o app do FGC */
export const AppFGC: React.FC<{w?: number; anos?: boolean}> = ({w = 420, anos}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <rect x={24} y={50} width={372} height={90} rx={14} fill="#1E3A8A" />
    <Tx x={210} y={108} s={34} fill="#FFD84D">🛡️ APP DO FGC</Tx>
    <Tx x={210} y={200} s={30} fill="#5A5A66">PEDIR GARANTIA</Tx>
    <rect x={50} y={230} width={320} height={64} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
    <Tx x={70} y={274} s={28} anchor="start" fill="#7A6A5A">CPF: ***.***.***-**</Tx>
    <rect x={70} y={320} width={280} height={74} rx={37} fill="#2c9877" stroke={INK} strokeWidth={6} />
    <Tx x={210} y={368} s={32} fill="#fff">SOLICITAR</Tx>
    {anos && <g><rect x={60} y={420} width={300} height={100} rx={20} fill="#FFF6A8" stroke="#F2B040" strokeWidth={6} />
      <Tx x={210} y={466} s={30} fill="#7A4A2A">PRAZO PRA PEDIR</Tx>
      <Tx x={210} y={506} s={36} fill="#E0662A">ATÉ 5 ANOS</Tx></g>}
  </svg>
);
