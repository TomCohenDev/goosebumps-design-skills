# Wow mechanisms

How to use this file: when pitching or tuning a signature (SPEC §5), find the mechanism that suits the product's verb,
then check `ledger.md` so the look is new. Borrow the mechanism, never the look. It's for studying how moments work,
not a menu: every pitch still starts from the product's own world (SPEC §5.1). One signature per surface, plus the
conversion moment on a long page (SPEC §5.2). **The fade-up rise (opacity from 0 plus a short slide up) is never a
mechanism**, a signature or an entrance default (SPEC §4).

Shorthand: modes are Show, Explain, Operate, Native (SPEC §3). Build effort S = CSS and a few keyframes, M = a
standalone script or SVG choreography (kitshn's hero demo is about 600 lines), L = a build step, an engine or 3D; a
rough judgement from the research's file sizes. "Proposal" marks advice the research doesn't show Tom doing.

## What the good ones share

From the eight live sites (research 06) and Tom's code (research 03 synthesis):
1. They act out the product's core gesture in live HTML, not video: sharp, translatable, RTL-aware, a few KB.
2. Human pace: about 60 ms per typed character, a 160 ms press, holds of seconds. Read time 0.5 s + 0.3 s a word.
3. They yield to the visitor's first input, and auto-advance never resumes after a click.
4. One clock: a single progress value or `--cycle` phases every part, so nothing drifts.
5. They end on a visible state change, also said in words and in an `aria-live` region.
6. The resting state is the finished state: reduced motion, no-JS and thumbnails get the most informative frame.
7. The payoff fits the first screen at phone width. Loops pause off screen and stop or get a pause control (WCAG
   2.2.2). Only opacity, transform, filter and clip-path animate (SPEC §4).

## Writing and drawing

### 1. A word that writes itself, traced from a real font
A build step traces the real font into ordered pen strokes; the real `<text>` shows through a stroke mask on one
progress value, steady-pen ease, butt caps. Cheap variant: a `clip-path: inset()` wipe, 950 ms `(.5,0,.3,1)`. Tom:
end2end, tomcohen.dev hero and About, MathbookLM site, teach Stage. The most-used mechanism, so its look is worn.
- Fits: Show heroes and Explain steps; display words in a brand with a hand; right to left for Hebrew.
  Traced = L, wipe = S.
- Reduced motion: the written word, still. A cycling word also needs a pause control.
- Fails when: it carries text to be read (cut from his ads and slides); it cycles faster than ~4.5 s; caps pop as dots.

### 2. Boiling sketch line
Seeded rough geometry (corners overshoot, circles turn 1.06-1.14 times) under an `feTurbulence` displacement whose
seed changes every 120-300 ms, or five hand-drawn variants swapped every 300 ms. Tom: end2end icons, tomcohen.dev.
- Fits: Show, handmade feelings; keeps stills alive with no new motion events. M. Seed it so server and client match.
- Cost: the filter is expensive (140 ms was flagged). Own layer (`will-change`, `contain: layout`), stop off screen.
- Reduced motion: the boil stops, the drawing stays. Fails when: it runs off screen or over large areas.

## The product's own world

### 3. Domain-object hero
A CSS or SVG drawing of the trade's tool performs its real action once on load (plates load, a carriage glides,
polish paints cuticle to tip, flags are planted); parts can be nav links. Tom: trainer templates, six demo sites.
- Fits: Show, small-business one-pagers, any trade with a physical tool. S-M, no JS library, built from config.
- Reduced motion: animate only under `no-preference` with `backwards` fill, so the rest frame is the full drawing.
- Fails when: nothing below it rewards scrolling; the sections under it repeat across sites; keyframes get copied.

### 4. The brand lit the way the real object lights up
A one-shot power-on in the logo's real material. Neon is outlined text (`-webkit-text-stroke`, `drop-shadow`) through
irregular keyframe stops (0, 8, 12, 20, 25, 32…%), so it flickers instead of fading. Tom: a late-night ordering site.
- Fits: Show, brands with a sign, lamp or screen; plays once as an arrival. S, one animation on one text node.
- Reduced motion: the lit end state.
- Fails when: it loops and competes with the task. Proposal: check the flicker against WCAG 2.3.1 (three flashes).

### 5. The page as an instance of the product's medium
The product makes videos, so nykma's page is a scroll-scrubbed 30 s video: a player bar, five chapters, a timecode,
click to jump. Tom: nykma site.
- Fits: Show, for products whose output is a medium (video, slides, sites). L, no library needed.
- Reduced motion: a different layout, chapters stacked as stills.
- Fails when: scenes collide or crop at phone width; media weight climbs (15.6 MB by nykma's ad wall).

## The product plays itself

### 6. Ghost-cursor demo that hands over control
A scripted pointer does the product's one gesture once at human speed, then the visitor holds the same toy. Each step
is a cancellable promise behind a run token; any real input stops it. Starts at 60% in view plus ~900 ms. Variant:
same intro, different payoffs (write, lasso, tap, then Solve, Explain or Ask). Tom: kitshn, MathbookLM site, nykma desk.
- Fits: Show heroes for gesture-driven tools, for non-technical viewers (research 05 §1.2). M, no product code.
- Reduced motion: don't run it; show the end frame (the card in colour in the circle, the last stage).
- Fails when: the real product is embedded (cut at 413 KB); the dragged item lags the pointer (a 27 px trail was
  removed); the payoff is below the phone fold; the loop shows an empty state; its text drifts from the product.

### 7. The native gesture rebuilt with the app's own constants
The app's signature interaction rebuilt in DOM with the numbers from the native code; one motion value drives every
visual; an invisible finger shows a touch dot; it ends on the app's reward layer. Tom: gomlinjobs.com.
- Fits: Show pages for Native apps; the demo can't promise a feel the app lacks. M.
- Reduced motion: each scene freezes on a chosen rest phase.
- Fails when: several demos loop at different lengths and compete; footage sits under the logo.

### 8. The product's live output as the hero
The hero is real output, live: a slide that is a sandboxed program where one slider moves every bar and readout.
Nothing moves on load. Tom: interactiveslides.app.
- Fits: Show and Explain for interactive output; calm, expert audiences. M-L; isolate output in cross-origin frames.
- Reduced motion: nothing to change, it waits for the user.
- Fails when: heavy libraries land on the first screen (KaTeX 589 KB); the sample is off and the page has no ending.

## The value moment

### 9. Agent theatre ending on a stamp
The AI's work performed in the product's metaphor: the script types, stills develop blur to sharp, a loupe walks the
contact sheet, a stamp slams (-7°, scale 1.8 → .96 → 1 in 520 ms). A pacer holds each event ≥900 ms, plays bursts as
a 6 fps flipbook and catches up ×2-×8. Tom: Helix ad studio.
- Fits: Operate, long AI jobs where waiting is the experience; cosmetic only. L. Proof bar: no long task over
  50 ms, no layout shift.
- Reduced motion: crossfades stay; typing, travel, the scan line and the stamp bounce go; the cursor hides.
- Fails when: the cursor's rAF keeps running at rest.

### 10. The answer written back by hand
The result lands in the user's workspace in its material (hand-drawn ink on their canvas), colour-keyed and boxed,
and the camera glides to it, the app's one cinematic move. Tom: MathbookLM app, teach Stage.
- Fits: Operate value moments in canvas or document tools; chrome stays at 70-150 ms. L for the conversion.
- Reduced motion: no evidence. Proposal: place the answer and jump the camera.
- Fails when: it gets a container (the background card was cut); a clever drag replaces a clear button.

### 11. Confirmation as the brand moment
After the key action, the hero's language returns as the confirmation: a multi-beat storyboard (envelope, plane,
flap, thump, badge) or three channels at once (light traces the card, the item flies, the counter pops). Written as a
timeline comment. Tom: tomcohen.dev "sent" doodle, the ordering site's cart, kitshn's share toast.
- Fits: Show conversion moments, the one place a second signature is allowed. M.
- Reduced motion: the end state, with the confirmation in words and `aria-live`.
- Fails when: it delays the next task; a toast must be closed by hand (Tom wants it to leave on its own).

## State and meaning

### 12. Grey to colour as state
Content stays grey until live or shared, then turns colour; or everything outside the current step greys to 30-55%
while the whole system stays visible. The colour change is the feedback. Tom: kitshn hero and explorer, tick3d.
- Fits: every mode; system explainers; Operate state. S, `filter` and `opacity`.
- Reduced motion: colour and opacity changes stay (SPEC §6.3), so it survives intact.
- Fails when: a state colour sticks after the event ("the red lives in the animation only"); dimmed text loses contrast.

### 13. Packets on wires
SVG beziers; a dot travels each by `getPointAtLength` in the real causal order; nodes light on arrival; dashes march.
Variant: gradient pulses along cables, vertical on phones. Tom: kitshn twice, tomcohen.dev hub, agents, tick3d-factory.
- Fits: Show and Explain for pipelines and infrastructure; Operate workflow views. M; re-lay on resize and fonts.ready.
- Reduced motion: wires drawn, every node in its end state.
- Fails when: the order is invented (the truth is the point); loops never sleep off screen.

## Scroll

### 14. Pinned scroll scene
Scroll becomes `t`; the shown value follows by a frame-rate-independent lerp (`1-(1-0.16)^(dt/16.7)`); every style is
computed from `t` in sub-ranges and only changes are written. Builds: a sticky device whose old screen recedes
(`translateX(32%) scale(.94) brightness(.45)`); a rounded sheet rising over a pinned video. Tom: nykma, tomcohen.dev.
- Fits: Show; Tom's own idea of a landing-page wow (research 05 §2.5). Sparingly. M-L, no library.
- Reduced motion: a different layout, chapters stacked as stills.
- Fails when: there's no reduced-motion branch; a raw scroll listener reads layout; phase maths is scattered.

### 15. The headline becomes the first input
The opening line turns into the first action: letters arc into the prompt on staggered sine paths, tilting ±7°,
thinning from display to UI weight, and "your" becomes "my". Tom: nykma site.
- Fits: Show, prompt-driven products. M, per-letter transforms from scroll.
- Reduced motion: the sent message as a still chapter.
- Fails when: letters collide at phone width.

## Depth and touch

### 16. Wall of real work in depth
Rows of real clips on a tilted 3D plane at seeded speeds; the camera flies through the type into the wall; a flash
lands on the spoken word. Tom: nykma launch ad and site wall.
- Fits: Show, ads and portfolios with a real body of work. Heavy: use CSS `zoom`, not a scaled raster (one strip held
  ~430 MB and the page went black); play clips only half on screen.
- Reduced motion: proposal, a still grid of poster frames.
- Fails when: memory runs away; honesty labels ("spec ad") reach screen readers only.

### 17. Drag-to-spin object
The core object turns under the finger at 0.4° per pixel, with a 6 px threshold so a tap still acts and
`touch-action: pan-y` so the page scrolls. Tom: tick3d.
- Fits: Native and Operate, when the object is the product or the game. Watch the cost per frame.
- Reduced motion: proposal, keep the drag the user drives and drop inertia; tick3d's blanket kill also cut feedback.
- Fails when: cost grows with content (the tower "got slower with every mark" and was rebuilt as pre-painted sheets).

### 18. Spring gesture at 120%
The most-touched gesture with real physics: 20% threshold or a 600 px/s fling, spring 350/24, up to 25° rotation,
back card 0.96 → 1, 180 ms out, an action bar that grows with the drag, squash and stretch on press. Tom: gomlin app.
- Fits: Native. S-M.
- Reduced motion: proposal, keep the threshold and swap the fly-out for a crossfade (gomlin has none).
- Fails when: no haptics (missing in every native shell); the card trails the finger.

### 19. Controls drawn a little differently each time
Each control gets its own tilt and corners by `nth-child` or an id hash, so a virtualised row keeps its sketch; an
offset pencil-pass outline marks only clickable controls; dashed means "not usable yet". Tom: Inkwire.
- Fits: Operate chrome that wants a hand, at zero runtime cost. S-M CSS.
- Reduced motion: nothing moves, nothing changes.
- Fails when: a decorative grid makes scrolling lag (removed); the second line crosses the corners.

## Smaller mechanisms

| Mechanism | How | Reduced motion | Tom |
|---|---|---|---|
| Name that docks into the nav | Render small, scale up by transform, scrub into the nav over ~500 px; a link only once docked (Show, a word mark) | Proposal: docked, static heading | a composer's portfolio |
| Card flip that branches | True-ratio flip, 600-700 ms; earlier steps stay greyed above instead of a back button | Proposal: crossfade faces | eldritch-endless |
| Physical press | Hover lifts 1 px, hard shadow 2 → 3 px; press sinks into the shadow; one spring at 160 ms | Colour change only | kitshn, tick3d |
| One off-grid object | A note at 1.6° with tape on a strict grid; straightens on hover; flat on phone | Rests tilted | interactive-slides |
| Shine sweep | One glint across the CTA on hover and `:focus-visible` | No sweep | an agency site |
| Interruptible marquee | Two copies, edge mask, ~40 px/s, draggable; pauses on real hover, focus or drag, not touch | A still row | tomcohen.dev |
| Fixed surface | The product's paper or grid fixed while content scrolls over it | Same | MathbookLM site |

## Don't propose by default

From SPEC §4 "Walked back" and its evidence. Use one only when Tom asks.

| Pattern | Why |
|---|---|
| The fade-up rise | "way overused by AI in general" (Tom, SPEC §4). Never a mechanism |
| Ambient decoration: blur blobs, grain, scroll snakes | Added and removed the same day on a client site; end2end's blobs cut "for a cleaner design". If the dice draw "ambient" page motion, keep it at the edges with random timings (research 06) |
| Orchestrated moments on secondary pages | About notes, the enterprise sim, a three.js section, a cube intro: cut within hours to ten days |
| Embedding the live product as the demo | A 413 KB iframe became a toy; Tom asked for a simulation of the real UI (research 05 §1.3) |
| Self-writing handwriting as text to read | Tom found it less clear in ads; cut from slides the day it shipped |
| Hero cycles too fast to read | 3.5 s walked back to 4.5 s a word |
| Cards popping in on scroll for professionals | Tom asked for static cards on an enterprise page (research 05 §1.5) |
| Decoration sold as animation (Explain, Operate) | "Decoration (bouncing titles, confetti, spinning icons) is not animation"; "Nothing idles" |
| Lag in direct manipulation | A 110 ms position ease removed; "A drag that lags 300 ms feels broken" |
| SaaS furniture around the wow | Logo strips, arrows between steps, trust checklists, floating WhatsApp buttons: cut |
| Cheap sound | No beeps, whooshes, pops or ticking (research 05 §7.1) |

Ads are the exception on amount: never still, something changes every 2-4 s (SPEC §3).
