# The Lantern Keeper

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/naylafeb/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/naylafeb/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

One boat is still out there. Orin promised his daughter a light before dawn.
An original, short point-and-click adventure in a storm-bound lighthouse: painted
Canvas art, a yellow-oilskin keeper, a working radio, a hand-drawn tide chart,
and a brass lamp behind a glazed storm door. All art and audio are made in code.
No libraries, downloads, remote assets or build step.

## Play

Open `game/index.html` in desktop Chrome, or run `node serve.ts` and open
http://localhost:8080. On this build VM, use the file URL; localhost navigation
is blocked by browser policy. Sound starts after the first interaction.

Click an object to examine or use it. Click inventory tools, then their target;
contextual clicks also use a carried tool automatically. Tab / Shift+Tab cycle
objects; Enter / Space interact. Esc closes dialogue, J opens the journal,
M toggles sound, and R restarts after the ending. There is no time limit or
failure state. The radio remembers earlier visits and the completed rescue.

## Build and verify

Node 22.18+; no install needed.

    MAKEFUN_OUTPUT_DIR=out node main.ts
    MAKEFUN_OUTPUT_DIR=out-repeat node main.ts
    node tests/verify-output.mjs

The official hand-in program differs only in its header comment. The official
`vendor/makefun-game.ts` is unchanged. MIT licensed.

`tests/browser-test.mjs` drives real Chrome 158 pointer and keyboard events via
CDP at port 9417 and captures four unedited 1280×720 JPEGs at quality 85. It
plays the puzzle twice, including key → door → oil → fill → light. Its report
is `tests/browser-report.json`. `shots.json` provides repeatable preview URLs;
previews replay normal object interactions, not state flags. The acceptance
captures are earned independently using real clicks at `?shot=capture&seed=7`.

## Source map

`world.js` rules and dialogue state; `data.js` hotspots and story; `scene.js`
room and character painting; `paint.js` brush primitives; `render.js` interface
and scene composition; `input.js` mouse and keyboard; `audio.js` synth voices;
`shots.js` repeatable previews; `config.js` constants; `main.js` boot and loop.

Screenshots: `01-menu.jpg` (idle room with both tools), `02-dialogue.jpg`
(radio remembers), `03-puzzle.jpg` (oiled wick), `04-win.jpg` (the boat is home).

Scope: one detailed room; no second scene or persistence. Visual-review service
was unavailable (HTTP 403); captures are decoded and dimension/size checked,
but a successful visual inspection is not claimed. See `tests/TEST-REPORT.md`.

---

<sub>Built for [make.fun](https://make.fun/?ref=nxwnbx2d&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
