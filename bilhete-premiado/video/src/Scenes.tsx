import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, SENHOR, HOMEM, POSES} from './Person';
import * as P from './props';
import * as Q from './props2';
import * as R from './props3';
import * as C from './props4';
import * as B from './props5';
import * as G from './props6';

/* ---------------- tipos e utilitários ---------------- */
export type Expr = 'choque' | 'neutro' | 'preocupado' | 'triste' | 'feliz' | 'apontando' | 'acenando' | 'confuso' | 'bravo'
  | 'confiante' | 'explicando' | 'dancando' | 'celular' | 'procurando' | 'chorando' | 'fone';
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
        opacity: o, filter: sh ? 'drop-shadow(0 14px 0 rgba(20,6,20,0.4)) drop-shadow(0 0 30px rgba(0,0,0,0.25))' : undefined}}>{children}</div>
    );
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Big: React.FC<{text: string; size?: number; color?: string}> = ({text, size = 90, color = '#fff'}) => (
  <div style={{font: `900 ${size}px/1 Inter`, color, WebkitTextStroke: `${size / 6}px #1A0E06`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{text}</div>
);
const Chip: React.FC<{text: string; bg?: string; size?: number}> = ({text, bg = '#E0443A', size = 70}) => (
  <div style={{background: bg, border: '9px solid #1E120B', borderRadius: 22, padding: '6px 26px'}}><Big text={text} size={size} /></div>
);

export type Ctx = {f: number; t: number; s0: number; c: Record<string, number>; q: Record<string, any>; data: Data; end: number};
export type LeadCue = {at: number; e: Expr};
export type Def = {
  lead: 'senhor' | 'homem' | 'bento';
  leadTalk?: (x: Ctx) => number;
  heads: (x: Ctx) => {at: number; text: string}[];
  cues: (x: Ctx) => LeadCue[];
  draw: (x: Ctx) => React.ReactNode;
  leadHold?: (x: Ctx) => {L?: React.ReactNode; R?: React.ReactNode; pose?: any};
  leadScale?: (x: Ctx) => number;
  walkIn?: (x: Ctx) => number | null;
  extra?: (x: Ctx) => React.ReactNode;
};

export const HOOK = 'BILHETE DE [R$ 500 MIL?]';
const tt = (d: Data) => d.name === 'tiktok';
const BIG_TICKET_POSE = {L: [150, 20] as [number, number], R: [40, 70] as [number, number]};

/* gancho / loop: senhor com o bilhete amarelo */
const hook = (f: number, t: number, c: {n500?: number; dividir?: number}, still = false) => (
  <>
    <At x={330} y={800} r={-5 + (still ? 0 : Math.sin(t * 5) * 3)} s={still ? 1 : (c.n500 !== undefined && f >= c.n500 ? 1 + 0.1 * Math.exp(-(f - c.n500) / 4) : 1)}>
      <G.Bilhete w={520} shine={((t * 0.7) % 1)} /></At>
    {!still && c.dividir !== undefined && f >= c.dividir && <At x={330} y={1080} s={pop(f, c.dividir)} r={4}>
      <Chip text="½ PRA VOCÊ?" bg="#2c9877" size={66} /></At>}
  </>
);

/* duas pessoas na cena: o secundário fica à esquerda */
const Side: React.FC<{P: any; x?: number; s?: number; t: number; expr: any; pose?: any; look?: number; talk?: number; walk?: number | null;
  flip?: boolean; finger?: any; holdL?: React.ReactNode; holdR?: React.ReactNode}> = ({x = 280, s = 0.82, ...o}) => (
  <Stage><Person x={x} y={1560} s={s} {...o} pose={o.pose ?? POSES.down} /></Stage>
);

export const DEFS: Record<string, Def> = {
  s1: {
    lead: 'senhor',
    heads: () => [{at: 0, text: HOOK}],
    cues: ({c}) => [{at: 0, e: 'feliz'}, {at: c.dividir, e: 'explicando'}],
    leadHold: () => ({pose: BIG_TICKET_POSE}),
    draw: ({f, t, c}) => hook(f, t, c),
  },
  s2: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'NO FINAL: [O QUE A LEI DIZ]'}],
    cues: ({s0}) => [{at: s0, e: 'acenando'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0, q}) => {
      const tap = fr(q.tap);
      return (
        <>
          <At x={340} y={720} s={pop(f, s0)}><G.Selo w={520} /></At>
          <At x={340} y={1000} s={pop(f, s0 + 6) * (vis(f, tap, tap + 4) ? 0.9 : 1 + 0.06 * Math.sin(t * 8))}><P.FollowBtn w={480} done={f >= tap + 2} /></At>
          {vis(f, tap - 10, tap + 14) && <At x={mv(f, tap - 10, 470, 400, 10)} y={mv(f, tap - 10, 1170, 1040, 10)} sh={false}>
            <div style={{fontSize: 100}}>👆</div></At>}
        </>
      );
    },
  },
  s3: {
    lead: 'senhor',
    heads: ({s0, c, data}) => tt(data) ? [{at: s0, text: '"NÃO SEI [LER]..."'}, {at: c.doc, text: '"NÃO TENHO [DOCUMENTO]"'},
      {at: c.sacar, text: '"NÃO CONSIGO [SACAR]"'}] : [{at: s0, text: '"NÃO CONSIGO [SACAR]"'}],
    cues: ({s0, c}) => [{at: s0, e: 'confuso'}, {at: c.sacar, e: 'preocupado'}],
    draw: ({f, s0, c}) => (
      <>
        {f >= c.doc && <At x={340} y={820} s={pop(f, c.doc)} r={-4}><G.Documento w={440} x={mv(f, c.doc + 4, 0, 1, 12)} /></At>}
        {f < c.doc && <At x={340} y={820} s={pop(f, s0)} sh={false}><Q.QMark s={200} /></At>}
        {f >= c.sacar && <At x={330} y={1150} s={pop(f, c.sacar)}><Chip text="NÃO SACA SOZINHO" size={50} /></At>}
      </>
    ),
  },
  s4: {
    lead: 'homem',
    heads: ({s0, c}) => [{at: s0, text: 'UM HOMEM [BEM VESTIDO]...'}, {at: c.conf, text: 'CONFERE [NO CELULAR]'}, {at: c.premiado, text: '"TÁ [PREMIADO!]"'}],
    cues: ({s0, c}) => [{at: s0, e: 'confiante'}, {at: c.conf, e: 'neutro'}, {at: c.premiado, e: 'feliz'}],
    leadTalk: ({f, c}) => (vis(f, c.premiado - 20, c.premiado + 26) ? 0.9 : 0),
    leadHold: ({f, c}) => (f >= c.conf ? {pose: {L: [40, -125], R: [40, 70]},
      L: <g transform="translate(-36 -120) scale(0.28)"><G.PhoneCheck w={260} ok={mv(f, c.conf + 20, 0, 1, 10)} /></g>} : {}),
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0, c}) => (
      <>
        <Side P={SENHOR} x={210} s={0.78} t={t} expr={f >= c.premiado ? 'happy' : 'surprised'} look={0.8}
          pose={f >= c.premiado ? {L: [150, 20], R: [150, 20]} : POSES.hips} />
        {f >= c.conf && <At x={470} y={900} s={pop(f, c.conf)}><G.PhoneCheck w={220} ok={mv(f, c.conf + 20, 0, 1, 10)} /></At>}
      </>
    ),
  },
  s5: {
    lead: 'senhor',
    heads: ({s0, c}) => [{at: s0, text: 'A [PROPOSTA]:'}, {at: c.mil2, text: 'SÓ [R$ 2.000] DE GARANTIA'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.mil2, e: 'confiante'}],
    draw: ({f, t, s0, c}) => (
      <>
        <Side P={HOMEM} x={190} s={0.74} t={t} expr="smug" look={0.8} pose={POSES.cross} />
        <At x={380} y={760} s={pop(f, s0) * (f >= c.mil2 ? 1 + 0.08 * Math.exp(-(f - c.mil2) / 4) : 1)} r={-3}><G.CartaoPedido w={460} /></At>
      </>
    ),
  },
  s6: {
    lead: 'senhor',
    heads: ({s0, c}) => [{at: s0, text: 'AJUDA OU [CORRE?]'}, {at: c.comenta, text: 'COMENTA [AGORA] 👇'}],
    cues: ({s0}) => [{at: s0, e: 'confiante'}],
    draw: ({f, t, s0, c}) => (
      <>
        <At x={350} y={1000} s={pop(f, s0)}><G.Botoes w={580} pulse={t * 7} /></At>
        {f >= c.comenta && <At x={350} y={760 + Math.abs(Math.sin((f - c.comenta) / 6)) * 24} s={pop(f, c.comenta)}><P.ArrowDown w={90} /></At>}
      </>
    ),
  },
  s7: {
    lead: 'homem',
    heads: ({s0, c}) => [{at: s0, text: 'SE PAGOU, [JÁ ERA]'}, {at: c.juntos, text: 'OS DOIS [TRABALHAM JUNTOS]'}],
    cues: ({s0, c}) => [{at: s0, e: 'confiante'}, {at: c.juntos, e: 'feliz'}],
    leadHold: ({f, c}) => (f >= c.juntos ? {pose: {L: [110, -80 + Math.sin(f / 3) * 6], R: [40, 70]}} : {}),
    draw: ({f, t, s0, c}) => (
      <>
        <Side P={SENHOR} x={f >= c.juntos ? 258 : 230} s={0.85} t={t} expr={f >= c.juntos ? 'happy' : 'smug'} look={0.8}
          pose={f >= c.juntos ? {L: [8, 0], R: [110, -80 + Math.sin(f / 3) * 6]} : POSES.hips} />
        <At x={330} y={730} r={-4}><G.BilheteRasgado w={460} k={mv(f, c.rasga, 0, 1, 22)} /></At>
        {f >= c.juntos && f < c.rasga && <At x={550} y={1080} s={pop(f, c.juntos)} sh={false}><div style={{fontSize: 90}}>🤝</div></At>}
      </>
    ),
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'GOLPE DO [BILHETE PREMIADO]'}, {at: c.anos, text: 'GOLPE DESDE [OS ANOS 40]'}, {at: c.idosos, text: 'ALVO: [IDOSOS]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.idosos, e: 'bravo'}],
    walkIn: ({s0}) => s0,
    draw: ({f, s0, c}) => (
      <>
        {f < c.idosos && <At x={340} y={820} s={pop(f, f >= c.anos ? c.anos : s0)} r={-4}>
          <div style={{filter: f >= c.anos ? 'sepia(0.85)' : undefined}}><G.Bilhete w={460} /></div></At>}
        {f >= c.anos && f < c.idosos && <At x={330} y={1100} s={pop(f, c.anos)}><Chip text="DESDE 1940" bg="#6b4024" size={70} /></At>}
        {f >= c.idosos && <>
          <At x={340} y={820} s={pop(f, c.idosos)}><R.Warning s={260} /></At>
          <At x={340} y={1100} s={pop(f, c.idosos + 6)}><Chip text="VÍTIMAS: IDOSOS" size={60} /></At>
        </>}
      </>
    ),
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'ISSO É [ESTELIONATO]'}, {at: c.art, text: 'ESTELIONATO · [ART. 171] · 1 A 5 ANOS'},
      ...(c.idosa !== undefined ? [{at: c.idosa, text: 'CONTRA IDOSO: [ATÉ O DOBRO]'}] : [])],
    cues: ({s0, c}) => [{at: s0, e: 'bravo'}, {at: c.art, e: 'explicando'}, ...(c.idosa !== undefined ? [{at: c.idosa, e: 'bravo' as Expr}] : [])],
    walkIn: ({s0, data}) => (tt(data) ? null : s0),
    draw: ({f, s0, c}) => {
      const hits = [s0 + 10, s0 + 22];
      const ang = hits.some((a) => vis(f, a, a + 3)) ? 0 : -40;
      return (
        <>
          {f >= c.art && <At x={350} y={800} s={pop(f, c.art)}><R.LawCard w={520} title="CÓDIGO PENAL" sub="ART. 171" color="#6b4024" /></At>}
          <At x={320} y={1100}><R.Gavel w={330} angle={ang} /></At>
          {c.idosa !== undefined && f >= c.idosa && <At x={330} y={620} s={pop(f, c.idosa)} r={-4}><Chip text="PENA ×2" size={60} /></At>}
        </>
      );
    },
  },
  s10: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'SE ACONTECER [COM VOCÊ] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.liga, e: 'confiante'}],
    draw: ({f, c}) => (
      <At x={320} y={960}><R.Checklist w={520} items={['NÃO ENTREGA NADA', 'SE AFASTA', 'LIGA 190']} n={[c.nada, c.afasta, c.liga].filter((a) => f >= a).length} /></At>
    ),
  },
  s11: {
    lead: 'senhor',
    heads: ({s0, c}) => [{at: s0, text: 'MANDA PROS [SEUS PAIS]'}, {at: c.lembra, text: HOOK}],
    cues: ({s0}) => [{at: s0, e: 'feliz'}],
    leadHold: () => ({pose: BIG_TICKET_POSE}),
    draw: ({f, t}) => hook(f, t, {}, false),
  },
};
