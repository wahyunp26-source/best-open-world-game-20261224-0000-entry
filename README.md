# ☀️ SUNFALL VALLEY — an open world adventure

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/wahyunp26-source/best-open-world-game-20261224-0000-entry/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/wahyunp26-source/best-open-world-game-20261224-0000-entry/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Entry for the make.fun bounty **Make the best open world game**:
https://make.fun/bounty/best-open-world-game-20261224-0000

The sun fell over Sunfall Valley in eight pieces. Cross a whole living
valley — snow peaks, crystal ruins, a windmill hill, a mirror lake with a
shard island, a lantern harbor and an ember desert forge — gather the
**8 Sun Shards**, carry them to the **Sky Shrine**, then drive the orange
**Sun Buggy** down the south-east road to rekindle the sun at the
**Ember Forge**.

## The world

- **A map you can cross**: 3600×2600 world, eight named landmarks joined
  by roads, a golden quest route, a compass, a live minimap and a full
  map on **M** showing every place, shard, road and your heading.
- **A character**: walk, sprint, talk to five villagers (Elder Mira,
  Bram the Miller, Sella of the Lake, Old Fenwick, Ilsa Emberhand) and
  swing a sword at ember sprites.
- **A vehicle**: press **E** beside the Sun Buggy to drive every road in
  the valley, dust flying, then step out and walk again.
- **A task**: a four-stage main quest with tracker, shard counter,
  health/stamina, coins, place banners and a day clock.
- **Alive**: sheep, birds, drifting cloud shadows, a turning windmill,
  a sweeping lighthouse beam, forge smoke, glowing crystals, bunting,
  market stalls and a golden-hour wash.

## Screenshots

![Sunfall Village](screenshots/shot-1-village.png)
![Mirror Lake road](screenshots/shot-2-lake-road.png)
![Crystal Ruins](screenshots/shot-3-crystal-ruins.png)
![Full map](screenshots/shot-4-full-map.png)

## Play

Offline, no network requests, keyboard and mouse in a desktop browser.

```sh
node main.ts            # serves game/ — open the printed address
node main.ts --check    # verifies the hand-in files, exits 0
```

Or simply open `game/index.html` in Chrome.

**Controls** — WASD / arrows walk · SHIFT sprint · E talk / drive ·
SPACE sword · M full map.

## Layout

- `main.ts` — Node 22 entrypoint, standard library only
- `game/index.html` — the complete game (canvas, no assets, no network)
- `screenshots/` — four real renders of the game's own code
  (`game/index.html?shot=1` … `?shot=4` restages each one)
- `test.mjs` — hand-in checks (`node test.mjs`)

MIT licensed. Original idea, art, names and sounds.
