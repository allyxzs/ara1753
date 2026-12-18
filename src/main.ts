import { readFileSync } from "node:fs";
import { build, demoInput, parseInput, printReport } from "./parkour.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
switch (args[0]) {
  case "--version": case "version": console.log("ara1753 1.0.0"); break;
  case "demo": printReport(build(demoInput())); break;
  case "plan": {
    if (!args[1]) { console.error("usage: ara1753 plan <file.json>"); process.exit(1); }
    printReport(build(parseInput(readFileSync(args[1], "utf-8"))));
    break;
  }
  case "grafico": process.stdout.write(graficoSvg()); break;
  case "serve": serve(); break;
  default:
    console.error("usage: ara1753 <demo|plan <file.json>|grafico|serve|--version>");
    process.exit(1);
}
