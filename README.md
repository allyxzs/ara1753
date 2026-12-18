[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 1753 — Parkour Movement Planner

![logo](assets/logo.svg)

**Flow the line — after the checks.** Route difficulty, flow time and safety checks along the urban line — local and private.

## What it does

- Difficulty and flow-time estimates from distance, obstacles and height
- A safety score from five concrete checks, with a stop/caution/ready verdict
- A movement ladder ordered by the level each move demands

## Demo

```console
$ ./bin/ara1753 demo
vault      L1 ✓
precision  L1 ✓
roll       L1 ✓
tic_tac    L2 ✓
wall_run   L2 ✓
cat_leap   L3 ·
difficulty 52/100 | flow time 1:51 | safety 80/100 | density 1.17/10m
spacing 8.6 m | height cap 2.6 m | checks 4/5 | verdict: caution
```

![Screenshot](assets/print.png)

## Chart

![Chart](assets/grafico.svg)

## How to run

Zero dependencies (TypeScript standard library only). The server binds only to `127.0.0.1:17530`.

```console
./bin/ara1753 demo
./bin/ara1753 plan exemplo/route.json
./bin/ara1753 grafico assets/grafico.svg
./bin/ara1753 serve   # http://127.0.0.1:17530
make check
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1753","porta":17530}` · `GET /api/demo` · `POST /api/plan` with the example JSON shape.

## Tests

`make check` runs the test suite (core math, API, trilingual UI dictionaries and READMEs), regenerates the chart and diffs it byte for byte, and runs the demo plus the example file.

## Privacy

Local and private: no network calls, no CDN, no telemetry. Your inputs never leave this machine; the language preference is kept in `localStorage`.

## Honest limits

Planning aid only — not coaching or medical advice. Train with others, test surfaces, and never jump beyond proven ability, especially at height.

## License

MIT © 2026 allyxzs. Part of the ARA family (17xx Sport).
