# The floor

What every Goosebumps design meets before taste, style or chance count (SPEC §6.7). **How to use this file:** run
down the checklist before showing a direction or a built section; a miss is a finding whatever the style, the
feeling or the game drew.

**The floor comes first.** In SPEC §2's precedence, accessibility, performance, legibility and honesty sit above
Tom's words in the brief, the game, the surface mode and house taste, and are never traded away. A game draw is
built so it passes (a drawn big numeral is placed so it never makes text over text), the script redraws values
that fail it (a display font without Hebrew for an RTL product, SPEC §5.5), and the critic judges drawn decisions on
the floor only (SPEC §6.4). Bold never means low contrast or flashing (`feeling.md` §2.6).

**Code-level rules are delegated.** Semantic HTML, form attributes, focus code, image attributes, motion hygiene in
code and the rest belong to the `web-design-guidelines` skill, the last gate after every build; they aren't restated
here (SPEC §7). Formal WCAG audits go to `design:accessibility-review`, charts to `dataviz`, copy to the copy skills.

Labels: **[standard]** WCAG 2.2 or a CSS spec · **[Tom]** his house taste or repeated corrections (SPEC §4,
research 05) · **[tested]** caught in this set's own runs or tools (research 06, 09, 10) · **[convention]**
designers' practice; where no research backs the number, treat it as a proposal for Tom's review.

## Hierarchy

- One primary action per screen, visible without scrolling on desktop. [Tom]
- A non-technical person can say what it is and what to do within 5 seconds (critic axis 1, SPEC §6.4). [Tom]
- Greyscale test: hierarchy, primary action and reading order hold with hue removed (`color.md` §2). [convention]
- The signature and its payoff are in the first screen at phone width, not only desktop (research 06). [tested]
- No text over text and no UI covering the content. [Tom]
- Every page ends with an action: no dead links, no demo that lands on an empty state (research 06). [tested]

## Contrast and colour (detail: `color.md` §5)

- Text 4.5:1; large text (24 px, or 18.7 px bold) 3:1 (1.4.3 AA). [standard]
- Components, states, focus indicators and graphics needed to understand content 3:1 (1.4.11 AA). [standard]
- Colour is never the only cue: add text, an icon, a shape or a position (1.4.1 A). [standard]
- Focus visible (2.4.7 AA); aim for the 2.4.13 numbers: a 2 px ring with 3:1 change. [standard, convention]
- No faded or low-contrast text, disabled-looking body copy included. [Tom]
- No text loses contrast to an effect: gradient text, glass, video, light-on-light rows (kitshn, mathbooklm,
  research 06). [tested]
- Every scheme passes in light and dark before it's shown; `check.mjs` checks the WCAG pairs (`color.md` §9). [tested]
- State colours differ by at least 0.15 OKLCH L, and the CVD simulation is clean (`color.md` §5). [convention]
- APCA is a second look for thin text and dark mode, never a substitute for WCAG 2.2. [standard]

## Type scale and measure

- Bigger base text than the default; nykma's body went from 15 to 17 px after Tom's notes (research 03, 05 §3.1). [Tom]
- One type scale with a fixed ratio; no one-off sizes. Ratio sets voice: 1.125-1.2 quiet, 1.5+ bold (`feeling.md`
  §2.6). [convention]
- Body measure 45-75 characters per line (`max-width` about 60-70ch). [convention]
- Text still works with line height 1.5, paragraph spacing 2×, letter spacing 0.12em, word spacing 0.16em
  (1.4.12 AA), and at 200% zoom (1.4.4 AA). [standard]
- Handwriting and display faces never set text that has to be read. [Tom]
- Tabular numbers for data and anything that counts. [Tom]

## Spacing and layout

- One spacing scale (a 4 or 8 px base); every gap comes from it. [convention]
- Balanced density: no cramped clusters, no dead empty bands. [Tom]
- Repeated elements match (cards look the same), and small misalignments count as findings (SPEC §6.4). [Tom]
- Content reflows at 320 CSS px wide with no two-way scrolling (1.4.10 AA). [standard]

## States

- Every screen has designed empty (with what to do first), loading and error states; apps add partial success and
  permission denied (SPEC §4; Tom's factory requires six states, research 04). [Tom]
- Errors keep what the person typed and say how to recover (research 04). [Tom]
- Status in words over spinners ("found 12 passages, writing an answer…", SPEC §4). [Tom]
- Hover and press respond on every control, 160 ms; things that look interactive are (SPEC §4). [Tom]
- Undo instead of confirm dialogs; toasts leave on their own. [Tom]

## Accessibility

- Keyboard alone works: skip link first, every control reached in page order with a visible ring, no traps
  (2.1.1, 2.1.2 A; research 04). [standard]
- Focus is never hidden behind sticky headers or banners (2.4.11 AA). [standard]
- Targets at least 24×24 CSS px (2.5.8 AA); 44 px for main touch controls, as Tom's projects use. [standard, Tom]
- Every drag (spin, swipe, reorder) has a single-pointer alternative (2.5.7 AA). [standard]
- Reduced motion rests on a designed end frame, the most informative one, not frame 0: keep opacity and colour
  state changes, drop spatial movement (SPEC §4, §6.3; research 06). [Tom]
- The rest state is the finished state: no content hidden until a script or scroll runs. Two of 15 test pages
  built blind were broken, one with its hero behind a script; `look.mjs` flags "hidden at rest" (research 09). [tested]
- 2.2.2 Pause, Stop, Hide (A): motion that starts by itself, lasts over 5 s and sits beside other content gets a
  pause or stops (tomcohen.dev's hero loop failed this, research 06). [standard]
- 2.3.3 Animation from Interactions (AAA, adopted here, SPEC §7): interaction-triggered motion can be turned off;
  honour `prefers-reduced-motion`. [standard]
- Nothing flashes more than three times a second (2.3.1 A). [standard]
- Honesty labels ("fictional", "spec ad") are visible to everyone, not only screen readers (research 06). [tested]

## Performance

- Animate only `opacity`, `transform`, `filter` and `clip-path`. [Tom]
- Pause loops off-screen and in hidden tabs; stop `requestAnimationFrame` at rest (research 04). [Tom]
- Smooth on a mid-range laptop; slow the motion to 10% in DevTools to find what's off (SPEC §6.3). [Tom]
- Media budget: poster frames, compressed video, a per-image byte cap, heavy libraries only where used (nykma about
  15.6 MB by the ad wall, research 06). [tested]
- Reserve space for media and late content; keep layout shift under 0.1 (Core Web Vitals "good"). [convention]
- Blur and `backdrop-filter` are GPU-heavy: limit the area, fall back to solid (`styles/digital-ui.md`). [convention]

## RTL and Hebrew

- `lang="he"` and `dir="rtl"` on the root; `dir="auto"` on user-written content (research 04). [Tom]
- Logical properties only (`margin-inline-start`, `inset-inline`, `text-align: start`). [Tom]
- Mirror motion, transform origins, masks, gradients and keyframes; paths draw right to left (SPEC §4, research
  03). Arrows and back icons mirror; play and checkmarks don't. [Tom, convention]
- Mixed Hebrew and English set correctly; code, IDs and numbers stay LTR (research 05 §3.4). [Tom]
- Hebrew display type: near-zero tracking (−0.01em where English took −0.06em), often a step larger (research 03).
  No tracked-caps devices: Hebrew has no capitals. [Tom]
- Every font has Hebrew glyphs (Plex Sans Hebrew, Heebo, Noto Sans Hebrew, Rubik, Assistant, research 04). [Tom]

## Mobile

- No sideways page scroll at 320-430 px; `look.mjs` caught a page 1383 px wide on a phone (research 10). [tested]
- A viewport meta tag is present; without it the phone shows the desktop zoomed out (`look.mjs`). [tested]
- Tables scroll sideways inside their own frame and are never cut off. [Tom]
- No collisions: toggles over headings, header buttons over the canvas (research 06). [tested]
- Check at 375, 768 and 1440 px (SPEC §6.4) and 320 px for reflow. [Tom, standard]
- Safe-area insets on notched phones (`env(safe-area-inset-*)`). [convention]

## Honesty

- No invented numbers, testimonials, logos or reviews; unknown facts are `[placeholders]` (SPEC §2.8). [Tom]
- Demo content is marked fictional in a way that fits the design. No false urgency, pre-checked boxes or
  confirmshaming. [Tom]

## How it's checked

`check.mjs` (schemes, WCAG pairs) and `look.mjs` (hidden at rest, wider than a phone, missing viewport, script
errors, broken images, fade-ups) in the showroom; the critic on rendered screens (SPEC §6.4);
`web-design-guidelines` on the code; `design:accessibility-review` for a formal audit.
