import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Person, TIAGO, CAROL, VENDEDORA, ENTREGADOR, POSES} from './Person';
import * as P from './props';
import * as Q from './props2';
import * as R from './props3';
import * as C from './props4';
import * as B from './props5';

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
  lead: 'tiago' | 'carol' | 'bento';
  heads: (x: Ctx) => {at: number; text: string}[];
  cues: (x: Ctx) => LeadCue[];
  draw: (x: Ctx) => React.ReactNode;
  leadHold?: (x: Ctx) => {L?: React.ReactNode; R?: React.ReactNode; pose?: any};
  leadScale?: (x: Ctx) => number;
  walkIn?: (x: Ctx) => number | null;
  extra?: (x: Ctx) => React.ReactNode;
};

export const HOOK = 'R$ 400 E [NÃO DEVOLVE?]';
const tt = (d: Data) => d.name === 'tiktok';

/* gancho / loop: caixa com o fone + celular "NÃO DEVOLVEMOS" */
const hook = (f: number, c: {bf: number; loja: number; nao: number}, still = false) => (
  <>
    <At x={330} y={1120} s={still ? 1 : mv(f, 0, 0.92, 1, 6)}><B.Box w={420} /></At>
    <At x={330} y={720} r={-4} s={still ? 0.9 : 0.9 * (f >= 2 ? 1 + 0.12 * Math.exp(-(f - 2) / 3) : 1) * (f >= c.bf ? 1 + 0.12 * Math.exp(-(f - c.bf) / 4) : 1)}><B.BFTag w={420} /></At>
    {!still && f >= c.loja && <At x={560} y={900} r={6} s={pop(f, c.loja) * 0.62}>
      <B.ChatPhone w={420} msgs={[{me: true, text: 'QUERO DEVOLVER'}, ...(f >= c.nao ? [{me: false, text: 'NÃO DEVOLVEMOS ❌'}] : [])]} /></At>}
    {!still && f >= c.nao && <At x={330} y={900} r={-8} s={mv(f, c.nao, 1.22, 1, 5)}><P.Stamp text="NÃO DEVOLVEMOS" w={540} /></At>}
  </>
);

/* ---------------- CENAS ---------------- */
export const DEFS: Record<string, Def> = {
  s1: {
    lead: 'tiago',
    heads: () => [{at: 0, text: HOOK}],
    cues: ({c}) => [{at: 0, e: 'feliz'}, {at: c.nao, e: 'choque'}],
    leadHold: ({f, c}) => (f < c.nao ? {L: <g transform="translate(-65 -150) scale(0.5)"><B.Fone w={260} /></g>} : {}),
    draw: ({f, c}) => hook(f, c as any),
  },
  s2: {
    lead: 'tiago',
    heads: ({s0, c, data}) => [{at: s0, text: 'COMPROU [ONLINE]'}, ...(c.arrep !== undefined ? [{at: c.arrep, text: '[SE ARREPENDEU]'}] : [])],
    cues: ({s0, c}) => [{at: s0, e: 'celular'}, ...(c.arrep !== undefined ? [{at: c.arrep, e: 'confuso' as Expr}] : [])],
    leadHold: () => ({R: <g transform="translate(-35 -110) scale(0.3)"><R.Phone w={260} price="R$ 400" /></g>}),
    draw: ({f, s0, c}) => (
      <>
        <At x={340} y={760} s={pop(f, s0)} r={-3}><B.BFTag w={440} /></At>
        {f >= c.fone && <At x={330} y={1100} s={pop(f, c.fone)}><B.Fone w={300} /></At>}
        {f >= c.fone + 10 && <At x={560} y={1000} s={pop(f, c.fone + 10)}><R.Check s={110} /></At>}
      </>
    ),
  },
  s3: {
    lead: 'tiago',
    heads: ({s0, c}) => [{at: s0, text: 'CHEGOU [ONTEM]'}, {at: c.arrep, text: '...E [SE ARREPENDEU]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.arrep, e: 'confuso'}],
    leadHold: ({f, c}) => (f >= c.arrep - 10 ? {L: <g transform="translate(-65 -150) scale(0.5)"><B.Fone w={260} /></g>} : {}),
    draw: ({f, t, s0, c}) => {
      const wx = mv(f, s0, -260, 240, 16);
      return (
        <>
          <Stage><Person P={ENTREGADOR} x={f < c.arrep ? wx : mv(f, c.arrep, 240, -300, 18)} y={1580} s={0.86} t={t} expr="happy"
            walk={f < s0 + 16 || f >= c.arrep ? f / 9 : null} flip={f >= c.arrep} look={0.6}
            pose={f < s0 + 16 || f >= c.arrep ? POSES.walk : {L: [60, -60], R: [60, -60]}} /></Stage>
          {f >= s0 + 16 && f < c.arrep && <At x={360} y={1180} s={pop(f, s0 + 16)}><B.Box w={300} open={0} fone={false} /></At>}
          {f >= c.arrep && <At x={340} y={760} s={pop(f, c.arrep)} sh={false}><Q.QMark s={160} /></At>}
        </>
      );
    },
  },
  s4: {
    lead: 'tiago',
    heads: ({s0, c}) => [{at: s0, text: 'PEDIU PRA [DEVOLVER]'}, {at: c.defeito, text: '"SÓ COM [DEFEITO]"'}],
    cues: ({s0, c}) => [{at: s0, e: 'celular'}, {at: c.defeito, e: 'choque'}],
    draw: ({f, s0, c}) => (
      <At x={340} y={960} s={pop(f, s0)} r={-2}>
        <B.ChatPhone w={440} msgs={[{me: true, text: 'QUERO DEVOLVER'}, ...(f >= c.defeito ? [{me: false, text: 'SÓ COM DEFEITO'}] : []),
          ...(f >= c.defeito + 40 ? [{me: false, text: 'FRETE: SUA CONTA'}] : [])]} />
      </At>
    ),
  },
  s5: {
    lead: 'tiago',
    heads: ({s0}) => [{at: s0, text: '"O FRETE [É POR SUA CONTA]"'}],
    cues: ({s0}) => [{at: s0, e: 'bravo'}],
    draw: ({f, s0}) => (
      <>
        <At x={mv(f, s0, -300, 340, 14)} y={980}><B.Truck w={520} label="VOCÊ PAGA" /></At>
        {f >= s0 + 16 && <At x={340} y={720} s={pop(f, s0 + 16)}><R.Check s={130} ok={false} /></At>}
      </>
    ),
  },
  s6: {
    lead: 'tiago',
    heads: ({s0, c}) => [{at: s0, text: 'ELE [DESISTIU]'}, {at: c.gaveta, text: 'FOI PRA [GAVETA]'}, {at: c.fora, text: '[R$ 400] JOGADOS FORA'}],
    cues: ({s0, c}) => [{at: s0, e: 'triste'}, {at: c.fora, e: 'chorando'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={340} y={1070}><B.Drawer w={500} open={f < c.gaveta ? 1 : mv(f, c.gaveta, 1, 0, 10)} /></At>
        {f >= c.fora && <At x={340} y={700} s={pop(f, c.fora)} r={-5}><Chip text="−R$ 400" size={110} /></At>}
      </>
    ),
    extra: ({f, t, c}) => (f >= c.fora ? <At x={760} y={740} sh={false}><R.RainCloud w={280} t={t} /></At> : null),
  },
  s7: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CALMA, QUE O [BENTO CONTA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.bento, e: 'confiante'}],
    walkIn: ({s0}) => s0,
    draw: ({f, t, s0}) => (
      <Stage><Person P={TIAGO} x={300} y={1580} s={0.74} t={t} expr={f >= s0 + 22 ? 'smile' : 'sad'} pose={f >= s0 + 22 ? POSES.hips : POSES.down} look={0.8} /></Stage>
    ),
  },
  s8: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'COMPROU [PELA INTERNET]?'}, {at: c.dias, text: 'VOCÊ TEM [7 DIAS]'}, {at: c.chega, text: 'CONTANDO [DA ENTREGA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.dias, e: 'confiante'}, {at: c.dias + 30, e: 'explicando'}],
    draw: ({f, s0, c, q}) => {
      const days: number[] = q.days.map(fr);
      return (
        <>
          {f < c.dias && <At x={340} y={960} s={pop(f, s0)}><B.Box w={360} open={0} fone={false} /></At>}
          {f >= c.dias && <At x={340} y={900} s={pop(f, c.dias)}><B.Calendar7 w={560} n={days.filter((a) => f >= a).length} /></At>}
        </>
      );
    },
  },
  s9: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'SEM [DAR MOTIVO]'}, ...(c.pode !== undefined ? [{at: c.pode, text: '[PODE DEVOLVER]'}] : [])],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, ...(c.pode !== undefined ? [{at: c.pode, e: 'feliz' as Expr}] : [{at: s0 + 20, e: 'feliz' as Expr}])],
    draw: ({f, s0, c}) => {
      const it: [string, number][] = c.g !== undefined ? [['NÃO GOSTEI', c.g], ['ME ARREPENDI', c.a], ['ACHEI CARO', c.c]]
        : [['NÃO GOSTEI', s0 + 4], ['ME ARREPENDI', s0 + 10], ['ACHEI CARO', s0 + 16]];
      return (
        <>
          {it.map(([txt, a], i) => f >= a && (
            <At key={txt} x={330 + (i % 2 ? 30 : -20)} y={740 + i * 165} s={pop(f, a)} r={i % 2 ? 3 : -3}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}><R.Balloon w={380} text={txt} /><R.Check s={90} /></div>
            </At>
          ))}
          {c.pode !== undefined && f >= c.pode && <At x={330} y={590} s={pop(f, c.pode)}><Chip text="PODE DEVOLVER ✓" bg="#2c9877" size={52} /></At>}
        </>
      );
    },
  },
  s10: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'DEVOLVE [TODO O DINHEIRO]'}, {at: c.frete, text: 'INCLUSIVE [O FRETE]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.frete, e: 'feliz'}],
    draw: ({f, t, s0, c}) => {
      const k = mv(f, s0 + 6, 0, 1, 20);
      return (
        <>
          <At x={340} y={1150} s={pop(f, s0)}><B.Wallet w={300} /></At>
          <At x={340 - 0 * k} y={700 + k * 330} s={1 - 0.5 * k} o={k > 0.98 ? 0 : 1}><Q.Note w={360} name="REAL" head="400" /></At>
          {f >= c.frete && <At x={330} y={mv(f, c.frete, 640, 900, 16)} s={pop(f, c.frete)}><Chip text="+ FRETE ✓" bg="#2c9877" size={70} /></At>}
          {Math.sin(t) > 2 && null}
        </>
      );
    },
  },
  s11: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'E O FRETE [DA VOLTA]?'}, {at: c.loja, text: '[A LOJA] PAGA'}],
    cues: ({s0, c}) => [{at: s0, e: 'confuso'}, {at: c.loja, e: 'confiante'}],
    draw: ({f, s0, c}) => (
      <>
        <At x={mv(f, s0, 900, 340, 14)} y={980}><B.Truck w={520} label={f >= c.loja ? 'A LOJA PAGA' : '???'} ok={f >= c.loja} /></At>
        {f >= c.loja && <At x={340} y={700} s={pop(f, c.loja)}><R.Check s={130} /></At>}
      </>
    ),
  },
  s12: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'MAS [NÃO VALE] EM UM LUGAR'}],
    cues: ({s0}) => [{at: s0, e: 'preocupado'}, {at: s0 + 20, e: 'bravo'}],
    draw: ({f, t, s0}) => <At x={340} y={930} s={pop(f, s0 + 3) * (1 + 0.06 * Math.exp(-(((t * 1.6) % 1) * 6)))}><R.Warning s={320} /></At>,
  },
  s13: {
    lead: 'carol',
    heads: ({s0, c}) => [{at: s0, text: 'A IRMÃ [NA LOJA FÍSICA]'}, {at: c.casa, text: 'EM CASA: [ARREPENDEU]'}, {at: c.voltou, text: 'VOLTOU [NA LOJA]...'},
      {at: c.nao, text: '[NÃO ACEITARAM]'}],
    cues: ({s0, c}) => [{at: s0, e: 'feliz'}, {at: c.casa, e: 'preocupado'}, {at: c.voltou, e: 'explicando'}, {at: c.nao, e: 'triste'}],
    leadHold: ({f, c}) => (f < c.voltou ? {R: <g transform="translate(-60 -40) scale(0.55)"><B.Bag w={220} /></g>}
      : {R: <g transform="translate(-70 -60) scale(0.55)"><B.Jacket w={260} /></g>}),
    walkIn: ({s0}) => s0,
    draw: ({f, t, c}) => (
      <>
        {f < c.voltou && <At x={330} y={950} s={pop(f, f >= c.casa ? c.casa : c.voltou - 999)} r={-4}><B.Jacket w={300} /></At>}
        {f >= c.voltou && <>
          <Stage><Person P={VENDEDORA} x={290} y={1560} s={0.82} t={t} expr={f >= c.nao ? 'angry' : 'smug'} look={0.6}
            pose={f >= c.nao ? {L: [20, -110], R: [150, 15]} : POSES.cross} finger={f >= c.nao ? 'up' : null} wiggle={f >= c.nao ? 12 : 0}
            talk={vis(f, c.nao, c.nao + 30) ? 0.8 : 0} /></Stage>
          {f >= c.nao && <At x={360} y={640} s={pop(f, c.nao)}><R.Balloon w={420} text="NÃO ACEITAMOS." /></At>}
        </>}
      </>
    ),
  },
  s14: {
    lead: 'carol',
    heads: ({s0}) => [{at: s0, text: 'E A LOJA [TAVA CERTA]'}],
    cues: ({s0}) => [{at: s0, e: 'triste'}],
    draw: ({f, t, s0}) => (
      <>
        <Stage><Person P={VENDEDORA} x={290} y={1560} s={0.82} t={t} expr="smug" pose={POSES.cross} look={0.6} /></Stage>
        {f >= s0 + 8 && <At x={350} y={650} r={-8} s={mv(f, s0 + 8, 1.22, 1, 5)}><P.Stamp text="A LOJA TÁ CERTA" w={560} /></At>}
      </>
    ),
  },
  s15: {
    lead: 'bento',
    heads: ({s0, c}) => [{at: s0, text: 'LOJA FÍSICA: [NÃO TEM]'}, {at: c.la, text: 'TROCA = [REGRA DA LOJA]'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, {at: c.la, e: 'confiante'}],
    walkIn: ({data, s0}) => (tt(data) ? s0 : null),
    draw: ({f, s0, c}) => (
      <>
        <At x={340} y={960} s={pop(f, s0)}><B.Split w={600} k={mv(f, s0 + 8, 0, 1, 10)} /></At>
        {f >= c.la && <At x={340} y={650} s={pop(f, c.la)}><Chip text="TROCA = REGRA DA LOJA" bg="#6b4024" size={46} /></At>}
      </>
    ),
  },
  s16: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'GUARDA [ISSO] 👇'}],
    cues: ({s0, c}) => [{at: s0, e: 'explicando'}, ...(c.prometeu !== undefined ? [{at: c.prometeu, e: 'confiante' as Expr}] : [])],
    draw: ({f, c, data}) => {
      const items = tt(data) ? ['ONLINE: 7 DIAS', 'LOJA: SÓ DEFEITO', 'PROMETEU TROCA? VALE'] : ['ONLINE: 7 DIAS'];
      const at = tt(data) ? [c.online, c.loja, c.prometeu] : [c.online];
      return tt(data)
        ? <At x={320} y={960}><R.Checklist w={520} items={items} n={at.filter((a) => f >= a).length} /></At>
        : <At x={330} y={960} s={pop(f, c.online)}><B.Calendar7 w={560} n={7} /></At>;
    },
  },
  s17: {
    lead: 'bento',
    heads: ({s0}) => [{at: s0, text: 'CORRE: [O PRAZO JÁ COMEÇOU]'}],
    cues: ({s0}) => [{at: s0, e: 'apontando'}],
    draw: ({f, t, s0}) => (
      <>
        <At x={340} y={960} s={pop(f, s0)}><B.Hourglass w={220} t={t} /></At>
        <At x={150} y={700} s={pop(f, s0 + 6)}><R.Clock w={160} t={t} speed={8} /></At>
      </>
    ),
  },
  s18: {
    lead: 'bento',
    heads: ({s0, c, data}) => [{at: s0, text: 'MANDA PRA QUEM [EXAGEROU]'}, ...(tt(data) ? [{at: c.segue, text: 'SEGUE O [BENTO CONTAÊ]'}] : [])],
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
  s19: {
    lead: 'tiago',
    heads: ({s0, c}) => [{at: s0, text: 'NO DIA [SEGUINTE]...'}, {at: c.fim, text: HOOK}],
    cues: ({s0, c}) => [{at: s0, e: 'neutro'}, {at: c.abriu, e: 'confuso'}, {at: c.pegou, e: 'feliz'}],
    walkIn: ({s0}) => s0,
    leadHold: ({f, c}) => (f >= c.pegou && f < c.fim ? {L: <g transform="translate(-65 -150) scale(0.5)"><B.Fone w={260} /></g>} : {}),
    draw: ({f, c}) => (f >= c.fim ? hook(f, {bf: 0, loja: 0, nao: 0}, true)
      : <At x={340} y={1070}><B.Drawer w={500} open={mv(f, c.abriu, 0, 1, 10)} fone={f < c.pegou} /></At>),
  },
};
