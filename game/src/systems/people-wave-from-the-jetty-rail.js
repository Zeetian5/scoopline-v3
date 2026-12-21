// The village watches from the jetty rail; every clean drop is
// cheered, every heavy climb-out is held breath.
export function crowdMood(firePct, dropsToday) {
  if (firePct < 10) return 'cheering on the rail';
  if (dropsToday >= 6) return 'tired, hopeful, still watching';
  return 'quiet, counting the scoops';
}

export function villageSaved(firePct) {
  return firePct < 10;
}

export function jettyCall(firePct) {
  return villageSaved(firePct)
    ? 'the village keeps its roofs tonight'
    : 'the rail is still full — keep dropping';
}
