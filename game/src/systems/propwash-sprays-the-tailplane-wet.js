// Propwash throws lake spray over the tailplane on every scoop
// run; a wet tail is normal, a shaking one is not.
export function sprayReachM(speedKt, throttle) {
  return Math.round(speedKt * 0.22 + throttle * 9);
}

export function tailWet(speedKt, throttle) {
  return sprayReachM(speedKt, throttle) > 18;
}

export function tailShake(speedKt, pitchDeg) {
  return speedKt > 78 && pitchDeg > 9;
}

export function sprayCall(speedKt, throttle) {
  return tailWet(speedKt, throttle)
    ? 'tailplane is wet, as designed'
    : 'spray is falling short';
}
