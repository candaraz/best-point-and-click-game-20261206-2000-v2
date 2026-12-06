// sceneTravel: walking between the two scenes — the lamp room and the cliff path —
// with a quick dusk fade so the cut never jars.

import { SCENES } from './state.js';

export function beginSceneTravel(state, nextScene) {
  if (state.fadeTarget !== 0 || state.pendingScene) return;
  state.pendingScene = nextScene;
  state.fadeTarget = 1;
}

export function updateSceneTravel(state, dt) {
  if (state.fadeTarget === 1 && state.fade < 1) {
    state.fade = Math.min(1, state.fade + dt / 350);
    if (state.fade >= 1 && state.pendingScene) {
      state.scene = state.pendingScene;
      state.pendingScene = null;
      state.fadeTarget = 0;
      state.mira.x = state.scene === SCENES.LAMP_ROOM ? 1150 : 200;
      state.mira.targetX = state.mira.x;
      state.mira.walking = false;
      state.dialogue = state.scene === SCENES.LAMP_ROOM
        ? 'Back inside, where the lamp waits.'
        : 'The cliff path. Salt wind, gulls, and two ships waiting for light.';
      state.dialogueSpeaker = 'Mira';
    }
    return;
  }
  if (state.fadeTarget === 0 && state.fade > 0) {
    state.fade = Math.max(0, state.fade - dt / 350);
  }
}

export function paintTravelFade(ctx, state, W, H) {
  if (state.fade <= 0) return;
  ctx.fillStyle = `rgba(8,10,24,${state.fade})`;
  ctx.fillRect(0, 0, W, H);
}
