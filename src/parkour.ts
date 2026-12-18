// Parkour route core: difficulty, flow-time estimate and a safety score
// from five concrete checks, with a stop/caution/ready verdict.
// Deterministic, zero dependencies.
export interface Input {
  distance_m: number; obstacles: number; max_height_m: number;
  level: number; safety_checks: number;
}
export interface Move { k: string; detail: string }
export interface Report {
  difficulty: number; estTimeSec: number; safety: number; density: number;
  spacing: number; heightCap: number; checks: number; verdict: string;
  heights: number[]; moves: Move[];
}
const LADDER: Array<[string, number]> = [
  ["vault", 1], ["precision", 1], ["roll", 1],
  ["tic_tac", 2], ["wall_run", 2], ["cat_leap", 3],
];
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export function clock(sec: number): string {
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
export function build(inp: Input): Report {
  const distance = clamp(inp.distance_m, 10, 5000);
  const obstacles = Math.round(clamp(inp.obstacles, 1, 200));
  const maxHeight = clamp(inp.max_height_m, 0, 6);
  const level = Math.round(clamp(inp.level, 1, 3));
  const checks = Math.round(clamp(inp.safety_checks, 0, 5));
  const difficulty = clamp(
    obstacles * 2 + maxHeight * 12 + distance / 20 - level * 4, 0, 100);
  const estTimeSec = distance / 2.2 + obstacles * 4;
  const safety = clamp(checks / 5 * 100 - Math.max(0, maxHeight - 2.5) * 20, 0, 100);
  const heightCap = 1.2 + level * 0.7;
  const verdict = checks < 3 || safety < 60 ? "stop"
    : (maxHeight > heightCap || checks < 5) ? "caution" : "ready";
  // Deterministic height profile across the obstacle line.
  const heights = Array.from({ length: 8 }, (_, i) =>
    Math.round(maxHeight * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7))) * 10) / 10);
  const moves = LADDER.map(([k, tier]) => ({
    k, detail: `L${tier}${tier <= level ? " ✓" : " ·"}`,
  }));
  return {
    difficulty, estTimeSec, safety,
    density: obstacles / distance * 10,
    spacing: distance / obstacles, heightCap, checks, verdict, heights, moves,
  };
}
export function demoInput(): Input {
  return { distance_m: 120, obstacles: 14, max_height_m: 2.2, level: 2, safety_checks: 4 };
}
export function parseInput(text: string): Input {
  const d = demoInput();
  try {
    const o = JSON.parse(text) as Partial<Input>;
    return {
      distance_m: o.distance_m ?? d.distance_m,
      obstacles: o.obstacles ?? d.obstacles,
      max_height_m: o.max_height_m ?? d.max_height_m,
      level: o.level ?? d.level,
      safety_checks: o.safety_checks ?? d.safety_checks,
    };
  } catch { return d; }
}
export function reportJson(r: Report): string {
  return JSON.stringify({
    metrics: [
      { k: "difficulty", v: r.difficulty.toFixed(0) },
      { k: "est_time", v: clock(r.estTimeSec) },
      { k: "safety", v: r.safety.toFixed(0) },
      { k: "density", v: r.density.toFixed(2) },
    ],
    rows: [
      { k: "spacing", v: `${r.spacing.toFixed(1)} m` },
      { k: "height_cap", v: `${r.heightCap.toFixed(1)} m` },
      { k: "checks", v: `${r.checks}/5` },
      { k: "verdict", v: `@rec_${r.verdict}` },
    ],
    hero: { values: r.heights },
    items: r.moves,
  });
}
export function demoJson(): string { return reportJson(build(demoInput())); }
export function printReport(r: Report): void {
  for (const m of r.moves) console.log(`${m.k.padEnd(10)} ${m.detail}`);
  console.log(`difficulty ${r.difficulty.toFixed(0)}/100 | flow time ${clock(r.estTimeSec)} | safety ${r.safety.toFixed(0)}/100 | density ${r.density.toFixed(2)}/10m`);
  console.log(`spacing ${r.spacing.toFixed(1)} m | height cap ${r.heightCap.toFixed(1)} m | checks ${r.checks}/5 | verdict: ${r.verdict}`);
}
