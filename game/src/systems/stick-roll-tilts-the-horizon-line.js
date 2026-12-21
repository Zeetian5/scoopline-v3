// Stick roll tilts the horizon and the turn with it; at heavy
// weight a steep bank is a stall wearing a disguise.
export function turnRateDegPerSec(bankDeg, speedKt) {
  if (speedKt <= 0) return 0;
  return +((1091 * Math.tan((bankDeg * Math.PI) / 180)) / speedKt).toFixed(1);
}

export function loadFactor(bankDeg) {
  return +(1 / Math.cos((bankDeg * Math.PI) / 180)).toFixed(2);
}

export function stallInTurn(stallKt, bankDeg) {
  return Math.round(stallKt * Math.sqrt(loadFactor(bankDeg)));
}

export function bankCall(bankDeg, waterL) {
  return waterL > 0 && Math.abs(bankDeg) > 25
    ? 'heavy and banked — stall is closer than it looks'
    : 'bank is honest';
}
