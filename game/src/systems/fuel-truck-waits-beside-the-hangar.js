// The fuel truck is turnaround time made visible: every minute
// beside it is a minute the fire spends walking.
export function refuelMinutes(litresWanted, pumpLPerMin = 180) {
  return Math.ceil(litresWanted / pumpLPerMin);
}

export function turnaroundMinutes(fuelKgWanted, repairs) {
  return refuelMinutes(fuelKgWanted * 1.4) + repairs * 4 + 3;
}

export function truckCall(fuelKg) {
  return fuelKg < 150 ? 'truck is already rolling' : 'truck can wait one sortie';
}
