// The fire line walks with the afternoon wind; every minute
// spent scooping is a minute the line spends moving.
export function lineAdvanceMPerMinute(windKt, slopeDeg = 8) {
  return Math.round(6 + windKt * 1.4 + slopeDeg * 0.8);
}

export function fireAfterMinutes(firePct, minutes, windKt) {
  const growth = lineAdvanceMPerMinute(windKt) * minutes * 0.02;
  return Math.min(100, Math.round(firePct + growth));
}

export function dropEffect(firePct, litres) {
  const cut = Math.round((litres / 2400) * 31);
  return Math.max(0, firePct - cut);
}
