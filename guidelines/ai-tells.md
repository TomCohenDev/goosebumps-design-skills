# AI tells

The looks and moves an AI designer reaches for when nobody stops it, which a reviewer reads as "made by AI"
(SPEC §6.7). **How to use this file:** before showing a direction, and in every critic round, run the quick scan
table against the code and the screenshots; for any hit, read its section and either change it or write down why
the brief calls for it.

**A tell is not banned.** Each one is a real style that some brief needs. The problem is landing on it by default,
because every agent with the same brief lands on it too (research 07 finding 4). If the brief, Tom's words or a
game draw truly calls for one, use it on purpose, say why in `DESIGN.md`, and still pass the mirror test
(`styles/README.md` rule 5).

Labels: **[tested]** measured in this set's own runs (research 07-10, small samples of fresh Opus agents) ·
**[convention]** designers' common knowledge and public skills' lists (research 01, 02), not measured here ·
**[Tom]** Tom has corrected it himself (SPEC §4).

## Quick scan

| # | Tell | Label | Spot it in code | Spot it in a screenshot |
|---|---|---|---|---|
| 1 | Warm cream paper, serif, terracotta or buoy orange | tested | ground hex in the list below; OKLCH L 0.93-0.97, C < 0.02, h 70-90 | a beige page, a soft serif, one orange-red |
| 2 | The default font cluster | tested | `font-family` or Google Fonts link names a face in the list below | Plex's squared curves, Fraunces's soft wedges, Bricolage's ink traps |
| 3 | The category's obvious concept | tested | the concept's name in `DESIGN.md` matches the bare agent's | "tide almanac", "fridge chart", "ledger paper" |
| 4 | The atlas's new defaults | tested | a card's suggested font or colour copied as given | cross-stitch, split-flap, Isotype, again |
| 5 | Strawman rejections | tested | rejected list says glass, clay, Memphis, Scandi | (process tell, read `DESIGN.md`) |
| 6 | Fade-up rise on every block | tested, Tom | `opacity:0` + `translateY`, `.reveal`, `data-aos`, `whileInView` | blank sections that fill in as you scroll; look.mjs finding |
| 7 | Calm and cosy, whatever the brief | tested | regular weights, low chroma, 400-700 ms eases on an "energetic" brief | panel words: "cosy, gentle, welcoming" |
| 8 | SaaS card kit | convention | three identical icon cards, logo strip, pill badge over the H1 | three-card feature row, logo strip, testimonial cards |
| 9 | Eyebrow, middot and arrow chrome | convention, Tom | small uppercase with `letter-spacing` ≥ 0.1em above headings; ` · ` joins; `→` after links | a label above every heading |
| 10 | Purple gradients and gradient text | convention, Tom | `linear-gradient` in hues 260-320; `background-clip: text`; indigo primary | violet-to-pink hero, purple buttons |
| 11 | Glassmorphism by default | convention | `backdrop-filter: blur()` on cards that aren't overlays | frosted cards on a colour blob |
| 12 | Near-black with one acid accent | convention | `#0B0B0B` or `#000` ground, one lime or neon accent, Inter | the "Linear look" on a product that isn't a dev tool |
| 13 | Ambient decoration and hover lift on everything | convention, Tom | blur blobs, grain overlay, parallax, `:hover { translateY(-2px) }` on every card | the page shimmers and floats with nothing to say |

## 1. Warm cream paper, serif, terracotta or buoy orange [tested]

- **Looks like:** a warm off-white ground, a soft serif display, one warm orange-red accent. Measured grounds:
  `#F6F0E4` (family app, 3/3 runs, to the digit), `#F7F5F0` with rules `#D9D4C7` (accounting, 2/2), `#F2EDE3`,
  `#F1EADB`, `#F3EEE3` (surf school, 3/3) (research 07, 08). Accents: `#C8431F`, `#E0522B`, `#C2410C`, "buoy
  orange" in 3/3 surf runs (research 08). Bookkeeping brief: an ivory ledger with green-black ink and oxblood in
  6/6 pages (research 09). frontend-design names `#F4F1EA` with terracotta `#D97757`; huashu calls it "Claude's own
  palette" (research 01) [convention].
- **Why it reads as AI:** it is the model's own resting palette. Three runs hit the same hex to the digit.
- **Instead:** set the palette from the feeling brief (`feeling.md` §2) and the roles in `color.md` §1; try the
  temperature and wild-card schemes (`color.md` §9). Tom uses light paper grounds on purpose in client work
  (`#fbfbf9`, `#F4EFE6`, SPEC §4): a paper ground chosen for a reason is fine; the trio arriving together unasked is
  the tell.

## 2. The default font cluster [tested]

- **Looks like:** Fraunces, IBM Plex Sans and Mono, Bricolage Grotesque, Atkinson Hyperlegible (research 07);
  Newsreader, Young Serif, Instrument Serif, Source Serif 4, Public Sans, Figtree, Archivo, and Bagel Fat One for
  any "riso flyer" (research 08 baselines). Atkinson survived the atlas in 4 of 24 directions (research 08).
  [convention] Inter on anything SaaS (`styles/digital-ui.md`, Precision dark SaaS).
- **Why it reads as AI:** these faces are what the model reaches for in every category, so they mark the page as
  unchosen. frontend-design's list names the same cluster (research 07 finding 5).
- **Instead:** pick type for the feeling (`feeling.md` §6) within the chosen card's character, and treat the card's
  own suggestion as one option among many (`styles/README.md` rule 7). The game may draw display and body faces
  from `dice/spaces/fonts.json`. Plex with tabular numbers in Tom's own data dashboards is his choice (research 04);
  Plex as the voice of a marketing page is the tell.

## 3. The category's obvious concept [tested]

- **Looks like:** risograph fridge chart (family app), Swiss ledger paper (accounting), tide almanac (surf school),
  quiet linen (pilates, research 10). Asking for three directions doesn't help: two surf runs gave the same three
  (Tide Table, Dawn Patrol on dark slate, a riso flyer) in the same order (research 08).
- **Why it reads as AI:** sensible and predictable. Every agent with the brief makes it, "which is the definition of
  a templated design" (research 07 finding 4).
- **Instead:** name it out loud, then beat it with a reason or avoid it (`styles/README.md` rule 2); shortlist 12+
  styles from 6+ families, start from the seeded shortlist (rule 8), and run the mirror test (rule 5).

## 4. The atlas's new defaults [tested]

- **Looks like:** with the atlas but no chance, runs agreed on new answers: a cross-stitch "Family Sampler" on
  linen (`#D6CCB6`-`#DDD8CB`) with Pixelify Sans and an Isotype direction (3/3); split-flap "Next Set" boards with
  Barlow Condensed and flap amber (3/3); dot-matrix green-bar and Penguin covers for accounting (2/2) (research 08).
- **Why it reads as AI:** a fixed atlas searched the same way has a most-likely answer too.
- **Instead:** seeded shortlist (rule 8, tested: 8 distinct cards across 9 directions), the second mirror agent
  that searches the atlas (rule 5), and your own font and colour within the card (rule 7).

## 5. Strawman rejections [tested]

- **Looks like:** the "rejected" list is glassmorphism, claymorphism, Memphis and Scandi minimal, or dark
  glass/neon and indigo Tailwind, in nearly every run (research 07 findings 1-2).
- **Why it reads as AI:** easy to dismiss, so nothing was really considered.
- **Instead:** reject styles that were genuinely in the running and cite the card's risk (`styles/README.md` rule
  4). With the atlas, 8/8 runs did this (research 08).

## 6. The fade-up rise on every block [tested, Tom]

- **Looks like:** each section or card starts at `opacity: 0; transform: translateY(20-40px)` and rises in on
  scroll, often staggered (IntersectionObserver, AOS, Framer's `whileInView={{ opacity: 1, y: 0 }}`).
- **Measured:** the first showroom used it in 4 of 4 directions, 100 elements in one (research 10). frontend-design:
  "fade-and-slide-up entrances on each section and hover transitions on every card… read as AI-generated"
  (research 01). Tom: "the fade-up rise, it's way overused by AI in general. We need to be more creative than
  that." (SPEC §4)
- **Spot it:** `look.mjs` flags any element whose first frame is opacity < 0.5 plus a move. Content hidden until a
  script runs is also a floor finding (`floor.md`, research 09).
- **Instead:** pick a page motion approach (`dice/pools/page-motions.json`): still, whole-screen opening, scroll
  scene, page as an object, one moment, ambient, section entrances (each a different kind), between views, type in
  motion, physics. The rerun gave four approaches and zero fade-ups (research 10). "Still" is a real answer.

## 7. Calm and cosy, whatever the brief [tested]

- **Looks like:** on a brief asking for energy 6, baseline pages rated energy 3 in every round, with panel words
  "cosy, gentle, welcoming" and "warm, inviting, editorial" (research 09, Ember).
- **Why it reads as AI:** the safe middle. The page avoids every risk, so it hits no target.
- **Instead:** set each lever for the target (`feeling.md` §2.3 Energy, §2.11 conflicts) and check with the panel
  (`feeling.md` §7).

## 8. SaaS card kit [convention]

- **Looks like:** a big-number or gradient hero (frontend-design names it as the hero to avoid); a pill badge above
  the H1 and one coloured word in it; three equal feature cards with an icon in a rounded square; a logo strip; a
  1-2-3 "how it works" with arrows; testimonial cards; `rounded-lg` and an accent rail on every card; everything
  centred; emoji section markers (research 01 on frontend-design and the Paralect test; research 02 on the artifact
  design list).
- **Why it reads as AI:** it follows a template's anatomy instead of the category's. The Paralect test's "most generic page"
  also invented a "6,000+ designers" logo strip, which breaks the honesty floor.
- **Instead:** show the real product as a live element (SPEC §2.6); build from where real sites in the category
  put the action (research 01, Hallmark). Tom walked back logo strips, trust checklists and arrows between steps
  (SPEC §4). His centred hero and consistent, hard-to-miss cards are deliberate (SPEC §4); centring everything is
  not.

## 9. Eyebrow, middot and arrow chrome [convention, Tom]

- **Looks like:** a small tracked-caps label above every heading (`text-xs uppercase tracking-widest`), meta strings
  like `Design · Build · Ship`, `→` appended to every link, mono data labels as decoration, `#0B0B0B` as black
  (research 01, frontend-design's list; Impeccable bans eyebrows outright).
- **Why it reads as AI:** chrome that says nothing the heading doesn't. Tom deletes eyebrows, tags and helper lines
  across projects (research 05 §6.4; SPEC §2.7). Hebrew has no capitals, so the device doesn't even translate.
- **Instead:** let the heading carry it. Keep a label only when it carries information the reader needs.

## 10. Purple gradients and gradient text [convention, Tom]

- **Looks like:** a violet-to-pink or blue-to-purple hero field, headline words in `background-clip: text` gradient,
  indigo or violet primary buttons. The atlas calls the purple-pink aurora "the single most recognisable
  AI-startup and AI-generated look right now" (`styles/digital-ui.md`).
- **Why it reads as AI:** colour without an idea. Gradient text also loses contrast: mathbooklm's gradient word
  fades to about 1.2:1 on its last letters (research 06).
- **Instead:** accent from the product's own logo, one saturated accent on calm neutrals, colour for meaning first
  (SPEC §4, `color.md` §1). Tom: no purple buttons (SPEC §4, research 05 §4.2).

## 11. Glassmorphism by default [convention]

- **Looks like:** `backdrop-filter: blur(12-24px)` cards with a 1px white border at 15-20% and 16-24 px radius,
  floating over a gradient or blobs (`styles/digital-ui.md`, Glassmorphism).
- **Why it reads as AI:** part of the AI-default cluster (glass card on a purple gradient); its card rates cliché
  "high". Text contrast drifts with whatever is behind it.
- **Instead:** glass only for overlays on media (menus, sheets, toolbars), with a solid fallback for reduced
  transparency, or a material that belongs to the product (`styles/material-and-3d.md`, `print-and-craft.md`).

## 12. Near-black with one acid accent [convention]

- **Looks like:** `#0B0B0B` or pure black, grey text at 2-3 opacities, one lime or neon accent, Inter, hairline
  borders, a faint radial glow (research 01, frontend-design; `styles/digital-ui.md`, Precision dark SaaS). The
  measured cousin: "Dawn Patrol" on dark slate came second in both surf runs (research 08).
- **Why it reads as AI:** the default for anything AI, dev-tool or B2B, applied whether or not the product is.
- **Instead:** if dark fits, build it as its own palette (`color.md` §8: no pure black, `#121212` or lighter,
  accents desaturated 20-40%). If acid fits, use the Acid graphics card on purpose (`styles/maximal-and-anti-design.md`).

## 13. Ambient decoration and hover lift on everything [convention, Tom]

- **Looks like:** blurred colour blobs, a grain overlay, parallax layers, a 2 px lift and shadow on every card's
  hover (taste-skill requires it; frontend-design calls it an AI tell, research 01 gap 9).
- **Why it reads as AI:** motion and texture with no purpose. Tom walked back blur blobs, grain, scroll snakes and
  parallax blobs (SPEC §4).
- **Instead:** every motion has a nameable purpose (SPEC §6.3). Spend boldness in one place: the signature moment
  (SPEC §5). Hover and press still respond, in the direction's own language (SPEC §4 press physics).
