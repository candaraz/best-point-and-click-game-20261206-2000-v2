// gameState: the single shared state of The Lantern Keeper, two scenes, one story.
// Every other module reads this object and never keeps its own copy of progress.

export const SCENES = { LAMP_ROOM: 'lampRoom', CLIFF_PATH: 'cliffPath' };

export function createGameState() {
  return {
    scene: SCENES.LAMP_ROOM,
    progress: 0,
    // progress: 0 start | 1 oil can taken | 2 lantern filled | 3 brass key earned
    //           4 signal flag earned | 5 housing unlocked | 6 lamp lit | 7 ships signalled (won)
    inventory: [],
    selectedItem: null,
    mira: { x: 640, y: 535, targetX: 640, walking: false, facing: 1 },
    dialogue: 'Dusk is falling over the point. The lamp must burn tonight.',
    dialogueSpeaker: 'Mira',
    tomasMemoriesTold: 0,
    lanternFilled: false,
    housingUnlocked: false,
    lampLit: false,
    shipsAnswered: false,
    won: false,
    beamAngle: -0.5,
    hoverHotspot: null,
    cursorVerb: 'Walk to',
    fade: 0,
    fadeTarget: 0,
    pendingScene: null,
    message: '',
    messageUntil: 0,
    now: 0,
  };
}

export function addToInventory(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function removeFromInventory(state, item) {
  state.inventory = state.inventory.filter((entry) => entry !== item);
}

export function say(state, speaker, line) {
  state.dialogueSpeaker = speaker;
  state.dialogue = line;
}

export function flashMessage(state, text) {
  state.message = text;
  state.messageUntil = state.now + 2600;
}
