// A retardant line on the flank holds where water alone boils
// off; the drop pattern is a wall, not a splash.
export function lineStrength(litres, lineLengthM) {
  return Math.min(1, litres / Math.max(1, lineLengthM) / 6);
}

export function flankHolds(litres, lineLengthM, windKt) {
  return lineStrength(litres, lineLengthM) > 0.45 + windKt * 0.012;
}

export function patternWidthM(altitudeFt) {
  return Math.round(18 + altitudeFt * 0.045);
}

export function flankCall(holds) {
  return holds ? 'flank is holding' : 'flank is leaking fire';
}
