import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, BIA, SEGURANCA, CAIXA_BAR, AMIGOS, FILA, POSES} from './Person';
import * as P from './props';
import * as Q from './props2';
import * as R from './props3';
import * as C from './props4';

/* ---------------- tipos e utilitários ---------------- */
export type Expr = 'choque' | 'neutro' | 'preocupado' | 'triste' | 'feliz' | 'apontando' | 'acenando' | 'confuso' | 'bravo'
  | 'confiante' | 'explicando' | 'dancando' | 'celular' | 'procurando' | 'chorando';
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
  lead: 'bia' | 'bento';
  heads: (x: Ctx) => {at: number; text: string}[];
  cues: (x: Ctx) => LeadCue[];
  draw: (x: Ctx) => React.ReactNode;
  leadHold?: (x: Ctx) => {L?: React.ReactNode; R?: React.ReactNode; pose?: any};
  leadScale?: (x: Ctx) => number;
  walkIn?: (x: Ctx) => number | null;
  extra?: (x: Ctx) => React.ReactNode;
};

export const HOOK = 'R$ 300 POR [R$ 12?]';
const tt = (d: Data) => d.name === 'tiktok';

/* gancho / loop: comanda caindo + plaquinha R$ 300 */
const hook = (f: number, t: number, a0: number, placaAt: number) => {
  const k = Math.min(1, Math.max(0, (f - a0) / 22));
  const y = interpolate(k, [0, 1], [720, 1270], {easing: Easing.in(Easing.quad)});
  const land = f - a0 - 22;
  return (
    <>
      <At x={330 + Math.sin((f - a0) / 4) * 60 * (1 - k)} y={land > 0 ? 1270 : y} r={land > 0 ? 78 : (f - a0) * 21}
        s={land > 0 ? 1 + 0.08 * Math.exp(-land / 3) : 1}><C.Comanda w={170} /></At>
      {f >= placaAt && <At x={360} y={720} r={-4} s={mv(f, placaAt, 1.2, 1, 6)}><C.Placa w={540} /></At>}
    </>
  );
};

/* ---------------- CENAS ---------------- */
export const DEFS: Record<string, Def> = {
  s1: {
    lead: 'bia',
    heads: () => [{at: 0, text: HOOK}],
    cues: () => [{at: 0, e: 'choque'}],
    draw: ({f, t, c}) => <>{hook(f, t, 0, 3)}{f >= c.n300 && <At x={600} y={560} r={10} s={pop(f, c.n300)}><Big text="MULTA!" size={70} color="#FFE11A" /></At>}</>,
  },
  s2: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'E O [SEGURANÇA]...'}, {at: c.sem, text: '"SEM PAGAR, [NÃO SAI]"'}],
    cues: ({s0, c}) => [{at: s0, e: 'preocupado'}, {at: c.sem, e: 'choque'}],
    draw: ({f, t, s0, c}) => {
      const wx = mv(f, s0, -260, 280, 16);
      const walking = f < s0 + 16;
      const wag = f >= c.sem;
      return (
        <>
          <Stage><Person P={SEGURANCA} x={wx} y={1580} s={1.0} t={t} expr={wag ? 'angry' : 'smug'} look={0.7}
            walk={walking ? (f - s0) / 9 : null} pose={walking ? POSES.walk : wag ? {L: [20, -110], R: [150, 15]} : POSES.cross}
            finger={wag ? 'up' : null} wiggle={wag ? 14 : 0} talk={vis(f, c.sem, c.sem + 35) ? 0.8 : 0} /></Stage>
          {f >= c.sem && <At x={330} y={630} s={pop(f, c.sem)}><R.Balloon w={470} text="SEM PAGAR, NÃO SAI." /></At>}
        </>
      );
    },
  },
  s3: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'ELA TOMOU [2 REFRIS]'}, {at: c.doze, text: 'CONSUMIU: [R$ 12]'}],
    cues: ({s0}) => [{at: s0, e: 'feliz'}],
    leadHold: ({f, s0}) => ({R: <g transform="translate(-40 -150) scale(0.6)"><C.Cup w={150} /></g>}),
    draw: ({f, c}) => (
      <>
        {f >= c.dois && <At x={250} y={980} s={pop(f, c.dois)} r={-6}><C.Cup w={170} /></At>}
        {f >= c.dois + 8 && <At x={450} y={1000} s={pop(f, c.dois + 8)} r={6}><C.Cup w={170} color="#E0662A" /></At>}
        {f >= c.doze && <At x={350} y={720} s={pop(f, c.doze) * 1.1} r={-4}><Chip text="R$ 12" bg="#2c9877" size={110} /></At>}
      </>
    ),
  },
  s4: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'MAS A COMANDA...'}, {at: c.caiu, text: 'A COMANDA [SUMIU]'}],
    cues: ({s0, c}) => [{at: s0, e: 'dancando'}, {at: c.caiu + 20, e: 'procurando'}],
    draw: ({f, t, s0, c}) => (
      <>
        <Stage>
          {[...AMIGOS, FILA[0], FILA[2]].map((sp, i) => (
            <Person key={i} P={sp} x={80 + i * 125} y={1420 - Math.abs(Math.sin(t * 7 + i)) * 26} s={0.48} t={t} expr="happy"
              pose={{L: [150 + Math.sin(t * 7 + i) * 20, 10], R: [140 + Math.cos(t * 7 + i) * 20, -20]}} />
          ))}
        </Stage>
        {f >= c.caiu && <At x={330 + mv(f, c.caiu, -60, 40, 18)} y={mv(f, c.caiu, 900, 1470, 18)} r={(f - c.caiu) * 18} s={0.9}>
          <C.Comanda w={150} /></At>}
        {f >= c.caiu + 18 && <At x={370} y={1360} s={pop(f, c.caiu + 18)} sh={false}><Big text="?" size={150} color="#FFE11A" /></At>}
      </>
    ),
  },
  s5: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'NO [CAIXA]...'}, {at: c.placa, text: '"TÁ NA [PLAQUINHA]"'}],
    cues: ({s0, c}) => [{at: s0, e: 'neutro'}, {at: c.n300, e: 'choque'}],
    draw: ({f, t, s0, c}) => (
      <>
        <Stage><Person P={CAIXA_BAR} x={250} y={1560} s={0.82} t={t} expr="smug" look={0.6}
          pose={f >= c.aponta ? {L: [8, 0], R: [160, 10]} : POSES.hips} finger={f >= c.aponta ? 'up' : null}
          talk={vis(f, c.placa, c.n300 + 20) ? 0.8 : 0} /></Stage>
        {f >= c.aponta && <At x={400} y={700} r={-3} s={f >= c.placa ? mv(f, c.placa, 1.3, 1, 6) : pop(f, c.aponta) * 0.9}>
          <C.Placa w={500} /></At>}
      </>
    ),
  },
  s6: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'VER AS [CÂMERAS]?'}, {at: c.nao, text: '[NÃO DEIXARAM]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.nao, e: 'triste'}],
    draw: ({f, t, s0, c}) => (
      <>
        <At x={360} y={760 + Math.sin(t * 2) * 6} s={pop(f, s0)} r={Math.sin(t * 1.5) * 4}><C.CCTV w={420} denied={f >= c.nao} /></At>
        {f >= c.nao && <At x={570} y={640} s={pop(f, c.nao)}><R.Check s={120} ok={false} /></At>}
        <Stage><Person P={CAIXA_BAR} x={210} y={1560} s={0.72} t={t} expr={f >= c.nao ? 'angry' : 'neutral'} pose={POSES.cross} look={0.6}
          talk={vis(f, c.nao, c.nao + 20) ? 0.8 : 0} /></Stage>
      </>
    ),
  },
  s7: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'OS AMIGOS [FORAM EMBORA]'}, {at: c.cel, text: 'SOZINHA. [5%.]'}, {at: c.seg, text: 'E O SEGURANÇA [NA PORTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'preocupado'}, {at: c.cel, e: 'celular'}, {at: c.seg, e: 'triste'}],
    leadHold: ({f, c}) => (f >= c.cel && f < c.seg ? {R: <g transform="translate(-35 -110) scale(0.32)"><C.Battery w={230} blink={Math.floor(f / 5) % 2 === 0} /></g>} : {}),
    draw: ({f, t, s0, c}) => (
      <>
        {f < c.cel && <Stage>{AMIGOS.map((sp, i) => {
          const x = mv(f, s0 + 4 + i * 6, 420 - i * 140, -260 - i * 140, 40);
          const moving = f > s0 + 4 + i * 6 && f < s0 + 44 + i * 6;
          return <Person key={i} P={sp} x={x} y={1560} s={0.72} t={t} expr="happy" flip walk={moving ? f / 9 : null}
            pose={i === 0 ? {L: [8, 0], R: [165 + Math.sin(t * 9) * 16, -25]} : POSES.walk} />;
        })}</Stage>}
        {f >= c.cel && f < c.seg && <At x={350} y={950} s={pop(f, c.cel)}><C.Battery w={300} blink={Math.floor(f / 5) % 2 === 0} /></At>}
        {f >= c.seg && <Stage><Person P={SEGURANCA} x={mv(f, c.seg, -240, 280, 14)} y={1580} s={1.0} t={t} expr="smug" look={0.7}
          walk={f < c.seg + 14 ? (f - c.seg) / 9 : null} pose={f < c.seg + 14 ? POSES.walk : POSES.cross} /></Stage>}
      </>
    ),
  },
  s8: {
    lead: 'bia',
    heads: ({s0, c, data}) => [{at: s0, text: 'ELA [PAGOU R$ 300]'}, {at: tt(data) ? c.por : s0 + 30, text: 'R$ 300 POR [R$ 12]'}],
    cues: ({s0, c}) => [{at: s0, e: 'triste'}, {at: c.por + 10, e: 'chorando'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={330} y={900} s={pop(f, s0)} r={-4}><C.CardMachine w={300} value="R$ 300,00" /></At>
        {f >= c.por + 6 && <At x={560} y={700} s={pop(f, c.por + 6)} r={8}><Chip text="R$ 12" bg="#2c9877" size={64} /></At>}
      </>
    ),
    extra: ({f, t, c}) => (f >= c.por + 10 ? <At x={760} y={740} sh={false}><R.RainCloud w={280} t={t} /></At> : null),
  },
  s9: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={BIA} x={300} y={1580} s={0.74} t={t} expr={f >= s0 + 22 ? 'smile' : 'sad'} pose={f >= s0 + 22 ? POSES.hips : POSES.down}
        look={0.8} /></Stage>
    ),
  },
  s10: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'PLAQUINHA [NÃO É LEI]'}],
    cues: ({s0}) => [{at: s0, e: 'bravo'}, {at: s0 + 24, e: 'confiante'}],
    draw: ({f, s0}) => (
      <>
        <At x={360} y={800} r={-3}><C.Placa w={500} /></At>
        {f >= s0 + 8 && <At x={370} y={1060} r={-10} s={mv(f, s0 + 8, 1.22, 1, 5)}><P.Stamp text="NÃO É LEI" w={480} color="#fff" /></At>}
      </>
    ),
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'QUEM CONTROLA [É O BAR]'}, {at: c.voce, text: 'NÃO [VOCÊ]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.voce, e: 'bravo'}],
    draw: ({f, t, s0, c}) => (
      <>
        <At x={330} y={780} s={pop(f, s0)} r={-3}><C.Notepad w={340} lines={['2 REFRIS', 'R$ 12,00', 'MESA 7']} /></At>
        <At x={560} y={620} s={pop(f, s0 + 8)} r={Math.sin(t * 1.5) * 5}><C.CCTV w={220} /></At>
        {f >= c.bar && <At x={150} y={620} s={pop(f, c.bar)}><R.Check s={120} /></At>}
        {f >= c.voce && <At x={350} y={1180} s={pop(f, c.voce)}><Chip text="✗ CLIENTE" size={64} /></At>}
      </>
    ),
  },
  s12: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'MULTA FIXA = [ABUSIVA]'}, ...(c.controla !== undefined ? [{at: c.controla, text: 'QUEM CONTROLA [É O BAR]'}] : []),
      {at: c.procon, text: 'O PROCON [JÁ AUTUOU]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.procon, e: 'confiante'}],
    draw: ({f, t, s0, c}) => (
      <>
        {(c.controla === undefined || f < c.controla || f >= c.procon) &&
          <At x={350} y={720} s={pop(f, f >= c.procon ? c.procon : s0)}><R.LawCard w={540} title="CDC · ART. 39" sub="PRÁTICA ABUSIVA" color="#E0443A" /></At>}
        {c.controla !== undefined && f >= c.controla && f < c.procon && <>
          <At x={330} y={800} s={pop(f, c.controla)} r={-3}><C.Notepad w={340} lines={['2 REFRIS', 'R$ 12,00', 'MESA 7']} /></At>
          <At x={570} y={640} s={pop(f, c.controla + 6)}><R.Check s={120} /></At>
        </>}
        {f >= c.procon && <At x={360} y={1060} r={-10} s={mv(f, c.procon, 1.22, 1, 5)}><P.Stamp text="PROCON AUTUOU" w={540} /></At>}
      </>
    ),
  },
  s13: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'PRENDER [NA PORTA]?'}, ...(c.constr !== undefined ? [{at: c.constr, text: '[CONSTRANGIMENTO]'}] : []),
      {at: c.inden, text: 'PODE DAR [INDENIZAÇÃO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'bravo'}, {at: c.inden, e: 'confiante'}],
    draw: ({f, t, s0, c}) => (
      <>
        {f < c.inden && <At x={340} y={800} s={pop(f, s0) * (1 + 0.05 * Math.sin(t * 9))}><P.Padlock size={230} /></At>}
        {c.constr !== undefined && f >= c.constr && f < c.inden && <At x={350} y={1110} r={-8} s={mv(f, c.constr, 1.22, 1, 5)}>
          <P.Stamp text="CONSTRANGIMENTO" w={560} /></At>}
        {f >= c.inden && <>
          <At x={350} y={720} s={pop(f, c.inden)}><R.LawCard w={520} title="DANO MORAL" sub="INDENIZAÇÃO" color="#6b4024" /></At>
          <At x={320} y={1100}><R.Gavel w={330} angle={vis(f, c.inden + 1, c.inden + 4) || vis(f, c.inden + 13, c.inden + 16) ? 0 : -40} /></At>
        </>}
      </>
    ),
  },
  s14: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'MAS TEM [UM DETALHE]'}],
    cues: ({s0}) => [{at: s0, e: 'preocupado'}, {at: s0 + 20, e: 'bravo'}],
    draw: ({f, t, s0}) => <At x={340} y={930} s={pop(f, s0 + 3) * (1 + 0.06 * Math.exp(-(((t * 1.6) % 1) * 6)))}><R.Warning s={320} /></At>,
  },
  s15: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'VOCÊ PAGA [O QUE CONSUMIU]'}],
    cues: ({s0}) => [{at: s0, e: 'explicando'}],
    draw: ({f, s0}) => (
      <>
        <At x={330} y={780} s={pop(f, s0)} r={-3}><C.Notepad w={340} lines={['2 REFRIS', 'R$ 12,00']} /></At>
        {f >= s0 + 15 && <At x={290} y={1060} s={pop(f, s0 + 15)}><Chip text="PAGA R$ 12 ✓" bg="#2c9877" size={56} /></At>}
      </>
    ),
  },
  s16: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'SE O BAR [PROVAR]...'}, {at: c.c10, text: '10 CERVEJAS?'}, {at: c.paga, text: 'PAGA [AS 10]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.paga, e: 'confiante'}],
    draw: ({f, q, c}) => {
      const ts: number[] = q.beers.map(fr);
      return (
        <>
          {ts.map((a, i) => f >= a && <At key={i} x={120 + (i % 5) * 110} y={(i < 5 ? 820 : 1020)} s={pop(f, a)} r={(i % 2 ? 5 : -5)}>
            <C.Beer w={100} /></At>)}
          {f >= c.paga + 18 && <At x={330} y={655} s={pop(f, c.paga + 18)}><Chip text="PAGA AS 10 ✓" bg="#2c9877" size={56} /></At>}
        </>
      );
    },
  },
  s17: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: '[MULTA INVENTADA], NÃO'}],
    cues: ({s0, c}) => [{at: s0, e: 'bravo'}, {at: c.rasga + 10, e: 'feliz'}],
    draw: ({f, c}) => <At x={360} y={880}><C.PlacaRasgada w={520} k={mv(f, c.rasga, 0, 1, 22)} /></At>,
  },
  s18: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'O QUE PAGOU [A MAIS]...'}, {at: c.dobro, text: 'VOLTA [EM DOBRO]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.dobro, e: 'feliz'}],
    draw: ({f, t, s0, c}) => {
      const k = mv(f, c.dobro - 6, 0, 1, 14);
      const v = Math.round(288 + 288 * k);
      return (
        <>
          <At x={350} y={760} s={pop(f, s0)}><Chip text={`R$ ${v}`} bg={k > 0.99 ? '#2c9877' : '#E0443A'} size={120} /></At>
          {f < c.dobro && <At x={350} y={940} s={pop(f, s0 + 8)} sh={false}><Big text="300 − 12 = 288" size={56} /></At>}
          {f >= c.dobro && <At x={350} y={940} s={pop(f, c.dobro)} sh={false}><Big text="288 × 2" size={70} color="#FFE11A" /></At>}
          {f >= c.dobro && Array.from({length: 12}, (_, i) => {
            const y = ((f - c.dobro) * (14 + (i % 4) * 4) + i * 90) % 900 + 600;
            return <At key={i} x={100 + (i * 97) % 600} y={y} r={(f - c.dobro) * 9 * (i % 2 ? 1 : -1)} sh={false}><Q.Coin1 size={70} spin={t * 4 + i} /></At>;
          })}
        </>
      );
    },
  },
  s19: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'PERDEU? [FAZ ASSIM] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.guarda, e: 'confiante'}],
    draw: ({f, data, c}) => {
      const items = tt(data) ? ['FALA O QUE CONSUMIU', 'PAGA SÓ ISSO', 'COMPROVANTE + PROCON'] : ['FALA O QUE CONSUMIU', 'GUARDA O COMPROVANTE', 'VAI NO PROCON'];
      const at = tt(data) ? [c.fala, c.paga, c.guarda] : [c.fala, c.guarda, c.guarda + 30];
      return <At x={320} y={960}><R.Checklist w={520} items={items} n={at.filter((a) => f >= a).length} /></At>;
    },
  },
  s20: {
    lead: 'bento',
    heads: ({s0, c, data}) => [{at: s0, text: 'MANDA PRO AMIGO [QUE PERDE TUDO]'},
      ...(tt(data) ? [{at: c.segue, text: 'SEGUE O [BENTO CONTAÊ]'}] : [])],
    cues: ({s0, c, data}) => [{at: s0, e: 'apontando'}, ...(tt(data) ? [{at: c.segue, e: 'acenando' as Expr}] : [])],
    draw: ({f, t, s0, c, q}) => {
      const tap = q.tap !== undefined ? fr(q.tap) : Infinity;
      return (
        <>
          <At x={340} y={c.segue !== undefined && f >= c.segue ? 820 : 960} s={pop(f, s0) * (1 + 0.08 * Math.sin(t * 7))}><R.ShareIcon s={230} /></At>
          {c.segue !== undefined && f >= c.segue && <At x={340} y={1160} s={pop(f, c.segue) * (vis(f, tap, tap + 4) ? 0.9 : 1)}>
            <P.FollowBtn w={480} done={f >= tap + 2} /></At>}
          {vis(f, tap - 10, tap + 14) && <At x={mv(f, tap - 10, 470, 400, 10)} y={mv(f, tap - 10, 1330, 1200, 10)} sh={false}>
            <div style={{fontSize: 100}}>👆</div></At>}
        </>
      );
    },
  },
  s21: {
    lead: 'bia',
    heads: ({s0, c}) => [{at: s0, text: 'NA SEXTA [SEGUINTE]...'}, {at: c.tras, text: HOOK}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.guardou, e: 'confiante'}, {at: c.tras + 8, e: 'choque'}],
    walkIn: ({s0}) => s0,
    leadHold: ({f, c}) => (f < c.guardou + 12 ? {R: <g transform="translate(-30 -60) scale(0.3)"><C.Comanda w={200} /></g>} : {}),
    draw: ({f, t, c}) => (f >= c.tras ? hook(f, t, c.tras, Infinity) : null),
  },
};
