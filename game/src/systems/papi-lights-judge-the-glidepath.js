// PAPI lights judge the glidepath without opinion: two white and
// two red is the path, anything else is a correction owed.
export function papiLights(glideAngleDeg, targetDeg = 3) {
  const error = glideAngleDeg - targetDeg;
  if (error > 0.9) return ['W', 'W', 'W', 'W'];
  if (error > 0.3) return ['W', 'W', 'W', 'R'];
  if (error >= -0.3) return ['W', 'W', 'R', 'R'];
  if (error >= -0.9) return ['W', 'R', 'R', 'R'];
  return ['R', 'R', 'R', 'R'];
}

export function papiVerdict(glideAngleDeg) {
  const whites = papiLights(glideAngleDeg).filter((l) => l === 'W').length;
  if (whites === 2) return 'on the path';
  return whites > 2 ? 'high — ease her down' : 'low — power, gently';
}
