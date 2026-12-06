// shots: deterministic staged states for the four screenshots, set from the page
// query (?shot=cover, cliff, dialogue, finale) so each render is repeatable.

import { SCENES, addToInventory, say } from './state.js';

export function stageShot(state, name) {
  if (name === 'cover') {
    state.scene = SCENES.LAMP_ROOM;
    state.progress = 3;
    state.inventory = ['oilCan', 'brassKey'];
    state.selectedItem = null;
    state.lanternFilled = true;
    state.tomasMemoriesTold = 1;
    state.mira.x = 560;
    state.mira.targetX = 560;
    say(state, 'Old Tomas', 'I lit this same lantern the night your mother was born. Take my brass key — the Great Lamp waits.');
  } else if (name === 'cliff') {
    state.scene = SCENES.CLIFF_PATH;
    state.progress = 0;
    state.inventory = [];
    state.mira.x = 620;
    state.mira.targetX = 620;
    say(state, 'Mira', 'Two ships ride the swell beyond the rocks, waiting for our light.');
  } else if (name === 'dialogue') {
    state.scene = SCENES.LAMP_ROOM;
    state.progress = 4;
    state.inventory = ['oilCan', 'brassKey', 'signalFlag'];
    state.lanternFilled = true;
    state.tomasMemoriesTold = 2;
    state.mira.x = 820;
    state.mira.targetX = 820;
    say(state, 'Old Tomas', 'The storm of ’89 took three ships and my brother’s voice. I swore then: this light never goes dark while I breathe.');
  } else if (name === 'finale') {
    state.scene = SCENES.CLIFF_PATH;
    state.progress = 7;
    state.inventory = ['brassKey', 'signalFlag'];
    state.lanternFilled = true;
    state.housingUnlocked = true;
    state.lampLit = true;
    state.shipsAnswered = true;
    state.won = true;
    state.beamAngle = 0.42;
    state.mira.x = 1060;
    state.mira.targetX = 1060;
    say(state, 'Mira', 'The ships answer, lamp for lamp. The shore is found — tonight, everyone comes home.');
  }
  if (name) state.stagedShot = name;
}
