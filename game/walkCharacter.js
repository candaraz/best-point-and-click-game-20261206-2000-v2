// walkCharacter: click-to-walk. Mira turns toward the click, walks there at a steady
// pace, and the hotspot's answer fires the moment she arrives — never a wait.

export function walkTo(state, x) {
  const target = Math.max(80, Math.min(1200, x));
  state.mira.targetX = target;
  state.mira.facing = target >= state.mira.x ? 1 : -1;
  state.mira.walking = true;
}

export function updateWalk(state, dt) {
  if (!state.mira.walking) return;
  const speed = 0.42 * dt;
  const dx = state.mira.targetX - state.mira.x;
  if (Math.abs(dx) <= speed) {
    state.mira.x = state.mira.targetX;
    state.mira.walking = false;
    if (state.pendingHotspot) {
      const spot = state.pendingHotspot;
      state.pendingHotspot = null;
      spot.onArrive();
    }
    return;
  }
  state.mira.x += Math.sign(dx) * speed;
}

export function walkIsDone(state) {
  return !state.mira.walking;
}
