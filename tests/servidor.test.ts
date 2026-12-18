import { test } from "node:test";
import assert from "node:assert/strict";
import { handle, healthJson } from "../src/servidor.ts";

test("health and routes", () => {
  assert.equal(healthJson(), '{"ok":true,"agente":"ara1753","porta":17530}');
  assert.equal(handle("GET", "/", "")[0], 200);
  assert.equal(handle("GET", "/api/health", "")[0], 200);
  const demo = handle("GET", "/api/demo", "");
  assert.equal(demo[0], 200);
  assert.ok(demo[2].includes('"items"'));
  assert.equal(handle("POST", "/api/plan", '{"distance_m": 120, "obstacles": 14, "max_height_m": 2.2, "level": 2, "safety_checks": 4}')[0], 200);
  assert.equal(handle("GET", "/nope", "")[0], 404);
});
