// After the last bell the lake belongs to the dark; the final
// sortie is timed so the floats touch water in last light.
export function lastLaunchMinute(minutesToDusk, sortieMinutes = 14) {
  return minutesToDusk - sortieMinutes;
}

export function canLaunchAgain(minutesToDusk) {
  return lastLaunchMinute(minutesToDusk) >= 0;
}

export function nightCall(minutesToDusk) {
  if (minutesToDusk <= 0) return 'night — tie her down';
  if (!canLaunchAgain(minutesToDusk)) return 'last sortie is already flying';
  return `${Math.round(minutesToDusk)} minutes of light left`;
}
