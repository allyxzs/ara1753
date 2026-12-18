import { createServer } from "node:http";
import { build, demoJson, parseInput, reportJson } from "./parkour.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 17530;
export function healthJson(): string {
  return "{\"ok\":true,\"agente\":\"ara1753\",\"porta\":17530}";
}
export function handle(method: string, path: string, body: string): [number, string, string] {
  if (method === "GET" && path === "/") return [200, "text/html; charset=utf-8", PAGE];
  if (method === "GET" && path === "/api/health") return [200, "application/json", healthJson()];
  if (method === "GET" && path === "/api/demo") return [200, "application/json", demoJson()];
  if (method === "POST" && path === "/api/plan")
    return [200, "application/json", reportJson(build(parseInput(body)))];
  return [404, "application/json", "{\"error\":\"not found\"}"];
}
export function serve(): void {
  createServer((req, res) => {
    let body = "";
    req.on("data", (c) => { body += c; });
    req.on("end", () => {
      const [code, ctype, payload] = handle(req.method ?? "GET",
        (req.url ?? "/").split("?")[0], body);
      res.writeHead(code, { "Content-Type": ctype });
      res.end(payload);
    });
  }).listen(PORT, "127.0.0.1", () =>
    console.log("ARA 1753 Parkour Movement Planner at http://127.0.0.1:17530"));
}
