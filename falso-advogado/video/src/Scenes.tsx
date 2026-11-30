import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, ANTONIO, POSES} from './Person';
import {Ficha, ProcPublico, Alvara, DoisNumeros, ZapPhone, Foto, NUM_FALSO, NUM_REAL} from './advprops';
import {TelaPix} from './pixprops';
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
  lead: 'antonio' | 'bento';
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
/* dois contatos de WhatsApp lado a lado (cópia) */
const Contato: React.FC<{num: string; bad?: boolean; w?: number}> = ({num, bad, w = 280}) => (
  <svg width={w} height={w * 1.1} viewBox="0 0 280 308" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={268} height={296} rx={26} fill="#FFFDF5" stroke={bad ? '#E0443A' : '#1E120B'} strokeWidth={bad ? 12 : 9} />
    <g transform="translate(140 100)"><Foto r={62} /></g>
    <text x={140} y={208} fontSize={28} fontFamily="Inter" fontWeight={900} fill="#1E120B" textAnchor="middle">DR. RICARDO</text>
    <text x={140} y={260} fontSize={24} fontFamily="Inter" fontWeight={900} fill={bad ? '#E0443A' : '#2c9877'} textAnchor="middle">{num}</text>
  </svg>
);

/* ---------------- CENAS DA LEI ---------------- */
export const DEFS: Record<string, Def> = {
  s7: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={ANTONIO} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'sad'} pose={f >= s0 + 22 ? POSES.down : POSES.shrug} look={0.8} /></Stage>
    ),
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'GOLPE DO [FALSO ADVOGADO]'}],
    cues: ({s0}) => [{at: s0, e: 'explicando'}, {at: s0 + 30, e: 'apontando'}],
    draw: ({f, s0}) => {
      const k = Math.max(0, Math.min(1, (f - s0 - 16) / 14));
      return (
        <>
          <At x={330} y={830} s={pop(f, s0) * 0.95}><Ficha k={k} /></At>
          {k >= 1 && <At x={330} y={1105} s={pop(f, s0 + 30)}><Etq txt="É GOLPISTA 🎭" bg="#E0443A" /></At>}
        </>
      );
    },
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'O PROCESSO [É PÚBLICO]'}, {at: c.sabe, text: 'O GOLPISTA [SABE TUDO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.sabe, e: 'apontando'}],
    draw: ({f, s0, c}) => {
      const n = [c.numero, c.nome, c.adv].filter((a) => f >= a).length;
      return <At x={330} y={850} s={pop(f, s0) * 1.05}><ProcPublico n={n} /></At>;
    },
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'COPIA A FOTO [E O ESCRITÓRIO]'}, {at: c.cria, text: 'NÚMERO [NOVO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.cria, e: 'apontando'}],
    draw: ({f, s0, c}) => {
      const k = Math.max(0, Math.min(1, (f - s0 - 8) / 16));
      return (
        <>
          <At x={180} y={840} s={pop(f, s0) * 1.04}><Contato num={NUM_REAL} /></At>
          {k > 0 && <At x={180 + 310 * k} y={840 - Math.sin(Math.PI * k) * 120} s={k < 1 ? 0.6 : 0} sh={false}><svg width={140} height={140} viewBox="-70 -70 140 140"><Foto r={62} /></svg></At>}
          {k >= 1 && <At x={490} y={840} s={pop(f, s0 + 24) * 1.04}><Contato num={NUM_FALSO} bad={f >= c.cria} /></At>}
          {f >= c.cria && <At x={490} y={1100} s={pop(f, c.cria)}><Etq txt="NÚMERO NOVO ⚠️" bg="#E0443A" size={38} /></At>}
          {k >= 1 && <At x={180} y={1100} s={pop(f, s0 + 24)}><Etq txt="ORIGINAL" bg="#2c9877" size={38} /></At>}
        </>
      );
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'QUEM LIBERA É [A JUSTIÇA]'}, {at: c.ninguem, text: 'NINGUÉM COBRA [TAXA NO PIX]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.ninguem, e: 'confiante'}],
    draw: ({f, s0, c}) => f < c.ninguem
      ? <At x={330} y={850} s={pop(f, s0) * 1.05}><Alvara k={Math.min(1, (f - s0 - 6) / 24)} /></At>
      : <>
          <At x={330} y={830} s={pop(f, c.ninguem)}><TelaPix val="TAXA R$ 2.400" k={1} /></At>
          {f >= c.ninguem + 5 && <At x={330} y={830} s={pop(f, c.ninguem + 5)}><R.Check s={260} ok={false} /></At>}
        </>,
  },
  s12: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'RECEBEU [ESSA MENSAGEM?]'}, {at: c.liga, text: 'LIGA NO [NÚMERO ANTIGO]'}, {at: c.nunca, text: 'NUNCA NO [NÚMERO NOVO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.liga, e: 'apontando'}, {at: c.nunca, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={850} s={pop(f, s0) * 1.02}><DoisNumeros ok={f >= c.liga ? 1 : 0} dial={f >= c.liga + 10 ? 1 : 0} bad={f >= c.nunca ? 1 : 0} /></At>
        {f >= c.nunca + 4 && <At x={480} y={760} s={pop(f, c.nunca + 4)}><R.Check s={150} ok={false} /></At>}
        {f >= c.liga + 4 && <At x={180} y={760} s={pop(f, c.liga + 4)}><R.Check s={130} /></At>}
      </>
    ),
  },
  s13: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'JÁ PAGOU? [FAZ ASSIM] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.avisa, e: 'confiante'}],
    draw: ({f, c}) => {
      const keys = [c.liga, c.med, c.bo, c.avisa].filter((a) => a !== undefined);
      const n = keys.filter((a) => f >= a).length;
      const items = c.bo !== undefined ? ['LIGA PRO BANCO', 'PEDE O MED', 'FAZ O B.O.', 'AVISA SEU ADVOGADO'] : ['LIGA PRO BANCO', 'PEDE O MED'];
      return <At x={330} y={850}><Lista w={630} items={items} n={n} /></At>;
    },
  },
  s14: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA PRA QUEM [TEM PROCESSO]'},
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
