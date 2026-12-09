# DESIGN.md: [project name]

The project's design record (SPEC §6.7), kept in `.design/DESIGN.md`. Written by the AI as decisions are made, in
plain sentences. The user's own words go to `notes.md`; the game's draws are in `rolls.md` (written by the script,
never by hand); the user's picks are in `choices.json`.

## Brief
- **What it is, for whom:** [one or two sentences, from the user]
- **The one job of the page or screen:** [book a class, start a trial, find a passage]
- **Facts you were given:** [where they live, e.g. FACTS.md; anything not given stays a [placeholder]]

## Surface mode
| Surface | Mode (show, explain, operate, native) | Why |
|---|---|---|
| [landing page] | [show] | [one line] |

## Feeling brief
`[mood 3 · temperature 5 · energy 2 · make 6 · price 5 · voice 3 · hand 4 · novelty 5 · risk 2 · age 4] · never: [cheap, clinical]`
Draft or the user's: [draft | set by the user on (date) in the showroom]

## Direction
- **Chosen:** [name], from [atlas card, family], scheme [id] ([light/dark]). Picked by [the user | the AI after "you
  choose", because ...] on [date].
- **Obvious answer avoided:** [what a default agent would have made]
- **Mirror test:** bare agent said [..]; atlas agent said [..]
- **Rejected directions, and why:** [one line each, in the user's words where they gave them]
- **Motion approach:** [still | whole-screen opening | ...]: [what moves and why]

## Tokens
| Group | Tokens |
|---|---|
| Colour | [--bg ... (light), (dark)] |
| Type | [--font-display, --font-body, --type-scale] |
| Shape | [--radius, --border, --shadow] |
| Motion | [--ease, --dur] |

## Drawn by the game
One line per drawn element on what was built from it (the draw itself is in `rolls.md`):
- [hero.word] "[string]" → [closest word]: [what the element became]

## Signature moment
[The signature spec (SPEC §5.4) once one is chosen: concept, trigger, timeline, reduced-motion end frame, cost.]

## Open
- [questions waiting on the user, placeholders still to fill]
