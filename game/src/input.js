// Word Forge: input, mouse and keyboard.
// Clicking a tile adds its letter to the word; clicking a picked tile
// takes it back out. Typing a letter picks the first unused tile with
// that letter. Enter forges the word, Backspace undoes a letter, Esc
// clears the word. The game state is read through getState on every key,
// so input always sees the live board.

export function attachInput(getState, actions) {
  const { pickTile, unpickTile, submit, clear } = actions;

  function onTile(id) {
    const state = getState();
    if (state.phase !== 'play') return;
    if (state.picked.includes(id)) unpickTile(id);
    else pickTile(id);
  }

  function onKey(event) {
    const state = getState();
    if (state.phase !== 'play') return;
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      submit();
      return;
    }
    if (key === 'Escape') {
      clear();
      return;
    }
    if (key === 'Backspace') {
      event.preventDefault();
      const last = state.picked[state.picked.length - 1];
      if (last !== undefined) unpickTile(last);
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      const letter = key.toUpperCase();
      const tile = state.tiles.find(
        (t) => t.letter === letter && !state.picked.includes(t.id),
      );
      if (tile) pickTile(tile.id);
    }
  }

  document.addEventListener('keydown', onKey);
  return { onTile, onKey };
}
