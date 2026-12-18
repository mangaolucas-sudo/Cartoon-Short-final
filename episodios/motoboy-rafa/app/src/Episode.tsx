// Episódio: "Motoboy que recebe R$ 4.800 por mês no Pix vai pagar imposto em 2027?"
// Todos os tempos estão em segundos da locução (transcrição com timestamps por palavra).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {
  Bento, Rafa, Moto, Street, Sunburst, TopBar, Hl, Card, Mark, Icon, Phone, PixRow, LimitChart, Captions, Header, FontFaces,
  C, OUT, FONT, W, sec, prog, pop, clamp, lerp, brl, CapChunk,
} from './Kit';
import caps from './captions.json';

export const TOTAL = 3486;
const CAPS = caps as CapChunk[];

// ---------- utilidades de cena ----------
const Cam: React.FC<{z: number; cx: number; cy: number; shake?: number; children: React.ReactNode}> = ({z, cx, cy, shake = 0, children}) => (
  <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px`}}>{children}</AbsoluteFill>
);
const shakeAt = (f: number, s: number, amp = 10) => {
  const d = f - sec(s);
  return d >= 0 && d < 8 ? Math.sin(d * 2.7) * amp * (1 - d / 8) : 0;
};
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; stroke?: number}> = ({children, size = 110, color = '#fff', stroke = 18}) => (
  <div style={{fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.02, WebkitTextStroke: `${stroke}px ${OUT}`, paintOrder: 'stroke fill', textAlign: 'center', letterSpacing: 1}}>{children}</div>
);
const Coin: React.FC<{f: number; at: number; from: [number, number]; to: [number, number]; dur?: number}> = ({f, at, from, to, dur = 0.6}) => {
  const p = prog(f, at, at + dur);
  if (p <= 0 || p >= 1) return null;
  const x = lerp(from[0], to[0], p), y = lerp(from[1], to[1], p) - Math.sin(p * Math.PI) * 220;
  return <div style={{position: 'absolute', left: x - 36, top: y - 36, transform: `rotate(${p * 540}deg)`}}><Icon k="moeda" size={72} /></div>;
};
const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: 'rgba(255,255,255,0.93)', border: `6px solid ${OUT}`, borderRadius: 34, boxShadow: `0 10px 0 ${OUT}`, opacity: o, transform: `scale(${0.9 + 0.1 * o})`}} />
);
const BlurStreet: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{filter: 'blur(9px)', transform: `scale(${1.07 + 0.015 * Math.sin(f / 70)}) translateX(${Math.sin(f / 55) * 14}px)`}}><Street f={f} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'rgba(255,250,240,0.35)'}} />
  </AbsoluteFill>
);

// =====================================================================
// BLOCO 1 — gancho e medo
// =====================================================================
/** Gancho: usado no frame 0 e no loop final. tl = tempo local (s), dur = duração do trecho. */
const Hook: React.FC<{f: number; tl: number; dur: number; t4800: number; tPix: number; t2027: number; title?: React.ReactNode; bar?: React.ReactNode}> = ({f, tl, dur, t4800, tPix, t2027, title, bar}) => {
  const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
  // câmera: rosto do Rafa → valor do Pix → volta para a capa no fim (loop)
  const z = interpolate(tl, [0, t4800 - 0.2, t4800 + 0.4, tPix + 0.6, dur - 0.9, dur - 0.1], [1, 1.1, 1.1, 1.12, 1.12, 1], cl);
  const cx = interpolate(tl, [0, t4800, tPix, dur - 0.9, dur - 0.1], [430, 430, 700, 700, 540], cl);
  const cy = interpolate(tl, [0, t4800, tPix, dur - 0.9, dur - 0.1], [1050, 1050, 800, 800, 960], cl);
  const bump = 1 + 0.06 * Math.sin(clamp((tl - t2027) / 0.35) * Math.PI);
  const pixBump = 1 + 0.07 * Math.sin(clamp((tl - t4800) / 0.3) * Math.PI);
  return (
    <AbsoluteFill>
      <Cam z={z} cx={cx} cy={cy}>
        <Street f={f} />
        <Moto x={800} y={1655} s={0.95} />
        <Rafa f={f} x={400} y={1665} s={0.8} face="susto" look={[0.6, 0.8]}
          armL={{a: 150, b: 40, hand: 'mao'}} armR={{a: -10, b: 150, hand: 'celular'}} />
        {/* notificação de Pix no celular */}
        <div style={{position: 'absolute', left: 520, top: 700, transform: `rotate(-3deg) scale(${pixBump})`}}>
          <div style={{background: '#fff', border: `6px solid ${OUT}`, borderRadius: 26, boxShadow: `0 8px 0 ${OUT}`, padding: '14px 24px', fontFamily: FONT, display: 'flex', gap: 16, alignItems: 'center'}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: C.greenSoft, border: `4px solid ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 40, color: C.green}}>↓</div>
            <div>
              <div style={{fontWeight: 800, fontSize: 28, color: '#5B6470'}}>Pix no mês</div>
              <div style={{fontWeight: 900, fontSize: 56, color: C.green, lineHeight: 1}}>R$ 4.800</div>
            </div>
          </div>
        </div>
      </Cam>
      <div style={{position: 'absolute', top: 250, left: 0, width: W, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: C.navy, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 52, padding: '14px 30px', borderRadius: 22, border: `6px solid ${OUT}`, boxShadow: `0 8px 0 ${OUT}`}}>
          {bar ?? <>MOTOBOY: <Hl c={C.yellow}>R$ 4.800</Hl> NO PIX</>}
        </div>
      </div>
      <div style={{position: 'absolute', top: 395, left: 0, width: W, transform: `scale(${bump})`}}>
        {title ?? <>
          <Big size={118} color={C.yellow}>VIRA IMPOSTO</Big>
          <Big size={118} color="#fff">EM <span style={{color: '#FF6B5E'}}>2027?</span></Big>
        </>}
      </div>
    </AbsoluteFill>
  );
};

const Entrega: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const walkIn = prog(f, 6.6, 7.75), walkOut = prog(f, 8.25, 9.4);
  const out = t > 8.15;
  const x = out ? lerp(690, 330, walkOut) : lerp(260, 690, walkIn);
  const walking = (t < 7.75) || (t > 8.25);
  const door = t < 7.4 ? 0 : t < 7.7 ? prog(f, 7.4, 7.7) : t < 8.2 ? 1 : 1 - prog(f, 8.2, 8.5);
  const hasBag = t < 7.85;
  return (
    <AbsoluteFill>
      <Cam z={1.04} cx={540} cy={1200}>
        <Street f={f} pan={lerp(0, 40, prog(f, 6.6, 9.4))} door={door} />
        <Moto x={170} y={1655} s={0.75} />
        {!hasBag && t < 8.3 && <div style={{position: 'absolute', left: lerp(740, 690, prog(f, 7.85, 8.15)), top: lerp(1290, 1250, prog(f, 7.85, 8.15)), opacity: 1 - prog(f, 8.0, 8.25)}}>
          <svg width={90} height={110}><rect x={6} y={20} width={78} height={84} rx={6} fill="#CFAE84" stroke={OUT} strokeWidth={6} /></svg>
        </div>}
        <Rafa f={f} x={x} y={1650} s={0.74} face={t > 8.1 ? 'cansado' : 'satisfeito'} walking={walking} walk={t * 1.7} flip={out}
          armL={{a: walking ? Math.sin(t * 10.7) * 12 + 8 : 10, hand: 'mao'}}
          armR={hasBag ? {a: -18 + (walking ? 0 : -50 * prog(f, 7.6, 7.85)), b: walking ? 0 : -30 * prog(f, 7.6, 7.85), hand: 'sacola'} : {a: -10, hand: 'mao'}} />
      </Cam>
      <TopBar f={f} at={6.65} text={<>ENTREGA O <Hl>DIA INTEIRO</Hl></>} />
    </AbsoluteFill>
  );
};

const Mes: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const total = Math.round(interpolate(t, [9.55, 11.4], [0, 4800], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) / 10) * 10;
  const lock = t >= 11.4;
  const vals = ['+ R$ 180', '+ R$ 210', '+ R$ 95', '+ R$ 160', '+ R$ 140'];
  return (
    <AbsoluteFill>
      <BlurStreet f={f} />
      <Rafa f={f} x={190} y={1650} s={0.66} face={lock ? 'satisfeito' : 'cansado'} look={[0.8, 0]} armR={{a: -12, hand: 'mao'}} />
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - pop(f, 9.4, 14)) * 900}px)`}}>
        <Phone x={680} y={790} s={0.98}>
          {vals.map((v, i) => <PixRow key={i} f={f} at={9.5 + i * 0.3} v={v} i={i} />)}
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 24, height: 150, borderRadius: 22, background: lock ? C.green : C.navy2, border: `5px solid ${OUT}`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', transform: `scale(${lock ? 1 + 0.08 * Math.sin(clamp((t - 11.4) / 0.3) * Math.PI) : 1})`}}>
            <div style={{fontWeight: 800, fontSize: 28}}>NO MÊS</div>
            <div style={{fontWeight: 900, fontSize: 66, lineHeight: 1}}>{brl(total)}</div>
          </div>
        </Phone>
      </div>
      <TopBar f={f} at={9.45} text={<><Hl>R$ 4.800</Hl> POR MÊS</>} />
    </AbsoluteFill>
  );
};

const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const Ano: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const merge = prog(f, 13.65, 14.15);
  return (
    <AbsoluteFill>
      <BlurStreet f={f} />
      <Rafa f={f} x={170} y={1650} s={0.62} face={t > 13.7 ? 'atento' : 'satisfeito'} look={[0.8, -0.4]} />
      {MESES.map((m, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const x0 = 470 + col * 190, y0 = 470 + row * 150;
        const at = 12.9 + i * 0.06;
        if (t < at || merge >= 1) return null;
        const p = pop(f, at, 12);
        const x = lerp(x0, 660, merge), y = lerp(y0, 720, merge);
        return (
          <div key={m} style={{position: 'absolute', left: x - 85, top: y - 62, width: 170, height: 124, transform: `scale(${p * (1 - merge * 0.6)})`, opacity: 1 - merge * 0.9,
            background: '#fff', border: `5px solid ${OUT}`, borderRadius: 18, boxShadow: `0 6px 0 ${OUT}`, fontFamily: FONT, textAlign: 'center'}}>
            <div style={{background: C.red, color: '#fff', fontWeight: 900, fontSize: 26, borderRadius: '12px 12px 0 0', padding: 4}}>{m}</div>
            <div style={{fontWeight: 900, fontSize: 31, color: OUT, marginTop: 14}}>R$ 4.800</div>
          </div>
        );
      })}
      <Card f={f} at={13.75} x={680} y={640} size={60}>R$ 4.800 × 12</Card>
      <Card f={f} at={14.55} x={680} y={830} size={84} bg={C.yellow}>= R$ 57.600</Card>
      <Card f={f} at={14.9} x={680} y={985} size={40} bg="#fff">POR ANO</Card>
      <TopBar f={f} at={12.85} text={<>NO ANO: <Hl>× 12 MESES</Hl></>} />
    </AbsoluteFill>
  );
};

const Neide: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const chartIn = prog(f, 19.15, 19.5);
  const v = interpolate(t, [19.5, 20.6], [0, 57600], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const over = v > 55000;
  const sh = shakeAt(f, 20.55, 12) + shakeAt(f, 21.25, 8);
  const scared = t > 19.3;
  return (
    <AbsoluteFill>
      <Cam z={1} cx={540} cy={960} shake={sh}>
        <BlurStreet f={f} />
        <Rafa f={f} x={250} y={1660} s={0.76} face={t > 21.2 ? 'susto' : scared ? 'preocupado' : 'atento'} look={[0.7, t < 19.2 ? 0.6 : -0.2]}
          armL={t > 21.15 ? {a: 150, b: 40, hand: 'mao'} : {a: 10, hand: 'mao'}}
          armR={t < 19.3 ? {a: -10, b: 150, hand: 'celular'} : {a: -12, hand: 'celular'}} tilt={t > 21.2 ? -2 : 0} />
        {t < 19.5 && <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - pop(f, 16.25, 14)) * 900}px)`, opacity: 1 - prog(f, 19.15, 19.45)}}>
          <Phone x={720} y={770} s={0.82}>
            <div style={{position: 'absolute', left: 16, right: 16, top: 70, height: 300, borderRadius: 20, background: '#2E3A50', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon k="play" size={140} />
            </div>
            <div style={{position: 'absolute', left: 24, right: 24, top: 400, fontWeight: 900, fontSize: 40, color: OUT, lineHeight: 1.1}}>IMPOSTO NOVO EM 2027</div>
            <div style={{position: 'absolute', left: 24, right: 24, top: 500, fontWeight: 800, fontSize: 30, color: C.red}}>Passou dos R$ 55 mil?</div>
          </Phone>
        </div>}
        {chartIn > 0 && <>
          <Panel x={520} y={420} w={520} h={860} o={chartIn} />
          <LimitChart f={f} x={590} y={1200} w={380} h={620} max={62000} lineAt={19.4} appear={chartIn}
            bars={[{v, color: over ? C.red : C.yellow, label: v > 1000 ? brl(v) : undefined}]} />
          <div style={{position: 'absolute', left: 560, top: 1210, width: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 30, color: OUT, opacity: chartIn}}>RECEBE NO ANO</div>
        </>}
        <Card f={f} at={20.55} x={880} y={470} bg={C.red} fg="#fff" size={62} rot={6}>PASSEI!</Card>
        <Mark f={f} at={20.6} x={600} y={470} ok={false} r={46} />
      </Cam>
      {t < 19.2 ? <TopBar f={f} at={16.2} text={<>ELE VIU UM <Hl>VÍDEO</Hl>…</>} /> : <TopBar f={f} at={19.2} color={C.red} text={<>PASSOU DOS <Hl>R$ 55 MIL</Hl>?</>} />}
    </AbsoluteFill>
  );
};

const Dez: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const dias = t >= 27.2;
  const slump = prog(f, 28.3, 29.4);
  return (
    <AbsoluteFill>
      <BlurStreet f={f} />
      <Rafa f={f} x={250} y={1660} s={0.76} face="preocupado" look={[0.7, -0.3]} slump={dias ? slump : 0}
        armL={{a: 8 - slump * 4, hand: 'mao'}} armR={{a: -10 + slump * 4, hand: 'celular'}} />
      {!dias && <>
        <Card f={f} at={22.9} x={700} y={560} bg={C.red} fg="#fff" size={120} out={27.1}>10,5%</Card>
        <Card f={f} at={25.35} x={680} y={800} bg="#fff" fg={C.red} size={56} out={27.1}>= + DE R$ 500<br />POR MÊS</Card>
        {[0, 1, 2, 3, 4].map((i) => <Coin key={i} f={f} at={25.4 + i * 0.22} from={[260, 1250]} to={[420, 800]} />)}
      </>}
      {dias && <>
        {[0, 1, 2].map((i) => {
          const x = 470 + i * 200, at = 27.25 + i * 0.12, xat = [27.8, 28.4, 29.25][i];
          return (
            <React.Fragment key={i}>
              {t >= at && <div style={{position: 'absolute', left: x - 80, top: 470, transform: `scale(${pop(f, at)})`}}>
                <div style={{position: 'relative', width: 160, height: 160}}>
                  <Icon k="cal" size={160} />
                  <div style={{position: 'absolute', left: 0, top: 62, width: 160, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 30}}>DIA {i + 1}</div>
                  <div style={{position: 'absolute', left: 48, top: 92}}><Icon k="moto" size={64} /></div>
                </div>
              </div>}
              <Mark f={f} at={xat} x={x + 55} y={610} ok={false} r={34} />
            </React.Fragment>
          );
        })}
        <Card f={f} at={27.5} x={680} y={790} bg={C.red} fg="#fff" size={58}>3 DIAS DE ENTREGA</Card>
        <Card f={f} at={29.1} x={680} y={950} bg="#fff" size={48}>SÓ PRO GOVERNO?</Card>
      </>}
      {!dias ? <TopBar f={f} at={22.9} color={C.red} text={<>O IMPOSTO <Hl>IMAGINADO</Hl></>} /> : <TopBar f={f} at={27.2} color={C.red} text={<>UNS <Hl>3 DIAS</Hl> POR MÊS</>} />}
    </AbsoluteFill>
  );
};

// =====================================================================
// BLOCO 2 — Bento entra; verdade e mentira
// =====================================================================
const Calma: React.FC<{f: number}> = ({f}) => {
  const e = pop(f, 30.35, 10);
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
      <Rafa f={f} x={190} y={1650} s={0.6} face="preocupado" look={[1, -0.3]} />
      <Bento f={f} x={640} y={1660} s={0.88} expr="calmo" enter={Math.min(1, e)} squash={Math.max(0, 1 - e) * 0.5}
        armR={{a: -165, b: -8, hand: 'aberta'}} armL={{a: 10, hand: 'relaxada'}} />
      <TopBar f={f} at={30.4} text={<>CALMA QUE O <Hl>BENTO</Hl> CONTA</>} />
    </AbsoluteFill>
  );
};

const Metade: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const left = t >= 33.7 && t < 34.9, right = t >= 34.9;
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
      <Card f={f} at={33.15} x={290} y={620} bg={C.yellow} size={50} w={400} pulse={33.75}>METADE<br /><span style={{fontSize: 66}}>VERDADE</span></Card>
      <Card f={f} at={33.3} x={790} y={620} bg={C.red} fg="#fff" size={50} w={400} pulse={34.95}>METADE<br /><span style={{fontSize: 66}}>MENTIRA</span></Card>
      <Bento f={f} x={540} y={1660} s={0.86} expr={right ? 'firme' : 'serio'}
        armL={left ? {a: 0, aim: [330, 720], hand: 'apontando'} : {a: 10}}
        armR={right ? {a: 0, aim: [750, 720], hand: 'apontando'} : {a: -10}} />
      <TopBar f={f} at={32.65} text={<>VERDADE <Hl>OU</Hl> MENTIRA?</>} />
    </AbsoluteFill>
  );
};

const Verdade: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const show2027 = t < 40.6;
  const chart = prog(f, 40.3, 40.7);
  const v = interpolate(t, [40.6, 41.4], [0, 40000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
            {show2027 && <>
        <Card f={f} at={37.15} x={340} y={680} bg="#fff" size={150} out={40.3}>2027</Card>
        <Card f={f} at={38.95} x={340} y={880} bg={C.navy} fg="#fff" size={48} out={40.3}>COMEÇA O<br />IMPOSTO NOVO</Card>
      </>}
      {chart > 0 && <>
        <Panel x={70} y={570} w={540} h={760} o={chart} />
        <LimitChart f={f} x={150} y={1230} w={380} h={600} max={62000} lineAt={41.5} appear={chart}
          bars={[{v, color: C.green, label: v > 1000 ? <>MENOS DE<br />R$ 55 MIL</> : undefined}]} />
      </>}
      <Mark f={f} at={43.95} x={470} y={1040} ok r={56} />
      <Card f={f} at={43.5} x={340} y={1270} bg={C.green} fg="#fff" size={46}>FICA DE FORA</Card>
      <Card f={f} at={44.95} x={540} y={450} bg={C.navy} fg="#fff" size={54} rot={-3}>NANOEMPREENDEDOR</Card>
      <Bento f={f} x={830} y={1660} s={0.8} expr={t > 43.9 ? 'confiante' : 'calmo'}
        armL={t > 37.1 && t < 40.3 ? {a: 0, aim: [340, 680], hand: 'apontando'} : t > 41.6 && t < 44.8 ? {a: 0, aim: [460, 1000], hand: 'apontando'} : {a: 10}} />
      <TopBar f={f} at={36.05} color={C.yellowDeep} fg={OUT} text={<>✓ A VERDADE: <Hl c="#fff">2027</Hl></>} />
    </AbsoluteFill>
  );
};

// ----- explicação contínua: mentira → 25% → conta → abaixo → traduzindo (46,6–79,1) -----
const CH = {x: 590, y: 1240, w: 400, h: 680};
const Explica: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const ph = t < 51.4 ? 'mentira' : t < 60.9 ? 'split' : t < 68.5 ? 'conta' : t < 71.4 ? 'abaixo' : 'trad';
  const grossGrow = interpolate(t, [47.9, 48.5], [0, 57600], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scaleT = prog(f, 71.6, 72.6);
  const max = lerp(62000, 265000, scaleT);
  const gross = ph === 'trad' ? lerp(57600, 218000, prog(f, 74.3, 75.4)) : 57600;
  const gray = prog(f, 49.5, 50.1);
  const split = prog(f, 52.3, 52.8);
  const chartVis = ph === 'conta' ? 1 - prog(f, 60.95, 61.3) : ph === 'abaixo' ? prog(f, 68.5, 68.9) : 1;
  const redCol = gray < 0.5 ? C.red : C.grayLight;
  const segLabel = (at: number, icon: 'gas' | 'pneu' | 'chave', txt: string) => t >= at ? (
    <div style={{display: 'flex', alignItems: 'center', gap: 6, transform: `scale(${pop(f, at)})`}}><Icon k={icon} size={56} /><span style={{fontFamily: FONT, fontWeight: 900, fontSize: 25}}>{txt}</span></div>
  ) : undefined;
  let bars: any[] = [];
  if (ph === 'mentira' || (ph === 'split' && split <= 0)) {
    bars = [{v: grossGrow, color: redCol, label: grossGrow > 1000 ? brl(grossGrow) : undefined, bw: 260}];
  } else if (ph === 'split' || ph === 'conta') {
    const q = 57600 / 4;
    bars = [{v: 57600, color: C.grayLight, bw: 260, label: 'R$ 57.600', segs: [
      {v: q, color: t > 52.8 ? C.green : C.grayLight, label: t > 52.8 ? <span style={{color: '#fff', fontSize: 32, whiteSpace: 'nowrap', display: 'inline-block', transform: `scale(${1 + 0.15 * Math.sin(clamp((t - 53.4) / 0.4) * Math.PI)})`}}>25% CONTA</span> : undefined},
      {v: q, color: '#C9CDD3', icon: segLabel(58.4, 'chave', 'manutenção')},
      {v: q, color: '#C9CDD3', icon: segLabel(57.25, 'pneu', 'pneu')},
      {v: q, color: '#C9CDD3', icon: segLabel(56.6, 'gas', 'gasolina')},
    ]}];
  } else {
    bars = [
      {v: gross, color: 'transparent', ghost: true, bw: 260, label: ph === 'trad' && t > 74.4 ? <>RECEBE PERTO DE<br />R$ 220 MIL/ANO</> : <>RECEBE<br />R$ 57.600</>},
      {v: gross * 0.25 * (ph === 'abaixo' ? prog(f, 68.6, 69.3) : 1), color: C.green, bw: 260},
    ];
  }
  const curMax = ph === 'trad' ? max : 62000;
  const greenTopY = CH.y - ((gross * 0.25) / curMax) * CH.h;
  let aim: [number, number] | null = null;
  if (ph === 'mentira' && t > 48.0 && t < 49.2) aim = [CH.x + 200, CH.y - (57600 / 62000) * CH.h + 60];
  if (ph === 'split') {
    const segY = (k: number) => CH.y - ((k + 0.5) * 14400 / 62000) * CH.h;
    if (t > 52.7 && t < 56.5) aim = [CH.x + 90, segY(0)];
    else if (t >= 56.5 && t < 57.2) aim = [CH.x + 90, segY(3)];
    else if (t >= 57.2 && t < 58.3) aim = [CH.x + 90, segY(2)];
    else if (t >= 58.3 && t < 59.5) aim = [CH.x + 90, segY(1)];
  }
  if (ph === 'conta') {
    if (t > 62.5 && t < 63.7) aim = [560, 600];
    else if (t >= 63.7 && t < 65.6) aim = [520, 780];
    else if (t >= 65.6) aim = [480, 960];
  }
  if (ph === 'abaixo' && t > 69.5) aim = [CH.x + 120, greenTopY + 10];
  if (ph === 'trad' && t > 76.5) aim = [CH.x + 120, greenTopY + 10];
  const no = ph === 'mentira' && t > 49.15 && t < 50.8;
  const rafaFace = ph === 'mentira' ? 'duvida' : ph === 'split' ? (t > 56.6 ? 'atento' : 'duvida') : ph === 'conta' ? (t > 66.6 ? 'satisfeito' : 'atento') : 'sorriso';
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
            {ph === 'mentira' && <Card f={f} at={49.6} x={540} y={440} bg="#fff" size={44} w={800}>NÃO É SOBRE TUDO QUE ENTRA</Card>}
      {ph === 'split' && <Card f={f} at={59.6} x={540} y={450} bg="#fff" size={44} w={760}>75% = <Hl c={C.red}>CUSTO DE RODAR</Hl></Card>}
      {chartVis > 0 && (
        <div style={{opacity: chartVis}}>
          <LimitChart f={f} x={CH.x} y={CH.y} w={CH.w} h={CH.h} max={curMax} lineAt={ph === 'mentira' ? 47.6 : 0} bars={bars} />
        </div>
      )}
      {ph === 'abaixo' && <>
        <Card f={f} at={69.4} x={CH.x + 130} y={greenTopY - 60} bg={C.green} fg="#fff" size={50}>R$ 14.400</Card>
        <Mark f={f} at={69.9} x={CH.x + 345} y={greenTopY - 60} ok r={46} />
        <Card f={f} at={68.55} x={540} y={450} bg="#fff" size={38}>25% de R$ 57.600 = <Hl c={C.green}>R$ 14.400</Hl></Card>
      </>}
      {ph === 'trad' && <>
        <Card f={f} at={76.5} x={540} y={450} bg={C.green} fg="#fff" size={44}>25% CONTINUA ABAIXO ✓</Card>
        {t > 74.6 && <div style={{position: 'absolute', left: CH.x, top: greenTopY + 12, width: 260, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 34, color: '#fff', opacity: prog(f, 74.6, 75)}}>25%</div>}
      </>}
      {ph === 'conta' && <>
        <Card f={f} at={62.55} x={700} y={600} bg="#fff" size={120}>25%</Card>
        <Card f={f} at={63.75} x={700} y={780} bg="#fff" size={74}>de R$ 57.600</Card>
        <Card f={f} at={65.65} x={700} y={960} bg={C.green} fg="#fff" size={92} pulse={66.6}>= R$ 14.400</Card>
      </>}
      <Rafa f={f} x={120} y={1650} s={0.56} face={rafaFace as any} look={[1, -0.4]} />
      <Bento f={f} x={360} y={1660} s={0.78} expr={ph === 'mentira' ? (no ? 'firme' : 'serio') : ph === 'split' ? 'calmo' : 'confiante'}
        tilt={no ? Math.sin((t - 49.15) * 18) * 2 : 0}
        armR={aim ? {a: 0, aim, hand: 'apontando'} : no ? {a: -35, b: 60, hand: 'aberta'} : {a: -10}} armL={{a: 10}} />
      {ph === 'mentira' && <TopBar f={f} at={46.65} color={C.red} text={<>✗ A <Hl>MENTIRA</Hl></>} />}
      {ph === 'split' && <TopBar f={f} at={51.45} color={C.green} text={<>SÓ <Hl c="#fff">25%</Hl> CONTA</>} />}
      {ph === 'conta' && <TopBar f={f} at={60.95} text={<>A CONTA <Hl>DO RAFA</Hl></>} />}
      {ph === 'abaixo' && <TopBar f={f} at={68.55} color={C.green} text={<>ELE FICA <Hl c="#fff">FORA ✓</Hl></>} />}
      {ph === 'trad' && <TopBar f={f} at={71.45} text={<>TRADUZINDO <Hl>PRO ENTREGADOR</Hl></>} />}
    </AbsoluteFill>
  );
};

// =====================================================================
// BLOCO 3/4 — sem CNPJ; pegadinhas
// =====================================================================
const Cnpj: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
      <Card f={f} at={80.1} x={540} y={560} bg="#fff" size={64} w={640}>SEM CNPJ</Card>
      <Mark f={f} at={80.35} x={860} y={540} ok r={48} />
      <Card f={f} at={81.55} x={540} y={790} bg="#fff" size={50} w={640}>SEM NOTA FISCAL<br /><span style={{color: C.green}}>ATÉ O FIM DE 2028</span></Card>
      <Mark f={f} at={81.8} x={860} y={760} ok r={48} />
      <Rafa f={f} x={250} y={1650} s={0.68} face={t > 81.6 ? 'sorriso' : 'satisfeito'} look={[0.6, -0.4]} breathe={prog(f, 81.6, 82.3) - prog(f, 82.6, 83.4)} />
      <Bento f={f} x={790} y={1660} s={0.76} expr="feliz" armR={t > 82.4 ? {a: -25, b: 155, hand: 'joinha'} : {a: -10}} />
      <TopBar f={f} at={79.15} color={C.green} text={<>SEM <Hl c="#fff">CNPJ</Hl>, SEM <Hl c="#fff">NOTA</Hl></>} />
    </AbsoluteFill>
  );
};

const Peg: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const c1 = t >= 87.05, c2 = t >= 90.25;
  const relief = prog(f, 95.0, 95.5);
  const box: React.CSSProperties = {position: 'absolute', left: 40, width: 600, background: '#fff', border: `6px solid ${OUT}`, borderRadius: 28, boxShadow: `0 9px 0 ${OUT}`, fontFamily: FONT, overflow: 'hidden'};
  const num = (n: number) => <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 90, background: C.yellow, borderRight: `6px solid ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 64, color: OUT}}>{n}</div>;
  let aim: [number, number] | null = null;
  if (t > 87.1 && t < 90.2) aim = [560, 560];
  if (t > 91.0 && t < 94.0) aim = [330, 930];
  if (t > 95.0) aim = [520, 930];
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
      {t >= 85.25 && <div style={{...box, top: 430, height: 250, transform: `scale(${pop(f, 85.25)})`}}>
        {num(1)}
        {c1 && <div style={{position: 'absolute', left: 110, top: 22, right: 16, display: 'flex', gap: 12, alignItems: 'center', opacity: prog(f, 87.05, 87.3)}}>
          <Icon k="boleto" size={110} />
          <div style={{fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: OUT}}>JÁ É MEI?<br /><span style={{color: C.green}}>CONTINUA NO MEI</span>{t > 89.8 && <><br /><span style={{fontSize: 30}}>PAGANDO A GUIA</span></>}</div>
        </div>}
      </div>}
      {t >= 85.4 && <div style={{...box, top: 740, height: 360, transform: `scale(${pop(f, 85.4)})`}}>
        {num(2)}
        {c2 && <>
          <div style={{position: 'absolute', left: 112, top: 28, width: 220, height: 300, borderRadius: 20, border: `5px solid ${OUT}`, background: '#DCE7F5', transform: `scale(${pop(f, 91.1)})`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
            <div style={{fontWeight: 900, fontSize: 64}}>IR</div>
            <div style={{fontWeight: 800, fontSize: 24}}>IMPOSTO<br />DE RENDA</div>
            {t > 92.1 && <div style={{marginTop: 10, background: C.navy, color: '#fff', fontWeight: 900, fontSize: 26, padding: '6px 12px', borderRadius: 10, transform: `scale(${pop(f, 92.1)})`}}>CONTINUA</div>}
          </div>
          {t > 94.1 && <div style={{position: 'absolute', left: 352, top: 28, width: 220, height: 300, borderRadius: 20, border: `5px solid ${OUT}`, background: relief > 0.5 ? '#E9EEF0' : C.redSoft,
            transform: `scale(${pop(f, 94.1)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
            <div style={{fontWeight: 900, fontSize: 34, opacity: 1 - relief * 0.6}}>IMPOSTO<br />NOVO</div>
            {relief > 0 && <div style={{marginTop: 12, background: C.green, color: '#fff', fontWeight: 900, fontSize: 30, padding: '6px 12px', borderRadius: 10, transform: `scale(${pop(f, 95.0)}) rotate(-6deg)`}}>ALÍVIO ✓</div>}
          </div>}
        </>}
      </div>}
      <Bento f={f} x={850} y={1660} s={0.74} expr={t < 86.3 ? 'alerta' : 'calmo'}
        armL={t > 84.85 && t < 87.0 ? {a: 160, b: 10, hand: 'dois'} : aim ? {a: 0, aim, hand: 'apontando'} : {a: 10}} />
      {t < 94.1 ? <TopBar f={f} at={84.55} color={C.yellow} fg={OUT} text={<>2 PEGADINHAS</>} />
        : <TopBar f={f} at={94.15} color={C.green} text={<>ALÍVIO = SÓ <Hl c="#fff">IMPOSTO NOVO</Hl></>} />}
    </AbsoluteFill>
  );
};

// =====================================================================
// BLOCO 5 — alívio, CTA, loop
// =====================================================================
const Respira: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const inhale = prog(f, 97.1, 97.9) - prog(f, 98.2, 98.9);
  return (
    <AbsoluteFill>
      <Cam z={lerp(1.06, 1.0, prog(f, 96.9, 100.4))} cx={500} cy={1100}>
        <Street f={f} pan={20} />
        <Moto x={810} y={1655} s={0.95} />
        <Rafa f={f} x={430} y={1665} s={0.8} face={t < 98.3 ? 'alivio' : 'sorriso'} breathe={inhale} look={[0, -0.5]}
          armL={{a: 8, hand: 'mao'}} armR={t < 98.6 ? {a: -10, hand: 'celular'} : {a: -25 * prog(f, 98.9, 99.4) - 8, hand: 'capacete'}} />
      </Cam>
      <Card f={f} at={98.6} x={540} y={560} bg={C.green} fg="#fff" size={54} w={760}>OS R$ 500 FICAM<br />COM ELE ✓</Card>
      {[0, 1, 2, 3].map((i) => <Coin key={i} f={f} at={99.1 + i * 0.18} from={[540, 620]} to={[430, 1250]} />)}
      <TopBar f={f} at={96.95} color={C.green} text={<>O RAFA <Hl c="#fff">RESPIROU</Hl></>} />
    </AbsoluteFill>
  );
};

const Voce: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const icon = (k: 'moto' | 'bike' | 'carro', x: number, at: number) => t >= at && (
    <div style={{position: 'absolute', left: x - 95, top: 440, width: 190, height: 190, borderRadius: 95, background: '#fff', border: `6px solid ${OUT}`, boxShadow: `0 8px 0 ${OUT}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(f, at)})`}}><Icon k={k} size={130} /></div>
  );
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
      {icon('moto', 260, 101.8)}{icon('bike', 540, 102.5)}{icon('carro', 820, 103.0)}
      <Card f={f} at={103.7} x={540} y={790} bg="#fff" size={50} w={760}>QUANTO ENTRA POR MÊS?<br /><span style={{color: C.green, fontSize: 64}}>R$ ______ ?</span></Card>
      <Bento f={f} x={540} y={1660} s={0.84} expr="feliz" armL={{a: 25, b: 95, hand: 'aberta'}} armR={{a: -25, b: 95, hand: 'aberta'}} />
      <TopBar f={f} at={100.45} text={<>E VOCÊ? <Hl>MOTO, BIKE OU CARRO?</Hl></>} />
    </AbsoluteFill>
  );
};

const Comenta: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const fly = prog(f, 106.4, 107.3);
  return (
    <AbsoluteFill>
      <Sunburst f={f} />
      <Card f={f} at={105.3} x={540} y={520} bg={C.yellow} size={66}>COMENTA AÍ</Card>
      <Card f={f} at={106.3} x={540} y={720} bg="#fff" size={52}>MANDA PRA UM MOTOBOY</Card>
      {fly > 0 && fly < 1 && <div style={{position: 'absolute', left: lerp(380, 760, fly), top: lerp(1080, 820, fly) - Math.sin(fly * Math.PI) * 120, transform: `rotate(-20deg) scale(${1 - fly * 0.4})`}}><Icon k="enviar" size={110} /></div>}
      <Rafa f={f} x={300} y={1650} s={0.7} face="sorriso" look={[0.6, -0.3]} armR={{a: -35, b: 125, hand: 'celular'}} />
      <Bento f={f} x={760} y={1660} s={0.78} expr="feliz" armR={t > 105.7 ? {a: -25, b: 155, hand: 'joinha'} : {a: -10}} />
      <TopBar f={f} at={105.25} text={<>COMENTA E <Hl>COMPARTILHA</Hl></>} />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINHA DO TEMPO
// =====================================================================
type Sc = [number, number, React.FC<{f: number}>];
const HookA: React.FC<{f: number}> = ({f}) => <Hook f={f} tl={f / 30} dur={6.6} t4800={1.24} tPix={3.56} t2027={5.22} />;
const HookB: React.FC<{f: number}> = ({f}) => <Hook f={f} tl={f / 30 - 108.75} dur={TOTAL / 30 - 108.75} t4800={1.71} tPix={3.91} t2027={6.27} />;
export const SCENES: Sc[] = [
  [0, 6.6, HookA], [6.6, 9.4, Entrega], [9.4, 12.83, Mes], [12.83, 16.15, Ano], [16.15, 22.85, Neide], [22.85, 30.3, Dez],
  [30.3, 32.6, Calma], [32.6, 36.0, Metade], [36.0, 46.6, Verdade], [46.6, 79.1, Explica], [79.1, 84.5, Cnpj], [84.5, 96.9, Peg],
  [96.9, 100.4, Respira], [100.4, 105.2, Voce], [105.2, 108.75, Comenta], [108.75, 999, HookB],
];

export const Episode: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const sc = SCENES.find(([a, b]) => t >= a && t < b) ?? SCENES[SCENES.length - 1];
  const Comp = sc[2];
  const sinceCut = f - sec(sc[0]);
  const flash = sc[0] > 0 && sinceCut < 4 ? (1 - sinceCut / 4) * 0.35 : 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <FontFaces />
      <Comp f={f} />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      {t < 108.75 && <Header f={f} at={58.1} />}
      <Captions f={f} chunks={CAPS} />
    </AbsoluteFill>
  );
};

// ---------- capas (mesma composição do gancho, muda só o destaque) ----------
export const Cover: React.FC<{v: 'A' | 'B'}> = ({v}) => (
  <AbsoluteFill>
    <FontFaces />
    {v === 'A'
      ? <Hook f={0} tl={0} dur={6.6} t4800={1.24} tPix={3.56} t2027={99} bar={<>MOTOBOY: <Hl>R$ 4.800</Hl> NO PIX</>}
          title={<><Big size={124} color={C.yellow}>VIRA</Big><Big size={124} color="#fff"><span style={{color: '#FF6B5E'}}>IMPOSTO?</span></Big></>} />
      : <Hook f={0} tl={0} dur={6.6} t4800={1.24} tPix={3.56} t2027={99} bar={<>MOTOBOY: <Hl>R$ 4.800</Hl> NO PIX</>}
          title={<><Big size={92} color="#fff">PASSOU DE</Big><Big size={96} color={C.yellow}>R$ 55 MIL.</Big><Big size={92} color="#fff">E <span style={{color: '#FF6B5E'}}>AGORA?</span></Big></>} />}
  </AbsoluteFill>
);
