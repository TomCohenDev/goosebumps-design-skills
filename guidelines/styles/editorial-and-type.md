# Editorial and type-led

In these styles the letters carry the design. Choice of face, scale, measure, hierarchy and the grid do the work
that illustration, colour or effects do in other families. They range from type you are meant not to notice (the
book page, the journal article) to type that is the picture (big type, grunge, kinetic). What they share is the
message "someone wrote and edited this, and the words matter".

**Often the obvious answer for:** finance, accounting and B2B dashboards (the "Swiss ledger" on off-white with IBM
Plex); personal blogs and portfolios (a serif headline on cream with one big photo); dev-tool landing pages (all
monospace); "premium" lifestyle brands (beige Kinfolk whitespace); research and AI-lab blogs (the LaTeX look). When
one of these briefs comes in, name the default from this family first, then decide whether it has earned its place.

## Swiss International Typographic Style
- **Aliases:** International Typographic Style, Swiss Style, Swiss modernism
- **Traits:** type: neo-grotesk sans (Akzidenz-Grotesk, Helvetica, Univers), flush left and ragged right, two or three
  weights, big jumps between sizes; on Google Fonts, Inter Tight or Archivo come close; colour: white and black with
  one signal colour (often red), or full flat colour fields; layout: modular grid, asymmetric, a strong left axis,
  objective photography, large areas of empty space; texture: none; shape: rectangles, rules, the odd geometric circle
- **Motion:** snaps to grid columns, 120-200 ms, ease-out, no overshoot or bounce. Elements enter along one axis and
  stagger by column. Numbers change by a cut, not a count-up tween.
- **Mechanism:** the grid shows that information was ordered by rules rather than taste, which reads as neutral,
  competent and reliable.
- **Fits:** operate (dashboards, data, transit, forms), explain (docs), show for cultural institutions, architecture
  and engineering; medium to high density · **Fails:** consumer brands that need warmth, kids' products, emotional
  stories; done timidly it turns into generic corporate
- **RTL:** works with care. The asymmetry depends on direction, so mirror the whole composition: flush right, the
  strong axis on the right. Pair with a Hebrew sans of similar colour (Heebo or Rubik on Google Fonts).
- **Risks:** grey hairline text and thin weights fail contrast; **cliché today:** high. It is the agent's default
  "serious" answer for fintech and accounting, usually as "Swiss ledger on `#F7F5F0` with IBM Plex". The real thing,
  pure white with hard scale jumps and a visible grid, is rarer.
- **References** (checked 2026-12-09): [International Typographic Style, Wikipedia](https://en.wikipedia.org/wiki/International_Typographic_Style):
  the traits list and the Basel posters of 1959 and 1969; [Posters for the Zurich Town Hall, Fonts In Use](https://fontsinuse.com/uses/1329/posters-for-the-zurich-town-hall):
  Müller-Brockmann's Tonhalle concert posters in Akzidenz-Grotesk, the style at its purest
- **Feels like:** mood 2 · temperature 2 · energy 3 · make 3 · price 4 · voice 4 · hand 1 · novelty 2 · risk 1 · age 3
- **Tom's history:** none yet

## Magazine editorial
- **Aliases:** editorial layout, magazine spread, feature design
- **Traits:** type: headlines in a display serif or tight grotesk at 4-10x body size, a text serif for body, small caps
  or tracked sans for kickers and bylines, drop caps, pull quotes; colour: one or two accents per feature, the rest
  comes from photography; layout: spreads, column counts that change from page to page, full-bleed photos, white space
  used for pacing, captions, folios; texture: paper white and photographic grain; shape: rules and boxed sidebars
- **Motion:** paced like turning pages. Sections arrive as whole spreads on scroll, photos settle from scale 1.04 to 1
  over 600-900 ms, headlines rise 12-24 px with a long ease-out (around `cubic-bezier(0.2, 0.7, 0.2, 1)`), captions
  stick beside their image. No bounce.
- **Mechanism:** a varied rhythm shows that someone chose what goes where, so the reader trusts an editorial voice.
- **Fits:** show (portfolios, brand stories, case studies), explain (long blog posts, reports); low to medium density
  · **Fails:** operate surfaces (a dashboard with drop caps); thin content, because without real writing and real
  photos it is an empty template
- **RTL:** works with care. Drop caps, quote marks and hanging punctuation all flip. Hebrew has no true italic or small
  caps, so emphasis needs weight or a second face; Frank Ruhl Libre and David Libre (Google Fonts) are serif options.
- **Risks:** text over photos loses contrast; lines get too long on wide screens; **cliché today:** medium-high. The
  serif headline on cream with one big image is the default personal blog and portfolio, often in Fraunces or
  Instrument Serif.
- **References** (checked 2026-12-09): [Alexey Brodovitch, Wikipedia](https://en.wikipedia.org/wiki/Alexey_Brodovitch):
  Harper's Bazaar 1934-1958, bleed photos, "sacred white space", type shaped by the photographs;
  [Society of Publication Designers](https://www.spd.org): the editorial design awards, current magazine and digital work
- **Feels like:** mood 3 · temperature 5 · energy 4 · make 5 · price 5 · voice 5 · hand 2 · novelty 3 · risk 2 · age 3
- **Tom's history:** tomcohen.dev's blog is magazine-like (an accent band, big numerals, wavy underlines, pull quotes
  in the handwriting face). adolamcohen.com is a cinematic editorial portfolio (a huge serif name that docks into the
  navbar on scroll, a pinned video with a content sheet sliding over it, near-black with tans and forest greens).

## Newspaper broadsheet
- **Aliases:** newsprint, front page, gazette; the tabloid is its louder cousin
- **Traits:** type: condensed bold headlines (serif or grotesk) on a strict size scale, a small text serif for body,
  justified narrow columns, an engraved or blackletter nameplate, datelines, bylines; colour: black on newsprint
  off-white, one spot colour, halftone photos; layout: a 5-8 column grid, a clear "above the fold", several stories
  competing on one page, column rules, jumps ("continued on A12"); texture: halftone and hairline rules; shape:
  rectangles only
- **Motion:** little and quick. Content swaps like a new edition; live updates fade in over about 150 ms with a
  timestamp; a ticker is allowed. A press-roll print-in from the top is a one-time show moment at most. No parallax.
- **Mechanism:** density plus hierarchy reads as authority and timeliness. Many stories at once says "this is the
  record of the day".
- **Fits:** show for media brands, newsletters, changelogs, election and live results; explain; operate for news-like
  feeds; high density · **Fails:** single-product landing pages (one story can't fill a front page), luxury, and small
  screens if the columns are kept
- **RTL:** works. Hebrew dailies have their own long broadsheet and tabloid tradition. Hebrew isn't hyphenated, so
  narrow justified columns get rivers; use wider columns or ragged text on screen.
- **Risks:** small body sizes; justified web text without `hyphens: auto` and a correct `lang`; **cliché today:**
  medium. The pastiche (Old English nameplate, "Vol. 1 No. 1", sepia paper) is a common gimmick. A real working news
  grid is much less common.
- **References** (checked 2026-12-09): [Today's Front Pages, Freedom Forum](https://frontpages.freedomforum.org):
  hundreds of real front pages updated daily, compare grids and headline scales; [Broadsheet, Wikipedia](https://en.wikipedia.org/wiki/Broadsheet):
  the format, its sizes and why it reads as more serious than a tabloid
- **Feels like:** mood 2 · temperature 3 · energy 4 · make 3 · price 3 · voice 4 · hand 2 · novelty 3 · risk 2 · age 2
- **Tom's history:** none yet

## Classical book typography
- **Aliases:** book typography, fine printing, the Tschichold canon, literary typesetting
- **Traits:** type: an old-style serif (Garamond, Caslon, Bembo; on Google Fonts EB Garamond, Crimson Pro, Libre Caslon
  Text) at 18-21 px on screen, leading 1.45-1.6, a 60-70 character measure, true small caps, old-style figures,
  ligatures, italic for emphasis; colour: near-black on white or light paper, red only for rubrics; layout: one column,
  the text block placed by canon margins (inner:top:outer:bottom 2:3:4:6 on a 2:3 page), centred chapter openings,
  running heads, sidenotes, a fleuron between sections; texture: none, or a hint of paper; shape: none
- **Motion:** barely any. Chapters cross-fade or turn in 200-300 ms; a footnote opens inline with a short height
  transition. Nothing moves while someone reads.
- **Mechanism:** the page disappears into reading, which signals permanence, care and literary seriousness.
- **Fits:** explain (essays, long reads, ebooks, prose-heavy docs), show for publishers, authors, law firms, wineries;
  low density · **Fails:** operate surfaces, scannable marketing pages, anything that needs urgency; sidenotes break
  on small screens unless they collapse inline
- **RTL:** works with care. Hebrew has its own book tradition (square letters, no italic, no small caps, optional
  nikud). Mirror the margins and use Frank Ruhl Libre or David Libre.
- **Risks:** thin serifs at small sizes on low-resolution screens; ornament kitsch; **cliché today:** medium. Garamond
  or Cormorant on cream is the agent's "literary" default, and Fraunces is its "bookish" face.
- **References** (checked 2026-12-09): [Canons of page construction, Wikipedia](https://en.wikipedia.org/wiki/Canons_of_page_construction):
  Van de Graaf and Tschichold's margins and the 2:3 page; [Standard Ebooks](https://standardebooks.org): free public
  domain ebooks set with real typographic care; [Butterick's Practical Typography](https://practicaltypography.com/):
  a web book on body text, measure and spacing; [Tufte CSS](https://edwardtufte.github.io/tufte-css/): sidenotes and
  a book page on the web
- **Feels like:** mood 1 · temperature 5 · energy 1 · make 6 · price 5 · voice 1 · hand 2 · novelty 2 · risk 1 · age 1
- **Tom's history:** none yet

## Kinetic typography
- **Aliases:** motion type, animated type, title sequence, lyric video
- **Traits:** type: one or two faces, usually a heavy or condensed sans at large size, words treated as actors; colour:
  high contrast, often two colours plus black; layout: one phrase per frame, timed to a voice or a beat; texture: flat
  or filmic; shape: bars and lines that carry and reveal the words (Saul Bass)
- **Motion:** it is the motion. Words cut on the beat, slide in along an axis, and swell (scale 1 to about 1.3) on the
  stressed syllable; 80-250 ms per change, hard cuts between phrases, sharp expo-out for words and linear for crawls.
  Timing follows the audio.
- **Mechanism:** the designer sets the reading speed, so emphasis becomes rhythm and attention is held.
- **Fits:** show (video, ads, launch heroes, intros, reels), explain (explainer videos); not operate · **Fails:** any UI
  where people must read at their own pace; long text; people sensitive to motion
- **RTL:** works with care. Words should enter in reading order, from the right. Per-letter animation is fine in Hebrew,
  which doesn't join letters (it breaks Arabic, which does).
- **Risks:** respect `prefers-reduced-motion`; avoid flashing; video needs captions or a transcript; **cliché today:**
  high on short-form video, where word-by-word pop-up captions are everywhere.
- **References** (checked 2026-12-09): [Kinetic typography, Wikipedia](https://en.wikipedia.org/wiki/Kinetic_typography):
  history from Méliès to title sequences and TV idents; [North by Northwest, Art of the Title](https://www.artofthetitle.com/title/north-by-northwest/):
  Bass's 1959 titles, type riding a grid of lines; [Se7en, Art of the Title](https://www.artofthetitle.com/title/se7en/):
  Kyle Cooper's scratched, jittering hand lettering cut against Helvetica
- **Feels like:** mood 4 · temperature 3 · energy 6 · make 4 · price 3 · voice 6 · hand 2 · novelty 4 · risk 3 · age 5
- **Tom's history:** none yet (closest: the handwriting traced as pen strokes on tomcohen.dev, which belongs to the
  hand-drawn family)

## Big type (type as the hero image)
- **Aliases:** type as image, oversized type, supergraphic type, giant headline
- **Traits:** type: one display face at 15-40 vw, often a condensed bold grotesk (Knockout-like; Anton or Big Shoulders
  Display on Google Fonts) or a high-contrast display serif, leading 0.8-0.9, negative tracking, words cropped by the
  edge; colour: two or three flat colours, or black and white; layout: the headline fills the viewport and everything
  else is small; texture: flat; shape: the letterforms are the shapes
- **Motion:** scroll-linked. The headline scales or slides with scroll (scrubbed, linear to scroll position), a slow
  horizontal marquee, a word used as a mask over video. Entrances 400-700 ms with a strong ease-out, letters staggered
  20-40 ms.
- **Mechanism:** scale reads as confidence; one word as the poster makes the message impossible to miss.
- **Fits:** show (launches, events, portfolios, cultural institutions, campaigns); low density · **Fails:** operate;
  long names; translations with long words; mobile, where big words break mid-word
- **RTL:** works with care. Hebrew has no capitals, so the all-caps trick doesn't exist; condensed Hebrew display faces
  are few (Karantina and Secular One on Google Fonts). Crop the end of a word, which in Hebrew is the left edge.
- **Risks:** text drawn as SVG or canvas is lost to screen readers; layout shift while the font loads; overflow;
  **cliché today:** high in portfolio and agency sites, where a giant name across the hero is the template default.
- **References** (checked 2026-12-09): [The Public Theater, Pentagram](https://www.pentagram.com/work/the-public-theater):
  Paula Scher's identity, wood type and later Knockout at poster scale; [Paula Scher, Wikipedia](https://en.wikipedia.org/wiki/Paula_Scher):
  the Public Theater history and her environmental lettering across building walls
- **Feels like:** mood 4 · temperature 3 · energy 6 · make 4 · price 4 · voice 7 · hand 1 · novelty 3 · risk 4 · age 5
- **Tom's history:** adolamcohen.com: a huge serif name that docks into the navbar on scroll.

## New Wave typography (Weingart, Greiman)
- **Aliases:** Swiss Punk, Basel New Wave, postmodern typography
- **Traits:** type: Swiss sans taken apart: mixed weights inside one word, wide and uneven letterspacing, stair-stepped
  lines, type at angles, type inside bars; colour: black plus one or two flat colours, and in Greiman's digital work
  video colour, gradients and bitmaps; layout: layered film collage, overlapping planes, a grid shown and then broken;
  texture: halftone dot screens, film overlays, bitmapped pixels; shape: bars, stepped blocks, squares, dots
- **Motion:** layers drift at different speeds (parallax made of type); pieces step into place in a staircase,
  60-100 ms apart; rotation snaps to 15° or 45°; letterspacing opens and closes. Greiman's variant adds scan-line
  flicker and pixel dissolves.
- **Mechanism:** Swiss grammar learned and then broken, which signals a designer who knows the rules and has a
  personality.
- **Fits:** show (culture, music, design schools, conferences, portfolios, posters); low density · **Fails:** operate,
  body text, anything that must be scanned fast
- **RTL:** works with care. Stair-steps and angles must be mirrored; mixed weights inside a Hebrew word work well.
- **Risks:** legibility and contrast across overlapping layers; **cliché today:** low-medium. Mostly seen on design
  school posters and some post-Swiss portfolio revivals.
- **References** (checked 2026-12-09): [New Wave (design), Wikipedia](https://en.wikipedia.org/wiki/New_Wave_(design)):
  Weingart in Basel, Greiman in the US, the traits; [Das Schweizer Plakat, LACMA](https://collections.lacma.org/object/207620):
  Weingart's 1983 offset poster for the Gewerbemuseum Basel; [Does it make sense?, April Greiman](https://aprilgreiman.com/does-it-make-sense):
  her 1986 Design Quarterly #133 fold-out poster, made on an early Mac
- **Feels like:** mood 5 · temperature 3 · energy 6 · make 6 · price 4 · voice 6 · hand 3 · novelty 6 · risk 5 · age 4
- **Tom's history:** none yet

## Grunge typography (David Carson, Ray Gun)
- **Aliases:** Carsonesque, deconstructed type, "end of print", 90s distressed type
- **Traits:** type: distressed, degraded and photocopied faces mixed with clean ones, body columns that overlap, words
  cut by photo edges, tiny and huge sizes on one spread; colour: muddy photographs, black, one sickly accent; layout:
  no visible grid, text running into images, edges cropped; texture: xerox grain, scratches, film, out-of-focus
  photos; shape: torn edges and smudges
- **Motion:** jitter and stutter. Frames hold for 2-3 frames then jump, the image weaves like a film gate, type
  flickers on with uneven 40-80 ms gaps and random offsets. Use `steps()`, not smooth easing.
- **Mechanism:** legibility traded for feeling, which signals youth, music scenes and distrust of corporate polish.
- **Fits:** show for music, skate and surf, fashion drops, festivals, horror and thriller; low density · **Fails:**
  anything people must read or trust (finance, health, forms)
- **RTL:** works with care. Distressed Hebrew fonts are scarce, so put texture over a clean Hebrew face. Overlap hurts
  Hebrew more than Latin, because several letters differ only by small details (ד/ר, ה/ח, ו/ז).
- **Risks:** contrast, readability, text baked into images, heavy textures and filters; **cliché today:** low in
  product UI, recurring in fashion and music.
- **References** (checked 2026-12-09): [Ray Gun, Wikipedia](https://en.wikipedia.org/wiki/Ray_Gun_(magazine)): 1992-2000,
  Carson as art director, the Bryan Ferry interview set in Zapf Dingbats; [David Carson, Wikipedia](https://en.wikipedia.org/wiki/David_Carson_(graphic_designer)):
  Beach Culture, Ray Gun, The End of Print; [david carson design](https://www.davidcarsondesign.com): his studio's
  portfolio of covers, posters and collage
- **Feels like:** mood 5 · temperature 4 · energy 7 · make 6 · price 2 · voice 7 · hand 6 · novelty 6 · risk 7 · age 6
- **Tom's history:** none yet

## Wim Crouwel and the systematic grid
- **Aliases:** Dutch modernism, Total Design style ("Gridnik" is the name of one of his typefaces)
- **Traits:** type: letters constructed on the grid unit itself (New Alphabet, 1967, uses only horizontal and vertical
  strokes), often lowercase only; there is no close Google Fonts match, so draw the key words on the grid or use a
  squared geometric face; colour: white, black and one flat colour; layout: a grid you can see, sometimes printed on
  the poster, with every element placed in whole units; texture: none; shape: squares and rounded rectangles
- **Motion:** moves in grid units. Elements travel one cell at a time with `steps()`, 80-120 ms per cell; letters build
  stroke by stroke along the grid lines; no curves.
- **Mechanism:** the system is visible and becomes the look, which signals rigour, engineering and 1960s ideas of the
  future. It differs from Swiss style in that the grid governs the letterforms, not only the layout.
- **Fits:** show for museums, architecture, hardware, events, data products; operate for signage-like interfaces;
  medium density · **Fails:** warm or caring brands, long reading (New Alphabet is barely readable), kids
- **RTL:** works with care. The constructed alphabets are Latin only. Hebrew square script is already blocky and can be
  drawn on a grid, but that is custom lettering work.
- **Risks:** constructed letters are hard to read; keep real HTML text underneath; **cliché today:** low. Designers know
  it, few products use it.
- **References** (checked 2026-12-09): [Wim Crouwel, Wikipedia](https://en.wikipedia.org/wiki/Wim_Crouwel): Stedelijk
  work from 1964, New Alphabet, Total Design; [Vormgevers poster, SFMOMA](https://www.sfmoma.org/artwork/2015.658/):
  the 1968 Stedelijk poster with its visible grid
- **Feels like:** mood 3 · temperature 1 · energy 3 · make 5 · price 5 · voice 5 · hand 1 · novelty 6 · risk 4 · age 3
- **Tom's history:** none yet

## Monospace editorial
- **Aliases:** the monospace web, code-as-copy; typewriter editorial is a close cousin
- **Traits:** type: one monospace family for everything, hierarchy from size and weight only (JetBrains Mono, Space
  Mono, DM Mono or Martian Mono on Google Fonts; Recursive has a mono axis); colour: black on white or white on near
  black, one accent; layout: a character grid where line height is the unit, ASCII or box-drawing rules, tables,
  footnote markers like [1]; texture: none; shape: boxes in 1 px lines or box-drawing characters
- **Motion:** typing and carets. Short strings type out at 20-40 ms per character, the caret blinks on a 1 s cycle,
  elements snap by character widths, state changes are instant.
- **Mechanism:** reads as written by builders with no marketing gloss: honest, technical, credible.
- **Fits:** show for dev tools, indie software, changelogs, technical writers; explain (docs); operate in consoles;
  medium to high density · **Fails:** long prose (monospace reads slower), consumer audiences, luxury
- **RTL:** works with care. Hebrew monospace faces are rare and a proportional Hebrew face breaks the character grid.
  Mixed English code and Hebrew prose needs bidi isolation (`dir="auto"`, `<bdi>`).
- **Risks:** long lines and low-contrast greys; **cliché today:** high on dev-tool landing pages and agent-built
  "hacker" sites; IBM Plex Mono with a green accent is the default.
- **References** (checked 2026-12-09): [The Monospace Web](https://owickstrom.github.io/the-monospace-web/): a whole
  site on a character grid, tables and forms included; [From Monospace to Duospace, iA](https://ia.net/topics/in-search-of-the-perfect-writing-font):
  why pure monospace tires readers and what iA did about it; [Commit Mono](https://commitmono.com): a neutral mono
  presented on a calm editorial page; [Recursive](https://www.recursive.design): one variable family that moves from
  sans to mono
- **Feels like:** mood 3 · temperature 2 · energy 2 · make 5 · price 2 · voice 3 · hand 1 · novelty 4 · risk 3 · age 4
- **Tom's history:** none yet (closest: the nykma product's terminal look, a cousin from the terminal side)

## Quiet luxury editorial (Kinfolk-style)
- **Aliases:** slow living, the Kinfolk look, Cereal style, minimalist lifestyle editorial
- **Traits:** type: a light serif or refined sans at modest sizes, letterspaced small labels, body 15-17 px, titles
  delicate rather than big; colour: desaturated neutrals (bone, stone, oat, muted olive, soft black), with the photos
  carrying any colour: natural light, still lifes, interiors; layout: one image per screen, wide margins, centred
  short text blocks, slow pacing; texture: matte paper and film grain in the photos; shape: none, hairlines at most
- **Motion:** slow and soft. Fades of 600-1200 ms, photos revealed by a clip-path wipe, gentle sine easing, drifts of
  8-16 px. Hover changes opacity only. Nothing snaps or bounces.
- **Mechanism:** restraint and empty space read as expense; not selling reads as confidence.
- **Fits:** show for lifestyle, hospitality, interiors, skincare, fashion, cafés, architecture; low density ·
  **Fails:** operate; budget brands; stock or weak photography, which turns it into an empty template
- **RTL:** works. Light Hebrew serifs exist. Letterspaced caps labels don't carry over (no capitals, and wide spacing
  isn't a Hebrew habit), so use size or weight for labels.
- **Risks:** low contrast (light grey on bone), tiny text, slow motion that feels like lag; **cliché today:** high.
  The beige minimal lifestyle site is a template default and overlaps the agent's cream-paper cluster.
- **References** (checked 2026-12-09): [Kinfolk](https://www.kinfolk.com): the magazine's own site, issue features and
  story grids; [Cereal](https://www.readcereal.com): the travel and style magazine's site and archive
- **Feels like:** mood 2 · temperature 5 · energy 1 · make 6 · price 6 · voice 1 · hand 3 · novelty 2 · risk 1 · age 2
- **Tom's history:** none yet

## Academic paper (journal and LaTeX)
- **Aliases:** the LaTeX look, journal article, preprint, Computer Modern, Distill-style article
- **Traits:** type: Computer Modern or Latin Modern (LaTeX.css ships it) or a Times-like serif; a centred title, an
  author block with affiliations, an indented abstract, numbered sections (1, 1.1), justified text, numbered equations,
  "Figure 3:" captions, footnotes, a numbered reference list; colour: black on white, colour only for links; layout:
  one column on screen or two in print, margin notes; texture: none; shape: tables with heavy top and bottom rules and
  a thin middle rule
- **Motion:** none for text. Figures animate on demand (Distill's scrubbable diagrams); a citation opens a hover card
  in about 150 ms; equations reveal step by step only in explainers.
- **Mechanism:** borrows the authority of peer review, which signals rigour and "we show our work".
- **Fits:** explain (research blogs, technical deep dives, whitepapers, AI labs, docs), show for research products;
  medium to high density · **Fails:** consumer marketing; dressing unreviewed claims up as science, which is an honesty
  problem
- **RTL:** works with care. LaTeX handles Hebrew through polyglossia or babel; equations stay LTR inside RTL text and
  need bidi isolation; Computer Modern has no Hebrew.
- **Risks:** justified web text without hyphenation, long dense pages, false authority; **cliché today:** medium.
  The LaTeX look on AI startup blogs is spreading, and Distill's layout is widely copied in machine learning.
- **References** (checked 2026-12-09): [Distill](https://distill.pub): research articles with interactive figures and
  hover citations; [LaTeX.css](https://latex.vercel.app): the LaTeX document look as a small CSS library; [Attention Is
  All You Need, arXiv](https://arxiv.org/abs/1706.03762): a canonical preprint page linking the LaTeX-set PDF
- **Feels like:** mood 1 · temperature 2 · energy 2 · make 3 · price 3 · voice 2 · hand 1 · novelty 3 · risk 1 · age 2
- **Tom's history:** none yet

## Expressive variable type
- **Aliases:** variable font animation, parametric type, fluid type
- **Traits:** type: one variable family with wide axes (weight, width, optical size, slant, grade, custom axes; Roboto
  Flex on Google Fonts has many) whose words change weight or width with scroll, cursor, sound or viewport; colour:
  minimal, type only, black and white plus one; layout: headlines stretched to fit exact widths, letters that vary
  along a line; texture: none; shape: the letters themselves morph
- **Motion:** axis interpolation. Weight swells under the cursor over 200-400 ms with ease-out, or tracks scroll
  linearly; idle "breathing" loops of 2-4 s on a sine; the grade axis changes on hover without shifting layout, since
  grade doesn't change width.
- **Mechanism:** type that responds like a material signals craft and technical fluency.
- **Fits:** show (type foundries, creative tech, music, launch heroes), native micro-feedback (grade on press); low
  density · **Fails:** animated body text; operate surfaces; cheap devices when every letter animates
- **RTL:** works with care. Hebrew variable families exist (Heebo and Rubik on Google Fonts have a weight axis), but
  multi-axis Hebrew families with width are rare.
- **Risks:** layout shift when width changes; animating `font-variation-settings` per letter re-lays out text every
  frame; respect reduced motion; **cliché today:** medium. The cursor-proximity weight demo is a common creative-dev
  trick.
- **References** (checked 2026-12-09): [Variable fonts guide, MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/Variable_fonts_guide):
  registered and custom axes in CSS; [Axis-Praxis](https://www.axis-praxis.org): play with axes live in the browser;
  [Variable Fonts](https://v-fonts.com): a catalogue to try families and their axes; [Roboto Flex, Google Fonts](https://fonts.google.com/specimen/Roboto+Flex):
  a free family with many axes to test against
- **Feels like:** mood 5 · temperature 3 · energy 5 · make 5 · price 4 · voice 5 · hand 1 · novelty 5 · risk 3 · age 5
- **Tom's history:** none yet

## Scrollytelling longform (added)
- **Aliases:** immersive longform, visual essay, interactive feature, "Snow Fall"
- **Traits:** type: an editorial serif body at 19-21 px, chapter titles over full-bleed media; colour: set per story;
  layout: a narrow text column beside a sticky graphic that changes state as each text step scrolls past, chapter
  navigation; texture: comes from the media; shape: none of its own
- **Motion:** scroll-driven states. The sticky chart or map updates when a step crosses the middle of the viewport,
  400-800 ms ease-in-out; muted video plays on entry; some graphics scrub with scroll.
- **Mechanism:** the reader's scroll becomes the story's clock, which signals investment and journalism-grade
  storytelling.
- **Fits:** show (case studies, annual reports, launches with a real story), explain (data journalism, education);
  medium density · **Fails:** operate; content with no sequence; mobile when the sticky graphic is too big; weak devices
- **RTL:** works with care. Scrolling is vertical, so the core works; mirror the text and graphic columns, and decide
  on purpose which way time runs in charts.
- **Risks:** scroll-jacking, heavy media, motion sensitivity, screen readers missing sticky state changes; **cliché
  today:** medium. It peaked around 2013-2016 and is now overused in annual reports.
- **References** (checked 2026-12-09): [Snow Fall, The New York Times](https://www.nytimes.com/projects/2012/snow-fall/index.html):
  the 2012 feature that made the form famous; [The Pudding](https://pudding.cool): current visual essays built on
  scroll steps
- **Feels like:** mood 3 · temperature 4 · energy 4 · make 6 · price 4 · voice 4 · hand 2 · novelty 3 · risk 2 · age 3
- **Tom's history:** none yet (closest: nobodyknowsmyapp.com, where the page is a scrubbable video with chapters and a
  timecode)
