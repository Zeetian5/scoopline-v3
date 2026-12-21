// Embers ride the afternoon wind and start spot fires ahead of
// the line; a drop that ignores them wins the minute, loses dusk.
export function spotFireChance(windKt, dryness) {
  return Math.min(0.9, 0.08 + windKt * 0.02 + dryness * 0.25);
}

export function emberRangeM(windKt) {
  return Math.round(120 + windKt * 38);
}

export function newFiresPerHour(windKt, dryness) {
  return Math.round(spotFireChance(windKt, dryness) * 6);
}

export function spotterCall(windKt, dryness) {
  return newFiresPerHour(windKt, dryness) >= 3
    ? 'embers spotting ahead of the line'
    : 'line is holding its shape';
}
