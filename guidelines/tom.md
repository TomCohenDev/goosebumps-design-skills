# Tom's house taste

What every Goosebumps skill reads before designing for Tom. It's his taste drawn from his own projects and feedback
(evidence: the private research 03, 04 and 05), plus every rule he has approved since. Where a rule and a draw from
the game conflict, the rule wins (SPEC §2, precedence); the floor (`floor.md`) beats both.

How it changes: `taste-log` records his feedback in his words (`.design/notes.md` per project, `~/.goosebumps/taste.json`
across projects). When the same note comes up in two projects, the AI proposes a rule; with his OK it's saved at once
in his taste record, and added here in the repo so it ships to every machine. A rule that a script can check gets a
check (the fade-up rule is checked by the showroom's `look.mjs`).

**Feeling** (SPEC §3.2; the axes and levers are in `feeling.md`)
- Professional and impressive together: voice (bold) 5-6 while risk stays at 3 or below.
- Awe at the goosebump moment: one peak in the arc, not awe everywhere.
- Default anti-feelings: never sentimental, never cheap.

**Visual**
- One saturated accent on calm neutrals. Colour means something (state, category, the correcting pen), never
  decoration. Each product keeps the colour from its own logo.
- His own brand: dark warm `#1D201F`, cream `#E0D0C1`, lilac `#BF95F9` as shapes and type, never a screen flooded
  with colour. No yellow or gold, no purple buttons.
- Client and product sites often use light paper grounds (`#fbfbf9`, `#F4EFE6`) and dot grids (18-28 px) instead
  of grain.
- Tinted shadows, never grey-black. Hard offset shadows in neo-brutalist work.
- Fonts by role: display, body, mono with tabular numbers for data, and optionally a hand-drawn layer for the
  "human" touch. Handwriting is never used for text that has to be read.
- A named physical metaphor per tool (film lab, ink on paper, instrument panel with cables), written into token
  names.
- Dashed outlines mean "not yet".
- Bigger base text than the default: about 17 px for body text (nykma's site went from 15 to 17 px, research 03).
  No faded or low-contrast text, no text over text.
- Hero and key sections centred. The main action is visible without scrolling on desktop. Cards are consistent
  and hard to miss. Flat structure beats accordions and tabs for short content.
- Balanced density: no cramped clusters and no empty bands.

**His own choices that look like AI tells** (so a critic doesn't flag them; see `ai-tells.md`)
- Light paper grounds on client and product sites (`#F4EFE6`) sit a few steps from the AI cream (`#F3EEE3`). His
  are chosen for the product; the tell is reaching for cream by default.
- IBM Plex with tabular numbers in his own dashboards and tools (research 04): a role choice for data, not a
  default for every page.
- Purple and lilac: his brand lilac and some of his products' colours are his own. The tell is the purple gradient
  or a purple button by default; his rule is still no purple buttons.

**Motion**
- One house easing: `cubic-bezier(.22,1,.36,1)` for reveals, `(.34,1.56,.64,1)` for overshoot pops,
  `(.5,0,.3,1)` for writing. Springs at roughly 170-340 stiffness and 12-20 damping, bouncy only for stickers and
  pops.
- **No default entrance, and never the fade-up rise** (opacity from 0 plus a short slide up). Tom, 2026-12-09: "the
  AI kind of tends to do this fade-in animation a lot, and I don't like that it automatically goes to that ...
  Sometimes we don't need animations at all for showcasing, sometimes we want like different animations, whole
  screen animations", and "the fade-up rise, it's way overused by AI in general. We need to be more creative than
  that." Each page picks a motion approach (`dice/pools/page-motions.json`: still, a whole-screen opening, a scroll
  scene, the page as an object, one moment, ambient, section entrances, between views, type in motion, physics),
  and "still" is a real answer. The past projects' small rises (8-30 px) are retired as a default.
- Hover and press at 160 ms; entrances, when a page has them, at 300-450 ms. Things arrive slow and leave quick:
  exits take 40-50% of the entrance time.
- Physical press feedback: squash, lean while dragging, shadow drops on press. A drag that lags behind the pointer
  feels broken, so only the lean eases.
- Animate only opacity, transform, filter and clip-path. Pause loops off-screen.
- The resting state is the finished state, so reduced motion, no-JS and thumbnails all show the end frame. For a
  pinned scroll scene, the reduced version can be a different layout: the chapters stacked as stills (research 06).
- Write every choreography as a timeline comment (`0-0.7s sketch · 2.3s thump · 2.45s badge`).
- Hand-drawn and alive as his own brand language: rough.js strokes, line boil, pen-draw reveals, ±1-2° tilts.
  Pen-writing is already his most reused signature (`ledger.md`), so a new signature doesn't default to it.
- A signature can be still: a control, an interaction or a layout that does the product's job memorably counts.
- When the game draws the "ambient" page motion, it stays at the edges, slow and with irregular timing (research
  06); it never becomes the blur blobs or grain he walked back (below).

**Copy inside designs** (research 05 §6; his firmest rules on words)
- No catchphrases. Clear, descriptive, concise: say what it does and how it works.
- Informative over salesy; direct and positive.
- Fewer labels and less chrome: he deletes eyebrow titles, tags and helper lines.
- Plain examples anyone recognises; nothing weird.
- One strong number, not a pile of them.
- A showcase passes when a non-technical person understands at a glance what the product does (research 05 §1.2).

**Interaction and states**
- Undo instead of confirm dialogs. Toasts that come in and leave on their own.
- Status in words, not spinners ("found 12 passages, writing an answer…").
- Every screen has designed empty, loading and error states. That's a known weak spot in his own apps, so the critic
  checks it.
- Hebrew and RTL are first-class: logical properties, mirrored motion and transform origins, paths drawn right to
  left, correct mixed-direction text.
- Mobile has to work, including tables (horizontal scroll), media grids and dashboards.

**Sound** (video and in-product)
- No cheap effects: no beeps, swipes, bells, ticking or pen sounds. Quiet neon-retro synthwave under the voice,
  never sentimental.

**Walked back: do not propose by default**
- Ambient decoration (blur blobs, grain, scroll snakes, parallax blobs), orchestrated moments on secondary pages,
  embedding the live product as a demo, generic SaaS furniture (logo strips, trust checklists, arrows between steps,
  floating WhatsApp buttons), self-writing handwriting as body text, hero cycles too fast to read.

**Known tensions** (05 §11)
- Static vs moving: decided by the surface mode and audience.
- Real UI vs reimagined UI: real on sites, may be enhanced in ads if it stays recognisable.
- Horizontal space: he asks for more and less, so the rule is balance.
- Demo labels: keep fictional content marked as fictional in a way that fits the design, instead of removing the
  label.
