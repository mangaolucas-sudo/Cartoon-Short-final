import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, JULIA, POSES} from './Person';
import {QR, Comprovante, Confirma, Lista, Nota, Conta, LOJA, GOLPE} from './pixprops';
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
  lead: 'julia' | 'bento';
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

/* ---------------- CENAS DA LEI ---------------- */
export const DEFS: Record<string, Def> = {
  s6: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={JULIA} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'worried'} pose={f >= s0 + 22 ? POSES.down : POSES.shrug} look={0.8} /></Stage>
    ),
  },
  s7: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'GOLPE DO [QR CODE TROCADO]'}, {at: c.site, text: 'SITE FALSO [OU VÍRUS]'}, {at: c.troca, text: 'TROCA O CÓDIGO [NA HORA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.site, e: 'preocupado'}, {at: c.troca, e: 'apontando'}],
    draw: ({f, t, s0, c}) => {
      const k = Math.min(1, (f - s0) / 18);
      const mix = f >= c.troca ? Math.min(1, (f - c.troca) / 22) : 0;
      const bad = mix > 0.55;
      const bug = f >= c.site;
      return (
        <>
          <At x={330} y={800} s={pop(f, s0) * (bad ? 1 + 0.03 * Math.sin(t * 40) : 1)}><QR s={470} k={k} mix={mix} t={t} evil /></At>
          {bug && <At x={interpolate(f, [c.site, c.site + 20], [40, 150], {...clamp, easing: eo})} y={interpolate(f, [c.site, c.site + 20], [1100, 640], {...clamp, easing: eo}) + Math.sin(t * 20) * 4}
            r={Math.sin(t * 9) * 12} sh={false}><div style={{fontSize: 110}}>🦠</div></At>}
          {f >= s0 + 14 && <At x={330} y={1100} s={bad ? pop(f, c.troca + 12) : pop(f, s0 + 14)}><Etq txt={bad ? `PARA: ${GOLPE}` : `PARA: ${LOJA}`} bg={bad ? '#E0443A' : '#2c9877'} size={bad ? 38 : 46} /></At>}
        </>
      );
    },
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'O VALOR [É O MESMO]'}, {at: c.muda, text: 'MUDA [QUEM RECEBE]'}, {at: c.percebeu, text: 'ELA SÓ OLHOU [O VALOR] 👀'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.muda, e: 'apontando'}, {at: c.percebeu, e: 'preocupado'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={180} y={810} s={pop(f, s0) * 0.78} r={-3}><Comprovante para={LOJA} title="CERTO" /></At>
        <At x={500} y={820} s={pop(f, s0 + 5) * 0.78} r={3}><Comprovante para={GOLPE} title="TROCADO" bad={f >= c.muda ? (f - c.muda) / 6 : 0} hiValor={f >= c.percebeu} /></At>
        {f < c.muda && f >= s0 + 10 && <At x={340} y={1060} s={pop(f, s0 + 10)}><Etq txt="R$ 400 = R$ 400" bg="#2c9877" /></At>}
        {f >= c.muda && <At x={500} y={1100} s={pop(f, c.muda)}><R.Check s={110} ok={false} /></At>}
        {f >= c.muda && <At x={180} y={1100} s={pop(f, c.muda + 4)}><R.Check s={110} /></At>}
      </>
    ),
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'ANTES DE [CONFIRMAR]'}, {at: c.nome, text: 'OLHA O NOME [DE QUEM RECEBE]'}, {at: c.naoe, text: 'NÃO É A LOJA? [CANCELA!]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.nome, e: 'apontando'}, {at: c.cancela, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={850} s={pop(f, s0) * 1.1}><Confirma para={GOLPE} bad={f >= c.naoe} lupa={f >= c.nome && f < c.cancela ? (f - c.nome) / 10 : 0}
          cancel={f >= c.cancela ? Math.min(1, (f - c.cancela) / 8) : 0} /></At>
        {f >= c.cancela + 4 && <At x={330} y={880} r={-10} s={mv(f, c.cancela + 4, 1.22, 1, 5)}><P.Stamp text="CANCELADO" w={560} /></At>}
        {vis(f, c.cancela - 10, c.cancela + 10) && <At x={mv(f, c.cancela - 10, 600, 450, 10)} y={mv(f, c.cancela - 10, 1200, 1080, 10)} sh={false}><div style={{fontSize: 100}}>👆</div></At>}
      </>
    ),
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'JÁ PAGOU? [FAZ ASSIM] 👇'}, {at: c.mec, text: 'MED = [DEVOLUÇÃO DO PIX]'}, {at: c.bo, text: 'JÁ PAGOU? [FAZ ASSIM] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.med, e: 'apontando'}, {at: c.avisa, e: 'confiante'}],
    draw: ({f, c}) => {
      const n = [c.liga, c.med, c.bo, c.avisa].filter((a) => a !== undefined && f >= a).length;
      return <At x={330} y={840}><Lista w={630} items={c.bo !== undefined ? ['LIGA PRO BANCO', 'PEDE O MED', 'FAZ O B.O.', 'AVISA A LOJA'] : ['LIGA PRO BANCO', 'PEDE O MED']} n={n} /></At>;
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'QUANTO MAIS RÁPIDO, [MAIS CHANCE]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.volta, e: 'feliz'}],
    draw: ({f, t, s0, c}) => (
      <>
        <At x={190} y={680} s={pop(f, s0) * 1.25}><Conta name="J. S." bad /></At>
        <At x={470} y={990} s={pop(f, s0 + 4) * 1.25}><Conta name="JÚLIA" /></At>
        {f >= s0 + 8 && [0, 1, 2, 3].map((i) => {
          const k = Math.max(0, Math.min(1, (f - s0 - 8 - i * 6) / 22));
          if (k <= 0) return null;
          const x0 = 190, y0 = 680, x1 = 470, y1 = 990;
          return <At key={i} x={x0 + (x1 - x0) * k} y={y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * 140} r={k * 360} s={k < 1 ? 1 : 0} sh={false}><Nota w={190} /></At>;
        })}
        <At x={560} y={640} s={pop(f, s0 + 3)}><R.Clock w={170} t={t} speed={10} /></At>
        {f >= c.volta && <At x={470} y={1160} s={pop(f, c.volta)}><Etq txt="VOLTOU ✓" bg="#2c9877" /></At>}
      </>
    ),
  },
  s12: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA PRA QUEM [COMPRA ONLINE]'},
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
