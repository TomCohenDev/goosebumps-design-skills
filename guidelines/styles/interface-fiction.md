# Interface fiction and tool UIs

Screens that look like instruments: cockpit overlays, film computers, control rooms, game HUDs and the working
software of editors and traders. The look borrows authority from a job where reading data fast matters, so it signals
competence, focus and "this is a serious machine". Most of these styles grew up on dark screens, in monospace or wide
technical sans, with one or two signal colours. They are easy to fake badly: brackets and scanlines without real data
read as costume.

**Often the obvious answer for:** developer tools, AI agents and "copilot" products, cybersecurity, crypto and Web3,
observability and ops dashboards ("command center"), space, drone and defense startups, gaming sites and esports.
The default an agent reaches for is dark navy with cyan lines, corner brackets and a scanline; name it and beat it.

## Sci-fi HUD
- **Aliases:** heads-up display look, helmet HUD, Iron Man HUD, targeting overlay
- **Traits:** type: small wide technical sans in tracked caps for labels, tabular numerals for readouts; on Google
  Fonts, Rajdhani, Chakra Petch, Oxanium or Share Tech Mono (Orbitron is the overused one); colour: one luminous
  signal colour (cyan, green or amber) at 60-90% opacity over imagery or near-black, one alert colour (red or
  orange); layout: content sits at the edges and corners, the centre stays clear for the "view", radial and
  concentric arrangements around a reticle; texture: thin 1px strokes, soft glow, faint scanlines or noise;
  shape: corner brackets, ticks and scales, arcs, chevrons, cut corners
- **Motion:** elements boot in on a stagger of 30-60 ms; brackets expand from the centre and lines draw along their
  path (stroke-dashoffset) in 150-250 ms, fast ease-out; numbers count up or scramble before settling; a reticle
  turns slowly and constantly; alerts blink at about 2 Hz. Idle state keeps one or two quiet loops, never all of them.
- **Mechanism:** the overlay sits between the viewer and the world, so it reads as augmentation: the product sees
  more than you do. It borrows the authority of the fighter-jet HUD, where symbols float over the real view.
- **Fits:** show (hero of a hardware, drone, AR or vision-AI product, game launch), operate when the data really is
  live telemetry over a camera or map view; medium density · **Fails:** long reading, forms, anything where the
  overlay has nothing to overlay; calm or caring products
- **RTL:** works with care. The layout is mostly symmetric and numerals stay LTR, so mirror the side panels only.
  Hebrew has no capital letters, so the tracked all-caps label, half of this look, doesn't transfer; use a small
  sans (Heebo or Assistant on Google Fonts) at medium weight and let the brackets and scales carry the style.
- **Risks:** thin luminous text at reduced opacity fails contrast; glow and constant loops cost GPU and battery and
  need a `prefers-reduced-motion` fallback; colour-only alert states. **cliché today:** high. Cyan brackets on navy
  are the default for AI agents, cybersecurity and crypto pages.
- **References** (checked 2026-12-09): [Cantina Creative on designing HUDs for movies and real life, ProVideo
  Coalition](https://www.provideocoalition.com/cantina-creative-on-designing-huds-for-movies-and-real-life/): the
  Iron Man HUD studio on building each HUD from the character, and why real-world HUDs should stay flat and 2D;
  [Head-up display, Wikipedia](https://en.wikipedia.org/wiki/Head-up_display): the real origin in military
  aviation, collimated symbols, flight path vector, monochrome green; [Arwes on
  GitHub](https://github.com/arwes/arwes): an open-source sci-fi UI framework with animated frames and sound,
  useful to study, though its README says it is no longer maintained
- **Feels like:** mood 3 · temperature 2 · energy 5 · make 3 · price 4 · voice 5 · hand 1 · novelty 3 · risk 4 · age 4
- **Tom's history:** none yet

## FUI (film and TV interfaces)
- **Aliases:** fantasy user interface, fictional user interface, screen graphics, playback graphics; studios:
  Territory Studio, Cantina Creative, GMUNK
- **Traits:** type: one wide display face for titles (Microgramma/Eurostile family; Michroma on Google Fonts) plus a
  small mono or condensed sans for data, sometimes invented scripts; colour: a palette per set, chosen to tell a
  story (Territory gave Guardians of the Galaxy's Milano red, orange and black, and Blade Runner 2049's Wallace Corp
  stark black and white); layout: many panels at once, each with its own job, more readable at a glance than in
  detail; texture: screen burn, degraded colour, interference, glitches used as plot; shape: concentric rings,
  waveforms, wireframes, schematic drawings
- **Motion:** the busiest of the family, because it must read on a cinema screen in two seconds. Panels open as a
  line first, then grow to a box (about 200 ms); text decodes from noise; data streams tick at different rates so
  the screen looks alive; a key moment gets one big change (a red takeover, a glitch) that is cut, not eased.
- **Mechanism:** each screen is a prop that tells the audience who owns it and what is at stake. Worn,
  improvised screens mean outsiders; clean, cold ones mean power. Borrowed for a product, it signals craft and
  cinema rather than function.
- **Fits:** show (launch films, product reveals, studio and agency sites, game and film marketing), short
  explain pieces; medium to high visual density, low real information density · **Fails:** operate surfaces used
  every day; the motion and decoration tire people quickly
- **RTL:** works with care. The language is mostly shapes and numbers. Invented scripts and Latin-only display faces
  need a Hebrew answer; pick one Hebrew face early instead of mixing scripts at random.
- **Risks:** decoration with no data behind it; flicker and fast cuts can trigger photosensitive viewers (keep
  flashes under three per second); heavy video assets. **cliché today:** medium. Common in agency reels and AI
  product launch videos, less common as a real web UI.
- **References** (checked 2026-12-09): [Blade Runner 2049, Territory
  Studio](https://territorystudio.com/project/blade-runner-2049/): K's spinner with screen burn and degraded
  colour against Wallace Corp's stark geometric screens; [Guardians of the Galaxy, Territory
  Studio](https://territorystudio.com/project/guardians-of-the-galaxy): one palette and feel per set, from worn
  80s-game red and orange to organic alien screens; [HUDS+GUIS](https://www.hudsandguis.com/): a long-running
  blog of film, TV and game interfaces, searchable by kind (holographic, scanner, cockpit)
- **Feels like:** mood 2 · temperature 2 · energy 5 · make 5 · price 5 · voice 5 · hand 1 · novelty 4 · risk 4 · age 3
- **Tom's history:** none yet

## Mission control
- **Aliases:** control room, ops center, flight control, NOC look, telemetry dashboard
- **Traits:** type: a plain legible sans built for screens (B612, designed for cockpit displays, and Barlow, both on
  Google Fonts), mono for values, labels in short codes (FIDO, GNC, CAPCOM); colour: dark grey or near-black ground,
  white and grey text, colour kept for state: green nominal, amber caution, red warning, cyan for selection; layout:
  a big shared wall display (map, ground track, timeline) above rows of per-role consoles, each a tight grid of
  small panels; texture: none, flat; shape: rectangles, hairline dividers, strip charts, a world map with a sine-wave
  ground track
- **Motion:** calm by design. Values change in place with no tween; plots scroll at the data rate; a state change
  flips colour at once; only an unacknowledged alarm blinks (about 1 Hz) until someone clicks it. A countdown
  clock is the one thing everyone watches.
- **Mechanism:** shared truth for a team under time pressure. It signals that nothing is hidden and every number is
  live and owned by someone.
- **Fits:** operate (monitoring, logistics, energy, fleet, incident response, launch days and live events), explain
  (a live status page); high density; expert users · **Fails:** marketing that has no live data; consumer apps;
  first-time users who don't know the codes
- **RTL:** works with care. Mirror the panel order and tables, keep numerals and units LTR, and choose the time
  axis direction for charts on purpose and keep it the same everywhere.
- **Risks:** red/green state needs a second cue (icon, label, position) for colour-blind users; tiny type on dense
  panels; alarm fatigue. **cliché today:** medium. "Command center" dark dashboards are common in observability and
  AI-ops SaaS, usually without the discipline of real state colours.
- **References** (checked 2026-12-09): [Christopher C. Kraft Jr. Mission Control Center,
  Wikipedia](https://en.wikipedia.org/wiki/Christopher_C._Kraft_Jr._Mission_Control_Center): the tiered MOCR rooms,
  the wall map with its sine-wave ground track, "the Trench", how console layouts changed; [Open MCT,
  NASA](https://nasa.github.io/openmct/): NASA Ames' open-source mission operations framework for telemetry,
  timelines and procedures, a real tool to study; [The Martian, Territory
  Studio](https://territorystudio.com/project/the-martian/): about 100 screens for a fictional NASA control room,
  built with NASA and ESA input to look factual
- **Feels like:** mood 1 · temperature 2 · energy 3 · make 3 · price 4 · voice 4 · hand 1 · novelty 3 · risk 2 · age 2
- **Tom's history:** none yet

## Cyberpunk
- **Aliases:** neon noir, high tech low life, Cyberpunk 2077 UI, netrunner
- **Traits:** type: condensed or squared sans in heavy caps for headings, mono for code-like text, mixed scripts;
  colour: near-black with acid accents (magenta and cyan, or the 2077 yellow and red), neon glow; layout: panels
  with clipped or notched corners, diagonal cuts, warning stripes, overlapping labels; texture: glitch slices, RGB
  split, scanlines, rain and wet reflections in imagery, grime; shape: chamfered rectangles, hazard tape, barcodes
- **Motion:** hard and broken. Glitch slices offset by a few pixels for 80-150 ms; neon flickers before it holds;
  text types on with a block cursor; panels snap in with stepped easing (CSS `steps()`), no smooth tweens. Sound
  design matters here as much as motion.
- **Mechanism:** technology that has run past its owners: dense, dirty, corporate and street at once. It signals
  rebellion, hacking and night-time energy.
- **Fits:** show (games, music, nightlife, esports, a launch with attitude), short campaigns; young audiences ·
  **Fails:** trust-first products (finance, health, government); long reading; anything meant to feel calm
- **RTL:** works with care. Diagonal cuts and stepped motion mirror fine. Latin and Japanese set dressing next to
  Hebrew turns into noise quickly; Hebrew needs its own heavy condensed face.
- **Risks:** glitch and flicker are photosensitivity hazards; neon on black blooms and smears for some readers;
  glow filters are costly. Cultural: Japanese and Chinese characters as exotic decoration is techno-orientalism, so
  use real text in a script only if it means something. **cliché today:** high. Magenta-cyan neon and glitch type
  are stock for gaming and Web3, and the 2077 yellow is instantly read as that one game.
- **References** (checked 2026-12-09): [Cyberpunk, Wikipedia](https://en.wikipedia.org/wiki/Cyberpunk): the genre
  and its visual sources, Blade Runner, Akira, Neuromancer, Ghost in the Shell; [Cyberpunk 2077, Interface In
  Game](https://interfaceingame.com/games/cyberpunk-2077/): screenshots of the game's menus, inventory, cyberware,
  breach protocol and braindance editor; [augmented-ui](https://augmented-ui.com/): an open-source CSS library for
  clipped corners and sci-fi borders without JavaScript
- **Feels like:** mood 3 · temperature 2 · energy 6 · make 3 · price 3 · voice 7 · hand 2 · novelty 2 · risk 6 · age 6
- **Tom's history:** none yet

## Cassette futurism
- **Aliases:** used future, Nostromo look, 70s analogue sci-fi, lo-fi sci-fi
- **Traits:** type: heavy grotesk (Helvetica Black on Alien's credits; Archivo Black on Google Fonts is a fair
  stand-in) for signage, chunky low-resolution CRT text for screens (VT323 or Share Tech Mono on Google Fonts);
  colour: beige, putty and gunmetal hardware, screens in phosphor green, amber or white on black, hazard yellow and
  stripes; layout: chunky bezels around small 4:3 screens, rows of labelled keys, toggles and lamps, warning
  placards; texture: CRT curvature, scanlines, phosphor bloom, scuffed plastic, VHS noise; shape: rounded-rectangle
  icons (Ron Cobb's Semiotic Standard), square keys, grilles
- **Motion:** mechanical and slow. A screen warms up from a bright line to full in 300-500 ms; text appears at a
  fixed character rate (30-60 characters per second) with a blinking block cursor; switches snap with no easing;
  a lamp blinks on a steady beat. Nothing glides.
- **Mechanism:** the future as it would have been built with 1970s parts: heavy, wired, maintained by tired crews.
  It signals honesty and physical reliability, and a working-class view of technology.
- **Fits:** show (hardware, audio gear, indie games, film and podcast brands), explain (retro-themed docs); people
  who like tactile tools · **Fails:** products that must feel current and light; dense modern data UIs, because the
  low-res screen look holds very little
- **RTL:** works with care. Panels and keys mirror easily. Pixel and CRT fonts with Hebrew are rare, so plan a
  Hebrew face or keep the screen text in Latin code labels.
- **Risks:** green-on-black and scanline overlays reduce legibility; heavy noise filters cost performance.
  **cliché today:** medium and rising. 1970s-tech sci-fi is having a revival in film and indie games; still rare
  on the web.
- **References** (checked 2026-12-09): [Alien, Typeset in the
  Future](https://typesetinthefuture.com/2014/12/01/alien/): the Nostromo's screens, the MU/TH/UR display set in a
  stretched City Light, Helvetica Black credits and Ron Cobb's Semiotic Standard icons; [Alien: Isolation,
  Wikipedia](https://en.wikipedia.org/wiki/Alien:_Isolation): a game that rebuilt the 1979 lo-fi tech, recording its
  screen animations to VHS and Betamax and filming them on an old TV
- **Feels like:** mood 2 · temperature 4 · energy 3 · make 5 · price 4 · voice 4 · hand 3 · novelty 5 · risk 4 · age 3
- **Tom's history:** none yet

## Tron and vector grids
- **Aliases:** the Grid, light-cycle look, vector wireframe; overlaps with synthwave and outrun grids
- **Traits:** type: wide, thin geometric sans in caps (Michroma or Exo 2 on Google Fonts); colour: black ground,
  one or two light colours (Legacy's blue, teal and white; Ares's red, black and grey), white hot cores on lines;
  layout: perspective floor grid running to a horizon, wireframe objects, few elements in a lot of black; texture:
  glow around every edge, no surfaces, only light; shape: straight lines and right angles, circuits, hexes, discs
- **Motion:** light travels. Lines draw at constant speed (linear easing) the way a light cycle leaves a wall;
  the grid scrolls toward the viewer; edges pulse gently; on exit, shapes "derez" into squares and fall apart.
  Speeds are steady, not bouncy.
- **Mechanism:** the inside of the computer as a clean, lit space. It signals digital purity, speed and the
  1980s idea of cyberspace.
- **Fits:** show (music, events, game and film launches, a single hero), loading and transition moments; low
  density · **Fails:** body text and forms; everyday operate surfaces; anything that needs warmth
- **RTL:** works. Grids and lines are direction neutral; mirror any travel direction that implies reading order.
- **Risks:** glow on thin lines blurs text; contrast is fine for lines but poor for small coloured type on black.
  **cliché today:** medium. The pink-sunset synthwave grid is high cliché; a true single-colour Tron grid is less
  common.
- **References** (checked 2026-12-09): [Tron (franchise), Wikipedia](https://en.wikipedia.org/wiki/Tron_(franchise)):
  the three films, Syd Mead's light cycles, the Grid's colour schemes, "deresolution"; [TRON: Legacy,
  GMUNK](https://gmunk.com/TRON-Legacy): the "holographic" graphics GMUNK's team made at Digital Domain, line-work
  titles that grow into a city wireframe, the Disc Game scoreboard
- **Feels like:** mood 3 · temperature 1 · energy 5 · make 3 · price 4 · voice 6 · hand 1 · novelty 2 · risk 4 · age 5
- **Tom's history:** none yet (nightwing-ph.com's light tracing a card border is a near neighbour, but that site is
  neon signage)

## 1950s retro-futurism
- **Aliases:** atomic age, Googie, Populuxe, raygun gothic, atompunk, Jetsons look
- **Traits:** type: jaunty upright scripts and geometric sans (Futura, or Jost on Google Fonts), novelty display
  faces with swooshes (Atomic Age on Google Fonts); colour: turquoise, coral, mustard, cream and chrome; layout:
  free-floating objects, diagonal and swooping lines, boomerang-shaped panels; texture: chrome highlights, starry
  skies, flat print colour; shape: boomerangs, starbursts, atoms with orbit rings, flying saucers, tail fins,
  parabolas
- **Motion:** cartoon physics. Objects swing in on springs with overshoot (300-500 ms); starbursts twinkle with a
  quick scale pulse; electrons orbit a nucleus on a loop; things leave speed lines; squash and stretch on landing.
- **Mechanism:** the cheerful future the postwar American consumer was promised: jets, atoms, appliances. It
  signals optimism and fun, with a knowing wink because we know how that future turned out.
- **Fits:** show (diners, drinks, retro products, games, events, kids' and family products), playful explain
  pieces; low to medium density · **Fails:** serious or technical products; dense operate surfaces; anything that
  must look current
- **RTL:** works with care. Swooshes and diagonals carry a direction, so mirror them. Hebrew has no matching script
  faces from this period; Rubik (Google Fonts) gives a friendly rounded sans to pair with the shapes.
- **Risks:** low contrast on pastel turquoise and cream; the nostalgia is American and white-suburban by default,
  so watch who the illustrated people are. **cliché today:** low to medium. Kept alive by Fallout; rare in SaaS.
- **References** (checked 2026-12-09): [Retrofuturism, Wikipedia](https://en.wikipedia.org/wiki/Retrofuturism):
  the movement, raygun gothic, atompunk, Populuxe and recent 1950s-set works such as Fallout; [Googie architecture,
  Wikipedia](https://en.wikipedia.org/wiki/Googie_architecture): the boomerangs, starbursts and atomic motifs, the
  LAX Theme Building and the Las Vegas sign
- **Feels like:** mood 6 · temperature 6 · energy 5 · make 5 · price 3 · voice 5 · hand 4 · novelty 4 · risk 3 · age 4
- **Tom's history:** none yet

## Game HUD and RPG inventory
- **Aliases:** game UI, loot screen, inventory grid, skill tree, character sheet, diegetic UI
- **Traits:** type: depends on genre (a carved serif for fantasy, a squared sans for sci-fi; Cinzel is the overused
  fantasy pick), always with large clear numbers; colour: a dark translucent panel over the game, plus a strict
  rarity scale (grey, white, green, blue, purple, orange) that players read instantly; layout: health and resource
  bars in corners, minimap top corner, inventory as a grid of square slots with icons, tooltips that compare stats;
  texture: per genre: parchment and metal frames, or clean glass; shape: square slots, radial menus, hexes, nodes
  joined by lines in skill trees
- **Motion:** feedback first. A damage bar drops at once and a pale "ghost" chunk lingers 300-500 ms before
  draining; numbers pop up and float away; loot glows in its rarity colour; items snap into grid cells; tooltips
  appear in under 100 ms; a level-up gets one big flourish.
- **Mechanism:** games have taught millions of people to read dense stats, rarity colours and progress bars at a
  glance. It signals progress, reward and mastery.
- **Fits:** operate (collections, achievements, loadouts, comparison tools, gamified learning), show (game and
  esports sites); young and gamer audiences; high density · **Fails:** serious or regulated products where
  gamification feels manipulative; people who don't play games
- **RTL:** works with care. Mirror the bars and panel positions; grids and radial menus are direction neutral;
  a fantasy serif needs a Hebrew partner (Frank Ruhl Libre on Google Fonts is one option).
- **Risks:** rarity colours lean on hue alone, so add a border pattern or label; small text on translucent panels;
  reward loops can tip into dark patterns. **cliché today:** medium inside gaming, low outside it.
- **References** (checked 2026-12-09): [Interface In Game](https://interfaceingame.com/): a library of game UI
  screenshots filed by element (inventory, skill tree, map, store, dialogue); [Diablo IV, Interface In
  Game](https://interfaceingame.com/games/diablo-iv/): 19 inventory screens and the skill tree of a classic loot
  RPG; [HUD (video games), Wikipedia](https://en.wikipedia.org/wiki/HUD_(video_games)): health bars, minimaps,
  diegetic HUDs (Dead Space's health on the suit's spine) and the trend toward minimal, contextual HUDs
- **Feels like:** mood 5 · temperature 3 · energy 6 · make 3 · price 2 · voice 6 · hand 2 · novelty 2 · risk 3 · age 6
- **Tom's history:** none yet

## Military tactical displays
- **Aliases:** C2 (command and control) UI, tactical map, glass cockpit, radar scope, common operating picture
- **Traits:** type: a cockpit-legible sans (B612 on Google Fonts), condensed caps for labels, mono for coordinates
  and times; colour: dark map ground, standard affiliation colours (APP-6: blue friend, red hostile, green neutral,
  yellow unknown), green or white symbology; layout: a map or scope fills the screen, layers toggled from a side
  rail, a track list and a detail panel; texture: none, or a dim topographic map; shape: standard frames
  (rectangle, diamond, square, quatrefoil), range rings, bearing lines, grid references
- **Motion:** sparse and meaningful. A radar sweep turns on a 2-4 s period; tracks move in discrete updates, not
  smooth tweens; a new or hostile track blinks until acknowledged; map pan and zoom are smooth, data is stepwise.
  No decorative motion at all.
- **Mechanism:** a shared picture where every symbol follows a standard and a wrong reading has a cost. It signals
  seriousness and control.
- **Fits:** operate (defense, emergency services, maritime, aviation, fleet and drone tools); expert users; high
  density · **Fails:** consumer products, marketing for anything non-military, any context where targeting
  graphics around people would alarm
- **RTL:** works. Maps and symbols don't mirror; mirror the side rails and tables only.
- **Risks:** colour-coded affiliation needs the frame shapes as the second cue (the standard already does this);
  small text on maps. Cultural: in Israel and other places with conscription or recent war, military UI is not a
  neutral costume, so borrow it only for real operational products; stencil army type and camouflage are a cliché
  to avoid. **cliché today:** low as a web look; medium among defense-tech startups.
- **References** (checked 2026-12-09): [NATO Joint Military Symbology,
  Wikipedia](https://en.wikipedia.org/wiki/NATO_Joint_Military_Symbology): APP-6 and MIL-STD-2525, the frame shapes
  and colours for friend, hostile, neutral and unknown; [Glass cockpit,
  Wikipedia](https://en.wikipedia.org/wiki/Glass_cockpit): primary flight and multi-function displays replacing
  dials; [Head-up display, Wikipedia](https://en.wikipedia.org/wiki/Head-up_display): collimated green symbology
  and the flight path vector
- **Feels like:** mood 1 · temperature 1 · energy 3 · make 2 · price 4 · voice 4 · hand 1 · novelty 3 · risk 5 · age 2
- **Tom's history:** none yet

## Holographic UI
- **Aliases:** projected interface, hologram, volumetric UI, Minority Report UI, gestural UI
- **Traits:** type: light, thin sans at large sizes (Exo 2 or Saira on Google Fonts at weights 200-300); colour:
  one light hue (cyan, ice blue, warm orange) added on top of a dark scene, lighter where layers overlap; layout:
  floating panels at several depths, a globe or model in the middle, content arranged around the user; texture:
  additive light, scan lines, slight flicker, particles, no solid backgrounds; shape: rings, globes, wireframe
  models, thin frames
- **Motion:** materialises. Panels fade up with a short flicker and a scan beam passing through (200-400 ms);
  models and globes turn slowly (one turn in 20-60 s); panels drift with slight parallax as the pointer or head
  moves; gestures throw and pinch objects with momentum.
- **Mechanism:** information with no device: the future where data hangs in the air and the body is the input.
  It signals wonder and frictionless control.
- **Fits:** show (spatial computing, 3D and mapping products, film and game marketing), demos and hero moments;
  low density · **Fails:** reading, forms, anything people use for hours; bright environments
- **RTL:** works with care. Spatial layouts mirror easily; thin light Hebrew weights get fragile, so stay at
  regular weight for Hebrew text.
- **Risks:** thin light text on busy backgrounds fails contrast; flicker and parallax need a reduced-motion version;
  3D scenes are heavy on mobile. **cliché today:** medium. Blends into glassmorphism and spatial-computing
  marketing.
- **References** (checked 2026-12-09): [Minority Report (film),
  Wikipedia](https://en.wikipedia.org/wiki/Minority_Report_(film)): John Underkoffler's gestural interface, asked
  for by Spielberg to be "like conducting an orchestra"; [Behind the scenes of Ghost in the Shell, Adobe
  Blog](https://blog.adobe.com/en/publish/2017/09/19/behind-the-scenes-of-ghost-in-the-shell): Territory Studio's
  "hologlobes", personal holographic computers for a film with no flat screens; [TRON: Legacy,
  GMUNK](https://gmunk.com/TRON-Legacy): twelve minutes of holographic content, from data rings to a globe overrun
  by virus linework
- **Feels like:** mood 3 · temperature 2 · energy 4 · make 4 · price 5 · voice 4 · hand 1 · novelty 3 · risk 3 · age 4
- **Tom's history:** none yet

## Retro corporate (Severance-style)
- **Aliases:** Lumon look, corporate modernism, office uncanny, mid-century corporate
- **Traits:** type: an extended squared sans for the brand (Lumon uses Manifold Extended; Archivo at its wide width
  axis on Google Fonts plays a similar role), a clean grotesk for documents (Forma DJR, Helvetica), Optima on the
  handbooks; colour: off-white walls, green carpet, teal and blue-black screens, wood and beige hardware; layout:
  big empty space, perfect symmetry, one small object in a large field, forms and checklists; texture: CRT screens
  in boxy beige terminals, printed manuals, laminate; shape: rounded squares, long corridors, rigid grids
- **Motion:** slow and deliberate. Cuts or long fades (400-800 ms, ease-in-out); on the MDR screen numbers bob gently
  and swell when the cursor nears them; a progress percentage ticks up toward 100%; reward moments are small and
  strangely formal. Nothing bounces.
- **Mechanism:** the calm of a well-run company turned slightly wrong. It signals order and loyalty, with an edge of
  satire that knowing audiences read at once.
- **Fits:** show (brands with a dry sense of humour, HR and workplace tools that can laugh at themselves, editorial
  and culture pieces), explain (onboarding and handbooks); medium density · **Fails:** products that need warmth
  without irony; earnest enterprise software, where the joke reads as a confession
- **RTL:** works. Symmetric layouts and forms mirror cleanly; pair the extended Latin brand face with a wide Hebrew
  sans.
- **Risks:** low-contrast teal-on-navy screens; the reference is so specific it can feel like fan art.
  **cliché today:** medium. It rose sharply with the show's second season and is now a recognisable meme look.
- **References** (checked 2026-12-09): [Severance (TV series), Fonts In
  Use](https://www.fontsinuse.com/uses/47788/severance-tv-series): Manifold Extended CF on the Lumon logo and signs,
  Forma DJR on checklists, Optima on the Compliance Handbook spines; [Building the uncanny corporate modernism of
  Severance, Metropolis](https://www.metropolismag.com/viewpoints/building-the-uncanny-corporate-modernism-of-severance/):
  Jeremy Hindle's sets drawing on Saarinen's John Deere HQ and Bell Labs; [Severance UI design,
  HUDS+GUIS](https://www.hudsandguis.com/home/2022/severance): GIFs of the Macrodata Refinement screens
- **Feels like:** mood 3 · temperature 3 · energy 2 · make 6 · price 5 · voice 3 · hand 1 · novelty 5 · risk 4 · age 3
- **Tom's history:** none yet

## Soviet space-age
- **Aliases:** Soviet cosmic, kosmos graphics, Soyuz instrument look
- **Traits:** type: bold Cyrillic display lettering on posters and magazine covers, condensed sans on instrument
  labels (PT Sans and PT Mono on Google Fonts have Cyrillic); colour: deep blues and blacks of space with red,
  orange and cream, or the grey-green and cream of Soyuz panels; layout: strong diagonals, rockets and trajectories
  rising across the frame, heroic scale; texture: flat magazine printing, slight misregistration, paper grain;
  shape: arcs and orbits, stars, rockets, the mechanical globe and dials of instruments like the Globus
- **Motion:** upward and along a curve. Elements rise on a 30-45° diagonal (400-600 ms, ease-out); trajectory arcs
  draw themselves; a mechanical globe turns at a steady rate; dials step with a small mechanical settle; two-colour
  reveals with a hint of misregistration.
- **Mechanism:** state-sponsored optimism about science, drawn for popular magazines. It signals adventure,
  engineering pride and a future that hasn't been sold to you.
- **Fits:** show (science, education, space and engineering brands, museums, events), explain (science
  storytelling); low to medium density · **Fails:** operate surfaces; anything where political associations would
  hurt the brand
- **RTL:** works with care. Diagonals point "forward", so mirror them for Hebrew. Cyrillic is part of the look; next
  to Hebrew it becomes a third script, so use it for small labels only or drop it.
- **Risks:** red-on-blue contrast; cultural: this is state propaganda imagery. For many Ukrainian, Baltic, Polish
  and other users Soviet symbols are painful. Borrow the cosmic optimism and the print craft, not the hammer and
  sickle, CCCP lettering or fake Cyrillic (Я for R), which reads as mockery to Russian readers. **cliché today:**
  low.
- **References** (checked 2026-12-09): [All you need to know about Soviet Space Graphics,
  Phaidon](https://www.phaidon.com/blogs/phaidon-archive/all-you-need-to-know-about-soviet-space-graphics): the
  Moscow Design Museum's collection of popular-science magazine art, 1950s-70s, moon bases and photon rockets;
  [Inside the Globus INK, Ken
  Shirriff](https://www.righto.com/2023/01/inside-globus-ink-mechanical-navigation.html): the Soyuz mechanical
  navigation globe, its dials, knobs and Cyrillic labels, photographed in detail
- **Feels like:** mood 4 · temperature 5 · energy 5 · make 5 · price 3 · voice 6 · hand 4 · novelty 6 · risk 5 · age 3
- **Tom's history:** none yet

## Production tools as a look
- **Aliases:** NLE timeline, video editor UI, DAW look, broadcast graphics, player-bar page
- **Traits:** type: small UI sans with tabular numerals, mono timecode (HH:MM:SS:FF); broadcast adds a condensed
  bold sans for lower thirds (Barlow Condensed on Google Fonts); colour: dark grey panels (not black), coloured
  clips and markers, a red or white playhead, green-yellow-red level meters; layout: viewer on top, horizontal
  tracks below, a time ruler, panels docked around the edges; a DAW adds a grid of clip slots and mixer strips;
  texture: waveforms and thumbnails inside clips, otherwise flat; shape: rounded clip blocks, markers, keyframe
  diamonds, faders
- **Motion:** time-based. The playhead moves at constant speed; scrubbing follows the pointer exactly; clips snap
  magnetically to edges and the playhead; meters jump up instantly and fall back over 300 ms or more, with a peak
  hold of 1-2 s; timecode counts at the frame rate. A lower third wipes in on a lead bar, then text, 300-500 ms,
  and leaves in reverse.
- **Mechanism:** the page becomes something you play and scrub, so it signals control over time and the feel of a
  professional's tool. Creators recognise it at once.
- **Fits:** show (video, audio, creator and media products, product tours told as a sequence), explain
  (step-through stories, changelogs as chapters), operate (real editors); creative audiences; medium to high
  density · **Fails:** pages with no sequence to play; audiences who have never used an editor
- **RTL:** works with care. Mirror the docked panels and lists, but keep time running left to right on timelines
  and player bars, as media software conventionally does, and say so in the design notes.
- **Risks:** small dark-grey UI type often fails contrast; scrubbable video needs captions, keyboard control and a
  still fallback; video weight on mobile. **cliché today:** low to medium. Common in creator-tool marketing; a whole
  page as a player is still unusual.
- **References** (checked 2026-12-09): [nobodyknowsmyapp.com](https://nobodyknowsmyapp.com/): a marketing page
  that plays as a video with a player bar, timecode and five chapters, plus an editor with a time ruler and scene
  blocks; [DaVinci Resolve Edit page, Blackmagic
  Design](https://www.blackmagicdesign.com/products/davinciresolve/edit): stacked timelines, track headers, curve
  editor under clips, colour-coded markers; [Session View, Ableton Live
  manual](https://www.ableton.com/en/manual/session-view/): the DAW grid of tracks, clip slots and scenes;
  [Lower third, Wikipedia](https://en.wikipedia.org/wiki/Lower_third): the broadcast caption graphic
- **Feels like:** mood 2 · temperature 3 · energy 4 · make 3 · price 4 · voice 3 · hand 1 · novelty 4 · risk 3 · age 3
- **Tom's history:** nobodyknowsmyapp.com: the whole page is a scrubbable video with a player bar, chapters and a
  timecode (NLE timeline as a look)

## Trading terminal (added)
- **Aliases:** Bloomberg look, amber terminal, market data screen
- **Traits:** type: one monospace or narrow bitmap-like face at one small size, caps for function codes; colour:
  black ground, amber and orange text, white for values, green up and red down, yellow highlights; layout: many
  dense tiled panels, tables edge to edge, a command line at the top, function keys; texture: none; shape:
  rectangles only, no rounding, no icons
- **Motion:** values flash on each tick (a green or red background that fades over 150-300 ms); tickers scroll;
  screens change instantly on a typed command, with no transitions.
- **Mechanism:** maximum information for experts who type fast, and a status symbol: mastering the hard screen
  proves you belong. It signals money, speed and insider knowledge.
- **Fits:** operate (finance, data, analytics and power-user tools), show (a fintech or data product that wants
  to look expert); expert users; very high density · **Fails:** novices, consumer finance that must feel safe and
  simple, anything on a phone
- **RTL:** works with care. Mirror panels and table column order; numbers, tickers and codes stay LTR inside RTL
  tables.
- **Risks:** amber on black and red/green alone fail many users; very small type. **cliché today:** low to
  medium; "Bloomberg for X" pitches borrow it.
- **References** (checked 2026-12-09): [The impossible Bloomberg makeover, UX
  Magazine](https://uxmag.com/articles/the-impossible-bloomberg-makeover): the black and amber screen, its density,
  and why users take pride in a hard interface; [Bloomberg Terminal,
  Wikipedia](https://en.wikipedia.org/wiki/Bloomberg_Terminal): the black interface and the coloured keyboard (red
  Cancel, green GO, yellow hotkeys); [Core77 on trading interfaces](https://www.core77.com/posts/24893/moneymaking-multi-monitor-mayhem-and-why-some-prefer-interface-design-that-sucks-24893):
  the look as a prestige marker, and finance readers arguing for speed over beauty
- **Feels like:** mood 1 · temperature 1 · energy 4 · make 2 · price 6 · voice 5 · hand 1 · novelty 4 · risk 4 · age 1
- **Tom's history:** none yet
