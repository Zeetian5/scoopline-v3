// The whole game in one line: a full tank raises the stall speed
// sixteen knots, from 52 clean to 68 heavy, and she feels every one.
export const STALL_CLEAN_KT = 52;
export const STALL_FULL_KT = 68;
export const TANK_LITRES = 2400;

export function stallForWater(waterL, stallClean = STALL_CLEAN_KT) {
  const fraction = Math.max(0, Math.min(1, waterL / TANK_LITRES));
  return Math.round(stallClean + fraction * (STALL_FULL_KT - STALL_CLEAN_KT));
}

export function stallPenaltyKt(waterL) {
  return stallForWater(waterL) - STALL_CLEAN_KT;
}

export function stallHeadline() {
  return `scooping 2,400 litres raises stall ${STALL_CLEAN_KT} → ${STALL_FULL_KT} kt`;
}
