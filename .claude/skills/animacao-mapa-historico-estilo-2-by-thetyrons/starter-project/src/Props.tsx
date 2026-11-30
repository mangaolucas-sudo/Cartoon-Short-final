import React from "react";
import { staticFile } from "remotion";
import { SERIF } from "./fonts";
import type { PropIcon } from "./types";

const INK = "#161616";

// All icons are drawn around (0,0) with their base at y=0, about 120px tall at size 1.
export const Icon: React.FC<{ icon: PropIcon; frame: number }> = ({ icon, frame }) => {
  switch (icon) {
    case "city":
    case "capital":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-58} y={-56} width={36} height={56} fill="#e9dcc0" />
          <path d="M -62 -56 L -40 -80 L -18 -56 Z" fill="#b5523b" />
          <rect x={-18} y={-92} width={40} height={92} fill="#f2e6cc" />
          <path d="M -22 -92 L 2 -122 L 26 -92 Z" fill="#b5523b" />
          <rect x={24} y={-62} width={36} height={62} fill="#e9dcc0" />
          <path d="M 20 -62 L 42 -86 L 64 -62 Z" fill="#b5523b" />
          <rect x={-6} y={-60} width={14} height={20} fill="#3a6aa8" strokeWidth={2} />
          {icon === "capital" && <path d="M 2 -122 L 2 -150 L 26 -142 L 2 -134" fill="#F2C230" />}
        </g>
      );
    case "castle":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round" fill="#c7c0b2">
          <path d="M -70 0 L -70 -70 L -56 -70 L -56 -60 L -42 -60 L -42 -70 L -28 -70 L -28 -50 L 28 -50 L 28 -70 L 42 -70 L 42 -60 L 56 -60 L 56 -70 L 70 -70 L 70 0 Z" />
          <rect x={-22} y={-110} width={44} height={60} />
          <path d="M -14 0 L -14 -26 Q 0 -42 14 -26 L 14 0 Z" fill="#5b3a1e" />
          <path d="M 0 -110 L 0 -140 L 26 -132 L 0 -124" fill="#c62828" />
        </g>
      );
    case "battle":
    case "fire":
    case "bomb": {
      const s = 1 + Math.sin(frame * 0.6) * 0.06;
      return (
        <g transform={`scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0 -120 L 18 -78 L 60 -96 L 40 -56 L 78 -40 L 34 -26 L 44 0 L 0 -18 L -44 0 L -34 -26 L -78 -40 L -40 -56 L -60 -96 L -18 -78 Z" fill="#ff9f1c" />
          <path d="M 0 -84 L 10 -60 L 34 -66 L 22 -44 L 40 -34 L 14 -28 L 0 -16 L -14 -28 L -40 -34 L -22 -44 L -34 -66 L -10 -60 Z" fill="#ffe14d" strokeWidth={2} />
          {icon === "battle" && (
            <g transform="translate(0 -56)" strokeWidth={5}>
              <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke="#e6ebf0" strokeWidth={9} />
              <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke={INK} strokeWidth={3} />
            </g>
          )}
        </g>
      );
    }
    case "skull":
      return (
        <g stroke={INK} strokeWidth={4}>
          <path d="M -40 -50 Q -40 -110 0 -110 Q 40 -110 40 -50 Q 40 -30 24 -26 L 24 -6 L -24 -6 L -24 -26 Q -40 -30 -40 -50 Z" fill="#f4f1e8" />
          <circle cx={-15} cy={-60} r={11} fill={INK} />
          <circle cx={15} cy={-60} r={11} fill={INK} />
          <path d="M -10 -24 L -10 -6 M 0 -24 L 0 -6 M 10 -24 L 10 -6" strokeWidth={3} />
        </g>
      );
    case "coins":
    case "gold":
      return (
        <g stroke={INK} strokeWidth={4}>
          {[[-40, 0], [0, 0], [40, 0], [-20, -22], [20, -22], [0, -44]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y - 8} rx={26} ry={12} fill="#c9971f" />
              <ellipse cx={x} cy={y - 16} rx={26} ry={12} fill="#F2C230" />
            </g>
          ))}
          <path d="M -10 -86 L -4 -74 L 8 -72 L -2 -64 L 2 -52 L -10 -60 L -22 -52 L -18 -64 L -28 -72 L -16 -74 Z" fill="#fff8c4" strokeWidth={2} />
        </g>
      );
    case "moneybag":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -48 0 Q -62 -70 -18 -88 L -26 -110 L 26 -110 L 18 -88 Q 62 -70 48 0 Z" fill="#c9a25a" />
          <text y={-24} textAnchor="middle" fontSize={54} fontWeight={900} fill="#2d6a1f" stroke="none" fontFamily="sans-serif">$</text>
        </g>
      );
    case "crown":
      return <path d="M -54 0 L -58 -74 L -26 -42 L 0 -92 L 26 -42 L 58 -74 L 54 0 Z" fill="#F2C230" stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
    case "cannon":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-70} y={-62} width={110} height={30} rx={14} fill="#3b3b3b" transform="rotate(-14 -20 -46)" />
          <circle cx={-6} cy={-20} r={20} fill="#7a5230" />
          <circle cx={-6} cy={-20} r={6} fill={INK} />
        </g>
      );
    case "tent":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -70 0 L 0 -100 L 70 0 Z" fill="#e9dcc0" />
          <path d="M -16 0 L 0 -40 L 16 0 Z" fill="#5b3a1e" />
          <path d="M 0 -100 L 0 -126 L 22 -118 L 0 -110" fill="#c62828" />
        </g>
      );
    case "ship":
      return <Ship sail="#f4ead0" frame={frame} />;
    case "scroll":
    case "treaty":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-44} y={-110} width={88} height={104} rx={6} fill="#f4ead0" />
          <path d="M -30 -88 L 30 -88 M -30 -70 L 26 -70 M -30 -52 L 20 -52" strokeOpacity={0.5} strokeWidth={4} />
          {icon === "treaty" && <circle cx={22} cy={-26} r={14} fill="#c62828" />}
        </g>
      );
    case "church":
    case "mosque":
      return icon === "church" ? (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-40} y={-70} width={80} height={70} fill="#efe3c8" />
          <path d="M -46 -70 L 0 -104 L 46 -70 Z" fill="#9b4a35" />
          <rect x={-6} y={-140} width={12} height={40} fill={INK} />
          <rect x={-18} y={-128} width={36} height={10} fill={INK} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-46} y={-60} width={92} height={60} fill="#efe3c8" />
          <path d="M -32 -60 Q -32 -112 0 -116 Q 32 -112 32 -60 Z" fill="#3a8a6a" />
          <rect x={52} y={-130} width={14} height={130} fill="#efe3c8" />
        </g>
      );
    case "pyramid":
      return <path d="M -80 0 L 0 -110 L 80 0 Z" fill="#d9b36c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    case "tree":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-8} y={-40} width={16} height={40} fill="#6b4423" />
          <circle cx={0} cy={-70} r={40} fill="#4f8a2b" />
        </g>
      );
    case "mountain":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -90 0 L -20 -110 L 50 0 Z" fill="#8f7d62" />
          <path d="M -20 -110 L -40 -78 L -20 -86 L 0 -78 Z" fill="#fff" />
        </g>
      );
    case "wheat":
      return (
        <g stroke={INK} strokeWidth={3} fill="#e8b84a">
          {[-24, 0, 24].map((x) => (
            <g key={x}>
              <path d={`M ${x} 0 L ${x} -90`} />
              {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x} cy={-90 + k * 16} rx={9} ry={7} />)}
            </g>
          ))}
        </g>
      );
    case "barrel":
    case "sugar":
      return icon === "barrel" ? (
        <g stroke={INK} strokeWidth={4}>
          <path d="M -36 0 Q -46 -50 -36 -100 L 36 -100 Q 46 -50 36 0 Z" fill="#9a6a3a" />
          <path d="M -42 -30 L 42 -30 M -42 -70 L 42 -70" strokeWidth={6} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={3} fill="#fbfbf6">
          <rect x={-50} y={-40} width={40} height={40} />
          <rect x={-10} y={-40} width={40} height={40} />
          <rect x={-30} y={-80} width={40} height={40} />
        </g>
      );
    case "check":
      return (
        <g>
          <circle cx={0} cy={-60} r={56} fill="#3aa64a" stroke={INK} strokeWidth={5} />
          <path d="M -26 -60 L -6 -38 L 30 -82" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "cross":
      return (
        <g>
          <circle cx={0} cy={-60} r={56} fill="#d43a3a" stroke={INK} strokeWidth={5} />
          <path d="M -24 -84 L 24 -36 M 24 -84 L -24 -36" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    case "question":
    case "exclaim":
      return (
        <text y={-6} textAnchor="middle" fontSize={130} fontWeight={900} fontFamily={SERIF} fill="#FFE14D" stroke={INK} strokeWidth={8} paintOrder="stroke">
          {icon === "question" ? "?" : "!"}
        </text>
      );
    case "sword":
      return (
        <g transform="rotate(30)">
          <path d="M -6 -10 L -5 -120 L 0 -136 L 5 -120 L 6 -10 Z" fill="#dfe6ee" stroke={INK} strokeWidth={4} />
          <rect x={-24} y={-14} width={48} height={10} rx={3} fill="#d4a72c" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "plague":
      return (
        <g stroke={INK} strokeWidth={3}>
          {[[-30, -40], [20, -70], [30, -20], [-10, -90]].map(([x, y], i) => (
            <circle key={i} cx={x + Math.sin(frame * 0.2 + i) * 4} cy={y} r={18 - i * 2} fill="#8bc34a" />
          ))}
        </g>
      );
    default:
      return null;
  }
};

export const Ship: React.FC<{ sail?: string; flag?: string; frame: number }> = ({ sail = "#f4ead0", flag, frame }) => {
  const rock = Math.sin(frame * 0.18) * 3;
  return (
    <g transform={`rotate(${rock})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d="M -70 -30 L 70 -30 L 52 0 L -54 0 Z" fill="#7a4e2a" />
      <path d="M -60 -30 L 60 -30" strokeWidth={6} stroke="#4a2e16" />
      <rect x={-4} y={-140} width={8} height={110} fill="#5b3a1e" />
      <path d="M -40 -128 Q -6 -100 -40 -44 L 40 -44 Q 8 -100 40 -128 Z" fill={sail} />
      {flag && <image href={staticFile(`flags/${flag}.svg`)} x={-30} y={-116} width={60} height={45} preserveAspectRatio="none" opacity={0.92} />}
      <path d="M 4 -140 L 34 -132 L 4 -124" fill="#c62828" />
    </g>
  );
};

// Quadratic curve helpers
export const qPoint = (a: number[], c: number[], b: number[], t: number): [number, number] => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];
export const qTangent = (a: number[], c: number[], b: number[], t: number) => {
  const x = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
  const y = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
  return Math.atan2(y, x);
};
export const autoControl = (a: number[], b: number[], bend = 0.22): [number, number] => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  return [mx - dy * bend, my + dx * bend];
};

/** Classic war-map attack arrow: tapered body in the attacker's colour, black outline, grows along its path. */
export const AttackArrow: React.FC<{ a: number[]; c: number[]; b: number[]; p: number; color: string; width?: number }> = ({ a, c, b, p, color, width = 34 }) => {
  if (p <= 0.001) return null;
  const N = 40;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  const tEnd = Math.max(0.02, p) * 0.94;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tEnd;
    const [x, y] = qPoint(a, c, b, t);
    const ang = qTangent(a, c, b, t);
    const w = width * (0.35 + 0.65 * (i / N)) * 0.5;
    left.push([x + Math.cos(ang - Math.PI / 2) * w, y + Math.sin(ang - Math.PI / 2) * w]);
    right.push([x + Math.cos(ang + Math.PI / 2) * w, y + Math.sin(ang + Math.PI / 2) * w]);
  }
  const tip = qPoint(a, c, b, Math.min(1, tEnd + 0.06 * Math.max(p, 0.3)));
  const [ex, ey] = qPoint(a, c, b, tEnd);
  const ang = qTangent(a, c, b, tEnd);
  const hw = width * 1.05;
  const h1: [number, number] = [ex + Math.cos(ang - Math.PI / 2) * hw, ey + Math.sin(ang - Math.PI / 2) * hw];
  const h2: [number, number] = [ex + Math.cos(ang + Math.PI / 2) * hw, ey + Math.sin(ang + Math.PI / 2) * hw];
  const tipFar: [number, number] = [ex + Math.cos(ang) * width * 1.5, ey + Math.sin(ang) * width * 1.5];
  void tip;
  const pts = [...left, h1, tipFar, h2, ...right.reverse()];
  return (
    <g>
      <path d={"M " + pts.map((q) => q.join(" ")).join(" L ") + " Z"} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={"M " + left.slice(2, -2).map((q) => q.join(" ")).join(" L ")} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} />
    </g>
  );
};

export const Bubble: React.FC<{ text: string; style?: "cloud" | "speech" | "badge"; s: number }> = ({ text, style = "speech", s }) => {
  const fs = 44;
  const w = Math.max(160, text.length * fs * 0.66 + 64);
  const h = fs + 44;
  const fill = style === "badge" ? "#1f3f9a" : "#fffdf5";
  const color = style === "badge" ? "#fff" : INK;
  return (
    <g transform={`scale(${s})`}>
      {style === "cloud" ? (
        <g fill={fill} stroke={INK} strokeWidth={5}>
          <circle cx={-14} cy={32} r={10} />
          <circle cx={-26} cy={56} r={6} />
        </g>
      ) : style === "speech" ? (
        <path d="M -18 4 L 0 40 L 18 4 Z" fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : null}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={style === "cloud" ? h / 2 : 22} fill={fill} stroke={style === "badge" ? "#F2C230" : INK} strokeWidth={5} />
      {style === "speech" && <path d="M -15 2 L 15 2" stroke={fill} strokeWidth={8} />}
      <text y={-h / 2 + fs * 0.36} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={fs} fill={color}>
        {text}
      </text>
    </g>
  );
};
