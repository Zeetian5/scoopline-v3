// Turnaround is priced in minutes against dusk: fuel, repairs and
// refits all spend the same forty-two minutes of light.
export function turnaroundCost(minutes, firePct) {
  return Math.round(minutes * (20 + firePct));
}

export function turnaroundPlan(fuelKg, damageWorst) {
  const fuelMin = Math.ceil(Math.max(0, 320 - fuelKg) / 60);
  const repairMin = damageWorst < 85 ? 9 : 0;
  return { fuelMin, repairMin, totalMin: fuelMin + repairMin + 3 };
}

export function launchCall(minutesToDusk, plan) {
  return minutesToDusk - plan.totalMin >= 14
    ? 'launch again before dark'
    : 'this was the last full sortie';
}
