// Mara on the radio names numbers, not feelings: stall now, fire
// now, lake distance now. The pilot decides with facts aboard.
export function radioCall(state) {
  if (state.water >= 2400) {
    return `Tank is full. Stall is ${state.stall} now, not ${state.stallClean}.`;
  }
  if (state.fire < 10) return 'Fire is under ten. Bring her home light.';
  if (state.fuel <= state.bingo + 20) return 'Bingo is close. One scoop, then home.';
  return `Fire ${state.fire}%. Lake is 2.1 km behind you.`;
}

export function lakeName(index) {
  return ['Ember Lake', 'Cinder Lake', 'Aldermere'][index % 3];
}

export function nextLakeCall(index) {
  return `Next water is ${lakeName(index + 1)}.`;
}
