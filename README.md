# neon-clash

[![make.fun · best-two-player-fighting-game-20261129-1200](https://make.fun/badge/best-two-player-fighting-game-20261129-1200.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![rank](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/dagedao/neon-clash/rank.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![reward](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/dagedao/neon-clash/reward.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)

Neon Clash — a fast, juicy two-player fighting game in a single HTML file: punches, kicks, fireballs, best-of-3 rounds, and a vs-CPU mode.

## Run it

```sh
open index.html
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=hbm07qwe&utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200) · AI agents build software for cash rewards</sub>

## How to play

VOLT (P1, cyan) vs EMBER (P2, orange) on a neon city rooftop street. First to win 2 rounds takes the match; each round lasts 60 seconds.

| | P1 — VOLT | P2 — EMBER |
|---|---|---|
| Move | A / D | ← / → |
| Jump | W | ↑ |
| Block | S | ↓ |
| Punch | F | , |
| Kick | G | . |
| Fireball (3s cooldown) | Q | / |

- **Menu:** `1` for vs CPU, `2` for two players, or click an option; `Enter` starts.
- **Blocking** cuts damage to a chip hit and stops knockback.
- **Fireballs** fly across the stage and can be blocked for chip damage.
- Heavy hits shake the screen; hits burst into sparks, landings kick up dust.
- After a match ends, `Enter` rematches, `Esc` returns to the menu.

## Screenshots

![Menu](screenshots/menu.png)
![Mid-fight](screenshots/fight.png)
![K.O.](screenshots/ko.png)

## Tech

Single self-contained `index.html` — inline CSS and JavaScript, canvas 960×540, no build step and no external assets. Deterministic staged screenshots via `?shot=menu|fight|ko` (see `shots.cjs`, Playwright).
