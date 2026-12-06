// dialogueMemory: Old Tomas remembers what Mira has done. His lines change after
// EVERY step of the story, so talking to him twice is never the same conversation.

export function tomasRemembers(state) {
  const step = state.tomasMemoriesTold;
  if (!state.lanternFilled) {
    return {
      speaker: 'Old Tomas',
      line: 'The brass lantern is dry as bone, girl. No oil, no light — and the ships are already out there.',
    };
  }
  if (step === 0) {
    return {
      speaker: 'Old Tomas',
      line: 'Ah — you filled her. I lit this same lantern the night your mother was born. The flame leaned east, just like tonight.',
    };
  }
  if (step === 1) {
    return {
      speaker: 'Old Tomas',
      line: 'The storm of ’89 took three ships and my brother’s voice. I swore then: this light never goes dark while I breathe. Take my brass key — and my signal flag.',
    };
  }
  if (state.lampLit) {
    return {
      speaker: 'Old Tomas',
      line: 'There she burns! Wave the flag on the cliff, Mira — the ships are watching for our answer.',
    };
  }
  return {
    speaker: 'Old Tomas',
    line: 'The key opens the Great Lamp’s housing. Turn it slow, girl. Brass this old remembers every hand that held it.',
  };
}

export function miraNarration(state, topic) {
  const lines = {
    lanternEmpty: 'The brass lantern sits cold and empty. It needs oil before it can burn.',
    lanternFilled: 'The lantern is full of oil now, wick trimmed. It only wants a spark of purpose.',
    housingLocked: 'The Great Lamp’s housing is locked shut. The brass key must open it.',
    housingOpen: 'The housing swings open. The great lens waits, dark and patient.',
    oilCanFound: 'An oil can, half-buried by the path. Someone left it here for a keeper in a hurry.',
    shipsWaiting: 'Two ships ride the swell beyond the rocks, waiting for our light.',
    cliffWind: 'The wind off the sea tastes of salt and coming rain.',
    won: 'The ships answer, lamp for lamp. The shore is found. Tonight, everyone comes home.',
  };
  return lines[topic] || 'The dusk deepens over the point.';
}

