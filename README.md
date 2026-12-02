# 🌻 Sunpetal Hollow

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/ixuxoinzo/best-gardening-game-20261201/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/ixuxoinzo/best-gardening-game-20261201/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

A complete, original 2D canvas gardening game. Tend a little garden through
the seasons: plant seeds in 12 beds, water them, watch them grow through four
visible stages, harvest, and sell — in the right season for double coins.
Reach 200 coins to become a Master Gardener.

## How to play

- **Plant:** pick a seed from the seed pouch (keys `1`–`5`), click an empty
  bed with the hand tool.
- **Water:** take the watering can (`W`), click a planted bed. A crop only
  grows on a day its bed was watered — a dry crop stalls.
- **End Day:** press `Space` or the End Day button. Crops grow overnight;
  rain sometimes tops every bed up.
- **Harvest & sell:** click a `READY` crop to pick it, then sell the basket.
  Crops sell double in their favourite season — plant now or wait for the
  season, that is the choice the game turns on.
- **Compost:** (`T`) restores worn soil for 3 coins. Soil fertility and
  moisture both carry between days.

## Crops

| Crop | Days | Seed | Sell | Favourite season |
| --- | --- | --- | --- | --- |
| Sunpetal | 2 | 3 | 8 | Spring |
| Moonbean | 3 | 5 | 14 | Summer |
| Starcarrot | 4 | 6 | 18 | Autumn |
| Cloudberry | 5 | 9 | 28 | Winter |
| Emberpepper | 6 | 12 | 40 | Summer |

Four seasons of 10 days each, with a calendar on screen showing the current
day and the season's bonus.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

No build step, no network — static files under `game/`. Screenshots are real
renders of the game code (`shots.json` lists the staged scenes).

## Entry

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. An entry for make.fun's
[best gardening game](https://make.fun/bounty/best-gardening-game-20261201-2200)
bounty.
