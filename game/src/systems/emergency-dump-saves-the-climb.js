// The emergency dump is the honest button: four seconds, tank
// empty, stall back to 52, whatever the fire thinks about it.
export const DUMP_SECONDS = 4;
export const TANK_LITRES = 2400;

export function litresPerSecond() {
  return TANK_LITRES / DUMP_SECONDS;
}

export function stallDuringDump(secondsIn, stallClean = 52) {
  const remaining = Math.max(0, TANK_LITRES - litresPerSecond() * secondsIn);
  return Math.round(stallClean + (remaining / TANK_LITRES) * 16);
}

export function dumpSavesClimb(altitudeFt, ridgeFt = 1480) {
  return altitudeFt < ridgeFt;
}
