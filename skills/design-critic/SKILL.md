---
name: design-critic
description: Use when asked to review, critique or check a design, page, screen, mock-up, site or screenshot ("what do you think", "is this good", "review this UI"), before telling the user a UI change is done, and after each section is built. Looks at the real render at phone, tablet and desktop widths, then reports at most three problems per round with evidence.
---

# Design critic

A constant critic that looks at the real render, not the code alone, and catches what a quick look misses: the
small misalignment, the faded text, the page that could belong to any company. Paths below start at
`${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin folder; if you read this file straight from the repo and see it
unfilled, it means the repo root.

## Each round

1. **Know whose taste it is.** Run `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"` in the project folder and read
   `${CLAUDE_PLUGIN_ROOT}/guidelines/tom.md`. A choice the user made on purpose (their notes, `.design/DESIGN.md`) is not a
   finding; a choice they rejected before is.
2. **Shoot it.** `node "${CLAUDE_PLUGIN_ROOT}/tools/critic/shoot.mjs" <url or html file>` renders 375, 768 and
   1440 px at rest, dark mode if there is one, and motion frames at 0.3, 1 and 3 s. Open `sheet.png` and look at
   it before reading the measurements. For a screenshot the user shared, look at the image itself.
3. **Taste pass first, before any checklist**, so the rules don't anchor your eye:
   - three words for how it feels, and how far that is from the feeling brief (`DESIGN.md`, `feeling.md`);
   - **authored or interchangeable?** Name the element that would survive swapping the logo for a competitor's. If
     nothing would, "interchangeable" is a finding, and the evidence is what you looked for and didn't find;
   - the signature moment: present, in the first screen at phone width, placed where the product does its job,
     smooth;
   - "safe but forgettable" is a real finding with a severity.
4. **Rules pass.** `shoot.mjs`'s FINDINGS are measured: fix or justify each. Its CHECKS need your eye: confirm or
   dismiss each by looking at the shot (a 3 px near-miss is a real misalignment more often than not; small ones
   count). Then run down `${CLAUDE_PLUGIN_ROOT}/guidelines/floor.md` and the quick scan in
   `${CLAUDE_PLUGIN_ROOT}/guidelines/ai-tells.md`. Also: the page ends with an action, every endless loop can be
   paused, media stays within budget, honesty labels are visible to everyone.
5. **The game's draws are judged on the floor only.** If `.design/rolls.md` exists, run
   `node "${CLAUDE_PLUGIN_ROOT}/tools/roll.mjs" --verify` first. A drawn decision can be flagged for a floor failure,
   never for taste; suggest how to make it work, not how to undo it. A log that doesn't verify, a drawn value missing
   from the build, or a drawn word whose idea (in `DESIGN.md`) isn't visible, is a finding.
6. **Score the eight axes**, 1-5, one line of evidence each: clarity in 5 seconds, hierarchy, feeling, fit to the
   user's taste, specificity (authored or interchangeable), signature, states and edges, accessibility and
   performance.
7. **Report the three worst problems, no more**, most severe first:

   | # | Severity | Before | After | Why | Evidence |
   |---|---|---|---|---|---|
   | 1 | high | what it is now | the specific change | what it costs the user | sheet region, file:line, or a measured number |

   No finding without evidence. Everything else waits for the next round.
8. **Fix, shoot again, repeat**: at least two rounds before showing the user a build you made. When you were only
   asked for a review, report and offer the fixes instead.

## Hand-offs

Code-level UI rules: `web-design-guidelines`. A full WCAG 2.2 audit: `design:accessibility-review`. Conversion:
`cro`. Copy: `copy-editing` or `humanizer`. This skill replaces `design:design-critique`.

## Common mistakes

| Mistake | Instead |
|---|---|
| Ten findings in one round | three, the worst; the rest next round |
| "Feels generic" with no evidence | name what a competitor's logo swap would leave standing, or that nothing would |
| Reviewing the code without rendering | shoot first; the render is the product |
| Flagging a drawn decision as ugly | judge draws on the floor only; suggest how to make them work |
| Calling the user's own deliberate choice an AI tell | check their notes and `tom.md` first |
