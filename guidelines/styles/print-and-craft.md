# Print and craft

Styles named after a process: a machine, a tool or a material that leaves marks. Each one carries its own limits
(two inks, one carved block, a dot pattern, a stitch grid, a 48-column printer) and those limits are what make it
read as made by someone. The family signals care, small batches and a human hand, and it borrows the trust people
give to a physical object. It works when the process's limits shape the layout, and turns to costume when they are
only a texture laid over a normal web page.

**Often the obvious answer for:** family and kids apps, habit trackers, community and nonprofit sites, indie
bookshops, coffee, bakeries, craft beer, zines and small publishers, "warm" or "human" briefs of any kind. Risograph
on warm cream paper is the measured agent default here (three of three family-app runs chose a "risograph fridge
chart" on `#F6F0E4`). If a print style is right, pick the real substrate of its process (newsprint grey, kraft
brown, thermal white, black board, Prussian blue) instead of that cream. Related cards elsewhere: Blueprint (information-and-wayfinding.md), Pop art, Mai 68
and Victorian playbills in `posters-and-print-culture.md` cover the poster uses of screen print, Ben-Day dots and
wood type; the cards here cover the processes themselves.

## Risograph
- **Aliases:** riso, stencil duplicator print, riso zine look
- **Traits:** type: chunky grotesk or condensed sans, often all caps (Anton or Archivo Black on Google Fonts as web
  stand-ins); colour: 1-3 spot inks from the Riso range, semi-transparent and overprinted so two inks make a third
  (fluorescent pink about `#FF48B0`, yellow `#FFE800`, teal `#00838A`, blue `#0078BF`, federal blue `#3D5588`), set
  with `mix-blend-mode: multiply`; layout: one colour per layer, shapes that don't quite line up (1-3 px
  misregistration), coarse grain halftone instead of gradients; texture: visible speckle, uneven ink coverage,
  paper showing through; shape: flat shapes, no outlines, no shadows
- **Motion:** colour layers arrive one at a time like drum passes, each sliding 2-4 px and settling out of register
  (250-400 ms, ease-out, no overshoot); grain can "boil" at 8-12 fps; hover shifts one ink layer a few pixels
- **Mechanism:** semi-transparent overprint and slight misregistration prove the thing was printed, cheaply and
  by a person, so it reads as indie, friendly and low-stakes. Fluorescent pink can't be shown on screen exactly,
  so on the web it's always an approximation of the paper version.
- **Fits:** show (event, studio, publisher, community pages), explain for light education; young and creative
  audiences; low-to-medium density · **Fails:** operate surfaces with dense data (misregistration reads as a bug),
  finance, health, anything that needs to look exact
- **RTL:** works; nothing in the process has a direction
- **Risks:** fluorescent and teal inks on cream fail contrast for body text (keep text in black or federal blue);
  full-page grain overlays cost paint time on low-end phones; **cliché today:** high. It's the agent default for
  "warm" briefs and a Dribbble staple since about 2018; use it only when two-ink printing is the point.
- **References** (checked 2026-12-09): [Risograph, Wikipedia](https://en.wikipedia.org/wiki/Risograph): the
  machine, soy inks, and its 2010s use in zines and artist's books; [Moniker Press ink colours](https://www.monikerpress.ca/colours/):
  a working studio's ink list, with notes that fluorescent pink is impossible to replicate digitally;
  [Good Press, Risograph](https://goodpress.co.uk/pages/risograph): one colour per drum and how layers build;
  [RISOTTO Studio](https://risottostudio.com): a Glasgow riso studio's own printed stationery and services
- **Feels like:** mood 6 · temperature 6 · energy 5 · make 6 · price 3 · voice 5 · hand 5 · novelty 3 · risk 3 · age 6
- **Tom's history:** none yet

## Letterpress
- **Aliases:** relief type printing, wood type print, deboss print, letterpress stationery
- **Traits:** type: wood-type gothics, slab serifs and fat faces for display (Alfa Slab One, Rye or Abril Fatface on
  Google Fonts), a book serif for text, mixed sizes and faces on one sheet; colour: 1-2 inks, often black and one
  red, on thick cotton paper; layout: centred, stacked lines locked up in a rectangle, rules and ornaments filling
  gaps; texture: ink squash at letter edges, worn and cracked wood type, a deboss you can feel; shape: rectangular
  blocks, borders, printers' ornaments
- **Motion:** the press: an element pushes into the page with an inset shadow that deepens (80-140 ms, hard ease-in,
  no bounce) and the ink appears at the moment of contact; lines can set one by one, as a compositor would
- **Mechanism:** the impression is physical evidence of weight and time, so it signals heritage and occasion. The
  mixed wood type of show prints signals loud, local and handmade.
- **Fits:** show (weddings, restaurants, spirits, events, heritage brands), invitations and tickets; native for
  pressed buttons · **Fails:** dense operate screens, anything that needs to read as current tech
- **RTL:** works with care. Hebrew letterpress has a long history but few Google Fonts have a wood-type feel (Suez
  One and Frank Ruhl Libre are the nearest); mixed Hebrew and Latin lockups need their baselines tuned by hand.
- **Risks:** deboss done with low-contrast inset shadows fails contrast; fake "worn" textures look cheap; **cliché
  today:** medium. Fine-paper deboss is a wedding-stationery staple and the "pressed" button is a skeuomorphic habit.
- **References** (checked 2026-12-09): [Letterpress printing, Wikipedia](https://en.wikipedia.org/wiki/Letterpress_printing):
  the process; [Hatch Show Print](https://hatchshowprint.com): a Nashville shop printing posters from wood type
  since 1879; [Hamilton Wood Type & Printing Museum](https://woodtype.org): a large collection of wood type;
  [Kelmscott Press, Wikipedia](https://en.wikipedia.org/wiki/Kelmscott_Press): Morris's books, the book-art end of
  the style
- **Feels like:** mood 3 · temperature 6 · energy 3 · make 7 · price 6 · voice 4 · hand 5 · novelty 2 · risk 1 · age 2
- **Tom's history:** none yet. kitshn.com's buttons that press into their shadow share the press motion, but kitshn
  is neo-brutalism.

## Woodblock and ukiyo-e
- **Aliases:** Japanese woodblock print, mokuhanga, Edo prints, Hokusai style
- **Traits:** type: calligraphic titles in narrow vertical cartouches, artist seals (Shippori Mincho or Zen Antique on
  Google Fonts for Japanese); colour: flat areas from separate colour blocks, Prussian blue, indigo, vermilion, muted
  greens, with bokashi (a hand-wiped gradient) across skies and water; layout: high horizons, strong diagonals, big
  foreground objects cut off by the frame, wide empty areas; texture: wood grain in flat areas, black key-block
  outlines of even weight; shape: stylised waves, clouds as bands, patterned textiles
- **Motion:** flat planes slide past each other in slow parallax (2-6 s cycles for water and cloud), colour blocks
  register one by one over the key block, bokashi gradients wipe in from an edge (600-900 ms, ease-in-out)
- **Mechanism:** flat colour plus bold outline plus asymmetry gives drama with little detail, and the look carries
  the weight of a centuries-old tradition, so it reads as calm, crafted and serious about nature or place.
- **Fits:** show (travel, tea, ceramics, culture, seasonal campaigns), explain as illustration · **Fails:** UI
  chrome; any product with no reason to use Japanese imagery
- **RTL:** works with care. Japanese text runs top to bottom, right to left, so compositions already lean right;
  Hebrew horizontal text sits naturally where a cartouche would be.
- **Risks:** cultural: borrowing Mount Fuji, geisha, samurai or the Great Wave for a non-Japanese brand reads as
  pastiche or exoticism; borrow the method (flat blocks, cropping, bokashi), not the icons, unless the brand is
  Japanese or works with Japanese artists. Kanji used as decoration is often wrong or meaningless. **cliché today:**
  medium for the method, high for the Great Wave itself, which is on everything.
- **References** (checked 2026-12-09): [Ukiyo-e, Wikipedia](https://en.wikipedia.org/wiki/Ukiyo-e): subjects,
  history and printing; [Woodblock printing in Japan, Wikipedia](https://en.wikipedia.org/wiki/Woodblock_printing_in_Japan):
  the block-per-colour process; [The Great Wave, Art Institute of Chicago](https://www.artic.edu/artworks/24645/under-the-wave-off-kanagawa-kanagawa-oki-nami-ura-also-known-as-the-great-wave-from-the-series-thirty-six-views-of-mount-fuji-fugaku-sanjurokkei):
  a high-resolution impression to study cropping and Prussian blue
- **Feels like:** mood 3 · temperature 5 · energy 3 · make 7 · price 5 · voice 4 · hand 5 · novelty 4 · risk 2 · age 3
- **Tom's history:** none yet

## Linocut
- **Aliases:** lino print, block print, relief print, woodcut look
- **Traits:** type: hand-cut capitals with uneven strokes and chunky counters, best drawn as SVG (Rubik Distressed
  on Google Fonts is a rough stand-in; check its Hebrew coverage before relying on it); colour: one ink, usually black,
  or a reduction print with 2-4 flat colours; layout: a single strong image with a cut border; texture: gouge marks
  as parallel strokes in backgrounds, white specks where ink missed, a slightly blotchy solid; shape: thick
  outlines, chunky shapes, no thin lines (the tool can't cut them)
- **Motion:** a brayer-roll wipe that inks the image across (400-600 ms, steady), or a stamp-down reveal; 2-frame
  boil of the gouge texture at 6-8 fps; no smooth tweens of shape
- **Mechanism:** every line shows a cut, so the image reads as made by one person at a bench: honest, local,
  a bit stubborn. Few tones force strong, simple drawing.
- **Fits:** show (craft beer, bakeries, farms, bookshops, folk music, activism), packaging, illustration inside
  explain · **Fails:** interfaces with small text or many states; corporate or high-tech brands
- **RTL:** works; hand-cut Hebrew letters are as natural as Latin ones
- **Risks:** heavy textures behind text hurt legibility; generic "woodcut" filters look fake; **cliché today:**
  medium-low. Common on craft labels and food packaging, rare on product UI.
- **References** (checked 2026-12-09): [Linocut, Tate art term](https://www.tate.org.uk/art/art-terms/l/linocut):
  definition plus works by Picasso, Baselitz and others; [Linocut, Wikipedia](https://en.wikipedia.org/wiki/Linocut):
  technique and reduction printing
- **Feels like:** mood 4 · temperature 6 · energy 4 · make 7 · price 4 · voice 5 · hand 7 · novelty 3 · risk 3 · age 4
- **Tom's history:** none yet

## Screen print
- **Aliases:** silkscreen, serigraph, screenprint, gig poster look
- **Traits:** type: bold sans or hand lettering, often big; colour: 2-6 opaque flat inks, bright and sometimes
  fluorescent or metallic, layered with deliberate offsets; layout: poster-like, one image, repeated motifs or
  grids of the same image in different colours; texture: slight ink build-up, coarse halftone in photos, edges
  that bleed a little; shape: flat cut stencils, photo halftones turned into two tones
- **Motion:** a squeegee pull: each colour wipes across the frame in one direction (300-500 ms, near-linear), layer
  after layer; repeated tiles change colour in sequence (60-120 ms stagger)
- **Mechanism:** opaque flat colour and repetition read as loud, popular and reproducible: art for many people,
  not one buyer.
- **Fits:** show (music, festivals, merch, campaigns, art shops), social graphics · **Fails:** quiet or clinical
  brands; long reading; dense operate screens
- **RTL:** works
- **Risks:** fluorescent colours vibrate against each other and fail contrast for text; **cliché today:** medium.
  Warhol colour grids are a familiar shorthand; gig-poster texture is common in music merch.
- **References** (checked 2026-12-09): [Screenprint, Tate art term](https://www.tate.org.uk/art/art-terms/s/screenprint):
  definition with works by Warhol, Paolozzi and Hamilton; [Marilyn Diptych, Tate](https://www.tate.org.uk/art/artworks/warhol-marilyn-diptych-t03093):
  repetition and colour shifts; [Corita Art Center](https://www.corita.org): Corita Kent's serigraphs, hand-lettered
  and bright; [Screen printing, Wikipedia](https://en.wikipedia.org/wiki/Screen_printing): the process
- **Feels like:** mood 5 · temperature 5 · energy 6 · make 5 · price 3 · voice 6 · hand 4 · novelty 3 · risk 4 · age 5
- **Tom's history:** none yet

## Halftone pulp comics (Ben-Day dots)
- **Aliases:** Ben Day process, four-colour comics, pulp comic print, Golden/Silver Age comic look (the gallery
  version is Pop art in `posters-and-print-culture.md`)
- **Traits:** type: all-caps comic lettering in balloons, shouted sound effects (Bangers or Luckiest Guy on Google
  Fonts for SFX only); colour: cyan, magenta, yellow and black, with flesh tones and skies as visible dot patterns
  on yellowed newsprint; layout: panels with gutters, captions in boxes, balloons with tails; texture: dots,
  off-register colour, cheap paper tone; shape: heavy black outlines, burst shapes, speed lines
- **Motion:** panel-by-panel reveals with hard cuts; SFX bursts pop with overshoot (scale 0.6 to 1.1 to 1, 180-260
  ms), one of the few styles where overshoot is true to the source; dots grow from nothing to reveal a fill
- **Mechanism:** dots and flat primaries recall cheap mass printing, so it reads as fun, loud, nostalgic and
  pop; panels give a ready storytelling structure.
- **Fits:** show (launches, games, entertainment, onboarding stories), explain as a comic walkthrough · **Fails:**
  serious finance, health and enterprise; dense operate screens
- **RTL:** works with care: Hebrew comics read panels right to left, so panel order, balloon tails and the
  direction of speed lines all flip
- **Risks:** dot patterns cause moiré on scaled screens and flicker during scroll; dots behind text hurt reading;
  copying real comic characters is an IP problem; **cliché today:** medium-high. Halftone shaders and "comic
  dots" are a common Dribbble and AI-image move.
- **References** (checked 2026-12-09): [Ben Day process, Wikipedia](https://en.wikipedia.org/wiki/Ben_Day_process):
  how the dot screens worked; [Whaam!, Tate](https://www.tate.org.uk/art/artworks/lichtenstein-whaam-t00897):
  Lichtenstein's painted copy of a war-comic panel, dots enlarged
- **Feels like:** mood 6 · temperature 5 · energy 7 · make 3 · price 2 · voice 7 · hand 3 · novelty 3 · risk 4 · age 5
- **Tom's history:** none yet

## Manga screentone
- **Aliases:** screen tone, tone sheets, manga panel look, Deleter tone
- **Traits:** type: Japanese dialogue in vertical balloons, hand-drawn SFX woven into the art; in Latin, lettering
  in a light comic hand; colour: black and white only, greys made entirely from tone patterns (dots, lines,
  gradients, textures); layout: irregular panels, diagonal splits, full bleeds, big close-ups; texture: dot tone
  with crisp cut edges, white scratched highlights, concentrated speed lines; shape: thin variable-weight ink
  lines, sparkle and flower backgrounds for mood
- **Motion:** concentration lines rush toward a focal point; panels snap in on a beat, held frames, then a hard
  cut; tone patterns can slide within a mask for movement; little easing, more timing (hold, hit, hold)
- **Mechanism:** a few tone patterns give rich greys and mood cheaply, and the grammar of panels, speed lines and
  sparkle backgrounds is read instantly by anyone who reads manga, so it signals energy and emotion with little
  colour.
- **Fits:** show (games, anime-adjacent products, youth brands, launches), explain as a manga walkthrough ·
  **Fails:** brands with no tie to manga culture, older or formal audiences, dense UI
- **RTL:** works well: manga is read right to left already, so Hebrew page order matches the source
- **Risks:** fine dot tones moiré badly on screens (use larger dots or SVG patterns at device pixel ratio); black
  and white only can hide state; drawing that imitates a living artist is risky; **cliché today:** medium and
  rising, as "manga style" is a common AI-image prompt.
- **References** (checked 2026-12-09): [Screentone, Wikipedia](https://en.wikipedia.org/wiki/Screentone): tone
  sheets and their digital successors; [Creator Tips and Tricks #15: Screen Tones, GlobalComix](https://globalcomix.com/news/details/317/creator-tips-and-tricks-15-screen-tones):
  how tones are cut and layered; [Gekiga, Wikipedia](https://en.wikipedia.org/wiki/Gekiga): the cinematic,
  adult manga tradition, to study for panel pacing
- **Feels like:** mood 5 · temperature 4 · energy 6 · make 4 · price 3 · voice 6 · hand 5 · novelty 4 · risk 4 · age 6
- **Tom's history:** none yet

## Xerox art and photocopy
- **Aliases:** copy art, photocopy zine, punk zine, cut-and-paste zine, DIY flyer (Zine is merged here: it's the
  format, photocopying is the look)
- **Traits:** type: typewriter text (Special Elite or Courier Prime on Google Fonts), ransom-note letters cut from
  magazines, hand-scrawled headlines; colour: black on white or on one coloured paper, crushed to two tones;
  layout: pasted-down blocks at slight angles, fold lines, handwritten arrows, A4 or letter pages folded into
  booklets; texture: toner speckle, grey fog at edges, generation loss after repeated copying, tape marks; shape:
  photos turned into blotchy high-contrast blobs, hands and objects pressed on the glass
- **Motion:** stepped and cheap: 6-12 fps, a scan bar sweeping down, contrast snapping between generations on
  hover, slight jitter as if the page slipped; hard cuts only
- **Mechanism:** generation loss and cheap materials read as urgent, independent and outside the mainstream.
  The look says "anyone could make this", which is its point.
- **Fits:** show (music, activism, fashion, art, indie events), editorial features · **Fails:** trust-dependent
  products (banking, health), operate surfaces, anything that needs clean readable charts
- **RTL:** works
- **Risks:** low-contrast greys and toner noise behind text; heavy SVG filters cost performance; **cliché today:**
  medium-high. Photocopy grit is a stock streetwear and AI-poster texture, detached from any real zine culture.
- **References** (checked 2026-12-09): [Xerox art, Wikipedia](https://en.wikipedia.org/wiki/Xerox_art): artists
  working directly on the copier glass; [Zine, Wikipedia](https://en.wikipedia.org/wiki/Zine): the self-published
  format; [Sniffin' Glue, Wikipedia](https://en.wikipedia.org/wiki/Sniffin%27_Glue): an early British punk zine, started in
  1976
- **Feels like:** mood 5 · temperature 4 · energy 6 · make 5 · price 1 · voice 6 · hand 6 · novelty 4 · risk 6 · age 6
- **Tom's history:** none yet

## Cut paper
- **Aliases:** paper cut-outs, papercraft illustration, layered paper, Matisse cut-outs, papercutting
- **Traits:** type: simple geometric or rounded sans, sometimes letters cut from paper; colour: flat, saturated
  coloured papers with no gradients, each shape one colour; layout: shapes overlapping in layers, often on a plain
  ground; texture: thin drop shadows under each layer, a hint of paper fibre, slightly irregular scissor edges;
  shape: organic or geometric shapes cut in one stroke, no outlines
- **Motion:** pieces slide in on their own layers with a soft shadow that grows as they lift and shrinks as they
  land (300-500 ms, gentle ease-out); a slight rotation on arrival; optional 12 fps stop-motion
- **Mechanism:** real depth from thin shadows plus flat colour makes images friendly and tactile, and the scissor
  edge says "made by hand" without mess.
- **Fits:** show (kids, education, nonprofits, food, culture), explain (illustrated concepts, onboarding) ·
  **Fails:** dense operate screens; brands that need precision or seriousness
- **RTL:** works. Jewish papercutting (mizrach plaques, ketubot) is an RTL tradition in its own right.
- **Risks:** stacked drop shadows on many layers cost render time; low-contrast colour pairs; cultural:
  papercutting has strong national traditions (Chinese jianzhi, Mexican papel picado, Polish wycinanki, Jewish
  mizrach); use their specific motifs only when the brand belongs to that culture or credits its makers;
  **cliché today:** medium. Paper-layer illustration had a Dribbble wave around 2019 and stays common in kids'
  content.
- **References** (checked 2026-12-09): [The Snail, Tate](https://www.tate.org.uk/art/artworks/matisse-the-snail-t00540):
  Matisse's painted paper, cut and pasted; [Papercutting, Wikipedia](https://en.wikipedia.org/wiki/Papercutting):
  the national traditions; [About Eric Carle, Carle Museum](https://carlemuseum.org/about/about-eric-carle): the
  picture-book collage of hand-painted papers
- **Feels like:** mood 6 · temperature 6 · energy 4 · make 6 · price 3 · voice 4 · hand 5 · novelty 3 · risk 2 · age 6
- **Tom's history:** none yet

## Torn-paper collage
- **Aliases:** collage, photomontage, papier collé, décollage, mixed-media collage
- **Traits:** type: mixed found type, words torn from print, labels, tickets; colour: whatever the sources bring,
  often old print colours plus one strong accent; layout: overlapping fragments at angles, cropped photos, no
  grid; texture: white fibrous torn edges, paper grain, glue stains, ripped posters in layers; shape: irregular
  torn shapes against straight cut ones
- **Motion:** a torn reveal where an irregular edge rips across the frame (300-600 ms), fragments drop in and
  settle with small random rotations (±4°), 12 fps stop-motion for the full effect
- **Mechanism:** fragments from different sources set side by side make a point by contrast; the torn edge shows
  the act of making and gives the work an edge, sometimes political.
- **Fits:** show (culture, music, fashion, editorial, campaigns), editorial features and storytelling ·
  **Fails:** operate surfaces, long reading, any page that needs calm
- **RTL:** works
- **Risks:** text set on busy fragments; collage built from images you don't own is a rights problem; torn-edge
  PNG packs make it generic; **cliché today:** high in social graphics and Gen Z marketing (torn-paper edges on
  every story slide), low as a real collage practice.
- **References** (checked 2026-12-09): [Collage, Tate art term](https://www.tate.org.uk/art/art-terms/c/collage):
  definition and history; [Opened by Customs, Tate](https://www.tate.org.uk/art/artworks/schwitters-opened-by-customs-t00214):
  Schwitters' printed and torn papers; [Hannah Höch, Wikipedia](https://en.wikipedia.org/wiki/Hannah_H%C3%B6ch):
  Dada photomontage; [Décollage, Wikipedia](https://en.wikipedia.org/wiki/D%C3%A9collage): images made by ripping
  layered posters
- **Feels like:** mood 5 · temperature 5 · energy 6 · make 6 · price 3 · voice 6 · hand 6 · novelty 5 · risk 5 · age 5
- **Tom's history:** none yet

## Scrapbook
- **Aliases:** journal, memory book, junk journal, digital scrapbook, sticker collage
- **Traits:** type: handwriting plus typewriter labels and printed captions (Amatic SC on Google Fonts has Hebrew;
  Special Elite for labels); colour: photo colours plus kraft, washi tape patterns and pastel stickers; layout:
  photos and notes pinned at small angles, overlapping, a loose page grid; texture: tape strips, paper clips,
  polaroid frames, stamps, ticket stubs, pressed flowers; shape: rectangles of photos with white borders,
  die-cut stickers with white edges
- **Motion:** items drop onto the page, rotate a few degrees and settle (spring with light overshoot, 300-450 ms);
  tape lands last; photos develop from white like a polaroid (1-2 s); a note peels up on hover
- **Mechanism:** personal objects arranged by hand signal memory and identity: the page belongs to someone. It
  makes content feel personal and kept.
- **Fits:** show (travel, weddings, personal brands, consumer social, year-in-review), native (journaling apps) ·
  **Fails:** B2B, dense data, anything with strict hierarchy
- **RTL:** works with care: Hebrew handwriting fonts are few, and a mixed page needs a clear start corner
- **Risks:** many rotated, shadowed objects slow scroll; handwriting fonts at small sizes are hard to read;
  **cliché today:** medium-high. "Digital scrapbook" layouts, washi tape and tilted polaroids are a common Gen Z
  brand and template move.
- **References** (checked 2026-12-09): [Scrapbooking, Wikipedia](https://en.wikipedia.org/wiki/Scrapbooking):
  history and typical materials; [Scrapbooks of the National Woman's Party, Library of Congress](https://blogs.loc.gov/manuscripts/2022/03/behind-the-scenes-scrapbooks-of-the-national-womans-party/):
  real archival scrapbooks of clippings and ephemera
- **Feels like:** mood 6 · temperature 7 · energy 4 · make 6 · price 3 · voice 4 · hand 6 · novelty 3 · risk 2 · age 6
- **Tom's history:** interactiveslides.app uses one taped note tilted 1.6° as its only off-grid object, a single
  scrapbook gesture rather than the full style; kitshn.com's tilted sticker pills are a similar borrowed detail.

## Rubber stamps and ink pads
- **Aliases:** stamped ink, office stamps, date stamp, mail art, passport stamps, hanko look
- **Traits:** type: condensed caps, stencil and typewriter faces, date numerals (Stardos Stencil or Special Elite
  on Google Fonts); colour: stamp-pad red, violet, blue and black, one ink per mark; layout: marks placed at
  angles over other content, overlapping, partly off the edge; texture: uneven pressure, missing patches, ink
  halo; shape: circles, double-ruled boxes, stars, seals
- **Motion:** a stamp hit: scale 1.15 to 1 with opacity jumping to full in 80-140 ms, a random tilt of ±5°, a
  tiny settle; no smooth fade; repeated hits land in slightly different places
- **Mechanism:** a stamp is an authority's mark (approved, paid, received), so stamping turns an action into a
  record; done loosely it also reads as handmade.
- **Fits:** operate moments of confirmation (paid, shipped, verified), show for travel, postal and archive
  themes, explain for badges · **Fails:** as an all-over style; anything needing calm
- **RTL:** works; keep date stamps' numbers left to right inside Hebrew text
- **Risks:** a stamped "approved" can mislead if nothing was approved; red stamps on light paper need contrast
  checks; cultural: East Asian personal seals (hanko, dojang, chop) are legal signatures, so don't fake one with
  invented characters; **cliché today:** medium. The "APPROVED" stamp is a well-worn UI joke.
- **References** (checked 2026-12-09): [Rubber stamp, Wikipedia](https://en.wikipedia.org/wiki/Rubber_stamp): the
  object and its uses; [Mail art, Tate art term](https://www.tate.org.uk/art/art-terms/m/mail-art): stamped and
  posted art; [Artistamp, Wikipedia](https://en.wikipedia.org/wiki/Artistamp): stamp-like art forms;
  [Seals in the Sinosphere, Wikipedia](https://en.wikipedia.org/wiki/Seals_in_the_Sinosphere): what East Asian
  seals mean before you imitate one
- **Feels like:** mood 4 · temperature 5 · energy 5 · make 5 · price 2 · voice 5 · hand 5 · novelty 3 · risk 3 · age 4
- **Tom's history:** none yet

## Embroidery and cross-stitch
- **Aliases:** needlework, sampler, stitched, counted thread, petit point
- **Traits:** type: blocky stitched alphabets on a grid (Silkscreen or Pixelify Sans on Google Fonts stand in for
  cross-stitch letters), or flowing satin-stitch script; colour: thread colours on linen or aida cloth, a limited
  palette per piece; layout: centred sampler with alphabet rows, borders and a motto, or a hoop with one motif;
  texture: X-shaped stitches on a visible grid, thread sheen, fabric weave; shape: pixel-like motifs (cross-stitch)
  or smooth filled shapes (satin stitch)
- **Motion:** stitches fill in one at a time along a path or row by row (20-40 ms per stitch); a thread line draws
  along an SVG stroke; hoop zooms are slow and steady
- **Mechanism:** hours of hand labour show in every stitch, so it signals patience, home and inherited skill. The
  grid makes it a pixel art made of thread.
- **Fits:** show (craft, home goods, heritage, gifts, slow brands), explain (step-by-step learning, progress that
  builds stitch by stitch) · **Fails:** fast or technical products; dense data
- **RTL:** works with care: Hebrew pixel and cross-stitch alphabets are scarce, so plan to draw your own on the grid
- **Risks:** fine thread textures blur at small sizes; cultural: many embroidery traditions are identity-bound
  (Palestinian tatreez, Hmong paj ntaub, Ukrainian vyshyvanka); their patterns encode region, family and history,
  so don't use them as generic decoration, and with tatreez be aware it is a strong national and political symbol;
  **cliché today:** low. Rare on the web, apart from cross-stitch pixel jokes.
- **References** (checked 2026-12-09): [Cross-stitch, Wikipedia](https://en.wikipedia.org/wiki/Cross-stitch): the
  raster logic of counted thread; [Embroidery: a history of needlework samplers, V&A](https://www.vam.ac.uk/articles/embroidery-a-history-of-needlework-samplers):
  alphabets and stitch progressions; [Sampler by Elizabeth Towie, V&A](https://collections.vam.ac.uk/item/O1369602/sampler-elizabeth-towie):
  an 1836 child's cross-stitch sampler; [Tatreez, Wikipedia](https://en.wikipedia.org/wiki/Tatreez): an example
  of an identity-bound tradition
- **Feels like:** mood 4 · temperature 7 · energy 2 · make 7 · price 4 · voice 3 · hand 7 · novelty 5 · risk 2 · age 2
- **Tom's history:** none yet

## Cyanotype
- **Aliases:** sun print, photogram, Prussian blue print, Anna Atkins style
- **Traits:** type: a plain book serif for captions, often handwritten specimen labels; colour: one deep Prussian
  blue (about `#1D3F73` to `#0B2A55`) with white or pale blue negatives; layout: a single object centred on the
  sheet, like a specimen plate, with a caption below; texture: brushed coating edges, uneven exposure, watercolour
  paper grain; shape: silhouettes of plants, lace and objects with soft translucent edges
- **Motion:** exposure and wash: the image develops from pale yellow-green to blue over 1-2 s (ease-out), or an
  object lifts away to leave its white shadow behind; slow and calm
- **Mechanism:** a contact print records the object's true outline, so the image reads as evidence, science and
  nature at once; the single blue is calm and distinctive.
- **Fits:** show (botanical, wellness, slow fashion, science outreach, photography), explain (natural history,
  education) · **Fails:** brands needing many colours; operate surfaces with state colours
- **RTL:** works
- **Risks:** white text on Prussian blue is fine, but pale blue on blue fails; one-hue palettes hide semantic
  colour; **cliché today:** low-medium. Popular as a craft hobby, uncommon on the web.
- **References** (checked 2026-12-09): [Cyanotype, Wikipedia](https://en.wikipedia.org/wiki/Cyanotype): the
  chemistry and use; [Anna Atkins, Wikipedia](https://en.wikipedia.org/wiki/Anna_Atkins): often called the
  first person to publish a book illustrated with photographs; [Cyanotypes of British Algae, The Public Domain Review](https://publicdomainreview.org/collection/cyanotypes-of-british-algae-by-anna-atkins-1843):
  the specimen plates to study
- **Feels like:** mood 2 · temperature 3 · energy 2 · make 6 · price 5 · voice 3 · hand 4 · novelty 5 · risk 2 · age 2
- **Tom's history:** none yet

## Scratchboard
- **Aliases:** scraperboard, scratch art, engraved illustration, hedcut look
- **Traits:** type: engraving-era serifs (IM Fell English on Google Fonts) or a crisp modern serif; colour: white
  lines on black, sometimes one added colour; layout: single strong illustration, portrait or object, framed by
  black; texture: fine parallel hatching and cross-hatching following form, stipple; shape: form built from light
  lines out of darkness
- **Motion:** light is scratched out of black: strokes draw on in white, fast (150-300 ms each), grouped by area,
  so the image appears like a lamp being turned up; no fades
- **Mechanism:** it borrows the authority of engraved book and banknote illustration, so it reads as precise,
  traditional and serious; working from black gives drama.
- **Fits:** show (spirits, coffee, heritage, law, editorial portraits, packaging) · **Fails:** playful or
  youthful brands; light-themed interfaces; small sizes
- **RTL:** works
- **Risks:** fine white lines vanish when scaled down or compressed; dark full-page backgrounds with white
  hatching shimmer on scroll; **cliché today:** low, though the WSJ-style hedcut portrait is well known.
- **References** (checked 2026-12-09): [Scratchboard, Wikipedia](https://en.wikipedia.org/wiki/Scratchboard): the
  medium and its 1930s-50s commercial peak; [Bill Russell scratchboard portfolio](https://billustration.com/): a
  working illustrator's editorial and cover work; [Caroline Church, IllustrationX](https://www.illustrationx.com/artists/CarolineChurch/styles/line):
  scraperboard in the Bewick and Doré engraving manner; [Hedcut, Wikipedia](https://en.wikipedia.org/wiki/Hedcut):
  the Wall Street Journal portrait style
- **Feels like:** mood 2 · temperature 4 · energy 3 · make 7 · price 6 · voice 4 · hand 5 · novelty 4 · risk 2 · age 2
- **Tom's history:** none yet

## Receipts, tickets and stubs
- **Aliases:** thermal receipt, ticket stub, admission ticket, boarding pass, ticket UI
- **Traits:** type: monospace in fixed columns (Space Mono, Courier Prime or VT323 for dot-matrix on Google
  Fonts), double-width headers; colour: black or faded grey on thermal white, sometimes one red line; tickets add
  one brand colour; layout: a narrow column (receipt widths are 58 or 80 mm, about 32-48 characters), dashed
  rules, totals right-aligned, barcode or QR at the foot; texture: thermal fade, curl, a torn zigzag edge,
  perforations and notches on stubs; shape: long strips and rounded-notch tickets
- **Motion:** the printer feed: lines appear from the top one at a time (30-60 ms per line, linear), the strip
  grows downward, then a tear at the perforation; ticket stubs tear off along the dashed line on confirm
- **Mechanism:** a receipt is proof, so turning data into one makes it feel final, countable and shareable;
  the strict column also makes any list of items and totals easy to scan.
- **Fits:** operate (order summaries, checkout, confirmations, logs), show (year-in-review, share cards,
  events), native (wallet passes) · **Fails:** long prose; any rich layout that won't fit one column
- **RTL:** works with care: Hebrew receipts run right to left while numbers stay left to right, and monospace
  Hebrew fonts are scarce, so align columns with CSS grid and tabular figures instead of relying on a mono font
- **Risks:** faded grey "thermal" text fails contrast; a receipt that looks official must show real numbers;
  **cliché today:** medium. Receiptify made "your top tracks as a receipt" a widely shared format and it has
  been copied often.
- **References** (checked 2026-12-09): [Receiptify](https://receiptify.herokuapp.com): a live app that prints your
  top tracks as a receipt; [Receipt, Wikipedia](https://en.wikipedia.org/wiki/Receipt): what a receipt records;
  [Thermal printing, Wikipedia](https://en.wikipedia.org/wiki/Thermal_printing): the process behind the fade and
  paper
- **Feels like:** mood 4 · temperature 3 · energy 4 · make 2 · price 2 · voice 3 · hand 2 · novelty 3 · risk 2 · age 5
- **Tom's history:** none yet

## Banknote engraving (added)
- **Aliases:** intaglio, guilloche, security printing, certificate style, stock-certificate look
- **Traits:** type: engraved serifs and shaded capitals, microtext; colour: 1-3 muted inks (green, sepia, slate,
  plum) with a rainbow-printed tint behind; layout: symmetric frames, rosettes, an oval vignette portrait or
  emblem, numbering in the corners; texture: guilloche (fine machine-turned spirograph lines), line engraving,
  moiré where patterns cross; shape: rosettes, scrolls, borders of interlocking curves
- **Motion:** guilloche rosettes turn very slowly (20-60 s per revolution, linear) or redraw line by line; a
  diagonal light sweep like a foil strip on hover (600-900 ms); restrained, nothing bouncy
- **Mechanism:** these patterns exist to be hard to copy, so they signal value, authenticity and an institution
  behind the paper.
- **Fits:** show (finance, fintech brand moments, certificates, premium membership, awards, spirits labels),
  operate for a "proof" moment such as a certificate or share card · **Fails:** casual or youthful brands;
  dense app screens
- **RTL:** works; the patterns have no direction
- **Risks:** reproducing real currency is illegal in many countries, so never imitate a real note's layout, portrait
  or numbering; fine lines moiré on screens; **cliché today:** low.
- **References** (checked 2026-12-09): [Guilloché, Wikipedia](https://en.wikipedia.org/wiki/Guilloch%C3%A9): the
  machine-engraved patterns; [Intaglio (printmaking), Wikipedia](https://en.wikipedia.org/wiki/Intaglio_(printmaking)):
  the printing method; [Banknote, Wikipedia](https://en.wikipedia.org/wiki/Banknote): security features and design
- **Feels like:** mood 1 · temperature 3 · energy 2 · make 5 · price 7 · voice 3 · hand 1 · novelty 4 · risk 1 · age 1
- **Tom's history:** none yet
