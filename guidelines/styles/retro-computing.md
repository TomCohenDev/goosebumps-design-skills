# Retro computing

Styles taken from the screens, printers and early web pages of roughly 1975 to 2005: terminals, home computers,
consoles, desktop operating systems and the first websites. They share hard technical limits shown on purpose: a
fixed character grid, a small palette, visible pixels or dots, bevels drawn one pixel at a time. They signal
competence with machines, nostalgia, and "made by people who know how this works underneath".

**Often the obvious answer for:** developer tools, CLIs and AI coding agents (green or white monospace on black, a
blinking cursor), indie games and game studios (pixel art, Press Start 2P), crypto and "fun" portfolio sites (a
Windows 95 desktop), and any brief that says "hacker", "nostalgic" or "for nerds". The default is a generic
terminal hero or a pixel font slapped on a modern layout. Name the actual machine, its grid and its palette, and
keep its limits all the way through, or choose another family.

## Terminal and CLI
- **Aliases:** command-line look, TUI (text user interface), hacker terminal, monospace UI
- **Traits:** type: one monospace face for everything, one size plus bold, 80 columns as the measure; JetBrains Mono
  or Space Mono on Google Fonts for a modern take, VT323 for a vintage one (built from the DEC VT320 terminal's
  glyphs); colour: near-black ground with light grey text and the 16 ANSI colours used as signals (green ok, red
  error, yellow warn, cyan links), or one phosphor colour; layout: a character grid where every width is a count
  of columns, a prompt (`$`, `>`), left-aligned output, panes split by box-drawing lines; texture: none, or a faint
  glow; shape: square, corners drawn with `┌ ┐ └ ┘` or `+`
- **Motion:** text types out at a steady rate (30-60 characters per second for "typed" text, a whole line at once
  for output); a block cursor blinks on a hard step at about 500 ms with no fade; spinners cycle braille or
  `| / - \` frames every 80-100 ms; content scrolls up one line at a time. No easing, no overshoot: everything
  moves in whole cells.
- **Mechanism:** the terminal is where experts work, so the look borrows their competence and promises speed,
  keyboard control and no fluff. The fixed grid makes alignment and tables free.
- **Fits:** show (developer tools, AI agents, infra), explain (docs, changelogs, install guides), operate (logs,
  consoles, admin tools); technical audiences; high density · **Fails:** consumer, family, health, anything
  emotional or premium-physical; long-form reading in a single monospace size tires people
- **RTL:** works with care. Real terminals handle bidi badly; a web imitation can set `dir="rtl"`, but the prompt,
  cursor and box lines must flip, and code stays LTR inside RTL text. Choose a Hebrew monospace on purpose (few
  exist), or mix a Hebrew sans for prose with Latin monospace for commands.
- **Risks:** low-contrast greys and dim ANSI blue on black fail contrast; long typed-out reveals delay reading and
  must be skippable and off under `prefers-reduced-motion`; screen readers read decorative box characters aloud
  unless hidden. **Cliché today:** high. Developer tools, AI agent launches and "for hackers" startups all lead with
  a black terminal hero and a blinking cursor; IBM Plex Mono is part of the AI-default cluster.
- **References** (checked 2026-12-09): [VT100 (Wikipedia)](https://en.wikipedia.org/wiki/VT100): the DEC terminal
  behind the 80x24 grid and ANSI escape codes; [Charm](https://charm.land/): a company building terminal apps with
  a colourful, deliberate TUI style; [Bubble Tea](https://github.com/charmbracelet/bubbletea): Charm's TUI
  framework, see its demo GIFs of lists, spinners and panes;
  [Text-based user interface (Wikipedia)](https://en.wikipedia.org/wiki/Text-based_user_interface): history and
  examples of full-screen text UIs
- **Feels like:** mood 2 · temperature 2 · energy 3 · make 3 · price 3 · voice 4 · hand 1 · novelty 2 · risk 3 · age 3
- **Tom's history:** the nykma product uses a terminal look.

## ASCII and ANSI art
- **Aliases:** textmode art, BBS art, CP437 art, block art, ASCII shading
- **Traits:** type: an IBM PC text-mode bitmap font (the VGA 8x16 face; free webfont versions at int10h.org) or any
  monospace; colour: plain ASCII is one colour; ANSI uses the 16-colour DOS palette (black, the dark
  red/green/brown/blue/magenta/cyan/grey set and their bright twins) on black; layout: an 80-column canvas, big
  logo lettering built from characters, the group or product name as a header "piece"; texture: shading with the
  code page 437 blocks `░ ▒ ▓ █` and half-blocks, or a density ramp of characters (`.:-=+*#%@`); shape: everything
  a cell, curves made from stepped characters, box-drawing frames
- **Motion:** ANSI art reached people over modems, so it draws in from the top, line by line, as if at 2400-14400
  baud; a web version reveals rows in hard steps, 10-30 ms per row. ASCII animation runs at 10-15 fps with no
  in-between frames. Hover can swap a character set (`░` to `▓`) instead of fading.
- **Mechanism:** an image made of text shows patience and constraint; it reads as underground craft from the BBS
  scene, and every "pixel" is a character you could copy.
- **Fits:** show (launches, event pages, game and music releases, dev tools with personality), explain (READMEs,
  CLI banners); hobbyist and technical audiences; works as one hero piece, not as body content · **Fails:** anything
  that needs photography, product detail, accessibility-critical flows, small mobile widths (80 columns don't fit
  without scaling the type below legibility)
- **RTL:** works with care. Block shading and box lines don't care about direction, but code page 437 has no Hebrew;
  DOS in Israel used code page 862 for Hebrew letters. Hebrew lettering built from characters must be drawn by
  hand and shown as an image or `<pre>` with an explicit `dir`.
- **Risks:** a screen reader reads every character, so wrap art in `role="img"` with an `aria-label`; it breaks if
  the font falls back or the line wraps; contrast of dark ANSI colours on black is poor. **Cliché today:**
  medium-high. ASCII-shaded heroes and dithered text animations are common on AI and dev-tool sites in 2024-2026.
- **References** (checked 2026-12-09): [16colo.rs](https://16colo.rs/): archive of ANSI and ASCII art packs from
  the early 1990s on, browse by group and year; [ANSI art (Wikipedia)](https://en.wikipedia.org/wiki/ANSI_art):
  code page 437, the 16-colour palette, BBS art groups like ACiD and iCE;
  [The Oldschool PC Font Resource](https://int10h.org/oldschool-pc-fonts/): free text-mode fonts as webfonts;
  [Code page 437 (Wikipedia)](https://en.wikipedia.org/wiki/Code_page_437): the full table of block and
  box-drawing characters
- **Feels like:** mood 4 · temperature 3 · energy 4 · make 6 · price 2 · voice 5 · hand 3 · novelty 5 · risk 5 · age 4
- **Tom's history:** none yet

## Teletext and Ceefax
- **Aliases:** Ceefax, Oracle, Videotext, Teksti-TV, Prestel/viewdata look, teletext mosaic
- **Traits:** type: one blocky sans bitmap at a fixed size, double-height for headlines; colour: exactly eight,
  black, red, green, yellow, blue, magenta, cyan, white, at full saturation, on black or on solid colour bands;
  layout: a 40 x 24 character grid, a header row with page number, service name, date and clock, a big coloured
  title band, numbered index lines ("Weather 400"), and four coloured Fastext links in the bottom row; texture:
  chunky "sixel" mosaics, each character cell split into 2 x 3 blocks, for logos, maps and pictures; shape: hard
  rectangles, stair-stepped diagonals
- **Motion:** the page counter in the header ticks through numbers while it "searches"; a page lands all at once
  or rows fill top to bottom in a quick sweep; the flash attribute blinks text at about 1 Hz; subpages rotate on a
  timer (1/3, 2/3) every 15-30 s; reveal/conceal swaps hidden answers in instantly. No easing anywhere.
- **Mechanism:** broadcast information squeezed into a tiny grid with eight colours reads as public, fast and
  factual, and to people who grew up with it, warm and domestic. Page numbers make navigation a game.
- **Fits:** show (event pages, music, sport, broadcasters, playful news products), explain (indexes, schedules,
  scores), operate (status and live-score boards); UK and northern European nostalgia is strong; medium density ·
  **Fails:** premium, calm or photographic brands; long text; audiences outside Europe, who may not recognise it
- **RTL:** works with care. Teletext decoders shipped national character sets, including a Hebrew one (the SAA5056
  chip). Mosaic graphics are direction-neutral; the header and the index (number then title) need mirroring.
- **Risks:** pure red, blue and magenta on black fail contrast for small text, so keep body text white, yellow,
  cyan or green; flashing must stay under three flashes a second and respect reduced motion; a fixed 40-column grid
  needs a plan for phones (scale the whole page as one block). **Cliché today:** low. It shows up in occasional
  art and music projects, rarely in products.
- **References** (checked 2026-12-09): [Teletext (Wikipedia)](https://en.wikipedia.org/wiki/Teletext): the 40 x 24
  grid, eight colours, 2 x 3 mosaic characters, national decoder chips;
  [Ceefax (Wikipedia)](https://en.wikipedia.org/wiki/Ceefax): the BBC service, 1974-2012;
  [Yle Teksti-TV](https://yle.fi/tekstitv): Finland's teletext, still live on the web with page numbers and index;
  [edit.tf](https://edit.tf/): a browser teletext editor, good for prototyping a page in the real grid;
  [Teletext Art](https://teletextart.co.uk/): the teletext art community, exhibitions and archives
- **Feels like:** mood 5 · temperature 5 · energy 5 · make 4 · price 2 · voice 6 · hand 2 · novelty 6 · risk 4 · age 3
- **Tom's history:** none yet

## CRT and scanlines
- **Aliases:** phosphor screen, green screen, amber monitor, CRT shader, retro monitor
- **Traits:** type: a raster terminal face, VT323 or Workbench / Sixtyfour on Google Fonts (both have a scanline
  look; Workbench and Sixtyfour have real Scanlines and Bleed axes); colour: one phosphor colour on near-black
  (green P1 around `#33FF66`, amber around `#FFB000`, or paper-white), or saturated RGB through a shadow mask;
  layout: content inside a curved, vignetted screen, sometimes with a bezel; texture: dark horizontal lines every
  2-3 px at 20-40% opacity, glow and bloom around bright text, slight barrel distortion, RGB fringing at edges,
  noise; shape: rounded screen corners, a convex glass edge
- **Motion:** power-on as a thin bright line that opens to full height in 200-400 ms; power-off as the picture
  collapsing to a line then a dot; a slow rolling bright band drifting down every few seconds; tiny flicker
  (1-3% brightness) and phosphor persistence, so moving text leaves a 100-200 ms trail. Keep all of it subtle.
- **Mechanism:** the glow and lines say "a real machine is drawing this" and add warmth and physicality to flat
  type. It suggests sci-fi control rooms and arcades.
- **Fits:** show (game launches, music, sci-fi themes, a single hero or modal), native (games, emulators); youthful
  and nostalgic audiences; low density · **Fails:** dashboards and reading, where the lines and blur cost
  legibility; trustworthy or medical products; anything used for hours
- **RTL:** works. The effect is a filter over any script; pick a Hebrew face that holds up under blur and lines.
- **Risks:** flicker and rolling bars can trigger photosensitive or vestibular problems, so keep them off under
  `prefers-reduced-motion` and never flash more than three times a second; full-screen filters (SVG filters,
  `backdrop-filter`, WebGL shaders) cost battery and frame rate; scanlines lower contrast. **Cliché today:**
  medium-high. A scanline overlay is a common shortcut on synthwave, portfolio and AI-made "retro" pages.
- **References** (checked 2026-12-09): [Monochrome monitor (Wikipedia)](https://en.wikipedia.org/wiki/Monochrome_monitor):
  green P1 and amber phosphor screens; [Raster CRT Typography (According to DEC)](https://www.masswerk.at/nowgobang/2019/dec-crt-typography):
  Norbert Landsteiner on how VT100 and VT220 glyphs actually looked on the tube;
  [cool-retro-term](https://github.com/Swordfish90/cool-retro-term): a terminal emulator with amber, green and DOS
  CRT presets, a good look reference; [libretro glsl-shaders](https://github.com/libretro/glsl-shaders): the `crt`
  and `scanlines` folders hold the shaders emulator users tune
- **Feels like:** mood 4 · temperature 5 · energy 4 · make 4 · price 3 · voice 5 · hand 3 · novelty 3 · risk 4 · age 4
- **Tom's history:** none yet

## Windows 95/98
- **Aliases:** Win9x, Windows classic theme, 98 look, vaporwave desktop (when used ironically)
- **Traits:** type: MS Sans Serif at 8 pt (Tahoma later), bold for title bars; there is no close Google Fonts match,
  so use a pixel-hinted system sans or a recreated bitmap face; colour: button face grey `#C0C0C0`, shadow `#808080`,
  white highlights, black outer shadow, navy title bar `#000080` (Windows 98 adds a navy-to-blue gradient), teal
  desktop `#008080`; layout: overlapping windows, a bottom taskbar with a Start button and a clock, menus, toolbars,
  status bars, tree views, tabs, dialogs with OK/Cancel at bottom right; texture: none, pure flat fills; shape: 2 px
  bevels (raised for buttons, sunken for fields), square corners, a dotted focus rectangle inside the button
- **Motion:** nearly none. Windows appear instantly; a dragged window moves as an outline; minimise shows a short
  outline "zoom" to the taskbar (about 200 ms); Windows 98 menus slide or fade open in about 100-150 ms; progress
  bars fill in discrete blocks; the cursor turns to an hourglass. Buttons press by swapping the bevel, 0 ms.
- **Mechanism:** the most familiar computer interface of the 1990s reads as honest, functional and a bit funny
  now; the bevels make every control obviously clickable.
- **Fits:** show (playful portfolios, games, music, events, a nostalgic campaign), operate (utility tools where
  ugly-useful is the joke); millennial audiences; medium-high density · **Fails:** premium, serious finance or
  health, anything that must look current; touch screens (8 pt type and 23 px buttons are too small)
- **RTL:** works with care. Later Hebrew editions of Windows mirrored the whole frame (title buttons on the left,
  Start on the right); do that, and check that bevel light still comes from the top-left.
- **Risks:** black on `#C0C0C0` passes contrast, but grey embossed disabled text and white-on-teal labels need
  checking; tiny hit areas; the look is so recognisable that it becomes a costume. **Cliché today:** medium. 98.css
  and "OS-as-portfolio" sites made the Windows desktop a common gag.
- **References** (checked 2026-12-09): [98.css](https://jdan.github.io/98.css/): a CSS kit with raised and sunken
  bevels, title bars and a 75 x 23 px button; [98.js.org](https://98.js.org/): a working Windows 98 desktop in the
  browser; [Windows 95 (Wikipedia)](https://en.wikipedia.org/wiki/Windows_95): the Start menu, taskbar and Explorer
  introduced in 1995; [GUIdebook](https://guidebookgallery.org/): a gallery of GUI screenshots across Windows,
  Mac OS and others
- **Feels like:** mood 5 · temperature 3 · energy 3 · make 2 · price 1 · voice 4 · hand 1 · novelty 3 · risk 3 · age 4
- **Tom's history:** none yet

## Classic Mac OS (System 1-7)
- **Aliases:** System 6 look, 1-bit Mac, Susan Kare Mac, Macintosh Finder; Platinum (Mac OS 8-9) is the grey 3D
  sequel
- **Traits:** type: Chicago 12 for menus and titles, Geneva 9 for labels, Monaco for code (no Google Fonts
  equivalents; recreations exist, system.css uses some); colour: 1-bit black and white, the desktop a 50% grey
  dither pattern, System 7 adding light greys and a few colours; layout: a menu bar along the top with the Apple
  menu, overlapping windows with horizontal-striped title bars, close box at left, zoom and grow boxes, icons on the
  desktop with the trash bottom right, alert boxes with a thick-outlined default button; texture: dither patterns;
  shape: rounded screen corners, round-rect buttons, 1 px lines, drop shadow of 1 px under windows and menus,
  32 x 32 pixel icons
- **Motion:** windows open with "zoom rects", a series of outline rectangles growing from the icon in about
  150-250 ms; selections use marching ants; menu items flash (blink two or three times) on choice; the cursor
  becomes a wristwatch while busy. Movement is outline-only and stepped, never smooth fades.
- **Mechanism:** the friendly first mass GUI, drawn by hand pixel by pixel, reads as clever, kind and handmade
  within a hard limit. Black and white feels calm and bookish.
- **Fits:** show (portfolios, writing and creative tools, playful product pages), explain (illustrated docs),
  native (small utilities); designers and Mac nostalgics; medium density · **Fails:** colour-led brands, photography,
  enterprise dashboards; anything that must look new
- **RTL:** works with care. The 1-bit chrome is direction-neutral; mirror the window controls and menu bar, and
  pair a pixel-hinted Hebrew face since the classic fonts have no Hebrew.
- **Risks:** dither patterns under text hurt legibility; 9 pt type is too small on modern screens unless scaled
  as whole pixels; Apple's own icons and the Apple logo are not free to reuse. **Cliché today:** medium. system.css
  and "Mac desktop" portfolios are common in designer circles.
- **References** (checked 2026-12-09): [Infinite Mac](https://infinitemac.org/): run System 1 to 7.5 in the
  browser and click through the real thing; [system.css](https://sakofchit.github.io/system.css/): CSS kit based
  on System 6, with Chicago 12 title bars; [Kare Prints](https://kareprints.com/): Susan Kare's own prints of her
  icon work; [Susan Kare (Wikipedia)](https://en.wikipedia.org/wiki/Susan_Kare): the designer of the original Mac
  icons and fonts
- **Feels like:** mood 4 · temperature 4 · energy 2 · make 5 · price 4 · voice 3 · hand 2 · novelty 4 · risk 2 · age 3
- **Tom's history:** none yet

## Mac OS X Aqua
- **Aliases:** Aqua, lickable UI, gel buttons, Cheetah to Tiger look, Web 2.0 gloss (its web cousin)
- **Traits:** type: Lucida Grande 13 (not on Google Fonts; a clean humanist sans in `system-ui` is the nearest
  honest substitute); colour: white and light-grey pinstriped windows, "Aqua blue" gel buttons and scroll
  thumbs, red, yellow and green window buttons, graphite as the alternative; layout: a translucent menu bar,
  sheets that drop from the title bar, a Dock along the bottom, large photo-real 128 px icons; texture: pinstripes,
  brushed metal on some apps, glossy highlights on the top half of every control, soft drop shadows under windows;
  shape: pill buttons, round traffic-light buttons, rounded window tops
- **Motion:** liquid and showy. The default button pulses slowly (about 1 s cycle); windows minimise with the
  Genie effect, bending into the Dock in about 500 ms; Dock icons magnify under the cursor and bounce when an app
  launches; sheets slide down from the title bar in about 250 ms with ease-out.
- **Mechanism:** gel and gloss made software look like a polished physical object you'd want to touch, which said
  "consumer, delightful, premium" in 2001. Today it reads as early-2000s optimism.
- **Fits:** show (nostalgic product pages, music players, playful consumer apps), native (skins, widgets);
  millennial and design-literate audiences; medium density · **Fails:** serious tools, dense dashboards, anything
  that needs to look current; heavy gloss on every element is visually noisy
- **RTL:** works with care. Mirror the window buttons and Dock order; gloss and pinstripes don't care about
  direction.
- **Risks:** white text on gel blue and light-grey labels on pinstripes need contrast checks; layered shadows,
  gradients and blur cost paint time; the Genie and pulse animations need reduced-motion fallbacks. **Cliché
  today:** low-medium. "Frutiger Aero" nostalgia and Apple's 2025 Liquid Glass brought gloss back, so a gel button
  now reads as a reference to both.
- **References** (checked 2026-12-09): [Aqua (Wikipedia)](https://en.wikipedia.org/wiki/Aqua_(user_interface)):
  gel controls, pinstripes, brushed metal, Pogue's "lickable" quote;
  [512 Pixels macOS Screenshot Library](https://512pixels.net/projects/aqua-screenshot-library/): Stephen
  Hackett's screenshots of Mac OS X and macOS releases, Aqua from the start;
  [Infinite Mac](https://infinitemac.org/): run Mac OS X 10.0 to 10.4 in the browser
- **Feels like:** mood 5 · temperature 4 · energy 4 · make 3 · price 5 · voice 5 · hand 1 · novelty 3 · risk 2 · age 4
- **Tom's history:** none yet

## Amiga Workbench and the demoscene
- **Aliases:** Workbench 1.3, AmigaOS look, demo style, cracktro, intro, oldschool demo
- **Traits:** type: Topaz 8, the Amiga system bitmap font (Workbench on Google Fonts is a rework of it, with
  Scanlines and Bleed axes); demos use custom bitmap fonts, chrome and gradient logos; colour: Workbench 1.x uses four
  colours, blue `#0055AA`, white, black and orange `#FF8800`; Workbench 2.0-3.1 switches to grey with blue and
  black-and-white bevels; demos use rainbow "copper bars", plasma and sunset gradients on black; layout: Workbench is
  windows with front/back gadgets on screen-wide title bars; a demo is a full screen with a big logo, a scroll text
  and effects; texture: horizontal raster bars, dithered gradients, starfields; shape: chunky 640 x 256 pixels,
  sine-wave curves
- **Motion:** the soul of the style. Sine-wave scrollers ripple text across the bottom at a constant speed; copper
  bars bounce up and down on smooth sine curves; starfields stream toward the viewer; everything runs at a locked
  50 fps (PAL) with no frame drops, looping forever and synced to a tracker module beat. The red-and-white
  checked "Boing Ball" bounces and spins.
- **Mechanism:** demos exist to show off what a small machine can do, so the style signals craft, skill and
  scene membership. Workbench's blue and orange reads as a home-computer underdog.
- **Fits:** show (music, events, game studios, creative coding, a single launch page or loading screen), explain
  (credits, about pages); scene-aware and creative-coding audiences; low density · **Fails:** business software,
  accessibility-critical flows, anything that needs calm; long text in a sine scroller is unreadable
- **RTL:** works with care. Scrollers can run right to left naturally; Topaz has no Hebrew, so a pixel Hebrew
  face must be drawn or chosen.
- **Risks:** orange `#FF8800` on blue `#0055AA` is about 3:1, fine for large labels only; constant motion and
  rainbow cycling need a pause control and reduced-motion off-state; scrolling text can't be read by everyone.
  **Cliché today:** low. Outside the scene it is rare; copper-bar gradients sometimes appear in synthwave work.
- **References** (checked 2026-12-09): [Workbench (AmigaOS) (Wikipedia)](https://en.wikipedia.org/wiki/Workbench_(AmigaOS)):
  the 1.x blue-and-orange scheme and the later grey look; [Workbench Nostalgia](https://www.gregdonner.org/workbench/):
  screenshots of every Workbench release; [pouët.net](https://www.pouet.net/): the demoscene database, with
  screenshots and videos of demos and intros; [Demoscene (Wikipedia)](https://en.wikipedia.org/wiki/Demoscene):
  history and terms; [Workbench (Google Fonts)](https://fonts.google.com/specimen/Workbench): the Topaz-like font
  with scanline and bleed axes
- **Feels like:** mood 6 · temperature 4 · energy 7 · make 6 · price 2 · voice 6 · hand 2 · novelty 6 · risk 5 · age 4
- **Tom's history:** none yet

## 8-bit pixel art
- **Aliases:** NES style, chiptune look, retro game pixel art, sprite art, PICO-8 style
- **Traits:** type: pixel fonts at whole multiples of their grid, Press Start 2P (from 1980s Namco arcade
  lettering, best at 8, 16, 24 px), Silkscreen or Pixelify Sans, all on Google Fonts; colour: a small fixed
  palette, 4 colours per sprite, around 16 to 54 on screen (PICO-8 has 16, a good real constraint); layout:
  8 x 8 or 16 x 16 tiles, a low virtual resolution (256 x 240, 128 x 128) scaled up by whole numbers; texture:
  flat colour, ordered dithering, no anti-aliasing; shape: stair-stepped curves, 1 px outlines, chunky sprites
- **Motion:** sprites animate in 2-4 frame cycles at 6-12 fps; positions snap to the pixel grid; transitions
  are hard cuts, palette fades in 3-4 steps, or a tile-by-tile wipe; CSS `steps()` easing, never smooth
  sub-pixel tweens. A coin bounces in 4 frames; a hit flashes white for 2 frames.
- **Mechanism:** a hard limit makes every pixel a choice, so the work reads as crafted, playful and game-like.
  It borrows the warmth of childhood consoles.
- **Fits:** show (indie games, events, kids' and family products, playful brands), native (games, small apps);
  young and gamer audiences; low-medium density · **Fails:** premium, medical, legal, financial; long reading in a
  pixel font; photography-led products
- **RTL:** works with care. Pixel art itself is direction-neutral; Press Start 2P and Silkscreen have no Hebrew,
  so pair a pixel Hebrew face or draw headline letters as sprites.
- **Risks:** blurry upscaling ruins it (use `image-rendering: pixelated` and whole-number scales); pixel fonts at
  small sizes or odd sizes become illegible; dark palette colours often fail contrast. **Cliché today:** high.
  Press Start 2P on a modern layout is the default "retro game" move, and pixel art is everywhere in Web3 and
  indie-game marketing.
- **References** (checked 2026-12-09): [PICO-8](https://www.lexaloffle.com/pico-8.php): fantasy console with a
  128 x 128, 16-colour limit, a model of a strict palette; [Lospec Palette List](https://lospec.com/palette-list):
  hundreds of real console and artist palettes with hex codes; [NES.css](https://nostalgic-css.github.io/NES.css/):
  CSS framework for NES-style buttons, dialogs and frames;
  [Press Start 2P (Google Fonts)](https://fonts.google.com/specimen/Press+Start+2P): the arcade-derived pixel font;
  [Pixel art (Wikipedia)](https://en.wikipedia.org/wiki/Pixel_art): history and techniques
- **Feels like:** mood 7 · temperature 5 · energy 6 · make 5 · price 1 · voice 5 · hand 3 · novelty 2 · risk 3 · age 6
- **Tom's history:** none yet

## 16-bit RPG menus
- **Aliases:** JRPG menu, SNES RPG UI, Final Fantasy window, blue window box, RPG Maker style
- **Traits:** type: a small proportional pixel font, white with a dark drop shadow; DotGothic16 or Pixelify Sans on
  Google Fonts; colour: deep blue vertical gradient window fill (about `#0000A8` to `#000040`), white or silver
  border, white text, yellow or grey for disabled and status; layout: stacked boxed windows, a command list
  (Fight, Magic, Item, Run), party rows with HP and MP numbers right-aligned in columns, a dialogue box across the
  bottom third with a portrait and a name tag; texture: the gradient, sometimes a subtle pattern; shape: windows
  with rounded 2-3 px corners and a 1-2 px bevelled frame, a pointing-hand or triangle cursor
- **Motion:** windows open by growing from a line or the centre in 100-150 ms; dialogue text types letter by
  letter at 30-60 characters per second with a blip sound, and a small arrow bobs when the box is full; the hand
  cursor bobs 1-2 px at about 2 Hz and jumps between items with no tween; damage numbers pop up and bounce once;
  battle transitions use swirls or mosaic dissolves.
- **Mechanism:** the menu box is the most familiar game interface of the 1990s; it makes lists, stats and choices
  feel like an adventure and promises depth and story.
- **Fits:** show (game launches, fan and community sites, playful onboarding, quizzes), operate (settings or
  inventories in games and gamified apps); gamer audiences; medium-high density, since stat tables are its home ·
  **Fails:** anything outside play; serious, premium or calm brands; using it for real forms without keyboard and
  focus states
- **RTL:** works with care. The box and gradient are neutral; mirror the command list, cursor and stat columns,
  keep numbers LTR, and pick a pixel Hebrew face. Japanese RPGs show the type adapts to non-Latin scripts.
- **Risks:** small pixel type on dark blue is fine for contrast but hard at small sizes; letter-by-letter text
  must be skippable and instant for screen readers; trademarked menu designs and fonts from specific games are
  not free to copy. **Cliché today:** low on the web, medium in indie games.
- **References** (checked 2026-12-09): [Final Fantasy VI (Wikipedia)](https://en.wikipedia.org/wiki/Final_Fantasy_VI):
  the menu screen and Active Time Battle bars; [Chrono Trigger (Wikipedia)](https://en.wikipedia.org/wiki/Chrono_Trigger):
  the other key SNES RPG of the look; [RPG Maker](https://www.rpgmakerweb.com/): the engine that keeps the boxed
  window menu alive, from 2000 to MZ; [Sea of Stars](https://seaofstarsgame.co/): a current retro-inspired
  turn-based RPG with Chrono Trigger composer Yasunori Mitsuda as a guest
- **Feels like:** mood 6 · temperature 5 · energy 4 · make 5 · price 2 · voice 4 · hand 2 · novelty 4 · risk 2 · age 5
- **Tom's history:** none yet

## Dot-matrix printouts
- **Aliases:** green bar paper, continuous form, tractor-feed printout, line printer, computer printout
- **Traits:** type: a draft-quality monospace made of visible dots (9-pin style), 10 characters per inch, caps-heavy
  report headers; Doto on Google Fonts is a dot-grid font with a roundness axis; colour: off-white paper with pale
  green bands every few lines, grey-black ribbon ink that fades and bands; layout: 80 or 132 columns, column headers
  underlined with dashes or `=`, right-aligned figures, page and run-date headers, a row of sprocket holes down each
  edge and a perforation line; texture: dot pattern, ribbon fade, slight vertical misalignment of passes; shape:
  rectangular sheets, round holes, torn edges
- **Motion:** the printout appears line by line, top to bottom, with a short pause per line (40-80 ms) as the head
  returns; the paper feeds up in jerky steps rather than scrolling smoothly; a page ends with a tear-off along the
  perforation. Hover can darken a line like a second strike.
- **Mechanism:** a mainframe report reads as factual, procedural and "the system says so", with a dry humour now.
  The bands make long rows easy to follow.
- **Fits:** show (year-in-review, receipts, release notes, data stories), explain (reports, logs, changelogs),
  operate (statements and exports); technical and finance audiences; high density · **Fails:** emotional,
  premium-luxury, image-led brands; mobile, where 132 columns can't fit
- **RTL:** works with care. Dot fonts with Hebrew are rare, so draw headers or use a pixel Hebrew face; mirror the
  columns but keep numbers LTR. The banding and holes are neutral.
- **Risks:** faded ribbon grey on cream fails contrast if overdone; dot fonts lose legibility under 14 px; tables
  must stay real tables for screen readers. **Cliché today:** medium. Dot and LED-matrix type (Doto, Nothing's
  phone branding) is a 2024-2026 trend, and receipt-style "wrapped" pages are common.
- **References** (checked 2026-12-09): [Continuous stationery (Wikipedia)](https://en.wikipedia.org/wiki/Continuous_stationery):
  tractor-feed holes, perforations and green bar paper; [Dot matrix printing (Wikipedia)](https://en.wikipedia.org/wiki/Dot_matrix_printing):
  9-pin and 24-pin heads and how the dots form letters; [Doto (Google Fonts)](https://fonts.google.com/specimen/Doto):
  a dot-grid typeface (by Óliver Lalan) with weight and roundness axes
- **Feels like:** mood 3 · temperature 3 · energy 2 · make 2 · price 1 · voice 3 · hand 2 · novelty 4 · risk 2 · age 2
- **Tom's history:** none yet

## Game Boy four-shade
- **Aliases:** DMG palette, Game Boy green, pea-soup green, 4-colour LCD
- **Traits:** type: an 8 x 8 pixel font, caps or small lowercase; colour: exactly four shades of olive green, dark
  to light (the bgb emulator palette is `#081820`, `#346856`, `#88C070`, `#E0F8D0`), or four greys for the Pocket
  look; layout: a 160 x 144 screen scaled by whole numbers, text boxes along the bottom, 8 x 8 tiles; texture: the
  faint pixel grid of the LCD, sometimes the plastic bezel with "DOT MATRIX WITH STEREO SOUND" printed on it; shape:
  square pixels, a rounded bottom-right corner on the device
- **Motion:** sprites move in whole pixels; the LCD ghosts, so fast motion leaves a short smear (about 100 ms);
  fades step through the four shades (4 steps, 60-100 ms each); screen shakes by 1-2 px. Nothing is smooth.
- **Mechanism:** one tiny palette carries a whole world, so it reads as cosy, pocket-sized and clever. The green
  is instantly recognised by anyone who owned one.
- **Fits:** show (indie games, small playful products, kids and families), native (games, widgets); nostalgic and
  young audiences; low density · **Fails:** anything with photos or brand colours; serious or premium products
- **RTL:** works with care. Draw Hebrew letters in an 8 x 8 grid (possible, but test the similar pairs ד/ר and
  ה/ח at that size); mirror text boxes.
- **Risks:** the middle two shades fail contrast as text on each other, so set text in darkest on lightest; whole
  pages in green tire the eye; Nintendo's logo and device design are trademarks. **Cliché today:** medium. It's a
  popular game-jam and pixel-art constraint, less so in products.
- **References** (checked 2026-12-09): [Lospec: Nintendo Gameboy (bgb) palette](https://lospec.com/palette-list/nintendo-gameboy-bgb):
  the four hex values; [GB Studio](https://www.gbstudio.dev/): a drag-and-drop maker for real Game Boy games, see
  its example games; [Game Boy (Wikipedia)](https://en.wikipedia.org/wiki/Game_Boy): the hardware and its
  160 x 144 four-shade screen
- **Feels like:** mood 6 · temperature 5 · energy 3 · make 5 · price 1 · voice 3 · hand 2 · novelty 4 · risk 2 · age 5
- **Tom's history:** none yet

## Early web forms (HTML 3.2 grey)
- **Aliases:** Web 1.0, Mosaic grey, Netscape grey, unstyled HTML, default browser look
- **Traits:** type: the browser default serif (Times) at 16 px, `<h1>` to `<h3>` in bold, `<tt>` for code;
  colour: grey `#C0C0C0` page, black text, blue `#0000EE` underlined links, purple visited `#551A8B`; layout:
  one long column, centred headings, `<hr>` rules with an engraved 3D look, tables with `border=1` and visible
  bevelled cells, forms of native inputs labelled in plain text, a "Submit Query" button; texture: none; shape:
  native bevelled controls, square everything
- **Motion:** none. Pages load progressively, top to bottom; images pop in when they arrive (interlaced GIFs
  sharpen in passes); a link changes to purple after a visit. Every interaction is an instant page change.
- **Mechanism:** the plainest possible web says "information first, no marketing", which reads as honest,
  self-made and often funny. It also loads instantly.
- **Fits:** show (personal sites, manifestos, small tools with a sense of humour), explain (reference pages,
  plain docs), operate (internal tools, forms where speed matters); technical audiences; medium density ·
  **Fails:** brands that need polish, emotion or trust from strangers; mobile without a viewport meta
- **RTL:** works. Plain HTML with `dir="rtl"` mirrors well, and native form controls follow it.
- **Risks:** few: default HTML is accessible if the markup is semantic, but the grey ground lowers link contrast
  (`#0000EE` on `#C0C0C0` is about 5:1, purple visited less); long lines need a max width. **Cliché today:** low.
  It sits close to "brutalist web" and indie-web revival sites, still a small niche.
- **References** (checked 2026-12-09): [HTML 3.2 Reference Specification](https://www.w3.org/TR/2018/SPSD-html32-20180315/):
  the 1997 W3C spec with FORM, INPUT, TABLE and BODY `bgcolor`; [Berkshire Hathaway](https://www.berkshirehathaway.com/):
  a live company homepage still built from `<font size>` tags and plain lists;
  [NCSA Mosaic (Wikipedia)](https://en.wikipedia.org/wiki/NCSA_Mosaic): the browser whose defaults set the look
- **Feels like:** mood 3 · temperature 4 · energy 1 · make 2 · price 1 · voice 2 · hand 3 · novelty 3 · risk 3 · age 2
- **Tom's history:** none yet

