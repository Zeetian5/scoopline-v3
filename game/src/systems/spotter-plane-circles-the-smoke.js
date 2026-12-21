// The spotter circles above the smoke and calls the line's mood;
// from up there, a flank leak is visible before it is dangerous.
export function spotterReport(firePct, windKt) {
  if (firePct < 10) return 'spotter: line is cold, come home';
  if (windKt > 16) return 'spotter: wind is pushing the head';
  return 'spotter: head is holding, flanks need one more';
}

export function orbitRadiusKm(altitudeFt) {
  return Math.round(2 + altitudeFt / 900);
}

export function spotterSees(visibilityKm) {
  return visibilityKm >= 5;
}
