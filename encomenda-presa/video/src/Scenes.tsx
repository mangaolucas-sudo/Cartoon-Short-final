import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, CARLA, POSES} from './Person';
import {SmsPhone, CaixaPresa, SiteFalso, AppOficial, CODIGO} from './encprops';
import {Lista} from './pixprops';
import * as P from './props';
import * as Q from './props2';
import * as R from './props3';

/* ---------------- tipos e utilitários ---------------- */
export type Expr = 'choque' | 'neutro' | 'preocupado' | 'triste' | 'feliz' | 'apontando' | 'acenando' | 'confuso' | 'bravo' | 'confiante' | 'explicando';
export type Word = {w: string; s: number; e: number};
export type BgItem = {at: number; kind: string; v: number};
export type Scene = {id: string; start: number; cues: Record<string, number>; bg: BgItem[]; seq: Record<string, any>};
export type Data = {name: string; fps: number; duration: number; frames: number; scenes: Scene[]; words: Word[]; sfx: any[]; duck: number[] | null};
export const FPS = 30;
export const fr = (s: number) => Math.round(s * FPS);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const eo = Easing.out(Easing.cubic);
const eio = Easing.inOut(Easing.cubic);
export const pop = (f: number, at: number) => {
  if (f < at) return 0;
  const k = Math.min(1, (f - at) / 7);
  return 0.8 + 0.2 * eo(k) + 0.08 * Math.sin(Math.PI * k) * (1 - k);
};
export const mv = (f: number, at: number, a: number, b: number, d = 8) => interpolate(f, [at, at + d], [a, b], {...clamp, easing: eio});
export const vis = (f: number, a: number, b = Infinity) => f >= a && f < b;
export const lastIdx = (arr: number[], f: number) => { let i = -1; arr.forEach((a, k) => { if (a <= f) i = k; }); return i; };

export const At: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; sh?: boolean; children: React.ReactNode}> =
  ({x, y, s = 1, r = 0, o = 1, sh = true, children}) =>
    s <= 0 ? null : (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`,
        opacity: o, filter: sh ? 'drop-shadow(0 14px 0 rgba(40,14,0,0.35)) drop-shadow(0 0 30px rgba(0,0,0,0.25))' : undefined}}>{children}</div>
    );
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Big: React.FC<{text: string; size?: number; color?: string}> = ({text, size = 90, color = '#fff'}) => (
  <div style={{font: `900 ${size}px/1 Inter`, color, WebkitTextStroke: `${size / 6}px #1A0E06`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{text}</div>
);

export type Ctx = {f: number; t: number; s0: number; c: Record<string, number>; q: Record<string, any>; data: Data; end: number};
export type LeadCue = {at: number; e: Expr};
export type Def = {
  lead: 'carla' | 'bento';
  heads: (x: Ctx) => {at: number; text: string}[];
  cues: (x: Ctx) => LeadCue[];
  draw: (x: Ctx) => React.ReactNode;
  leadScale?: (x: Ctx) => number;
  leadHold?: (x: Ctx) => {L?: React.ReactNode; R?: React.ReactNode; pose?: any};
  walkIn?: (x: Ctx) => number | null;
  extra?: (x: Ctx) => React.ReactNode; // desenhado acima do personagem principal
};

/* ---------------- objetos da lei (estilo original) ---------------- */
const Etq: React.FC<{txt: string; bg: string; size?: number}> = ({txt, bg, size = 46}) => (
  <div style={{font: `900 ${size}px Inter`, color: '#fff', background: bg, border: '8px solid #1E120B', borderRadius: 18, padding: '4px 20px', whiteSpace: 'nowrap'}}>{txt}</div>
);
const CodigoCard: React.FC<{k: number}> = ({k}) => (
  <svg width={560} height={220} viewBox="0 0 560 220" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={548} height={208} rx={24} fill="#FFFDF5" stroke="#1E120B" strokeWidth={10} />
    <text x={280} y={70} fontSize={34} fontFamily="Inter" fontWeight={900} fill="#7A6A5A" textAnchor="middle">CÓDIGO DE RASTREIO</text>
    {CODIGO.split('').map((ch, i) => {
      const sp = Math.floor(k * 30 + i * 7) % 36;
      const shown = k >= 1 ? ch : '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'[sp];
      return <text key={i} x={46 + i * 36.5} y={160} fontSize={52} fontFamily="Inter" fontWeight={900} fill="#1E120B" textAnchor="middle">{shown}</text>;
    })}
  </svg>
);

/* ---------------- CENAS DA LEI ---------------- */
export const DEFS: Record<string, Def> = {
  s6: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={CARLA} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'angry'} pose={f >= s0 + 22 ? POSES.down : POSES.hips} look={0.8} /></Stage>
    ),
  },
  s7: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'GOLPE DA [ENCOMENDA PRESA]'}, {at: c.link, text: 'O LINK LEVA PRA UM [SITE FALSO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.link, e: 'apontando'}],
    draw: ({f, t, s0, c}) => (
      <>
        {f < (c.link ?? 1e9) && <At x={330} y={820} s={pop(f, s0) * 1.6}><CaixaPresa w={360} lock={Math.min(1, (f - s0 - 6) / 6)} bars={Math.min(1, (f - s0) / 6)} /></At>}
        {c.link !== undefined && f >= c.link && <At x={330} y={830} s={pop(f, c.link) * 1.15}><SiteFalso t={t} lupa={f >= c.falso ? (f - c.falso) / 10 : 0} red /></At>}
        {c.falso !== undefined && f >= c.falso + 12 && <At x={330} y={540} s={pop(f, c.falso + 12)}><Etq txt="SITE FALSO 🚫" bg="#E0443A" /></At>}
      </>
    ),
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'E O CÓDIGO [DE RASTREIO?]'}, {at: c.inventado, text: 'MUITAS VEZES É [INVENTADO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'confuso'}, {at: c.inventado, e: 'explicando'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={800} s={pop(f, s0) * 1.05}><CodigoCard k={Math.min(1, (f - s0) / 24)} /></At>
        {f >= c.inventado - 3 && <At x={330} y={1010} r={-8} s={mv(f, c.inventado - 3, 1.22, 1, 5)}><P.Stamp text="INVENTADO" w={560} /></At>}
      </>
    ),
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'NÃO COBRAM TAXA [POR LINK]'}, {at: c.zap, text: 'NEM NO SMS, [NEM NO WHATSAPP]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.link, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={830} s={pop(f, s0) * 1.05}><SmsPhone n={2} badLink={f >= c.link} /></At>
        {f >= c.link + 4 && <At x={330} y={830} s={pop(f, c.link + 4)}><R.Check s={230} ok={false} /></At>}
        {f >= c.zap && <At x={560} y={620} s={pop(f, c.zap)}><div style={{fontSize: 110}}>💬</div></At>}
        {f >= c.zap + 4 && <At x={560} y={620} s={pop(f, c.zap + 4)}><R.Check s={90} ok={false} /></At>}
      </>
    ),
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'ANTES DE PAGAR [QUALQUER TAXA]'}, {at: c.abre, text: 'ABRE O [SITE OU APP OFICIAL]'},
      {at: c.digita, text: 'DIGITA O CÓDIGO [VOCÊ MESMO]'}, {at: c.nada, text: 'NADA A PAGAR? [GOLPE!]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.digita, e: 'apontando'}, {at: c.golpe, e: 'confiante'}],
    draw: ({f, s0, c}) => {
      if (f < c.abre) return <At x={330} y={830} s={pop(f, s0) * 1.05}><SmsPhone n={2} badLink /></At>;
      const k = f >= c.digita ? Math.min(1, (f - c.digita) / 28) : 0;
      return (
        <>
          <At x={330} y={830} s={pop(f, c.abre) * 1.05}><AppOficial k={k} result={f >= c.nada ? (f - c.nada) / 6 : 0} /></At>
        </>
      );
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'JÁ PAGOU? [FAZ ASSIM] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.bo, e: 'confiante'}],
    draw: ({f, c}) => {
      const keys = [c.liga, c.med, c.bo].filter((a) => a !== undefined);
      const n = keys.filter((a) => f >= a).length;
      return <At x={330} y={850}><Lista w={630} items={c.bo !== undefined ? ['LIGA PRO BANCO', 'PEDE O MED', 'FAZ O B.O.'] : ['LIGA PRO BANCO', 'PEDE O MED']} n={n} /></At>;
    },
  },
  s13: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA PRA QUEM [ESPERA ENCOMENDA]'},
      ...(c.segue !== undefined ? [{at: c.segue, text: 'SEGUE O [BENTO CONTAÊ]'}] : [])],
    cues: ({s0, c}) => [{at: s0, e: 'apontando'}, ...(c.segue !== undefined ? [{at: c.segue, e: 'acenando' as Expr}] : [])],
    draw: ({f, t, s0, c, q}) => {
      const tap = q.tap !== undefined ? fr(q.tap) : Infinity;
      return (
        <>
          <At x={340} y={c.segue !== undefined && f >= c.segue ? 760 : 900} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={230} /></At>
          {c.segue !== undefined && f >= c.segue && <At x={340} y={1040} s={pop(f, c.segue) * (vis(f, tap, tap + 4) ? 0.9 : 1)}>
            <P.FollowBtn w={480} done={f >= tap + 2} /></At>}
          {vis(f, tap - 10, tap + 14) && <At x={mv(f, tap - 10, 470, 400, 10)} y={mv(f, tap - 10, 1210, 1080, 10)} sh={false}>
            <div style={{fontSize: 100}}>👆</div></At>}
        </>
      );
    },
  },
};
