// The smoke column is the target marker nobody placed: lean tells
// wind, height tells heat, and the ring sits at its bright base.
export function columnLeanDeg(windKt) {
  return Math.round(windKt * 1.6);
}

export function columnHeightM(firePct) {
  return Math.round(240 + firePct * 22);
}

export function dropLeadM(windKt, altitudeFt) {
  return Math.round(windKt * altitudeFt * 0.018);
}

export function smokeCall(windKt) {
  return windKt > 14 ? 'column is leaning hard — lead the drop' : 'column stands fair';
}
