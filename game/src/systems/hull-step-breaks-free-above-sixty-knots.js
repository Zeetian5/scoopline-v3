// The hull step breaks the water's grip above sixty knots; below
// it she ploughs, above it she skims and the scoop can fill.
export function stepState(speedKt) {
  if (speedKt < 45) return 'displacement';
  if (speedKt < 60) return 'ploughing';
  return 'on-the-step';
}

export function scoopPossible(speedKt, pitchDeg) {
  return stepState(speedKt) === 'on-the-step' && pitchDeg >= 3 && pitchDeg <= 8;
}

export function sprayHeightM(speedKt) {
  return Math.max(0, Math.round((speedKt - 40) * 0.09));
}
