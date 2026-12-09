// What a game has drawn right now: each random decision with its current value, following rounds, removals,
// releases, reseeds and vetoes the same way roll.mjs's statusOf does (SPEC §5.5).
export function currentDraws(events = []) {
  const draws = {};
  for (const e of events) {
    if (e.type === 'round') {
      if (e.reseed) for (const id of Object.keys(draws)) delete draws[id];
      for (const id of [...e.left, ...e.released]) delete draws[id];
      for (const id of e.picked) draws[id] = e.draws[id];
    } else if (e.type === 'veto') {
      delete draws[e.id];
      if (e.replacement) draws[e.replacement] = e.draw;
    }
  }
  return draws;
}

// A short label for a die mark's tooltip.
export function drawLabel(id, draw) {
  return `${id}: ${draw?.text ?? JSON.stringify(draw?.value)}`;
}
