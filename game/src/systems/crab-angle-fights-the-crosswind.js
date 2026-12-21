// On final she crabs into the crosswind, nose pointed off the
// lane, and kicks straight only when the floats are about to kiss.
export function crabAngleDeg(crosswindKt, airspeedKt) {
  if (airspeedKt <= 0) return 0;
  const ratio = Math.max(-1, Math.min(1, crosswindKt / airspeedKt));
  return Math.round((Math.asin(ratio) * 180) / Math.PI);
}

export function groundTrackDeg(headingDeg, crosswindKt, airspeedKt) {
  return (headingDeg - crabAngleDeg(crosswindKt, airspeedKt) + 360) % 360;
}

export function crabLabel(crosswindKt, airspeedKt) {
  const angle = crabAngleDeg(crosswindKt, airspeedKt);
  return `CRAB ${angle > 0 ? '+' : ''}${angle}°`;
}
