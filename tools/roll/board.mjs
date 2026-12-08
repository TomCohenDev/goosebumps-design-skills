// The board (SPEC §5.5 step 1): every decision the UI is made of, built from the fixed template in dice/decisions.json.
// The AI's only input is which sections and components the page has.

export const MODES = ['show', 'explain', 'operate', 'native'];
const NAME = /^[a-z0-9][a-z0-9-]{0,39}$/;

export function buildBoard(template, { sections = [], components = [], mode = 'show' } = {}) {
  if (!MODES.includes(mode)) throw new Error(`unknown mode "${mode}" (one of ${MODES.join(', ')})`);
  if (!sections.length) throw new Error('the board needs at least one section');
  const globals = new Set(template.global.map((d) => d.id));
  const seen = new Set();
  for (const name of [...sections, ...components]) {
    if (!NAME.test(name)) throw new Error(`"${name}" isn't a valid section or component name (lowercase, digits, hyphens)`);
    if (seen.has(name)) throw new Error(`"${name}" is listed twice`);
    if (globals.has(name)) throw new Error(`"${name}" is the name of a global decision; pick another section name`);
    seen.add(name);
  }
  const inMode = (d) => !d.modes || d.modes.includes(mode);
  const board = [];
  for (const d of template.global) if (inMode(d)) board.push({ id: d.id, space: d.space, about: d.about });
  for (const s of sections) {
    for (const d of template.section) if (inMode(d)) board.push({ id: `${s}.${d.id}`, space: d.space, about: d.about });
  }
  for (const c of components) {
    for (const d of template.component) if (inMode(d)) board.push({ id: `${c}.${d.id}`, space: d.space, about: d.about });
  }
  return board.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
