// Word Forge: the letter grid and the forge heat.
// The grid is 4 by 4. Every tile holds one letter and a heat value from 0
// to 100. Heat rises on its own; a hot letter pays more, and a tile that
// reaches 100 burns out and is replaced by a fresh cool letter, so the
// player must use hot letters before they are lost.

import { LETTER_BAG, LETTER_VALUES } from './words.js';

export const GRID_SIZE = 4;
export const TILE_COUNT = GRID_SIZE * GRID_SIZE;
export const HEAT_MAX = 100;
// A tile at this heat or above pays the hot bonus.
export const HEAT_HOT = 60;
// A tile at this heat or above is burning and about to be lost.
export const HEAT_BURNING = 85;

export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

/** A heat multiplier for one tile: 1.0 cold, up to 2.0 at full heat. */
export function heatMultiplier(heat) {
  return 1 + heat / HEAT_MAX;
}

/** The heat band a tile is in, for its colour: cool, warm, hot, burning. */
export function heatBand(heat) {
  if (heat >= HEAT_BURNING) return 'burning';
  if (heat >= HEAT_HOT) return 'hot';
  if (heat >= 35) return 'warm';
  return 'cool';
}

function randomLetter(random) {
  return LETTER_BAG[Math.floor(random() * LETTER_BAG.length)];
}

/**
 * Deal a fresh grid for a theme. Three theme words are seeded into the
 * grid first, so three words of the theme are always findable, then the
 * rest of the tiles are random letters. At least two vowels are kept.
 */
export function dealGrid(theme, random) {
  const letters = [];
  const seeded = [...theme.words].sort(() => random() - 0.5).slice(0, 3);
  for (const word of seeded) {
    for (const letter of word) letters.push(letter);
  }
  while (letters.length < TILE_COUNT) letters.push(randomLetter(random));
  // Shuffle the 16 letters into the grid.
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  // Guarantee at least two vowels, or the board can be unplayable.
  const vowels = ['A', 'E', 'I', 'O', 'U'];
  let vowelCount = letters.filter((l) => vowels.includes(l)).length;
  for (let i = 0; vowelCount < 2 && i < letters.length; i++) {
    if (!vowels.includes(letters[i])) {
      letters[i] = vowels[Math.floor(random() * vowels.length)];
      vowelCount++;
    }
  }
  return letters.map((letter, index) => ({
    id: index,
    letter,
    heat: Math.floor(random() * 25),
    used: false,
  }));
}

/**
 * Replace the tiles a word used with fresh letters, so the board refills
 * after every forged word.
 */
export function refillTiles(tiles, usedIds, random) {
  return tiles.map((tile) => {
    if (!usedIds.includes(tile.id)) return tile;
    return { id: tile.id, letter: randomLetter(random), heat: 0, used: false };
  });
}

/**
 * One heat tick: every tile warms up. Tiles that hit the max burn out and
 * are replaced by fresh cool letters. Returns the new tiles and the ids
 * that burned, so the render can flash them.
 */
export function heatTick(tiles, rate, random) {
  const burned = [];
  const next = tiles.map((tile) => {
    const heat = Math.min(HEAT_MAX, tile.heat + rate);
    if (heat >= HEAT_MAX) {
      burned.push(tile.id);
      return { id: tile.id, letter: randomLetter(random), heat: 0, used: false };
    }
    return { ...tile, heat };
  });
  return { tiles: next, burned };
}
