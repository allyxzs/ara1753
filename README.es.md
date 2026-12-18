[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 1753 — Planificador de Movimientos de Parkour

![logo](assets/logo.svg)

**Fluye en la línea — después de los chequeos.** Dificultad de la ruta, tiempo de flujo y chequeos de seguridad en la línea urbana — local y privado.

## Qué hace

- Estimaciones de dificultad y tiempo de flujo por distancia, obstáculos y altura
- Un índice de seguridad de cinco chequeos concretos, con veredicto alto/cuidado/listo
- Una escalera de movimientos ordenada por el nivel que cada uno pide

## Demostración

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

![Captura de pantalla](assets/print.png)

## Gráfico

![Gráfico](assets/grafico.svg)

## Cómo ejecutar

Cero dependencias (solo biblioteca estándar de TypeScript). El servidor escucha solo en `127.0.0.1:17530`.

```console
./bin/ara1753 demo
./bin/ara1753 plan exemplo/route.json
./bin/ara1753 grafico assets/grafico.svg
./bin/ara1753 serve   # http://127.0.0.1:17530
make check
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1753","porta":17530}` · `GET /api/demo` · `POST /api/plan` con el formato JSON del ejemplo.

## Pruebas

`make check` ejecuta la suite de pruebas (núcleo, API, diccionarios trilingües de la interfaz y READMEs), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el archivo de ejemplo.

## Privacidad

Local y privado: sin llamadas de red, sin CDN, sin telemetría. Tus entradas nunca salen de esta máquina; la preferencia de idioma queda en `localStorage`.

## Límites honestos

Solo apoyo de planificación — no es orientación técnica ni médica. Entrena acompañado, prueba superficies y nunca saltes más allá de tu capacidad comprobada, sobre todo en altura.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (17xx Deporte).
