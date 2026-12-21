// Village lights come on as dusk falls; each lit window is a
// reason the last sortie matters more than the first.
export function lightsLit(minutesToDusk, houses = 46) {
  const fraction = Math.max(0, Math.min(1, 1 - minutesToDusk / 45));
  return Math.round(houses * fraction);
}

export function villageCall(minutesToDusk, firePct) {
  if (firePct < 10) return 'lights on, roofs safe';
  return `${lightsLit(minutesToDusk)} windows lit and waiting`;
}

export function oneMoreDropWorth(firePct, minutesToDusk) {
  return firePct >= 10 && minutesToDusk >= 14;
}
