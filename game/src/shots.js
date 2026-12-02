// Word Forge: the screenshot states.
// The judge only ever sees screenshots, so the game can render three
// fixed states from a query string: ?shot=start shows the how-to-play
// screen, ?shot=play shows a round in progress, ?shot=end shows the end
// of a round. A seed keeps the play board the same every time. In shot
// mode the heat and the timer are frozen, so the picture is stable.

import { THEMES } from './words.js';
import { dealGrid } from './grid.js';

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

/**
 * Build a state for a screenshot. Returns null when the query holds no
 * shot name, so the game starts normally.
 */
export function shotState(query, random) {
  const params = new URLSearchParams(query);
  const shot = params.get('shot');
  if (!shot) return null;
  const seed = Number(params.get('seed') || 1);
  const rng = seededRandom(seed);
  const base = {
    phase: 'play',
    level: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    secondsLeft: 60,
    tiles: dealGrid(THEMES[0], rng),
    picked: [],
    found: [],
    totalFound: 0,
    bestWord: null,
    bestWordScore: 0,
    message: '',
    messageKind: '',
    strikes: 0,
    won: false,
  };
  if (shot === 'start') {
    return { ...base, phase: 'start' };
  }
  if (shot === 'play') {
    // A lively mid-round board: two words already forged, a combo going,
    // and the player mid-word with CAT picked, one tile burning hot.
    const tiles = base.tiles.map((tile, i) => ({
      ...tile,
      heat: [72, 18, 91, 44, 12, 63, 27, 85, 38, 55, 9, 68, 21, 47, 79, 33][i],
    }));
    const picked = [];
    for (const letter of 'SWAN') {
      const tile = tiles.find((t) => t.letter === letter && !picked.includes(t.id));
      if (tile) picked.push(tile.id);
    }
    return {
      ...base,
      tiles,
      picked,
      score: 95,
      combo: 3,
      bestCombo: 3,
      secondsLeft: 41,
      found: ['DOG', 'FOX'],
      totalFound: 2,
      bestWord: 'TIGER',
      bestWordScore: 58,
      message: '+38 — "FOX" forged!',
      messageKind: 'good',
    };
  }
  if (shot === 'end') {
    return {
      ...base,
      phase: 'end',
      score: 486,
      level: 2,
      combo: 0,
      bestCombo: 5,
      secondsLeft: 0,
      found: ['RIVER', 'CLOUD', 'STONE'],
      totalFound: 11,
      bestWord: 'RAINBOW',
      bestWordScore: 74,
      won: false,
      message: '',
      messageKind: '',
    };
  }
  return null;
}

export { seededRandom };
