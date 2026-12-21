// Cold lake water is heavier water: the same 2,400 litres can
// weigh a few kilograms more, and the stall notices even if
// the gauge does not.
export function densityKgPerLitre(tempC) {
  return +(1 - Math.max(0, tempC - 4) * 0.00025).toFixed(5);
}

export function loadMassKg(litres, tempC) {
  return Math.round(litres * densityKgPerLitre(tempC));
}

export function densityNote(tempC) {
  return tempC < 8 ? 'cold lake, heavy load' : 'warm lake, honest load';
}
