[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 1753 — Planejador de Movimentos de Parkour

![logo](assets/logo.svg)

**Flua na linha — depois das checagens.** Dificuldade da rota, tempo de fluxo e checagens de segurança na linha urbana — local e privado.

## O que faz

- Estimativas de dificuldade e tempo de fluxo por distância, obstáculos e altura
- Um índice de segurança de cinco checagens concretas, com veredito pare/cuidado/pronto
- Uma escada de movimentos ordenada pelo nível que cada um pede

## Demonstração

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

![Captura de tela](assets/print.png)

## Gráfico

![Gráfico](assets/grafico.svg)

## Como rodar

Zero dependências (só biblioteca padrão de TypeScript). O servidor escuta só em `127.0.0.1:17530`.

```console
./bin/ara1753 demo
./bin/ara1753 plan exemplo/route.json
./bin/ara1753 grafico assets/grafico.svg
./bin/ara1753 serve   # http://127.0.0.1:17530
make check
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1753","porta":17530}` · `GET /api/demo` · `POST /api/plan` com o formato JSON do exemplo.

## Testes

`make check` roda a suíte de testes (núcleo, API, dicionários trilíngues da interface e READMEs), regenera o gráfico e compara byte a byte, e executa a demo e o arquivo de exemplo.

## Privacidade

Local e privado: sem chamadas de rede, sem CDN, sem telemetria. Suas entradas nunca saem desta máquina; a preferência de idioma fica no `localStorage`.

## Limites honestos

Apenas apoio de planejamento — não é orientação técnica nem médica. Treine acompanhado, teste superfícies e nunca salte além da capacidade comprovada, sobretudo em altura.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (17xx Esporte).
