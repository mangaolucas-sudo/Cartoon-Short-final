import React from 'react';
import {em as emW} from './fit';

/* Objetos do EP "Pix trocado": QR Code, telas do app/loja, comprovante, confirmação, lista e dinheiro. */
const INK = '#1E120B';
const r = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
export const Tx: React.FC<{x: number; y: number; s: number; fill?: string; children: React.ReactNode; anchor?: string; max?: number; f?: string}> =
  ({x, y, s, fill = INK, children, anchor = 'middle', max, f = 'InterD'}) => {
    const txt = typeof children === 'string' ? children : '';
    const size = max && txt ? Math.min(s, max / Math.max(0.1, emW(txt))) : s;
    return <text x={x} y={y} fontSize={size} fontFamily={f} fontWeight={900} fill={fill} stroke="none" textAnchor={anchor as any}>{children}</text>;
  };

export const LOJA = 'LOJA TOP';
export const GOLPE = 'J. S. PAGAMENTOS';

/* QR Code: k = montagem (0→1, quadradinho por quadradinho); mix = embaralhamento (0→1) */
export const QR: React.FC<{s?: number; k?: number; mix?: number; t?: number; seed?: number; evil?: boolean}> = ({s = 300, k = 1, mix = 0, t = 0, seed = 0, evil}) => {
  const N = 25, c = 100 / N;
  const finder = (i: number, j: number) => (i < 7 && j < 7) || (i < 7 && j >= N - 7) || (i >= N - 7 && j < 7);
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (finder(i, j)) continue;
    const id = i * N + j;
    const appear = r(id + 900) < k * 1.15 - 0.15 * r(id + 7);
    if (!appear) continue;
    let on = r(id + seed * 31) > 0.5;
    if (mix > 0 && r(id + 77) < mix) on = r(id + 1000 + Math.floor(t * 12) * 3) > 0.5;
    if (on) cells.push(<rect key={id} x={j * c} y={i * c} width={c + 0.15} height={c + 0.15} fill={evil && mix > 0.5 && r(id + 3) > 0.7 ? '#E0443A' : INK} />);
  }
  const F = (x: number, y: number) => <g key={`${x}-${y}`} opacity={k > 0.05 ? 1 : 0}>
    <rect x={x} y={y} width={7 * c} height={7 * c} fill={INK} /><rect x={x + c} y={y + c} width={5 * c} height={5 * c} fill="#fff" />
    <rect x={x + 2 * c} y={y + 2 * c} width={3 * c} height={3 * c} fill={evil && mix > 0.5 ? '#E0443A' : INK} /></g>;
  return (
    <svg width={s} height={s} viewBox="-6 -6 112 112" style={{overflow: 'visible'}}>
      <rect x={-6} y={-6} width={112} height={112} rx={6} fill="#fff" stroke={INK} strokeWidth={2.5} />
      {cells}
      {F(0, 0)}{F((N - 7) * c, 0)}{F(0, (N - 7) * c)}
    </svg>
  );
};

/* página da loja online no laptop/celular */
export const SiteLoja: React.FC<{w?: number; press?: boolean}> = ({w = 460, press}) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 460 552" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={448} height={540} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h396 a26 26 0 0 1 26 26 v62 H6 Z" fill="#E0662A" stroke={INK} strokeWidth={10} />
    <Tx x={230} y={68} s={42} fill="#fff">🛒 {LOJA}</Tx>
    {/* air fryer */}
    <g transform="translate(230 210)" stroke={INK} strokeWidth={8}>
      <rect x={-80} y={-90} width={160} height={180} rx={50} fill="#2A2A30" />
      <rect x={-56} y={-10} width={112} height={80} rx={18} fill="#4A4A52" />
      <rect x={-30} y={20} width={60} height={14} rx={7} fill="#9A9AA6" strokeWidth={4} />
      <circle cx={0} cy={-50} r={18} fill="#E0662A" strokeWidth={5} />
    </g>
    <Tx x={230} y={350} s={40}>AIR FRYER 5L</Tx>
    <Tx x={230} y={398} s={32} fill="#9A9A9A">R$ 450</Tx>
    <path d="M178 386 H282" stroke="#E0443A" strokeWidth={5} />
    <Tx x={230} y={454} s={50} fill="#2c9877">R$ 400 NO PIX</Tx>
    <rect x={60} y={474} width={340} height={58} rx={29} fill={press ? '#1F7A55' : '#2c9877'} stroke={INK} strokeWidth={7} />
    <Tx x={230} y={514} s={30} fill="#fff">PAGAR COM PIX</Tx>
  </svg>
);

/* tela de pagamento com o QR Code */
export const TelaPix: React.FC<{w?: number; k: number; copied?: boolean; mix?: number; t?: number; val?: string}> = ({w = 420, k, copied, mix = 0, t = 0, val = 'R$ 400,00'}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <Tx x={210} y={110} s={36}>PAGUE COM PIX</Tx>
    <g transform="translate(70 135)"><QR s={280} k={k} mix={mix} t={t} evil /></g>
    <Tx x={210} y={470} s={46} fill="#2c9877">{val}</Tx>
    <rect x={70} y={492} width={280} height={56} rx={28} fill={copied ? '#2c9877' : '#2f6fd0'} stroke={INK} strokeWidth={6} />
    <Tx x={210} y={530} s={28} fill="#fff">{copied ? 'COPIADO ✓' : 'COPIAR CÓDIGO'}</Tx>
  </svg>
);

/* comprovante do Pix (no app do banco) */
export const Comprovante: React.FC<{w?: number; para: string; bad?: number; hiValor?: boolean; title?: string}> = ({w = 420, para, bad = 0, hiValor, title = 'PIX ENVIADO'}) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 420 504" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={492} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h356 a26 26 0 0 1 26 26 v70 H6 Z" fill="#7A3EA8" stroke={INK} strokeWidth={10} />
    <Tx x={210} y={72} s={40} fill="#fff">{title} ✓</Tx>
    <Tx x={210} y={150} s={28} fill="#7A6A5A">VALOR</Tx>
    {hiValor && <rect x={70} y={162} width={280} height={84} rx={16} fill="#FFF6A8" stroke="#F2B040" strokeWidth={6} />}
    <Tx x={210} y={226} s={64} fill="#2c9877">R$ 400,00</Tx>
    <path d="M30 270 H390" stroke="#C8C0B0" strokeWidth={4} strokeDasharray="10 8" />
    <Tx x={210} y={316} s={28} fill="#7A6A5A">PARA</Tx>
    {bad > 0 && <rect x={30} y={330} width={360} height={74} rx={16} fill={`rgba(224,68,58,${0.18 * Math.min(1, bad)})`} stroke="#E0443A" strokeWidth={6 * Math.min(1, bad)} />}
    <Tx x={210} y={384} s={44} fill={bad > 0 ? '#E0443A' : INK} max={340}>{para}</Tx>
    <Tx x={210} y={456} s={26} fill="#9A9A9A">30/11 · 12:04</Tx>
  </svg>
);

/* tela de confirmação do Pix: confere o nome antes */
export const Confirma: React.FC<{w?: number; para: string; bad?: boolean; cancel?: number; lupa?: number}> = ({w = 420, para, bad, cancel = 0, lupa = 0}) => (
  <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
    <Tx x={210} y={110} s={34}>CONFIRMAR PIX?</Tx>
    <Tx x={210} y={180} s={28} fill="#7A6A5A">VALOR</Tx>
    <Tx x={210} y={240} s={58} fill="#2c9877">R$ 400,00</Tx>
    <Tx x={210} y={300} s={28} fill="#7A6A5A">VAI PARA</Tx>
    <rect x={44} y={316} width={332} height={72} rx={14} fill={bad ? 'rgba(224,68,58,0.15)' : '#fff'} stroke={bad ? '#E0443A' : '#C8C0B0'} strokeWidth={6} />
    <Tx x={210} y={366} s={40} fill={bad ? '#E0443A' : INK} max={310}>{para}</Tx>
    <rect x={44} y={420} width={160} height={70} rx={35} fill="#C8C0B0" stroke={INK} strokeWidth={6} opacity={cancel > 0 ? 0.4 : 1} />
    <Tx x={124} y={466} s={26} fill="#fff">CONFIRMAR</Tx>
    <rect x={216} y={420} width={160} height={70} rx={35} fill={cancel > 0 ? '#B8302A' : '#E0443A'} stroke={INK} strokeWidth={6}
      transform={cancel > 0 && cancel < 0.5 ? 'translate(296 455) scale(0.92) translate(-296 -455)' : undefined} />
    <Tx x={296} y={466} s={26} fill="#fff">CANCELAR</Tx>
    {lupa > 0 && <g transform={`translate(${210 + (1 - Math.min(1, lupa)) * 160} ${352 + (1 - Math.min(1, lupa)) * 140})`} opacity={Math.min(1, lupa * 2)}>
      <circle r={78} fill="rgba(255,255,255,0.15)" stroke={INK} strokeWidth={12} />
      <path d="M56 56 L110 110" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    </g>}
  </svg>
);

/* lista "faz assim" com N itens (tamanho se ajusta) */
export const Lista: React.FC<{w?: number; items: string[]; n: number}> = ({w = 620, items, n}) => {
  const H = 40 + items.length * 112;
  return (
    <svg width={w} height={w * H / 620} viewBox={`0 0 620 ${H}`} style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={608} height={H - 12} rx={28} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      {items.map((it, i) => (
        <g key={i} transform={`translate(0 ${30 + i * 112})`} opacity={i < n ? 1 : 0.25}>
          <rect x={32} y={8} width={84} height={84} rx={18} fill={i < n ? '#2c9877' : '#fff'} stroke={INK} strokeWidth={8} />
          {i < n && <path d="M52 50 L70 68 L100 30" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
          <Tx x={140} y={68} s={50} anchor="start" max={450}>{it}</Tx>
        </g>
      ))}
    </svg>
  );
};

/* nota de dinheiro estilizada (genérica) */
export const Nota: React.FC<{w?: number; v?: string}> = ({w = 170, v = '100'}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 200 100" style={{overflow: 'visible'}}>
    <rect x={3} y={3} width={194} height={94} rx={10} fill="#7CC36B" stroke={INK} strokeWidth={6} />
    <circle cx={60} cy={50} r={26} fill="#A8DC98" stroke="#3E7A30" strokeWidth={4} />
    <Tx x={140} y={64} s={38} fill="#2E5A22">{v}</Tx>
  </svg>
);

/* conta / cofre de destino (banco) */
export const Conta: React.FC<{w?: number; name: string; bad?: boolean}> = ({w = 260, name, bad}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 260 234" style={{overflow: 'visible'}}>
    <path d="M20 80 L130 14 L240 80 Z" fill={bad ? '#E0443A' : '#2c9877'} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {W(4, (i) => <rect key={i} x={40 + i * 50} y={92} width={30} height={80} fill="#E8E0CC" stroke={INK} strokeWidth={6} />)}
    <rect x={14} y={172} width={232} height={24} fill="#C8C0B0" stroke={INK} strokeWidth={6} />
    <rect x={0} y={196} width={260} height={34} rx={10} fill={bad ? '#E0443A' : '#2c9877'} stroke={INK} strokeWidth={6} />
    <Tx x={130} y={222} s={24} fill="#fff" max={240}>{name}</Tx>
  </svg>
);
