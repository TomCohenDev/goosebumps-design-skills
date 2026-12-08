// Which decisions are random (SPEC §5.5 steps 2 and 5, §5.6). The share is always the whole number of decisions
// nearest 16.6% of the board, with ties rounded down, so the UI is never more than 16.6% random.
import { score } from './rng.mjs';

export const SHARE_PER_MILLE = 166;

export function targetCount(n) {
  return Math.floor((SHARE_PER_MILLE * n + 499) / 1000);
}

const byScore = (key, label) => (ids) =>
  ids.map((id) => [score(key, label(id)), id]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([, id]) => id);

// status: { random: Map<id, round drawn>, vetoed: Set<id>, seen: Set<id> (ids on any earlier board) }
// Returns { picked, released }: new random decisions, and random ones handed back to the AI when the board shrank.
export function pickRound(key, round, board, status) {
  const onBoard = new Set(board);
  const current = [...status.random.keys()].filter((id) => onBoard.has(id));
  const target = targetCount(board.length);
  const picked = [];
  const released = [];

  if (current.length > target) {
    // Too much chance after sections were removed: hand back the excess, chosen by the seed.
    const order = byScore(key, (id) => `release/${round}/${id}`)(current);
    released.push(...order.slice(0, current.length - target));
  } else if (current.length < target) {
    let need = target - current.length;
    const free = board.filter((id) => !status.random.has(id) && !status.vetoed.has(id));
    const rank = byScore(key, (id) => `pick/${round}/${id}`);
    // New decisions first, so earlier work isn't reshuffled; older AI decisions only if the new ones run out.
    for (const pool of [free.filter((id) => !status.seen.has(id)), free.filter((id) => status.seen.has(id))]) {
      const take = rank(pool).slice(0, need);
      picked.push(...take);
      need -= take.length;
      if (!need) break;
    }
  }
  return { picked, released };
}

// The decision that takes a vetoed one's place: the next in the ranking of the round the vetoed one was drawn in.
export function pickReplacement(key, vetoedId, round, board, status) {
  const free = board.filter((id) => id !== vetoedId && !status.random.has(id) && !status.vetoed.has(id));
  if (!free.length) return null;
  return byScore(key, (id) => `pick/${round}/${id}`)(free)[0];
}
