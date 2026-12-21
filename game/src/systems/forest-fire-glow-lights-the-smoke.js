// The fire lights its own smoke from inside; at dusk the column
// glows amber and the drop ring hides in the brightest part.
export function smokeGlow(firePct, minutesToDusk) {
  const duskBoost = minutesToDusk < 20 ? 1.35 : 1;
  return Math.min(1, (firePct / 100) * duskBoost);
}

export function ringVisibility(firePct, minutesToDusk) {
  return Math.max(0.25, 1 - smokeGlow(firePct, minutesToDusk) * 0.55);
}

export function glowCall(firePct) {
  return firePct > 30 ? 'smoke is lit from inside' : 'column is going grey';
}
