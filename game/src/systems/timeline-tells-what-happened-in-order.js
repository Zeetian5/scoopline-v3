// The debrief timeline tells what happened in order, stamped by
// the sortie clock, so cause and effect cannot swap places.
export function stamp(minutes, seconds) {
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function timelineRows(events) {
  return events
    .slice()
    .sort((a, b) => a.atSeconds - b.atSeconds)
    .map((e) => ({
      clock: stamp(Math.floor(e.atSeconds / 60), e.atSeconds % 60),
      text: e.text,
    }));
}

export function firstEvent(events) {
  return timelineRows(events)[0] ?? null;
}
