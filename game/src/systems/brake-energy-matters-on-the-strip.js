// On the gravel strip the brakes eat the landing roll; a heavy
// arrival at high speed cooks them before the turnoff.
export function brakeEnergyMj(massKg, speedKt) {
  const metresPerSecond = speedKt * 0.514444;
  return (0.5 * massKg * metresPerSecond ** 2) / 1e6;
}

export function stoppingMetres(massKg, speedKt, decel = 2.4) {
  const v = speedKt * 0.514444;
  const massFactor = Math.max(0.8, massKg / 5200);
  return Math.round(((v * v) / (2 * decel)) * massFactor);
}

export function brakesHot(massKg, speedKt) {
  return brakeEnergyMj(massKg, speedKt) > 9.5;
}
