// The probes fill the tank at lake speed: twelve seconds on the
// step, 2,400 litres aboard, and the stall climbs with every one.
export const FILL_SECONDS = 12;
export const TANK_LITRES = 2400;

export function litresAtSecond(second) {
  return Math.min(TANK_LITRES, Math.round((TANK_LITRES / FILL_SECONDS) * second));
}

export function stallWhileFilling(second, stallClean = 52) {
  return Math.round(stallClean + (litresAtSecond(second) / TANK_LITRES) * 16);
}

export function speedBleedKt(second) {
  return Math.round(second * 1.5);
}

export function fillCall(second) {
  return second >= FILL_SECONDS
    ? 'tank full — stall 68, climb is thin'
    : `filling… ${litresAtSecond(second).toLocaleString('en-US')} L`;
}
