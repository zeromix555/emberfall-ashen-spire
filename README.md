# EMBERFALL — Cards of the Ashen Spire

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/zeromix555/emberfall-ashen-spire/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/zeromix555/emberfall-ashen-spire/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

An original roguelike deckbuilder, played in a desktop browser from static files with no network requests. The spire burned a hundred years ago, yet its ash still falls upward. You are the last **Kindler** — climb eight floors of cinder imps, glass moths and bell-wraiths, drafting a deck from the fire itself, and ring the drowned bell at the summit before your own ember goes out.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

Mouse plays cards (click a card, then its target); `1`–`9` select a card, `E` ends the turn, `D` views your deck, `M` the map, `S` sound, `H` help. No network requests, no build step — `game/` is plain static files. Every run is seeded: type a seed on the menu to replay or share a spire.

## The game

- **A complete run:** a branching map of eight floors — ⚔ battles, ☠ elites, ✦ events, ⌂ rest hearths, ⚖ the Moth Merchant's shop — ending at the ♛ Keeper of the Drowned Bell, with win and death screens that recount your run and final deck.
- **A real deckbuilder:** 30 original cards across starter/common/uncommon/rare (attacks, skills, powers, a Cold Ash status), card rewards after every fight, upgrades at hearths and events, card removal at the shop, a draw/hand/discard/exhaust cycle, and a 3-energy turn economy.
- **Enemies with intents:** nine original creatures telegraph their next move above their heads — attacks with exact damage, blocks, buffs, debuffs — so every turn is a decision. Statuses interact: 🔥 Burn ticks, 💔 Vulnerable amplifies, 🌀 Weak dulls, 💪 Strength stacks.
- **Relics and potions:** 12 relics (an extra energy, a phoenix feather that cheats death, a glass eye that reads intents a turn ahead…) and 4 potions on your belt.
- **Painted in code:** every sprite and card illustration is hand-drawn SVG generated in `game/src/art.js`; the spire, moon and rising embers are a canvas backdrop; sound is a WebAudio synth — bell tolls, card whooshes, a slow minor-key drone. No image or audio files at all.

## Layout

- `game/index.html` — the page, HUD and screens; `game/style.css` — cards, map and battle layout.
- `game/src/data.js` — the card pool, enemies, encounters, relics, potions and events.
- `game/src/art.js` — all SVG art: fighters and card illustrations.
- `game/src/audio.js` — the WebAudio synth and ambient drone.
- `game/src/main.js` — the engine: seeded RNG, map generation, battle rules, rooms, rendering, input, and the `?shot=` screenshot staging.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — four real renders of the game (battle, map, elite reward, boss).

## License

MIT — see `LICENSE`.
