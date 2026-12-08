# Hand and human

Styles that show a person made the thing: a pen line that wobbles, chalk that smudges, a wash that bleeds, a note
scribbled in a margin. What unites them is visible imperfection, and what they signal is "a human thought about
this, for you". They lower the stakes of what is shown (a sketch can still change), and they turn warm or childish
fast if the content needs authority. Most of them depend on real drawing; a font or a filter alone reads as fake.

**Often the obvious answer for:** kids' and family apps, education and course pages, "how it works" sections and
dev-tool blogs (the Excalidraw look), indie makers' personal sites, cafés, bakeries and food brands, wellness and
journaling apps (watercolour), explainer videos (whiteboard), and any brief that says "friendly" or "approachable".
Name it before reaching for it: a highlighter swipe under one hero word and a sketchy boxes-and-arrows diagram are
both 2024-26 defaults.

## Doodle and sketchnote
- **Aliases:** sketchnoting, visual notes, graphic recording (when drawn live at events), doodle UI
- **Traits:** type: headings in hand-drawn block capitals, often with a drop shade or inside a banner; small hand
  print for labels; any real body text set in a plain sans so it stays readable; colour: black fine-liner on white
  plus one or two accents, usually a grey marker for shading and one highlight colour; layout: a path or radial
  map through the page, ideas in containers (boxes, clouds, banners, speech bubbles) joined by arrows and numbered
  steps, a small icon beside every idea; texture: plain paper, uneven line weight; shape: wobbly rectangles, star
  people and stick figures, arrows with drawn heads, bullet dots and dividers made of dashes
- **Motion:** elements draw on in reading order as if the notes are being taken now: stroke-dashoffset reveal,
  300-700 ms per element, ease-out, 80-150 ms stagger. Arrows grow from source to target. Icons appear with a tiny
  scale (96% to 100%) and 1-2° rotation settle. Nothing slides in from off-screen.
- **Mechanism:** looks like someone's thinking caught on paper, so the content reads as already digested and
  personal. Pairing every idea with a small picture helps recall.
- **Fits:** explain (course notes, talk and book summaries, onboarding, workshop pages), show for educators,
  coaches and creators; low to medium density · **Fails:** operate surfaces with real data; finance, legal and
  health where scribbles read as unserious; long reading when body text is set in handwriting
- **RTL:** works with care. Reading paths, numbered sequences and arrows must run right to left. Most handwriting
  webfonts are Latin-only, so Hebrew headings need a Hebrew hand drawn or a face with Hebrew coverage.
- **Risks:** handwriting as body text hurts legibility, especially for dyslexic readers; drawn SVG text needs a
  real text equivalent. **cliché today:** medium; the lightbulb-brain-rocket sketchnote of "ideas" is everywhere in
  ed-tech and coaching.
- **References** (checked 2026-12-09): [Sketchnoting, Wikipedia](https://en.wikipedia.org/wiki/Sketchnoting): the
  method and Mike Rohde's 2006 coinage of "sketchnote"; [Rohdesign](https://rohdesign.com/): Mike Rohde's own
  sketchnotes and The Sketchnote Handbook; [Doodle, Wikipedia](https://en.wikipedia.org/wiki/Doodle): the habit's
  history, from Leonardo da Vinci's and John Keats's margins
- **Feels like:** mood 5 · temperature 6 · energy 4 · make 5 · price 2 · voice 3 · hand 6 · novelty 3 · risk 2 ·
  age 4
- **Tom's history:** none yet

## Excalidraw-style sketchy diagrams
- **Aliases:** rough.js style, napkin diagram, hand-drawn wireframe, sketchy whiteboard, the Virgil look
- **Traits:** type: one handwriting face for every label (Excalidraw's Excalifont, based on its older Virgil font;
  both downloadable, neither on Google Fonts); colour: near-black stroke on white or very light grey, pale fills
  (light red, green, blue, yellow) laid in as hachure; layout: boxes and arrows on an open canvas, loose
  alignment, lots of space; texture: each line drawn twice with slight offset and corner overshoot, hachure at
  about 45°; shape: rectangles, diamonds and ellipses with a wobble, arrows that curve and bind to shapes
- **Motion:** lines draw in with a stroke reveal, 400-800 ms, ease-out. A "boil" redraws each shape with a new
  random seed every 100-150 ms (8-12 fps), so a still diagram looks alive. Dragging has no inertia; arrows reroute
  live as shapes move. Under reduced motion, freeze the seed.
- **Mechanism:** rough lines say "draft, open to change", so a diagram invites questions instead of looking final.
  Developers trust it because it is the tool they already sketch architecture in.
- **Fits:** explain (docs, architecture, technical blog posts, "how it works"), show for dev tools and indie
  products; developers and product teams; low to medium density · **Fails:** premium consumer brands; data charts,
  where the wobble reads as imprecision; labels longer than a few words
- **RTL:** works with care. The shapes have no direction, but flows and arrows should run right to left, and the
  handwriting face's Hebrew coverage must be checked before relying on it.
- **Risks:** re-seeding many rough.js shapes every frame costs CPU, so boil only what is on screen; diagrams drawn
  as SVG need text alternatives. **cliché today:** high; in 2025-26 dev blogs, AI-agent landing pages and "how it
  works" strips default to it.
- **References** (checked 2026-12-09): [Excalidraw](https://excalidraw.com/): the canvas itself, its fills and
  arrows; [excalidraw on GitHub](https://github.com/excalidraw/excalidraw): "virtual whiteboard for sketching
  hand-drawn like diagrams"; [Rough.js](https://roughjs.com/): the library behind the look, with hachure,
  zigzag, cross-hatch and dot fills and a roughness setting; [Excalifont](https://plus.excalidraw.com/excalifont):
  the handwriting face and its Virgil origin; [tldraw](https://www.tldraw.com/): a neighbouring whiteboard to
  compare
- **Feels like:** mood 4 · temperature 5 · energy 3 · make 4 · price 2 · voice 3 · hand 5 · novelty 2 · risk 2 ·
  age 4
- **Tom's history:** tomcohen.dev: Excalifont traced as pen strokes, rough.js sketched frames whose lines boil so
  stills stay alive, and a chalk-ring diagram with a travelling dot.

## Scratchy pen and ink
- **Aliases:** dip-pen illustration, reed-pen line, ink splatter, editorial cartoon line
- **Traits:** type: a bookish serif for text, or a title lettered in the same pen; colour: black ink on white or
  off-white, sometimes a loose watercolour wash in 1-3 colours that misses the lines; layout: vignettes that fade
  at the edges, no frames, drawings set into the text; texture: broken lines, scratchy hatching, blots, splatter,
  dry-brush; shape: long gestural figures, nothing ruled or fully closed
- **Motion:** fast gestural strokes, 150-300 ms each with a flick at the end (quick start, quick release).
  Splatter appears at once, never fades in. A vignette can boil on 2-3 frames at 8 fps. Scene changes as an ink
  blot spreading across the frame, 400-600 ms.
- **Mechanism:** the quick line shows the artist's hand and wit at work. It reads literate and a little
  irreverent; heavy splatter (Steadman) reads anger and chaos, a light line (Blake) reads mischief.
- **Fits:** show for publishers, bookshops, wine, satire, editorial and essays; explain illustrated long-reads;
  spot illustrations in empty states; adults more than children for the splatter end · **Fails:** corporate and
  safety-first brands; tiny sizes, where the hairlines vanish; dark mode, where inverting the ink changes the feel
- **RTL:** works. Drawings have no reading direction; flip any figure whose gaze or movement should lead the eye.
- **Risks:** hairlines drop out on small or low-density screens; scanned artwork is heavy unless traced to SVG.
  **cliché today:** low; it needs a real illustrator, and imitations quickly look machine-made.
- **References** (checked 2026-12-09): [Ralph Steadman Art Collection](https://www.ralphsteadman.com/): the
  splatter and blot end of the style; [Quentin Blake](https://www.quentinblake.com/): his official site, the light
  scratchy line with wash; [Ronald Searle, Wikipedia](https://en.wikipedia.org/wiki/Ronald_Searle): "scratchy
  linework" and ink splatter, St Trinian's and Molesworth
- **Feels like:** mood 5 · temperature 5 · energy 5 · make 6 · price 4 · voice 5 · hand 7 · novelty 4 · risk 4 ·
  age 3
- **Tom's history:** none yet

## Naive art
- **Aliases:** naïve art, folk-naive, faux-naive (when trained artists imitate it); related to outsider art but
  not the same
- **Traits:** type: hand-painted or uneven print letters, or a plain sans kept well apart from the images;
  colour: saturated flat colour, unmixed primaries, many shades of green; layout: flattened space, everything seen
  from the front, figures out of scale, crowded or symmetrical scenes; texture: gouache or oil brush marks,
  canvas; shape: stiff figures, every leaf painted, perspective that doesn't add up
- **Motion:** stiff and frontal, like a toy theatre: layers slide in straight lines, 400-700 ms with a gentle
  ease, no squash or stretch. Figures bob or wave on two poses. Scenes change by cutting. Parallax between flat
  layers suits it; 3D camera moves do not.
- **Mechanism:** the missing perspective and loving detail read as sincere, made without irony or polish, and
  that sincerity earns trust.
- **Fits:** show for food, farms, local products, festivals, galleries, children's brands; storybook-like explain
  pages; low density · **Fails:** operate surfaces; tech and finance precision; any case where a trained designer
  faking it reads as condescending
- **Cultural care:** much naive art comes from self-taught, rural or marginalised artists (Rousseau, Alfred
  Wallis, Niko Pirosmani in Georgia, the Hlebine school in Croatia around Ivan Generalić, Haitian painting).
  Commissioning a working artist from such a tradition borrows it well; copying a specific regional painter's
  look as a costume borrows it badly.
- **RTL:** works. Images are direction-free; keep text blocks separate so they mirror cleanly.
- **Risks:** busy painted scenes behind text kill contrast. **cliché today:** low for real naive painting;
  high for its corporate cousin, the faux-naive wobbly people of 2018-22 tech illustration.
- **References** (checked 2026-12-09): [Naive art, Tate](https://www.tate.org.uk/art/art-terms/n/naive-art): the
  definition, Rousseau, Bauchant, Wallis; [Naïve art, Wikipedia](https://en.wikipedia.org/wiki/Na%C3%AFve_art): the
  wider history, including Pirosmani and Generalić
- **Feels like:** mood 5 · temperature 6 · energy 4 · make 6 · price 3 · voice 4 · hand 7 · novelty 5 · risk 3 ·
  age 4
- **Tom's history:** none yet

## Marker and felt-tip
- **Aliases:** Sharpie drawing, felt pen, highlighter marks, marker doodle
- **Traits:** type: a marker face such as Permanent Marker (Google Fonts) for one or two words at most, otherwise
  a sturdy sans; colour: black marker on white plus fluorescent highlighter (yellow, pink, green) laid over text
  with multiply blending; layout: marks on top of typeset content: circles, underlines, arrows, crossings-out,
  ticks; or whole drawings in a single dense black line; texture: even thick round line (3-6 px at screen size),
  ink pooling at stroke ends, darker where highlighter strokes overlap; shape: round caps, chunky outlines
- **Motion:** marks arrive after the content lands, as if someone went over the page. Underline swipes in the
  reading direction in 250-400 ms, fast start and soft stop; highlighter sweep about 300 ms; a circle draws in
  about 500 ms; a strike-through in 200 ms. Marks never fade in.
- **Mechanism:** someone has marked what matters. It reads direct, urgent and informal, and the highlighter says
  "this bit" without a word.
- **Fits:** show (landing pages pointing at a key phrase, ads, posters, social), explain (study material,
  annotated screenshots); in operate only as a highlight or selection state · **Fails:** when every heading gets a
  marker underline it stops pointing at anything; quiet or premium brands
- **RTL:** works with care. Underlines and highlighter sweeps must travel right to left. Latin marker fonts carry
  no Hebrew, so draw Hebrew words by hand or use the marks without the font.
- **Risks:** text on highlighter yellow needs a contrast check; multiply blending looks muddy in dark mode, so
  switch the mark colour there. **cliché today:** high; a yellow highlighter swipe or hand-drawn circle under one
  word in the hero headline is a 2023-26 SaaS and AI-site default.
- **References** (checked 2026-12-09): [Mr Doodle](https://www.mrdoodle.com/): Sam Cox's own site, a whole world
  in one dense black line; [Mr Doodle, Wikipedia](https://en.wikipedia.org/wiki/Mr_Doodle): his single-colour
  "graffiti spaghetti" style; [Permanent Marker, Google Fonts](https://fonts.google.com/specimen/Permanent+Marker):
  the free marker face to try, sparingly
- **Feels like:** mood 5 · temperature 5 · energy 6 · make 3 · price 2 · voice 6 · hand 6 · novelty 2 · risk 3 ·
  age 5
- **Tom's history:** kitshn.com: a yellow highlighter mark within its soft neo-brutalist system.

## Chalkboard
- **Aliases:** blackboard, café chalkboard menu, A-frame specials board, kokuban art (Japanese blackboard art)
- **Traits:** type: a lettered mix of script, serif capitals and banners (café board), or plain hand print
  (classroom); colour: slate green or near-black board, white chalk at about 85% opacity, pastel chalks (yellow,
  pink, pale blue); layout: café boards are centred with flourishes and dividers; classroom boards run as worked
  examples, top-left to bottom-right; texture: grainy broken strokes, smudged ghosts of erased writing, dust;
  shape: drawn frames, ribbons, underlines
- **Motion:** chalk writes slower and rougher than pen, 600-1000 ms per word, with grain revealed along the
  stroke. Erasing is a wipe that leaves a ghost at 10-15% opacity. A dot can travel round a drawn ring to show a
  cycle. No bounce.
- **Mechanism:** two scenes at once: the classroom (someone is teaching me) and the specials board (someone
  wrote this today). Both say fresh, changeable and done by hand.
- **Fits:** explain (maths and teaching, worked examples), show for cafés, bars and bakeries; naturally a
  dark-mode style; low density · **Fails:** long reading; operate surfaces; anything that should feel modern and
  exact; stock chalk textures look cheap
- **RTL:** works with care. Writing order and wipe direction flip; Hebrew chalk lettering needs drawing by hand
  or a Hebrew-capable script face.
- **Risks:** textured white on dark loses contrast at small sizes; full-screen texture images are heavy.
  **cliché today:** high in weddings and cafés from the 2012-16 Pinterest chalkboard era, so it now reads dated
  there; low in software.
- **References** (checked 2026-12-09): [Chalkboard art, Wikipedia](https://en.wikipedia.org/wiki/Chalkboard_art):
  the practice, its ephemeral nature and artists; [Blackboard, Wikipedia](https://en.wikipedia.org/wiki/Blackboard):
  A-frame specials boards and the 1814 invention of coloured chalk; [Khan Academy, Wikipedia](https://en.wikipedia.org/wiki/Khan_Academy):
  videos recorded as "drawings on an electronic blackboard", the digital classroom version
- **Feels like:** mood 4 · temperature 5 · energy 3 · make 5 · price 2 · voice 4 · hand 6 · novelty 3 · risk 2 ·
  age 3
- **Tom's history:** tomcohen.dev: a chalk-ring diagram with a travelling dot.

## Watercolour
- **Aliases:** watercolor, wash illustration, aquarelle
- **Traits:** type: a light serif or an airy sans; the elegant script often paired with it is the wedding
  cliché; colour: transparent washes in 3-5 hues, granulating pigment, the paper's white kept as the highlight;
  layout: vignettes with soft feathered edges floating in plenty of white; texture: cold-press paper grain,
  blooms (cauliflower edges), hard edges where a wash dried; shape: organic blobs, no outlines, or a loose pencil
  line underneath
- **Motion:** washes bleed in: a noisy-edged mask grows outwards over 800-1500 ms, ease-out, then the edge darkens
  slightly as it "dries". Transitions are wet dissolves of 1-2 s. Slow everywhere; nothing snaps.
- **Mechanism:** transparency and controlled accident read as gentle, natural and unhurried. The bleed shows
  patience and a light touch.
- **Fits:** show for wellness, travel, botanical, food, weddings and children's brands; gentle storytelling;
  low density · **Fails:** operate surfaces; tech precision; any text sitting on a wash
- **RTL:** works. Washes have no direction.
- **Risks:** pastel text fails contrast; large raster images are heavy. **cliché today:** high in wedding
  stationery and wellness apps, and "soft watercolour illustration" is a default look of AI image generators.
- **References** (checked 2026-12-09): [Watercolor painting, Wikipedia](https://en.wikipedia.org/wiki/Watercolor_painting):
  transparency, wet-on-wet, blooms and preserved paper white; [Beatrix Potter, Wikipedia](https://en.wikipedia.org/wiki/Beatrix_Potter):
  pen-and-ink drawings coloured in watercolour for The Tale of Peter Rabbit
- **Feels like:** mood 3 · temperature 6 · energy 2 · make 6 · price 4 · voice 2 · hand 6 · novelty 2 · risk 1 ·
  age 3
- **Tom's history:** none yet

## Crayon and coloured pencil
- **Aliases:** wax crayon, pencil crayon, kid's drawing, scribble fill
- **Traits:** type: hand print, often uneven; or a friendly rounded sans for real text; colour: waxy primaries
  with the paper showing through (crayon), or soft layered tones built stroke by stroke (coloured pencil);
  layout: loose drawings on white, fills that run past the lines; texture: paper tooth catching the pigment,
  waxy streaks, directional hatching, burnished patches; shape: wobbly outlines, scribbled fills
- **Motion:** a scribble fills a shape with back-and-forth strokes in 400-700 ms. Lines draw slowly. A boil at
  6-8 fps keeps drawings alive. The Harold move: a single line that draws the scene into being as the user
  scrolls.
- **Mechanism:** crayon is the first drawing tool most people held, so it signals play, imagination and honest
  effort. Coloured pencil is quieter and more grown-up: studious, botanical, patient.
- **Fits:** show for kids, family, schools and creative tools; picture-book explain pages; low density ·
  **Fails:** anything needing authority; adult health and money; faux child drawings for adults can patronise
- **RTL:** works. Drawings are direction-free; a scroll-drawn line should travel right to left.
- **Risks:** texture behind text; raster scans are heavy. **cliché today:** medium; crayon textures are a stock
  move in kids' apps.
- **References** (checked 2026-12-09): [Harold and the Purple Crayon, Wikipedia](https://en.wikipedia.org/wiki/Harold_and_the_Purple_Crayon):
  Crockett Johnson's 1955 book where a crayon line draws the world; [Colored pencil, Wikipedia](https://en.wikipedia.org/wiki/Colored_pencil):
  layering, paper tooth and burnishing; [The Day the Crayons Quit, Wikipedia](https://en.wikipedia.org/wiki/The_Day_the_Crayons_Quit):
  Drew Daywalt's book illustrated by Oliver Jeffers; [Oliver Jeffers](https://www.oliverjeffers.com/): the
  illustrator's own site
- **Feels like:** mood 6 · temperature 7 · energy 4 · make 5 · price 2 · voice 3 · hand 7 · novelty 3 · risk 2 ·
  age 7
- **Tom's history:** none yet

## Hand-lettered signage (sign painting)
- **Aliases:** signwriting, showcard lettering, gold-leaf window lettering, ghost signs
- **Traits:** type: casual one-stroke brush script, condensed block capitals and shaded Roman letters on one
  panel, with drop shades and outlines; Bungee (Google Fonts) carries some of the shopfront spirit; colour: 2-3
  enamel colours, commonly red, black, cream, with gold leaf; layout: centred, stacked lines in different styles
  sized to fill the board, ribbons, panels and pointing hands; texture: brush ends, enamel sheen, gilding; shape:
  banners, arrows, framed panels
- **Motion:** brush letters write in with the stroke swelling, 600-900 ms per word. Gold leaf glints once (a
  highlight sweeps across in about 600 ms). A hanging sign can swing to rest on a damped spring. No blurs, no
  fades.
- **Mechanism:** a skilled hand made this for this one shop. It reads local, proud and built to last.
- **Fits:** show for bars, barbers, shops, food, craft drinks and events; headers and wordmarks · **Fails:** body
  text; operate surfaces; brands with nothing physical behind them
- **RTL:** works with care. Hebrew shop lettering has its own letterforms and traditions; letter Hebrew from
  Hebrew models instead of forcing Latin brush-script logic onto it.
- **Risks:** script fonts that repeat identical letters give themselves away; drop shades fail on small screens.
  **cliché today:** medium-high; the 2012-18 revival made brush script and "est. 2014" badges a hipster cliché.
- **References** (checked 2026-12-09): [Sign painting, Wikipedia](https://en.wikipedia.org/wiki/Sign_painting):
  the trade, its decline and recent revival; [Sign Painters: The Movie](https://www.signpaintersfilm.com/): Faythe
  Levine and Sam Macon's documentary on working sign painters
- **Feels like:** mood 5 · temperature 6 · energy 5 · make 7 · price 4 · voice 6 · hand 6 · novelty 3 · risk 3 ·
  age 3
- **Tom's history:** none yet

## Children's picture book
- **Aliases:** storybook illustration, picture-book spread, cut-paper collage (Eric Carle's way)
- **Traits:** type: large friendly text (20-28 px on screen) in a sturdy serif or rounded sans, few words per
  spread; colour: rich and varied, full-bleed; layout: spreads, one image across the page with text set in its
  quiet area, paced by the page turn; texture: whatever the medium is (paint, painted tissue collage, pencil);
  shape: characters with big heads and simple readable silhouettes
- **Motion:** page turns and reveal-on-turn. Characters enter from the edge in the reading direction, 500-900 ms
  with a gentle ease. One thing changes per "page", then it waits for the reader.
- **Mechanism:** the page turn controls the pace, one idea per spread, and the form itself says safety, warmth
  and a story told to you.
- **Fits:** show for kids, family and education; explain onboarding told as a story; native storytelling apps ·
  **Fails:** dense UI; adults who don't want to be talked down to
- **RTL:** works with care. Hebrew books open from the right: page turns, swipes and character travel all
  reverse.
- **Risks:** large illustration payloads; text baked into images. **cliché today:** medium; generic AI storybook
  art is flooding children's apps.
- **References** (checked 2026-12-09): [The Eric Carle Museum of Picture Book Art](https://www.carlemuseum.org/):
  the museum devoted to the form; [Eric Carle, Wikipedia](https://en.wikipedia.org/wiki/Eric_Carle): collages of
  hand-painted tissue paper; [Picture book, Wikipedia](https://en.wikipedia.org/wiki/Picture_book): the form, with
  Sendak, Potter and Dr. Seuss; [Oliver Jeffers](https://www.oliverjeffers.com/): a living picture-book maker's
  site
- **Feels like:** mood 6 · temperature 7 · energy 4 · make 6 · price 3 · voice 4 · hand 6 · novelty 3 · risk 1 ·
  age 7
- **Tom's history:** none yet

## Comic strip and ligne claire
- **Aliases:** clear line, bande dessinée, Tintin style, comic panels
- **Traits:** type: hand-lettered capitals in balloons (Comic Neue on Google Fonts is a cleaner web stand-in);
  colour: flat even colour without gradients, vivid hues at low contrast, black contours; layout: panels and
  gutters read in sequence, balloons with tails, caption boxes; texture: none in ligne claire, halftone dots in
  American strips; shape: one even clean contour for everything, cartoon figures on realistic backgrounds
- **Motion:** panel by panel. Each panel cuts or slides in, in reading order, 250-400 ms; balloons pop with a
  small overshoot (to about 105%, 150 ms); the camera can pan across a wide panel. Characters hold 2-3 poses,
  with no smooth in-betweening.
- **Mechanism:** a sequence shows cause and effect, and the clear line gives every object the same clarity, which
  makes it good at showing how something works.
- **Fits:** explain (how-it-works, onboarding stories, case studies), show; all ages; low to medium density ·
  **Fails:** dense UI; serious finance unless done with great restraint
- **RTL:** works with care. Hebrew comics read panels and balloons right to left; mirroring artwork flips
  handedness and gestures, so redraw instead of flipping.
- **Risks:** dialogue must stay live text, not pixels. **cliché today:** low to medium; comic panels appear in
  onboarding, true ligne claire is rare.
- **References** (checked 2026-12-09): [Ligne claire, Wikipedia](https://en.wikipedia.org/wiki/Ligne_claire): the
  definition, Hergé, Joost Swarte's 1977 coinage, the revival and Chris Ware; [Tintin](https://www.tintin.com/en):
  the official site of the defining example; [Comic strip, Wikipedia](https://en.wikipedia.org/wiki/Comic_strip):
  panels, balloons, Peanuts and Calvin and Hobbes
- **Feels like:** mood 5 · temperature 5 · energy 5 · make 5 · price 3 · voice 5 · hand 4 · novelty 4 · risk 2 ·
  age 5
- **Tom's history:** none yet

## Whiteboard explainer
- **Aliases:** whiteboard animation, RSA Animate style, scribe video, doodle video
- **Traits:** type: hand-lettered marker print, key words in colour; colour: white board, black marker, one or two
  accents (red, blue); layout: one large canvas filling up with drawings as narration plays, the camera moving
  to empty areas; texture: clean white, marker line; shape: quick icons, stick figures, arrows, boxed key words
- **Motion:** a visible hand draws each element as the narrator names it, 1-3 s per drawing in time-lapse; the
  camera pans or zooms between clusters, 600-900 ms ease-in-out; a wipe or cut clears to the next board.
- **Mechanism:** drawing synced to speech holds attention (what is it going to become?) and pairs every spoken
  idea with a picture.
- **Fits:** explain (video explainers, courses, internal training), show in ads; low density · **Fails:** web
  pages with no narration; any brand that wants to look current
- **RTL:** works with care. Drawing order, the hand's side and camera pans all reverse.
- **Risks:** long running times; drawn text needs captions. **cliché today:** high; scribe videos peaked around
  2011-16 and now read as cheap corporate training.
- **References** (checked 2026-12-09): [Whiteboard animation, Wikipedia](https://en.wikipedia.org/wiki/Whiteboard_animation):
  the technique, RSA Animate by the studio Cognitive, early UPS ads; [VideoScribe](https://www.videoscribe.co/): a
  live tool that makes these videos; [Common Craft](https://commoncraft.com/): the paper cut-out variant of the
  plain-white explainer
- **Feels like:** mood 4 · temperature 5 · energy 4 · make 2 · price 1 · voice 3 · hand 5 · novelty 1 · risk 1 ·
  age 3
- **Tom's history:** none yet

## Notebook margins and annotation
- **Aliases:** marginalia, annotated page, editor's marks, red-pen markup
- **Traits:** type: book-like serif text with handwritten notes beside it in a pen colour; colour: paper, black
  text, blue ballpoint or red pencil notes, occasional highlighter; layout: a wide margin column of side notes tied
  to lines of text by brackets and arrows; texture: ruled or squared notebook paper, tape, paper clips; shape:
  brackets, circles, asterisks, ticks, arrows
- **Motion:** notes arrive after the text settles: a bracket draws in 200 ms, the note writes in 400-600 ms, in
  reading order. Hovering a note lights up its line. A taped scrap lands with a slight rotation and stays off-grid.
- **Mechanism:** shows a reader thinking with the text, so the page feels like a conversation with an expert. It
  signals study and rigour with a personality.
- **Fits:** explain (docs, essays, course pages, code review), show for editorial products; operate for comment
  and review features; medium density · **Fails:** phone width, where there is no margin and notes must fold
  inline; pages where notes outnumber text
- **RTL:** works with care. Margins swap sides, so notes sit on the left of Hebrew text and arrows reverse.
- **Risks:** handwritten notes must also exist as text; too many marks becomes clutter. **cliché today:** low to
  medium; taped notes and margin scribbles are rising on portfolio sites.
- **References** (checked 2026-12-09): [Marginalia, Wikipedia](https://en.wikipedia.org/wiki/Marginalia): marks in
  margins, Fermat's note, Voltaire's annotated books; [Hypothesis](https://web.hypothes.is/): a live social
  annotation tool, the working-software version
- **Feels like:** mood 4 · temperature 5 · energy 3 · make 5 · price 4 · voice 3 · hand 5 · novelty 4 · risk 2 ·
  age 3
- **Tom's history:** mathbooklm.com: a dashed lasso circles the ink and the answer is written back in place;
  interactiveslides.app: one taped note tilted 1.6° as the only off-grid object; tomcohen.dev's blog: wavy
  underlines and pull quotes in the handwriting face.

## Live handwriting and ink (added)
- **Aliases:** write-on text, self-writing ink, handwriting animation, digital ink
- **Traits:** type: one handwriting face traced as strokes, or captured pen ink with pressure-varied width;
  colour: dark ink, often blue-black, on paper or a plain canvas; layout: text and maths written in place where
  they belong, not in a chat bubble or box; texture: width that swells with pressure, slight pooling at stroke
  ends; shape: open strokes, pen lifts between letters
- **Motion:** text writes itself stroke by stroke at about handwriting speed (8-15 characters a second), with
  short pauses between words and a pen lift between strokes; a slow-in, quick-out writing curve suits it. Once
  written, it stays still. Under reduced motion, show the finished ink.
- **Mechanism:** watching something being written makes it feel produced now, for this reader, and slows reading
  to the pace of thought. It suits answers and teaching.
- **Fits:** explain (maths, tutoring, AI answers on a canvas), show for hero moments, native with pen input ·
  **Fails:** long text (too slow); repeated actions in operate surfaces, where it should write once and then
  appear instantly
- **RTL:** works with care. Hebrew is written right to left, and stroke data for Hebrew handwriting faces is
  rare, so plan on drawing or capturing it.
- **Risks:** screen readers need the text, not the paths; long writes block reading. **cliché today:** medium;
  write-on signatures and "hello" scripts in heroes are common, ink as the main interface is not.
- **References** (checked 2026-12-09): [Vara](https://github.com/akzhy/Vara): a JavaScript library for text
  drawing animations; [Excalifont](https://plus.excalidraw.com/excalifont): a handwriting face that can be traced
  as strokes
- **Feels like:** mood 4 · temperature 6 · energy 3 · make 6 · price 4 · voice 3 · hand 6 · novelty 5 · risk 2 ·
  age 4
- **Tom's history:** mathbooklm.com: ink writes itself on a canvas and the answer is written back in place;
  teach also uses paper and ink; tomcohen.dev: Excalifont traced as pen strokes.
