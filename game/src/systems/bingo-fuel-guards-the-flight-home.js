// Bingo fuel is the number that sends her home: below it, every
// extra scoop is borrowed from the flight back to Ember strip.
export const BINGO_KG = 96;
export const BURN_KG_PER_MIN = 5.6;

export function minutesToBingo(fuelKg, burn = BURN_KG_PER_MIN) {
  return Math.max(0, (fuelKg - BINGO_KG) / burn);
}

export function rangeKm(fuelKg, groundSpeedKt = 84) {
  const usableMinutes = Math.max(0, fuelKg / BURN_KG_PER_MIN);
  return Math.round((groundSpeedKt * 1.852 * usableMinutes) / 60);
}

export function bingoCall(fuelKg) {
  if (fuelKg <= BINGO_KG) return 'bingo — go home now';
  if (fuelKg <= BINGO_KG + 40) return 'one more scoop, then home';
  return 'fuel is not the problem yet';
}
