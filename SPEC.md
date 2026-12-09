# Goosebumps: spec

The skill set is called **Goosebumps**; its repo is `goosebumps-design-skills`. A **goosebump** is the one signature
moment each product gets, and `goosebump` is the skill that invents it.

Status: **spec, not built yet.** Written 2026-11-30 from private research reports (see §11). Nothing in
`skills/` exists yet; each skill gets built and tested one at a time (see [Build plan](#9-build-plan)).

## 1. What this is

A set of Claude skills that work as a UX/UI designer, design reviewer and constant design critic for anything with a
UI: marketing sites, SaaS apps, dashboards, tools, mobile and desktop apps, slides and video frames. It encodes Tom's
design methodology, not one product's design.

Most public designer skills aim for a professional product and stop there. Several actively discourage motion
("NEVER add animation unless explicitly requested"), and the ones that guarantee a wow moment pick it from a fixed
catalogue, so the wow ends up templated too. This set keeps the professional floor and adds one thing the others
don't do: **for every product it invents a signature moment that comes from that product's own world**. That's the
kind of idea that today usually comes from a human designer. It also checks that the moment is smooth, fast,
accessible and honest.

### Goals

1. Every UI the agent designs or reviews clears a professional floor: hierarchy, clarity, accessibility, performance,
   mobile, RTL.
2. Every product gets one bespoke signature moment, plus a written spec for it, placed where the product does its job
   or where the visitor decides.
3. The critic runs on the rendered UI (screenshots at several widths, motion captured), not just code, and treats
   "safe but forgettable" as a defect.
4. Tom's taste is written down, and every agent starts from it. His corrections get recorded so they aren't
   repeated.
5. The set follows the rules of [claude-skills](https://github.com/TomCohenDev/claude-skills): known sources, pinned,
   read in full, one job per skill, no hooks or binaries.

### Non-goals

- Copywriting, conversion, signup, onboarding flows, charts, formal WCAG audits, design-system documentation and
  dev handoff. Installed skills already do these (see [§7](#7-neighbours-delegate-dont-duplicate)); this set hands
  off to them.
- Generating images, video or music. The social-media-skills tools do that; this set only directs the design.
- A theme library or catalogue of ready-made effects. The wow catalogue in [§5.3](#53-wow-catalogue-mechanisms-not-presets) is for studying how
  moments work, never for picking one off the shelf.

## 2. Principles

These are the rules every skill in the set follows. Each one cites its evidence in `research/`.

1. **Professional and impressive at the same time.** Tom's most frequent pairing: "super grabbing but still
   professional looking", "professional yet very dynamic". Flashy without credibility gets rejected, and so does
   polished but flat. (05 §1.1)
2. **One signature per product, drawn from its own world.** Tom's sites already work this way: barbell plates load,
   a pilates carriage glides, nail polish paints from cuticle to tip, a ghost cursor demos the product, ink writes the
   answer back on the student's canvas. Find the product's physical metaphor or core verb, then make the motion
   explain it. (03 recurring move 1, 04 "wow moments in functional UI")
3. **The wow lives in the hero and at the moment of value; the furniture around it stays quiet.** Tom keeps cutting
   orchestrated moments on secondary pages and removing containers, badges and nags, while the signature itself
   survives. (03 "Things he walked back", 04 walk-back table)
4. **Motion is smooth, explains something, and never lags.** Pop-in and pop-out with no transition is his most common
   complaint. Lag on a mid-range laptop kills the wow. Decoration is not animation. (05 §2.2, §2.8, §2.10)
5. **Ambient beats gimmicky interaction.** "I hate the interactive element … I prefer it being something that moves
   automatically." A self-playing demo that the visitor can take over is the house pattern. (05 §2.3, 03 move 4)
6. **Show the real product.** Rebuild the product's own UI as a live, moving element instead of a screenshot or an
   invented example UI. Ads may enhance it but must stay recognisable and true. (05 §1.3)
7. **Clear words.** No catchphrases, informative over salesy, direct, fewer labels and eyebrows. Copy itself is
   handed to the copy skills, but the critic flags chrome and slogans. (05 §6)
8. **Honest delight.** A wow moment never fakes progress, invents proof, manufactures urgency, blocks the user or
   delays a task. Demo content is labelled fictional in a way that fits the design. This follows Tom's global
   rules. (02 gap 10, 05 §11.4)
9. **Options first, and the user decides.** For any new direction, show several genuinely different options (Tom
   asks for 3 to 6) as live mock-ups the user can scroll, watch animate and recolour, let them pick and mix, then
   build. Plan or storyboard motion before coding it. See [§6.9](#69-showroom-the-user-sees-plays-with-and-decides).
   (05 §8.1, §8.2)
10. **Write down what he says.** Every like, dislike and correction goes into the project's design log, so the next
    session starts from it. (05 §8.7)
11. **16.6% of the UI is left to chance.** Great design has a little randomness in it. Building a UI is played as
    a game: the goal is the best design, and one sixth of all its decisions are drawn by a script from a real random
    source, never by the AI. See [§5.5](#55-the-game-166-of-the-ui-is-random).
12. **Search the whole map of styles, don't recall the usual five.** The agent knows about 400 named styles but,
    left alone, considers the same handful and gives every agent the same answer. Directions come from a style
    atlas, across families. See [§3.1](#31-the-style-atlas).
13. **Design for a feeling, on purpose.** Every UI starts from what someone should feel when they see it (playful,
    serious, boutique, calm, unique) and every visual lever is set to produce that feeling. The feeling is then
    checked, not assumed. See [§3.2](#32-the-feeling).

### Precedence when rules conflict

The sources disagree (custom easing yes or no, hover lift on every card or never). The set resolves conflicts in
this order:

1. **Floor:** accessibility, performance, legibility, honesty. Never traded away.
2. **Tom's words in the current brief or project log,** including the feeling brief (§3.2).
3. **The game** (§5.5): a decision the script drew at random is not the AI's to change.
4. **Surface mode** (§3): what kind of screen this is.
5. **Signature budget:** one signature, placed by §5.
6. **House taste** (§4): Tom's defaults.
7. **Public-skill advice.**

## 3. Surface modes

Ambition depends on the surface, not on the project. Adapted from Impeccable's modes and checked against what Tom
does. (01 §3 A1, 04 "tools vs marketing pages", 05 §1.5)

| Mode | Surfaces | Motion budget | Where the signature goes |
|---|---|---|---|
| **Show** | landing pages, portfolios, launch pages, ads, video | Full. Things move; a still screen reads as unclear. Never idle in ads, every 2-4 s something changes. | Hero, scroll story, conversion moment |
| **Explain** | docs, course pages, slides, onboarding, enterprise pages | Calm. Motion only where it teaches (diagrams that draw, simulations). Enterprise readers get static cards. | The one concept that's hard to explain |
| **Operate** | SaaS apps, dashboards, editors, internal tools | Fast and functional. 70-250 ms transitions, no motion on anything used 100+ times a day or triggered by keyboard. | The moment the product delivers value (answer appears, job finishes, item ships), expressive on first use and milestones and instant afterwards |
| **Native** | iOS, Android, Flutter, desktop shells | Platform physics: springs, gestures, haptics, shared-element transitions. | The gesture users touch most, done at 120% |

A product usually has more than one mode: a marketing site in Show, an app in Operate. Each surface is judged by its
own mode.

### 3.1 The style atlas

**The problem, measured** (research 07). Asked to list design styles, a fresh agent names about 400: Bauhaus,
Plakatstil, Polish poster school, risograph, xerox art, cut paper, Metro, Liquid Glass, Frutiger Aero, teletext,
wabi-sabi, HUD and FUI, named designers' styles. Given an actual brief, it uses almost none of them. Three fresh runs
of the same family-app brief all chose a "risograph fridge chart" on the same paper colour (`#F6F0E4`, to the digit)
with mostly the same fonts. Two runs of an accounting dashboard both chose "Swiss ledger paper" on `#F7F5F0` with IBM
Plex. Every run "considered and rejected" nearly the same four options, glassmorphism, claymorphism, Memphis and
Scandi minimal: easy strawmen rather than real contenders. Knowing styles isn't the gap. Searching them is.

**The atlas.** `guidelines/styles/`, one file per family, each style a short card:

| Field | Contents |
|---|---|
| Name and aliases | e.g. Neo-brutalism / Neubrutalism |
| Family | one of the families below |
| Traits | type, colour, layout, texture, shape, and how it **moves** (every style has a motion signature: Swiss snaps on a grid, paper cut-outs slide and cast shadows, terminal types, neon flickers) |
| Mechanism | why it works and what it signals |
| Fits / fails | by surface mode (§3), audience and density |
| Risks | contrast, legibility, performance, cliché level today |
| Verified references | real sites, products or works, with links checked when the card is written |
| Feels like | its default position on the feeling axes (§3.2), e.g. neo-brutalism: playful-serious 3, bold 6, crafted-mass 4, approachable 6 |
| Tom's history | where he has used it (neo-brutalism on kitshn and tick3d, terminal on nykma, hand-drawn on tomcohen.dev, paper and ink on MathbookLM and teach, neon on nightwing) |

**Families** (first draft, about 150-200 styles in all): historic movements · posters and print traditions · print
and craft (risograph, letterpress, halftone, cut and torn paper, scratchboard, scrapbook, zine, xerox, blueprint) ·
digital-era UI (skeuomorphism, flat, Material, Metro, neumorphism, glass, clay, bento, aurora) · retro computing ·
web subcultures · editorial and type-led · hand and human (doodle, sketchy, scratchy pen, naive, marker) ·
regional and cultural traditions (including Hebrew typographic traditions) · interface fiction (HUD, FUI, mission
control) · material and 3D (clay, inflated, chrome, holographic, low poly, voxel) · organic and ecological ·
maximal and anti-design (Memphis, new ugly, anti-grid, acid graphics).

**How the skills use it.**
1. **Shortlist by search, not by memory.** Filter the whole atlas by objective fit (surface mode, audience,
   density, RTL), then write down a shortlist of at least 12 styles from at least 6 families before choosing
   anything.
2. **Name the obvious answer.** Every brief has a category default (risograph for a family app, Swiss ledger for
   accounting). The agent names it out loud, then either beats it with a reason or avoids it.
3. **Directions come from different families.** The 3-6 directions shown to Tom never share a family, and blends
   are allowed ("Swiss grid with paper cut-outs").
4. **Rejected alternatives are real contenders.** "Rejected glassmorphism" doesn't count as having considered
   anything.
5. **The literal mirror test, twice.** Before showing directions, run the bare brief through two fresh agents: one
   without this set and one that searches the atlas. Any direction that matches either answer is changed, and the
   change is named. (The atlas test showed why: agents using the atlas agree with each other on new defaults.)
6. **The game can draw a style.** "Style influence" is one of the global decisions on the board (§5.5). When it's
   drawn, the script picks a random card from the whole atlas and the design has to work it in.
7. **Card suggestions are examples.** A card's suggested fonts and colours are what every agent reading it would
   pick, so they're a starting point, not the answer.
8. **Start from a seeded shortlist.** `roll.mjs --shortlist` draws 6 cards, from the project seed, out of the atlas
   cards that fit the surface mode (and aren't poor in RTL for a Hebrew product). They join the shortlist, and at
   least one direction shown to Tom is built from a drawn card. One draw per project; only Tom asks for another,
   which never repeats earlier cards. It's logged in `.design/rolls.md` and checked by `--verify`. This is chance in
   the search, on top of the 16.6% game on the UI's decisions, which is unchanged (Tom, 2026-12-09: "the
   randomness should be in the UI decisions as well").

**Building it.** A research pass drafts the cards with checked references; Tom reviews them family by family. The
atlas is reference material (§6.7), so it isn't a skill, and it grows: when Tom names a style the atlas lacks, it
gets a card. First draft built 2026-12-09: 194 cards in 14 families (`guidelines/styles/`), 531 of 532 reference
links loading.

**Tested** (research 08). With the atlas, every run named the category default, shortlisted 18-24 styles from 8-12
families, rejected real contenders instead of strawmen, and dropped the AI-default look (no cream paper, Fraunces or
Plex in any direction). But runs of the same brief still agreed with each other: three of three family-app runs
chose a cross-stitch sampler on linen with the same display font, and three of three surf-school runs chose a
split-flap board. A fixed atlas searched the same way has a most-likely answer too. Rules 5 and 7 above are the
fix that doesn't need chance, and rule 8 adds the chance. Rerun with seeded shortlists, three surf-school runs gave
8 different cards across 9 directions, none of them the split-flap board, each led from a different family.

### 3.2 The feeling

People judge how appealing a page looks within about 50 milliseconds, before they read a word (Lindgaard et al.,
2006). That study measured overall appeal, not specific feelings, but the first look clearly sets a tone: playful
or serious, cheap or boutique, safe or edgy. Goosebumps treats that feeling as a design input with a target,
levers and a check, the same as layout or colour.

**1. The feeling brief.** The brief gains a fifth question: *what should someone feel in the first five seconds,
and what should they feel after using it?* The answer is set on fixed axes, each a 1-7 scale (a semantic
differential, Osgood 1957), plus up to two **anti-feelings**: what it must never feel like.

| Axis | 1 ↔ 7 |
|---|---|
| Mood | serious ↔ playful |
| Temperature | cool, clinical ↔ warm, human |
| Energy | calm ↔ energetic |
| Make | mass-made ↔ boutique, crafted |
| Price | accessible, everyday ↔ premium, exclusive |
| Voice | quiet ↔ bold |
| Hand | precise, machine ↔ handmade, imperfect |
| Novelty | familiar ↔ unique, strange |
| Risk | safe, trustworthy ↔ edgy |
| Age | mature ↔ youthful |

Example: a boutique bakery might target warm 6, crafted 7, premium 5, calm 3, unique 5, with "cheap" and
"corporate" as anti-feelings. Tom's own recurring targets go into `guidelines/tom.md`: professional and impressive
together (bold 5-6 while risk stays at 3 or below), awe at the goosebump moment, never sentimental, never cheap.

**2. The levers.** `guidelines/feeling.md` maps each axis to the design levers that move it, so a feeling turns
into concrete decisions:

| Lever | What it does to the feeling |
|---|---|
| Colour | saturation and brightness move feeling more reliably than hue does (Valdez & Mehrabian, 1994): more saturation reads more energetic, while more brightness reads calmer and more pleasant, so they don't push energy the same way; palette size (fewer hues reads restrained, more reads playful: designers' convention, untested); temperature; contrast range |
| Type | classification (grotesk, humanist, serif, slab, mono, script), weight, width, roundness of terminals, x-height, tracking, case. Small caps and wide tracking read boutique; heavy rounded type reads friendly |
| Shape | people like curved shapes more than angular ones on average (Bar & Neta 2006 and later meta-analyses); "rounded reads friendly, angular reads precise or aggressive" is designers' convention built on that, not a tested finding. The bouba/kiki effect is about matching sounds to shapes (§5.7). Corner radius; symmetry versus deliberate imbalance |
| Space and density | generous space reads premium and calm; density reads expert and efficient |
| Texture and material | paper, grain, gloss, hand marks: the "made by someone" signal |
| Imagery | photo versus illustration, real versus staged, crop and scale |
| Motion | springy overshoot reads playful; slow ease-in-out reads calm or luxurious; snappy, short motion reads efficient and technical; amplitude and how often things move |
| Sound | per Tom's sound rules (§4) |
| Copy tone | delegated to the copy skills, but checked against the same targets |

**3. Colour theory.** `guidelines/color.md` covers what's well supported and how to use it:
- **Harmony** (analogous, complementary, split-complementary, triadic) and **value structure**: the lightness
  pattern carries the design before hue does, and the dominant / secondary / accent proportions (60-30-10 as a
  starting point) decide how loud a palette feels.
- **Build palettes in a perceptual space** (OKLCH), so equal steps look equal and contrast is predictable; check
  contrast with WCAG 2.2 as the requirement, and APCA as an informative second check (it isn't part of any
  standard yet).
- **Meaning comes from context** (Elliot & Maier's colour-in-context theory). The same red means danger on a
  dashboard, appetite on nightwing-ph.com and energy on a sports page, and meanings shift between cultures. No
  "blue means trust" rules of thumb presented as fact.
- **Colour and brand personality** (Labrecque & Milne, 2012; Aaker's brand personality dimensions) as starting
  hypotheses for which hues tend to read competent, exciting or sophisticated, always checked in the actual design.
- Colour carries meaning in functional UI first (state, category; §4), and feeling second.

**4. Three levels of feeling** (Norman, *Emotional Design*). *Visceral*: the first look (colour, shape, type,
space). *Behavioural*: how it feels to use (response time, motion, feedback, press physics). *Reflective*: what
using it says about me (boutique, serious, in on something). The goosebump (§5) aims at the visceral and reflective
levels; the floor and `motion-system` carry the behavioural one.

**5. The emotional arc.** A page or flow has a sequence of feelings, not one. The design plans them: first
impression → understanding → the goosebump peak → the ending. People remember the peak and the end most (the
peak-end rule), so the end of a flow gets designed as carefully as the hero.

**6. The feeling check.** Feelings are measured, not assumed:
- **Agent panel** (fast, every round): five fresh agents get only the screenshots, a reduced-motion rest state and
  a few motion frames, no brief. Each gives three words for what it feels like, then rates the ten axes. If the
  panel's median misses a target by more than 1.5 points, or any agent's words include an anti-feeling, that's a
  finding for the critic. Content that only appears after a script or animation finishes is a floor finding before
  any rating. Protocol and limits: `guidelines/feeling.md` §7.
- **People** (before launch, for anything important): a five-second test with real viewers asking for the same
  ratings and words, run through `design:user-research`. The agent panel is a stand-in for people, never a
  replacement.

**7. Where it fits.**
- The feeling brief belongs with Tom's words in the precedence order (§2), above surface mode.
- Style atlas cards carry their default feeling (§3.1), so the shortlist can be filtered by the target.
- In the game (§5.5), a random draw never gets vetoed for feeling. When a drawn value pulls the feeling off target,
  the AI uses its other decisions to pull it back. That's part of the game.
- The feeling is never used to manipulate: no false urgency, no anxiety colours on a countdown, no warmth used to
  hide a cost. Tom's honesty rules apply to feelings too.

The studies named here are starting points from memory. When `feeling.md` and `color.md` are written, each claim
is checked against its source, and anything that doesn't hold up is cut.

## 4. House taste (Tom's defaults)

The full evidence lives in `research/03`, `04` and `05`. This section is the condensed version that every skill
reads. It goes into the repo as `guidelines/tom.md`.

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
- Bigger base text than the default. No faded or low-contrast text, no text over text.
- Hero and key sections centred. The main action is visible without scrolling on desktop. Cards are consistent
  and hard to miss. Flat structure beats accordions and tabs for short content.
- Balanced density: no cramped clusters and no empty bands.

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
- The resting state is the finished state, so reduced motion, no-JS and thumbnails all show the end frame.
- Write every choreography as a timeline comment (`0-0.7s sketch · 2.3s thump · 2.45s badge`).
- Hand-drawn and alive as his own brand language: rough.js strokes, line boil, pen-draw reveals, ±1-2° tilts.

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

## 5. The signature moment

This is the part no public skill covers (01 gap 1, 02 gap 1).

### 5.1 How to invent one

1. **Find the product's core verb and physical metaphor.** What does it do (build, solve, teach, ship, swipe)? What
   real-world object or craft does that resemble (a carriage gliding, ink on paper, a stamp, a cable carrying
   packets)?
2. **Pitch five concepts, from five different sources:** the core verb, the domain object, the product's real UI
   playing itself, the moment of value, and one wild card. Each pitch is one sentence plus a rough timeline.
3. **Mirror test.** Would a neighbouring product get the same idea? If so, change one decision and say which one.
   A moment that "a neighbouring product could use unchanged" fails. (Hallmark, Impeccable)
4. **Ledger check.** Compare against `ledger.md` (§6.7), the list of signatures Tom already shipped. Reusing a
   mechanism is fine; reusing a look is not, so his signature doesn't become his template.
5. **Show Tom 2-3 finalists** playing live in the showroom (§6.9, gate 3), with trade-offs (performance cost,
   browser support, build effort, how it looks with reduced motion). He picks.
6. **Storyboard before code.** Keyframes or a timed comment timeline, then a cheap prototype, then the real build.

### 5.2 Rules for the chosen moment

- **One per surface.** A short page gets one; a long page may get a second only if it's the conversion moment. The
  two never compete.
- **Placement:** the first screen, the moment of value, or the end of a flow. Never in the path of a repeated task.
- **Frequency:** a signature on an Operate surface is expressive on first use and milestones and instant after that.
- **It explains.** Someone who doesn't know the product should understand what it does from the moment alone.
- **Four tests before it ships** (Impeccable overdrive): does a fresh viewer react, would anyone miss it if it were
  removed, does it run smoothly on a mid-range phone, does it fit this brand?
- **Kill criteria:** it slows the task, it fails the 5-second clarity test, it lags, or Tom says it reads as a
  gimmick.

### 5.3 Wow catalogue: mechanisms, not presets

`guidelines/wow-mechanisms.md` collects how Tom's past moments work, so new ones can borrow a mechanism (never a
look): self-writing word traced from a real font, boiling sketch line, domain-object hero, ghost-cursor demo,
grey-to-colour as state, packets on wires, conversion-moment storyboard, sticky device story, scroll-docking title,
letters flying into the input, a wall of real work in depth, physical neo-brutal controls, shine sweep,
hover-straightening cards, interruptible marquee, agent theatre with an APPROVED stamp, the answer written back by
hand, drag-to-spin 3D object, a spring swipe stack, controls drawn a little differently each time, a card flip that
branches the story. From the live review (06): the page as an instance of the product's medium (a scrubbable video
timeline), the headline that becomes the first input, the brand lit up the way the real object lights up (a neon
tube powering on), the name that docks into the nav as the logo, a sheet over a pinned scene, confirmation as the
brand moment, the product's live output as the hero, the native interaction rebuilt with the app's own constants.

What all eight live sites share, and what the method should keep: the signature acts out the product's core gesture
in live HTML (not video), at human pace with holds, yields to the visitor's first input, runs off one clock, ends on
a visible state change, and rests on a designed frame under reduced motion. Each entry records the mechanism, timings, performance notes, reduced-motion version and where it
was used. (03 "Signature wow catalogue", 04 "Wow moments in functional UI")

### 5.4 The signature spec

Every chosen moment is written into the project's `DESIGN.md` so the next session doesn't reinvent or drop it:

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
Random:                <which of its tuning values the game drew, see §5.5>
```

### 5.5 The game: 16.6% of the UI is random

Think of building a UI as a game. The goal is the best possible design. The one rule that makes it a game: **16.6%
of the whole UI has to be decided by chance**, not by the AI. Take everything that goes into the UI as 100% of the
decisions; one sixth of them are drawn at random, and the AI's job is to make the result the best design it can
with those pieces on the board. Making a random choice look intentional is the craft.

This is a share of the whole UI, not a coin flip per decision. A die per decision would sometimes leave a page with
no randomness and sometimes with a third of it random. The game fixes the share: every UI ends up at 16.6%.

**Where the randomness comes from.** An AI can't supply it: when a model "picks something at random" it is still
choosing, and it drifts toward the same few favourites every time. So `tools/roll.mjs`, a dependency-free Node
script, does all of it. The chance comes from one **seed** per project, drawn from the operating system's
cryptographic random source (§5.6), and every draw is computed from that seed. No network, no model involved, and
nothing the AI writes can change a result.

**How a round works.**

1. **The board.** The script builds the inventory of the UI's decisions from a fixed template in
   `dice/decisions.json`: the global decisions (accent colour, display and body type, type scale, radius, border,
   shadow, ground or texture, the page's motion approach, motion tokens, icon style, style influence: a random card from the style atlas, §3.1) plus a fixed set per section and component (layout,
   background, image treatment, entrance motion, hover and press behaviour, which element is off-grid and its tilt,
   copy length within the copy skill's limits, and a drawn word to build a detail from, §5.7). The AI's only input is the list of sections and components the page
   has, which is a fact about the page, not a choice of what to expose. Each decision counts once.
2. **The draw.** The script picks, at random, which decisions are random: exactly 16.6% of the board, rounded to the
   nearest whole decision, with exact ties rounded down so the UI is never more than 16.6% random. A page with 60
   decisions gets 10 random ones; one with 51 gets 8.
3. **The values.** For each picked decision, the script draws the value:
   - from a whole space wherever one exists, so nobody curates it: any hue on the wheel (lightness and chroma solved
     by the script to pass contrast), any family in the Google Fonts catalogue that has the scripts and weights
     needed (a dated snapshot bundled in `dice/spaces/`, so the script never goes online and a replay sees the same
     catalogue), numeric ranges for radius, ratio, duration, easing and tilt;
   - from a pool in `dice/pools/` only where no space exists (layouts, grounds, image treatments). Pools are written
     once in advance, Tom reviews them, and the AI never edits them during a session.
4. **The play.** The AI designs everything else around the drawn pieces and must use them as drawn: no re-draw, no
   swap, no quiet softening.
5. **Later rounds.** When the UI grows (a new section, a new screen), the new decisions join the board and the
   script tops the random share back up to 16.6% by drawing from the new decisions, so earlier work isn't
   reshuffled. When sections are removed, their draws leave with them; if the share is then over 16.6%, the script
   hands the excess back to the AI, chosen by the seed. Older AI decisions are drawn only when there aren't enough
   new ones to reach the share.

**Not on the board.** The signature concept (the goosebump itself) is invented by the AI and chosen by Tom (§5.1).
Its tuning values (easing, duration, which element carries it) are ordinary decisions and can be drawn like any
other.

**Limits.**
- **The floor still wins.** The script rejects a value that fails an objective check and draws again, logging the
  reason. "The AI doesn't like it" is not a check. Checks in v1: a font missing Latin or a script the page needs
  (`--rtl` adds Hebrew), and a body font that isn't a text face (sans, serif or mono) with regular and bold weights.
  The accent can't fail: the script solves its lightness and chroma to pass 4.5:1 on both grounds. Ranges are set
  inside accessible limits in `dice/decisions.json`, so durations can't fail either.
- **Only Tom can veto** a random decision (`--veto <decision> --quote "<his message>"`). The vetoed decision goes
  back to the AI for good, and the script draws a replacement from the decisions not yet random, so the share stays
  at 16.6%.
- **The critic** judges random decisions on the floor only, never on taste (§6.4 item 8).

**The log.** Every round goes to the project's `.design/rolls.json` (the record `--verify` replays) and
`.design/rolls.md` (the same, for people, rendered from the record): time, the seed, the script version and the
fingerprint of `dice/`, the sections, board size, which decisions were drawn, their values, floor redraws and
vetoes, and the running share. The table is shown to Tom at the start of each design pass, so the randomness is
visible, not hidden in the result.

A real run (abridged to the drawn rows; the full table lists every decision as RANDOM, AI or VETOED):

```
node tools/roll.mjs --pass direction --mode show --rtl --ground "#F6F4EF" --sections hero,how-it-works,pricing,footer
seed: gb1-2xny-tzzh-7zhq-a2b1-yakx-xsr4 (os, 2026-12-08) · dice: 65d08be8f9d0 · roll.mjs 1.0.0
board: 48 decisions · random: 8 (16.7%, nearest to 16.6%)
accent              RANDOM  hue 106° → #787200 on light · #FEF200 on dark
display-font        RANDOM  "Rubik Bubbles" (display)  (redrawn 17× (missing hebrew ×16, missing latin))
footer.background   RANDOM  pools/section-backgrounds: "a slanted edge into the next section"
footer.copy-length  RANDOM  0.6×
footer.hover        RANDOM  lift 1px · scale 1.04
footer.off-grid     RANDOM  element 1 · tilt -3.3deg
footer.word         RANDOM  "townk" → townie (leaning sharp, medium) · also: towner, town, tank, tint
hero.layout         RANDOM  pools/layouts: "split, media bleeds off the right edge"
→ appended to .design/rolls.md (running share 16.7%)
```

**Two kinds of randomness, kept apart.** The game decides *design decisions*. Separately, randomness *inside the
product* (hand-drawn wobble, line boil, ambient loops with per-element durations, as on tomcohen.dev and
nightwing-ph.com) is a house move from §4, generated at build or run time with a seeded random per element so
server and client match. Its seed comes from the project seed too (§5.6), but changing one never changes the other.

**Feedback loop.** If Tom vetoes draws from the same pool entry repeatedly, `taste-log` proposes removing that entry.
Tom makes the edit, not the AI.

### 5.6 Seeds

Every project plays one seed. The seed is where all of the game's chance comes from, and it makes every draw
repeatable: the same seed on the same board gives the same pieces, on any machine, every time.

**Why seed at all.**
- **No silent rerolls.** With a fresh random number on every run, an agent could run the script until it liked the
  result and log only that run. With a seed, running the script again on the same board gives the same draws, so
  rerolling is pointless. The only way to get different pieces is a new seed, and only Tom can ask for one.
- **A log that checks itself.** `node tools/roll.mjs --verify` recomputes every round in `.design/rolls.md` from the
  seed and flags any line that doesn't match. A hand-edited or invented draw can't pass.
- **Replay.** The same game can be replayed on another machine, after a crash, or months later when a section is
  rebuilt, and the drawn pieces come back as they were.
- **Seeds are part of the game.** A board Tom loved has a name he can reuse ("play kitshn's seed on this one"), and
  two projects on the same seed share their global pieces: the same drawn accent hue and fonts, if those were drawn.

**Where a seed comes from.** Two sources, and the log names which one:
- **`os`** (the default): on a project's first round, the script draws 120 bits from the operating system's
  cryptographic random source and writes them to `.design/seed`, shown as a short code like
  `gb1-2xny-tzzh-7zhq-a2b1-yakx-xsr4` (Crockford base32; the prefix is the derivation version).
- **`tom`**: any phrase Tom types, passed with `--seed "<phrase>" --quote "<his message>"`. The AI only passes a
  seed Tom gave in the conversation, and the log quotes his message. The AI never makes one up, picks between
  seeds, or tries a few: that would be choosing. A seed is set once; after that only `--reseed` changes it.

`.design/seed`, `.design/rolls.json` and `.design/rolls.md` are committed with the project, so every machine plays
the same game.

**How draws come from the seed.** Every draw is a pure function of the seed and a fixed label, computed with
HMAC-SHA256 from Node's built-in `crypto`. Labels name what is drawn, so nothing depends on the order the script
runs in or the order sections are listed in:
- **Which decisions are random:** each decision gets a score from `pick/<round>/<decision id>`, and the round takes
  the lowest-scoring ones it needs. A veto's replacement is the next decision in the ranking of the round the
  vetoed one was drawn in. Excess handed back after removals is ranked by `release/<round>/<decision id>`.
- **Each value:** from `value/<decision id>/<attempt>`, turned into an unbiased index into the space or pool. A floor
  redraw is the next attempt, so redraws replay too.
- **Each showroom direction** plays its own sub-seed (`--direction <n>`, key `direction/<n>`) and its own log
  section, so six mock-ups get six different boards from one project seed.
- **In-product randomness** (§5.5): `--product-seed <element>` gives a stable 32-bit seed from
  `product/<element>`, so a hand-drawn wobble is the same in the showroom, the build and every reload.

Being keyed by decision id, a draw doesn't move when sections are added, removed or listed in a different order.

**A replay is exact only with the same dice.** A draw depends on the seed, the board, `dice/` (template, pools,
snapshots) and the derivation version. The log records all four. If `dice/` has changed since a round was drawn,
`--verify` still checks which decisions were picked, says that round's values can't be checked against the new
dice, and checks them when pointed at a copy of the old `dice/` (`--verify --dice <dir>`). Logged draws are never
redrawn just because the pools changed. The fingerprint ignores line endings, so Windows and Linux checkouts agree.

**Reseeding.** Only Tom can ask for a new seed (`--reseed --quote "<his message>"`, optionally with his own
`--seed` phrase). It works as a veto of the whole board: every random decision on it is redrawn from the new seed,
earlier vetoes stand, and the old seed stays in `.design/seed` and the log with his message. The AI never suggests
reseeding to escape a draw it doesn't like.

### 5.7 The drawn word

A second kind of chance: the script draws a random string, finds the real word that sounds closest to it, and the AI
has to build an idea out of that word. The script supplies the starting point, and the AI does the inventing. It is
the random-entry technique from creative practice (Edward de Bono's lateral thinking), with chance supplying the
entry instead of the designer's memory.

**How a word is drawn.**
1. **The string.** The script builds a random pronounceable string of length *n* from syllables (onset, vowel,
   coda) drawn out of the phoneme table in `dice/spaces/phonemes.json`. *n* is drawn from 4-8 letters unless Tom sets
   it (`--word-length`). The draw comes from the project seed like every other value, so it replays. Example:
   `kythowm`.
2. **The closest word.** The script ranks a bundled English word list by how close each word sounds to the string:
   an edit distance over phonemes, where swapping two vowels or two similar consonants costs less than swapping
   unlike sounds. The list is `dice/spaces/words.tsv`: about 14,500 concrete nouns and action verbs from WordNet 3.1,
   with pronunciations from CMUdict (both permissive licences, credited in `sources.json` and
   `dice/spaces/NOTICE.md`; English only, by Tom's decision). The closest word is the one that counts, with ties
   broken by the seed. The next four are shown for context only. Example: `kythowm` → **cutworm**, then
   lighthouse, boathouse, birdhouse, cutout.
3. **The sound.** The script also reads the string's sound, using sound symbolism: the bouba/kiki effect (Köhler;
   Ramachandran & Hubbard), which holds across languages and writing systems, and the brand-name findings that
   vowels and consonants carry size, speed and weight (Klink; Yorkston & Menon). Sources are verified at build time
   with `color.md` and `feeling.md` (§9 row 0c). Two scales, from counts of sounds in the string:
   - **sharp ↔ round:** voiceless stops (p, t, k), ch and front vowels (i, e) lean sharp; voiced stops (b, d, g),
     m, n, l, r, w and rounded vowels (o, u) lean round;
   - **small, light, quick ↔ large, heavy, slow:** front vowels lean small and quick; back vowels lean large and slow.

   Each scale is scored from -1 to 1 and named in words: `kythowm` reads leaning sharp, medium.
4. **The idea.** The AI builds the element out of the closest word. The idea comes from the word's meaning or its
   world, and the sound is a lean for shape and motion (radius, easing, timing). Example: cutworm → for a pilates
   studio, the class progress bar inches forward like a caterpillar, bunching and stretching; leaning sharp, so
   crisp ends and quick steps.

**Where words go.** Into the elements and places that need decisions, as part of the game. `word` is a decision on
the board (§5.5) for every section and component. When the game draws it, that element gets its own word: a hover,
a loader, an empty state, a toggle, a 404, a cursor, a divider, a success toast. A drawn word fills one of the
random slots, so the whole UI stays at 16.6% random and no more. The signature concept doesn't get a word: it stays
hand-invented and chosen by Tom (§5.1).

Small example (a real draw): an empty inbox draws `slilt` → **slit** (neither sharp nor round, small and quick).
The empty state becomes a thin slit of light that opens across the panel with a fast ease-out, and the copy stays
plain.

**Rules.**
- The closest word counts. The AI doesn't swap it for a nicer one from the list or skip to a looser
  association. Puns, sound-alikes and the word's world are all fair. A meaning nobody would connect to the word
  isn't.
- The floor still wins. A word that leads somewhere the floor rules out (an unsafe flash, a joke at a user's
  expense) gets the idea reworked from the same word, never a new word. If nothing passes, it goes to Tom, the same as
  a veto.
- The log records the string, the closest word, the next four and the sound profile. The AI writes one line on what
  it built from the word in the project's `DESIGN.md`, next to the element (the log itself is written only by the
  script). The critic checks the line is true of the build, and judges the result on the floor, not on taste
  (§6.4 item 8).
- The showroom shows the word next to every element built from one, with the die mark.

## 6. The skills

Eight skills plus shared guidelines. Names are working titles. Each description names its neighbours and hands off to
them, the way marketingskills does ("For signup flows, see signup").

### 6.1 `design-method`: the process for any new UI or redesign

**Triggers:** designing a new site, app, screen, dashboard or flow; redesigning one; "make this look good / more
professional / more impressive".
**Job:** run the process from §2:
1. Ask the brief questions once: material, audience, use, tone, and the feeling brief (§3.2: target positions on
   the feeling axes plus anti-feelings), set by the user in the showroom (gate 1). "Clean and modern" is not a tone.
2. Set the surface mode.
3. Read the project's `DESIGN.md`, `notes.md` and `guidelines/tom.md`.
4. Produce 3-6 directions from different sources: the best designer for this subject, a real current reference
   (Tom likes starting from popular formats such as Docker's or Figma's), and one wild option. Borrow the mechanism,
   not the clothes. The directions come from the style atlas, from different families, after the obvious answer has
   been named and the literal mirror test run (§3.1). Each becomes a live mock-up with its colour schemes in the
   showroom (§6.9, gate 2).
5. After the user picks or mixes, hand visual identity to `frontend-design` and the wow to `goosebump`.
6. Build section by section on a local preview, with `design-critic` after each section and the user approving each
   section in the showroom (gate 4).

**Delegates:** `frontend-design` (visual identity), `goosebump`, `motion-system`, `app-surfaces` /
`native-surfaces` by mode, copy skills for words.

### 6.2 `goosebump`: invents, specs and tunes the wow element

**Triggers:** a new product or page needs its wow; "make it pop"; "it's too static"; "it looks generic"; "add a
signature animation".
**Job:** §5 in full: the five pitches, the mirror and ledger tests, the finalists, the storyboard, the four tests,
the signature spec, and the ledger entry. Also covers sound and haptic signatures under Tom's sound rules.
**Delegates:** implementation details to `motion-system`; placement in onboarding flows to `onboarding`.

### 6.3 `motion-system`: motion language and implementation

**Triggers:** adding or changing animation, transitions, scroll effects, page transitions, springs, 3D or canvas
scenes; motion feels janky, abrupt or laggy.
**Job:**
- **Tokens and rules:** Tom's motion tokens and the frequency gate (Emil Kowalski's: no motion at 100+ uses a day
  or on keyboard actions).
- **Purpose:** every animation has a nameable purpose: feedback, spatial, state, explain, or delight in the rare
  tier only.
- **Choreography:** written as a timeline that includes what doesn't move. Exits are faster than entrances.
- **Interruptibility:** transitions rather than keyframes for UI, springs for gestures.
- **Reduced motion as a designed alternative:** keep opacity and colour state changes, drop spatial movement, rest
  on the end frame.
- **Performance budget:** cheap properties only, off-screen pause, no layout thrash, test on a mid-range device, and
  slow the motion to 10% in DevTools to find what's subtly wrong.
- **Library choice:** CSS and WAAPI first; Motion or GSAP when there's a timeline or scroll scrub; three.js or canvas
  for scenes; Rive or Lottie for illustrated loops. Read GSAP's and Motion's official AI docs for API details only.
- **RTL motion:** mirrored transforms and transform origins, paths drawn right to left.

**Delegates:** code-level motion hygiene to `web-design-guidelines`.

### 6.4 `design-critic`: the constant critic

**Triggers:** "review / critique this design / page / screen"; before telling Tom a UI change is done; after each
section built under `design-method`; a screenshot shared for feedback.
**Job:**
1. **Look at the real render.** Screenshots at 375, 768 and 1440 widths, light and dark if both exist, hover and
   focus states, reduced motion, and the signature moment captured as frames or a recording (T3 preview tools,
   Playwright or the browser skill).
2. **Two passes**, so a checklist doesn't anchor taste: a taste pass first, then a rules pass.
3. **Score on eight axes:** clarity in 5 seconds, hierarchy, feeling (the agent panel's ratings against the feeling
   brief, §3.2), Tom fit, specificity ("authored for this product, or interchangeable?"), signature (present, placed
   right, smooth), states and edges, accessibility and performance.
   "Safe but forgettable" is a real finding with a severity.
4. **Report** at most the three worst problems per round in a Before / After / Why table, each with evidence (a
   screenshot region, file:line, or a measured number). No finding without evidence.
5. **Fix, re-shoot, repeat**, at least two rounds before showing Tom.
6. **Small visual misalignments count.** Tom asked for a reviewer that catches them. (05 §8.6)
7. **Checks that the live sites showed are needed** (06): the signature and its payoff appear in the first screen
   at phone width; media stays within budget (poster frames, compressed video, a per-image byte cap, heavy libraries
   only where used); every never-ending loop has a pause or stops; the page ends with an action and has no dead
   links or empty-state landings; no text loses contrast to an effect; honesty labels are visible to everyone.

8. **Random decisions are judged on the floor only.** A decision logged in `.design/rolls.md` can be flagged for a
   floor failure, never for taste. The critic may suggest how to make a random choice work better, not how to undo it.
   Each review runs `roll.mjs --verify` first: a log that doesn't match its seed, or a drawn value missing from the
   build, is a finding. So is an element built from a drawn word (§5.7) whose logged idea isn't visible in it.

**Delegates:** code lint to `web-design-guidelines`, formal WCAG 2.2 audit to `design:accessibility-review`,
conversion to `cro`, copy to `copy-editing` / `humanizer`.
**Neighbour conflict:** `design:design-critique` triggers on the same phrases. See open question 1.

### 6.5 `app-surfaces`: SaaS, dashboards and tools (Operate mode)

**Triggers:** designing or reviewing an app screen, dashboard, admin panel, editor, table, settings page, command
palette or nav shell.
**Job:**
- **Structure:** navigation shells; density modes; data tables (sticky headers, sort and filter, column control, bulk
  actions, horizontal scroll on mobile); command palettes and keyboard-first flows.
- **States and safety nets:** every screen state (empty, loading, error, partial, permission); status words instead
  of spinners; optimistic updates with undo; toasts that leave on their own.
- **Editors:** direct manipulation with snapping, deselect on outside click, and history and undo (05 §5.10).
- **Clarity for non-technical users:** apply 05 §1.2.
- **Functional wow:** the value moment becomes the signature, for example a dialog that grows from its trigger, an
  answer written back in place, or animated data-state transitions.

**Delegates:** charts and KPI tiles to `dataviz`, signup to `signup`, first run to `onboarding`.

### 6.6 `native-surfaces`: mobile and desktop apps

**Triggers:** designing or reviewing an iOS, Android, Flutter, React Native, Capacitor, Tauri or Electron UI.
**Job:**
- **Platform conventions:** HIG and Material 3 (tab bars, stacks, sheets, navigation patterns), thumb zones and
  one-handed reach.
- **Touch and physics:** gestures that can be discovered, haptics paired with press physics (missing in all of
  Tom's native shells, see 04), Dynamic Type and font scaling, platform springs and shared-element transitions.
- **Device realities:** permission-prompt timing, offline and slow states, safe areas, store screenshots.
- **Native signature:** the gesture touched most, done at 120%. Tom's gomlin swipe stack and the tick3d tower are
  the reference examples.

### 6.7 Shared files (not skills)

| File | Contents |
|---|---|
| `guidelines/tom.md` | §4 house taste, kept current by `taste-log` entries |
| `guidelines/floor.md` | the professional floor: hierarchy, contrast, type scale, spacing, states, a11y, perf, RTL, mobile. Short, points to `web-design-guidelines` for code rules |
| `guidelines/wow-mechanisms.md` | §5.3 |
| `guidelines/styles/` | the style atlas (§3.1): one file per family, a card per style |
| `guidelines/feeling.md` | the feeling axes, anti-feelings, the lever map and the agent-panel protocol (§3.2) |
| `guidelines/color.md` | colour theory: harmony, value structure, OKLCH palettes, contrast, colour in context, colour and brand personality, with sources (§3.2) |
| `guidelines/ai-tells.md` | the default looks to avoid (cream/serif/terracotta, black and acid accent, SaaS card kit, eyebrow and middot chrome, purple gradients, glassmorphism by default, the fade-up rise on every block) |
| `ledger.md` | every signature Tom has shipped: product, mechanism, look, date |
| `templates/DESIGN.md` | per-project design record: brief answers, mode per surface, chosen direction, tokens, signature spec, rejected directions |
| `templates/notes.md` | per-project likes and dislikes log, in Tom's words with dates |
| `tools/roll.mjs`, `dice/decisions.json`, `dice/pools/`, `dice/spaces/` | the game (§5.5): the script, the fixed template of decisions that make up a UI, the few hand-written pools, and dated snapshots of whole spaces such as the font catalogue, plus the phoneme table and word list for drawn words (§5.7) and the atlas cards' modes and RTL ratings for shortlist draws (§3.1 rule 8) |
| `.design/rolls.json`, `.design/rolls.md` (per project, written by the script) | the record of every round and veto (seed and its source, dice fingerprint, sections, board, draws, redraws, vetoes, reseeds, running share) and its human-readable rendering |
| `.design/seed` (per project) | the project's seed (§5.6), written once by the script or from Tom's phrase |
| `tools/showroom/` | the showroom (§6.9): `serve.mjs` (local server), `check.mjs` (ready to show?), `look.mjs` (the designer's own look, headless Chrome), `choices.mjs` (what the user decided), the page, the runtime every mock-up loads, and the mock-up and manifest templates |
| `templates/choices.json` | per-project record of the user's picks, mixes, likes, dislikes and pinned comments |

### 6.8 `taste-log`: record what Tom says

**Triggers:** Tom gives design feedback, praises something, rejects something, or reverts a change.
**Job:**
- **Log it:** append to the project's `notes.md` in his words, with the date.
- **Promote it:** when the same note shows up in two projects, propose an edit to `guidelines/tom.md` and turn it
  into a checkable rule where possible, so a lint check carries it instead of a sentence (from Emil Kowalski's
  learn-taste).
- **Ledger:** after a signature ships, add it to `ledger.md`.
- **Ask when unclear:** when he says "this" without saying which element, ask instead of guessing.

### 6.9 `showroom`: the user sees, plays with and decides

The person the design is for (Tom, or Tom's client) makes the real decisions. The showroom is where they make
them: not a description of options, not static images, but **live mock-ups they can scroll, watch animate, recolour
and compare**, then pick and mix.

**Triggers:** any decision gate below; "show me options", "give me variations", "let me see it".

**What a mock-up is.** A real, running prototype of each direction: the hero, two or three key sections, and the
goosebump storyboard playing for real. It scrolls, animates, reacts to hover and press, and runs at desktop and
phone size. It's built cheap on purpose (hard-coded content, one file per direction, design tokens as CSS
variables) so six of them cost far less than one real build, and the chosen one is rebuilt properly.

**Colour schemes on every mock-up.** Each direction comes with 3-5 colour schemes, switchable live with no reload
(the tokens are CSS variables, so a swatch click swaps the whole palette, light and dark included). The schemes are
built from the feeling brief and the colour theory in §3.2:

| Scheme | How it's made |
|---|---|
| The direction's own | the palette the direction was designed with |
| Harmony variant | the same feeling through a different harmony (analogous instead of complementary, for example) |
| Value variant | the light/dark structure flipped or shifted (a dark version of a light design, or a deep-tone version) |
| Temperature variant | the same structure, warmer or cooler |
| Wild card | a palette from outside the direction's comfort zone, still inside the contrast floor |

If the game (§5.5) drew the accent colour, every scheme keeps the drawn hue and varies everything else, unless
the user vetoes it. The accent's lightness and chroma are re-solved for each scheme's grounds, because a fixed hex
can drop below 4.5:1 on a slightly different ground (`guidelines/color.md` §9). Every scheme passes the contrast floor before it's shown, and each one shows the agent panel's
feeling ratings (§3.2) next to the targets, so the user sees what each palette does to the feeling.

**The showroom page.** One local page (`tools/showroom/`) that loads every mock-up:
- **Browse:** directions side by side or one at a time, each in a desktop or phone frame; scroll inside the frame,
  or scroll all of them together to compare the same section.
- **Watch:** replay any animation, slow it to 25% or 10% to see the detail, switch reduced motion on to see the
  still version.
- **Recolour:** the scheme swatches per direction, plus light and dark.
- **Understand:** each direction shows its style family from the atlas, the obvious answer it avoided, its feeling
  targets against the panel's ratings, a small die mark on every decision the game drew, and the seed it was
  played on (§5.6).
- **Decide:**
  - pick a direction and a scheme;
  - mix: "B's hero with A's typography in scheme 3", where each section and token group can be taken from a
    different direction;
  - like or dislike any element;
  - pin a comment on the element itself;
  - or say "you choose", and the AI picks and logs why.

**Where choices go.** Every pick, mix, like, dislike and comment is saved to the project's `.design/choices.json`
and read back by the agent, so feedback doesn't have to be retyped. Comments and likes also go to `taste-log`
(`.design/notes.md`) in the user's words. The agent runs `node tools/showroom/choices.mjs` at the start of every
design step in a project with a `.design/` folder; it prints the current decision per gate and flags what's new. The
AI's only write is `--ai-pick`, and only after the user's latest decision is "you choose".

**Before showing.** `check.mjs` refuses a showroom that breaks the countable rules (3-6 directions from different
families, one from the drawn shortlist, each on its own game with a die mark on every draw, each with its own motion
approach, 3-5 schemes with light and
dark sets that pass contrast and keep a drawn hue, shared sections marked). Then `look.mjs` renders every mock-up in
headless Chrome (motion frames at 0.3 s and 1 s, desktop and phone in the reduced-motion rest state, every scheme in
light and dark, and the showroom page itself) and flags text hidden at rest, a missing viewport tag, pages wider than
a phone, script errors, broken images and fade-up entrances. The designer looks at the images; a clean exit code isn't the look.

**Mixing.** Token groups (colour, type, shape, motion) preview live, because tokens are CSS variables. Sections from
different directions are recorded as a recipe and built in the next round.

**Decision gates.** The user is brought in at fixed points, never surprised by a finished build:

| Gate | What the user decides in the showroom |
|---|---|
| 1. Feeling | the feeling brief: sliders on the ten axes and the anti-feelings, shown next to example styles from the atlas at those positions |
| 2. Direction | 3-6 live directions, each with its colour schemes; pick, mix or ask for another round |
| 3. Goosebump | the 2-3 signature finalists (§5.1), each playing live in the chosen direction, with its reduced-motion version |
| 4. Sections | the build, section by section, with the critic's findings attached; approve or comment per section |

A gate can be skipped when the user says so, and the skip is logged. The 16.6% game still applies inside every
mock-up; the user's choices are human decisions, and only the user can veto a drawn one.

**Where it runs.** Locally by default (`node tools/showroom/serve.mjs`), opened in the T3 preview, which matches how
Tom already works ("run locally so I can see"). To look on a phone or show a client, it can also be published as a
private page that keeps choices and comments, but only after asking: publishing is outward-facing.

**Delegates:** the mock-ups' visual direction comes from `design-method` and `frontend-design`, the goosebump
finalists from `goosebump`, the motion from `motion-system`, and the review notes from `design-critic`.

## 7. Neighbours: delegate, don't duplicate

| Need | Installed skill | How this set uses it |
|---|---|---|
| Visual identity, anti-template direction | `frontend-design` | `design-method` hands it the identity; `goosebump` adds the wow on top |
| Code-level UI rules incl. motion hygiene | `web-design-guidelines` | last gate after every build; never restated |
| Charts, KPI tiles | `dataviz` | `app-surfaces` delegates entirely |
| WCAG audit | `design:accessibility-review` | delegated; this set adds WCAG 2.2 motion criteria (2.2.2 pause/stop, 2.3.3) |
| Tokens and component docs | `design:design-system` | codifies the chosen motion and signature tokens |
| Dev handoff | `design:design-handoff` | this set fills its animation table from the signature spec |
| Microcopy, page copy | `design:ux-copy`, `copywriting`, `copy-editing`, `humanizer` | delegated; the critic only flags catchphrases and chrome |
| Conversion, signup, onboarding | `cro`, `signup`, `onboarding` | delegated; `onboarding` decides *where* the peak goes, `goosebump` decides *what* it is |
| Research | `design:user-research`, `design:research-synthesis` | delegated; this set adds a short "test the wow" recipe (5-second test, annoyance after 10 uses) |
| Structured critique | `design:design-critique` | overlaps `design-critic`, see open question 1 |

## 8. Packaging

- **Layout:** `skills/<name>/SKILL.md` (plus `references/` only when a file passes 100 lines), `guidelines/`,
  `templates/`, `tools/roll.mjs` (with `tools/roll/`), `tools/showroom/`, `dice/` (decision template, pools and
  snapshots), `tests/` (`npm test`, Node's built-in runner), `maintainer/` (not set up anywhere), `.claude-plugin/` (plugin and marketplace manifests), `SETUP.md`, `sources.json`,
  `README.md`.
- **Public repo, private research.** The repo is public. `research/` (Tom's quoted messages, client project notes)
  is in `.gitignore` and stays on Tom's machines only. The spec's references like "(05 §2.2)" point into it.
- **No installer: a Claude Code plugin served from GitHub** (Tom, 2026-12-09: "I don't want anybody to actually
  install this", and "why can't they just pull everything from GitHub without installing anything?"). The repo is
  its own marketplace (`.claude-plugin/marketplace.json`, plugin at `./`) and the plugin is named `goosebumps`, so
  one line sets it up: `/plugin install goosebumps --marketplace TomCohenDev/goosebumps-design-skills`, or an AI
  runs the `claude plugin install` form (`SETUP.md`). Claude Code keeps the whole repo in its plugin cache, versions
  it by commit (no pinned version, so every push is an update), and fills in `${CLAUDE_PLUGIN_ROOT}` in the skills,
  which is how they reach `tools/`, `dice/` and `guidelines/`. Skills are named `goosebumps:<skill>`. No hooks, no
  global settings, no packages. Dependency-free scripts (the random draw, the showroom's local server and its
  checks), and running them is the point of them. `look.mjs` drives a Chrome or Edge already on the machine and needs
  Node 22 or newer.
- **Retires `design:design-critique`.** When `design-critic` ships, `SETUP.md` gains a step that blocks the plugin's
  `design-critique` skill with a permissions deny rule (`Skill(skill:design-critique)`) and checks in a fresh
  session that it no longer runs. Claude Code can only disable whole plugins, and the rest of the `design` plugin
  stays in use. If the deny rule doesn't hold, the fallback is disabling the plugin and moving its other skills'
  jobs into this set.
- **Borrowed ideas** are rewritten in this repo's own words with credit in `sources.json`: repo, commit, licence,
  and which idea. Nothing is vendored. Public skills with hooks or downloads (taste-skill's Stop hook, Impeccable's
  binary) are used for ideas only. (01 §5)
- **Machines:** cloned on the PC, the Vienna VPS, pavilion and the MacBook. Each one gets the plugin from GitHub
  (`SETUP.md`); updates come by commit.
- **Later:** add a `factory` set so `end2end-factory` workers get `design-critic` and the floor. The factory
  currently has no aesthetic or wow requirement at all. (04)

## 9. Build plan

Each skill is built test-first, per superpowers' `writing-skills`: run a pressure scenario without the skill, record
what the agent does, write the minimum skill that fixes it, re-run, close the loopholes. One skill at a time, in this
order:

| # | Skill | Baseline scenario (run without the skill first) | Passes when |
|---|---|---|---|
| 0 | `tools/roll.mjs` + `dice/` | not a skill, so tested as code: 10,000 boards of 20-200 decisions, each on a fresh seed | every board lands on the share nearest 16.6%; each decision is equally likely to be drawn; values spread across the whole space or pool; later rounds keep the running share; floor redraws logged; no code path lets a caller choose which decision or value. Seeds: the same seed, board and dice give byte-identical output on Windows, Linux and macOS; a rerun can't change a draw; reordering or adding sections doesn't move earlier draws; `--verify` catches a hand-edited log line and a changed `dice/`; a Tom phrase and an `os` seed both pass the spread tests. Words: strings are pronounceable and spread across the phoneme table; the closest-word ranking is deterministic, finds the word itself for 50 strings that are exactly a listed word's pronunciation, and lands on the expected word for hand-checked near misses; the sound profile matches hand-scored examples (kiki, takete, bouba, maluma). **Built 2026-12-08:** 84 tests pass on Windows (Node 22), Linux (Node 24) and macOS (Node 25), a fixed game's logs are byte-identical on all three, and deliberately broken rounding and hidden randomness both turn the tests red |
| 0b | `guidelines/styles/` (atlas) | the five briefs from research 07, rerun with the atlas available | across 3 runs of one brief, the directions differ in family; no rejected list repeats the same strawmen; the obvious answer is named. **Built 2026-12-09:** 194 cards. Strawmen and obvious answer pass 8/8; family variety across runs failed (new defaults) until seeded shortlists (rule 8), then passed: 8 distinct cards in 9 directions over 3 runs. See §3.1 "Tested" and research 08 |
| 0c | `guidelines/feeling.md` + `color.md` | brief with a feeling target ("boutique, calm, unique; never cheap"), run 3 times without the guide | with the guide: the agent panel's ratings land within 1.5 points of every target in all 3 runs, no anti-feeling words, and each lever choice names the feeling it serves **Built 2026-12-09** (research 09). The original brief was too easy: baseline pages already landed within 1.5 of every target, so a harder brief was added (energetic 6, premium 6, playful 5, safe 2). There, baselines never got energy above 3; with the guide (after one fix to its conflict section and panel capture), pages hit energy, playfulness and trust, but premium fell to 3-4 whenever there was real energy. No page met all four targets; the guide records energetic + premium as the hardest pairing tested |
| 0d | `showroom` + `tools/showroom/` | "give me options for a landing page for a pilates studio" | 3-6 live mock-ups that scroll and animate at desktop and phone size, each with 3-5 working colour schemes that pass contrast; picks, mixes and pinned comments land in `.design/choices.json` and the next step reads them without being told; the designer looks at its own rendered page (desktop, phone, reduced-motion rest state) before anything is shown, since in the row 0c tests 2 of 15 pages built blind were broken (a missing hero wall, a hero hidden behind a script). **Built 2026-12-09** (research 10): the baseline made 3 options with a comparison page and recolouring, but kept the pick in browser storage and a line to paste into chat, with no mix, comments or slow motion. With the skill: 4 directions, 16 schemes in light and dark, each direction on its own game, a look loop that caught a script error and a phone overflow; told only "ok, carry on", a fresh agent read the choices and followed the mix and the comments. 34 showroom tests, two of them in a real browser |
| 1 | `guidelines/` + `taste-log` | Tom gives three corrections in a session; next session starts | the next session's first proposal already respects them |
| 2 | `design-critic` | review a competent but generic SaaS landing page, rendered | it flags "interchangeable" with evidence, finds the misalignment planted in it, and caps at three findings per round with Before/After/Why |
| 3 | `goosebump` | "landing page for a climbing-gym booking app, make it pop" | five pitches from five sources, mirror test applied, no pick from a stock catalogue, a full signature spec |
| 4 | `motion-system` | "add animations to this dashboard" | no motion on high-frequency actions, Tom's tokens, reduced-motion end frame, off-screen pause |
| 5 | `design-method` | "design a site for a pilates studio" | asks the four questions, offers 3-6 directions before building, hands off to its neighbours |
| 6 | `app-surfaces` | "build the admin dashboard for this booking app" | every screen state designed, undo over confirm, status words, a functional signature at the value moment |
| 7 | `native-surfaces` | "design the Flutter home screen for this app" | platform patterns, thumb zone, haptics paired with press physics, Dynamic Type |

The control for every scenario is a plain Claude with Tom's currently installed skills, so each new skill has to
beat what he already has.

## 10. Decisions

Tom's answers, 2026-11-30:

1. **`design:design-critique`:** disable it. Applied by the setup (`SETUP.md`) when `design-critic` ships (§8), so there's
   never a gap with no critic.
2. **Visibility:** public. `research/` is kept out of the repo through `.gitignore` and was removed from git
   history before the repo went public.
3. **Separate from `claude-skills`:** yes, its own repo and install.
4. **Mining Codex-run T3 threads:** no second pass.
5. **Randomness:** a game, with 16.6% of the whole UI random (§5.5). The signature concept is not required to be
   random and is left off the board.
6. **Seeds:** added (§5.6). One seed per project, from the OS by default or a phrase from Tom, so draws replay
   exactly, reruns can't reroll, and the log verifies itself.
7. **Drawn words:** added (§5.7). A random string, the closest-sounding real word, and an idea built from it, at
   any section or component when the game draws `word`. Words are inside the 16.6%: the whole UI is 16.6% random,
   no more. The signature concept gets no word. English word list only, also for Hebrew and RTL products.
8. **Seeded shortlists** (2026-12-09): built (§3.1 rule 8). Chance in the search for directions, on top of the
   16.6% game on the UI's decisions.
9. **No installer** (2026-12-09): a Claude Code plugin served from the GitHub repo; one `/plugin install` line, or
   an AI runs it (§8).
10. **No default entrance** (2026-12-09): never the fade-up rise; each page picks a motion approach (§4 Motion).
11. **Licence** (2026-12-09): "completely free": MIT No Attribution (MIT-0). The bundled WordNet and CMUdict data keep
    their own licences (`dice/spaces/NOTICE.md`). Submitting to Anthropic's plugin directory is undecided.

Still open:
- The decision template in `dice/decisions.json` and the pools in `dice/pools/` get drafted when the script is
  built, and Tom reviews them before first use.
- Seed choices, drafted as above until Tom says otherwise: reseeding allowed for Tom only, as a whole-board veto;
  reusing a seed on another project shares its global draws (no per-project salt); seeds shown as short codes, with
  phrases accepted from Tom.
- Drawn words: whether each showroom direction also gets its own word as a starting point.
- Mixing across games: a mix takes sections from directions played on different games. Which draws the mixed
  build carries, and how it stays at 16.6%, gets decided with the goosebump and sections gates (rows 3 and 5).
- The atlas is a first draft for Tom's review, family by family.

## 11. Research index

These files are private: they live on Tom's machines and are not in the public repo.

| File | What it covers |
|---|---|
| [`research/01-public-skills.md`](research/01-public-skills.md) | 23 public design skills (Impeccable, Anthropic frontend-design, Hallmark, huashu-design, Emil Kowalski, LottieFiles, Vercel, taste-skill, UI UX Pro Max, …), ideas worth adopting, gaps |
| [`research/02-installed-skills.md`](research/02-installed-skills.md) | the design skills already installed, overlap map, gaps |
| [`research/03-sites-marketing.md`](research/03-sites-marketing.md) | Tom's portfolios, landing and client sites: moves, walk-backs, wow catalogue, weak spots |
| [`research/04-sites-apps.md`](research/04-sites-apps.md) | Tom's apps, dashboards and tools: the same, for functional UI |
| [`research/05-tom-feedback.md`](research/05-tom-feedback.md) | about 60 guidelines distilled from Tom's own words to Claude, with dated quotes |
| [`research/06-live/`](research/06-live/README.md) | eight live sites reviewed in the browser (tomcohen.dev, kitshn.com, nobodyknowsmyapp.com, mathbooklm.com, gomlinjobs.com, interactiveslides.app, adolamcohen.com, nightwing-ph.com): what makes each special, shared patterns, recurring problems |
| [`research/07-style-baseline.md`](research/07-style-baseline.md) | baseline test: the agent knows about 400 styles but converges on one answer per brief |
