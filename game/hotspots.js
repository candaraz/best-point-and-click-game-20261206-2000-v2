// hotspots: every clickable thing in both scenes, with the verb the cursor shows
// and the story answer each one gives when Mira reaches it.

import { SCENES } from './state.js';

export function hotspotLabel(hotspot) {
  return hotspot.label;
}

export function hotspotAt(hotspots, x, y) {
  for (let i = hotspots.length - 1; i >= 0; i--) {
    const spot = hotspots[i];
    const dx = x - spot.x;
    const dy = y - spot.y;
    if (dx * dx + dy * dy <= spot.radius * spot.radius) return spot;
  }
  return null;
}

export function lampRoomHotspots(state) {
  const spots = [
    { id: 'brassLantern', label: 'Brass Lantern', verb: 'Fill the lantern', x: 350, y: 430, radius: 62 },
    { id: 'oldTomas', label: 'Old Tomas', verb: 'Talk to Tomas', x: 950, y: 470, radius: 78 },
    { id: 'greatLamp', label: 'Great Lamp', verb: 'Open the Great Lamp', x: 640, y: 250, radius: 88 },
    { id: 'logBook', label: 'Keeper’s Logbook', verb: 'Read the logbook', x: 180, y: 500, radius: 48 },
    { id: 'cliffDoor', label: 'Cliff Path', verb: 'Walk to the cliff path', x: 1150, y: 520, radius: 66 },
  ];
  if (state.lampLit) spots.push({ id: 'lampBeam', label: 'Lamp Beam', verb: 'Watch the beam', x: 640, y: 180, radius: 70 });
  return spots;
}

export function cliffPathHotspots(state) {
  const spots = [
    { id: 'oilCan', label: 'Oil Can', verb: 'Take the oil can', x: 300, y: 520, radius: 52 },
    { id: 'shipNorth', label: 'Northern Ship', verb: 'Look at the ship', x: 480, y: 400, radius: 60 },
    { id: 'shipSouth', label: 'Southern Ship', verb: 'Look at the ship', x: 820, y: 430, radius: 60 },
    { id: 'signalRock', label: 'Signal Rock', verb: 'Wave the signal flag', x: 1060, y: 480, radius: 70 },
    { id: 'lampDoor', label: 'Lamp Room', verb: 'Go back inside', x: 140, y: 500, radius: 64 },
    { id: 'gullRock', label: 'Gull Rock', verb: 'Listen to the gulls', x: 620, y: 520, radius: 46 },
  ];
  if (state.progress < 1) return spots;
  return spots.filter((spot) => spot.id !== 'oilCan' || state.progress < 1);
}

export function hotspotsForScene(state) {
  return state.scene === SCENES.LAMP_ROOM ? lampRoomHotspots(state) : cliffPathHotspots(state);
}
