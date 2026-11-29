import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, MARCOS, POSES} from './Person';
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
  lead: 'marcos' | 'bento';
  heads: (x: Ctx) => {at: number; text: string}[];
  cues: (x: Ctx) => LeadCue[];
  draw: (x: Ctx) => React.ReactNode;
  leadScale?: (x: Ctx) => number;
  leadHold?: (x: Ctx) => {L?: React.ReactNode; R?: React.ReactNode; pose?: any};
  walkIn?: (x: Ctx) => number | null;
  extra?: (x: Ctx) => React.ReactNode; // desenhado acima do personagem principal
};

/* ---------------- objetos da lei (estilo original) ---------------- */
const INK2 = '#1E120B';
type Linha = {l: string; v: string; c?: string};
const Parcela: React.FC<{title: string; color: string; lines: Linha[]; total?: string; totalCol?: string; ok?: boolean}> = ({title, color, lines, total, totalCol = INK2, ok}) => (
  <svg width={290} height={440} viewBox="0 0 290 440" style={{overflow: 'visible'}}>
    <rect x={6} y={6} width={278} height={428} rx={26} fill="#FFFDF5" stroke={INK2} strokeWidth={10} />
    <path d="M6 32 a26 26 0 0 1 26 -26 h226 a26 26 0 0 1 26 26 v68 H6 Z" fill={color} stroke={INK2} strokeWidth={10} />
    <text x={125} y={70} fontSize={38} fontFamily="Inter" fontWeight={900} fill="#fff" textAnchor="middle">{title}</text>
    {lines.map((ln, i) => (
      <g key={i}>
        <text x={145} y={150 + i * 96} fontSize={24} fontFamily="Inter" fontWeight={900} fill="#7A6A5A" textAnchor="middle" textLength={ln.l.length > 14 ? 250 : undefined} lengthAdjust="spacingAndGlyphs">{ln.l}</text>
        <text x={145} y={196 + i * 96} fontSize={46} fontFamily="Inter" fontWeight={900} fill={ln.c ?? INK2} textAnchor="middle">{ln.v}</text>
      </g>
    ))}
    {total && <>
      <path d="M30 336 H260" stroke={INK2} strokeWidth={6} />
      <text x={145} y={404} fontSize={62} fontFamily="Inter" fontWeight={900} fill={totalCol} textAnchor="middle" textLength={total.length > 7 ? 240 : undefined}
        lengthAdjust="spacingAndGlyphs">{total}</text>
    </>}
    {ok !== undefined && <g transform="translate(262 26)">
      <circle r={36} fill={ok ? '#2c9877' : '#E0443A'} stroke={INK2} strokeWidth={8} />
      {ok ? <path d="M-16 0 L-4 13 L18 -13" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke="#fff" strokeWidth={10} strokeLinecap="round" />}
    </g>}
  </svg>
);
const P1 = (ok = true) => <Parcela title="1ª PARCELA" color="#2c9877" ok={ok}
  lines={[{l: 'METADE DO SALÁRIO', v: 'R$ 2.500'}, {l: 'DESCONTO', v: 'R$ 0', c: '#2c9877'}]} total="R$ 2.500" totalCol="#2c9877" />;
const P2 = (k: number) => <Parcela title="2ª PARCELA" color="#E0443A"
  lines={[{l: 'METADE DO SALÁRIO', v: 'R$ 2.500'}, ...(k >= 1 ? [{l: 'INSS DO 13º TODO', v: '− R$ 501', c: '#E0443A'}] : [])]}
  total={k >= 2 ? 'R$ 1.998' : undefined} totalCol="#E0443A" />;
const Xmark: React.FC<{s?: number}> = ({s = 120}) => <R.Check s={s} ok={false} />;

/* ---------------- CENAS DA LEI ---------------- */
export const DEFS: Record<string, Def> = {
  s6: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={MARCOS} x={300} y={1560} s={0.72} t={t} expr={f >= s0 + 22 ? 'smile' : 'angry'} pose={f >= s0 + 22 ? POSES.down : POSES.hips} look={0.8} /></Stage>
    ),
  },
  s7: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: '1ª PARCELA: [SEM DESCONTO]'}, {at: c.inss, text: 'O INSS É DO [13º INTEIRO]'}, {at: c.segunda, text: 'E SAI TODO NA [2ª PARCELA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.inss, e: 'apontando'}, {at: c.segunda, e: 'confiante'}],
    draw: ({f, s0, c}) => {
      const k = f >= c.segunda ? 2 : f >= c.inss ? 1 : 0;
      const two = f >= c.inss;
      return (
        <>
          <At x={two ? 185 : 330} y={860} s={pop(f, s0) * (two ? 1.08 : 1.25)} r={two ? -3 : 0}>{P1()}</At>
          {two && <At x={495} y={860} s={pop(f, c.inss) * 1.08} r={3}>{P2(k)}</At>}
          {false && <At x={495} y={1150} s={pop(f, c.segunda)}><div style={{font: '900 58px Inter', color: '#fff', background: '#E0443A',
            border: '8px solid #1E120B', borderRadius: 18, padding: '2px 18px', whiteSpace: 'nowrap'}}>−R$ 501</div></At>}
        </>
      );
    },
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c, data}) => [{at: s0, text: 'POR ISSO [VEM MENOR]'}, {at: c.erro, text: data.name === 'youtube' ? 'MAS TEM [PRAZO] ⏰' : 'NÃO É ERRO. [É A REGRA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.regra, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={780} s={pop(f, s0) * 1.2}>{P2(2)}</At>
        {f >= c.regra - 3 && <At x={340} y={1085} r={-8} s={mv(f, c.regra - 3, 1.22, 1, 5)}><P.Stamp text="É A REGRA" w={600} color="#fff" /></At>}
      </>
    ),
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MAS PRESTA ATENÇÃO [NO PRAZO]'}, {at: c.atrasar, text: 'O PATRÃO [NÃO PODE ATRASAR]'}],
    cues: ({s0, c}) => [{at: s0, e: 'preocupado'}, {at: c.atrasar, e: 'explicando'}],
    draw: ({f, t, s0, c}) => (
      <>
        <At x={340} y={860} s={pop(f, s0 + 3) * (1 + 0.06 * Math.exp(-(((t * 1.6) % 1) * 6)))}><R.Warning s={300} /></At>
        {f >= c.atrasar && <At x={560} y={660} s={pop(f, c.atrasar)}><R.Clock w={180} t={t} speed={8} /></At>}
      </>
    ),
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: '1ª ATÉ [30 DE NOVEMBRO]'}, {at: c.seg, text: '2ª ATÉ [20 DE DEZEMBRO]'},
      {at: c.domingo, text: 'DIA 20 É [DOMINGO]'}, {at: c.sexta, text: 'PAGA ATÉ [SEXTA, DIA 18]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.domingo, e: 'confuso'}, {at: c.sexta, e: 'feliz'}],
    draw: ({f, s0, c}) => {
      const sx = f >= c.sexta;
      return (
        <>
          <At x={f >= c.seg ? 185 : 330} y={830} s={pop(f, s0) * (f >= c.seg ? 0.76 : 1.15)} r={-3}><P.Calendar top="NOV" day="30" sub="1ª PARCELA" w={440} /></At>
          {f >= s0 + 12 && <At x={f >= c.seg ? 290 : 540} y={f >= c.seg ? 1010 : 1060} s={pop(f, s0 + 12) * (f >= c.seg ? 0.8 : 1.1)}><R.Check s={110} /></At>}
          {f >= c.seg && <At x={505} y={830} s={pop(f, sx ? c.sexta : c.seg) * 0.76} r={3}>
            <P.Calendar top="DEZ" day={sx ? '18' : '20'} sub={sx ? 'SEXTA ✓' : f >= c.domingo ? 'DOMINGO' : '2ª PARCELA'} w={440} circle={sx ? mv(f, c.sexta, 0, 1, 14) : 0} /></At>}
          {f >= c.domingo && !sx && <At x={505} y={850} s={pop(f, c.domingo)}><Xmark s={170} /></At>}
          {sx && <At x={620} y={1010} s={pop(f, c.sexta + 6)}><R.Check s={120} /></At>}
        </>
      );
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'TUDO EM DEZEMBRO? [ATRASOU]'}, {at: c.multa, text: 'ATRASO DÁ [MULTA PRA EMPRESA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'preocupado'}, {at: c.atrasou, e: 'explicando'}, {at: c.multa, e: 'confiante'}],
    draw: ({f, s0, c, q}) => {
      if (f < c.multa) return (
        <>
          <At x={330} y={830} s={pop(f, s0) * 1.15} r={-3}><P.Calendar top="DEZ" day="18" sub="TUDO JUNTO?" w={440} /></At>
          {f >= c.atrasou - 3 && <At x={340} y={1030} r={-10} s={mv(f, c.atrasou - 3, 1.22, 1, 5)}><P.Stamp text="ATRASOU" w={560} /></At>}
        </>
      );
      const hits: number[] = (q.gavel ?? []).map(fr);
      const hi = lastIdx(hits, f);
      const ang = hi < 0 ? mv(f, c.multa, 0, -45, 6) : (f - hits[hi] < 3 ? 0 : -45 * Math.min(1, (f - hits[hi] - 3) / 6));
      return (
        <>
          <At x={330} y={650} s={pop(f, c.multa)}><R.LawCard w={580} title="MULTA" sub="PRA EMPRESA" color="#E0443A" /></At>
          <At x={320} y={930}><R.Gavel w={380} angle={ang} /></At>
        </>
      );
    },
  },
  s12: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'NÃO CAIU? [FAZ ASSIM] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.mt, e: 'confiante'}],
    draw: ({f, c}) => {
      const keys = [c.rh, c.cc, c.mt].filter((a) => a !== undefined);
      const n = keys.filter((a) => f >= a).length;
      const items = c.cc !== undefined ? ['FALA COM O RH', 'GUARDA O CONTRACHEQUE', 'MINISTÉRIO DO TRABALHO'] : ['FALA COM O RH', 'MINISTÉRIO DO TRABALHO'];
      return <At x={330} y={870}><R.Checklist w={630} items={items} n={n} /></At>;
    },
  },
  s14: {
    lead: 'bento',
    heads: ({s0, c, data}) => [{at: s0, text: 'MANDA PRA QUEM [JÁ TÁ GASTANDO]'},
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
