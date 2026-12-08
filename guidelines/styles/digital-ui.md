# Digital-era UI

Styles born on screens, mostly in operating systems, app stores and SaaS since about 2000. Each one is an answer to
the same question: how should a flat pane of glass show depth, state and touchability? Using one signals "this is
software" and, often, which platform or decade it belongs to. Several of them are the default look of AI-made sites
right now, so this family needs the most honesty about cliché.

**Often the obvious answer for:** any B2B, dev-tool or AI product (precision dark SaaS, aurora gradients,
glassmorphism, bento feature grids); notes and knowledge tools (Notion-style document UI); consumer learning,
habit and kids' apps (Duolingo-style playful flat); "make it feel like iOS" briefs (Liquid Glass). Name these
defaults out loud before picking one.

## Skeuomorphism
- **Aliases:** realism UI, rich UI, "lickable" UI (Aqua era), tactile UI (its current revival)
- **Traits:** type: system sans or type borrowed from the object (stencils on a camera body, a notepad's marker
  face); colour: the real material's colours (leather browns, brushed aluminium, felt green, paper cream); layout:
  the object's layout (a calculator's keypad, a rack of hardware dials); texture: photographic or rendered
  material, stitching, grain, reflections, gloss; shape: bevels, knobs, toggles with travel, page curls, lighting
  from one fixed source above
- **Motion:** physical and weighted. Toggles flip with a click sound and haptic, pages curl, dials rotate with
  detents, needles overshoot and settle. 250-500 ms with gravity-like easing; small overshoot is in character.
- **Mechanism:** borrows the user's knowledge of real objects so controls explain themselves. Signals craft,
  care and a little nostalgia; in pro tools (camera, audio) it signals "this behaves like the real instrument".
- **Fits:** native and show; tools that mirror a real instrument (camera, synth, metronome, journal); hobbyist and
  enthusiast audiences; low density · **Fails:** dense operate screens, anything with no physical ancestor (an
  inbox has no object to copy), fast-moving brands; textures date quickly and look kitsch when half-done
- **RTL:** works with care. Mirror the reading flow and page-turn direction, but keep the light source and the
  physical logic of dials and knobs as they are in the real object.
- **Risks:** heavy images and shadows cost performance; low-contrast engraved text; decoration that hides state;
  **cliché today:** low. The iOS 6 version reads as dated; a restrained tactile revival is rare enough to stand out.
- **References** (checked 2026-12-09): [Skeuomorph, Wikipedia](https://en.wikipedia.org/wiki/Skeuomorph): Apple's
  skeuomorphic era and the 2013 shift away in iOS 7; [Aqua (user interface), Wikipedia](https://en.wikipedia.org/wiki/Aqua_(user_interface)):
  gel buttons, pinstripes and brushed-metal windows; [Halide](https://www.halide.cam/): a current pro camera app
  whose swipe-to-turn dial controls and etched-lens type borrow from camera bodies
- **Feels like:** mood 4 · temperature 5 · energy 3 · make 6 · price 5 · voice 4 · hand 3 · novelty 4 · risk 3 · age 2
- **Tom's history:** none yet

## Flat design
- **Aliases:** flat UI, flat 2.0 (with subtle shadows added back)
- **Traits:** type: clean sans, often a system face (San Francisco, Segoe, Roboto) or a geometric sans; colour:
  solid fills, bright saturated accents on white, no gradients; layout: grid-based, generous spacing, content first;
  texture: none; shape: simple rectangles and circles, line or solid glyph icons, outlined or ghost buttons
- **Motion:** colour and opacity fades, 150-250 ms ease-out, plus slides that explain where a screen came from.
  No bounce on surfaces since there's no depth to bounce in. iOS 7 added parallax and zoom transitions on top.
- **Mechanism:** strips decoration so content and type carry the screen. Signals modern, efficient, honest about
  being digital. It also scales well across screen sizes and is cheap to build.
- **Fits:** operate and explain; any audience; low to medium density; the safe base other styles are layered on ·
  **Fails:** when buttons and labels look the same (NN/g measured flat UIs as slower to use); brands that need
  warmth or a point of view; it is the definition of generic when nothing else is added
- **RTL:** works. Mirror the grid and directional icons; flat shapes carry no light direction to worry about.
- **Risks:** weak affordance (flat text links and ghost buttons go unnoticed); low-contrast "tasteful" greys;
  **cliché today:** medium. It's the invisible baseline of most of the web, so "flat" alone is no direction.
- **References** (checked 2026-12-09): [Flat design, Wikipedia](https://en.wikipedia.org/wiki/Flat_design): roots in
  Swiss style, Zune, Windows Phone, iOS 7, and the usability criticism; [iOS 7, Wikipedia](https://en.wikipedia.org/wiki/IOS_7):
  "sharper, flatter icons, slimmer fonts" and the complaints about hidden buttons and slow animations
- **Feels like:** mood 4 · temperature 3 · energy 4 · make 2 · price 3 · voice 4 · hand 1 · novelty 1 · risk 1 · age 4
- **Tom's history:** none yet

## Material Design (including Material 3 Expressive)
- **Aliases:** Material, Material You (M3, 2021), M3 Expressive (2025), "Quantum Paper" (codename)
- **Traits:** type: Roboto / Roboto Flex, Google Sans in Google's own apps, a clear type scale; colour: tonal
  palettes generated from one seed colour (dynamic colour from the wallpaper since M3), "on" colours for
  contrast; layout: 4/8 dp grid, cards, top app bars, FABs, bottom navigation; texture: elevation as tonal tint
  (M3) rather than heavy shadows; shape: rounded corners on a scale, and in Expressive a library of soft
  playful shapes (cookies, pills, blobs) that morph, plus much larger buttons and bolder, heavier headings
- **Motion:** meaningful transitions that show where things come from (container transform, shared axis). M3
  standard easing is a strong ease-out, 200-500 ms. Expressive moves to spring physics: shapes morph on press,
  buttons squish, lists stretch on overscroll, with visible but short bounce.
- **Mechanism:** a full system of rules makes a whole product feel consistent and native on Android. Expressive
  adds emotion back: Google's research reports large preference gains for expressive variants, strongest with
  ages 18-24, and also notes a minority who prefer calmer versions.
- **Fits:** native (Android, Flutter), operate; consumer apps; medium density; teams who need a ready system ·
  **Fails:** brands that must not look like Google; marketing pages, where it reads as an app template; iOS
  apps, where it feels foreign
- **RTL:** works. Material ships bidirectional guidance and mirrors layouts and directional icons; Roboto lacks
  Hebrew, so pair with Noto Sans Hebrew or Rubik (both on Google Fonts).
- **Risks:** tonal palettes can produce low-contrast pastels; Expressive's morphing shapes need reduced-motion
  fallbacks; **cliché today:** medium to high. Unthemed Material is instantly "a Google app"; Expressive is new
  enough to still read fresh on Android, less so on the web.
- **References** (checked 2026-12-09): [Material Design, Wikipedia](https://en.wikipedia.org/wiki/Material_Design):
  history from 2014 cards and depth through Material You and Expressive; [Expressive Design: Google's UX Research](https://design.google/library/expressive-material-design-google-research):
  the research behind M3 Expressive, the emotional attributes it was tested against, and the caution to start
  from user need
- **Feels like:** mood 4 (Expressive 6) · temperature 4 · energy 4 (Expressive 6) · make 1 · price 2 · voice 4 ·
  hand 1 · novelty 2 · risk 1 · age 4 (Expressive 6)
- **Tom's history:** none yet

## Metro and Fluent
- **Aliases:** Metro, Microsoft Design Language, Modern UI, Fluent Design System (2017), Fluent 2
- **Traits:** type: Segoe (Segoe UI, Segoe WP), and in Metro huge light-weight lowercase headings that bleed off
  the edge; colour: Metro used flat saturated tiles on black or white with one accent; Fluent uses neutral layers
  with one accent; layout: Metro is panoramic horizontal scrolling and a tile grid ("content before chrome"),
  Fluent is panes, navigation views and command bars; texture: none in Metro; Fluent adds materials (Mica, an
  opaque wallpaper tint; Acrylic, frosted glass for transient surfaces; Smoke for modal dimming); shape: square
  tiles in Metro, 4-8 px rounded corners in Fluent 2
- **Motion:** Metro: turnstile page flips, tiles that flip to show live content, type that slides in ahead of
  the content (parallax), crisp ease-out, 200-350 ms. Fluent: "connected" animations between surfaces,
  decelerate curves, light reveal on hover in early Fluent.
- **Mechanism:** Metro came from transit signage and Swiss typography: big type, flat colour, information as the
  interface. Fluent keeps the clarity and adds depth and light. Signals Microsoft, productivity, enterprise.
- **Fits:** Metro's type-led panorama: show and explain, dashboards made of live tiles; Fluent: operate and native
  on Windows and in Microsoft 365-adjacent enterprise tools, medium to high density · **Fails:** Metro on
  touch-poor desktops and in long reading; Fluent outside the Microsoft ecosystem can look like an Office clone
- **RTL:** works. Microsoft mirrors Windows fully for Hebrew and Arabic; Segoe UI covers Hebrew. Metro's
  bleed-off headings must bleed off the left edge in RTL.
- **Risks:** Metro's light thin headings fail contrast at small sizes; Acrylic is GPU-heavy, and Microsoft
  disables it in battery saver and high contrast; **cliché today:** low. Metro is rarely used now, so its
  type-first panorama can feel fresh; Fluent is common only inside Microsoft-land.
- **References** (checked 2026-12-09): [Metro (design language), Wikipedia](https://en.wikipedia.org/wiki/Metro_(design_language)):
  Swiss and transit-sign roots, Segoe, live tiles, Fluent as successor; [Material, Fluent 2 Design System](https://fluent2.microsoft.design/material):
  the four materials (solid, Mica, Acrylic, Smoke) and when each is used
- **Feels like:** mood 3 · temperature 3 · energy 4 (Metro 5) · make 2 · price 3 · voice 4 (Metro 6) · hand 1 ·
  novelty 3 (Metro 4) · risk 2 · age 3
- **Tom's history:** none yet

## Neumorphism
- **Aliases:** neomorphism, soft UI, soft skeuomorphism
- **Traits:** type: rounded or neutral sans, low-contrast grey text; colour: one pale background colour (light
  grey, pale blue, or a dark slate) shared by the background and every element; layout: sparse cards and big
  round buttons, mostly dashboards and remotes; texture: two soft shadows per element, a light one top-left and
  a dark one bottom-right; shape: pillowy rounded rectangles and circles that look extruded from, or pressed into,
  the surface
- **Motion:** pressing swaps the shadow from outset to inset, so the element sinks into the surface, 120-200 ms
  ease-in-out. Sliders and dials glide; nothing jumps, since everything is the same material.
- **Mechanism:** a softer, quieter skeuomorphism: the eye reads moulded plastic. It feels calm and premium in a
  still shot, which is why it spread fast on Dribbble in 2019-2020.
- **Fits:** show (one hero device mock-up, a smart-home or audio remote concept), a single tactile control in an
  otherwise flat UI; low density · **Fails:** real operate screens. Buttons, inputs and disabled states look
  alike; it collapses on busy content and fails in high contrast mode.
- **RTL:** works. The light source stays top-left by convention (it's light, not reading direction).
- **Risks:** contrast is the core problem: elements are separated only by shadows, which fail WCAG non-text
  contrast and vanish on poor screens; **cliché today:** medium. It reads as a 2020 Dribbble trend and is rarely
  shipped.
- **References** (checked 2026-12-09): [Neumorphism, Wikipedia](https://en.wikipedia.org/wiki/Neumorphism): the 2019
  coinage, the Dribbble banking-app shot that spread it, and the accessibility criticism;
  [Neumorphism.io](https://neumorphism.io/): a CSS shadow generator that shows the two-shadow recipe
- **Feels like:** mood 4 · temperature 4 · energy 2 · make 4 · price 5 · voice 2 · hand 2 · novelty 3 · risk 4 · age 4
- **Tom's history:** none yet

## Glassmorphism
- **Aliases:** frosted glass, glass UI, Acrylic (Microsoft), vibrancy/materials (Apple); Aero (Windows Vista/7) is
  its ancestor
- **Traits:** type: clean sans, white on glass; colour: vivid gradient or photo backgrounds behind
  semi-transparent white or dark panels; layout: floating cards and panels layered over a colourful field;
  texture: `backdrop-filter: blur()`, a hairline 1px light border, sometimes a little noise; shape: rounded
  rectangles, 16-24 px radius
- **Motion:** content scrolls under fixed glass and the blur updates live; panels fade and scale from 0.96-0.98
  to 1 in 200-300 ms; backgrounds drift slowly. The motion is mostly the background moving behind still glass.
- **Mechanism:** blur keeps context visible while separating layers, so hierarchy comes from depth rather than
  borders. Signals modern, light, "OS-native" polish. It needs something colourful behind it to work at all.
- **Fits:** transient surfaces in operate and native (menus, sheets, toolbars, overlays on media); show pages over
  photography or video; low density · **Fails:** as a whole-page skin; on white backgrounds (it disappears);
  dense text and data; low-end devices
- **RTL:** works. Nothing directional; the usual mirroring of layout.
- **Risks:** text contrast changes with whatever is behind it; blur is GPU-heavy, and Microsoft turns Acrylic off
  in battery saver; must fall back to solid for "reduce transparency"; **cliché today:** high. It is part of the
  AI-default cluster (glass card on a purple gradient), and agents "reject" it as a strawman. Use it on purpose,
  for overlays, or not at all.
- **References** (checked 2026-12-09): [Glassmorphism, Wikipedia](https://en.wikipedia.org/wiki/Glassmorphism): the
  2020 coinage, the blur-plus-outline recipe, Aero and Big Sur as precursors; [Acrylic material, Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic):
  a shipped glass recipe (blur, exclusion blend, tint, noise) with do's and don'ts and the battery and contrast
  fallbacks; [Glassmorphism CSS Generator, SquarePlanet](https://hype4.academy/tools/glassmorphism-generator): the
  generator from the studio that named the style
- **Feels like:** mood 4 · temperature 3 · energy 4 · make 2 · price 5 · voice 3 · hand 1 · novelty 2 · risk 3 · age 5
- **Tom's history:** none yet

## Claymorphism
- **Aliases:** clay UI, soft 3D UI, inflated UI
- **Traits:** type: rounded geometric sans, often heavy; colour: candy pastels with one strong accent; layout:
  floating cards and icons with generous padding; texture: two inner shadows (lighter top-left, darker
  bottom-right) that make the surface look like moulded clay, plus one large soft outer shadow, often pushed
  along the X axis; shape: very round, puffy corners, inflated 3D icons and characters
- **Motion:** squash and stretch. Presses squish to 0.95 and spring back past 1 with a visible overshoot;
  objects bob and wobble; 300-500 ms springs. Everything behaves like soft rubber.
- **Mechanism:** reads as touchable and toy-like, so it lowers the stakes. It fixes neumorphism's contrast problem
  by letting elements float in colour instead of hiding in the background.
- **Fits:** show and native for kids, casual games, consumer fintech onboarding, playful brands; low density ·
  **Fails:** serious or expert tools; dense data; anything where childish is wrong. Malewicz himself warns it can
  look childlike.
- **RTL:** works. Keep the light source fixed; mirror the layout only.
- **Risks:** stacked shadows are heavy to render; pastel-on-pastel text fails contrast; 3D assets bloat pages;
  **cliché today:** medium. The inflated-3D-icon look is common in app marketing and AI templates.
- **References** (checked 2026-12-09): [Claymorphism in User Interfaces, SquarePlanet (Michał Malewicz)](https://hype4.academy/articles/design/claymorphism-in-user-interfaces):
  the defining article and the inner-plus-outer shadow recipe; [Claymorphism: Will It Stick Around?, Smashing Magazine](https://www.smashingmagazine.com/2022/03/claymorphism-css-ui-design-trend/):
  how it grew from inflated 3D illustration (Spline) and a CSS build
- **Feels like:** mood 6 · temperature 6 · energy 5 · make 4 · price 2 · voice 4 · hand 3 · novelty 4 · risk 3 · age 6
- **Tom's history:** none yet

## Liquid Glass (Apple, 2025)
- **Aliases:** iOS 26 design, Apple's "new software design"
- **Traits:** type: San Francisco, often bolder, left-aligned large titles; colour: controls take their tint from
  the content beneath them and adapt to light and dark; layout: content runs edge to edge and controls float above
  it in a separate layer (capsule tab bars that shrink on scroll, floating toolbars, sidebars inset as panes);
  texture: real-time refraction and reflection of what's underneath, with specular highlights; shape: capsules
  and concentric rounded shapes that match the device corners
- **Motion:** the material is the motion. Lenses bend content as it scrolls past, highlights shift with device
  tilt, controls morph from one shape into another (a button grows into a menu), tab bars shrink on scroll and
  expand on return. Spring-based, fluid, with gentle overshoot.
- **Mechanism:** separates a "functional layer" of controls from the content layer, so content gets the whole
  screen. Signals Apple-native and current. Its costs are well documented: NN/g calls it out for low contrast and
  motion for its own sake.
- **Fits:** native on Apple platforms, where using the system components gets it for free and matches user
  expectations · **Fails:** imitated on the web or Android (it reads as a copy, and CSS can't do real
  refraction cheaply); text-heavy screens; busy photo backgrounds under controls
- **RTL:** works when you use Apple's system components, which mirror for Hebrew; hand-built imitations must
  mirror the floating controls and morph directions themselves.
- **Risks:** text over translucent controls loses contrast (NN/g's main finding); constant motion; honour Reduce
  Transparency and Reduce Motion; Apple added a more opaque "Tinted" setting in iOS 26.1; **cliché today:** high and
  rising. It is the 2025-26 version of the glass default; web copies are everywhere.
- **References** (checked 2026-12-09): [Apple newsroom, June 9 2025](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/):
  Apple's own description (refracts surroundings, specular highlights, shrinking tab bars); [Liquid Glass Is Cracked, and Usability Suffers in iOS 26, NN/g](https://www.nngroup.com/articles/liquid-glass/):
  the legibility and motion critique with screenshots
- **Feels like:** mood 4 · temperature 4 · energy 5 · make 3 · price 6 · voice 4 · hand 1 · novelty 3 · risk 3 · age 5
- **Tom's history:** none yet

## Bento grids
- **Aliases:** bento box UI, bento layout, feature grid
- **Traits:** type: one clear sans, a big stat or short headline per tile; colour: one consistent tile background
  (often off-white on white, or near-black on black) with each tile's own image or UI fragment; layout: a CSS grid
  of unequal tiles (one large, several medium and small) summing to a neat rectangle; texture: real product
  screenshots, icons, tiny animations inside tiles; shape: rounded tiles with a shared radius (16-32 px) and gaps
  of 8-24 px
- **Motion:** tiles stagger in 40-80 ms apart on scroll; hovering a tile plays its own small loop (a chart draws,
  a toggle flips); the grid stays still while tile contents move. No tile ever changes size on hover.
- **Mechanism:** borrowed from Apple's keynote summary slides: many features shown at once, sized by importance,
  scannable in one screen. Signals "rich product, well organised".
- **Fits:** show (feature sections, launch pages, portfolios, year-in-review), operate as a dashboard home; 4-8
  items of uneven weight · **Fails:** a single message, long lists (use a table), equal-weight items (it then
  looks arbitrary); on phones it becomes a plain stack of cards, so the idea must survive that
- **RTL:** works. Mirror the grid so the lead tile sits top-right.
- **Risks:** tiny text inside tiles; autoplaying loops in many tiles at once hurt performance and attention;
  **cliché today:** high. It's the default SaaS feature section and a staple of AI-made landing pages.
- **References** (checked 2026-12-09): [BentoGrids](https://bentogrids.com/): a curated collection of bento
  layouts; [How to Use Bento Grids Design in Your Web Projects, freeCodeCamp](https://www.freecodecamp.org/news/bento-grids-in-web-design/):
  the bento-box metaphor, Apple's use, and a CSS Grid build
- **Feels like:** mood 4 · temperature 3 · energy 4 · make 3 · price 5 · voice 4 · hand 1 · novelty 2 · risk 1 · age 4
- **Tom's history:** none yet

## Aurora and mesh gradients
- **Aliases:** Aurora UI, mesh gradient, blurred blob background, Stripe gradient
- **Traits:** type: clean sans, often white on the gradient; colour: 3-5 analogous hues (violet, blue, pink,
  orange, teal) blended into soft organic fields, often over near-black; layout: the gradient sits behind the
  hero or bleeds behind glass cards; texture: heavy blur, grain or noise to stop banding; shape: no edges, only
  oval blobs melted together
- **Motion:** slow drift. Blobs move and change hue on 10-30 s loops, a WebGL mesh ripples gently (Stripe's
  canvas gradient), or the field shifts toward the cursor. Must pause for reduced motion.
- **Mechanism:** colour without content: it makes a page feel alive and premium without saying anything.
  Signals tech, AI, fintech, "the future".
- **Fits:** show (hero sections, launch pages, event pages, app icons and wallpapers) · **Fails:** operate screens;
  any brand that wants to be remembered, because the gradient carries no idea; text-heavy pages (contrast drifts
  with the colours)
- **RTL:** works. Nothing directional.
- **Risks:** text contrast varies across the gradient; full-screen WebGL drains battery; banding on cheap screens
  without noise; **cliché today:** high. The purple-pink aurora is the single most recognisable AI-startup and
  AI-generated look right now.
- **References** (checked 2026-12-09): [Aurora UI, new visual trend for 2021, SquarePlanet (Michał Malewicz)](https://hype4.academy/articles/design/aurora-ui-new-visual-trend-for-2021):
  the article that named it, blurred organic gradient backgrounds; [How To: Create the Stripe Website Gradient Effect, Kevin Hufnagl](https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/):
  a rebuild of Stripe's animated canvas gradient with live demo and code
- **Feels like:** mood 4 · temperature 4 · energy 4 · make 2 · price 5 · voice 4 · hand 1 · novelty 1 · risk 2 · age 5
- **Tom's history:** none yet

## Neo-brutalism
- **Aliases:** neubrutalism, neobrutalism, soft brutalism (rounder variant)
- **Traits:** type: heavy grotesk or chunky display face, often big and tight, with a mono for details; colour:
  black ink on white or cream plus 1-3 loud flat fills (yellow, pink, mint, blue), no gradients; layout: blocky
  cards on a visible grid, stickers and labels slapped on, deliberate tilts; texture: none, or a dot or line grid;
  shape: thick 2-4 px black outlines, hard offset shadows (solid black, 4-8 px down-right, no blur), square or
  slightly rounded corners
- **Motion:** buttons press into their shadow: translate by the shadow offset and drop the shadow, 60-120 ms, no
  easing to speak of. Hovers lift by adding shadow. Stickers wobble or snap into place with a short spring;
  marquees scroll. Hard cuts beat fades.
- **Mechanism:** web brutalism's rawness made friendly. Outlines and hard shadows make every control obviously
  clickable, and the loud flat colour signals indie, honest, a bit cheeky. It says "made by people, not a
  corporation".
- **Fits:** show (indie products, creator tools, launches, portfolios), operate for light consumer and creator
  apps; young, design-aware audiences; low to medium density · **Fails:** enterprise, finance, health, anything
  that must feel calm or premium; dense tables (all those borders become noise)
- **RTL:** works. Hebrew has strong heavy sans faces (Rubik, Heebo Black, Secular One on Google Fonts); decide
  whether the hard shadow mirrors to down-left and keep it consistent.
- **Risks:** loud colour pairs can fail contrast; heavy borders everywhere flatten hierarchy; **cliché today:**
  medium to high. The 2022-24 wave (Gumroad and its clones, Figma community kits) made the yellow-card-black-shadow
  look common; it still works when the shapes and colours are your own.
- **References** (checked 2026-12-09): [Neobrutalism: Definition and Best Practices, NN/g](https://www.nngroup.com/articles/neobrutalism/):
  traits (high contrast, thick borders, solid offset shadows) and examples; [Gumroad](https://gumroad.com/): the
  best-known live example, loud flat colour, black outlines, hard shadows
- **Feels like:** mood 6 · temperature 5 · energy 6 · make 4 · price 2 · voice 7 · hand 3 · novelty 4 · risk 5 · age 6
- **Tom's history:** kitshn.com uses a soft neo-brutalism: graphite ink and one yolk yellow on white, thin ink
  edges, short hard shadows, round corners, an 18px dot grid, a yellow highlighter mark, tilted sticker pills and
  buttons that press into their shadow. tick3d also uses neo-brutalism.

## Precision dark SaaS (the "Linear look")
- **Aliases:** Linear-style, dark mode SaaS, dev-tool dark, "Vercel/Raycast look"
- **Traits:** type: Inter or a similar neo-grotesk at small sizes, tight tracking on headings, a mono for keys and
  IDs; colour: near-black (not pure black) backgrounds, 3-4 steps of grey surfaces, white text at 2-3 opacities,
  one desaturated accent (Linear's indigo), colour generated in a perceptual space (Linear moved to LCH);
  layout: dense sidebar plus list plus detail panes, keyboard hints everywhere, command palette; texture: 1px
  hairline borders at low opacity, faint radial glows and light beams on marketing pages, subtle noise; shape:
  6-8 px radii, small icons, compact rows
- **Motion:** fast and quiet. 120-200 ms ease-out, opacity plus a 2-4 px translate; nothing on keyboard actions;
  the command palette appears instantly. Marketing pages allow one slow reveal: a glowing line traces a border,
  a product screenshot tilts into place.
- **Mechanism:** restraint and density read as competence and speed: the product is for experts who live in it.
  Signals premium, engineered, "built by people who care about details".
- **Fits:** operate (dev tools, issue trackers, admin and B2B apps), show for the same products; technical,
  power-user audiences; high density · **Fails:** consumer, warm or playful brands; older or casual users; long
  reading (grey on black tires the eyes); every B2B product using it at once
- **RTL:** works with care. Inter has no Hebrew; pair a Hebrew sans with matching x-height (Heebo, Assistant or
  Noto Sans Hebrew on Google Fonts); mirror panes and keyboard-hint placement, keep code and IDs LTR.
- **Risks:** low-contrast greys on near-black, glows that do nothing; light mode often an afterthought;
  **cliché today:** high. It's the default look for AI, dev-tool and YC-era SaaS, and AI page generators reach
  for it.
- **References** (checked 2026-12-09): [Linear](https://linear.app/): the reference product and its marketing
  site; [How we redesigned the Linear UI (part II)](https://linear.app/now/how-we-redesigned-the-linear-ui): reducing
  visual noise, raising density, and the LCH theme system; [Raycast](https://www.raycast.com/): the same family
  applied to a launcher, keyboard-first
- **Feels like:** mood 2 · temperature 2 · energy 3 · make 4 · price 6 · voice 3 · hand 1 · novelty 2 · risk 2 · age 4
- **Tom's history:** none yet

## Minimal monochrome
- **Aliases:** black-and-white UI, Swiss web minimal, brutal-minimal (the plainer cousin), "Vercel look" in light
  mode
- **Traits:** type: one family doing all the work (a grotesk such as Geist or Inter, or a mono), hierarchy from
  size and weight only; colour: black, white and a grey ramp, colour reserved for status (red error, green
  success); layout: wide margins, strict grid, lots of empty space, text-first; texture: none; shape: hairlines,
  square or slightly rounded corners, underlined links
- **Motion:** almost none. 100-150 ms opacity and underline transitions, instant navigation, maybe one typographic
  moment (a heading that types in or snaps to the grid).
- **Mechanism:** removing colour removes brand noise, so content, product and type stand out. Signals
  confidence, taste and "we have nothing to dress up".
- **Fits:** explain (docs, design systems, portfolios, archives), operate for developer tools; design-literate
  audiences; any density · **Fails:** consumer brands that need warmth or joy; products with nothing visually
  interesting to show (the page then looks empty, not confident)
- **RTL:** works. Type-led layouts mirror cleanly; choose a Hebrew face of matching weight range.
- **Risks:** grey-on-white text that fails contrast; status shown by colour alone; **cliché today:** medium to
  high. It's the "tasteful default" of design-literate sites and AI generators; hard to make memorable without
  one strong typographic idea.
- **References** (checked 2026-12-09): [Geist Design System, Vercel](https://vercel.com/geist/introduction): a
  high-contrast mono system with its own Geist Sans and Mono typefaces; [Are.na](https://www.are.na/): a long-lived
  product built almost entirely from black-and-white type and blocks
- **Feels like:** mood 2 · temperature 2 · energy 2 · make 4 · price 5 · voice 3 · hand 1 · novelty 2 · risk 2 · age 3
- **Tom's history:** none yet

## Playful flat (Duolingo-style)
- **Aliases:** Duolingo style, friendly flat, chunky flat, gamified UI
- **Traits:** type: a heavy rounded sans for headlines (Duolingo's custom Feather Bold; DIN Next Rounded, now
  their own Duolingo Sans, for text), on the web Nunito or Rubik (both Google Fonts); colour: bright saturated
  primaries on white (Duolingo's green, plus yellow, red, blue, purple), each mapped to a meaning; layout: one
  task per screen, big full-width buttons, a path or map of progress; texture: none, flat vector characters;
  shape: every corner rounded (Duolingo's illustration guide calls pointy shapes off-brand), buttons with a
  darker bottom edge that reads as a thick 3D lip
- **Motion:** bouncy and rewarding. Buttons press down into their bottom edge in 50-100 ms; correct answers trigger
  a springy pop, sounds and a character reaction; streaks and XP count up; milestones get a full-screen
  celebration. Short springs with overshoot; failures get a gentle shake, never a punishment.
- **Mechanism:** game feedback makes repetitive tasks feel like progress, and soft round shapes make mistakes
  feel low-stakes. Signals friendly, encouraging, for everyone.
- **Fits:** native and operate for learning, habits, health nudges, onboarding, kids and families; low density ·
  **Fails:** professional and expert tools, finance, grief or serious health topics; data-dense screens;
  audiences who find gamification patronising
- **RTL:** works. Rubik and Heebo have Hebrew with matching rounded or friendly forms; mirror progress paths and
  "next" arrows, keep the celebrations.
- **Risks:** colour-only meaning (green and red for right and wrong) fails colour-blind users unless icons back
  it up; constant reward animations annoy; **cliché today:** medium. The look is strongly tied to Duolingo, and
  habit and learning apps copy it often.
- **References** (checked 2026-12-09): [Shape language: Duolingo's art style, Duolingo Blog](https://blog.duolingo.com/shape-language-duolingos-art-style/):
  the 2018 move from flat, pointy, muted shapes to bold, bouncy, bright ones with rounded buttons; [Duolingo app, Fonts In Use](https://fontsinuse.com/uses/59497/duolingo-app):
  Feather Bold and DIN Next Rounded in the app, with screenshots
- **Feels like:** mood 7 · temperature 6 · energy 6 · make 3 · price 1 · voice 6 · hand 2 · novelty 2 · risk 2 · age 6
- **Tom's history:** kitshn's app uses a flatter, playful variant of the kitshn look: hairline edges, round pills
  and a short press spring.

## Document UI (Notion-style)
- **Aliases:** block editor UI, Notion look, "docs as app", knowledge-base UI
- **Traits:** type: one comfortable reading face at 15-16 px, with a page-level switch between default sans, serif
  and mono (Notion's three styles); colour: white or warm off-white page, black text, muted tag and highlight
  colours; layout: a single centred text column with an optional full-width mode, a left sidebar tree, page
  icon (emoji) and cover image; texture: none; shape: blocks that reveal drag handles on hover, callouts, toggles,
  inline databases, hairline dividers
- **Motion:** almost invisible. The slash menu and hover handles appear instantly or in under 100 ms; dragged
  blocks lift with a shadow and others slide aside in 150-200 ms; pages open without transitions. The motion is
  the cursor, typing and blocks rearranging.
- **Mechanism:** the page looks like a document, so anyone can start typing, and power hides behind "/" and
  hover. Signals calm, editable, yours.
- **Fits:** operate and explain (notes, wikis, docs, CMS editors, internal tools, personal sites made in docs);
  knowledge workers; medium density · **Fails:** show pages that need persuasion; brands that need a strong face
  (it's designed to disappear); mobile editing of complex blocks
- **RTL:** works with care. Hebrew paragraphs need `dir="auto"` per block so mixed Hebrew and English lines align;
  sidebars and drag handles move to the opposite side.
- **Risks:** low-contrast grey metadata; hover-only controls that touch and keyboard users can't reach;
  **cliché today:** medium to high. Emoji-icon-plus-cover-image pages are everywhere, and many tools clone the
  block editor wholesale.
- **References** (checked 2026-12-09): [Style and customize your Notion page, Notion Help](https://www.notion.com/help/customize-and-style-your-content):
  the default, serif and mono page styles, small text, full width, callouts with icons; [Craft](https://www.craft.do/):
  a block-document app with a more polished, Apple-native take on the same idea
- **Feels like:** mood 3 · temperature 4 · energy 2 · make 3 · price 3 · voice 2 · hand 2 · novelty 1 · risk 1 · age 4
- **Tom's history:** none yet

