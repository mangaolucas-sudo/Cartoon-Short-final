import React from 'react';
import {Tx} from './pixprops';

/* Objetos do EP "Encomenda presa": SMS falso, caixa presa, site falso, app oficial, cobranças, tênis. */
const INK = '#1E120B';
const W = (n: number, fn: (i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => fn(i));
export const URL_FALSA = 'rastreio-taxa.xyz';
export const CODIGO = 'QB482177339BR';

/* celular com SMS do golpe */
export const SmsPhone: React.FC<{w?: number; lines?: string[]; second?: boolean; n?: number; badLink?: boolean; buzz?: number}> =
  ({w = 420, second, n = 2, badLink, buzz = 0}) => (
    <svg width={w} height={w * 1.5} viewBox="0 0 420 630" style={{overflow: 'visible'}}>
      <g transform={buzz ? `translate(${Math.sin(buzz * 9) * 6} 0)` : undefined}>
        <rect x={6} y={6} width={408} height={618} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
        <rect x={24} y={50} width={372} height={536} rx={14} fill="#F4F1EA" />
        <rect x={24} y={50} width={372} height={80} rx={14} fill="#5A6470" />
        <circle cx={70} cy={90} r={24} fill="#FFD34A" stroke={INK} strokeWidth={4} />
        <Tx x={70} y={102} s={28}>📦</Tx>
        <Tx x={110} y={102} s={32} fill="#fff" anchor="start">ENCOMENDAS</Tx>
        {n >= 1 && <g>
          <rect x={44} y={150} width={332} height={second ? 120 : 220} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
          {second ? <>
            <Tx x={60} y={196} s={28} anchor="start" fill="#E0443A">FRETE DA DEVOLUÇÃO:</Tx>
            <Tx x={60} y={244} s={44} anchor="start" fill="#E0443A">+ R$ 150,00</Tx>
          </> : <>
            <Tx x={60} y={194} s={30} anchor="start" fill="#E0443A">SUA ENCOMENDA</Tx>
            <Tx x={60} y={232} s={30} anchor="start" fill="#E0443A">ESTÁ RETIDA ⚠️</Tx>
            <Tx x={60} y={276} s={24} anchor="start" fill="#5A5A66">TAXA DE LIBERAÇÃO:</Tx>
            <Tx x={60} y={318} s={40} anchor="start">R$ 89,90</Tx>
            <Tx x={60} y={354} s={22} anchor="start" fill={badLink ? '#E0443A' : '#2f6fd0'}>{URL_FALSA}</Tx>
            <path d="M60 360 H262" stroke={badLink ? '#E0443A' : '#2f6fd0'} strokeWidth={3} />
          </>}
        </g>}
        {n >= 2 && !second && <g>
          <rect x={70} y={400} width={280} height={70} rx={35} fill="#E0443A" stroke={INK} strokeWidth={6} />
          <Tx x={210} y={446} s={30} fill="#fff">PAGAR AGORA</Tx>
          <rect x={110} y={490} width={200} height={50} rx={12} fill="#FFF6A8" stroke="#F2B040" strokeWidth={4} />
          <Tx x={210} y={526} s={26} fill="#E0443A">⏰ SÓ HOJE</Tx>
        </g>}
      </g>
    </svg>
  );

/* caixa presa atrás das grades com cadeado */
export const CaixaPresa: React.FC<{w?: number; lock?: number; bars?: number}> = ({w = 360, lock = 1, bars = 1}) => (
  <svg width={w} height={w} viewBox="0 0 360 360" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <path d="M60 140 L180 90 L300 140 L300 300 L180 340 L60 300 Z" fill="#C98A52" />
      <path d="M60 140 L180 190 L300 140 M180 190 V340" fill="none" />
      <path d="M60 140 L180 190 L300 140 L180 90 Z" fill="#DDA46A" />
      <path d="M110 120 L230 170" stroke="#F2E2B0" strokeWidth={18} />
      <rect x={196} y={230} width={80} height={50} fill="#FFFDF5" strokeWidth={5} transform="skewY(-18) translate(0 70)" />
    </g>
    {bars > 0 && <g opacity={Math.min(1, bars)}>
      {W(6, (i) => <rect key={i} x={30 + i * 60} y={30 - (1 - Math.min(1, bars)) * 300} width={18} height={320} rx={8} fill="#5A6470" stroke={INK} strokeWidth={5} />)}
      <rect x={20} y={30 - (1 - Math.min(1, bars)) * 300} width={320} height={22} rx={10} fill="#5A6470" stroke={INK} strokeWidth={5} />
    </g>}
    <g transform="translate(180 250)">
      <path d={`M-36 -10 V-50 a36 36 0 0 1 72 0 V${-10 - 30 * (1 - Math.min(1, lock))}`} fill="none" stroke={INK} strokeWidth={20} />
      <path d={`M-36 -10 V-50 a36 36 0 0 1 72 0 V${-10 - 30 * (1 - Math.min(1, lock))}`} fill="none" stroke="#C8C0B0" strokeWidth={10} />
      <rect x={-56} y={-14} width={112} height={90} rx={16} fill="#F2B040" stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={22} r={12} fill={INK} /><rect x={-5} y={24} width={10} height={26} fill={INK} />
    </g>
  </svg>
);

/* site falso com cronômetro */
export const SiteFalso: React.FC<{w?: number; t: number; red?: boolean; lupa?: number; press?: boolean}> = ({w = 460, t, red, lupa = 0, press}) => {
  const left = Math.max(0, 86399 - Math.floor(t * 7));
  const hh = Math.floor(left / 3600), mm = Math.floor((left % 3600) / 60), ss = left % 60;
  const tm = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  return (
    <svg width={w} height={w * 1.25} viewBox="0 0 460 575" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={448} height={563} rx={26} fill="#FFFDF5" stroke={INK} strokeWidth={10} />
      <rect x={6} y={6} width={448} height={70} rx={26} fill="#D8D2C4" stroke={INK} strokeWidth={10} />
      <rect x={30} y={22} width={400} height={40} rx={20} fill="#fff" stroke={lupa > 0.5 ? '#E0443A' : INK} strokeWidth={lupa > 0.5 ? 6 : 4} />
      <Tx x={230} y={52} s={26} fill={lupa > 0.5 ? '#E0443A' : '#5A5A66'}>🔒 {URL_FALSA}</Tx>
      <rect x={16} y={86} width={428} height={86} fill="#FFD34A" />
      <Tx x={230} y={142} s={36} fill="#1E3A8A">📦 RASTREIO OFICIAL</Tx>
      <Tx x={230} y={214} s={26} fill="#5A5A66">CÓDIGO</Tx>
      <Tx x={230} y={258} s={38}>{CODIGO}</Tx>
      <rect x={40} y={282} width={380} height={80} rx={16} fill="#FDE2DE" stroke="#E0443A" strokeWidth={5} />
      <Tx x={230} y={336} s={36} fill="#E0443A">⚠️ RETIDA NA FISCALIZAÇÃO</Tx>
      <Tx x={230} y={410} s={30} fill={red ? '#E0443A' : INK}>⏰ EXPIRA EM {tm}</Tx>
      <rect x={60} y={440} width={340} height={80} rx={40} fill={press ? '#B8302A' : '#E0443A'} stroke={INK} strokeWidth={7} />
      <Tx x={230} y={493} s={32} fill="#fff">PAGAR R$ 89,90</Tx>
      {lupa > 0 && <g transform={`translate(${230 + (1 - Math.min(1, lupa)) * 200} ${42 + (1 - Math.min(1, lupa)) * 200})`} opacity={Math.min(1, lupa * 2)}>
        <circle r={70} fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth={12} />
        <path d="M50 50 L100 100" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      </g>}
    </svg>
  );
};

/* app/site oficial: o código digitado por você */
export const AppOficial: React.FC<{w?: number; k: number; result?: number}> = ({w = 420, k, result = 0}) => {
  const typed = CODIGO.slice(0, Math.round(CODIGO.length * Math.min(1, k)));
  return (
    <svg width={w} height={w * 1.45} viewBox="0 0 420 609" style={{overflow: 'visible'}}>
      <rect x={6} y={6} width={408} height={597} rx={46} fill="#2A2A30" stroke={INK} strokeWidth={10} />
      <rect x={24} y={50} width={372} height={515} rx={14} fill="#F4F1EA" />
      <rect x={24} y={50} width={372} height={84} rx={14} fill="#2f6fd0" />
      <Tx x={210} y={104} s={32} fill="#fff">✅ APP OFICIAL</Tx>
      <Tx x={210} y={180} s={26} fill="#5A5A66">DIGITE O CÓDIGO</Tx>
      <rect x={44} y={196} width={332} height={66} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
      <Tx x={60} y={242} s={34} anchor="start">{typed}{k < 1 && Math.floor(k * 40) % 2 === 0 ? '|' : ''}</Tx>
      {result > 0 && <g opacity={Math.min(1, result)}>
        <Tx x={210} y={320} s={30}>🚚 EM TRÂNSITO</Tx>
        <rect x={44} y={350} width={332} height={110} rx={20} fill="#DCF5E6" stroke="#2c9877" strokeWidth={6} />
        <Tx x={210} y={420} s={44} fill="#2c9877" max={300}>NADA A PAGAR ✓</Tx>
      </g>}
    </svg>
  );
};

/* recibos de cobrança empilhando */
export const Cobrancas: React.FC<{w?: number; n: number; total?: number; labels?: string[][]; soma?: string}> = ({w = 440, n, total = 0, labels = [['TAXA DE LIBERAÇÃO', 'R$ 89,90'], ['FRETE DA DEVOLUÇÃO', 'R$ 150,00']], soma = '= R$ 239,90'}) => (
  <svg width={w} height={w * 1.1} viewBox="0 0 440 484" style={{overflow: 'visible'}}>
    {labels.map(([l, v], i) => i < n && (
      <g key={i} transform={`translate(${20 + i * 20} ${20 + i * 130}) rotate(${i ? 3 : -3})`}>
        <rect width={380} height={150} rx={14} fill="#FFFDF5" stroke={INK} strokeWidth={8} />
        <Tx x={190} y={56} s={28} fill="#7A6A5A">{l}</Tx>
        <Tx x={190} y={120} s={56} fill="#E0443A">{v}</Tx>
      </g>
    ))}
    {total > 0 && <g transform="translate(40 330)" opacity={Math.min(1, total)}>
      <rect width={360} height={110} rx={18} fill="#E0443A" stroke={INK} strokeWidth={8} />
      <Tx x={180} y={76} s={60} fill="#fff">{soma}</Tx>
    </g>}
  </svg>
);

/* caixa entregue com o tênis */
export const CaixaTenis: React.FC<{w?: number; open?: number}> = ({w = 360, open = 0}) => (
  <svg width={w} height={w} viewBox="0 0 360 360" style={{overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
      {open > 0 && <g transform={`translate(${180} ${200 - 120 * Math.min(1, open)})`}>
        <path d="M-120 20 q0 -60 70 -70 l40 -10 q40 0 60 30 l70 40 q20 14 0 26 H-110 q-14 0 -10 -16 Z" fill="#E0443A" />
        <path d="M-120 34 H120 v18 H-120 Z" fill="#FFFDF5" />
        <path d="M-40 -40 l20 26 M-10 -46 l20 26 M20 -40 l14 20" stroke="#FFFDF5" strokeWidth={6} />
      </g>}
      <rect x={50} y={180} width={260} height={150} fill="#C98A52" />
      <path d={`M50 180 L${50 - 50 * Math.min(1, open)} ${130 + 20 * Math.min(1, open)}`} strokeWidth={10} />
      <path d={`M310 180 L${310 + 50 * Math.min(1, open)} ${130 + 20 * Math.min(1, open)}`} strokeWidth={10} />
      {open <= 0 && <rect x={40} y={150} width={280} height={40} fill="#DDA46A" />}
      <rect x={130} y={220} width={100} height={60} fill="#FFFDF5" strokeWidth={5} />
    </g>
    <Tx x={180} y={260} s={22} fill="#2c9877">SEM TAXA</Tx>
  </svg>
);
