import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keys(lang: string): Set<string> {
  const seg = PAGE.slice(PAGE.indexOf("const I18N = "));
  const rest = seg.slice(seg.indexOf(`"${lang}":`));
  const ends = [rest.indexOf("},"), rest.indexOf("};")].filter((i) => i >= 0);
  const part = rest.slice(0, Math.min(...ends));
  const toks = part.split('"');
  const out = new Set<string>();
  for (let i = 0; i + 1 < toks.length; i++)
    if (toks[i + 1].startsWith(":")) out.add(toks[i]);
  out.delete(lang);
  return out;
}
test("trilingual UI and READMEs", () => {
  const en = keys("en"), pt = keys("pt"), es = keys("es");
  assert.ok(en.size >= 30);
  assert.deepEqual([...en].sort(), [...pt].sort());
  assert.deepEqual([...en].sort(), [...es].sort());
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"])
    assert.ok(PAGE.includes(needle), needle);
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md"), f);
  }
});
