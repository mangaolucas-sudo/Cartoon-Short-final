import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, BIA, POSES} from './Person';
import {Extrato, LINHAS, CancelApp, Streams, Sacolas} from './gprops';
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
  lead: 'bia' | 'bento';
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
const Canal: React.FC<{ico: string; txt: string; on: boolean}> = ({ico, txt, on}) => (
  <div style={{width: 250, height: 160, background: on ? '#FFFDF5' : 'rgba(255,253,245,0.35)', border: '8px solid #1E120B', borderRadius: 24, display: 'flex',
    flexDirection: 'column', alignItems: 'center', justifyContent: 'center', font: '900 32px Inter', color: '#1E120B'}}>
    <div style={{fontSize: 60}}>{ico}</div>{txt}</div>
);

/* ---------------- CENAS DA LEI ---------------- */
export const DEFS: Record<string, Def> = {
  s8: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={BIA} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'angry'} pose={f >= s0 + 22 ? POSES.down : POSES.hips} look={0.8} /></Stage>
    ),
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: '1. O QUE VOCÊ [NÃO CONTRATOU]'}, {at: c.indevida, text: 'É COBRANÇA [INDEVIDA]'}, {at: c.dobro, text: 'VOLTA [EM DOBRO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.indevida, e: 'bravo'}, {at: c.dobro, e: 'feliz'}],
    draw: ({f, t, s0, c}) => {
      if (f < c.dobro) return (
        <>
          <At x={330} y={840} s={pop(f, s0)}><Extrato w={560} lines={LINHAS.slice(3).map((l) => ({...l, on: 1}))} /></At>
          {f >= c.indevida - 3 && <At x={330} y={1080} s={mv(f, c.indevida - 3, 1.22, 1, 5)}><P.Stamp text="COBRANÇA INDEVIDA" w={600} /></At>}
        </>
      );
      const k = Math.min(1, (f - c.dobro) / 14);
      return (
        <>
          <At x={330} y={640} s={pop(f, c.dobro)}><R.LawCard w={560} title="CDC · ART. 42" sub="PAGOU A MAIS? VOLTA EM DOBRO" color="#2c9877" /></At>
          <At x={130} y={960} s={pop(f, c.dobro + 4)}><Nota w={210} v="29,90" /></At>
          <At x={290} y={960} s={pop(f, c.dobro + 4)}><div style={{font: '900 110px Inter', color: '#FFE11A', WebkitTextStroke: '18px #1E120B', paintOrder: 'stroke fill'}}>×2</div></At>
          {[0, 1].map((i) => <At key={i} x={450} y={900 + i * 120 * k} s={pop(f, c.dobro + 10 + i * 5)}><Nota w={210} v="29,90" /></At>)}
        </>
      );
    },
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: '2. BANCO E OPERADORA: [CANCELA FÁCIL]'}, {at: c.app, text: 'PELO [MESMO CANAL]'}, {at: c.hora, text: 'CANCELA [NA HORA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.app, e: 'apontando'}, {at: c.hora, e: 'confiante'}],
    draw: ({f, s0, c}) => {
      if (f < c.app) return <At x={330} y={850} s={pop(f, s0)}><CancelApp /></At>;
      if (f < c.hora) return (
        <>
          {[['📱', 'APP', c.app], ['🌐', 'SITE', c.site], ['💬', 'WHATSAPP', c.zap]].map(([ico, txt, a], i) =>
            <At key={txt as string} x={330} y={650 + i * 190} s={f >= (a as number) ? pop(f, a as number) : 0}><Canal ico={ico as string} txt={txt as string} on /></At>)}
        </>
      );
      return <At x={330} y={850} s={pop(f, c.hora)}><CancelApp press={f < c.hora + 6} done={f >= c.hora + 6 ? (f - c.hora - 6) / 6 : 0} /></At>;
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: '3. NÃO USA? [CANCELA HOJE]'}, {at: c.entrega, text: 'DELIVERY: [JUNTA OS PEDIDOS]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.cancela, e: 'bravo'}, {at: c.entrega, e: 'feliz'}],
    draw: ({f, s0, c}) => {
      if (f < c.entrega) {
        const cut = [0, 1, 2].map((i) => (f >= c.cancela + i * 6 ? (f - c.cancela - i * 6) / 8 : 0));
        return (
          <>
            <At x={330} y={830} s={pop(f, s0) * 1.0}><Streams w={620} cut={cut} /></At>
            {f >= c.cancela && <At x={150 + Math.min(1, (f - c.cancela) / 18) * 400} y={830} sh={false}><Q.Scissors w={170} open={Math.abs(Math.sin(f / 2))} /></At>}
          </>
        );
      }
      return (
        <>
          <At x={180} y={860} s={pop(f, c.entrega)}><div style={{width: 270, boxSizing: 'border-box', background: '#FFFDF5', border: '8px solid #1E120B', borderRadius: 22, padding: 8, textAlign: 'center', font: '900 40px Inter'}}>
            <Sacolas w={230} n={5} /><div>5 TAXAS</div></div></At>
          <At x={490} y={860} s={pop(f, c.entrega + 8)}><div style={{width: 270, boxSizing: 'border-box', background: '#DCF5E6', border: '8px solid #1E120B', borderRadius: 22, padding: 8, textAlign: 'center', font: '900 40px Inter', color: '#2c9877'}}>
            <Sacolas w={230} n={1} /><div>1 TAXA ✓</div></div></At>
        </>
      );
    },
  },
  s13: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA PRA QUEM [DIZ QUE NÃO DÁ]'},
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
