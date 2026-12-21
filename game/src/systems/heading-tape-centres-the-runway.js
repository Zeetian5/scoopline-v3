// The heading tape keeps the runway number in the middle of the
// world; everything else is measured as a turn away from home.
export function tapeMarks(centreDeg, spanDeg = 60, stepDeg = 10) {
  const marks = [];
  for (let d = -spanDeg / 2; d <= spanDeg / 2; d += stepDeg) {
    const heading = (centreDeg + d + 360) % 360;
    marks.push({ heading, offsetDeg: d, label: String(Math.round(heading / 10)).padStart(2, '0') });
  }
  return marks;
}

export function turnToHomeDeg(headingDeg, homeBearingDeg) {
  return ((homeBearingDeg - headingDeg + 540) % 360) - 180;
}

export function headingLabel(headingDeg) {
  return `${String(Math.round(headingDeg)).padStart(3, '0')}°`;
}
