// The speed tape paints the stall band red and moving: fill the
// tank and the red climbs sixteen knots to meet you.
export function stallBand(stallClean, waterL) {
  const stall = Math.round(stallClean + (waterL / 2400) * 16);
  return { fromKt: 0, toKt: stall, stallKt: stall };
}

export function marginKt(speedKt, stallClean, waterL) {
  return speedKt - stallBand(stallClean, waterL).stallKt;
}

export function marginTone(margin) {
  if (margin < 8) return 'red';
  if (margin < 16) return 'amber';
  return 'green';
}

export function marginLabel(speedKt, stallClean, waterL) {
  return `STALL MARGIN ${marginKt(speedKt, stallClean, waterL)} KT`;
}
