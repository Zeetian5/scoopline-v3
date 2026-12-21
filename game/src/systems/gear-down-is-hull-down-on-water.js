// On water there is no gear to lower; the hull step is the gear,
// and it only works above sixty knots with the nose held right.
export function onTheStep(speedKt, pitchDeg) {
  return speedKt >= 60 && pitchDeg >= 3 && pitchDeg <= 8;
}

export function hullDragKt(speedKt, pitchDeg) {
  if (onTheStep(speedKt, pitchDeg)) return 4;
  return speedKt < 45 ? 14 : 9;
}

export function stepCall(speedKt, pitchDeg) {
  return onTheStep(speedKt, pitchDeg) ? 'on the step' : 'ploughing — ease her up';
}
