// Kit.tsx — componentes 2D reutilizáveis do canal Bento Contaê (Remotion).
// Bento é montado a partir das peças oficiais (public/bento). Rafa, moto, cenários,
// gráfico de limite, cards e ícones são desenhados em SVG no mesmo traço do canal.
import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, Easing, spring, useVideoConfig} from 'remotion';
import envelope from './envelope.json';

export const W = 1080, H = 1920, FPS = 30;
export const OUT = '#2A1A12';
export const C = {
  navy: '#1E2738', navy2: '#2E3A50', red: '#D9433B', redSoft: '#F2C4BC', yellow: '#F5C531', yellowDeep: '#E0A800',
  green: '#2FA65A', greenSoft: '#CBEFD5', gray: '#9AA1AA', grayLight: '#D9DDE2', cream: '#FFF8EA', white: '#FFFFFF',
};
export const FONT = 'Montserrat, Arial, sans-serif';

// ---------- tempo e easing ----------
export const sec = (s: number) => Math.round(s * FPS);
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = Easing.bezier(0.33, 0, 0.2, 1);
/** 0→1 entre os segundos a e b (suave). */
export const prog = (f: number, a: number, b: number, e = ease) =>
  interpolate(f, [sec(a), Math.max(sec(a) + 1, sec(b))], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
/** Mola de entrada iniciando no segundo s (0→1 com overshoot). */
export const pop = (f: number, s: number, damping = 11) =>
  spring({frame: f - sec(s), fps: FPS, config: {damping, stiffness: 170, mass: 0.7}});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const brl = (v: number) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

// ---------- fontes ----------
export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:Montserrat;font-weight:800;src:url(${staticFile('fonts/montserrat-latin-800-normal.woff2')}) format('woff2');}
@font-face{font-family:Montserrat;font-weight:900;src:url(${staticFile('fonts/montserrat-latin-900-normal.woff2')}) format('woff2');}
`}</style>
);

// ---------- fala (boca) e piscada ----------
const env = envelope as number[];
export const mouthAt = (f: number): 'A' | 'E' | 'O' | 'fechada' => {
  const q = f - (f % 3);
  const e = Math.max(env[q] ?? 0, env[q + 1] ?? 0);
  if (e < 0.14) return 'fechada';
  if (e > 0.62) return (q / 3) % 4 === 1 ? 'O' : 'A';
  return (q / 3) % 3 === 0 ? 'O' : 'E';
};
export const blinking = (f: number, seed = 0) => ((f + seed * 37) % 113) < 3;

// =====================================================================
// BENTO (rig de peças oficiais)
// =====================================================================
export type Hand = 'relaxada' | 'apontando' | 'punho' | 'aberta' | 'joinha' | 'dois';
export type Arm = {a: number; b?: number; hand?: Hand; aim?: [number, number]};
export type Eyes = 'aberto' | 'arregalado' | 'olhando_cima' | 'ironico' | 'piscando' | 'triste';
export type Brows = 'neutra' | 'levantada' | 'surpresa' | 'ironica' | 'brava' | 'triste';
export type Mouth = 'A' | 'E' | 'O' | 'fechada' | 'sorriso_aberto' | 'triste';
export const BENTO_EXPR: Record<string, {eyes: Eyes; brows: Brows; rest: Mouth}> = {
  serio: {eyes: 'aberto', brows: 'neutra', rest: 'fechada'},
  calmo: {eyes: 'aberto', brows: 'levantada', rest: 'fechada'},
  confiante: {eyes: 'ironico', brows: 'levantada', rest: 'fechada'},
  feliz: {eyes: 'aberto', brows: 'levantada', rest: 'sorriso_aberto'},
  alerta: {eyes: 'arregalado', brows: 'surpresa', rest: 'O'},
  pensativo: {eyes: 'olhando_cima', brows: 'levantada', rest: 'fechada'},
  firme: {eyes: 'aberto', brows: 'brava', rest: 'fechada'},
};
// medidas no espaço do tronco (px nativos das peças)
const SH_L: [number, number] = [44, 142], SH_R: [number, number] = [194, 142];
const ORIGIN: [number, number] = [119, 668]; // centro dos pés

const handImg: Record<Exclude<Hand, 'relaxada' | 'dois'>, {src: string; w: number; rot: number; dx: number; dy: number}> = {
  apontando: {src: 'bento/maos/mao_apontando_direita.png', w: 100, rot: 90, dx: -18, dy: -14},
  punho: {src: 'bento/corpo/mao_pequena_punho.png', w: 66, rot: 0, dx: -33, dy: -8},
  aberta: {src: 'bento/maos/mao_relaxada_direita.png', w: 62, rot: 0, dx: -31, dy: -10},
  joinha: {src: 'bento/maos/mao_joinha_direita.png', w: 80, rot: 180, dx: -40, dy: -77},
};

const TwoFingers: React.FC = () => (
  <svg width={70} height={120} viewBox="0 0 70 120" style={{position: 'absolute', left: -35, top: -86}}>
    <g stroke={OUT} strokeWidth={4} fill="#F6BB8F" strokeLinejoin="round">
      <rect x={14} y={4} width={17} height={62} rx={8.5} transform="rotate(-8 22 60)" />
      <rect x={34} y={2} width={17} height={64} rx={8.5} transform="rotate(8 42 60)" />
      <path d="M8 62 Q6 100 34 112 Q60 108 62 76 L62 60 Q48 54 36 60 L24 60 Q12 56 8 62Z" />
      <path d="M50 76 Q40 70 30 78" fill="none" strokeWidth={3} />
    </g>
  </svg>
);

const BentoArm: React.FC<{side: 'L' | 'R'; arm: Arm}> = ({side, arm}) => {
  const [sx, sy] = side === 'L' ? SH_L : SH_R;
  const flip = side === 'R';
  const hand = arm.hand ?? 'relaxada';
  const b = arm.b ?? 0;
  const fore = hand === 'relaxada' ? 'bento/corpo/braco1_antebraco_com_mao.png' : 'bento/corpo/braco1_antebraco_sem_mao.png';
  const h = hand !== 'relaxada' && hand !== 'dois' ? handImg[hand] : null;
  const fl = flip ? 'scaleX(-1)' : '';
  return (
    <div style={{position: 'absolute', left: sx, top: sy, transform: `rotate(${arm.a}deg)`, transformOrigin: '0 0'}}>
      {/* antebraço primeiro (fica atrás do braço: cotovelo sem emenda) */}
      <div style={{position: 'absolute', left: 0, top: 104, transform: `rotate(${flip ? -b : b}deg)`, transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', left: 0, top: 0, transform: fl}}>
          <Img src={staticFile(fore)} style={{position: 'absolute', left: -36, top: -15, width: 94, transform: 'rotate(-4deg)', transformOrigin: '36px 15px'}} />
        </div>
        <div style={{position: 'absolute', left: 0, top: 96, transform: fl}}>
          {h && (
            <Img src={staticFile(h.src)}
              style={{position: 'absolute', left: 0, top: 0, width: h.w, transformOrigin: '0 0',
                transform: `rotate(${h.rot}deg) translate(${h.dx}px, ${h.dy}px)`}} />
          )}
          {hand === 'dois' && <div style={{transform: 'rotate(180deg)'}}><TwoFingers /></div>}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, transform: fl}}>
        <Img src={staticFile('bento/corpo/braco1_superior.png')} style={{position: 'absolute', left: -53, top: -22, width: 93, transform: 'rotate(-7deg)', transformOrigin: '53px 22px'}} />
      </div>
    </div>
  );
};

export type BentoProps = {
  f: number; x: number; y: number; s?: number; expr?: keyof typeof BENTO_EXPR; talk?: boolean;
  armL?: Arm; armR?: Arm; tilt?: number; enter?: number; squash?: number; mouth?: Mouth; eyes?: Eyes; brows?: Brows; lookUp?: boolean;
};
/** Bento em pé; (x,y) = centro dos pés na tela. Braços: a = ângulo (0 = pendurado, + = mão vai para a esquerda da tela). */
export const Bento: React.FC<BentoProps> = ({f, x, y, s = 0.7, expr = 'serio', talk = true, armL, armR, tilt = 0, enter = 1, squash = 0, mouth, eyes, brows}) => {
  const e = BENTO_EXPR[expr];
  const breath = Math.sin(f / 13) * 0.012;
  const m: Mouth = mouth ?? (talk ? (mouthAt(f) === 'fechada' ? e.rest === 'sorriso_aberto' ? 'sorriso_aberto' : 'fechada' : mouthAt(f)) : e.rest);
  const ey: Eyes = blinking(f, 1) ? 'piscando' : (eyes ?? e.eyes);
  const face = `bento/faces/${ey}_${brows ?? e.brows}_${m}.png`;
  const resolveArm = (arm: Arm | undefined, side: 'L' | 'R'): Arm => {
    const def: Arm = {a: side === 'L' ? 8 : -8, hand: 'relaxada'};
    if (!arm) return def;
    if (arm.aim) {
      const sh = side === 'L' ? SH_L : SH_R;
      const px = x + (sh[0] - ORIGIN[0]) * s, py = y + (sh[1] - ORIGIN[1]) * s;
      const dx = arm.aim[0] - px, dy = arm.aim[1] - py;
      return {...arm, a: (Math.atan2(-dx, dy) * 180) / Math.PI, b: 0};
    }
    return arm;
  };
  const aL = resolveArm(armL, 'L'), aR = resolveArm(armR, 'R');
  const sy = 1 + breath - squash * 0.06, sx = 1 - breath * 0.5 + squash * 0.05;
  const headBob = Math.sin(f / 13 - 0.8) * 2 + (talk && mouthAt(f) === 'A' ? -2 : 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: enter > 0 ? 1 : 0,
      transform: `scale(${s * sx * enter}, ${s * sy * enter}) rotate(${tilt}deg)`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: -150, top: -30, width: 300, height: 60, borderRadius: '50%', background: 'rgba(42,26,18,0.18)'}} />
      <div style={{position: 'absolute', left: -ORIGIN[0], top: -ORIGIN[1], width: 238, height: 668}}>
        <Img src={staticFile('bento/corpo/perna1_esquerda.png')} style={{position: 'absolute', left: -10, top: 342, width: 142, height: 326}} />
        <Img src={staticFile('bento/corpo/perna1_direita.png')} style={{position: 'absolute', left: 110, top: 342, width: 142, height: 326}} />
        {/* quadril recortado: cobre o topo das pernas sem a barra do short */}
        <Img src={staticFile('bento/corpo/quadril.png')} style={{position: 'absolute', left: 18, top: 318, width: 202,
          clipPath: 'polygon(0px 0px, 202px 0px, 202px 60px, 188px 114px, 14px 114px, 0px 60px)'}} />
        <Img src={staticFile('bento/corpo/tronco.png')} style={{position: 'absolute', left: 0, top: 0, width: 238}} />
        <BentoArm side="L" arm={aL} />
        <BentoArm side="R" arm={aR} />
        {/* ombreiras: o topo do braço sai de baixo do ombro do paletó */}
        <Img src={staticFile('bento/corpo/tronco.png')} style={{position: 'absolute', left: 0, top: 0, width: 238,
          clipPath: 'polygon(0px 96px, 78px 96px, 78px 150px, 60px 186px, 0px 186px, 0px 96px)'}} />
        <Img src={staticFile('bento/corpo/tronco.png')} style={{position: 'absolute', left: 0, top: 0, width: 238,
          clipPath: 'polygon(160px 96px, 238px 96px, 238px 186px, 178px 186px, 160px 150px)'}} />
        <Img src={staticFile(face)} style={{position: 'absolute', left: 119 - 137, top: 102 - 304 + headBob, width: 274,
          transform: `rotate(${Math.sin(f / 29) * 1.5}deg)`, transformOrigin: '50% 95%'}} />
      </div>
    </div>
  );
};

// =====================================================================
// RAFA, o motoboy (SVG, mesmo traço)
// =====================================================================
export type RafaFace = 'cansado' | 'satisfeito' | 'atento' | 'susto' | 'preocupado' | 'duvida' | 'alivio' | 'sorriso';
export type RHand = 'mao' | 'punho' | 'celular' | 'capacete' | 'sacola' | 'aponta';
export type RArm = {a: number; b?: number; hand?: RHand};
const RC = {skin: '#C48A62', skinSh: '#A8714C', hair: '#2A1E19', jacket: '#3F6B5C', jacketSh: '#335849', tee: '#ECE6DA',
  pants: '#3D4149', shoe: '#E9E6E0', sole: '#6E665E', bag: '#C99A45', bagSh: '#A87E34', strap: '#5B4B3C', helmet: '#7E93A6'};

const RHandG: React.FC<{hand: RHand}> = ({hand}) => {
  const sk = <circle cx={0} cy={0} r={24} fill={RC.skin} stroke={OUT} strokeWidth={6} />;
  if (hand === 'celular') return (
    <g>
      <rect x={-26} y={-6} width={52} height={88} rx={9} fill="#2B2D35" stroke={OUT} strokeWidth={6} />
      <rect x={-19} y={14} width={38} height={60} rx={5} fill="#E8F4FF" />
      {sk}
    </g>
  );
  if (hand === 'capacete') return (
    <g>
      <path d="M-58 30 Q-60 -40 0 -42 Q60 -40 58 30 L30 30 Q30 0 0 -2 Q-30 0 -30 30 Z" fill={RC.helmet} stroke={OUT} strokeWidth={6} strokeLinejoin="round" transform="translate(0 50)" />
      <path d="M-40 52 Q-30 20 0 16" fill="none" stroke="#B8C6D3" strokeWidth={6} strokeLinecap="round" transform="translate(0 0)" />
      {sk}
    </g>
  );
  if (hand === 'sacola') return (
    <g>
      <path d="M-14 0 Q-14 -18 0 -18 Q14 -18 14 0" fill="none" stroke={OUT} strokeWidth={5} transform="translate(0 22)" />
      <rect x={-40} y={20} width={80} height={86} rx={6} fill="#CFAE84" stroke={OUT} strokeWidth={6} />
      <path d="M-40 40 L40 40" stroke="#A98A62" strokeWidth={4} />
      {sk}
    </g>
  );
  if (hand === 'aponta') return (
    <g>
      <rect x={-8} y={8} width={16} height={44} rx={8} fill={RC.skin} stroke={OUT} strokeWidth={5} />
      {sk}
    </g>
  );
  if (hand === 'punho') return <g>{sk}<path d="M-12 -6 L12 -6 M-12 6 L12 6" stroke={OUT} strokeWidth={3} /></g>;
  return <g>{sk}</g>;
};

const RAFA_SH = {L: [68, 370] as [number, number], R: [252, 370] as [number, number]};
const L1 = 118, L2 = 112;
const rDir = (deg: number): [number, number] => [-Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180)];
const RafaArm: React.FC<{side: 'L' | 'R'; arm: RArm}> = ({side, arm}) => {
  const [sx, sy] = RAFA_SH[side];
  const b = arm.b ?? 0;
  const g2 = arm.a + (side === 'L' ? b : -b);
  const d1 = rDir(arm.a), d2 = rDir(g2);
  const ex = sx + d1[0] * L1, ey = sy + d1[1] * L1;
  const wx = ex + d2[0] * L2, wy = ey + d2[1] * L2;
  const path = `M${sx} ${sy} L${ex} ${ey} L${wx} ${wy}`;
  return (
    <g>
      <path d={path} fill="none" stroke={OUT} strokeWidth={56} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path} fill="none" stroke={RC.jacket} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${wx - d2[0] * 20} ${wy - d2[1] * 20} L${wx - d2[0] * 4} ${wy - d2[1] * 4}`} stroke={RC.jacketSh} strokeWidth={44} />
      <g transform={`translate(${wx + d2[0] * 14} ${wy + d2[1] * 14}) rotate(${g2}) ${side === 'R' ? 'scale(-1 1)' : ''}`}><RHandG hand={arm.hand ?? 'mao'} /></g>
    </g>
  );
};

const RafaFaceG: React.FC<{face: RafaFace; blink: boolean; look: [number, number]}> = ({face, blink, look}) => {
  const [lx, ly] = look;
  const eyeY = 196;
  const eye = (cx: number, mode: 'open' | 'wide' | 'half' | 'closed' | 'happy') => {
    if (blink && mode !== 'happy' && mode !== 'closed') mode = 'closed';
    if (mode === 'closed') return <path d={`M${cx - 18} ${eyeY} Q${cx} ${eyeY + 9} ${cx + 18} ${eyeY}`} fill="none" stroke={OUT} strokeWidth={6} strokeLinecap="round" />;
    if (mode === 'happy') return <path d={`M${cx - 18} ${eyeY + 4} Q${cx} ${eyeY - 14} ${cx + 18} ${eyeY + 4}`} fill="none" stroke={OUT} strokeWidth={6} strokeLinecap="round" />;
    const ry = mode === 'wide' ? 25 : mode === 'half' ? 15 : 20, rx = mode === 'wide' ? 20 : 17;
    const pr = mode === 'wide' ? 8 : 10;
    return (
      <g>
        <ellipse cx={cx} cy={eyeY} rx={rx} ry={ry} fill="#fff" stroke={OUT} strokeWidth={5} />
        <circle cx={cx + lx * 6} cy={eyeY + 3 + ly * 6} r={pr} fill="#2B1B14" />
        <circle cx={cx + lx * 6 + 3} cy={eyeY - 1 + ly * 6} r={3} fill="#fff" />
        {mode === 'half' && <path d={`M${cx - 19} ${eyeY - 4} L${cx + 19} ${eyeY - 4} L${cx + 19} ${eyeY - 18} L${cx - 19} ${eyeY - 18}Z`} fill={RC.skin} stroke="none" />}
        {mode === 'half' && <path d={`M${cx - 19} ${eyeY - 4} L${cx + 19} ${eyeY - 4}`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />}
      </g>
    );
  };
  const brow = (cx: number, dy: number, rot: number) => (
    <rect x={cx - 22} y={eyeY - 44 + dy} width={44} height={11} rx={5.5} fill={RC.hair} transform={`rotate(${rot} ${cx} ${eyeY - 39 + dy})`} />
  );
  const cfg: Record<RafaFace, {eyes: 'open' | 'wide' | 'half' | 'happy'; bl: [number, number]; br: [number, number]; mouth: string}> = {
    cansado: {eyes: 'half', bl: [4, -6], br: [4, 6], mouth: 'M138 262 Q160 270 182 262'},
    satisfeito: {eyes: 'open', bl: [0, -4], br: [0, 4], mouth: 'M134 258 Q160 280 186 258'},
    atento: {eyes: 'open', bl: [-6, 0], br: [-6, 0], mouth: 'M142 266 L178 266'},
    susto: {eyes: 'wide', bl: [-18, 10], br: [-18, -10], mouth: 'O'},
    preocupado: {eyes: 'open', bl: [-6, 14], br: [-6, -14], mouth: 'M136 270 Q148 260 160 268 Q172 276 184 266'},
    duvida: {eyes: 'open', bl: [2, 0], br: [-14, -10], mouth: 'M142 268 Q164 262 180 266'},
    alivio: {eyes: 'happy', bl: [-6, -6], br: [-6, 6], mouth: 'o'},
    sorriso: {eyes: 'happy', bl: [-6, -6], br: [-6, 6], mouth: 'SMILE'},
  };
  const c = cfg[face];
  return (
    <g>
      {brow(118, c.bl[0], c.bl[1])}
      {brow(202, c.br[0], c.br[1])}
      {eye(118, c.eyes)}
      {eye(202, c.eyes)}
      <path d="M158 210 Q150 236 160 240 Q170 240 166 232" fill="none" stroke={RC.skinSh} strokeWidth={6} strokeLinecap="round" />
      {c.mouth === 'O' ? <ellipse cx={160} cy={272} rx={15} ry={20} fill="#6B2A24" stroke={OUT} strokeWidth={5} />
        : c.mouth === 'o' ? <ellipse cx={160} cy={268} rx={9} ry={10} fill="#6B2A24" stroke={OUT} strokeWidth={5} />
          : c.mouth === 'SMILE' ? <path d="M128 254 Q160 300 192 254 Q160 266 128 254Z" fill="#6B2A24" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            : <path d={c.mouth} fill="none" stroke={OUT} strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};

export type RafaProps = {
  f: number; x: number; y: number; s?: number; face?: RafaFace; armL?: RArm; armR?: RArm; look?: [number, number];
  slump?: number; walk?: number; walking?: boolean; flip?: boolean; tilt?: number; breathe?: number; opacity?: number; bag?: boolean;
};
/** Rafa em pé; (x,y) = centro dos pés. Mesma roupa, mochila e rosto em todas as cenas. */
export const Rafa: React.FC<RafaProps> = ({f, x, y, s = 0.7, face = 'atento', armL = {a: 10}, armR = {a: -10}, look = [0, 0], slump = 0, walk = 0, walking = false, flip = false, tilt = 0, breathe = 0, opacity = 1, bag = true}) => {
  const breath = Math.sin(f / 14) * 0.012 + breathe * 0.05;
  const ph = walk * Math.PI * 2;
  const lift = (i: number) => (walking ? Math.max(0, Math.sin(ph + i * Math.PI)) * 26 : 0);
  const bounce = walking ? Math.abs(Math.sin(ph)) * 14 : 0;
  const sl = slump * 22;
  const headDrop = slump * 26;
  const cid = `rafaCap${Math.round(x)}_${Math.round(y)}`;
  const torsoArt = (
    <g>
      <rect x={136} y={280} width={48} height={60} fill={RC.skinSh} stroke={OUT} strokeWidth={6} />
      <path d="M62 360 Q60 322 110 318 L210 318 Q260 322 258 360 L264 600 Q262 640 220 640 L100 640 Q58 640 56 600 Z" fill={RC.jacket} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M128 318 L160 380 L192 318 Z" fill={RC.tee} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M160 380 L160 636" stroke={RC.jacketSh} strokeWidth={6} />
      <path d="M118 318 L150 392 M202 318 L170 392" stroke={RC.jacketSh} strokeWidth={6} strokeLinecap="round" />
      <rect x={80} y={520} width={50} height={8} rx={4} fill={RC.jacketSh} />
      <rect x={190} y={520} width={50} height={8} rx={4} fill={RC.jacketSh} />
      {bag && <g fill={RC.strap} stroke={OUT} strokeWidth={4}>
        <rect x={100} y={320} width={18} height={196} rx={6} />
        <rect x={202} y={320} width={18} height={196} rx={6} />
      </g>}
    </g>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity,
      transform: `scale(${s * (flip ? -1 : 1)}, ${s}) rotate(${tilt}deg)`, transformOrigin: '0 0'}}>
      <svg width={420} height={1000} viewBox="0 0 420 1000" style={{position: 'absolute', left: -210, top: -985, overflow: 'visible'}}>
        <defs><clipPath id={cid}><rect x={20} y={300} width={98} height={86} /><rect x={202} y={300} width={98} height={86} /></clipPath></defs>
        <ellipse cx={210} cy={985} rx={140} ry={26} fill="rgba(42,26,18,0.18)" />
        <g transform={`translate(50 ${50 - bounce})`}>
          {/* pernas */}
          {[[-1, 118], [1, 202]].map(([side, lx], i) => (
            <g key={i} transform={`translate(0 ${-lift(i)})`}>
              <rect x={lx - 38} y={620} width={76} height={270} rx={30} fill={RC.pants} stroke={OUT} strokeWidth={6} />
              <path d={`M${lx - 46} 930 Q${lx - 48} 880 ${lx - 10} 876 L${lx + 30} 876 Q${lx + 56} 884 ${lx + 50} 930 Z`} fill={RC.shoe} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
              <rect x={lx - 48} y={918} width={100} height={14} rx={7} fill={RC.sole} stroke={OUT} strokeWidth={5} />
            </g>
          ))}
          <g transform={`translate(160 600) scale(${1 - breath * 0.5} ${1 + breath}) translate(-160 -600) translate(0 ${sl})`}>
            {/* mochila atrás */}
            {bag && <g>
              <rect x={18} y={300} width={284} height={270} rx={26} fill={RC.bag} stroke={OUT} strokeWidth={6} />
              <rect x={18} y={300} width={284} height={46} rx={20} fill={RC.bagSh} stroke={OUT} strokeWidth={6} />
            </g>}
            {torsoArt}
            <g transform={`translate(0 ${-sl * 0.2})`}>
              <RafaArm side="L" arm={armL} />
              <RafaArm side="R" arm={armR} />
            </g>
            <g clipPath={`url(#${cid})`}>{torsoArt}</g>
            {/* cabeça */}
            <g transform={`translate(0 ${headDrop}) rotate(${Math.sin(f / 31) * 1.5} 160 300)`}>
              <ellipse cx={38} cy={200} rx={24} ry={32} fill={RC.skin} stroke={OUT} strokeWidth={6} />
              <ellipse cx={282} cy={200} rx={24} ry={32} fill={RC.skin} stroke={OUT} strokeWidth={6} />
              <path d="M40 170 Q40 60 160 58 Q280 60 280 170 L280 214 Q276 300 160 306 Q44 300 40 214 Z" fill={RC.skin} stroke={OUT} strokeWidth={6} />
              <path d="M38 178 Q30 70 160 52 Q292 70 282 178 Q272 132 246 118 Q190 96 150 104 Q86 112 54 142 Q44 156 38 178 Z" fill={RC.hair} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
              <path d="M70 120 Q100 80 150 78" fill="none" stroke="#4A3830" strokeWidth={6} strokeLinecap="round" />
              <RafaFaceG face={face} blink={blinking(f, 3)} look={look} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};

// =====================================================================
// MOTO (sem marca)
// =====================================================================
export const Moto: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip = false}) => (
  <svg width={600} height={420} viewBox="0 0 600 420" style={{position: 'absolute', left: x - 300 * s, top: y - 400 * s, width: 600 * s, height: 420 * s, transform: flip ? 'scaleX(-1)' : undefined}}>
    <ellipse cx={300} cy={398} rx={260} ry={18} fill="rgba(42,26,18,0.18)" />
    <g stroke={OUT} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <circle cx={130} cy={320} r={74} fill="#33353B" />
      <circle cx={130} cy={320} r={34} fill="#B9BEC6" />
      <circle cx={470} cy={320} r={74} fill="#33353B" />
      <circle cx={470} cy={320} r={34} fill="#B9BEC6" />
      <path d="M80 250 Q90 196 170 192 L330 196 Q372 200 392 238 L412 286 L250 300 Q170 302 140 268 Z" fill="#6C8EA4" />
      <path d="M150 192 Q170 160 240 160 L330 164 Q350 170 344 196 L160 196 Z" fill="#3A3A40" />
      <path d="M380 236 L430 110" fill="none" stroke={OUT} strokeWidth={12} />
      <path d="M380 236 L430 110" fill="none" stroke="#9AA3AD" strokeWidth={5} />
      <path d="M404 112 L468 102" fill="none" strokeWidth={12} />
      <path d="M430 110 Q470 120 470 170 L430 214 Q410 190 420 140 Z" fill="#6C8EA4" />
      <circle cx={458} cy={150} r={18} fill="#FFF3C4" />
      <path d="M430 230 L470 320" fill="none" stroke={OUT} strokeWidth={12} />
      <path d="M430 230 L470 320" fill="none" stroke="#9AA3AD" strokeWidth={5} />
      <path d="M60 290 L180 290 Q196 300 180 310 L70 310 Q54 300 60 290 Z" fill="#8F969F" />
      <path d="M60 236 L120 236 L120 260 L60 260 Z" fill="#C9973F" />
    </g>
  </svg>
);

// =====================================================================
// CENÁRIOS
// =====================================================================
export const Street: React.FC<{f: number; pan?: number; door?: number}> = ({f, pan = 0, door = 0}) => {
  const bld = [
    {x: -40, w: 300, h: 560, c: '#E8CDA9', win: '#9FC3D6'},
    {x: 270, w: 250, h: 700, c: '#C9D6B5', win: '#A8C9D8'},
    {x: 530, w: 280, h: 600, c: '#D8B7AC', win: '#A3C2D3'},
    {x: 820, w: 300, h: 760, c: '#BCCBD8', win: '#E6EEF2'},
  ];
  const base = 1360;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#9ED3EC, #DDF1F6 60%)'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <circle cx={860} cy={300} r={80} fill="#FFE7A0" opacity={0.9} />
        {[[150, 260, 1], [620, 180, 0.8], [960, 520, 0.7]].map(([cx, cy, k], i) => (
          <g key={i} transform={`translate(${((cx + f * 0.4 * k - pan * 0.2) % 1300) - 100} ${cy}) scale(${k})`} fill="#fff" opacity={0.95}>
            <ellipse cx={0} cy={0} rx={90} ry={36} /><ellipse cx={-50} cy={8} rx={60} ry={28} /><ellipse cx={50} cy={10} rx={64} ry={26} /><ellipse cx={10} cy={-24} rx={52} ry={34} />
          </g>
        ))}
        <g transform={`translate(${-pan * 0.5} 0)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
          {bld.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={base - b.h} width={b.w} height={b.h + 10} rx={18} fill={b.c} />
              {Array.from({length: Math.floor((b.h - 160) / 130)}).map((_, r) => [0, 1].map((cI) => (
                <rect key={`${r}-${cI}`} x={b.x + 40 + cI * (b.w / 2)} y={base - b.h + 50 + r * 130} width={b.w / 2 - 80} height={80} rx={10} fill={b.win} strokeWidth={4} />
              )))}
            </g>
          ))}
          {/* porta de entrega no prédio 3 */}
          <rect x={600} y={base - 210} width={140} height={210} rx={10} fill="#8C6A52" />
          <g transform={`translate(600 ${base - 210})`}>
            <rect x={0} y={0} width={140 * (1 - door * 0.7)} height={210} rx={10} fill="#A47E60" />
            <circle cx={140 * (1 - door * 0.7) - 22} cy={110} r={7} fill="#F2D27A" strokeWidth={3} />
          </g>
          <rect x={584} y={base - 230} width={172} height={24} rx={8} fill="#C9A98F" />
          {/* árvores */}
          {[[230, 1.0], [1000, 0.9]].map(([tx, k], i) => (
            <g key={i} transform={`translate(${tx} ${base}) scale(${k})`}>
              <rect x={-14} y={-140} width={28} height={140} fill="#8A6247" />
              <circle cx={0} cy={-190} r={86} fill="#86B77B" />
              <circle cx={-56} cy={-150} r={56} fill="#7AAD70" />
              <circle cx={56} cy={-150} r={56} fill="#7AAD70" />
            </g>
          ))}
        </g>
        <rect x={-10} y={base} width={W + 20} height={300} fill="#DCD2C2" stroke={OUT} strokeWidth={5} />
        {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${((i * 170 - pan * 0.9) % 1360 + 1360) % 1360 - 140} ${base} l-30 300`} stroke="#C4B9A7" strokeWidth={4} />)}
        <rect x={-10} y={base + 300} width={W + 20} height={24} fill="#B9AE9C" stroke={OUT} strokeWidth={5} />
        <rect x={-10} y={base + 324} width={W + 20} height={300} fill="#666B73" />
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={((i * 220 - pan) % 1540 + 1540) % 1540 - 220} y={base + 440} width={120} height={16} rx={8} fill="#F2F0EA" />)}
      </svg>
    </AbsoluteFill>
  );
};

export const Sunburst: React.FC<{f: number; c1?: string; c2?: string}> = ({f, c1 = '#F6E7BF', c2 = '#EFD79A'}) => {
  const n = 24;
  return (
    <AbsoluteFill style={{background: c1, overflow: 'hidden'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(540 1000) rotate(${f * 0.08})`}>
          {Array.from({length: n}).map((_, i) => {
            const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.5) / n) * Math.PI * 2, R = 2200;
            return <path key={i} d={`M0 0 L${Math.cos(a0) * R} ${Math.sin(a0) * R} L${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={c2} />;
          })}
        </g>
        <radialGradient id="vig" cx="50%" cy="52%" r="70%"><stop offset="60%" stopColor="rgba(0,0,0,0)" /><stop offset="100%" stopColor="rgba(80,50,20,0.25)" /></radialGradient>
        <rect width={W} height={H} fill="url(#vig)" />
        <rect x={0} y={1560} width={W} height={360} fill="rgba(120,80,40,0.10)" />
      </svg>
    </AbsoluteFill>
  );
};

// =====================================================================
// INTERFACE DIDÁTICA
// =====================================================================
/** Barra superior da cena (resumo curto). */
export const TopBar: React.FC<{f: number; at: number; text: React.ReactNode; color?: string; fg?: string; y?: number}> = ({f, at, text, color = C.navy, fg = '#fff', y = 250}) => {
  const p = pop(f, at, 13);
  return (
    <div style={{position: 'absolute', top: y, left: 0, width: W, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: color, color: fg, fontFamily: FONT, fontWeight: 900, fontSize: 50, padding: '16px 34px', borderRadius: 22,
        border: `6px solid ${OUT}`, boxShadow: `0 8px 0 ${OUT}`, transform: `scale(${p}) rotate(${(1 - p) * -3}deg)`, letterSpacing: 0.5, maxWidth: 900, textAlign: 'center', lineHeight: 1.1}}>
        {text}
      </div>
    </div>
  );
};

export const Hl: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.yellow, children}) => <span style={{color: c}}>{children}</span>;

/** Card com pop de mola. Centro em (x,y). */
export const Card: React.FC<{f: number; at: number; x: number; y: number; bg?: string; fg?: string; size?: number; w?: number; out?: number; children: React.ReactNode; rot?: number; pulse?: number}> =
  ({f, at, x, y, bg = '#fff', fg = OUT, size = 54, w, out, children, rot = 0, pulse}) => {
    const p = pop(f, at);
    const o = out !== undefined ? 1 - prog(f, out, out + 0.25) : 1;
    const pl = pulse !== undefined ? 1 + 0.08 * Math.sin(clamp((f - sec(pulse)) / 12) * Math.PI) : 1;
    if (f < sec(at)) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${Math.sin((f + x) / 18) * 4}px) scale(${p * o * pl}) rotate(${rot + Math.sin((f + y) / 41) * 0.6}deg)`, opacity: o}}>
        <div style={{background: bg, color: fg, fontFamily: FONT, fontWeight: 900, fontSize: size, padding: '18px 30px', borderRadius: 26,
          border: `6px solid ${OUT}`, boxShadow: `0 9px 0 ${OUT}`, whiteSpace: w ? 'normal' : 'nowrap', width: w, textAlign: 'center', lineHeight: 1.12}}>
          {children}
        </div>
      </div>
    );
  };

/** Selo ✓ ou ✗ desenhado. */
export const Mark: React.FC<{f: number; at: number; x: number; y: number; ok?: boolean; r?: number}> = ({f, at, x, y, ok = true, r = 60}) => {
  if (f < sec(at)) return null;
  const p = pop(f, at, 9), d = prog(f, at, at + 0.35);
  return (
    <svg width={r * 2 + 20} height={r * 2 + 20} style={{position: 'absolute', left: x - r - 10, top: y - r - 10, transform: `scale(${p})`}}>
      <circle cx={r + 10} cy={r + 10} r={r} fill={ok ? C.green : C.red} stroke={OUT} strokeWidth={7} />
      {ok ? <path d={`M${r * 0.5 + 10} ${r + 10} L${r * 0.85 + 10} ${r * 1.38 + 10} L${r * 1.55 + 10} ${r * 0.62 + 10}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - d)} />
        : <path d={`M${r * 0.6 + 10} ${r * 0.6 + 10} L${r * 1.4 + 10} ${r * 1.4 + 10} M${r * 1.4 + 10} ${r * 0.6 + 10} L${r * 0.6 + 10} ${r * 1.4 + 10}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeDasharray={240} strokeDashoffset={240 * (1 - d)} />}
    </svg>
  );
};

/** Ícones simples (sem marcas). */
export const Icon: React.FC<{k: 'gas' | 'pneu' | 'chave' | 'moto' | 'bike' | 'carro' | 'cal' | 'boleto' | 'play' | 'enviar' | 'moeda'; size?: number; c?: string}> = ({k, size = 90, c = OUT}) => {
  const sw = 7;
  const g: Record<string, React.ReactNode> = {
    gas: <g><rect x={20} y={18} width={44} height={66} rx={8} fill="#E8B04A" /><rect x={28} y={28} width={28} height={18} rx={4} fill="#fff" /><path d="M64 40 L78 50 L78 76 Q78 84 72 84" fill="none" /></g>,
    pneu: <g><circle cx={50} cy={50} r={38} fill="#3A3C42" /><circle cx={50} cy={50} r={17} fill="#C9CED6" /></g>,
    chave: <g><path d="M30 78 L60 48 M58 28 Q66 14 80 20 L70 30 L74 38 L82 40 L90 30 Q94 46 80 52 Q70 56 62 50" fill="#B8C0CA" /><path d="M30 78 L60 48" strokeWidth={14} /><path d="M30 78 L60 48" stroke="#B8C0CA" strokeWidth={6} /></g>,
    moto: <g><circle cx={24} cy={66} r={16} fill="#33353B" /><circle cx={78} cy={66} r={16} fill="#33353B" /><path d="M18 50 L60 48 L70 62 L40 64 Z" fill="#6C8EA4" /><path d="M64 50 L72 26 L84 24" fill="none" /></g>,
    bike: <g><circle cx={24} cy={64} r={18} fill="none" /><circle cx={78} cy={64} r={18} fill="none" /><path d="M24 64 L44 40 L68 40 L78 64 M44 40 L52 64 L68 40 M40 32 L52 32 M66 40 L64 28 L74 26" fill="none" /></g>,
    carro: <g><path d="M10 62 L14 46 Q18 38 30 36 L40 24 Q44 20 52 20 L70 20 Q78 20 82 28 L88 38 Q94 42 94 50 L94 62 Z" fill="#E07A5F" /><circle cx={28} cy={64} r={11} fill="#33353B" /><circle cx={76} cy={64} r={11} fill="#33353B" /><path d="M46 26 L68 26 L74 38 L42 38 Z" fill="#CFE6F2" strokeWidth={4} /></g>,
    cal: <g><rect x={12} y={18} width={76} height={70} rx={10} fill="#fff" /><rect x={12} y={18} width={76} height={20} rx={8} fill={C.red} /><path d="M30 10 L30 26 M70 10 L70 26" /></g>,
    boleto: <g><rect x={16} y={12} width={68} height={78} rx={8} fill="#fff" /><path d="M28 30 L72 30 M28 44 L60 44" strokeWidth={5} /><path d="M28 62 L28 80 M36 62 L36 80 M42 62 L42 80 M52 62 L52 80 M58 62 L58 80 M66 62 L66 80 M72 62 L72 80" strokeWidth={4} /></g>,
    play: <g><rect x={8} y={20} width={84} height={60} rx={12} fill="#fff" /><path d="M42 36 L64 50 L42 64 Z" fill={C.red} /></g>,
    enviar: <g><path d="M10 50 L90 14 L66 88 L48 60 Z" fill="#7CC4E8" /><path d="M48 60 L90 14" /></g>,
    moeda: <g><circle cx={50} cy={50} r={36} fill="#F2C94C" /><text x={50} y={64} fontSize={40} fontFamily={FONT} fontWeight={900} textAnchor="middle" fill={OUT} stroke="none">$</text></g>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
      <g stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">{g[k]}</g>
    </svg>
  );
};

/** Celular simples (sem logo de banco). Centro em (x,y). */
export const Phone: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; rot?: number}> = ({x, y, s = 1, children, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`}}>
    <div style={{width: 480, height: 820, background: '#2B2D35', borderRadius: 56, border: `7px solid ${OUT}`, boxShadow: `0 12px 0 ${OUT}`, padding: 22, boxSizing: 'border-box'}}>
      <div style={{width: '100%', height: '100%', background: '#F4F8FB', borderRadius: 38, overflow: 'hidden', position: 'relative', fontFamily: FONT}}>
        <div style={{position: 'absolute', top: 14, left: '50%', width: 90, height: 18, marginLeft: -45, borderRadius: 9, background: '#2B2D35'}} />
        {children}
      </div>
    </div>
  </div>
);

export const PixRow: React.FC<{f: number; at: number; v: string; i: number}> = ({f, at, v, i}) => {
  if (f < sec(at)) return null;
  const p = pop(f, at, 14);
  return (
    <div style={{position: 'absolute', left: 18, right: 18, top: 110 + i * 92, height: 80, background: '#fff', borderRadius: 18, border: '3px solid #D5DEE6',
      display: 'flex', alignItems: 'center', padding: '0 16px', gap: 12, transform: `translateX(${(1 - p) * 300}px)`, opacity: clamp(p * 2)}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: C.green, fontSize: 30}}>↓</div>
      <div style={{flex: 1, fontWeight: 800, fontSize: 22, color: '#5B6470', whiteSpace: 'nowrap'}}>Pix recebido</div>
      <div style={{fontWeight: 900, fontSize: 28, color: C.green, whiteSpace: 'nowrap'}}>{v}</div>
    </div>
  );
};

// ---------- gráfico de limite (barra anual × linha dos R$ 55 mil) ----------
export type Seg = {v: number; color: string; label?: React.ReactNode; icon?: React.ReactNode};
export const LimitChart: React.FC<{
  f: number; x: number; y: number; w: number; h: number; max: number; limit?: number; lineAt?: number;
  bars: {v: number; color: string; label?: React.ReactNode; segs?: Seg[]; ghost?: boolean; dx?: number; bw?: number}[];
  appear?: number; limitLabel?: boolean;
}> = ({f, x, y, w, h, max, limit = 55000, lineAt = 0, bars, appear = 1, limitLabel = true}) => {
  const ly = y - (limit / max) * h;
  const lp = prog(f, lineAt, lineAt + 0.5);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: appear}}>
      {/* chão */}
      <div style={{position: 'absolute', left: x - 20, top: y, width: w + 40, height: 10, background: OUT, borderRadius: 5}} />
      {bars.map((b, i) => {
        const bw = b.bw ?? 190;
        const bx = x + (b.dx ?? 0);
        const bh = (b.v / max) * h;
        return (
          <div key={i} style={{position: 'absolute', left: bx, top: y - bh, width: bw, height: bh}}>
            {b.segs ? b.segs.map((sg, j) => {
              const before = b.segs!.slice(0, j).reduce((a, q) => a + q.v, 0);
              const sh = (sg.v / max) * h, st = bh - ((before + sg.v) / max) * h;
              return (
                <div key={j} style={{position: 'absolute', left: 0, top: st, width: bw, height: sh, background: sg.color, border: `6px solid ${OUT}`, boxSizing: 'border-box',
                  borderRadius: j === b.segs!.length - 1 ? '18px 18px 0 0' : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8}}>
                  {sg.icon}{sg.label && <span style={{fontFamily: FONT, fontWeight: 900, fontSize: 28, color: OUT}}>{sg.label}</span>}
                </div>
              );
            }) : (
              <div style={{position: 'absolute', inset: 0, background: b.ghost ? 'rgba(255,255,255,0.35)' : b.color, border: `6px ${b.ghost ? 'dashed' : 'solid'} ${OUT}`, borderRadius: '18px 18px 0 0', boxSizing: 'border-box'}} />
            )}
            {b.label && <div style={{position: 'absolute', bottom: bh + 14, left: -80, width: bw + 160, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 38, lineHeight: 1.1, color: OUT,
              textShadow: '0 0 6px #fff, 0 0 12px #fff'}}>{b.label}</div>}
          </div>
        );
      })}
      {/* linha do limite */}
      <div style={{position: 'absolute', left: x - 30, top: ly - 5, width: (w + 60) * lp, height: 10, background: `repeating-linear-gradient(90deg, ${C.yellowDeep} 0 34px, transparent 34px 50px)`}} />
      {limitLabel && lp > 0.5 && (
        <div style={{position: 'absolute', left: x + w + 34, top: ly + 14, translate: '-100% 0', background: C.yellow, border: `5px solid ${OUT}`, borderRadius: 14, padding: '4px 12px',
          fontFamily: FONT, fontWeight: 900, fontSize: 26, lineHeight: 1.05, color: OUT, textAlign: 'center', whiteSpace: 'nowrap', transform: `scale(${pop(f, lineAt + 0.2)})`, transformOrigin: '100% 0'}}>LIMITE<br />R$ 55 MIL</div>
      )}
    </div>
  );
};

// ---------- legenda (2–3 palavras, contorno forte) ----------
export type CapChunk = {s: number; e: number; words: {t: string; s: number}[]};
const KEY = /R\$|%|2027|2028|MEI|CNPJ|verdade|mentira|nanoempreendedor|Calma|Bento|medo|pegadinhas|gasolina|pneu|manutenção|rodar|fora|abaixo|alívio|respirou/i;
export const Captions: React.FC<{f: number; chunks: CapChunk[]; y?: number; hide?: (t: number) => boolean}> = ({f, chunks, y = 1395, hide}) => {
  const t = f / FPS;
  const c = chunks.find((k) => t >= k.s && t < k.e);
  if (!c || (hide && hide(t))) return null;
  const p = spring({frame: f - Math.round(c.s * FPS), fps: FPS, config: {damping: 14, stiffness: 260, mass: 0.5}});
  return (
    <div style={{position: 'absolute', top: y, left: 60, width: W - 200, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${0.85 + 0.15 * p})`}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 74, lineHeight: 1, whiteSpace: 'nowrap', textAlign: 'center', letterSpacing: 0.5,
        WebkitTextStroke: `16px ${OUT}`, paintOrder: 'stroke fill', color: '#fff', textTransform: 'uppercase'}}>
        {c.words.map((w, i) => (
          <span key={i} style={{color: KEY.test(w.t) ? C.yellow : '#fff', opacity: t >= w.s - 0.08 ? 1 : 0.0}}>{w.t}{i < c.words.length - 1 ? ' ' : ''}</span>
        ))}
      </div>
    </div>
  );
};

/** Cabeçalho fixo do canal (segunda metade). */
export const Header: React.FC<{f: number; at: number}> = ({f, at}) => {
  if (f < sec(at)) return null;
  const p = pop(f, at, 14);
  return (
    <div style={{position: 'absolute', top: 168, left: 0, width: W, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - p) * -40}px)`, opacity: clamp(p)}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 30, color: '#fff', background: C.red, padding: '6px 20px', borderRadius: 12, border: `4px solid ${OUT}`, letterSpacing: 3}}>BENTO CONTAÊ</div>
    </div>
  );
};

export const useDims = () => useVideoConfig();
