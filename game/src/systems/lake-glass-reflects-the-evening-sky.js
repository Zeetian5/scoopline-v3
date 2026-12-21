// A glassy lake mirrors the sky so well that height judgement
// goes soft; ripples are a gift, mirror water is a trap.
export function glassiness(windKt) {
  return Math.max(0, 1 - windKt / 16);
}

export function heightJudgement(windKt) {
  const g = glassiness(windKt);
  if (g > 0.75) return 'mirror water — trust the altimeter';
  if (g > 0.4) return 'light ripple, height reads fair';
  return 'chopped surface, height reads true';
}

export function reflectionStrength(windKt, minutesToDusk) {
  return +(glassiness(windKt) * (minutesToDusk < 25 ? 1 : 0.7)).toFixed(2);
}
