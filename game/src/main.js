// Word Forge: the entry point and the game loop.
// Boots the game, runs the heat and the timer, and wires the input to the
// state. The heat ticks every 500 ms and the timer every second; in
// screenshot mode (?shot=) both are frozen so the picture is stable.

import { heatTick } from './grid.js';
import { attachInput } from './input.js';
import { renderApp } from './render.js';
import { shotState } from './shots.js';
import {
  LEVEL_SECONDS,
  currentTheme,
  levelHeatRate,
  levelTarget,
  newGame,
  nextLevel,
  submitWord,
} from './state.js';

const root = document.getElementById('app');
const shot = shotState(window.location.search, Math.random);
let state = shot ?? newGame(Math.random);
let heatTimer = null;
let clockTimer = null;

function render() {
  renderApp(root, state, actions.onTile, actions.submit, actions.clear, actions.start, actions.again);
}

function stopTimers() {
  if (heatTimer !== null) clearInterval(heatTimer);
  if (clockTimer !== null) clearInterval(clockTimer);
  heatTimer = null;
  clockTimer = null;
}

function startTimers() {
  stopTimers();
  heatTimer = setInterval(() => {
    if (state.phase !== 'play') return;
    const { tiles } = heatTick(state.tiles, levelHeatRate(state), Math.random);
    state = { ...state, tiles };
    render();
  }, 500);
  clockTimer = setInterval(() => {
    if (state.phase !== 'play') return;
    const secondsLeft = state.secondsLeft - 1;
    if (secondsLeft <= 0) {
      state = { ...state, secondsLeft: 0, phase: 'end', picked: [] };
      stopTimers();
    } else {
      state = { ...state, secondsLeft };
    }
    render();
  }, 1000);
}

function checkLevelUp() {
  if (state.phase !== 'play') return;
  if (state.score < levelTarget(state)) return;
  if (state.level >= 4) {
    state = { ...state, phase: 'end', won: true, picked: [] };
    stopTimers();
  } else {
    state = nextLevel(state, Math.random);
  }
  render();
}

const actions = {
  onTile(id) {
    if (state.phase !== 'play') return;
    if (state.picked.includes(id)) {
      state = { ...state, picked: state.picked.filter((p) => p !== id) };
    } else {
      state = { ...state, picked: [...state.picked, id] };
    }
    render();
  },
  submit() {
    if (state.phase !== 'play') return;
    const theme = currentTheme(state);
    const { state: next } = submitWord(state, theme, Math.random);
    state = next;
    render();
    checkLevelUp();
  },
  clear() {
    if (state.phase !== 'play') return;
    state = { ...state, picked: [] };
    render();
  },
  start() {
    state = { ...newGame(Math.random), phase: 'play', secondsLeft: LEVEL_SECONDS };
    render();
    startTimers();
  },
  again() {
    state = { ...newGame(Math.random), phase: 'play', secondsLeft: LEVEL_SECONDS };
    render();
    startTimers();
  },
};

attachInput(() => state, {
  pickTile: (id) => actions.onTile(id),
  unpickTile: (id) => actions.onTile(id),
  submit: () => actions.submit(),
  clear: () => actions.clear(),
});

render();
if (!shot && state.phase === 'play') startTimers();
