// A go-around is never free: it costs fuel, dusk light, and one
// more pass over a fire that does not wait politely.
export function goAroundFuelKg(climbFt = 800) {
  return Math.round(18 + climbFt * 0.02);
}

export function goAroundMinutes(circuitKm = 9, speedKt = 84) {
  return Math.round((circuitKm / (speedKt * 1.852)) * 60) + 2;
}

export function worthGoingAround(fuelKg, bingoKg = 96) {
  return fuelKg - goAroundFuelKg() > bingoKg;
}
