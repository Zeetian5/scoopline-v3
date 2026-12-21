// A cloud shadow over the fire line buys minutes: cooler fuel,
// slower spread, and a drop that lands where it was aimed.
export function fireSpreadPerMinute(windKt, inShadow) {
  const base = 0.6 + windKt * 0.05;
  return +(base * (inShadow ? 0.55 : 1)).toFixed(2);
}

export function dropAccuracy(inShadow, crosswindKt) {
  const drift = crosswindKt * (inShadow ? 0.7 : 1.15);
  return Math.max(0.35, 1 - drift / 40);
}

export function shadowMinutes(cloudWidthKm, windKt) {
  if (windKt <= 0) return 0;
  return Math.round((cloudWidthKm / (windKt * 1.852)) * 60);
}
