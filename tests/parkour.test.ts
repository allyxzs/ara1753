import { test } from "node:test";
import assert from "node:assert/strict";
import { build, clock, demoInput, parseInput } from "../src/parkour.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo route math", () => {
  const r = build(demoInput());
  assert.ok(Math.abs(r.difficulty - 52.4) < 1e-9);
  assert.equal(clock(r.estTimeSec), "1:51");
  assert.equal(r.safety, 80);
  assert.ok(Math.abs(r.density - 14 / 12) < 1e-9);
  assert.equal(r.verdict, "caution"); // 4/5 checks
  assert.equal(r.moves.length, 6);
  assert.equal(r.heights.length, 8);
});
test("verdicts", () => {
  const ready = build({ distance_m: 80, obstacles: 8, max_height_m: 1.5, level: 2, safety_checks: 5 });
  assert.equal(ready.verdict, "ready");
  const stop = build({ distance_m: 80, obstacles: 8, max_height_m: 1.5, level: 2, safety_checks: 1 });
  assert.equal(stop.verdict, "stop");
  const high = build({ distance_m: 80, obstacles: 8, max_height_m: 3.4, level: 1, safety_checks: 5 });
  assert.equal(high.verdict, "caution");
  assert.ok(high.safety < 100);
});
test("parse example and grafico", () => {
  const inp = parseInput('{"distance_m":120,"obstacles":14,"max_height_m":2.2,"level":2,"safety_checks":4}');
  assert.equal(build(inp).verdict, "caution");
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#f472b6"));
});
