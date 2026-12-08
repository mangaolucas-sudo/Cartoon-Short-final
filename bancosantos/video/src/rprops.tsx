import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Mandava R$ 3 mil pra mãe". Tudo reto. */
const INK = '#1E120B';

/* celular: Pix enviado pra mãe (o mês muda) */
export const PixMae: React.FC<{w?: number; mes?: string}> = ({w = 420, mes = 'DEZ'}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 420 546" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={534} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={452} rx={14} fill="#F4F1EA" />
    <rect x={24} y={50} width={372} height={90} rx={14} fill="#2c9877" />
    <Tx x={210} y={108} s={36} fill="#fff">✅ PIX ENVIADO</Tx>
    <Tx x={210} y={206} s={30} fill="#5A5A66">PARA: MÃE ❤️</Tx>
    <Tx x={210} y={300} s={66} fill="#2c9877" max={340}>R$ 3.000,00</Tx>
    <rect x={130} y={350} width={160} height={64} rx={16} fill="#FFFDF5" stroke={INK} strokeWidth={6} />
    <Tx x={210} y={396} s={36} fill={INK}>{mes}</Tx>
    <Tx x={210} y={466} s={24} fill="#7A6A5A">TODO MÊS · AGENDADO</Tx>
  </svg>
);

/* procuração (com carimbo de cancelada) */
export const Procuracao: React.FC<{w?: number; cancel?: number}> = ({w = 440, cancel = 0}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 440 396" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={428} height={384} rx={20} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 26 a20 20 0 0 1 20 -20 h388 a20 20 0 0 1 20 20 v66 H6 Z" fill="#6b4024" stroke={INK} strokeWidth={10} />
    <Tx x={220} y={64} s={38} fill="#fff">📜 PROCURAÇÃO</Tx>
    <Tx x={220} y={150} s={28} fill="#5A5A66">DONA ROSA DÁ PODERES A</Tx>
    <Tx x={220} y={216} s={52} fill={INK}>CLÁUDIO</Tx>
    <Tx x={220} y={282} s={28} fill="#5A5A66">PRA MEXER NA CONTA DELA</Tx>
    <path d="M110 340 q30 -26 60 0 t60 0 t60 0" fill="none" stroke="#2f6fd0" strokeWidth={5} />
    {cancel > 0 && <g transform={`translate(220 210) scale(${cancel < 1 ? 1.5 - 0.5 * cancel : 1})`} opacity={Math.min(1, cancel * 2)}>
      <rect x={-190} y={-52} width={380} height={104} rx={16} fill="rgba(255,253,245,0.92)" stroke="#E5322D" strokeWidth={12} />
      <Tx x={0} y={22} s={64} fill="#E5322D">CANCELADA</Tx></g>}
  </svg>
);

/* cartão do banco na mão */
export const Cartao: React.FC<{w?: number; nome?: string; col?: string}> = ({w = 150, nome = 'ROSA M.', col = '#7A3EA8'}) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 150 96" style={{overflow: 'visible'}}>
    <rect x={3} y={3} width={144} height={90} rx={12} fill={col} stroke={INK} strokeWidth={6} />
    <rect x={18} y={26} width={30} height={22} rx={4} fill="#F2C94C" stroke={INK} strokeWidth={3} />
    <Tx x={75} y={78} s={18} fill="#fff">{nome}</Tx>
  </svg>
);

/* conta só da mãe */
export const ContaMae: React.FC<{w?: number; k?: number}> = ({w = 460, k = 1}) => (
  <svg width={w} height={w * 0.86} viewBox="0 0 460 396" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={384} rx={24} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 30 a24 24 0 0 1 24 -24 h400 a24 24 0 0 1 24 24 v66 H6 Z" fill="#1E3A8A" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={66} s={36} fill="#fff">🏦 CONTA NOVA</Tx>
    <Tx x={230} y={150} s={28} fill="#5A5A66">TITULAR</Tx>
    <Tx x={230} y={210} s={50} fill={INK}>DONA ROSA ✓</Tx>
    <g opacity={k}>
      <rect x={40} y={252} width={380} height={100} rx={20} fill="#E3F5EC" stroke="#2c9877" strokeWidth={7} />
      <Tx x={230} y={316} s={40} fill="#2c9877">🔒 SÓ ELA ACESSA</Tx>
    </g>
  </svg>
);

/* celular discando 100 */
export const Disque: React.FC<{w?: number; n?: number; t?: number}> = ({w = 380, n = 3, t = 0}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#F4F1EA" />
    <Tx x={190} y={130} s={30} fill="#5A5A66">DISQUE DIREITOS HUMANOS</Tx>
    <Tx x={190} y={260} s={130} fill="#1E3A8A">{'100'.slice(0, n)}</Tx>
    <circle cx={190} cy={390} r={58} fill="#2c9877" stroke={INK} strokeWidth={7} />
    <text x={190} y={414} fontSize={64} textAnchor="middle" transform={`rotate(${Math.sin(t * 20) * 8} 190 390)`}>📞</text>
  </svg>
);

/* chamada recebida */
export const Chamada: React.FC<{w?: number; t?: number}> = ({w = 380, t = 0}) => (
  <svg width={w} height={w * 1.4} viewBox="0 0 380 532" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={368} height={520} rx={44} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={48} width={332} height={440} rx={14} fill="#1E1E24" />
    <Tx x={190} y={120} s={28} fill="#C8C0B0">CHAMADA RECEBIDA</Tx>
    <circle cx={190} cy={220} r={64} fill="#E0443A" stroke="#fff" strokeWidth={5} />
    <text x={190} y={244} fontSize={66} textAnchor="middle">👨</text>
    <Tx x={190} y={340} s={50} fill="#fff">CLÁUDIO</Tx>
    {[100, 280].map((x, i) => <g key={x}><circle cx={x} cy={430} r={40} fill={i ? '#2c9877' : '#E0443A'} stroke="#fff" strokeWidth={4} />
      <text x={x} y={450} fontSize={46} textAnchor="middle" transform={i ? `rotate(${Math.sin(t * 22) * 12} ${x} 430)` : undefined}>📞</text></g>)}
  </svg>
);

/* conta de luz cortada */
export const LuzCortada: React.FC<{w?: number}> = ({w = 420}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 420 336" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={324} rx={22} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 28 a22 22 0 0 1 22 -22 h364 a22 22 0 0 1 22 22 v64 H6 Z" fill="#F2B040" stroke={INK} strokeWidth={10} />
    <Tx x={210} y={64} s={32} fill={INK}>💡 CONTA DE LUZ</Tx>
    <Tx x={210} y={180} s={56} fill="#E0443A">3 MESES</Tx>
    <Tx x={210} y={238} s={40} fill="#E0443A">ATRASADA</Tx>
    <Tx x={210} y={296} s={28} fill="#5A5A66">ENERGIA CORTADA</Tx>
  </svg>
);
