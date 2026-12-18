import { build, clock, demoInput } from "./parkour.ts";
// Deterministic urban-obstacle-line chart of the demo route.
export function graficoSvg(): string {
  const r = build(demoInput());
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 450"><rect width="760" height="450" rx="24" fill="#1a0714"/><text x="36" y="52" font-family="sans-serif" font-size="26" font-weight="700" fill="#fdf2f8">ARA 1753 — Urban obstacle line</text>`;
  s += `<text x="36" y="84" font-family="sans-serif" font-size="16" fill="#e3a8c8">difficulty ${r.difficulty.toFixed(0)}/100 · flow ${clock(r.estTimeSec)} · safety ${r.safety.toFixed(0)}/100 · verdict ${r.verdict}</text>`;
  r.heights.forEach((h, i) => {
    const bw = 760 / r.heights.length, bh = 40 + h * 90;
    s += `<rect x="${(i * bw + 8).toFixed(0)}" y="${(400 - bh).toFixed(0)}" width="${(bw - 16).toFixed(0)}" height="${bh.toFixed(0)}" rx="8" fill="#f472b6" opacity="${(0.3 + 0.08 * i).toFixed(2)}"/><text x="${(i * bw + bw / 2).toFixed(0)}" y="${(390 - bh).toFixed(0)}" font-family="sans-serif" font-size="13" font-weight="700" fill="#fdf2f8" text-anchor="middle">${h.toFixed(1)} m</text>`;
  });
  s += `<path d="M20 330 Q190 150 380 240 T740 180" fill="none" stroke="#fdf2f8" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/></svg>\n`;
  return s;
}
