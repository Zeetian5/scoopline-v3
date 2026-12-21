// The altitude tape reads feet above Ember Lake, not sea level,
// because the lake surface is the runway she scoops from.
export const LAKE_ELEVATION_FT = 600;

export function altitudeAboveLake(altitudeFt) {
  return Math.max(0, Math.round(altitudeFt - LAKE_ELEVATION_FT));
}

export function tapeTicks(centreFt, spanFt = 400, stepFt = 100) {
  const ticks = [];
  const first = Math.ceil((centreFt - spanFt / 2) / stepFt) * stepFt;
  for (let ft = first; ft <= centreFt + spanFt / 2; ft += stepFt) {
    ticks.push({ ft, label: String(ft), major: ft % 500 === 0 });
  }
  return ticks;
}

export function ridgeClearance(altitudeFt, ridgeFt = 1480) {
  return Math.round(altitudeFt - ridgeFt);
}
