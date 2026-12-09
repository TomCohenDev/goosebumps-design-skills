---
name: goosebump
description: Use when a product, page or app needs its signature moment, or the user says "make it pop", "it's too static", "it looks generic", "add a wow", "add a signature animation", or picks a direction in the showroom and the next step is its memorable moment. Invents, specs and tunes one moment that belongs to this product alone.
---

# Goosebump

Every product gets one signature moment invented from its own world: the thing people remember and describe to
someone else. Not a preset, not a library effect. Paths below start at `${CLAUDE_PLUGIN_ROOT}`, the Goosebumps
plugin folder; if you read this file straight from the repo and see it unfilled, it means the repo root.

## Before inventing

- `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"` (what the user already said) and the project's `.design/DESIGN.md`
  (the chosen direction, the feeling brief, the surface mode).
- `${CLAUDE_PLUGIN_ROOT}/ledger.md`: the signatures already shipped, their looks, and what was cut and why.
- `${CLAUDE_PLUGIN_ROOT}/guidelines/wow-mechanisms.md`: mechanisms to borrow (never a look), with costs and
  failure modes.

## Inventing it

1. **Core verb and physical metaphor.** What does the product do (build, solve, teach, book, swipe)? What real
   object or craft does that resemble (a carriage gliding, ink soaking into paper, a stamp coming down, plates
   loading onto a bar)?
2. **Five pitches from five sources**, one sentence plus a rough timeline each:
   1. the core verb, acted out;
   2. the domain object, performing its real action;
   3. the product's real UI playing itself (a ghost cursor, live output);
   4. the moment of value (the instant the user gets what they came for);
   5. a wild card from somewhere else entirely.
3. **Mirror test.** Would a neighbouring product get the same idea? If a competitor could use it unchanged, change
   one decision and say which.
4. **Ledger test.** Reusing a mechanism is fine; landing on a look already in the ledger is not (lilac on
   `#1D201F`, soft neo-brutalism, dot-grid paper with a hand font, a trade's tool drawn in lines playing once on
   load). Pen-writing is the most used mechanism there: don't default to it.
5. **Finalists in the showroom.** Build 2-3 as live mock-ups in the chosen direction (the `showroom` skill, gate
   `"goosebump"`), each with its trade-offs: performance cost, browser support, build effort, how it looks with
   reduced motion. The user picks. Nothing ships unpicked.
6. **Storyboard before code**: a timed comment timeline (`0-0.7s sketch · 2.3s thump · 2.45s badge`), then the cheap
   prototype, then the real build (hand the implementation to `motion-system`).

## Rules for the chosen moment

- **One per surface.** A long page may get a second only at the conversion moment, and the two never compete.
- **Placement:** the first screen, the moment of value, or the end of a flow. Never in the path of a repeated task;
  on a tool used daily it's expressive on first use and milestones, instant after that.
- **It explains.** Someone who doesn't know the product understands what it does from the moment alone.
- **Shape of a good one:** it acts out the product's own gesture in live HTML (not a video), at human pace with
  holds, yields to the first input, runs off one clock, ends on a visible state change, and rests on a designed
  frame under reduced motion. It can also be still: a control or interaction that does the job memorably counts.
- **Never:** the fade-up rise, ambient blobs or grain, an orchestrated moment on a secondary page (see the ledger's
  cut list for why each went).
- **Four tests before it ships:** does a fresh viewer react; would anyone miss it if it were removed; does it run
  smoothly on a mid-range phone (check with `node "${CLAUDE_PLUGIN_ROOT}/tools/critic/shoot.mjs" <page>`: frames,
  weight, loops); does it fit this brand?
- **Kill it** if it slows the task, fails the 5-second clarity test, lags, or the user calls it a gimmick.
- Sound and haptics follow the user's rules in `guidelines/tom.md` (no cheap effects).
- Randomness inside the moment (wobble, boil, offsets) comes from
  `node "${CLAUDE_PLUGIN_ROOT}/tools/roll.mjs" --product-seed <element>`, so it's the same on every reload.

## The signature spec

Write it into `.design/DESIGN.md` under "Signature moment", so the next session doesn't reinvent or drop it:

```
Signature: <one sentence: what the user sees and why it belongs to this product>
Surface / placement:   <page, section, trigger>
Frequency tier:        <first use / every visit / milestone / always>
Timeline:              <0-0.7s … · 2.3s … · settle>
Tokens:                <easing, durations, spring>
Reduced motion:        <the end frame, plus which state changes stay>
Low-power / mobile:    <what's dropped below what device class>
Perf budget:           <properties animated, off-screen pause, target fps>
Cross-surface reach:   <how it echoes in app, ads, email, native>
Rejected alternatives: <the other finalists and why they lost>
Random:                <which of its tuning values the game drew, if any>
```

When it ships, propose its row for `ledger.md` (the `taste-log` skill says how).
