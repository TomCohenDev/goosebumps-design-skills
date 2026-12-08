# The style atlas

194 visual styles in 14 families, one card each. It exists because an agent can name hundreds of styles but, given
a real brief, reaches for the same few: in tests (SPEC.md §3.1), three runs of a family-app brief all chose a
"risograph fridge chart" on the same cream, and three runs of a surf-school brief all chose a "tide almanac" on warm
paper with IBM Plex. The atlas is something to search, not something to remember.

**Status:** first draft, 2026-12-09, for Tom to review family by family. 531 of 532 reference links loaded when the
draft was checked (aesop.com blocks automated requests; its card says so).

## How to use it when choosing a direction

1. **Shortlist by search, not by memory.** Filter the whole atlas by objective fit: the surface mode (show,
   explain, operate, native), the audience, the density, and RTL if the product is in Hebrew. Write down a
   shortlist of at least 12 styles from at least 6 families before choosing anything.
2. **Name the obvious answer.** Every brief has a category default (risograph for a family app, Swiss ledger for
   accounting, a tide almanac for a surf school). Say it out loud, then either beat it with a reason or avoid it.
   Each family file lists the briefs it's often the obvious answer for.
3. **Directions come from different families.** The 3-6 directions shown to Tom never share a family. Blends are
   allowed ("Swiss grid with paper cut-outs"); name both cards.
4. **Rejected alternatives are real contenders.** A rejected list of glassmorphism, claymorphism and Memphis
   doesn't count as having considered anything. Reject styles that were genuinely in the running, and say why.
5. **The literal mirror test, twice.** Before showing directions, run the bare brief through two fresh agents: one
   without this set, and one that searches this atlas with rules 1-4. Any direction that matches either answer gets
   changed, and the change is named. The second run matters: tested on 2026-12-09, agents using the atlas avoided
   the old defaults but agreed with each other on new ones (three of three family-app runs chose a cross-stitch
   sampler; three of three surf-school runs chose a split-flap board).
6. **The game can draw a style.** "Style influence" is a global decision on the 16.6% board (SPEC.md §5.5). When
   it's drawn, the script picks a card from this whole atlas and the design has to work it in.
7. **A card's suggested fonts and colours are examples, not the answer.** Every agent that reads the card sees the
   same suggestions, so taking them as given recreates a default (the cross-stitch card's Pixelify Sans, the
   split-flap card's Barlow Condensed and amber). Choose your own within the card's character.
8. **Start from a seeded shortlist.** Before choosing, run `node tools/roll.mjs --shortlist --mode <mode>` (add
   `--rtl` for Hebrew). The script draws 6 cards from the ones that fit, from the project seed. They join your
   shortlist, and at least one of the directions shown to Tom is built from a drawn card: make it work, it was
   drawn, not chosen. The same project always gets the same draw; only Tom can ask for another
   (`--shortlist --another --quote "<his message>"`), and a new draw never repeats earlier cards. Tested on
   2026-12-09: three surf-school runs on three seeds gave 8 different cards across 9 directions, where unseeded
   runs had all landed on the same split-flap board. This is chance in the search; the 16.6% game still runs on
   the UI's decisions.

Use a card's **Feels like** line to check a style against the feeling brief (SPEC.md §3.2), its **Fits / Fails**
and **RTL** lines to filter, and its **Risks** line (including how clichéd it is today) before committing.

## A card

| Field | What it holds |
|---|---|
| Aliases | other names for the style |
| Traits | type, colour, layout, texture, shape |
| Motion | how the style moves on a screen when it's true to itself |
| Mechanism | why it works and what it signals |
| Fits / Fails | surface modes, audiences, density |
| RTL | how it holds up in Hebrew |
| Risks | contrast, legibility, performance, accessibility, and how clichéd it is today |
| References | real works and sites, each link opened when the card was written |
| Feels like | default position on the ten feeling axes, 1-7 |
| Tom's history | where Tom has used it, or "none yet" |

Feeling axes, each 1-7: mood serious ↔ playful · temperature cool ↔ warm · energy calm ↔ energetic · make
mass-made ↔ crafted · price accessible ↔ premium · voice quiet ↔ bold · hand precise ↔ handmade · novelty familiar
↔ unique · risk safe ↔ edgy · age mature ↔ youthful.

Regional and cultural cards also carry a **Cultural care** line: where the tradition comes from, and what borrowing
it well or badly looks like.

## Growing it

When Tom names a style the atlas lacks, it gets a card in the right family, with checked references. The game's
style pool (`dice/pools/styles.json`) is the list of card names; after adding or renaming a card, regenerate it
with `node maintainer/sync-style-pool.mjs` (this changes the dice fingerprint, as any pool change does).

## Families

- **[Historic movements](historic-movements.md)** (15): Arts and Crafts · Art Nouveau · Vienna Secession · Italian Futurism · Dada · De Stijl · Bauhaus · Russian Constructivism · Art Deco · Streamline Moderne · Mid-century modern · Googie / Atomic Age · Op Art · 1960s psychedelia · Postmodernism (Venturi, Graves, 1980s)
- **[Posters and print culture](posters-and-print-culture.md)** (14): Plakatstil · Polish poster school · Soviet avant-garde and agitprop posters · WPA and US National Parks posters · Japanese graphic design posters (Tanaka Ikko, Yokoo Tadanori) · Cuban OSPAAAL posters · 1960s San Francisco rock posters · Saul Bass titles and posters · Blue Note record covers · Penguin book covers · Pop art · Mai 68 and protest posters (Atelier Populaire, Grapus) · Victorian ephemera and playbills · Mid-century travel posters
- **[Print and craft](print-and-craft.md)** (17): Risograph · Letterpress · Woodblock and ukiyo-e · Linocut · Screen print · Halftone pulp comics (Ben-Day dots) · Manga screentone · Xerox art and photocopy · Cut paper · Torn-paper collage · Scrapbook · Rubber stamps and ink pads · Embroidery and cross-stitch · Cyanotype · Scratchboard · Receipts, tickets and stubs · Banknote engraving
- **[Information and wayfinding](information-and-wayfinding.md)** (15): NASA graphics standards (the worm era) · Airport and road wayfinding (Kinneir Calvert, Unimark) · Transit maps (Beck, Vignelli) · Departure boards and split-flap displays · Technical manuals and exploded diagrams · Blueprint and technical drawing · Field guides · Museum labels and catalogues · Cartography · Tufte-style data-ink · Braun / Dieter Rams functionalism · Packaging and nutrition labels · Civic and government design (GOV.UK-style) · Safety and hazard signage · Isotype
- **[Editorial and type-led](editorial-and-type.md)** (14): Swiss International Typographic Style · Magazine editorial · Newspaper broadsheet · Classical book typography · Kinetic typography · Big type (type as the hero image) · New Wave typography (Weingart, Greiman) · Grunge typography (David Carson, Ray Gun) · Wim Crouwel and the systematic grid · Monospace editorial · Quiet luxury editorial (Kinfolk-style) · Academic paper (journal and LaTeX) · Expressive variable type · Scrollytelling longform
- **[Digital-era UI](digital-ui.md)** (15): Skeuomorphism · Flat design · Material Design (including Material 3 Expressive) · Metro and Fluent · Neumorphism · Glassmorphism · Claymorphism · Liquid Glass (Apple, 2025) · Bento grids · Aurora and mesh gradients · Neo-brutalism · Precision dark SaaS (the "Linear look") · Minimal monochrome · Playful flat (Duolingo-style) · Document UI (Notion-style)
- **[Retro computing](retro-computing.md)** (13): Terminal and CLI · ASCII and ANSI art · Teletext and Ceefax · CRT and scanlines · Windows 95/98 · Classic Mac OS (System 1-7) · Mac OS X Aqua · Amiga Workbench and the demoscene · 8-bit pixel art · 16-bit RPG menus · Dot-matrix printouts · Game Boy four-shade · Early web forms (HTML 3.2 grey)
- **[Web subcultures](web-subcultures.md)** (13): Web 1.0 and GeoCities · Y2K · Frutiger Aero · Vaporwave · Synthwave and outrun · Seapunk · Dreamcore and weirdcore · Cottagecore · Tumblr-era soft grunge and pastel · Brutalist web (raw HTML) · Indie web and personal homepages · Kidcore · Glitch art
- **[Hand and human](hand-and-human.md)** (14): Doodle and sketchnote · Excalidraw-style sketchy diagrams · Scratchy pen and ink · Naive art · Marker and felt-tip · Chalkboard · Watercolour · Crayon and coloured pencil · Hand-lettered signage (sign painting) · Children's picture book · Comic strip and ligne claire · Whiteboard explainer · Notebook margins and annotation · Live handwriting and ink
- **[Regional and cultural traditions](regional-and-cultural.md)** (16): Japanese minimalism (ma) · Wabi-sabi · Mingei folk craft · Scandinavian modern · Islamic geometric pattern · Talavera and azulejo tiles · Mexican lotería and papel picado · Indian truck art · Bollywood hand-painted posters · Hong Kong neon and signage · Hebrew typographic traditions · Tel Aviv White City (Bauhaus in Israel) · Chinese ink wash (shan shui) · Korean dancheong and bojagi · West African wax print and kente · Arabic calligraphic lettering
- **[Interface fiction and tool UIs](interface-fiction.md)** (14): Sci-fi HUD · FUI (film and TV interfaces) · Mission control · Cyberpunk · Cassette futurism · Tron and vector grids · 1950s retro-futurism · Game HUD and RPG inventory · Military tactical displays · Holographic UI · Retro corporate (Severance-style) · Soviet space-age · Production tools as a look · Trading terminal
- **[Material and 3D](material-and-3d.md)** (14): Clay 3D · Inflated and puffy 3D · Chrome and liquid metal · Holographic and iridescent · Low poly · Voxel · Isometric illustration · Paper-craft diorama · Glass and refraction 3D · Toy plastic · Felt and textile · Claymation and stop-motion · Studio product renders · Neon signage
- **[Organic and natural](organic-and-natural.md)** (10): Botanical illustration · Earthy minimal (stone, wood, linen) · Biophilic design · Generative organic (flow fields, noise) · Topographic contours · Solarpunk · Naturalist's notebook · Sun-faded analogue photography · Terrazzo and stone · Organic blobs
- **[Maximal and anti-design](maximal-and-anti-design.md)** (10): Memphis · New ugly · Anti-grid and deconstructivism · Acid graphics · Rave flyers (fluorescent, 1990s) · Punk zine · Maximalist collage · Stickerbomb · Dopamine and candy maximalism · Kitsch and camp
