import React from 'react';
import {Tx} from './pixprops';

/* Objetos do vídeo longo "Mega da Virada". Tudo reto. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
const NUMS = ['07', '15', '23', '38', '41', '56'];

/* bilhete da aposta */
export const Bilhete: React.FC<{w?: number; x?: boolean}> = ({w = 420, x}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 420 260" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={248} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={9} />
    <rect x={6} y={6} width={408} height={62} rx={14} fill="#209869" stroke={INK} strokeWidth={9} />
    <Tx x={210} y={50} s={32} fill="#fff">🎟️ MEGA DA VIRADA</Tx>
    {NUMS.map((n, i) => <g key={n}><circle cx={52 + i * 63} cy={130} r={26} fill="#E8F6EE" stroke="#209869" strokeWidth={5} />
      <Tx x={52 + i * 63} y={141} s={26} fill={INK}>{n}</Tx></g>)}
    <Tx x={210} y={214} s={24} fill="#7A6A5A">BOLÃO DA PORTARIA · 5 COTAS</Tx>
    {x && <g><path d="M60 40 L360 230 M360 40 L60 230" stroke="#E0443A" strokeWidth={22} strokeLinecap="round" />
      <rect x={90} y={100} width={240} height={64} rx={12} fill="#fff" stroke="#E0443A" strokeWidth={7} /><Tx x={210} y={146} s={36} fill="#E0443A">PRESCRITO</Tx></g>}
  </svg>
);

/* bolas do sorteio aparecendo */
export const Bolas: React.FC<{n: number; w?: number}> = ({n, w = 760}) => (
  <svg width={w} height={w * 0.3} viewBox="0 0 760 228" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={748} height={216} rx={30} fill="#1E3A2A" stroke={INK} strokeWidth={9} />
    {NUMS.map((nn, i) => <g key={nn} opacity={i < n ? 1 : 0.18}>
      <circle cx={78 + i * 121} cy={114} r={52} fill={i < n ? '#FFFDF5' : '#5A7A6A'} stroke={INK} strokeWidth={7} />
      <Tx x={78 + i * 121} y={134} s={50} fill="#209869">{i < n ? nn : '?'}</Tx></g>)}
  </svg>
);

/* valor grande */
export const Valor: React.FC<{v: string; sub?: string; col?: string; w?: number}> = ({v, sub, col = '#209869', w = 640}) => (
  <svg width={w} height={w * 0.36} viewBox="0 0 640 230" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={218} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    {sub && <Tx x={320} y={70} s={36} fill="#7A6A5A" max={580}>{sub}</Tx>}
    <Tx x={320} y={sub ? 170 : 140} s={84} fill={col} max={590}>{v}</Tx>
  </svg>
);

/* grupo de mensagens */
export type Msg = {de: string; txt: string; eu?: boolean};
export const Chat: React.FC<{msgs: Msg[]; w?: number; title?: string}> = ({msgs, w = 460, title = 'BOLÃO DA PORTARIA 🎟️'}) => (
  <svg width={w} height={w * 1.15} viewBox="0 0 460 530" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={518} rx={40} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={22} y={44} width={416} height={460} rx={14} fill="#ECE5DA" />
    <rect x={22} y={44} width={416} height={70} rx={14} fill="#128C7E" />
    <Tx x={230} y={90} s={28} fill="#fff" max={380}>{title}</Tx>
    {msgs.slice(-3).map((m, i) => (
      <g key={i} transform={`translate(${m.eu ? 110 : 40} ${140 + i * 118})`}>
        <rect width={310} height={100} rx={18} fill={m.eu ? '#DCF8C6' : '#fff'} stroke="#C8C0B0" strokeWidth={3} />
        <Tx x={18} y={32} s={22} anchor="start" fill={m.eu ? '#128C7E' : '#E0662A'}>{m.de}</Tx>
        <Tx x={18} y={74} s={26} anchor="start" fill={INK} max={280}>{m.txt}</Tx>
      </g>
    ))}
  </svg>
);

/* R$ 1 bi dividido por 5 */
export const Divide: React.FC<{k: number; w?: number}> = ({k, w = 640}) => (
  <svg width={w} height={w * 0.56} viewBox="0 0 640 360" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={628} height={348} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={320} y={78} s={50} fill="#209869">R$ 1 BI ÷ 5</Tx>
    {W(5, (i) => <g key={i} opacity={k > i / 5 ? 1 : 0.15} transform={`translate(${72 + i * 124} 170)`}>
      <path d="M-44 20 q0 -70 44 -70 q44 0 44 70 q0 50 -44 50 q-44 0 -44 -50 Z" fill="#E8B94A" stroke={INK} strokeWidth={6} />
      <path d="M-18 -54 l18 -20 l18 20" fill="#E8B94A" stroke={INK} strokeWidth={6} />
      <Tx x={0} y={36} s={34} fill={INK}>$</Tx></g>)}
    <Tx x={320} y={320} s={46} fill="#E0443A" max={580}>R$ 200 MILHÕES CADA</Tx>
  </svg>
);

/* metade do casal */
export const Metade: React.FC<{k: number; w?: number}> = ({k, w = 460}) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 460 436" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={424} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={70} s={36} fill={INK}>PARTE DO JAIR</Tx>
    <circle cx={230} cy={230} r={120} fill="#1E3A8A" stroke={INK} strokeWidth={8} />
    <path d={`M230 230 L230 110 A120 120 0 0 1 ${230 + 120 * Math.sin(Math.PI * k)} ${230 - 120 * Math.cos(Math.PI * k)} Z`} fill="#E36A8E" stroke={INK} strokeWidth={8} />
    <Tx x={160} y={240} s={30} fill="#fff">JAIR</Tx>
    {k > 0.5 && <Tx x={300} y={240} s={30} fill="#fff">NEIDE</Tx>}
    <Tx x={230} y={400} s={40} fill="#E36A8E">{k > 0.5 ? '50% É DA NEIDE' : ''}</Tx>
  </svg>
);

/* conta do imposto */
export const Imposto: React.FC<{n: number; w?: number}> = ({n, w = 560}) => {
  const L: [string, string, string][] = [['PRÊMIO BRUTO', 'R$ 1,43 BI', INK], ['IR 30% (RETIDO)', '− R$ 429 MI', '#E0443A'], ['O QUE A CAIXA ANUNCIA', 'R$ 1 BI ✓', '#209869']];
  return (
    <svg width={w} height={w * 0.72} viewBox="0 0 560 404" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={548} height={392} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      {L.map(([a, b, c], i) => <g key={a} opacity={i < n ? 1 : 0.15} transform={`translate(0 ${40 + i * 120})`}>
        <Tx x={40} y={40} s={28} anchor="start" fill="#7A6A5A">{a}</Tx>
        <Tx x={40} y={92} s={50} anchor="start" fill={c}>{b}</Tx>
        {i < 2 && <path d="M30 112 H530" stroke="#C8C0B0" strokeWidth={4} strokeDasharray="10 8" />}
      </g>)}
    </svg>
  );
};

/* celular com saldo */
export const Saldo: React.FC<{v: string; w?: number}> = ({v, w = 380}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#F4F1EA" />
    <rect x={24} y={48} width={332} height={84} rx={14} fill="#1E3A8A" />
    <Tx x={190} y={102} s={32} fill="#fff">🏦 SALDO</Tx>
    <Tx x={190} y={250} s={40} fill="#209869" max={310}>{v}</Tx>
    <Tx x={190} y={330} s={26} fill="#7A6A5A">PRÊMIO CREDITADO ✓</Tx>
  </svg>
);

/* tela falsa do golpista */
export const TaxaFalsa: React.FC<{pix?: boolean; w?: number}> = ({pix, w = 420}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 420 378" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={366} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <rect x={6} y={6} width={408} height={74} rx={24} fill="#E0662A" stroke={INK} strokeWidth={10} />
    <Tx x={210} y={56} s={30} fill="#fff">"GERENTE DA CAIXA"</Tx>
    <Tx x={210} y={140} s={28} fill="#5A5A66">TAXA DE LIBERAÇÃO</Tx>
    <Tx x={210} y={214} s={60} fill="#E0443A">R$ 20.000</Tx>
    {pix && <g><rect x={80} y={258} width={260} height={80} rx={20} fill="#32BCAD" stroke={INK} strokeWidth={6} />
      <Tx x={210} y={310} s={36} fill="#fff">PAGAR VIA PIX</Tx></g>}
  </svg>
);

/* lista com X (o que a Caixa NÃO pede) */
export const NaoPede: React.FC<{items: string[]; hi?: number; w?: number; title?: string}> = ({items, hi = -1, w = 520, title = 'A CAIXA NÃO PEDE'}) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 520 494" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={508} height={482} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 34 a28 28 0 0 1 28 -28 h452 a28 28 0 0 1 28 28 v58 H6 Z" fill="#E0443A" stroke={INK} strokeWidth={10} />
    <Tx x={260} y={66} s={36} fill="#fff">{title}</Tx>
    {items.map((it, i) => <g key={it} transform={`translate(0 ${126 + i * 90})`}>
      {i === hi && <rect x={24} y={-8} width={472} height={78} rx={14} fill="#FFF6A8" stroke="#F2B040" strokeWidth={5} />}
      <circle cx={80} cy={32} r={28} fill="#E0443A" stroke={INK} strokeWidth={5} />
      <path d="M68 20 L92 44 M92 20 L68 44" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      <Tx x={130} y={48} s={42} anchor="start" fill={INK}>{it}</Tx></g>)}
  </svg>
);

/* jornal */
export const Jornal: React.FC<{w?: number}> = ({w = 480}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 480 384" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={468} height={372} rx={10} fill="#F4EFE4" stroke={INK} strokeWidth={9} />
    <Tx x={240} y={60} s={40} fill={INK}>📰 JORNAL DO BAIRRO</Tx>
    <path d="M30 80 H450" stroke={INK} strokeWidth={5} />
    <Tx x={240} y={150} s={44} fill="#E0443A" max={420}>PORTEIRO GANHA</Tx>
    <Tx x={240} y={206} s={44} fill="#E0443A" max={420}>A MEGA DA VIRADA!</Tx>
    {W(4, (i) => <rect key={i} x={40} y={240 + i * 30} width={i % 2 ? 300 : 400} height={14} rx={7} fill="#C8C0B0" />)}
  </svg>
);

/* resumo final */
export const Resumo: React.FC<{n: number; w?: number}> = ({n, w = 600}) => {
  const L: [string, string, string][] = [['TONHÃO', 'RECEBEU A PARTE ✓', '#209869'], ['NEIDE', 'FICOU COM A METADE ❤️', '#E36A8E'], ['GOLPISTA', 'SEM NADA ✗', '#E0443A'], ['IRMÃO', 'SUMIU DE NOVO 💨', '#7A6A5A']];
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 600 480" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={588} height={468} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      {L.map(([a, b, c], i) => <g key={a} opacity={i < n ? 1 : 0.15} transform={`translate(0 ${30 + i * 108})`}>
        <Tx x={40} y={46} s={30} anchor="start" fill="#7A6A5A">{a}</Tx>
        <Tx x={40} y={90} s={40} anchor="start" fill={c} max={520}>{b}</Tx></g>)}
    </svg>
  );
};

/* lista do bolão do ano seguinte (sem o Jair) */
export const ListaBolao: React.FC<{w?: number}> = ({w = 460}) => (
  <svg width={w} height={w * 1.0} viewBox="0 0 460 460" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={448} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <rect x={6} y={6} width={448} height={76} rx={20} fill="#209869" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={58} s={34} fill="#fff">BOLÃO DA VIRADA 🎟️</Tx>
    {['1. TONHÃO ✓', '2. DONA CIDA ✓', '3. BETO ✓', '4. SEU LIMA ✓'].map((l, i) => <Tx key={l} x={50} y={150 + i * 72} s={40} anchor="start" fill={INK}>{l}</Tx>)}
    <Tx x={50} y={438} s={34} anchor="start" fill="#C8C0B0">5. ...</Tx>
  </svg>
);
