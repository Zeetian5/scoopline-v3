// The circular map draws one gold arc: everywhere she can still
// reach home from on bingo fuel. Inside the arc, keep working.
export function bingoRadiusKm(fuelKg, bingoKg = 96) {
  return Math.max(0, Math.round((fuelKg - bingoKg) * 0.52));
}

export function insideBingoArc(distanceHomeKm, fuelKg) {
  return distanceHomeKm <= bingoRadiusKm(fuelKg);
}

export function mapPoint(bearingDeg, distanceKm, scaleKm = 70) {
  const rad = ((bearingDeg - 90) * Math.PI) / 180;
  const r = Math.min(1, distanceKm / scaleKm);
  return { x: Math.cos(rad) * r, y: Math.sin(rad) * r };
}

export function arcLabel(fuelKg) {
  return `bingo ring ${bingoRadiusKm(fuelKg)} km`;
}
