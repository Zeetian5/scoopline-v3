// Touchdown spray marks the hull where she met the water; a clean
// arrival leaves a fan, a heavy one leaves a wall.
export function sprayFanM(sinkFpm, speedKt) {
  return Math.round(6 + sinkFpm * 0.02 + speedKt * 0.08);
}

export function touchdownGrade(sinkFpm) {
  if (sinkFpm <= 120) return 'greased';
  if (sinkFpm <= 300) return 'firm';
  return 'arrived, technically';
}

export function hullMark(sinkFpm) {
  return sinkFpm > 300 ? 'new dent to explain' : 'spray only, no harm';
}
