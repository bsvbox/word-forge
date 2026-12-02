// Word Forge: everything the player sees.
// The page is plain DOM: a header with the score, combo and timer, the
// 4 by 4 letter grid with a heat bar under every tile, the word tray, the
// found words, and three screens: how to play, play, and the end of the
// game. Colours carry the heat: cool steel, warm amber, hot orange, and
// burning red, so a hot letter is readable at a glance.

import { GRID_SIZE, heatBand } from './grid.js';
import { LEVEL_TARGETS, comboMultiplier, currentTheme, pickedWord } from './state.js';

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function heatLabel(heat) {
  if (heat >= 85) return 'burning';
  if (heat >= 60) return 'hot';
  if (heat >= 35) return 'warm';
  return 'cool';
}

export function renderApp(root, state, onTile, onSubmit, onClear, onStart, onAgain) {
  root.innerHTML = '';
  if (state.phase === 'start') {
    root.appendChild(renderStart(state, onStart));
    return;
  }
  if (state.phase === 'end') {
    root.appendChild(renderEnd(state, onAgain));
    return;
  }
  root.appendChild(renderPlay(state, onTile, onSubmit, onClear));
}

function renderStart(state, onStart) {
  const screen = el('div', 'screen start-screen');
  screen.appendChild(el('h1', 'title', 'WORD FORGE'));
  screen.appendChild(el('p', 'tagline', 'Forge theme words from hot letters.'));
  const rules = el('div', 'rules');
  rules.appendChild(el('h2', '', 'How to play'));
  const list = el('ul');
  const items = [
    'Each round has a theme, shown at the top. Only words of that theme score.',
    'Click letters to spell a word of 3 letters or more, then press Forge (Enter).',
    'Letters heat up on their own. A hot letter pays up to double, so use it before it burns out and is replaced.',
    'Valid words in a row build a combo: each step adds 25% to the next word.',
    'Reach the level target before the 60 second timer runs out to climb to the next theme. Five themes, then you are Forge Master.',
  ];
  for (const item of items) list.appendChild(el('li', '', item));
  rules.appendChild(list);
  const controls = el('p', 'controls');
  controls.innerHTML =
    '<b>Controls:</b> click tiles or type letters &middot; <b>Enter</b> forge &middot; ' +
    '<b>Backspace</b> undo a letter &middot; <b>Esc</b> clear the word';
  rules.appendChild(controls);
  screen.appendChild(rules);
  const themes = el('p', 'theme-list', 'Themes: ANIMALS, FOOD, NATURE, HOME, SPORT');
  screen.appendChild(themes);
  const button = el('button', 'big-button', 'Light the forge');
  button.addEventListener('click', onStart);
  screen.appendChild(button);
  const note = el('p', 'fine-print', 'No install, no network. Your words stay on this page.');
  screen.appendChild(note);
  return screen;
}

function renderPlay(state, onTile, onSubmit, onClear) {
  const theme = currentTheme(state);
  const screen = el('div', 'screen play-screen');

  const header = el('header', 'hud');
  const scoreBox = el('div', 'hud-box');
  scoreBox.appendChild(el('span', 'hud-label', 'SCORE'));
  scoreBox.appendChild(el('span', 'hud-value', String(state.score)));
  header.appendChild(scoreBox);
  const themeBox = el('div', 'hud-box theme-box');
  themeBox.appendChild(el('span', 'hud-label', 'THEME'));
  themeBox.appendChild(el('span', 'hud-value', theme.name));
  themeBox.appendChild(el('span', 'hud-sub', theme.blurb));
  header.appendChild(themeBox);
  const comboBox = el('div', 'hud-box');
  comboBox.appendChild(el('span', 'hud-label', 'COMBO'));
  comboBox.appendChild(el('span', 'hud-value', `x${comboMultiplier(state.combo).toFixed(2)}`));
  comboBox.appendChild(el('span', 'hud-sub', state.combo > 0 ? `${state.combo} in a row` : 'no streak'));
  header.appendChild(comboBox);
  const timeBox = el('div', 'hud-box');
  timeBox.appendChild(el('span', 'hud-label', 'TIME'));
  const timeValue = el('span', 'hud-value', `${state.secondsLeft}s`);
  if (state.secondsLeft <= 10) timeValue.classList.add('low-time');
  timeBox.appendChild(timeValue);
  timeBox.appendChild(el('span', 'hud-sub', `target ${LEVEL_TARGETS[state.level]}`));
  header.appendChild(timeBox);
  screen.appendChild(header);

  const target = el('div', 'target-bar');
  const fill = el('div', 'target-fill');
  fill.style.width = `${Math.min(100, (state.score / LEVEL_TARGETS[state.level]) * 100)}%`;
  target.appendChild(fill);
  target.appendChild(el('span', 'target-text', `Level ${state.level + 1} of 5: ${state.score} / ${LEVEL_TARGETS[state.level]} points to climb`));
  screen.appendChild(target);

  const grid = el('div', 'grid');
  grid.style.setProperty('--grid-size', GRID_SIZE);
  for (const tile of state.tiles) {
    const button = el('button', `tile ${heatBand(tile.heat)}`);
    button.type = 'button';
    button.dataset.tileId = String(tile.id);
    button.disabled = state.phase !== 'play';
    if (state.picked.includes(tile.id)) button.classList.add('picked');
    const letter = el('span', 'tile-letter', tile.letter);
    const heat = el('span', 'tile-heat');
    heat.style.width = `${tile.heat}%`;
    const heatText = el('span', 'tile-heat-text', heatLabel(tile.heat));
    button.appendChild(letter);
    button.appendChild(heat);
    button.appendChild(heatText);
    button.addEventListener('click', () => onTile(tile.id));
    grid.appendChild(button);
  }
  screen.appendChild(grid);

  const tray = el('div', 'tray');
  const word = pickedWord(state);
  tray.appendChild(el('span', 'tray-label', 'Your word:'));
  tray.appendChild(el('span', 'tray-word', word || '—'));
  const forgeButton = el('button', 'forge-button', 'Forge (Enter)');
  forgeButton.type = 'button';
  forgeButton.disabled = word.length < 3;
  forgeButton.addEventListener('click', onSubmit);
  tray.appendChild(forgeButton);
  const clearButton = el('button', 'clear-button', 'Clear (Esc)');
  clearButton.type = 'button';
  clearButton.disabled = word.length === 0;
  clearButton.addEventListener('click', onClear);
  tray.appendChild(clearButton);
  screen.appendChild(tray);

  const message = el('p', `message ${state.messageKind}`, state.message || 'Pick letters to spell a theme word.');
  screen.appendChild(message);

  const found = el('div', 'found');
  found.appendChild(el('span', 'found-label', `Forged this level (${state.found.length}):`));
  found.appendChild(el('span', 'found-words', state.found.length > 0 ? state.found.join(', ') : 'none yet'));
  screen.appendChild(found);

  return screen;
}

function renderEnd(state, onAgain) {
  const screen = el('div', 'screen end-screen');
  screen.appendChild(el('h1', 'title', state.won ? 'FORGE MASTER' : 'THE FORGE COOLS'));
  const sub = state.won
    ? 'You climbed all five themes. The forge is yours.'
    : `Time ran out on level ${state.level + 1} (${currentTheme(state).name}).`;
  screen.appendChild(el('p', 'tagline', sub));
  const results = el('div', 'results');
  const rows = [
    ['Final score', String(state.score)],
    ['Level reached', `${state.level + 1} of 5`],
    ['Best word', state.bestWord ? `${state.bestWord} (+${state.bestWordScore})` : 'none'],
    ['Best combo', `${state.bestCombo} in a row`],
    ['Words forged', String(state.totalFound)],
  ];
  for (const [label, value] of rows) {
    const row = el('div', 'result-row');
    row.appendChild(el('span', 'result-label', label));
    row.appendChild(el('span', 'result-value', value));
    results.appendChild(row);
  }
  screen.appendChild(results);
  const words = el('p', 'end-words', state.found.length > 0 ? `Last level's words: ${state.found.join(', ')}` : 'No words forged this level.');
  screen.appendChild(words);
  const button = el('button', 'big-button', 'Play again');
  button.addEventListener('click', onAgain);
  screen.appendChild(button);
  return screen;
}
