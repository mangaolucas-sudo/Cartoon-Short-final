import React from 'react';
import {INK} from './props';
import {T} from './props2';

/* Objetos do EP "Black Friday: não devolvemos" — todo texto com largura máxima */

export const Fone: React.FC<{w?: number}> = ({w = 260}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 260 234" style={{overflow: 'visible'}}>
    <path d="M40 150 Q40 20 130 20 Q220 20 220 150" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M40 150 Q40 20 130 20 Q220 20 220 150" fill="none" stroke="#2A2A30" strokeWidth={16} strokeLinecap="round" />
    {[-1, 1].map((sd) => <g key={sd} stroke={INK} strokeWidth={8}>
      <rect x={130 + sd * 90 - 34} y={120} width={68} height={100} rx={26} fill="#E0443A" />
      <rect x={130 + sd * 90 - 18 + sd * 10} y={136} width={36} height={68} rx={14} fill="#2A2A30" />
    </g>)}
  </svg>
);

export const Box: React.FC<{w?: number; open?: number; fone?: boolean}> = ({w = 420, open = 1, fone = true}) => (
  <svg width={w} height={w * 0.85} viewBox="0 0 420 357" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <path d={`M40 130 L${40 - open * 40} ${130 - open * 90} L180 ${130 - open * 60} L210 130 Z`} fill="#C98A4A" />
      <path d={`M380 130 L${380 + open * 40} ${130 - open * 90} L240 ${130 - open * 60} L210 130 Z`} fill="#C98A4A" />
    </g>
    {fone && <g transform={`translate(80 ${60 + (1 - open) * 80}) scale(1)`}><Fone w={260} /></g>}
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <path d="M40 130 H380 V340 H40 Z" fill="#D89A58" />
      <rect x={160} y={130} width={100} height={210} fill="#E8D0A0" strokeWidth={0} />
    </g>
    <rect x={70} y={250} width={150} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
    <T x={145} y={292} s={30} max={130}>BLACK F.</T>
  </svg>
);

export const BFTag: React.FC<{w?: number; price?: string}> = ({w = 420, price = 'R$ 400'}) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 420 231" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={219} rx={24} fill="#111" stroke={INK} strokeWidth={10} />
    <T x={210} y={70} s={44} fill="#FFE11A" max={360}>BLACK FRIDAY</T>
    <rect x={30} y={96} width={140} height={100} rx={16} fill="#E0443A" />
    <T x={100} y={166} s={56} fill="#fff" max={120}>-50%</T>
    <T x={290} y={170} s={78} fill="#fff" max={220}>{price}</T>
  </svg>
);

export type Msg = {me: boolean; text: string};
export const ChatPhone: React.FC<{w?: number; msgs: Msg[]; title?: string}> = ({w = 420, msgs, title = 'LOJA ONLINE'}) => (
  <svg width={w} height={w * 1.55} viewBox="0 0 420 651" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={408} height={639} rx={50} fill="#2A2A30" stroke={INK} strokeWidth={10} />
    <rect x={26} y={60} width={368} height={560} rx={14} fill="#ECE5DA" />
    <rect x={26} y={60} width={368} height={80} rx={14} fill="#2c9877" />
    <circle cx={76} cy={100} r={26} fill="#fff" />
    <T x={120} y={114} s={34} anchor="start" fill="#fff" max={250}>{title}</T>
    {msgs.map((m, i) => (
      <g key={i} transform={`translate(${m.me ? 120 : 44} ${170 + i * 112})`}>
        <rect width={256} height={92} rx={18} fill={m.me ? '#D9FDD3' : '#fff'} stroke={INK} strokeWidth={5} />
        <T x={128} y={58} s={34} fill={!m.me && /NÃO|SÓ|SUA/.test(m.text) ? '#B8302A' : INK} max={226}>{m.text}</T>
      </g>
    ))}
  </svg>
);

export const Truck: React.FC<{w?: number; label: string; ok?: boolean}> = ({w = 520, label, ok = false}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 520 322" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <rect x={20} y={40} width={320} height={200} rx={14} fill="#fff" />
      <path d="M340 100 H430 L490 170 V240 H340 Z" fill={ok ? '#2c9877' : '#E0443A'} />
      <rect x={370} y={120} width={60} height={50} fill="#BFE0E8" />
      {[110, 400].map((x) => <g key={x}><circle cx={x} cy={250} r={44} fill="#2A2A30" /><circle cx={x} cy={250} r={16} fill="#C9C2B8" /></g>)}
    </g>
    <T x={180} y={120} s={40} fill={INK} max={280}>FRETE</T>
    <T x={180} y={190} s={44} fill={ok ? '#2c9877' : '#B8302A'} max={290}>{label}</T>
  </svg>
);

export const Drawer: React.FC<{w?: number; open: number; fone?: boolean}> = ({w = 520, open, fone = true}) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 520 390" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={9}>
      <rect x={20} y={20} width={480} height={360} rx={12} fill="#6A3418" />
      <rect x={40} y={210} width={440} height={150} fill="#4A2410" />
    </g>
    <g transform={`translate(0 ${open * 60})`}>
      {fone && open > 0.2 && <g transform="translate(140 120) scale(0.9)" opacity={Math.min(1, (open - 0.2) * 3)}><Fone w={260} /></g>}
      <g stroke={INK} strokeWidth={9}>
        <rect x={30} y={200 + open * 10} width={460} height={140} rx={10} fill="#8A4A24" />
        <rect x={220} y={255 + open * 10} width={80} height={26} rx={10} fill="#E8B94A" />
      </g>
    </g>
  </svg>
);

export const Calendar7: React.FC<{w?: number; n: number; start?: string}> = ({w = 600, n, start = 'CHEGOU'}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 600 372" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={588} height={360} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
    <rect x={6} y={6} width={588} height={80} rx={22} fill="#E0443A" stroke={INK} strokeWidth={10} />
    <T x={300} y={64} s={46} fill="#fff" max={520}>7 DIAS PRA DESISTIR</T>
    {Array.from({length: 7}, (_, i) => {
      const x = 30 + i * 78, on = i < n;
      return <g key={i}>
        <rect x={x} y={130} width={66} height={150} rx={12} fill={on ? '#2c9877' : '#fff'} stroke={INK} strokeWidth={6} />
        <T x={x + 33} y={200} s={46} fill={on ? '#fff' : INK} max={58}>{String(i + 1)}</T>
        {on && <path d={`M${x + 14} ${240} l12 14 l26 -30`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />}
      </g>;
    })}
    <T x={63} y={330} s={28} fill="#E0443A" max={120}>{start}</T>
  </svg>
);

export const Hourglass: React.FC<{w?: number; t: number}> = ({w = 200, t}) => {
  const k = (t * 0.35) % 1;
  return (
    <svg width={w} height={w * 1.4} viewBox="0 0 200 280" style={{overflow: 'visible'}}>
      <g transform={`rotate(${k > 0.92 ? (k - 0.92) / 0.08 * 180 : 0} 100 140)`}>
        <rect x={20} y={10} width={160} height={24} rx={8} fill="#8A4A24" stroke={INK} strokeWidth={7} />
        <rect x={20} y={246} width={160} height={24} rx={8} fill="#8A4A24" stroke={INK} strokeWidth={7} />
        <path d="M40 34 H160 Q160 110 104 140 Q160 170 160 246 H40 Q40 170 96 140 Q40 110 40 34 Z" fill="#DCEEF4" stroke={INK} strokeWidth={7} />
        <path d={`M${60 + k * 30} ${60 + k * 70} H${140 - k * 30} L100 130 Z`} fill="#F2B040" />
        <path d={`M${100 - k * 50} 240 Q100 ${240 - k * 70} ${100 + k * 50} 240 Z`} fill="#F2B040" />
        <rect x={98} y={130} width={4} height={110} fill="#F2B040" />
      </g>
    </svg>
  );
};

export const Bag: React.FC<{w?: number; label?: string}> = ({w = 220, label = 'MODA'}) => (
  <svg width={w} height={w * 1.15} viewBox="0 0 220 253" style={{overflow: 'visible'}}>
    <path d="M70 70 Q70 14 110 14 Q150 14 150 70" fill="none" stroke={INK} strokeWidth={10} />
    <path d="M20 66 H200 L186 244 H34 Z" fill="#E36AD0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <T x={110} y={170} s={44} fill="#fff" max={150}>{label}</T>
  </svg>
);

export const Jacket: React.FC<{w?: number}> = ({w = 260}) => (
  <svg width={w} height={w} viewBox="0 0 260 260" style={{overflow: 'visible'}}>
    <path d="M90 20 L130 50 L170 20 L240 60 L220 140 L200 120 L200 240 H60 V120 L40 140 L20 60 Z" fill="#2c9877" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M130 50 V240" stroke={INK} strokeWidth={6} />
    {[90, 130, 170, 210].map((y) => <circle key={y} cx={146} cy={y} r={6} fill="#E8B94A" stroke={INK} strokeWidth={3} />)}
  </svg>
);

export const Wallet: React.FC<{w?: number}> = ({w = 260}) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 260 195" style={{overflow: 'visible'}}>
    <rect x={10} y={30} width={240} height={155} rx={20} fill="#6B4024" stroke={INK} strokeWidth={9} />
    <rect x={150} y={80} width={110} height={60} rx={14} fill="#8A5A2E" stroke={INK} strokeWidth={8} />
    <circle cx={190} cy={110} r={10} fill="#E8B94A" stroke={INK} strokeWidth={4} />
  </svg>
);

export const Split: React.FC<{w?: number; k: number}> = ({w = 620, k}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 620 434" style={{overflow: 'visible'}}>
    {[0, 1].map((i) => {
      const ok = i === 0;
      return <g key={i} transform={`translate(${i * 318} 0)`} opacity={i === 1 ? Math.min(1, k * 2) : 1}>
        <rect x={6} y={6} width={296} height={420} rx={24} fill={ok ? '#E8F8EE' : '#FBE4E2'} stroke={INK} strokeWidth={10} />
        <T x={154} y={74} s={44} fill={INK} max={260}>{ok ? 'ONLINE' : 'LOJA'}</T>
        <T x={154} y={116} s={30} fill="#5A6470" max={260}>{ok ? '(internet)' : '(física)'}</T>
        <circle cx={154} cy={230} r={70} fill={ok ? '#2c9877' : '#E0443A'} stroke={INK} strokeWidth={8} />
        {ok ? <path d="M118 232 L144 258 L194 204" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M124 200 L184 260 M184 200 L124 260" stroke="#fff" strokeWidth={16} strokeLinecap="round" />}
        <T x={154} y={368} s={42} fill={ok ? '#2c9877' : '#B8302A'} max={260}>{ok ? '7 DIAS' : 'NÃO TEM'}</T>
      </g>;
    })}
  </svg>
);
