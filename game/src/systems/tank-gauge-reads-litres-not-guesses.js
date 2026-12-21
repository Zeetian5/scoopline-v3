// The tank gauge reads litres, not guesses: a number, a bar, and
// the stall that number implies, all in one glance.
export function tankBarFraction(waterL, tankL = 2400) {
  return Math.max(0, Math.min(1, waterL / tankL));
}

export function tankLabel(waterL) {
  return `${Math.round(waterL).toLocaleString('en-US')} L`;
}

export function tankState(waterL) {
  if (waterL >= 2400) return 'FULL';
  if (waterL <= 0) return 'EMPTY';
  return 'PARTIAL';
}

export function impliedStall(waterL, stallClean = 52) {
  return Math.round(stallClean + tankBarFraction(waterL) * 16);
}
