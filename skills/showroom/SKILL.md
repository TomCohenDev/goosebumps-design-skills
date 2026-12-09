---
name: showroom
description: Use when the user asks for design options, variations, directions or "let me see it" for a page, site or app screen, when a design gate needs the user's decision (feeling brief, direction, signature finalists, section review), or when starting any design step in a project that has a .design/ folder. Covers live mock-ups, colour schemes, and reading back what the user picked.
---

# Showroom

The person the design is for makes the real decisions, by looking at live mock-ups they can scroll, slow down,
recolour, compare, pick, mix and comment on. Their choices land in `.design/choices.json`, and you read them back
before every step, so nothing has to be retyped.

Paths below start at `${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin folder (the one with `tools/`, `dice/` and `guidelines/`), which
Claude Code fills in. If you read this file straight from the repo and see it unfilled, it means the repo root. Run every command from the project folder.

## Every design step starts here

First run `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"` (what Tom already told you, from the `taste-log` skill) and
follow it. Then, if `.design/choices.json` exists, run `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/choices.mjs"` and act on it:

| The latest decision at the gate | What you do |
|---|---|
| pick | build on that direction, in that scheme and mode |
| mix | build the next round from the recipe: each section and token group from the direction named |
| you choose | pick one yourself: `choices.mjs --ai-pick <id> --scheme <id> --why "<reason tied to the brief>"`, then tell the user what and why |
| another round | new directions that follow the note; the previous ones stay in the record |
| skip gate | go to the next gate |

Comments, likes and dislikes are instructions in the user's words: quote the ones you're acting on, and say which
ones you aren't acting on yet. Items marked NEW are the ones they haven't seen you answer.

## Building a showroom (gate 2: directions)

Do these in order. The tools refuse a showroom that skips one.

1. **Feeling brief.** If the user hasn't set one, draft the ten axes and the anti-feelings from the request
   (`${CLAUDE_PLUGIN_ROOT}/guidelines/feeling.md`) and mark it `"draft": true`. The user adjusts it in the showroom.
2. **Shortlist.** `node "${CLAUDE_PLUGIN_ROOT}/tools/roll.mjs" --shortlist --mode show` (add `--rtl` for Hebrew). Choose 3-6 directions
   from different atlas families, following `${CLAUDE_PLUGIN_ROOT}/guidelines/styles/README.md` rules 1-8 (the mirror test
   included: record both fresh agents' answers in the manifest's `"mirror"`), at least one built from a drawn card.
   Name the obvious answer each one avoided.
3. **The game, per direction.** `node "${CLAUDE_PLUGIN_ROOT}/tools/roll.mjs" --direction <n> --pass direction --sections <shared,sections>`
   for n = 1, 2, 3, ... Build every drawn value in exactly as drawn. A drawn `word` becomes an idea for that element
   (`${CLAUDE_PLUGIN_ROOT}/SPEC.md` §5.7); write one line on it in `.design/DESIGN.md`. When a draw rules out the card you planned
   (a one-weight font drawn for a variable-type card), the draw stands: change the card within its family and note
   it in `DESIGN.md`. A draw is built inside Tom's house taste and the floor (`${CLAUDE_PLUGIN_ROOT}/SPEC.md` §2, precedence): a
   drawn "big numeral behind the content" is placed so it never puts text over text.
4. **One mock-up file per direction** in `.design/showroom/`, copied from `${CLAUDE_PLUGIN_ROOT}/tools/showroom/template/direction.html`
   and following its numbered rules: hero plus 2-3 key sections, tokens as CSS variables, `data-gb-id` on the shared sections, a die mark
   (`data-gb-drawn`) on each drawn decision, `:root[data-motion="reduce"]` for the still version, `gb.now()` for JS
   animation, and real content only (unknown facts as `[placeholders]`).
5. **A motion approach per direction**, each different: still, a whole-screen opening, a scroll scene, the page as
   an object, one moment, ambient, section entrances, between views, type in motion or physics
   (`${CLAUDE_PLUGIN_ROOT}/dice/pools/page-motions.json`). If the game drew `page-motion`, that's the approach. Pick the rest for
   what each direction is, the way its atlas card moves, not for safety. "Still" is a real answer. The fade-up rise
   (opacity from 0 plus a short slide up) is never the answer: Tom ruled it out as the AI's reflex, and look.mjs
   flags it. Hover and press still respond in every direction.
6. **3-5 colour schemes per direction**, each with a light and a dark set: `own`, then any of `harmony`, `value`,
   `temperature`, `wild` (`${CLAUDE_PLUGIN_ROOT}/guidelines/color.md` §9). If the game drew the accent, every scheme keeps that hue;
   re-solve it per ground with `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/check.mjs" --solve-accent <hue> --ground <hex>`. `light`
   is the set shown when the user picks Light and `dark` when they pick Dark, not literal lightness: a direction
   that is dark by nature (a terminal, teletext) keeps its dark look in `light` and goes deeper in `dark`; for a value variant that is already
   deep, `light` holds the deep version and `dark` its night version.
7. **Manifest.** `.design/showroom/manifest.json`, shaped like `${CLAUDE_PLUGIN_ROOT}/tools/showroom/template/manifest.json`.
   Panel ratings (`"panel"` on a scheme) only from a panel you actually ran (`feeling.md` §7); otherwise leave them
   out and the showroom shows "not rated".
8. **Check.** `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/check.mjs"` until it says ready.
9. **Look.** `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/look.mjs"`, then open and look at every `<id>-sheet.png` (desktop, phone, the
   rest state, every scheme in light and dark), the motion frames (0.3 s, 1 s, 3 s) and `showroom.png`. Fix what's broken, ugly or
   off-brief, and run it again. The last look run comes after the last edit. A clean exit code is not the look;
   seeing the images is.
10. **Serve.** Start `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/serve.mjs"` in the background and give the user the address. Say what
   each direction is in a line, which one came from the drawn shortlist, and that their picks, mixes and comments
   are saved for you to read. Then stop and wait.

Other gates use the same page: `"gate": "feeling"` shows the ten sliders, `"goosebump"` takes 2-3 signature
finalists playing in the chosen direction, `"sections"` takes built sections with the critic's findings in
`"findings"` and an Approve button.

## Rules

- The record is `.design/choices.json`, written by the showroom server. Never write it or `notes.md` by hand, never
  ask the user to paste their pick into chat, and never keep choices in browser storage.
- You pick only after the user says "you choose", and you always log why.
- The showroom runs locally (127.0.0.1). Publishing it anywhere (a private link, a deploy, a share) is
  outward-facing: ask first.
- `.design/showroom/look/` is generated by look.mjs: add it to the project's `.gitignore`. The rest of `.design/` is
  committed with the project.
- Draws aren't rerolled, renamed or quietly dropped. Only the user vetoes a draw (`roll.mjs --veto ... --quote`).

## Quick reference

| Command (from the project folder) | What it does |
|---|---|
| `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/choices.mjs"` | what the user decided, NEW items flagged; `--peek` reads without marking |
| `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/check.mjs"` | counts, families, shortlist rule, schemes and contrast, drawn hue, die marks, sections, runtime |
| `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/look.mjs"` | screenshots and floor findings: text hidden at rest, wider than a phone, script errors, broken images |
| `node "${CLAUDE_PLUGIN_ROOT}/tools/showroom/serve.mjs"` | the showroom at http://127.0.0.1:4317/ |

## Common mistakes

| Mistake | Fix |
|---|---|
| The same entrance everywhere, or a fade-up on every block | each direction moves its own way; look.mjs flags fade-ups |
| Content that only appears when a script or scroll reveals it | at rest (reduced motion) everything is visible; `look.mjs` flags it |
| A colour hard-coded in the mock-up | use a token, or the scheme swatches won't reach it |
| One scheme per direction, or schemes that only change the accent | 3-5 schemes made by the recipes in `color.md` §9 |
| Sections named differently in each direction | the manifest's `"sections"` are shared, so scrolling together and mixing work |
| Building the next round from memory of the chat | run `choices.mjs` first; the user may have changed their mind on the page |
