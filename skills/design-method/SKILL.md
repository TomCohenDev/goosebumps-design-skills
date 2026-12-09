---
name: design-method
description: Use when designing a new site, landing page, app, screen, dashboard or flow, redesigning one, or asked to "make this look good", "more professional", "more impressive", "less generic". Runs the whole process from brief to built page: brief, directions in the showroom, the signature moment, then section-by-section building with the critic.
---

# Design method

The process for any new UI or redesign. It conducts the other Goosebumps skills; it doesn't repeat them. Paths below
start at `${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin folder; if you read this file straight from the repo and see
it unfilled, it means the repo root.

## 0. Read what exists

`node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"` (the user's taste and this project's notes), the project's
`.design/DESIGN.md` if there is one (`${CLAUDE_PLUGIN_ROOT}/templates/DESIGN.md` is the shape), and
`.design/choices.json` through `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/choices.mjs"`. If a step below is already
decided there, don't redo it.

## 1. The brief, asked once

Ask these together in one message, only what you can't find out yourself:
- **Material:** what exists already (brand, logo colour, copy, photos, the real product UI).
- **Audience** and **use:** who comes, what they need to do, and the one job of this page or screen.
- **Tone:** as a feeling brief, not adjectives. "Clean and modern" isn't a tone. Draft the ten axes and the
  anti-feelings (`${CLAUDE_PLUGIN_ROOT}/guidelines/feeling.md`) and let the user adjust them in the showroom.
- **Facts** you'll need on the page (prices, hours, names). Anything not given stays a `[placeholder]`, never a guess.

If the user wants to skip questions ("just go"), draft everything, mark it as a draft in `DESIGN.md`, and go.

## 2. Surface mode

Show (marketing, portfolio), explain (docs, courses, enterprise pages), operate (apps, dashboards, tools) or native
(mobile and desktop apps), per surface. It sets the motion budget and where a signature may go. Operate surfaces go
to `app-surfaces`, native ones to `native-surfaces`, for their own rules.

## 3. Directions (showroom gate 2)

The `showroom` skill: 3-6 live directions from different atlas families after naming the obvious answer, the
mirror test, a drawn shortlist card among them, each on its own 16.6% game with its own motion approach and 3-5
colour schemes. Sources to draw from: the best designer for this subject, a real current reference the user likes
(borrow the mechanism, not the clothes), and one wild option. Then stop and wait for the user's pick or mix.

## 4. The signature (showroom gate 3)

After the pick or mix: the `goosebump` skill pitches, tests and shows 2-3 finalists in the chosen direction. The
user picks one. Its spec goes into `DESIGN.md`.

## 5. Build section by section (showroom gate 4)

- Visual identity details to `frontend-design`; motion to `motion-system`; words to the copy skills (`copywriting`,
  `copy-editing`, `humanizer`), following the copy rules in `${CLAUDE_PLUGIN_ROOT}/guidelines/tom.md`.
- One section at a time, on a local preview. After each: `design-critic` (two rounds), then the section goes into
  the showroom with the critic's findings in `"findings"` for the user to approve or comment.
- Keep `DESIGN.md` current: tokens, the direction, what each drawn decision and drawn word became, open questions.
- Feedback at any point goes to `taste-log` in the user's words.

## 6. Before saying it's done

`design-critic` on the whole page, `web-design-guidelines` for code-level rules, and the floor
(`${CLAUDE_PLUGIN_ROOT}/guidelines/floor.md`). Publishing or deploying anything is outward-facing: ask first.

## When the user skips gates

They can ("just build it"). Log the skip (the showroom's "Skip this gate", or a line in `DESIGN.md`) and still run
the game, the critic and the floor. Never surprise them with a finished build they didn't see coming: say what you're
about to build in one line before building it.
