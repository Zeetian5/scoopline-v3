// Climb is where the water bill arrives: every litre aboard is a
// kilogram the engines must lift over a 1,480 ft ridge.
export function climbFpm(waterL, power = 1, densityAltitudeFt = 0) {
  const base = 920 * power;
  const waterPenalty = waterL * 0.31;
  const thinAirPenalty = Math.max(0, densityAltitudeFt) * 0.04;
  return Math.round(base - waterPenalty - thinAirPenalty);
}

export function minutesToRidge(altitudeFt, waterL, ridgeFt = 1480) {
  const climb = climbFpm(waterL);
  if (climb <= 0) return Infinity;
  return Math.max(0, (ridgeFt - altitudeFt) / climb);
}

export function canClearRidge(altitudeFt, waterL, distanceKm) {
  const minutes = minutesToRidge(altitudeFt, waterL);
  const available = (distanceKm / 155) * 60;
  return minutes <= available;
}
