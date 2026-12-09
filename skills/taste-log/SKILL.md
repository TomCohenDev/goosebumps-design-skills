---
name: taste-log
description: Use before starting any UI design or front-end build for Tom (a page, screen, component, landing page, redesign, mock-up), to load what he already told you, and whenever he gives design feedback - a correction, a dislike, praise, a revert, "I hate", "never", "always", "too much", "feels like a template" - so it carries into every later session and project.
---

# Taste log

What Tom tells you about design has to survive the session. You keep it in two places, through one script: the
project's `.design/notes.md` (his words, dated) and his own taste record (`~/.goosebumps/taste.json`), which carries
his general taste into every other project. Paths below start at `${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin
folder; if you read this file straight from the repo and see it unfilled, it means the repo root.

## Before designing anything

Run `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"` in the project folder and read what it points to
(`guidelines/tom.md`, the house taste). The briefing lists his approved rules, this project's notes and his general
notes from other projects. They beat your defaults and the style you'd reach for. In your first proposal, say in one
line which of his notes you applied, so he can see it worked.

## When he gives feedback

1. **Do it now**, in this session.
2. **Record each point separately**, with his exact words for that point (a piece of his message, never your
   paraphrase):
   `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs" --note "<his words>" --tag <tag> --scope general|project`
   - **general**: his taste anywhere. He talks about the thing itself ("I hate those labels", "pills feel like a
     startup template", "people want to see a number").
   - **project**: true only for this product (its brand colour, this client's request, this page's content).
   - **tag**: short and reused. If the briefing already has a tag for the same topic, use it, so a repeat in
     another project is noticed.
3. **"This" without an element**: ask which one before recording. Don't guess.
4. Praise counts too: "love the slow ease" is a note, tagged and scoped like any other.

## When a note comes up in two projects

The briefing lists it under Promotion. Propose one rule line to Tom (specific enough to check, e.g. "buttons:
radius 0-4 px, no pills"). Only with his OK, save it with `--rule "<rule>" --tag <tag> --quote "<his OK>"`. It applies
everywhere at once. Then offer to add it to `guidelines/tom.md` in the repo, so it ships to every machine, and say
when a script could check it (as `look.mjs` checks the fade-up rule).

## After a signature moment ships

Propose a row for `ledger.md` in the repo (product, mechanism, look, motion, where it sits, status, date), so new
signatures don't repeat old ones. Client work is named by trade only.

## Rules

- His words only. Your reading of them goes in your reply, not in the note.
- Notes are never edited or deleted. A change of mind is a new note with the date, and the newer one wins.
- The showroom writes likes, dislikes and comments to the same `notes.md`; don't record those twice.
- Never record anything that isn't about the design (passwords, other people's details).
