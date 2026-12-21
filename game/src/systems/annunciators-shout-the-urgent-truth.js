// Annunciator tiles only light when the fact is true right now:
// a full tank, a stall penalty, a hull that pulls, bingo fuel.
export function annunciatorsFor(state) {
  const tiles = [];
  if (state.water >= 2400) tiles.push({ text: 'TANK FULL', tone: 'amber' });
  if (state.stall > state.stallClean) {
    tiles.push({ text: `STALL +${state.stall - state.stallClean}`, tone: 'red' });
  }
  if (state.damage.hull < 90) tiles.push({ text: `HULL ${state.damage.hull}%`, tone: 'amber' });
  if (state.fuel <= state.bingo + 40) tiles.push({ text: `BINGO ${state.bingo}`, tone: 'red' });
  if (state.water > 0) tiles.push({ text: 'SCOOP DRAG', tone: 'amber' });
  if (state.fire > 25) tiles.push({ text: `FIRE ${state.fire}%`, tone: 'red' });
  return tiles;
}

export function worstTone(tiles) {
  if (tiles.some((t) => t.tone === 'red')) return 'red';
  return tiles.length ? 'amber' : 'green';
}
