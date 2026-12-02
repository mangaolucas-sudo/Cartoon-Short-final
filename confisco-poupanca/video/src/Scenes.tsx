import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, CELIA, POSES} from './Person';
import {Grupo, Poupanca, Doc, Ano, AppBC} from './cprops';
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
  lead: 'celia' | 'bento';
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
  s5: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={CELIA} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'worried'} pose={f >= s0 + 22 ? POSES.down : POSES.shrug} look={0.8} /></Stage>
    ),
  },
  s6: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'EM 1990, O [PLANO COLLOR]'}, {at: c.meses, text: 'TRAVOU A POUPANÇA [18 MESES]'}, {at: c.mp, text: 'POR [MEDIDA PROVISÓRIA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.meses, e: 'preocupado'}, {at: c.mp, e: 'apontando'}],
    draw: ({f, s0, c}) => (
      f < c.mp
        ? <>
            <At x={180} y={850} s={pop(f, s0) * 0.78}><Ano ano="1990" /></At>
            <At x={480} y={850} s={pop(f, s0 + 6) * 0.66}><Poupanca v={f >= c.meses ? "BLOQUEADA" : "LIVRE"} sub="DE TODO MUNDO" lock={f >= c.meses ? 1 : 0} /></At>
            {f >= c.meses && <At x={330} y={1080} s={pop(f, c.meses)}><Etq txt="🔒 18 MESES TRAVADA" bg="#E0443A" /></At>}
          </>
        : <At x={330} y={850} s={pop(f, c.mp) * 1.05}><Doc title="MEDIDA PROVISÓRIA" color="#6b4024" lines={[['BLOQUEIA A POUPANÇA'], ['VALE NA HORA']]} /></At>
    ),
  },
  s7: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'DESDE [2001]'}, {at: c.proibe, text: 'A CONSTITUIÇÃO [PROÍBE]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.proibe, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={640} s={pop(f, s0)}><R.LawCard w={560} title="CONSTITUIÇÃO · ART. 62" sub="EMENDA 32 DE 2001" color="#1E3A8A" /></At>
        <At x={330} y={960} s={pop(f, s0 + 6) * 0.8}><Doc title="MEDIDA PROVISÓRIA" color="#6b4024" lines={[['BLOQUEAR POUPANÇA', false]]} /></At>
        {f >= c.proibe - 2 && <At x={330} y={1010} s={mv(f, c.proibe - 2, 1.22, 1, 5)}><P.Stamp text="PROIBIDO" w={520} /></At>}
      </>
    ),
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'O PROJETO QUE [VIRALIZOU]'}, {at: c.esquecido, text: 'É SOBRE DINHEIRO [ESQUECIDO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.esquecido, e: 'apontando'}],
    draw: ({f, s0, c}) => (
      <At x={330} y={860} s={pop(f, s0) * 1.08}><Doc title="PROJETO DE LEI" lines={[
        ['SUA POUPANÇA', f >= c.poup ? false : undefined],
        ['DINHEIRO ESQUECIDO', f >= c.esquecido ? true : undefined],
        ['EM BANCO', f >= c.esquecido ? true : undefined]]} /></At>
    ),
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'O PERIGO [DE VERDADE]'}, {at: c.banco, text: '[CONTA SEGURA?] NÃO EXISTE'}, {at: c.existe, text: 'ISSO [NÃO EXISTE]'}],
    cues: ({s0, c}) => [{at: s0, e: 'preocupado'}, {at: c.banco, e: 'bravo'}, {at: c.existe, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={860} s={pop(f, s0)}><Grupo title="GERENTE 👔" msgs={[{from: '👔 GERENTE (NÚMERO NOVO)', txt: ['Transfere tudo pra', 'uma CONTA SEGURA!'], red: true}]} /></At>
        {f >= c.banco + 6 && <At x={330} y={860} s={pop(f, c.banco + 6)}><R.Check s={240} ok={false} /></At>}
        {f >= c.existe && <At x={330} y={1120} s={pop(f, c.existe)}><Etq txt="NÃO EXISTE ✋" bg="#E0443A" /></At>}
      </>
    ),
  },
  s10: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'RECEBEU [ESSE VÍDEO?]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.transfere, e: 'bravo'}],
    draw: ({f, c}) => {
      const n = [c.saca, c.transfere].filter((a) => a !== undefined && f >= a).length;
      return <At x={330} y={860}><Lista w={630} items={['NÃO SACA CORRENDO', 'NÃO TRANSFERE']} n={n} /></At>;
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'DINHEIRO [ESQUECIDO?]'}, {at: c.site, text: 'VALORES [A RECEBER]'}, {at: c.graca, text: 'É [DE GRAÇA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.site, e: 'apontando'}, {at: c.graca, e: 'feliz'}],
    draw: ({f, s0, c}) => <At x={330} y={850} s={pop(f, s0)}><AppBC gratis={f >= c.graca} /></At>,
  },
  s12: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA NO [GRUPO DA FAMÍLIA]'},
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
