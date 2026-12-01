import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, JORGE, FILA, POSES} from './Person';
import {EscudoFGC, Produtos, Divisao, Meses, DoisCofres, AppFGC, CdbCard} from './fprops';
import {Nota} from './pixprops';
import {Lista} from './pixprops';
import * as P from './props';
import * as Q from './props2';
import * as R from './props3';

/* ---------------- tipos e utilitários ---------------- */
export type Expr = 'choque' | 'neutro' | 'preocupado' | 'triste' | 'feliz' | 'apontando' | 'acenando' | 'confuso' | 'bravo' | 'confiante' | 'explicando';
export type Word = {w: string; s: number; e: number};
export type BgItem = {at: number; kind: string; v: number};
export type Scene = {id: string; start: number; cues: Record<string, number>; bg: BgItem[]; seq: Record<string, any>; punch?: number[]};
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
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${Math.abs(r) <= 12 ? 0 : r}deg) scale(${s})`,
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
  lead: 'jorge' | 'bento';
  heads: (x: Ctx) => {at: number; text: string}[];
  cues: (x: Ctx) => LeadCue[];
  draw: (x: Ctx) => React.ReactNode;
  leadScale?: (x: Ctx) => number;
  leadHold?: (x: Ctx) => {L?: React.ReactNode; R?: React.ReactNode; pose?: any};
  walkIn?: (x: Ctx) => number | null;
  extra?: (x: Ctx) => React.ReactNode; // desenhado acima do personagem principal
};

/* ---------------- objetos da lei (estilo original, tudo reto) ---------------- */
const Etq: React.FC<{txt: string; bg: string; size?: number}> = ({txt, bg, size = 46}) => (
  <div style={{font: `900 ${size}px Inter`, color: '#fff', background: bg, border: '8px solid #1E120B', borderRadius: 18, padding: '4px 20px', whiteSpace: 'nowrap'}}>{txt}</div>
);

/* ---------------- CENAS DA LEI ---------------- */
export const DEFS: Record<string, Def> = {
  s6: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={JORGE} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'worried'} pose={f >= s0 + 22 ? POSES.down : POSES.shrug} look={0.8} /></Stage>
    ),
  },
  s7: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'QUEM ENTRA É [O FGC]'}, {at: c.devolve, text: 'ATÉ [R$ 250 MIL]'}, {at: c.juros, text: 'JÁ CONTANDO [OS JUROS]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.devolve, e: 'apontando'}, {at: c.juros, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <At x={330} y={850} s={pop(f, s0)}><EscudoFGC w={540} fill={f >= c.devolve ? Math.min(1, (f - c.devolve) / 24) : 0} juros={f >= c.juros} /></At>
    ),
  },
  s8: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'O QUE O [FGC COBRE]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.lca, e: 'confiante'}],
    draw: ({f, c}) => {
      const n = [c.conta, c.poupanca, c.cdb, c.lci, c.lca].filter((a) => a !== undefined && f >= a).length;
      return <At x={330} y={860}><Produtos w={600} n={n} /></At>;
    },
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'ELE TINHA [R$ 300 MIL]'}, {at: c.voltam, text: 'R$ 250 MIL [VOLTAM]'}, {at: c.outros, text: 'R$ 50 MIL [VÃO PRA FILA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.voltam, e: 'feliz'}, {at: c.outros, e: 'preocupado'}],
    draw: ({f, t, s0, c}) => (
      <>
        <At x={330} y={860} s={pop(f, s0)}><Divisao w={600} k={f >= c.voltam ? Math.min(1, (f - c.voltam) / 8) : 0} fila={f >= c.outros ? Math.min(1, (f - c.outros) / 12) : 0} /></At>
        
      </>
    ),
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'E NÃO É [NA HORA]'}, {at: c.meses, text: 'DEMOROU [UNS 2 MESES]'}],
    cues: ({s0, c}) => [{at: s0, e: 'preocupado'}, {at: c.meses, e: 'explicando'}],
    draw: ({f, s0, c}) => <At x={330} y={850} s={pop(f, s0)}><Meses w={600} k={f >= c.grande ? Math.min(1, (f - c.grande) / Math.max(1, c.meses + 20 - c.grande)) : 0} /></At>,
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'FAZ [ASSIM] 👇'}, {at: c.divide, text: 'DIVIDE ENTRE [BANCOS]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.divide, e: 'apontando'}],
    draw: ({f, s0, c}) => <At x={330} y={860} s={pop(f, s0)}><DoisCofres w={640} k={f >= c.divide ? Math.min(1, (f - c.divide) / 10) : 0.15} /></At>,
  },
  s12: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'RENDE MUITO MAIS? [DESCONFIA]'}],
    cues: ({s0}) => [{at: s0, e: 'bravo'}, {at: s0 + 30, e: 'confiante'}],
    draw: ({f, s0}) => (
      <>
        <At x={330} y={820} s={pop(f, s0)}><CdbCard w={520} /></At>
        {f >= s0 + 10 && <At x={330} y={1070} s={pop(f, s0 + 10)}><Etq txt="🚩 MUITO ACIMA? CUIDADO" bg="#E0443A" size={42} /></At>}
      </>
    ),
  },
  s13: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'O PEDIDO É PELO [APP DO FGC]'}, {at: c.anos, text: 'VOCÊ TEM [ATÉ 5 ANOS]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.anos, e: 'confiante'}],
    draw: ({f, s0, c}) => <At x={330} y={850} s={pop(f, s0)}><AppFGC anos={f >= c.anos} /></At>,
  },
  s14: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA PRA QUEM [USA UM BANCO SÓ]'},
      ...(c.segue !== undefined ? [{at: c.segue, text: 'SEGUE O [BENTO CONTAÊ]'}] : [])],
    cues: ({s0, c}) => [{at: s0, e: 'apontando'}, ...(c.segue !== undefined ? [{at: c.segue, e: 'acenando' as Expr}] : [])],
    draw: ({f, t, s0, c, q}) => {
      const tap = q.tap !== undefined ? fr(q.tap) : Infinity;
      return (
        <>
          <At x={330} y={c.segue !== undefined && f >= c.segue ? 760 : 900} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={230} /></At>
          {c.segue !== undefined && f >= c.segue && <At x={330} y={1040} s={pop(f, c.segue) * (vis(f, tap, tap + 4) ? 0.9 : 1)}>
            <P.FollowBtn w={480} done={f >= tap + 2} /></At>}
          {vis(f, tap - 10, tap + 14) && <At x={mv(f, tap - 10, 470, 400, 10)} y={mv(f, tap - 10, 1210, 1080, 10)} sh={false}>
            <div style={{fontSize: 100}}>👆</div></At>}
        </>
      );
    },
  },
};
