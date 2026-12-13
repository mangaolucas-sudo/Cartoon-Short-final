/* Câmera viva (só na camada da CENA: cenário + personagens).
   - troca de plano a cada 1–2 s (aberto / médio / close), sempre centrada no rosto
   - "punch-in" no rosto em sustos (até ~1,35x)
   - respiração lenta (aproxima/afasta) e deslize lateral contínuo
   Legenda, pílula, títulos e cartões ficam FORA desta camada (sem zoom). */
const ease = (k: number) => (k < 0 ? 0 : k > 1 ? 1 : k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

export type Shot = {at: number; z: number};
export const camera = (f: number, shots: Shot[], punches: number[], face: {x: number; y: number}, maxZ = 1.3) => {
  const t = f / 30;
  let z = 1;
  for (const s of shots) if (Math.round(s.at * 30) <= f) z = s.z;
  z = Math.min(z, maxZ);
  // punch-in: sobe em 4 quadros, segura, volta em 10
  let zp = 1;
  for (const p of punches) {
    const a = Math.round(p * 30);
    if (f >= a && f < a + 44) {
      const up = ease((f - a) / 4), down = 1 - ease((f - a - 30) / 14);
      zp = Math.max(zp, 1 + (Math.min(maxZ + 0.08, 1.38) - 1) * Math.min(up, down));
    }
  }
  const breathe = 1 + 0.022 * (0.5 + 0.5 * Math.sin(t * 0.55));
  const zz = Math.max(z, zp) * breathe;
  const dx = Math.sin(t * 0.45) * 10;
  return {transform: `translate(${dx}px, 0px) scale(${zz})`, transformOrigin: `${face.x}px ${face.y}px`, z: zz};
};
/* flash curto em cada troca de plano */
export const cutFlash = (f: number, shots: Shot[]) => {
  for (const s of shots) { const a = Math.round(s.at * 30); if (f >= a && f < a + 3) return 0.22 * (1 - (f - a) / 3); }
  return 0;
};
