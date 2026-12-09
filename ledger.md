# Ledger: signatures Tom has shipped

What this file is for: the `goosebump` skill reads it before pitching, so a new signature may reuse a mechanism but
never repeats a look (SPEC §5.1 step 4). `taste-log` adds a row after a signature ships (SPEC §6.8).

How to read it. One row per signature. "Where" is hero, value moment (the place the product does its job),
conversion, section or ad. Status is shipped, cut or walked back, with the reason when the research records one.
Sources are the private research reports by number (03 sites, 04 apps, 05 Tom's feedback, 06 live review). Client
work is described by trade only. Mechanisms are explained in `guidelines/wow-mechanisms.md`.

## Sites and marketing pages

| Product | Signature: mechanism and metaphor | Look | Motion | Where | Status | When | Source |
|---|---|---|---|---|---|---|---|
| end2end (studio site, the 2025 template) | Self-handwriting hero word: six hand-traced SVG words draw stroke by stroke, erase in reverse, beside a hand-drawn box that resizes and tilts per word. A doodler's pen | Dark `#1D201F`, lilac `#bf95f9`, cream text, Excalifont display, doubled doodle borders | `pathLength` 0→1, 35 ms stagger, word cycle 5.5→3.5 s, reverse-order erase spring | Hero | Shipped, sped up twice; superseded by the tomcohen.dev rebuild | b0ca101, a32b2ca, 6d63f85 | 03 end2end |
| end2end | Line-boil icons: a star and a check swap between 5 hand-drawn variants (the hand-drawn V replaced a Lucide check) | Same | Sprite swap every 300 ms | Hero, services | Shipped | ca6d11f | 03 end2end |
| end2end | Services wheel with counter-rotating orbits; a click turns it along the shortest path | Same | Orbit 120→60 s linear | Section | Shipped (3,804-line component) | acdf8fc | 03 end2end |
| tomcohen.dev | Pen-written Hebrew word: the real font traced into pen strokes at build time, revealed right to left through a stroke mask on one progress value, with a sketch scene below that redraws for each word | Lilac Playpen Sans Hebrew on `#1d201f`, rough.js frame, 22 px dot grid | Steady-pen ease, 1.5-2.2 s write, 0.35 s backwards erase, 4.5 s per word, pauses off screen | Hero | Shipped. Rewritten 4 times in two days toward authenticity. the element Tom most often asks new work to echo | 8b552d5 → 1bc40f6 | 03, 05 §2.4, 06 |
| tomcohen.dev | Boiling sketch scenes: seeded rough.js geometry (corners overshoot, circles don't close) under a re-seeded turbulence filter | Hatched fills, rough double strokes | Frame morph 0.85 s overshoot, boil seed every 140 ms | Hero (with the word) | Shipped; the 140 ms boil is flagged as costly | 1bc40f6, 3b6f7ab | 03, 06 |
| tomcohen.dev | The same writer reused once, smaller, for role words on About | Same | About 5 s per word | About, where the page turns personal | Shipped | | 06 |
| tomcohen.dev | Automation hub: a chalk ring with connectors; a dot rides the active edge; stops cycling for good once clicked | Same | 2.8 s cycle, dot 1.4 s (SMIL) | /automation hero | Shipped | | 03, 06 |
| tomcohen.dev | "Sent" doodle: envelope sketches, a paper plane loops on a dotted trail into the slot, the flap closes, the envelope thumps, a badge pops | Same | `0-0.7s sketch · 2.3s thump · 2.45s badge · 2.8s burst` | Conversion (form sent) | Shipped | | 03 |
| tomcohen.dev | Sticky phone story: screens push in from the left (RTL), the old one recedes and dims, the phone tilts with scroll | Same | 0.7 s push; tilt follows section progress | Section | Shipped | | 03 |
| kitshn site | Ghost-cursor "try it" map: a cursor adds a site, types its name, drags the card into the Friends circle; the picture turns grey to colour (private to shared) and a toast says so | Graphite ink and yolk `#ffd23f` on `#fbfbf9`, soft neo-brutalism, 18 px dot grid | Once, about 6.8 s; 60 ms per character, 160 ms press, 340 ms spring pop, 1.3 s hold; stops on any real input | Hero | Shipped. Went toy → real product iframe (413 KB) → standalone toy. A 110 ms drag ease (27 px lag) removed | 2026-10-31, b765578 | 03, 05 §1.3, 06 |
| kitshn site | Three-panel storyboard: code is copied, the card is shared, a browser types the URL | Same | One shared 12 s `--cycle`, panels phased by percentage | Section | Shipped | | 03, 06 |
| kitshn site | Recipe flow-map: wires run from config rows through a "kitchen" hub to destinations; dots travel in the real deploy order; cards get a SERVED pill | Same | Trip 1.3 s, rest 3 s | Section | Shipped; built after Tom asked for simulated lines between the computer and the cloud | asked 2026-10-31 | 03, 05 §2.7, 06 |
| kitshn site | How-it-works explorer: a step player; parts outside the journey go grey; dashed wires march | Same | 5.2 s per step, 650 ms per hop | /architecture | Shipped | | 03, 06 |
| nykma site | The page is a scroll-scrubbed 30 s video: pinned stage, player bar with five chapters and a timecode, click to jump | Paper `#F4EFE6`, ink, marker red `#E8301F`, JetBrains Mono | Scroll is the playhead, eased by a frame-rate-independent lerp; no libraries | Home "how it works" | Shipped; Tom's own brief: animate the page like a video that reacts to the scroll | brief 2026-11-21 | 03, 05 §2.5, 06 |
| nykma site | Headline becomes the first input: the title's letters arc into the chat box, "your" becomes "my", weight thins 800 to 600; a paper card rises over the hero | Same | Letter stagger 0.014 screens, ±7° alternate tilt, sine arc | First scroll | Shipped; letters collide at phone width | brief 2026-11-21 | 03, 05 §2.5, 06 |
| nykma launch ad | Wall of real ads on a tilted 3D plane; the camera flies through the words into the wall and lands on the brand name with a white flash | Real ad clips | Rows at seeded speeds; z -1100→300 inQuart with a blur ramp | Ad | Shipped | | 03 |
| tomcohen ad kit (nykma) | Tutorial kit: springing entrances with tilt, stickers that settle with a pen-stroke burst, a decaying push-in, a lilac flash on every cut | Lilac on dotted `#1D201F`, Fredoka | Stickers 320/12 spring, Enter 260 px with -4° | Ads, reels | Shipped | | 03 |
| MathbookLM site | The hero reenacts the product: ink writes itself, a dashed lasso circles it, the toolbar pops, a cursor taps; three scenes, same intro, different answers | Fixed dot-grid paper, Virgil hand font in plain HTML | Write 950 ms `(.5,0,.3,1)`, lasso 600 ms, toolbar 320 ms overshoot, 3 s holds, 26 s loop | Hero | Shipped; the answer sits below the fold on a laptop | | 04, 06 |
| MathbookLM site | Solving partner: a chat answers while the canvas fills with hand-written steps and a sketch; the result gets an irregular-radius circle | Same | 12 s loop, strokes 420 ms with 110 ms stagger | Section | Shipped | | 06 |
| interactiveslides.app | The product's live output is the hero: each slide is a sandboxed program, one slider drives the animation, readouts and chart. One taped note at 1.6° is the only off-grid object | Dotted notebook `#f9f9f9`, indigo `#514fbb`, "three pens, one meaning each" | Nothing moves on load | Hero, sample deck | Shipped. Note tilt cut 2.2°→1.6°; handwriting removed the day it shipped | d080557 → f9eaf88, f0f3db7 | 03, 06 |
| gomlinjobs.com | The app's swipe stack rebuilt in the browser with the app's own constants, driven by an invisible finger with a touch dot, ending on the "Applied" pill and streak banner | Phone frames, gomlin indigo-violet | 0.62 s drag, 160 ms hold, 0.18 s fly-out; 25° rotation, back card 0.96→1, buttons 1.35× | "How it works" section | Shipped; Tom's brief: rebuild the app's elements live instead of pictures. Three demos loop at different lengths and compete | brief 2026-11-01 | 05 §1.3, 06 |
| Trainer template (personal trainer) | Barbell seen from the side; calibrated plates fly in and stack inner to outer | Ink `#0e1a33`, chalk, plate colours, Karantina display | 0.62 s `(.2,.9,.25,1.08)`, 0.16 s stagger, once | Hero | Shipped | 2026-11-01 | 03 |
| Trainer template "golden" (older adults) | No motion; a three-step text-size control is the wow | Plum on lilac, Fredoka, 1.25 rem base | None | Site-wide | Shipped | 2026-11-01 | 03 |
| Trainer template "trail" (trail runner) | An elevation profile draws across the hero photo; flags are planted at stations, and each flag is a nav link | Pine, paper, trail-marker orange and blue | Trace 1.7 s, a flag every 0.34 s | Hero, doubles as nav | Shipped; reused verbatim in one demo site | 2026-11-01 | 03 |
| Demo site: nail studio | Nail tips painted in the studio's polish colours, cuticle to free edge | Almond-shaped portrait, fanned tips | Clip-path paint 0.6 s, 0.12 s stagger | Hero | Shipped | 2026-11-16 | 03 |
| Demo site: pilates studio | A reformer whose carriage glides out and back on colour-coded springs | Side-view drawing | 2.6 s `(.45,0,.3,1)` | Hero | Shipped | 2026-11-16 | 03 |
| Demo site: pilates studio | A spine of 15 vertebrae rolls up from the bottom, like the pilates cue | S-curve built with `sin` | 0.5 s, 0.09 s per vertebra | Hero | Shipped | 2026-11-16 | 03 |
| Demo site: coach | A crossroads: one path forks, the chosen way draws right to left; a prop shows progress | Line drawing | Trunk 0.9 s, chosen path 1.4 s, end dot pops at 2.8 s | Hero | Shipped | 2026-11-16 | 03 |
| Demo site: hair salon | A flowing hair strand; flagged points become labels that link to services | Catmull-Rom strand | 1.8 s draws, then label pops | Hero, doubles as nav | Shipped | 2026-11-16 | 03 |
| Demo site: makeup artist | Brush-stroke swatches of the artist's shades; each process step adds one | Swatches | Keyframed swatches | Hero, process | Shipped | 2026-11-16 | 03 |
| Client: late-night food ordering | A neon tube logotype powers on with an irregular flicker, then add-to-cart reuses the neon: light traces the card, the item flies to the cart, the counter pops | Outlined text as a pink tube (`-webkit-text-stroke`) beside a solid mint word | 2.5 s once; border trace 4 × 0.5 s at 0.15 s steps; fly 0.7 s | Hero and conversion | Shipped | live 2026-11-30 | 06 |
| Client: composer's portfolio | The huge serif name rises and shrinks into the nav and becomes the logo; a rounded sheet slides over the pinned video | One serif for the name only, warm tans and forest greens | First 500 px of scroll, by transform (moved off font-size) | Hero | Shipped; no reduced-motion support | Mar-Jun 2026 | 03, 06 |
| Client: video editor's agency | Shine-sweep CTA; process connectors that draw, carry a dot, then shimmer; flip cards for founders | Navy, cyan chrome, orange for the CTA only | Sweep 0.75 s on hover and focus; shine every 2.8 s; flip 0.65 s | CTA, section | Shipped (the fourth design) | Jun 2026 | 03 |

## Apps and tools

| Product | Signature: mechanism and metaphor | Look | Motion | Where | Status | When | Source |
|---|---|---|---|---|---|---|---|
| MathbookLM app | The answer is written back by hand onto the student's canvas (LaTeX to hand-drawn elements), colour-keyed and boxed, and the camera glides to it | Paper and black ink, Virgil | App chrome 70-150 ms; one camera move | Value moment | Shipped; its background card was cut days after it became the centrepiece | bd01242 | 04 |
| teach (Stage) | Ink writes itself, answers get circled by hand, a marker sweeps, code morphs | 24 px dot paper, indigo, Virgil | Write 950 ms on `(.5,0,.3,1)`, RTL-aware | Lesson step | Shipped | | 04 |
| teach | 3D thermodynamics lab with live diagrams on one rAF loop | three.js | Pauses off screen; no autostart under reduced motion | Lesson | Shipped; Tom asked for a smooth, interactive three.js build | asked 2026-11-16 | 04, 05 §2.7 |
| Helix ad studio | Agent theatre: a named cursor types the script, stills develop blur to sharp, a loupe walks the contact sheet, an APPROVED stamp slams down | Film-lab tokens (lightbox, sheet, signal blue), filmstrip sprockets | Develop 1.3 s; stamp -7°, scale 1.8→.96→1 in 520 ms; every event held ≥900 ms | Value moment (the live making-of) | Shipped | 51220a6 | 04 |
| tick3d | Drag-to-spin 3D tower, hard-shadow press, a synthesized note per cell, a shake with red for a refused move | Neo-brutal, 3 px borders, zero-blur shadows sized by importance | 0.4° per px, 6 px tap threshold, press 80 ms, refusal 0.9 s | Core gesture | Shipped; rebuilt as pre-painted sheets because turning slowed with every mark; offset shadows became base plates | 76d329c, a44b38a, 02d03b0 | 04 |
| gomlin app | Spring swipe stack; the action bar grows with the drag; buttons squash and stretch | Indigo-violet, light default | 20% threshold or 600 px/s; spring 350/24; 25° max; 180 ms out; 1.22/.93/1.06 over 520 ms | Core gesture | Shipped; no haptics, no reduced motion | | 04 |
| Inkwire (t3code theme) | Controls drawn a little differently each time: an offset pencil-pass outline, tilt and corners per item, stable per id; broken-wire frames on your own messages; dashed means disabled | Neon on graphite with a paper variant; cyan for action, magenta for live | 140 ms state changes only; nothing animates continuously | Whole chrome | Shipped; a restrained pass was reverted toward bold 40 min later | 2026-10-18, 8e46733 | 04 |
| agents dashboard | Cables carry a gradient pulse along the workflow chain; vertical on mobile | Instrument panel, a colour per step kind, Plex | Flow 2.4 s, staggered 0.3 s per node | Workflow view | Shipped; Tom asked for connected blocks shown aesthetically | asked 2026-11-15 | 04, 05 §1.7 |
| eldritch-endless | A 3D card flip at the real card ratio; the back is a branching story with earlier steps greyed in place | Cosmic-horror tokens, Cinzel, Crimson, Special Elite | 700 ms web, 600 ms Flutter | Core gesture | Shipped | | 04 |
| tick3d-factory | The codebase as a walkable 3D factory; packets glow along real code paths | Daylight field, steel belts lit only when selected | Camera fly-to, roofs lift | Experiment | Unmerged; toned down from dark to day | 1ccba4c | 04 |
| luxcal | Day cells show the Gregorian and Hebrew dates together | Dark violet, teal | None | Calendar | Shipped (early client job, baseline) | 2023-25 | 04 |
| academic_reader | Karaoke reading: the current line is amber and centred, read lines go grey | Stock Tailwind | Scroll to centre | Reader | Shipped (earliest, baseline) | Nov 2025 | 04 |

## Cut or walked back

| Product | What | Why it went | When | Source |
|---|---|---|---|---|
| end2end | A chalk circle that circles the hero image twice; an SVG hero animation | Reverted the same day | 69387f4, 0d31e41 | 03 |
| end2end | Parallax purple blur blobs on About | "for a cleaner design" | 49b11bf | 03 |
| tomcohen.dev | About's draw-in notes and arrows, CSS titled "The single orchestrated moment" | Cut hours later; only the waving illustration stayed | 2026-11-16, 89ba7cb | 03 |
| tomcohen ads | Words that write themselves by hand | Less clear; Tom asked for clear, direct text instead | 2026-11-01 | 03, 05 §9 |
| kitshn site | The real product in an iframe as the hero demo | 413 KB; replaced by a toy that "talks to nothing"; Tom asked for a simulation of the real UI | 2026-10-31 | 03, 05 §1.3 |
| kitshn site | "How sharing works" section | The hero already teaches it | OWRk/23 | 03 |
| kitshn enterprise | Pop and shake keyframes, a red button under a lid, a 341-line access-console sim with its own ghost cursor | Professional audience; Tom asked for static cards. A quieter version with no hard shadows and no motion was reverted after 7 minutes, keeping the home page's look with nothing popping in | OWRk/47-68 | 03, 05 §1.5 |
| nykma site | three.js "code behind a frame" section | Deleted a day after shipping | c688d11 | 03 |
| nykma site | Hero terminal; a sideways showreel | Replaced by a wall where "nothing scrolls sideways" | 11-19/20 | 03 |
| interactive-slides | Caveat handwriting annotations | Removed the same day: "No handwriting anywhere" | 24ff875 → f0f3db7 | 03 |
| MathbookLM app | Explain background card; drag-to-canvas gesture | Container removed; an explicit button replaced the gesture | bd01242, ab3c36c | 04 |
| Inkwire | Grid canvas | "made scrolling lag" | b21816f | 04 |
| Client: video editor's agency | Scroll bar as a video-editor timeline | Made slim, then deleted | Sep 2025 → Jun 2026 | 03 |
| Client: video editor's agency | Scroll snake, blur blobs, grain, blend-mode name boxes | Replaced hours later by a quiet navy canvas | 1 Jun 2026 | 03 |
| Client: video editor's agency | 3D video cube intro with a phased scroll morph | Replaced by a plain funnel about ten days later | Jun 2026 | 03 |
| Client: composer's portfolio | "Depth sandwich" (cards sliding behind a cut-out person); italic display hook | Removed; the hook became small tracked caps | 2026 | 03 |

## Patterns across the ledger

1. **Every signature acts out the product's verb or the trade's object.** Plates load, a carriage glides, polish
   paints, a card is shared, ink answers, a stamp approves, a card is swiped. None is a generic effect. (03 move 1,
   04 "what they share", 06)
2. **Mechanisms already used several times:** writing by pen or wipe (end2end, tomcohen.dev, MathbookLM site and
   app, teach); a scripted cursor or finger (kitshn, MathbookLM site, gomlinjobs.com, Helix); dots or pulses on
   wires (kitshn twice, the automation hub, agents, tick3d-factory, the agency connectors); grey or dim as state
   (kitshn twice, tick3d's 0.35 board fade). Reusing one is allowed. Make the look new.
3. **Looks already taken:** lilac on `#1D201F` with Excalifont or Playpen (his own brand); soft neo-brutalism with
   hard offset shadows and tilted stickers (kitshn, tick3d); dot-grid paper with a hand font (MathbookLM, teach,
   interactive-slides, tomcohen.dev); line drawings of a trade's tool that play once on load (the demo sites).
   A new signature should not land in any of these by default.
4. **Placement decides survival.** Hero and value-moment signatures stay. What sat on secondary pages (About notes,
   the enterprise sim, the three.js section, the cube intro) was cut within hours or days. (03 "Things he walked
   back", 04 walk-back table)
5. **Cut reasons in the evidence:** clarity (handwriting as text, twice), performance (Inkwire's grid, the tick3d
   tower, the 140 ms boil flagged), the real product embedded instead of simulated, decoration with no meaning (blobs,
   grain, snake), and audience (static for the enterprise page). The toning down hits the furniture around the
   signature, not the signature, and Inkwire's one restrained pass was reverted toward bold. (04 "the pattern")
6. **Tuning goes toward readable and direct.** Cycles slowed to 4.5 s so words can be read, tilt cut from 2.2° to
   1.6°, drag lag removed so the card follows the finger, and Tom asked for the self-drawing element to draw faster
   and then stay drawn (05 §2.4).
7. **The audience can make the wow motionless.** The golden template's wow is a text-size control, and
   interactiveslides.app moves nothing on load. (03, 06)
8. **Known gaps behind shipped signatures:** reduced motion missing on the client sites and older work, a hero loop
   with no pause control (tomcohen.dev), and a payoff below the first screen on phones (kitshn, tomcohen.dev) or
   laptops (MathbookLM). (03 weak spots, 06)
