// Word Forge: the game state and the scoring.
// One game is five levels, one theme each. A level lasts 60 seconds and
// ends early when its target score is reached; the timer running out ends
// the game. Score carries across levels. A combo grows with every valid
// word in a row and resets on a miss.

import { THEMES } from './words.js';
import { dealGrid, heatMultiplier, letterValue, refillTiles } from './grid.js';

export const LEVEL_SECONDS = 60;
export const LEVEL_TARGETS = [120, 150, 180, 210, 240];
// Heat gained per 500 ms tick, by level: the forge gets hotter as you climb.
export const HEAT_RATES = [2, 3, 4, 5, 6];
export const MIN_WORD = 3;

export function newGame(random) {
  return {
    phase: 'start',
    level: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    secondsLeft: LEVEL_SECONDS,
    tiles: dealGrid(THEMES[0], random),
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
}

/** The theme of the current level. */
export function currentTheme(state) {
  return THEMES[state.level];
}

/** The target score of the current level. */
export function levelTarget(state) {
  return LEVEL_TARGETS[state.level];
}

/** The heat rate of the current level. */
export function levelHeatRate(state) {
  return HEAT_RATES[state.level];
}

/** The combo multiplier: 1x, then +0.25 per combo step, capped at 3x. */
export function comboMultiplier(combo) {
  return Math.min(3, 1 + 0.25 * Math.max(0, combo - 1));
}

/**
 * Score a word from its tiles: letter values times their heat, plus a
 * length bonus, times the combo multiplier.
 */
export function scoreWord(tiles, pickedIds, combo) {
  let base = 0;
  for (const id of pickedIds) {
    const tile = tiles.find((t) => t.id === id);
    base += letterValue(tile.letter) * heatMultiplier(tile.heat);
  }
  const lengthBonus = 10 * Math.max(0, pickedIds.length - MIN_WORD);
  return Math.round((base + lengthBonus) * comboMultiplier(combo));
}

/** The word the player has picked so far, as a string. */
export function pickedWord(state) {
  return state.picked
    .map((id) => state.tiles.find((t) => t.id === id).letter)
    .join('');
}

/**
 * Submit the picked word. Returns a fresh state and a result describing
 * what happened, so the render can show the right feedback.
 */
export function submitWord(state, theme, random) {
  const word = pickedWord(state);
  if (word.length < MIN_WORD) {
    return {
      state: {
        ...state,
        picked: [],
        combo: 0,
        message: `"${word}" is too short. Words need ${MIN_WORD} letters or more.`,
        messageKind: 'bad',
      },
      result: { ok: false, word, reason: 'short' },
    };
  }
  if (state.found.includes(word)) {
    return {
      state: {
        ...state,
        picked: [],
        combo: 0,
        message: `"${word}" is already forged. Find a new one.`,
        messageKind: 'bad',
      },
      result: { ok: false, word, reason: 'repeat' },
    };
  }
  if (!theme.words.includes(word)) {
    return {
      state: {
        ...state,
        picked: [],
        combo: 0,
        strikes: state.strikes + 1,
        message: `"${word}" is not a word of ${theme.name}. The forge only takes ${theme.name}.`,
        messageKind: 'bad',
      },
      result: { ok: false, word, reason: 'not-theme' },
    };
  }
  const combo = state.combo + 1;
  const points = scoreWord(state.tiles, state.picked, combo);
  const tiles = refillTiles(state.tiles, state.picked, random);
  const found = [...state.found, word];
  const bestWord = points > state.bestWordScore ? word : state.bestWord;
  const bestWordScore = Math.max(state.bestWordScore, points);
  return {
    state: {
      ...state,
      tiles,
      picked: [],
      found,
      totalFound: state.totalFound + 1,
      score: state.score + points,
      combo,
      bestCombo: Math.max(state.bestCombo, combo),
      bestWord,
      bestWordScore,
      message: `+${points} — "${word}" forged!`,
      messageKind: 'good',
    },
    result: { ok: true, word, points, combo },
  };
}

/** Move to the next level (theme), refilling the board and the timer. */
export function nextLevel(state, random) {
  const timeBonus = state.secondsLeft * 2;
  return {
    ...state,
    level: state.level + 1,
    score: state.score + timeBonus,
    secondsLeft: LEVEL_SECONDS,
    tiles: dealGrid(THEMES[state.level + 1], random),
    picked: [],
    found: [],
    combo: 0,
    message: `Level ${state.level + 2}: ${THEMES[state.level + 1].name}. Time bonus +${timeBonus}.`,
    messageKind: 'good',
  };
}
