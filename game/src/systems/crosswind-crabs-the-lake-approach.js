// A west wind over Ember Lake pushes the approach sideways; the
// scoop lane is only as wide as the sheltered water near shore.
export function crosswindComponent(windKt, windFromDeg, laneDeg) {
  const angle = ((windFromDeg - laneDeg) * Math.PI) / 180;
  return Math.round(windKt * Math.sin(angle));
}

export function headwindComponent(windKt, windFromDeg, laneDeg) {
  const angle = ((windFromDeg - laneDeg) * Math.PI) / 180;
  return Math.round(windKt * Math.cos(angle));
}

export function approachStable(crosswindKt, gustKt) {
  return Math.abs(crosswindKt) + gustKt <= 18;
}
