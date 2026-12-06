// main: The Lantern Keeper — Two Shores. Boots the canvas, runs the loop, routes clicks
// to hotspots, and answers each hotspot from the story so the puzzle chain plays out.

import { SCENES, createGameState, addToInventory, hasItem, say, flashMessage } from './state.js';
import { hotspotsForScene, hotspotAt } from './hotspots.js';
import { tomasRemembers, miraNarration } from './dialogueMemory.js';
import { paintLampRoom } from './paintLampRoom.js';
import { paintCliffPath } from './paintCliffPath.js';
import { paintInventoryStrip, inventorySlotAt } from './inventoryStrip.js';
import { paintCursorLabel, updateHoverVerb } from './cursorFeedback.js';
import { walkTo, updateWalk } from './walkCharacter.js';
import { beginSceneTravel, updateSceneTravel, paintTravelFade } from './sceneTravel.js';
import { playClickBlip, playPickupChime, playLampHum, playSeaNoise, ensureAudio } from './soundSynth.js';
import { stageShot } from './shots.js';

const W = 1280;
const H = 720;
const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const state = createGameState();
let mouse = null;
let lastTime = 0;

export function answerHotspot(state, spot) {
  ensureAudio();
  switch (spot.id) {
    case 'oilCan': {
      if (state.progress < 1) {
        addToInventory(state, 'oilCan');
        state.progress = 1;
        playPickupChime();
        say(state, 'Mira', miraNarration(state, 'oilCanFound'));
      }
      break;
    }
    case 'brassLantern': {
      if (!state.lanternFilled && hasItem(state, 'oilCan')) {
        state.lanternFilled = true;
        state.progress = 2;
        playPickupChime();
        say(state, 'Mira', 'Oil glugs into the brass lantern. The wick drinks it up — she is ready to burn.');
      } else if (!state.lanternFilled) {
        say(state, 'Mira', miraNarration(state, 'lanternEmpty'));
      } else {
        say(state, 'Mira', miraNarration(state, 'lanternFilled'));
      }
      break;
    }
    case 'oldTomas': {
      const remembered = tomasRemembers(state);
      say(state, remembered.speaker, remembered.line);
      if (state.lanternFilled && state.tomasMemoriesTold === 0) {
        addToInventory(state, 'brassKey');
        state.tomasMemoriesTold = 1;
        state.progress = 3;
        playPickupChime();
      } else if (state.lanternFilled && state.tomasMemoriesTold === 1) {
        addToInventory(state, 'signalFlag');
        state.tomasMemoriesTold = 2;
        state.progress = 4;
        playPickupChime();
      }
      break;
    }
    case 'greatLamp': {
      if (!state.housingUnlocked && hasItem(state, 'brassKey')) {
        state.housingUnlocked = true;
        state.progress = 5;
        playClickBlip();
        say(state, 'Mira', 'The brass key turns slow, just as Tomas said. The housing swings open — the great lens waits.');
      } else if (!state.housingUnlocked) {
        say(state, 'Mira', miraNarration(state, 'housingLocked'));
      } else if (!state.lampLit && state.lanternFilled) {
        state.lampLit = true;
        state.progress = 6;
        playLampHum();
        say(state, 'Mira', 'The Great Lamp catches — light climbs the lens and spills out to sea!');
      } else if (!state.lampLit) {
        say(state, 'Mira', 'The housing stands open, but the lamp has no oil in her yet.');
      } else {
        say(state, 'Mira', 'The Great Lamp burns steady, sweeping its beam over the dark water.');
      }
      break;
    }
    case 'logBook': {
      say(state, 'Mira', 'The logbook: “Nov 12 — lamp lit at dusk. Nov 13 — lamp lit at dusk. Nov 14 — the keeper’s daughter takes the watch.” That is me.');
      break;
    }
    case 'cliffDoor': {
      beginSceneTravel(state, SCENES.CLIFF_PATH);
      playSeaNoise();
      break;
    }
    case 'lampDoor': {
      beginSceneTravel(state, SCENES.LAMP_ROOM);
      break;
    }
    case 'shipNorth':
    case 'shipSouth': {
      say(state, 'Mira', miraNarration(state, 'shipsWaiting'));
      break;
    }
    case 'signalRock': {
      if (state.lampLit && hasItem(state, 'signalFlag')) {
        state.shipsAnswered = true;
        state.won = true;
        state.progress = 7;
        playPickupChime();
        say(state, 'Mira', miraNarration(state, 'won'));
      } else if (state.lampLit) {
        say(state, 'Mira', 'The ships can see our lamp — but they need the flag signal to know the shore is safe.');
      } else {
        say(state, 'Mira', 'From this rock the whole bay is visible. A signal waved here would reach both ships.');
      }
      break;
    }
    case 'gullRock': {
      playSeaNoise();
      say(state, 'Mira', miraNarration(state, 'cliffWind'));
      break;
    }
    case 'lampBeam': {
      say(state, 'Mira', 'The beam turns slow over the water, touching each wave like a finger counting them.');
      break;
    }
    default: {
      say(state, 'Mira', 'Nothing more to find there.');
    }
  }
}

export function useItemOnHotspot(state, item, spot) {
  if (item === 'oilCan' && spot.id === 'brassLantern') {
    answerHotspot(state, spot);
    return true;
  }
  if (item === 'brassKey' && spot.id === 'greatLamp') {
    answerHotspot(state, spot);
    return true;
  }
  if (item === 'signalFlag' && spot.id === 'signalRock') {
    answerHotspot(state, spot);
    return true;
  }
  flashMessage(state, `The ${item} does not belong there.`);
  return false;
}

export function clickAt(x, y) {
  ensureAudio();
  playClickBlip();
  const slot = inventorySlotAt(state, x, y, H);
  if (slot) {
    state.selectedItem = state.selectedItem === slot ? null : slot;
    return;
  }
  if (y > H - 64) return;
  const spots = hotspotsForScene(state);
  const spot = hotspotAt(spots, x, y);
  if (spot) {
    if (state.selectedItem) {
      const used = useItemOnHotspot(state, state.selectedItem, spot);
      if (used) state.selectedItem = null;
      return;
    }
    walkTo(state, spot.x);
    state.pendingHotspot = {
      ...spot,
      onArrive: () => answerHotspot(state, spot),
    };
    return;
  }
  state.selectedItem = null;
  walkTo(state, x);
}

export function paintScene(ctx, state) {
  if (state.scene === SCENES.LAMP_ROOM) paintLampRoom(ctx, state, W, H);
  else paintCliffPath(ctx, state, W, H);
}

export function paintHotspotMarkers(ctx, state) {
  const spots = hotspotsForScene(state);
  const pulse = 0.6 + 0.4 * Math.sin(state.now / 300);
  for (const spot of spots) {
    ctx.save();
    ctx.strokeStyle = `rgba(247,201,72,${0.55 + 0.35 * pulse})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#f7c948';
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(12,16,32,0.85)';
    const labelWidth = ctx.measureText(spot.label).width + 12;
    ctx.fillRect(spot.x - labelWidth / 2, spot.y + 16, labelWidth, 20);
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(spot.label, spot.x, spot.y + 30);
    ctx.restore();
  }
}

export function paintDialogueBox(ctx, state) {
  const boxY = 564;
  ctx.fillStyle = 'rgba(12,16,32,0.88)';
  ctx.fillRect(24, boxY, W - 48, 84);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, boxY, W - 48, 84);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogueSpeaker, 44, boxY + 26);
  ctx.fillStyle = '#e8ecff';
  ctx.font = '17px Georgia, serif';
  wrapDialogue(ctx, state.dialogue, 44, boxY + 52, W - 88, 22);
}

export function wrapDialogue(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, lineY);
}

export function paintTitleBar(ctx, state) {
  ctx.fillStyle = 'rgba(12,16,32,0.75)';
  ctx.fillRect(0, 0, W, 34);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE LANTERN KEEPER — Two Shores', 16, 22);
  ctx.fillStyle = '#e8ecff';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  const stepText = state.won ? 'The ships are home — you win!' : `Step ${state.progress} of 7 — ${state.scene === SCENES.LAMP_ROOM ? 'Lamp Room' : 'Cliff Path'}`;
  ctx.fillText(stepText, W - 16, 22);
  ctx.textAlign = 'left';
}

export function paintWinBanner(ctx, state) {
  if (!state.won) return;
  ctx.save();
  ctx.fillStyle = 'rgba(12,16,32,0.8)';
  ctx.beginPath();
  ctx.roundRect(340, 60, 600, 64, 10);
  ctx.fill();
  ctx.strokeStyle = '#f7c948';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE SHIPS ANSWER — YOU WIN!', 640, 100);
  ctx.restore();
}

export function paintFlashMessage(ctx, state) {
  if (!state.message || state.now > state.messageUntil) return;
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  const width = ctx.measureText(state.message).width + 28;
  ctx.fillStyle = 'rgba(12,16,32,0.9)';
  ctx.beginPath();
  ctx.roundRect((W - width) / 2, 44, width, 32, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.fillText(state.message, W / 2, 66);
  ctx.restore();
}

export function frame(time) {
  const dt = Math.min(50, time - (lastTime || time));
  lastTime = time;
  state.now = time;
  updateWalk(state, dt);
  updateSceneTravel(state, dt);
  if (state.lampLit) state.beamAngle = 0.4 + 0.3 * Math.sin(time / 2400);
  ctx.clearRect(0, 0, W, H);
  paintScene(ctx, state);
  paintHotspotMarkers(ctx, state);
  paintTitleBar(ctx, state);
  paintWinBanner(ctx, state);
  paintDialogueBox(ctx, state);
  paintInventoryStrip(ctx, state, W, H);
  paintFlashMessage(ctx, state);
  paintCursorLabel(ctx, state, mouse);
  paintTravelFade(ctx, state, W, H);
  requestAnimationFrame(frame);
}

export function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('mousemove', (event) => {
  mouse = canvasPoint(event);
  const spot = hotspotAt(hotspotsForScene(state), mouse.x, mouse.y);
  updateHoverVerb(state, spot);
});

canvas.addEventListener('click', (event) => {
  const point = canvasPoint(event);
  clickAt(point.x, point.y);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') state.selectedItem = null;
  if (event.key.toLowerCase() === 'i') state.selectedItem = null;
});

// Stage a screenshot state from ?shot=cover|cliff|dialogue|finale
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) stageShot(state, shot);

// Test handle for the scripted play-test: click hotspots by id, read the state.
window.__lantern = {
  state,
  clickHotspot: (id) => {
    const spot = hotspotsForScene(state).find((entry) => entry.id === id);
    if (!spot) return false;
    answerHotspot(state, spot);
    return true;
  },
  clickAt,
};

requestAnimationFrame(frame);
