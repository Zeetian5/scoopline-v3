// Wind shear waits at three hundred feet on the lake approach;
// the airspeed needle lies for exactly as long as it takes to
// matter, and a heavy stall margin is the only insurance.
export function shearLossKt(shearKt, altitudeFt) {
  const band = altitudeFt >= 200 && altitudeFt <= 450 ? 1 : 0.35;
  return Math.round(shearKt * band);
}

export function marginAfterShear(speedKt, stallKt, shearKt, altitudeFt) {
  return speedKt - shearLossKt(shearKt, altitudeFt) - stallKt;
}

export function shearCall(shearKt) {
  return shearKt >= 9 ? 'shear +9 kt at 300 ft — carry margin' : 'shear is mild today';
}
