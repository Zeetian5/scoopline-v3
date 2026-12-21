// The throttle quadrant is a lever with detents, not a slider in
// a menu: idle, cruise, climb, and the full-power gate at the top.
export function throttleDetent(throttle) {
  if (throttle >= 0.95) return 'FULL';
  if (throttle >= 0.7) return 'CLIMB';
  if (throttle >= 0.4) return 'CRUISE';
  if (throttle > 0.05) return 'TAXI';
  return 'IDLE';
}

export function rpmForThrottle(throttle) {
  return Math.round(650 + throttle * 1250);
}

export function throttleLabel(throttle) {
  return `${Math.round(throttle * 100)}% · ${throttleDetent(throttle)}`;
}
