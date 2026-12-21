// Full power on a heavy climb cooks the coolant; the gauge is the
// second clock on every climb-out-heavy decision.
export function coolantC(throttle, climbFpm, outsideC = 18) {
  const heat = throttle * 62 + Math.max(0, climbFpm) * 0.012;
  return Math.round(outsideC + heat);
}

export function coolantLimitC() {
  return 118;
}

export function mustThrottleBack(throttle, climbFpm) {
  return coolantC(throttle, climbFpm) >= coolantLimitC();
}

export function minutesAtFullPower(throttle, climbFpm) {
  const margin = coolantLimitC() - coolantC(throttle, climbFpm);
  return Math.max(0, Math.round(margin / 3));
}
