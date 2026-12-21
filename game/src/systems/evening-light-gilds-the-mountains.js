// Dusk is the sortie clock: forty-two minutes of usable light,
// and the mountains turn gold long before the lake goes black.
export function lightLeftMinutes(minutesToDusk) {
  return Math.max(0, Math.round(minutesToDusk));
}

export function skyTone(minutesToDusk) {
  if (minutesToDusk > 30) return 'late-afternoon';
  if (minutesToDusk > 12) return 'golden-hour';
  if (minutesToDusk > 0) return 'last-light';
  return 'night';
}

export function sortiesLeftInLight(minutesToDusk, sortieMinutes = 7) {
  return Math.floor(Math.max(0, minutesToDusk) / sortieMinutes);
}
