// Hot thin air steals torque before it steals anything else;
// a dusk climb at density altitude is not the morning climb.
export function torqueFactor(densityAltitudeFt, outsideC) {
  const altitudeLoss = Math.max(0, densityAltitudeFt) * 0.000018;
  const heatLoss = Math.max(0, outsideC - 15) * 0.004;
  return Math.max(0.72, 1 - altitudeLoss - heatLoss);
}

export function availablePower(densityAltitudeFt, outsideC) {
  return Math.round(920 * torqueFactor(densityAltitudeFt, outsideC));
}

export function torqueCall(densityAltitudeFt, outsideC) {
  return torqueFactor(densityAltitudeFt, outsideC) < 0.9
    ? 'torque is thin up here'
    : 'engines are honest today';
}
