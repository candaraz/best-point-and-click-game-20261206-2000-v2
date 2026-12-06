# The Lantern Keeper — Two Shores

[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/candaraz/best-point-and-click-game-20261206-2000-v2/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete, original point-and-click game that plays offline in a desktop browser
from its own static files. Mira the lighthouse keeper must light the Great Lamp
before the ships are lost to the dark — across **two scenes** (the lamp room and
the moonlit cliff path), through a **seven-step story puzzle chain**:

1. Find the oil can on the cliff path.
2. Fill the brass lantern with oil.
3. Talk to Old Tomas — he remembers the night Mira's mother was born, and gives
   her the brass key.
4. Talk to him again — he remembers the storm of '89, and gives her his signal flag.
5. Unlock the Great Lamp's housing with the brass key.
6. Light the Great Lamp.
7. Wave the signal flag from the signal rock — the ships answer, lamp for lamp.

Tomas remembers what Mira has done: his dialogue changes after every step.
Click to walk, hover for verbs, carry two objects in the inventory strip, and
listen to the synthesized WebAudio (no audio files, no network).

## Play

Serve `game/` with any static server and open `game/index.html` in desktop Chrome,
or run `node serve.ts` if present. Click a hotspot to walk to it; click an
inventory object, then a hotspot, to use it. `Esc` clears the selection.

## Files

- `main.ts` — the hand-in program (Node 22, stdlib only): copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`.
- `game/main.js` — game controller: loop, clicks, puzzle answers.
- `game/state.js` — the single shared game state.
- `game/hotspots.js` — every clickable thing in both scenes.
- `game/dialogueMemory.js` — Tomas's memory: lines that change after every step.
- `game/paintLampRoom.js` / `game/paintCliffPath.js` — the two painted scenes.
- `game/paintCharacter.js` — Mira and Old Tomas, drawn by silhouette.
- `game/inventoryStrip.js` — the inventory strip with two objects.
- `game/cursorFeedback.js` — the cursor verb label.
- `game/walkCharacter.js` — click-to-walk.
- `game/sceneTravel.js` — walking between the two scenes.
- `game/soundSynth.js` — synthesized WebAudio sounds.
- `game/shots.js` — staged states for the screenshots.

## License

MIT — see `LICENSE`.
