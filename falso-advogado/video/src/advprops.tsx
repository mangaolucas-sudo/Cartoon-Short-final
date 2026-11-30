import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Falso advogado". Chat genérico (sem marca), pasta do processo, ficha do "advogado" com máscara,
   processo público, alvará, dois números e telefone discando. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
export const NPROC = '0012345-67.2024.5.02';
export const NUM_FALSO = '(11) 9 8765-0000';
export const NUM_REAL = '(11) 3333-2020';

/* rostinho do "advogado" (foto de perfil); evil = máscara caiu */
export const Foto: React.FC<{r?: number; evil?: number}> = ({r = 40, evil = 0}) => (
  <g>
    <circle r={r} fill={evil > 0.5 ? '#3A3A40' : '#DCEEF4'} stroke={INK} strokeWidth={r / 9} />
    <clipPath id={`cl${r}`}><circle r={r - 2} /></clipPath>
    <g clipPath={`url(#cl${r})`} transform={`scale(${r / 40})`}>
      <rect x={-30} y={18} width={60} height={40} rx={14} fill={evil > 0.5 ? '#1E1E24' : '#5A6470'} />
      {evil <= 0.5 && <path d="M-6 20 l6 18 l6 -18 Z" fill="#2c9877" />}
      <circle cx={0} cy={-4} r={20} fill="#f0c7a0" />
      {evil > 0.5
        ? <><path d="M-22 -10 q22 -26 44 0 v8 h-44 Z" fill="#1E1E24" /><rect x={-20} y={-8} width={40} height={10} fill="#1E1E24" />
            <circle cx={-7} cy={-3} r={3} fill="#fff" /><circle cx={7} cy={-3} r={3} fill="#fff" /></>
        : <><path d="M-20 -10 q20 -24 40 0 q-6 -10 -20 -10 q-14 0 -20 10 Z" fill="#4a2a14" />
            <circle cx={-7} cy={-4} r={2.6} fill={INK} /><circle cx={7} cy={-4} r={2.6} fill={INK} />
            <path d="M-6 6 q6 5 12 0" fill="none" stroke={INK} strokeWidth={2.4} /></>}
    </g>
  </g>
);

export type ZMsg = {txt: string[]; col?: string; big?: string; bigCol?: string};
/* celular com chat (genérico, sem marca) */
export const ZapPhone: React.FC<{w?: number; name?: string; msgs: ZMsg[]; typing?: boolean; t?: number; buzz?: number; numero?: string; badNum?: boolean}> =
  ({w = 420, name = 'DR. RICARDO · ADVOCACIA', msgs, typing, t = 0, buzz = 0, numero = NUM_FALSO, badNum}) => {
    let y = 180;
    return (
      <svg width={w} height={w * 1.5} viewBox="0 0 420 630" style={{overflow: 'visible'}}>
        <g transform={buzz ? `translate(${Math.sin(buzz * 9) * 6} 0)` : undefined}>
          <rect x={6} y={6} width={408} height={618} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
          <rect x={24} y={50} width={372} height={536} rx={14} fill="#ECE5DA" />
          <rect x={24} y={50} width={372} height={104} rx={14} fill="#1F7A55" />
          <g transform="translate(76 102)"><Foto r={34} /></g>
          <Tx x={122} y={96} s={24} fill="#fff" anchor="start" max={260}>{name}</Tx>
          <Tx x={122} y={130} s={22} fill={badNum ? '#FFD84D' : '#CFEFE0'} anchor="start">{numero}</Tx>
          {msgs.map((m, i) => {
            const h = 30 + m.txt.length * 36 + (m.big ? 60 : 0);
            const g = <g key={i} transform={`translate(44 ${y})`}>
              <rect width={332} height={h} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
              {m.txt.map((l, j) => <Tx key={j} x={18} y={44 + j * 36} s={28} anchor="start" fill={m.col ?? INK} max={300}>{l}</Tx>)}
              {m.big && <Tx x={166} y={44 + m.txt.length * 36 + 24} s={50} fill={m.bigCol ?? '#2c9877'} max={300}>{m.big}</Tx>}
            </g>;
            y += h + 16;
            return g;
          })}
          {typing && <g transform={`translate(44 ${y})`}>
            <rect width={130} height={56} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
            {W(3, (i) => <circle key={i} cx={36 + i * 30} cy={28} r={8} fill="#9A9AA6" opacity={0.4 + 0.6 * ((Math.sin(t * 10 - i) + 1) / 2)} />)}
          </g>}
        </g>
      </svg>
    );
  };

/* pasta do processo com carimbo */
export const Pasta: React.FC<{w?: number; stamp?: number}> = ({w = 400, stamp = 0}) => (
  <svg width={w} height={w * 0.85} viewBox="0 0 400 340" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <path d="M10 60 h120 l24 -30 h236 v290 H10 Z" fill="#E8B94A" />
      <rect x={30} y={70} width={340} height={240} rx={8} fill="#FFFDF5" strokeWidth={6} />
    </g>
    <Tx x={200} y={130} s={32}>PROCESSO TRABALHISTA</Tx>
    <Tx x={200} y={178} s={26} fill="#7A6A5A">Nº {NPROC}</Tx>
    <path d="M60 210 H340 M60 245 H300 M60 280 H320" stroke="#C8C0B0" strokeWidth={8} />
    {stamp > 0 && <g transform={`translate(220 235) rotate(-10) scale(${1.22 - 0.22 * Math.min(1, stamp)})`}>
      <rect x={-140} y={-46} width={280} height={92} rx={12} fill="rgba(44,152,119,0.12)" stroke="#2c9877" strokeWidth={10} />
      <Tx x={0} y={22} s={60} fill="#2c9877">GANHO ✓</Tx>
    </g>}
  </svg>
);

/* ficha do "advogado": a máscara cai e revela o golpista */
export const Ficha: React.FC<{w?: number; k: number}> = ({w = 440, k}) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 440 528" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={428} height={516} rx={30} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <g transform="translate(220 190)"><Foto r={120} evil={k} /></g>
    {k > 0 && k < 1 && <g transform={`translate(220 ${190 + k * 260}) rotate(${k * 40})`} opacity={1 - k}>
      <circle r={110} fill="#f0c7a0" stroke={INK} strokeWidth={8} /></g>}
    <Tx x={220} y={380} s={40} fill={k > 0.5 ? '#E0443A' : INK}>{k > 0.5 ? 'GOLPISTA' : 'DR. RICARDO'}</Tx>
    <Tx x={220} y={430} s={28} fill="#7A6A5A">{k > 0.5 ? 'NÚMERO NOVO' : 'ADVOCACIA'}</Tx>
    <Tx x={220} y={480} s={28} fill={k > 0.5 ? '#E0443A' : '#7A6A5A'}>{NUM_FALSO}</Tx>
  </svg>
);

/* processo público: campos que o golpista vê */
export const ProcPublico: React.FC<{w?: number; n: number}> = ({w = 560, n}) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 560 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={548} height={520} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h496 a26 26 0 0 1 26 26 v64 H6 Z" fill="#2f6fd0" stroke={INK} strokeWidth={10} />
    <Tx x={280} y={68} s={38} fill="#fff">🌐 CONSULTA PÚBLICA</Tx>
    {[['NÚMERO', NPROC], ['AUTOR', 'ANTÔNIO S.'], ['ADVOGADO', 'DR. RICARDO']].map(([l, v], i) => (
      <g key={i} transform={`translate(0 ${130 + i * 128})`}>
        <rect x={30} y={0} width={500} height={108} rx={16} fill={i < n ? '#FFF6A8' : '#F4F1EA'} stroke={i < n ? '#F2B040' : '#C8C0B0'} strokeWidth={6} />
        <Tx x={54} y={42} s={26} anchor="start" fill="#7A6A5A">{l}</Tx>
        <Tx x={54} y={88} s={38} anchor="start" max={380}>{v}</Tx>
        {i < n && <g transform="translate(480 54)"><circle r={30} fill="#E0443A" stroke={INK} strokeWidth={6} />
          <Tx x={0} y={12} s={34} fill="#fff">👁</Tx></g>}
      </g>
    ))}
  </svg>
);

/* alvará judicial: dinheiro da Justiça direto pra conta */
export const Alvara: React.FC<{w?: number; k: number}> = ({w = 560, k}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 560 448" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8}>
      <path d="M40 120 L140 60 L240 120 Z" fill="#6b4024" />
      {W(4, (i) => <rect key={i} x={58 + i * 46} y={130} width={24} height={110} fill="#E8E0CC" strokeWidth={5} />)}
      <rect x={30} y={240} width={220} height={30} fill="#6b4024" />
      <rect x={330} y={110} width={200} height={160} rx={20} fill="#2c9877" />
    </g>
    <Tx x={140} y={310} s={32}>JUSTIÇA</Tx>
    <Tx x={430} y={210} s={40} fill="#fff">SUA</Tx>
    <Tx x={430} y={252} s={40} fill="#fff">CONTA</Tx>
    <path d={`M250 190 H${250 + 70 * Math.min(1, k)}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    {k >= 1 && <path d="M310 170 L330 190 L310 210" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
    <g transform={`translate(${150 + 280 * Math.min(1, k)} ${190 - Math.sin(Math.PI * Math.min(1, k)) * 90})`}>
      <rect x={-50} y={-26} width={100} height={52} rx={8} fill="#7CC36B" stroke={INK} strokeWidth={6} />
      <Tx x={0} y={12} s={30} fill="#2E5A22">R$</Tx>
    </g>
    <rect x={60} y={360} width={440} height={70} rx={35} fill="#FFFDF5" stroke={INK} strokeWidth={7} />
    <Tx x={280} y={408} s={34} fill="#2c9877">ALVARÁ DA JUSTIÇA ✓</Tx>
  </svg>
);

/* dois contatos: número antigo (certo) × número novo (golpe) */
export const DoisNumeros: React.FC<{w?: number; ok?: number; bad?: number; dial?: number}> = ({w = 600, ok = 0, bad = 0, dial = 0}) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 600 450" style={{overflow: 'visible'}}>
    {[0, 1].map((i) => {
      const good = i === 0;
      return (
        <g key={i} transform={`translate(${i * 304} 0)`}>
          <rect x={6} y={6} width={284} height={420} rx={30} fill="#FFFDF5" stroke={good && ok ? '#2c9877' : !good && bad ? '#E0443A' : INK} strokeWidth={good && ok || !good && bad ? 12 : 9} />
          <g transform="translate(148 110)"><Foto r={60} evil={good ? 0 : bad} /></g>
          <Tx x={148} y={220} s={28} fill="#7A6A5A">{good ? 'NÚMERO QUE' : 'NÚMERO'}</Tx>
          <Tx x={148} y={256} s={28} fill="#7A6A5A">{good ? 'VOCÊ JÁ TINHA' : 'NOVO'}</Tx>
          <Tx x={148} y={310} s={30} max={250}>{good ? NUM_REAL : NUM_FALSO}</Tx>
          {good && <g>
            <rect x={40} y={340} width={216} height={64} rx={32} fill={dial > 0 ? '#1F7A55' : '#2c9877'} stroke={INK} strokeWidth={6} />
            <Tx x={148} y={384} s={28} fill="#fff">📞 {dial > 0 ? 'LIGANDO' : 'LIGAR'}</Tx>
          </g>}
          {!good && <g>
            <rect x={40} y={340} width={216} height={64} rx={32} fill="#C8C0B0" stroke={INK} strokeWidth={6} />
            <Tx x={148} y={384} s={28} fill="#fff">📞 LIGAR</Tx>
          </g>}
        </g>
      );
    })}
  </svg>
);
