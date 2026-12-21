// Flaps buy lift with drag: stall falls, speed bleeds, and the
// lake approach gets shorter and steeper in the same motion.
export function stallWithFlaps(stallClean, flapDeg) {
  return Math.round(stallClean - flapDeg * 0.35);
}

export function dragPenaltyKt(flapDeg) {
  return Math.round(flapDeg * 0.45);
}

export function approachSpeedKt(stallClean, flapDeg) {
  return stallWithFlaps(stallClean, flapDeg) + 12;
}

export function flapCall(flapDeg) {
  return flapDeg >= 20 ? 'full flap, drag is yours' : 'flaps travelling';
}
