// The recorder graphs the three lines that mattered: mass, stall
// and fire, so the debrief argues from traces, not memory.
export function recorderSeries(log) {
  return log.map((entry, i) => ({ t: i, text: entry }));
}

export function peakStall(samples) {
  return samples.reduce((peak, s) => Math.max(peak, s.stall), 0);
}

export function fireCut(samples) {
  if (!samples.length) return 0;
  return samples[0].fire - samples[samples.length - 1].fire;
}

export function graphLabel(samples) {
  return `peak stall ${peakStall(samples)} kt · fire cut ${fireCut(samples)} pts`;
}
