# Material and 3D

Styles that make the screen look like a physical substance: clay, rubber, metal, foil, glass, paper, plastic, yarn,
light in a glass tube. They turn abstract software into an object you want to touch, and they show that something was
built. Most are made in a 3D tool (Blender, Cinema 4D, Spline) and shipped as images, video or a WebGL scene, so they
cost more to make and to load than flat styles, and a cheap execution shows at once.

**Often the obvious answer for:** AI and fintech heroes that want "friendly but premium" (a Spline clay blob, a glass
lens, a chrome logo), kids, wellness and onboarding illustrations (clay, toy plastic), B2B infrastructure and cloud
pages (isometric stacks with tiny people), "futuristic" or Web3 launches (holographic foil, refractive glass), and
hardware launches (Apple-style product renders). A glossy 3D object floating on a pale gradient is now a template look;
name it before you use it.

## Clay 3D
- **Aliases:** claymorphism, soft 3D, clay render, 3D emoji style
- **Traits:** type: rounded sans at heavy weights, short lines (Nunito, Fredoka or Baloo 2 on Google Fonts; Fredoka
  has Hebrew); colour: matte pastels or candy colours on a light tinted ground, one darker accent to carry contrast;
  layout: a few big floating objects, cards with very large radii, generous padding; texture: matte, almost no
  specular, soft ambient occlusion in creases; shape: puffy rounded volumes; in UI, cards with two inner shadows
  (light top-left, dark bottom-right) plus one soft outer shadow
- **Motion:** soft and weighted. Objects drop in, squash 5-10% on landing and settle with one small overshoot (spring,
  400-600 ms). Hover lifts an object 2-4 px and widens its shadow. Idle objects bob slowly on 3-5 s loops.
- **Mechanism:** matte, rounded volumes read as safe and graspable, so abstract features feel friendly and
  low-stakes. It signals consumer, approachable, a little childlike.
- **Fits:** show (onboarding art, empty states, landing heroes), native (icons, badges, achievements); consumer
  finance, health, learning, kids; low density · **Fails:** dense operate screens, tables, serious B2B, and anywhere
  the childlike tone undercuts trust (legal, medical results)
- **RTL:** works; the objects have no reading direction. Mirror the layout, keep the light source as it is.
- **Risks:** pastel text on pastel clay often fails WCAG contrast; inner-shadow cards have weak edges for low-vision
  users; raster renders add weight (ship sized WebP or AVIF). **Cliché today:** high. 3D emoji sets, Spline clay
  heroes and "claymorphism" Dribbble shots have been everywhere since 2021-22, and it is one of the strawmen agents
  name and reject, so picking it needs a real reason.
- **References** (checked 2026-12-09): [Claymorphism in user interfaces, HYPE4 Academy](https://hype4.academy/articles/design/claymorphism-in-user-interfaces):
  Michał Malewicz's recipe (two inner shadows, one outer shadow, bulging rounded shapes);
  [Fluent UI Emoji](https://github.com/microsoft/fluentui-emoji): Microsoft's open emoji set; each emoji folder has a
  `3D` version, a good reference for matte clay icons
- **Feels like:** mood 6 · temperature 6 · energy 4 · make 3 · price 3 · voice 4 · hand 3 · novelty 2 · risk 2 · age 6
- **Tom's history:** none yet

## Inflated and puffy 3D
- **Aliases:** balloon 3D, inflatable type, puffy type, bubble 3D
- **Traits:** type: letters blown up into balloon forms, usually rendered as images; for live text, a fat rounded
  display face (Rubik Bubbles or Bagel Fat One on Google Fonts; Rubik Bubbles has Hebrew); colour: one saturated hue
  per object with hard white highlights, sometimes a chrome or pearl coat; layout: one oversized inflated word or
  object as the hero, little else; texture: glossy latex or vinyl, pinched seams, tight wrinkles where forms meet;
  shape: swollen edges, no corners, everything under air pressure
- **Motion:** inflate and deflate. Enter by scaling up from about 0.9 with a wobbly, under-damped spring (600-900 ms);
  squash on contact; breathe at idle (1-2% scale over 3-4 s); drift as if lighter than air. A press squishes and
  springs back.
- **Mechanism:** inflation exaggerates volume and tension, so things look light, funny and slightly absurd. It
  signals pop culture, events, streetwear and the Y2K revival.
- **Fits:** show (event and festival identities, music, fashion drops, campaign heroes), social and ads; young
  audiences; very low density · **Fails:** operate and explain surfaces, long text, brands that need sobriety
- **RTL:** works with care. Hebrew balloon lettering usually has to be modelled word by word, and inflation closes the
  small gaps and corners that separate ב/כ, ד/ר and ה/ח, so test legibility with Hebrew readers.
- **Risks:** a word-as-image needs real text beside it or as alt text; swollen counters hurt legibility; renders are
  heavy. **Cliché today:** medium-high. Inflated text effects and type packs have been stock-site staples since
  about 2023.
- **References** (checked 2026-12-09): [Monga's identity for Sopro, It's Nice That](https://www.itsnicethat.com/articles/monga-sopro-graphic-design-project-031224):
  an inflatable-art festival branded with balloon type rendered by Neurad;
  [Thomas Burden's inflatable type, Creative Boom](https://www.creativeboom.com/work/thomas-burden/): Cinema 4D
  experiments, good for seams, wrinkles and pressure;
  [Balloon Dog (Blue), Jeff Koons, The Broad](https://www.thebroad.org/art/jeff-koons/balloon-dog-blue): the fine-art
  source of the pumped-up, mirror-coated form
- **Feels like:** mood 7 · temperature 5 · energy 6 · make 4 · price 3 · voice 7 · hand 2 · novelty 4 · risk 4 · age 7
- **Tom's history:** none yet

## Chrome and liquid metal
- **Aliases:** Y2K chrome, chromecore, liquid chrome, mercury, T-1000 metal
- **Traits:** type: chrome-rendered wordmarks with bevels, or wide sharp display type (Michroma on Google Fonts) over a
  plain neutral body sans; colour: near-black or deep blue ground; the metal shows its environment (sky tone above,
  dark horizon, white hot spots), sometimes tinted; layout: one central metal object or logo in a lot of dark space;
  texture: mirror reflections, hard specular streaks, an HDRI environment map; shape: melted blobs that merge
  (liquid metal), sharp bevelled chrome (Y2K logos), or spiky tribal forms (the 2020s revival)
- **Motion:** you see metal through moving reflections. Rotate the object slowly or move the environment so
  highlights slide across it (6-12 s). Liquid metal morphs between shapes with slow-in, slow-out easing (800-1500 ms),
  drips, splits and re-merges. The cursor can tilt the reflection.
- **Mechanism:** a mirror surface reads as expensive, cold and futuristic, and it borrows sci-fi and Y2K memory. It
  signals music, fashion, nightlife and tech launches.
- **Fits:** show (album and fashion campaigns, hero logos, launch videos); youth culture; low density · **Fails:**
  operate surfaces, light themes (chrome needs darkness around it to reflect), text-heavy pages
- **RTL:** works for logo objects and abstract forms. Hebrew chrome lettering needs custom modelling.
- **Risks:** text on chrome changes contrast as highlights move; WebGL environment maps are heavy; fast sliding
  reflections can bother people with vestibular disorders, so honour reduced motion. **Cliché today:** high in music,
  streetwear and AI launch videos; "Y2K chrome text" is a one-click preset.
- **References** (checked 2026-12-09): [Y2K aesthetic, Wikipedia](https://en.wikipedia.org/wiki/Y2K_aesthetic):
  metallic "chromecore", blobjects and glossy 3D in the era's graphic design;
  [T-1000, Wikipedia](https://en.wikipedia.org/wiki/T-1000): the liquid-metal "mimetic polyalloy" and ILM's CGI
  morphs in Terminator 2, the root reference for liquid-metal motion
- **Feels like:** mood 4 · temperature 2 · energy 5 · make 4 · price 5 · voice 6 · hand 1 · novelty 4 · risk 5 · age 6
- **Tom's history:** none yet

## Holographic and iridescent
- **Aliases:** holo foil, holofoil, iridescent gradient, oil slick, pearlescent, thin-film
- **Traits:** type: clean sans, or type that looks foil-stamped, on white or black; colour: a pale shifting spectrum
  (cyan, pink, lilac, mint, pale yellow) that changes with angle, on a neutral base; layout: one card, sticker or
  object carries the foil, everything else stays neutral; texture: diffraction patterns, sparkle, foil grain, bands
  of thin-film colour; shape: flat cards and stickers, or soap-bubble spheres
- **Motion:** colour follows angle. The card tilts with the pointer or gyroscope (about ±10-15°), the gradient
  position moves with the tilt and a glare spot follows the cursor. Idle shimmer is slow (4-8 s). Without movement the
  colour should barely change.
- **Mechanism:** iridescence means collectable, authentic, special (trading cards, security holograms, premium
  packaging), and it rewards interaction because the surface answers your movement.
- **Fits:** show (membership cards, tickets, collectibles, beauty launches), native (a card in a wallet that tilts);
  collectors, beauty, gaming; one focal object · **Fails:** full backgrounds (they turn into a gradient wallpaper),
  operate data screens, any body text on the foil
- **RTL:** works; tilt effects are symmetric.
- **Risks:** text on a moving rainbow fails contrast somewhere; tilt and gyroscope motion need a reduced-motion
  fallback; strong glare can flash. **Cliché today:** medium-high. Iridescent gradients were a Dribbble and Web3
  staple around 2018-2022; a single foil object with real tilt interaction still reads fresh.
- **References** (checked 2026-12-09): [Pokémon Cards CSS Holographic Effect](https://poke-holo.simey.me/): live demo
  of trading-card foil finishes done in the browser;
  [pokemon-cards-css, GitHub](https://github.com/simeydotme/pokemon-cards-css): the source, built from CSS
  transforms, gradients, blend modes and filters;
  [Iridescence, Wikipedia](https://en.wikipedia.org/wiki/Iridescence): the physics (colour shifting with angle,
  thin-film interference in soap bubbles and oil on water)
- **Feels like:** mood 5 · temperature 3 · energy 5 · make 4 · price 5 · voice 5 · hand 1 · novelty 4 · risk 4 · age 6
- **Tom's history:** none yet

## Low poly
- **Aliases:** faceted 3D, flat-shaded 3D, polygon art; PS1 style is the textured, wobbly retro variant
- **Traits:** type: geometric sans with flat terminals; pixel or bitmap faces for the PS1 variant; colour: every face
  one flat tone, lighting makes a stepped gradient across faces, 2-6 hue palettes, or a white world with one signal
  colour; layout: landscapes, small scenes, one faceted mascot; texture: none on the classic style; low-resolution
  warped textures and vertex jitter on the PS1 variant; shape: visible triangles and hard facet edges
- **Motion:** rigid. Objects rotate as solid bodies and facets flip light as they turn; the camera orbits slowly.
  Transitions can shatter a shape into triangles. UI moves in 200-400 ms; the retro variant steps at 12 fps.
- **Mechanism:** visible facets show the construction, so it reads as made from geometry, game-like and nostalgic for
  N64 and PlayStation. It is also cheap to render in WebGL.
- **Fits:** show (games, indie studios, outdoor and travel illustration), explain (simple 3D diagrams); gamers,
  indie audiences; low to medium density · **Fails:** premium brands, operate data UI, anything that needs
  photoreal product detail
- **RTL:** works; no directional bias.
- **Risks:** light on performance; contrast depends on the palette. **Cliché today:** medium. The 2013-2016 wave of
  low-poly wallpaper backgrounds looks dated; the PS1 revival is current in indie games.
- **References** (checked 2026-12-09): [Low poly, Wikipedia](https://en.wikipedia.org/wiki/Low_poly): the technique
  and the deliberate art style, Timothy J. Reynolds, a list of low-poly games;
  [SUPERHOT](https://superhotgame.com/): the official site of a low-poly game whose minimalist white world, red
  enemies and black weapons show how far one signal colour can carry
- **Feels like:** mood 5 · temperature 3 · energy 4 · make 4 · price 2 · voice 4 · hand 1 · novelty 3 · risk 3 · age 5
- **Tom's history:** none yet

## Voxel
- **Aliases:** voxel art, blocky 3D, cube art, Minecraft style
- **Traits:** type: pixel or blocky faces for headings (Silkscreen or Press Start 2P on Google Fonts, neither has
  Hebrew), a plain sans for body; colour: bright limited palettes, one colour per voxel, soft global light and ambient
  occlusion; layout: dioramas on a floating base seen from a fixed isometric-style camera; texture: none, the cube
  grid is the texture; shape: cubes and stepped silhouettes
- **Motion:** block by block. Scenes build up voxel by voxel (10-30 ms stagger), characters hop with squash and
  stretch, things break into cubes. The camera stays at its angle and rotates in 90° snaps.
- **Mechanism:** voxels are 3D pixel art, so it reads as buildable, game-like and friendly; the grid promises that
  things can be taken apart and rebuilt.
- **Fits:** show (games, creative tools, kids' education), native games; young and gamer audiences; low density ·
  **Fails:** serious or premium brands; the Minecraft association is strong, so it can look derivative
- **RTL:** works for scenes; keep Hebrew text out of pixel fonts and in a real Hebrew face.
- **Risks:** pixel fonts are hard to read small; big scenes are heavy. **Cliché today:** medium, tied closely to
  Minecraft and Crossy Road.
- **References** (checked 2026-12-09): [MagicaVoxel](https://ephtracy.github.io/): the free voxel editor and renderer
  behind many voxel dioramas; [Crossy Road](https://www.crossyroad.com/): Hipster Whale's hopping game in voxel
  graphics; [Voxel, Wikipedia](https://en.wikipedia.org/wiki/Voxel): voxel art as "3D art analogous to pixel art"
- **Feels like:** mood 6 · temperature 4 · energy 5 · make 4 · price 2 · voice 5 · hand 2 · novelty 3 · risk 3 · age 7
- **Tom's history:** none yet

## Isometric illustration
- **Aliases:** iso, 2.5D, axonometric illustration, isometric pixel art
- **Traits:** type: clean sans, labels on leader lines; colour: flat or softly graded fills, three tones per object
  (light top, mid left, dark right), muted palettes; layout: everything on a 30° grid (or the 2:1 pixel line, about
  26.57°), no vanishing point, far objects the same size as near ones; texture: flat; stepped 2:1 lines in the pixel
  variant; shape: boxes, platforms, stacked layers, servers, small figures
- **Motion:** moves only along the iso axes. Layers lift apart to explode a stack (300-500 ms, ease-out), packets
  travel along iso pipes, and pieces of architecture rotate in snaps, as in Monument Valley.
- **Mechanism:** it shows a whole system at once without perspective distortion, so it explains structure (stacks,
  flows, cities, buildings). It reads as organised and technical.
- **Fits:** explain (architecture, infrastructure, onboarding), show (B2B landing pages), games; technical
  audiences; medium density · **Fails:** emotional or human stories, small mobile sizes where detail is lost, brands
  that want warmth
- **RTL:** works with care. The scene has no reading direction, but flows drawn left to right (data moving "east")
  should be mirrored on Hebrew pages so the story reads right to left.
- **Risks:** tiny labels; decorative scenes that carry no information. **Cliché today:** high in B2B SaaS and cloud
  (the 2017-2021 "isometric servers with tiny people" look); lower in pixel and game forms.
- **References** (checked 2026-12-09): [Isometric video game graphics, Wikipedia](https://en.wikipedia.org/wiki/Isometric_video_game_graphics):
  the 2:1 dimetric convention, Zaxxon, SimCity 2000;
  [Monument Valley](https://monumentvalleygame.com/): ustwo games' isometric impossible architecture, often compared
  to Escher; [eBoy](https://hello.eboy.com/): pixel art since 1997, the Pixorama posters of dense isometric pixel cities
- **Feels like:** mood 4 · temperature 3 · energy 3 · make 4 · price 3 · voice 3 · hand 1 · novelty 2 · risk 2 · age 4
- **Tom's history:** none yet

## Paper-craft diorama
- **Aliases:** papercraft, paper sculpture, cut-paper 3D, pop-up, origami world, layered paper
- **Traits:** type: friendly serif or rounded sans, sometimes letters cut from card; colour: coloured card stock,
  flat saturated or muted hues, white paper edges showing; layout: stage-like scenes with several depth planes,
  tabletop dioramas shot or rendered with shallow depth of field; texture: paper fibre, scored folds, glue tabs, soft
  contact shadows between layers; shape: folded planes, pop-up structures, curls and tabs
- **Motion:** a pop-up book. Layers hinge up from flat (rotation 300-600 ms, slight overshoot), scenes unfold as you
  scroll, paper layers parallax against each other and their shadows shift. An optional 12 fps stutter makes it feel
  handled.
- **Mechanism:** paper shows hands and time, and a diorama turns content into a small stage, so it reads as crafted,
  warm and storybook.
- **Fits:** show (campaigns, story pages, seasonal pages, kids' learning), explain (step-by-step stories); families,
  culture, food; low density · **Fails:** operate surfaces, fast information, small budgets (real sets take days,
  convincing renders take skill)
- **RTL:** works; scenes only have a direction if a story moves through them, and the unfold direction can mirror.
- **Risks:** parallax needs a reduced-motion fallback; photographed dioramas are heavy. **Cliché today:** low-medium.
  Real paper sets still feel fresh; flat layered "paper cut" vector art with drop shadows feels like stock.
- **References** (checked 2026-12-09): [Hattie Newman](https://www.hattienewman.co.uk/): paper set design and
  papercraft for brands; [Tearaway, Wikipedia](https://en.wikipedia.org/wiki/Tearaway_(video_game)): Media Molecule's
  game set in a papercraft world; [Paper Mario: The Origami King, Wikipedia](https://en.wikipedia.org/wiki/Paper_Mario:_The_Origami_King):
  folded paper characters in a paper world
- **Feels like:** mood 5 · temperature 6 · energy 3 · make 6 · price 4 · voice 3 · hand 5 · novelty 4 · risk 2 · age 5
- **Tom's history:** none yet (his paper and ink work on mathbooklm.com is flat ink on paper, a different style)

## Glass and refraction 3D
- **Aliases:** Liquid Glass (Apple's 2025 material), 3D glass, refractive glass, transmission material, crystal. Its
  2D cousin, glassmorphism (blurred frosted panels), belongs with digital-era UI.
- **Traits:** type: thin neutral sans, often white on dark, or the platform's system font; colour: nearly colourless,
  the content behind supplies the colour; dark or vivid backgrounds so refraction shows; chromatic fringes at edges;
  layout: one glass object or lens over content, or glass controls floating over content; texture: refraction,
  caustics, bright rim highlights, some frost or roughness; shape: thick rounded slabs, lenses, prisms, blobs
- **Motion:** glass bends what is behind it, so the motion lives in the background. Content scrolls under a still
  lens, or the lens slides over content; highlights follow light or tilt; controls stretch and morph like a liquid
  (spring, about 300-500 ms). Rotating hero objects turn slowly (8-15 s).
- **Mechanism:** refraction shows thickness and depth honestly, so it reads as precise, premium and futuristic. Since
  Apple made it the system material in 2025 it also reads as "native Apple".
- **Fits:** show (hero objects for hardware, AI and dev tools), native (Apple platforms, where it is the system
  material); premium tech; low density for 3D scenes · **Fails:** text-heavy or data screens with glass behind text,
  Android or Windows apps imitating Apple, low-end devices
- **RTL:** works; the material has no direction.
- **Risks:** anything over glass changes legibility with whatever is behind it; transmission shaders render extra
  passes per frame and drain mobile batteries; honour reduce-transparency settings. **Cliché today:** high. Glass
  blobs on AI landing pages and "glass by default" are on the AI-default list, and Liquid Glass copies will date with
  the OS.
- **References** (checked 2026-12-09): [Apple introduces a delightful and elegant new software design, Apple Newsroom](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/):
  Liquid Glass, a translucent material that refracts and reflects, with specular highlights;
  [MeshTransmissionMaterial, Drei docs](https://drei.docs.pmnd.rs/shaders/mesh-transmission-material): a common
  three.js material for web glass, with thickness, roughness and chromatic aberration controls
- **Feels like:** mood 3 · temperature 2 · energy 3 · make 3 · price 6 · voice 4 · hand 1 · novelty 2 · risk 3 · age 4
- **Tom's history:** none yet

## Toy plastic
- **Aliases:** injection-moulded plastic, candy plastic, brick look, vinyl toy; translucent candy plastic (the iMac G3
  variant)
- **Traits:** type: chunky rounded sans (Rubik on Google Fonts, which has Hebrew); colour: full-strength primaries and
  secondaries (red, yellow, blue, green), or translucent candy tints; layout: modular pieces that snap to a grid,
  objects on a tabletop; texture: glossy semi-matte plastic, small specular highlights, mould seams, and for realism a
  few scuffs and fingerprints; shape: boxes with rounded edges, studs, chunky buttons, toy-scale proportions
- **Motion:** snap and click. Pieces drop in and lock with a short hard stop (150-250 ms, one tiny bounce); buttons
  depress like plastic (scale 0.96 in about 80 ms); joints rotate the way toy figures can; a 12 fps step gives the
  brick-film feel.
- **Mechanism:** toy plastic says "play with this, you can't break it", and modular pieces say "build it yourself".
  It signals play, construction, kids and maker tools.
- **Fits:** show (kids' products, builder and maker tools, game launches), native (playful controls); families,
  hobbyists; low to medium density · **Fails:** luxury, sober finance, health; it can look like a licensed toy brand
- **RTL:** works.
- **Risks:** primaries on white pass contrast except yellow, which needs dark text; copying a toy brand's brick or
  figure too closely is a trademark problem. **Cliché today:** low-medium; rarer than clay in UI, though "toy" 3D icons
  blur into clay.
- **References** (checked 2026-12-09): [The Lego Movie, Wikipedia](https://en.wikipedia.org/wiki/The_Lego_Movie):
  Animal Logic's all-CG film made to look like stop-motion, rigs limited to real minifigure joints, seams and grime
  captured under microscopes; [iMac G3, Wikipedia](https://en.wikipedia.org/wiki/IMac_G3): Bondi Blue translucent
  plastic and candy colours as a product identity
- **Feels like:** mood 7 · temperature 5 · energy 6 · make 2 · price 2 · voice 6 · hand 2 · novelty 3 · risk 2 · age 7
- **Tom's history:** none yet

## Felt and textile
- **Aliases:** yarn world, knitted, woolly, fabric craft, embroidery, stitched UI
- **Traits:** type: rounded friendly sans; stitched-outline or embroidered lettering for display; colour: dyed-fabric
  palettes, warm, slightly muted, heathered; layout: patches sewn onto a fabric ground, appliqué pieces with stitched
  borders; texture: fibre fuzz, knit loops, weave, dashed running stitches along edges, buttons and zips as controls;
  shape: soft cut shapes with stitched or pinked edges, padded
- **Motion:** soft and fibrous. Lines unravel and re-knit (a dashed stroke drawing on), patches flap and settle on a
  loose spring, yarn pulls tight, buttons sink into padding. A light stop-motion stutter suits it.
- **Mechanism:** fabric is the most domestic material, so it reads as cosy, gentle and handmade, and stitched edges
  show the making.
- **Fits:** show (kids, craft, home, sleep and wellness), native games; families; low density · **Fails:** operate
  surfaces, technical B2B, anything fast
- **RTL:** works; stitched Hebrew display lettering has to be drawn by hand.
- **Risks:** fuzzy texture behind text lowers contrast; texture images are heavy; stitched-outline type reads poorly
  at small sizes. **Cliché today:** low; rare outside games and children's media, so it stands out.
- **References** (checked 2026-12-09): [Kirby's Epic Yarn, Wikipedia](https://en.wikipedia.org/wiki/Kirby%27s_Epic_Yarn):
  a world "completely made of fabric" with Kirby turned into yarn;
  [Yoshi's Woolly World, Wikipedia](https://en.wikipedia.org/wiki/Yoshi%27s_Woolly_World): characters and levels made
  of yarn and cloth, plus a knitted Yarn Yoshi amiibo
- **Feels like:** mood 6 · temperature 7 · energy 3 · make 6 · price 3 · voice 3 · hand 6 · novelty 5 · risk 2 · age 6
- **Tom's history:** none yet

## Claymation and stop-motion
- **Aliases:** clay animation, plasticine, stop motion, puppet animation, the Aardman look
- **Traits:** type: hand-cut or hand-lettered titles, or a warm bookish serif; colour: real materials under practical
  lights, warm and saturated without neon; layout: miniature physical sets framed like film; texture: thumbprints,
  tool marks, plasticine sheen, real fabric and wood at small scale; shape: chunky characters, slightly uneven forms.
  It differs from Clay 3D: that one is smooth and digital, this one keeps the thumbprints.
- **Motion:** on twos or threes (12 or 8 fps), with small frame-to-frame boil as the material is handled, no motion
  blur, replacement mouths for speech. UI transitions step instead of tween (6-10 steps over 300-600 ms).
- **Mechanism:** visible handling proves human effort, which reads as warm, funny and trustworthy. The stepped timing
  is the signature: even a smooth render reads as stop-motion once it is stepped.
- **Fits:** show (brand films, ads, character-led explainers), explain (story-led education); broad family audiences;
  low density · **Fails:** operate surfaces (stepped motion on controls feels like lag), small budgets (real
  stop-motion is slow to make)
- **RTL:** works.
- **Risks:** stepped animation on UI feedback reads as jank, so keep controls instant; video is heavy. **Cliché
  today:** low in UI, medium in ads, where AI video tools now fake the clay look (fakes tend to lose consistent
  thumbprints and tool marks between frames).
- **References** (checked 2026-12-09): [Aardman](https://www.aardman.com/): the Wallace & Gromit studio;
  [LAIKA](https://www.laika.com/): Coraline and feature-length puppet stop-motion;
  [Clay animation, Wikipedia](https://en.wikipedia.org/wiki/Clay_animation): technique and history, Aardman, Will
  Vinton
- **Feels like:** mood 6 · temperature 7 · energy 4 · make 7 · price 4 · voice 4 · hand 7 · novelty 4 · risk 2 · age 5
- **Tom's history:** none yet

## Studio product renders
- **Aliases:** hero render, product CGI, packshot, the Apple product page
- **Traits:** type: large neutral grotesk or the platform system font, tight headlines, short sentences; colour: pure
  black, pure white, or one seamless tone that matches the product's finish; layout: one product, centred and huge,
  with a lot of empty space, in long scroll sequences; texture: photoreal materials under soft studio light
  (softboxes, rim lights), clean reflections, contact shadows; shape: the product's own geometry
- **Motion:** scroll-scrubbed. The product rotates, parts separate into an exploded view, the camera dollies in on a
  detail, all tied to scroll (image sequence or video). Copy fades up 20-40 px in 400-700 ms with an ease-out. Nothing
  bounces.
- **Mechanism:** perfect light and empty space make an object look precious and engineered, and they put the product
  in charge instead of the brand voice. It signals premium hardware.
- **Fits:** show (hardware launches, physical products, apps sold with a device), commerce; consumers; low density
  per screen, long pages · **Fails:** products with no physical object, teams without a render budget (a weak render
  looks cheap at once), operate surfaces
- **RTL:** works with care: the copy mirrors, the product does not; check sequences where parts move left to right.
- **Risks:** huge image sequences and video (load time, mobile data); scroll-jacking; low-contrast copy over imagery.
  **Cliché today:** high; the Apple product page is the most copied template in hardware.
- **References** (checked 2026-12-09): [AirPods Pro, Apple](https://www.apple.com/airpods-pro/): the genre's
  reference, a long scroll of product imagery and video;
  [OP-1 field, teenage engineering](https://teenage.engineering/products/op-1): many product shots of the synth and
  its accessories, a lowercase voice and a full spec sheet, a smaller-brand take on the genre
- **Feels like:** mood 2 · temperature 3 · energy 3 · make 3 · price 6 · voice 4 · hand 1 · novelty 1 · risk 1 · age 3
- **Tom's history:** none yet

## Neon signage
- **Aliases:** neon, neon sign, glow tubes; pink-and-cyan vaporwave neon is the overused variant
- **Traits:** type: monoline letters a tube can follow, one continuous stroke with rounded joins and breaks where the
  tube jumps (Tilt Neon on Google Fonts was drawn for this, Latin only); colour: a few saturated tube colours
  (neon's red-orange, blue, pink, green) on near-black brick or wall; layout: one sign per view, signage-like
  hierarchy; texture: glow bloom, a brighter tube core, light falling off across the wall, visible mounts and wires,
  grey glass when unlit; shape: continuous bent lines, painted-out "jumps" between letters
- **Motion:** flicker on: 2-4 irregular stutters over 300-800 ms, then steady. A segment may flicker now and then.
  Light can trace along a path (animated stroke offset) as if power is running through. Off: the glow drops fast
  (about 100 ms) and the grey tube stays visible.
- **Mechanism:** lit tubes at night mean open, inviting, city and nightlife, and the flicker-on gives a small moment
  of arrival.
- **Fits:** show (bars, food, nightlife, events, gaming), small accents in apps (an "open" or "live" indicator); low
  density · **Fails:** light themes, long reading, sober B2B
- **RTL:** works with care. Hebrew neon needs continuous-stroke Hebrew lettering (few fonts exist, so it is often
  drawn), and tubes should light in writing order, right to left.
- **Risks:** flicker must stay under three flashes a second (WCAG 2.3.1) and stop under reduced motion; stacked
  text-shadow glows are expensive over large areas; saturated colour on black can vibrate. **Cliché today:**
  medium-high. Cyberpunk pink and cyan is everywhere; a real sign's colours, mounts and imperfections read fresher.
- **References** (checked 2026-12-09): [The Neon Museum, Las Vegas](https://www.neonmuseum.org/): the Neon Boneyard of
  retired signs, good for mounts, wear and unlit tubes; [Museum of Neon Art](https://www.neonmona.org/): neon art and
  signs in Glendale, California; [Neon sign, Wikipedia](https://en.wikipedia.org/wiki/Neon_sign): Georges Claude, and
  how tubes are bent, pumped and filled
- **Feels like:** mood 5 · temperature 5 · energy 6 · make 5 · price 4 · voice 6 · hand 4 · novelty 3 · risk 4 · age 5
- **Tom's history:** nightwing-ph.com (Hebrew, RTL): an outlined neon tube spelling "WING" flickers on and stays lit,
  and light traces a card's border when an item is added to the cart.
