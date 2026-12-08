# Organic and natural

Styles that borrow their forms, colours and textures from plants, land, stone, light and growth: botanical plates,
contour maps, raw materials, sun-bleached film, shapes that look grown rather than drawn. They share irregular edges,
earth and plant colours, real material texture and slow, cyclical motion. They signal care, health, patience,
sustainability and "made by people who go outside".

**Often the obvious answer for:** wellness, skincare and beauty, therapy and meditation apps, organic food, plant and
garden apps, sustainability and climate tech, outdoor and travel brands, architects and interior studios. Agents tend
to land on a generic earthy minimal page (warm cream ground, a terracotta or sage accent, Fraunces, a leaf line icon,
a soft blob behind the hero image). Name the specific source in nature (a herbarium sheet, a 1:25,000 map, a
terrazzo floor, a field notebook) and follow its real rules, or pick a different family.

## Botanical illustration
- **Aliases:** botanical plate, scientific plant illustration, florilegium, Redouté style, herbarium print
- **Traits:** type: a classical old-style serif, plant names in italic Latin binomials with the author abbreviation,
  small caps for plate numbers and captions (EB Garamond or Cormorant Garamond on Google Fonts are reasonable web
  stand-ins); colour: a plain pale ground with the plant in naturalistic watercolour greens, plus one or two flower
  colours, black ink line for engraved versions; layout: one specimen per plate, centred and life-size or with a
  scale bar, numbered dissections (flower section, seed, leaf underside) arranged in the margins, caption block at
  the foot; texture: fine engraved hatching or flat watercolour wash, plate-mark border, slightly toothy paper;
  shape: the plant's own silhouette, thin hairline rules, no boxes around anything
- **Motion:** the plate assembles like a drawing. Stems draw on with a stroke animation (1.2-2 s, ease-out), leaves
  and petals unfurl in a stagger of 60-100 ms, watercolour fills fade in after the line, labels and leader lines
  appear last. Hover on a numbered part highlights its dissection. Calm, no bounce, no loops once it is drawn.
- **Mechanism:** the plate format reads as observed fact. Precision, Latin names and numbered parts borrow the
  authority of science, while the subject stays beautiful and alive, so it signals "natural and rigorous" at once.
- **Fits:** show (skincare, tea, gin, perfume, apothecary brands, botanical gardens, seed companies), explain (plant
  ID, herbal medicine with care, horticulture courses); adult audiences; low density, one specimen per screen ·
  **Fails:** operate surfaces and dashboards, fast-paced or youth products, anything that needs many items per
  screen; poor when the "illustration" is a generic clip-art leaf instead of a real species
- **RTL:** works with care. The plate itself is direction-neutral. Latin binomials stay LTR inside Hebrew captions,
  so mixed-direction lines need explicit `dir` handling; pair with a Hebrew book serif such as Frank Ruhl Libre or
  David Libre (both on Google Fonts).
- **Risks:** fine hatching and thin captions lose contrast and break up at small sizes; detailed SVG plants get heavy,
  so ship raster for full plates and SVG only for line work; scanned public-domain plates need the source checked
  for rights and credit; **cliché today:** medium. Common in skincare, wedding stationery and gin labels, usually as
  decoration with the science stripped out. Keep the numbering, scale and real species and it still reads fresh.
- **References** (checked 2026-12-09): [Botanical illustration, Wikipedia](https://en.wikipedia.org/wiki/Botanical_illustration):
  the conventions (dissections, multiple views of roots, fruit and leaf, Latin names) and the masters, Ehret,
  Redouté and Bauer; [Curtis's Botanical Magazine, Wikipedia](https://en.wikipedia.org/wiki/Curtis%27s_Botanical_Magazine):
  the longest-running plate journal (since 1787, now published by Kew), hand-coloured plates until 1948
- **Feels like:** mood 2 · temperature 5 · energy 2 · make 6 · price 5 · voice 2 · hand 5 · novelty 3 · risk 1 · age 2
- **Tom's history:** none yet

## Earthy minimal (stone, wood, linen)
- **Aliases:** soft minimalism, Japandi, slow living, Kinfolk look, quiet luxury (interiors), warm minimalism
- **Traits:** type: one light or regular sans, or a thin serif, at small sizes with generous leading, wide-tracked
  caps for labels, large type used rarely; colour: unbleached neutrals taken from materials (limestone, oak, linen,
  clay, oat), near-black text, no saturated accent or one muted one; layout: large still-life or interior
  photographs in natural side light, wide margins, asymmetric placement, lots of empty ground; texture: comes from
  the photographs (grain of wood, weave of linen, honed stone), the UI itself stays flat; shape: rectangles, soft
  shadows from window light, occasional arches and rounded stone forms
- **Motion:** slow and quiet. Cross-fades of 400-700 ms with a gentle ease, images settle from 1.03 to 1.0 scale on
  load, text fades up 8-12 px, underlines grow on hover. No springs, no bounce, nothing loops except perhaps light
  moving slowly across a wall in a video.
- **Mechanism:** restraint and real materials read as time, money and taste. The page withholds, so each object
  photographed looks chosen and expensive, and the neutral palette lets material texture do all the work.
- **Fits:** show (furniture, interiors, architecture studios, hotels, ceramics, fashion basics, skincare), native for
  calm consumer apps; affluent adult audiences; very low density · **Fails:** operate surfaces with dense data,
  products that need energy or urgency, budget brands (it reads as overpriced), and any page without excellent
  photography, where it collapses into beige emptiness
- **RTL:** works. Asymmetric layouts mirror cleanly and the style uses little type. Hebrew needs a light sans with
  real thin weights (Heebo or Assistant on Google Fonts) to keep the quiet tone.
- **Risks:** low-contrast grey on beige text fails WCAG quickly, check every body colour; light weights at small
  sizes get thin on Windows; large photographs need careful compression; **cliché today:** high. This is the centre
  of the current AI default: warm cream ground, terracotta or sage accent, Fraunces headings. Earn it with real
  material photography and a specific palette sampled from the actual stone or wood, or choose something else.
- **References** (checked 2026-12-09): [Norm Architects](https://normcph.com/): the Copenhagen studio that names its
  approach "soft minimalism", limestone, stucco and handwoven rugs in a plain card grid;
  [Kinfolk](https://www.kinfolk.com/): the magazine site, image-led story grids with short understated copy;
  [Aesop](https://www.aesop.com/): the apothecary-style brand most often borrowed for this look (rendered styling
  not checked here, open it yourself)
- **Feels like:** mood 2 · temperature 5 · energy 1 · make 5 · price 6 · voice 1 · hand 3 · novelty 2 · risk 1 · age 3
- **Tom's history:** none yet

## Biophilic design
- **Aliases:** biophilia, nature-connected design, living architecture, green interiors
- **Traits:** type: humanist sans with open shapes, sizes generous for calm reading; colour: living greens and sky
  and water blues from real foliage and daylight, with wood and stone neutrals; layout: views out (big windows of
  imagery), layered depth with near foliage framing far space, "prospect and refuge" composition with a sheltered
  reading area looking onto an open hero; texture: real plants, water, dappled light and shadow, natural materials;
  shape: biomorphic curves, branching and fractal patterns, rounded thresholds
- **Motion:** the slow, irregular motion of living things. Leaf shadows drift across the page on 8-20 s loops, foliage
  layers parallax at different speeds, plants sway on 3-6 s sine cycles with randomised phase so nothing syncs, water
  ripples on hover. The point is non-rhythmic variation; turn it all off under reduced motion.
- **Mechanism:** people relax and focus better around living things, daylight and views (the biophilia hypothesis).
  On a screen it signals health, calm and care, and the "living" motion makes a still page feel alive without
  demanding attention.
- **Fits:** show (architecture, healthcare and hospitals, workplaces, real estate, sustainability reports, garden
  and plant brands), native (wellbeing and focus apps, ambient screens); broad audiences; low to medium density ·
  **Fails:** operate surfaces where motion distracts, and anywhere it becomes greenwashing (plant photos on a
  product with no environmental story)
- **RTL:** works. Imagery-led and direction-neutral; mirror the prospect-refuge layout so the open view sits where
  Hebrew readers finish the line.
- **Risks:** continuous ambient motion costs battery and can trigger motion sensitivity; text over foliage photos
  needs a solid backing for contrast; heavy video and image layers; **cliché today:** medium. Stock "plant wall
  office" photography and green leaf overlays are everywhere in sustainability marketing; use the actual 14 patterns
  (light, water, refuge, mystery) instead of just adding plants.
- **References** (checked 2026-12-09): [14 Patterns of Biophilic Design, Terrapin Bright Green](https://www.terrapinbrightgreen.com/reports/14-patterns/):
  the working framework, from "dynamic and diffuse light" to "prospect", "refuge" and "mystery";
  [Biophilic design, Wikipedia](https://en.wikipedia.org/wiki/Biophilic_design): Wilson and Kellert, and buildings to
  study such as Khoo Teck Puat Hospital and Jewel Changi Airport
- **Feels like:** mood 3 · temperature 6 · energy 3 · make 4 · price 4 · voice 3 · hand 3 · novelty 3 · risk 2 · age 4
- **Tom's history:** none yet

## Generative organic (flow fields, noise)
- **Aliases:** flow field art, Perlin noise art, creative coding, long-form generative art, differential growth
- **Traits:** type: a restrained sans or mono kept small so the drawing leads, parameters and seed numbers sometimes
  shown as captions; colour: a curated palette of 4-8 colours drawn from a source (a season, a painting, a soil
  sample), often on paper white or deep ink; layout: one full-bleed generative canvas as hero or background, content
  in a calm column beside or over it; texture: thousands of fine lines or dots, plotter-pen and watercolour
  simulation, subtle grain; shape: curves that follow an invisible field, branching, growth and packing, no hard
  geometric primitives
- **Motion:** growth over time. Lines extend along the field over 2-6 s, the noise offset drifts so the field breathes,
  the cursor bends the field locally and lines flow around it, a new seed redraws the piece on reload. Keep frame
  work bounded: draw once to a canvas, then animate a cheap layer.
- **Mechanism:** a rule-based system that produces natural-looking variation reads as both crafted and alive, and
  every visitor can get a unique image. It signals "built by people who code with taste".
- **Fits:** show (creative studios, developer tools with personality, research labs, music and events, climate and
  science organisations), explain (simulations that teach a system); technical and design-literate audiences; low
  density · **Fails:** operate surfaces, conservative brands, low-power devices, and anywhere the generative layer
  is just a screensaver with no link to the content
- **RTL:** works. The canvas has no reading direction; flip any directional flow so it moves with Hebrew reading.
- **Risks:** canvas and WebGL cost CPU and battery, so cap frame rate and pause offscreen; text over dense line
  fields fails contrast; motion sensitivity; **cliché today:** medium. Flow fields were everywhere in 2021 NFT
  projects and default Perlin noise is instantly recognisable, so change the field (quantised angles, hand-placed
  vectors, data-driven fields) and the palette.
- **References** (checked 2026-12-09): [Flow Fields, Tyler Hobbs](https://www.tylerxhobbs.com/words/flow-fields):
  the standard essay, with step length, start points by circle packing, collision distance and long vs short
  curves; [The Nature of Code, Randomness chapter](https://natureofcode.com/random/): why Perlin noise gives smooth
  organic values where random gives jagged ones; [inconvergent](https://inconvergent.net/): Anders Hoff's generative
  work, branching and growth systems
- **Feels like:** mood 3 · temperature 4 · energy 4 · make 6 · price 5 · voice 4 · hand 2 · novelty 5 · risk 4 · age 4
- **Tom's history:** none yet

## Topographic contours
- **Aliases:** topo lines, contour map, isoline graphics, Swiss cartography, terrain map style
- **Traits:** type: a clean sans for labels, small caps and spaced letters along curves for place names, tabular
  numerals for elevations; colour: map colours, brown contours on off-white, blue water, green woodland, or a single
  line colour on a dark ground; layout: full-bleed map fields as backgrounds or section dividers, data or copy in
  map-key style boxes; texture: fine concentric lines, thicker index lines at regular intervals, relief shading;
  shape: nested closed curves, close together where steep and far apart where gentle
- **Motion:** contours draw in from the lowest line to the highest, staggered 30-60 ms per line; animated noise
  through marching squares makes the terrain slowly morph; scroll zooms through scales like a map; hover shows an
  elevation readout and highlights the line under the cursor.
- **Mechanism:** contour lines are a real measurement system, so they read as exploration, precision and the
  outdoors. Nested curves also make a calm, natural texture that works at any size.
- **Fits:** show (outdoor and travel brands, running and cycling apps, hiking gear, geodata and climate companies,
  events in a real place), operate (maps and route data where the contours carry information), explain (geography,
  elevation data); broad audiences; medium density · **Fails:** brands with no tie to land or place, where it reads
  as filler texture
- **RTL:** works. Maps have no reading direction; Hebrew labels along curves need care with text-on-path in SVG.
- **Risks:** many fine lines at low contrast look like noise or moire on some screens; busy backgrounds behind text;
  large SVGs with thousands of paths, so pre-render or simplify; **cliché today:** medium to high. A generic
  "topography" SVG pattern is a stock background on outdoor, crypto and agency sites. Use real elevation data from
  the actual place, with real index lines and intervals.
- **References** (checked 2026-12-09): [Contour line, Wikipedia](https://en.wikipedia.org/wiki/Contour_line): the
  rules (equal elevation, interval, heavier lines at round values, hachures for depressions) and history;
  [map.geo.admin.ch](https://map.geo.admin.ch/): the Swiss federal map viewer, the reference for clean national
  topographic maps; [Eduard Imhof, Wikipedia](https://en.wikipedia.org/wiki/Eduard_Imhof): the Swiss cartographer
  known for relief shading on school maps and atlases
- **Feels like:** mood 2 · temperature 3 · energy 2 · make 3 · price 3 · voice 3 · hand 1 · novelty 3 · risk 2 · age 4
- **Tom's history:** none yet

## Solarpunk
- **Aliases:** hopepunk (near), eco-futurism, green futurism, low-tech web (its web variant)
- **Traits:** type: Art Nouveau-influenced display faces or friendly rounded sans, legible body; colour: bright
  greens, sky blue, sunlight yellow, white and warm wood, high light levels; layout: illustrated scenes of cities
  with gardens, rooftops of solar panels and wind turbines, community spaces; texture: painted or illustrated
  foliage, glass and greenery, hand-made craft details; shape: organic arches and Art Nouveau curves, vines growing
  through structures; the web variant instead uses default system fonts, dithered images and tiny page weight
- **Motion:** growth and sunlight. A sunrise gradient shifts over the day, vines grow along borders, panels track the
  sun, turbines turn slowly. The honest version ties motion to real data (a solar site whose background shows its
  battery level) and keeps motion minimal to save energy.
- **Mechanism:** it shows a hopeful future where technology and nature live together, so it signals optimism and
  community instead of the gloom of most climate visuals.
- **Fits:** show (climate tech, renewable energy co-ops, community projects, urban farming, speculative fiction,
  games), explain (climate education); younger and activist audiences; medium density · **Fails:** corporate
  finance, serious enterprise, and any company whose real impact does not match the utopia (the gap reads as
  greenwashing fast)
- **RTL:** works. Illustration-led; Hebrew needs its own decorative display face instead of a Latin Art Nouveau font.
- **Risks:** rich illustration is expensive to make well and heavy to load, which contradicts the low-energy message;
  yellow and light green fail contrast for text; **cliché today:** low to medium. Still uncommon in product UI, but
  AI image generators produce a recognisable glossy "green city" look that reads as generic. Commission real
  illustration or go the low-tech route.
- **References** (checked 2026-12-09): [Solarpunk, Wikipedia](https://en.wikipedia.org/wiki/Solarpunk): origin of the
  term (2008), the Art Nouveau link, light as a motif, DIY and community themes;
  [How to build a low-tech website, Low-tech Magazine](https://solar.lowtechmagazine.com/2018/09/how-to-build-a-lowtech-website/):
  the solar-powered site with dithered images, no custom fonts, a battery-level background and about 0.77 MB pages
- **Feels like:** mood 5 · temperature 6 · energy 5 · make 5 · price 3 · voice 5 · hand 5 · novelty 6 · risk 4 · age 6
- **Tom's history:** none yet

## Naturalist's notebook
- **Aliases:** nature journal, field notebook, field sketchbook, country diary, specimen journal, pressed flowers
- **Traits:** type: handwriting for notes and labels, with a plain serif or typewriter face for dates, places and
  weather; colour: graphite, sepia ink and loose watercolour on cream or grey-green paper; layout: a loose page with
  several observations of different sizes, sketches surrounded by notes, arrows and measurements, date and location
  in a corner, specimens taped in; texture: paper grain, watercolour blooms, pencil smudges, washi tape, pressed
  leaves; shape: irregular, hand-drawn frames, circled details, magnified insets
- **Motion:** observation as it happens. Pencil lines draw in stroke by stroke, watercolour washes bloom outward from
  a point (radial mask, 600-900 ms), a magnifier inset opens on hover, taped specimens drop in at a slight angle,
  pages turn. Moves at the speed of a hand, never snappy.
- **Mechanism:** the notebook shows someone actually looking. Notes, questions and measurements on the page signal
  curiosity, patience and first-hand knowledge, more personal than a finished botanical plate.
- **Fits:** show (nature education, field trips, birding and hiking apps, garden journals, travel writers),
  explain (science teaching, onboarding for observation apps), native (journaling apps); families, students,
  hobbyists; medium density · **Fails:** operate surfaces, enterprise, anything that needs precision and speed;
  fake "handwritten" fonts with no real drawing look cheap
- **RTL:** works with care. The layout is loose and mirrors well, but Hebrew handwriting fonts are few (Amatic SC on
  Google Fonts covers Hebrew, check others for support), and real scanned Hebrew handwriting is better than a font.
- **Risks:** handwriting fonts hurt readability for long text, keep them to labels; texture-heavy pages load slowly;
  scanned paper backgrounds lower contrast; **cliché today:** low. Rare in product design; the risk is the
  scrapbook kitsch of washi tape and doodles with no observation behind them.
- **References** (checked 2026-12-09): [Darwin's Notebook B, Cambridge Digital Library](https://cudl.lib.cam.ac.uk/view/MS-DAR-00121/1):
  the transmutation notebook with the "I think" tree sketch, a working page of notes and drawing;
  [John Muir Laws](https://www.johnmuirlaws.com/): a nature educator's site teaching nature journaling, with his
  own journal pages and step-by-step field sketching; [The Country Diary of an Edwardian Lady, Wikipedia](https://en.wikipedia.org/wiki/The_Country_Diary_of_an_Edwardian_Lady):
  Edith Holden's 1905-06 nature notes published in facsimile in 1977, and how far the look spread onto merchandise
- **Feels like:** mood 4 · temperature 6 · energy 2 · make 7 · price 4 · voice 2 · hand 7 · novelty 5 · risk 2 · age 3
- **Tom's history:** none yet

## Sun-faded analogue photography
- **Aliases:** faded film, expired film look, 70s colour photography, New Color, Polaroid look, film emulation
- **Traits:** type: a plain sans or a modest serif kept out of the way, sometimes date-stamp numerals in orange;
  colour: lifted blacks, warm shifted highlights, faded cyan skies, pale greens and peach skin tones, low contrast;
  layout: photo-led, full-bleed or framed prints with white borders, sequences like a contact sheet or album;
  texture: film grain, slight softness, light leaks, dust; shape: rectangular prints, rounded instant-photo corners
- **Motion:** slow and nostalgic. Ken Burns drift over 10-20 s, transitions as a light leak sweeping across (1.5-3 s),
  grain that flickers at film frame rate (12-24 fps), an instant photo developing from pale to full colour over
  2-4 s. No sharp snaps.
- **Mechanism:** fading colour reads as memory and time passed, so ordinary scenes feel personal and true. It
  signals authenticity, summer and an unpolished, lived-in brand.
- **Fits:** show (fashion, travel, hospitality, music, independent food and drink, lifestyle brands, personal
  portfolios), native (photo and journaling apps); younger and lifestyle audiences; low density · **Fails:**
  operate surfaces, technical and financial products, and brands that need sharp product detail
- **RTL:** works. Photo-led; mirror sequences and album layouts for Hebrew reading order.
- **Risks:** low-contrast faded images behind text fail contrast; grain overlays at full frame rate cost
  performance and can bother some viewers; **cliché today:** medium to high. Film presets and grain overlays have
  been default on Instagram and lifestyle sites for a decade. Shoot real film or match a specific stock, and keep it
  to the photographs, not a filter on the whole UI.
- **References** (checked 2026-12-09): [Eggleston Art Foundation](https://www.egglestonartfoundation.org/): William
  Eggleston's archive site, untitled works from about 1965 to 1990 to study ordinary scenes in colour;
  [William Eggleston, Wikipedia](https://en.wikipedia.org/wiki/William_Eggleston): dye-transfer prints such as The
  Red Ceiling (1973) and the 1976 MoMA show that helped make colour photography art
- **Feels like:** mood 3 · temperature 6 · energy 2 · make 5 · price 4 · voice 3 · hand 4 · novelty 3 · risk 3 · age 5
- **Tom's history:** none yet

## Terrazzo and stone
- **Aliases:** terrazzo pattern, speckle, Venetian floor, marble and chips, engineered stone
- **Traits:** type: a confident grotesk or geometric sans, often set large over a calm block; colour: a neutral
  ground (white, grey, pink, green cement) with chips in 3-5 related or contrasting colours; layout: patterned
  panels used as blocks, cards or section fills, with plain areas for text; texture: irregular chips of different
  sizes, polished flatness, sometimes brass divider strips; shape: angular shards and rounded pebbles scattered
  without a grid
- **Motion:** heavy and solid. Panels slide in with weight (300-500 ms, ease-out, no overshoot), chips settle into
  place then a polish sheen sweeps across once, a cursor reveals a cross-section of the stone. Nothing bounces;
  stone does not spring.
- **Mechanism:** terrazzo is made from leftover chips of other stone, so it reads as durable, crafted and a bit
  playful at once. It signals architecture and material quality with more personality than plain marble.
- **Fits:** show (interiors and tile makers, cafes and restaurants, cosmetics, architecture, design shops, events),
  native (accent surfaces in consumer apps); design-aware audiences; low to medium density · **Fails:** dense
  operate surfaces, serious finance and health, any brand where a busy pattern behind text hurts reading
- **RTL:** works. Pattern is direction-neutral.
- **Risks:** busy speckle behind text fails contrast and reads as noise, keep text on solid fields; large tiled
  patterns can show obvious repeats; **cliché today:** medium. A big Pinterest and Dribbble trend in the late
  2010s, now common as a stock background. Real stone photography and a specific chip palette work better than a
  generic speckle pattern.
- **References** (checked 2026-12-09): [Terrazzo, Wikipedia](https://en.wikipedia.org/wiki/Terrazzo): the material
  (chips of marble, quartz, granite or glass in cement or resin, metal divider strips) and its Venetian
  predecessors; [Diespeker & Co](https://www.diespeker.co.uk/): London terrazzo and marble makers since 1881, their
  range from cement to Rubblazzo; [Marmoreal, Dzek](https://dzekdzekdzek.com/marmoreal): an engineered marble for
  architectural surfaces developed with designer Max Lamb, large chips of colour
- **Feels like:** mood 5 · temperature 5 · energy 4 · make 5 · price 4 · voice 4 · hand 4 · novelty 3 · risk 3 · age 5
- **Tom's history:** none yet

## Organic blobs
- **Aliases:** blob shapes, amoeba shapes, fluid shapes, blobitecture (architecture), metaballs, gooey UI
- **Traits:** type: a rounded or friendly geometric sans, medium weights, large headlines; colour: soft pastels or
  bright flat colours, sometimes with gradients; layout: blobs behind photos, icons and section headers, layered
  blob scenes and waves as dividers; texture: flat fills or soft gradients, occasional grain; shape: irregular
  closed curves with no corners, smooth and asymmetric
- **Motion:** liquid. Shapes morph between paths on 6-12 s loops, hover inflates or wobbles them with a soft spring,
  two blobs merge with a gooey metaball effect (an SVG blur and contrast filter), scroll stretches them slightly.
  Always gentle; fast blob motion looks like a lava lamp.
- **Mechanism:** soft, cornerless shapes read as friendly, safe and human, and they cheaply break up a rigid grid.
  They signal approachability, often in tech products that want to look less technical.
- **Fits:** show (consumer apps, health and wellness, education, HR and people tools, children's products),
  native (onboarding illustrations); broad audiences; low to medium density · **Fails:** premium, serious or
  technical brands, where it reads as cheap or generic, and any brand that wants to stand out
- **RTL:** works. Shapes are direction-neutral.
- **Risks:** constant morphing costs CPU on large SVGs and can bother motion-sensitive users; pastel blobs behind
  text lower contrast; **cliché today:** high. Generated blob backgrounds were the SaaS and startup default of
  roughly 2019-2022 and free generators make them in seconds. A single blob behind a hero is now a sign of no
  direction.
- **References** (checked 2026-12-09): [Haikei](https://haikei.app/): the web tool that generates blob scenes, blob
  scatters and layered waves as SVG, the source of much of the trend; [Blobitecture, Wikipedia](https://en.wikipedia.org/wiki/Blobitecture):
  the architectural movement behind the name, from Greg Lynn's 1995 "blob architecture" to Kunsthaus Graz and
  Selfridges Birmingham
- **Feels like:** mood 6 · temperature 5 · energy 4 · make 2 · price 2 · voice 4 · hand 3 · novelty 1 · risk 1 · age 6
- **Tom's history:** none yet
