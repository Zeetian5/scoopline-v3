// Medals pay for clean work repeated, not one lucky drop: full
// scoops, centre gates, and landings above bingo, counted honestly.
export const MEDAL_TOTAL = 48;

export function medalsEarned(stats) {
  const scoop = Math.min(16, stats.fullScoops);
  const gates = Math.min(16, stats.centreGates);
  const landings = Math.min(16, stats.aboveBingoLandings);
  return scoop + gates + landings;
}

export function medalLabel(stats) {
  return `${medalsEarned(stats)} / ${MEDAL_TOTAL} MEDALS`;
}

export function nextMedal(stats) {
  if (stats.fullScoops < 16) return 'next: a full 2,400 L scoop';
  if (stats.centreGates < 16) return 'next: a dead-centre gate';
  return 'next: land above bingo';
}
