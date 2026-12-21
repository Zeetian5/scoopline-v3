// Oil pressure whispers before it shouts; a sagging needle on a
// heavy climb is the engine asking to be believed early.
export function oilPressurePsi(rpm, oilTempC) {
  const base = 42 + rpm * 0.018;
  const heatSag = Math.max(0, oilTempC - 95) * 0.35;
  return Math.round(base - heatSag);
}

export function oilWarning(rpm, oilTempC) {
  const psi = oilPressurePsi(rpm, oilTempC);
  if (psi < 55) return 'oil pressure low — land soon';
  if (psi < 68) return 'oil pressure sagging';
  return 'oil pressure honest';
}

export function oilTempC(throttle, minutesAtPower) {
  return Math.round(72 + throttle * 28 + minutesAtPower * 0.6);
}
