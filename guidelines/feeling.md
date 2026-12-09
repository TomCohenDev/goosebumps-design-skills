# Feeling

How to set a feeling target, turn it into design decisions, and check whether the result hits it (SPEC §3.2).

Labels: **[research]** peer-reviewed finding (the line says how far it generalises) · **[standard]** WCAG or a CSS
spec · **[tested]** seen in this set's own agent-panel runs (small samples, agent raters; research 09) ·
**[convention]** designers' practice, untested. Most lever advice is convention: a first guess that the panel
check (§7) confirms or rejects. Colour detail lives in `color.md` (§6 maps colour findings to these axes).

## 1. The feeling brief

### The ten axes

Each axis is a 1-7 semantic differential: a scale between two opposite adjectives (Osgood, Suci & Tannenbaum 1957).
4 means "neither" and counts as a real target.

| Axis | 1 looks and feels like | 7 looks and feels like |
|---|---|---|
| Mood: serious ↔ playful | a court ruling, a bank statement: straight lines, few colours, no jokes | a toy shop, a party invite: bright mixed colours, bouncy motion, puns |
| Temperature: cool, clinical ↔ warm, human | a lab report: grey-blue neutrals, mono or geometric type, product-only shots | a letter from a friend: warm neutrals, faces, handwriting, "we" and "you" |
| Energy: calm ↔ energetic | a spa, a library: space, low chroma, one slow thing moving | a sports broadcast: saturated colour, diagonals, tight spacing, quick cuts |
| Make: mass-made ↔ boutique, crafted | a template, a chain store: stock icons, system fonts, default radii | a workshop: custom type details, made illustrations, visible small decisions |
| Price: accessible, everyday ↔ premium, exclusive | a discount flyer: dense, many badges, price first | a jeweller's window: few objects, much space, restraint |
| Voice: quiet ↔ bold | a footnote: small scale steps, regular weight, low contrast | a protest poster: huge type, heavy weight, strong contrast |
| Hand: precise, machine ↔ handmade, imperfect | an engineering drawing: hairlines, exact grid, perfect geometry | a sketchbook: wobbly strokes, tilt, texture, marks of a hand |
| Novelty: familiar ↔ unique, strange | the standard pattern for its category | nothing else in the category looks like it |
| Risk: safe, trustworthy ↔ edgy | a pension fund: conventional, clear, predictable | a club flyer: clashing, broken grid, provocation |
| Age: mature ↔ youthful | a law firm, a hospital board | a teen app, a sneaker drop |

### Setting targets

1. Answer the brief's fifth question twice: what someone should feel **in the first five seconds**, and **after
   using it**. They can differ (calm first, warm after).
2. Set only the axes that matter, usually **3-5**. Leave the rest blank. A blank axis is free; the design may land
   anywhere on it.
3. Add up to **two anti-feelings**: words it must never feel like ("cheap", "corporate"). For each, write two or
   three near-synonyms ("cheap": tacky, budget, knock-off) so the check in §7 can catch them.
4. Write them into `DESIGN.md` (`energy 3 · warm 6 · crafted 7 · premium 5 · never: cheap, corporate`), check for
   pairs that pull against each other (§2.11), and decide which wins.

### Tom's recurring targets (SPEC §3.2, kept in `tom.md`)

- **Professional and impressive together:** voice 5-6 without dropping trust. Read this as risk held at 3 or below
  while voice goes to 5-6 (that number is this guide's reading; SPEC gives no risk value).
- **Awe at the goosebump moment:** awe belongs at the peak of the arc (§4), one moment on the page.
- **Never sentimental, never cheap:** default anti-feelings. Near-synonyms: sentimental (cheesy, mushy, schmaltzy);
  cheap (tacky, budget, generic, template).

## 2. The lever map

"Up" means toward 7. Durations and easings follow Tom's motion defaults (`tom.md`). Sound is off by default; where
used, Tom's rules apply (`tom.md`), and [convention] faster tempo and sharper attack raise energy, silence or soft
low tones read calm and premium.

### 2.1 Mood: serious ↔ playful
- Up [convention]: more hues (4+), higher chroma accents; rounded or quirky display type; radius 12 px and up;
  elements rotated ±1-3°; illustration over photo; overshoot easing `cubic-bezier(.34,1.56,.64,1)` on pops; puns
  and contractions in copy.
- Up [research]: curved shapes are liked more than angular ones on average (§5); a link to "playful" is convention.
- Down [convention]: 1-2 hues at low chroma; sentence case, regular weights, strict grid; radius 0-4 px;
  documentary photography; ease-out with no overshoot; plain declarative copy.

### 2.2 Temperature: cool, clinical ↔ warm, human
- Up [research]: handwritten-looking typefaces raised perceived human presence and product evaluations in lab and
  field studies of packaging (Schroll, Schnurr & Grewal 2018). The effect reversed for functional products. Use
  it for display words and labels, never body text (Tom's rule).
- Up [convention]: warm-tinted neutrals and tinted shadows (`color.md` §6); real people in photos, looking at the
  viewer or at the work; paper and grain; first and second person copy ("we made", "you get").
- Down [convention]: neutral or blue-tinted greys; geometric grotesk or mono; product-only imagery on plain
  grounds; linear or very short motion; system voice ("The file was uploaded").

### 2.3 Energy: calm ↔ energetic
- Up [research]: in ratings of Munsell colour chips, saturation raised arousal and brightness lowered it
  (Valdez & Mehrabian 1994). These were colour chips, so treat it as a direction only. Detail in `color.md` §6.
- Up [convention]: higher chroma, more hues; heavy or condensed type at large sizes; diagonal composition,
  overlap, tight spacing (4-8 px gaps where 16-24 would be normal); shorter durations (150-250 ms) with overshoot,
  more elements moving, staggered entrances; tight action crops; short sentences and imperatives; in video, faster
  cuts and higher tempo.
- Down [convention]: low chroma, lighter values; light or regular weights, generous leading (1.6+); durations
  400-700 ms with ease-in-out, one thing moving at a time; wide margins; still images with a horizon or open sky.
- Cost [research]: high visual complexity lowers first-glance appeal (Tuch et al. 2012 IJHCS; Reinecke 2013).
  Energy bought with clutter costs more than energy bought with colour or motion.

### 2.4 Make: mass-made ↔ boutique, crafted
- Up [research]: products labelled handmade were rated more attractive, largely because they seemed to "contain
  love" (Fuchs, Schreier & van Osselaer 2015). The studies used physical products and gifts and a stated "handmade"
  label; a page that only looks handmade was not tested.
- Up [convention]: a less common typeface, used with care (ligatures, small caps, wide tracking on labels, optical
  sizes); custom icons and illustration; texture and print artefacts; details at small scale (cursor, focus ring,
  dividers, 404); copy that names makers, places and materials.
- Down [convention]: system fonts, a stock icon set, stock photos, default component radii and shadows, a
  recognisable template layout.

### 2.5 Price: accessible, everyday ↔ premium, exclusive
- Up [research]: more empty space around products raised perceived value, aesthetic appeal and store prestige in
  lab and field studies of retail displays (Sevilla & Townsend 2016). White space in print ads is read as prestige
  and quality by both creative directors and consumers, and that meaning comes from history (Pracejus,
  Olsen & O'Guinn 2006). Both are physical or print settings; on screens it is a strong hypothesis.
- Up [convention]: fewer elements per screen; one accent on calm neutrals; a refined serif or grotesk at large
  sizes with tight display tracking and wide label tracking; slow reveals (400-800 ms, ease-out); one large image,
  one subject; short copy; price present but not the headline.
- Down [convention]: dense grids, many colours and badges, price and "free" as headlines, friendly rounded type,
  bright primaries, everyday photography.

### 2.6 Voice: quiet ↔ bold
- Up [convention]: steep type scale (ratio 1.5 or more; hero 72-160 px on desktop); heavy weights; wide value range
  (near-black next to near-white); the accent covering a larger area; big crops that cut the subject; hard offset
  shadows; entrances with larger travel (30-80 px); short first-person claims.
- Down [convention]: gentle scale (1.125-1.2); regular weight; narrow value range; small images with margin;
  opacity-only motion; hedged, descriptive copy.
- Floor [standard]: bold must not mean low contrast or flashing. WCAG 2.2 contrast (1.4.3) and three flashes
  (2.3.1) still apply.

### 2.7 Hand: precise, machine ↔ handmade, imperfect
- Up [research]: handwritten type adds human presence (Schroll et al. 2018, §2.2), except for functional products.
- Up [convention]: rough.js strokes, line boil, ±1-2° tilts, pen-draw reveals with `(.5,0,.3,1)`; scanned
  textures; uneven spacing in display elements; hand-drawn icons.
- Down [convention]: strict grid and baseline; geometric sans or mono; 1 px hairlines; perfect circles; linear
  motion or springs that settle exactly.

### 2.8 Novelty: familiar ↔ unique, strange
- Cost [research]: websites that look typical for their category were rated more appealing at first glance, at
  exposures as short as 17-50 ms (Tuch et al. 2012, IJHCS). Novelty spends first-impression appeal: spend it on the
  signature moment and the style, and keep navigation and page structure prototypical.
- Up [convention]: a style from a family the category never uses (atlas, SPEC §3.1); an uncommon typeface; an
  unusual palette pairing; a signature interaction; an odd metaphor carried through token names.
- Down [convention]: the category's standard layout, platform components, common typefaces, expected imagery.

### 2.9 Risk: safe, trustworthy ↔ edgy
- Down [research]: perceived beauty and perceived usability correlated strongly before and after use of a
  simulated ATM (Tractinsky, Katz & Ikar 2000). A later study found the reverse direction too: poor usability
  lowered aesthetic ratings after use (Tuch et al. 2012, CHB). Trust needs both the look and the working product.
- Down [standard]: WCAG 2.2 AA contrast, visible focus, no flashing. [convention]: prototypical structure (§2.8),
  consistent alignment, visible states, prices and terms in plain view, real photos of real people, plain copy.
- Up [convention]: clashing hues, broken grid, distorted or overlapping type, raw brutalist surfaces, provocative
  copy. Keep it in the display layer so forms, prices and errors stay plain.

### 2.10 Age: mature ↔ youthful
- Audience [research]: in Reinecke et al. 2013, people over 45 liked low visual complexity more than other age
  groups did. That concerns the viewer's age rather than how old the design looks, and it matters when the
  audience is older.
- Up [convention]: saturated multi-hue palettes, rounded shapes, bouncy motion, stickers, current slang, styles
  tied to the moment (they date fast).
- Down [convention]: classic serif or grotesk, muted palette, measured motion, longer sentences, timeless styles.

### 2.11 Levers that conflict

| Conflict | Why | Resolution [convention] |
|---|---|---|
| Premium wants space; energetic wants density | both use the space lever | Keep space and put energy in chroma and motion; or keep the layout calm and let one band or the signature be dense |
| Energetic, but premium (type and voice) | heavy display type and maximum voice buy energy but read sporty and loud | [tested] With energy 6 + premium 6 targets, pages that got energy from weight-800 display type at 120-140 px and voice 7 hit energy 6 but fell to price 3 ("punchy, sporty, loud"); pages without that stayed premium but fell to energy 3 ("cosy, gentle"). Get energy from one saturated colour field, a diagonal or off-axis composition, scale contrast between one huge element and small detail, and motion; keep display weight 400-600 in a refined face, voice at 5, and the palette to neutrals plus one accent |
| Energetic and premium at 6 each: the hardest pairing tested | every page with real energy lost premium | [tested] In six guided tries, no page reached both: the best were energy 5 / price 4 and energy 6 / price 3. A large saturated field (about 40% of the first screen) with rounded, playful illustration read "lively, vivid", not premium, even with a refined serif; dark, deep palettes kept price at 5 but energy fell to 3. Tell Tom at the feeling gate (SPEC §6.9) that this pairing is hard, and show directions that trade one for the other so he chooses the trade |
| Playful, but safe | loud voice and sticker-style play push risk up | [tested] The same loud pages drifted to risk 4. Keep voice at 5 or below and play in motion, illustration and copy, not in shouting type |
| Bold, but trustworthy (Tom's default) | boldness pulls toward edgy | Get boldness from scale, weight and value contrast; keep structure prototypical and states plain |
| Warm or handmade, but premium | hand marks can read as cheap | Precise base, hand marks in 1-2 places at display scale |
| Unique, but appealing at first glance | novelty costs first-glance appeal (§2.8) | Novel style and signature, familiar structure |
| Playful, but premium | more hues and bounce pull toward everyday | Play in motion details and microcopy; keep the palette small |
| Energetic, but Operate mode | the mode caps motion at 70-250 ms | The feeling brief outranks surface mode (SPEC §2), but the cap exists for speed of use: get energy from colour and type, keep expressive motion for first use and milestones |
| A game draw pulls off target | the draw is not the AI's to change (SPEC §5.5) | Pull back with the other, undrawn decisions |

Order of resolution follows SPEC §2: the floor first, then Tom's words and the feeling brief.

## 3. First impressions

- **Appeal forms in about 50 ms** [research]. Visual-appeal ratings of homepages after 50 ms correlated highly with
  ratings after 500 ms (Lindgaard et al. 2006). This shows that overall appeal forms fast. It does not show that
  specific feelings (playful, boutique) form in 50 ms; that was not measured.
- **Complexity and typicality act within 17-50 ms** [research]. Low visual complexity and high prototypicality
  were rated most appealing; complexity had the stronger effect at the shortest exposures (Tuch et al. 2012, IJHCS).
- **Colourfulness and complexity predict about half of first-glance appeal, with demographics** [research].
  Reinecke et al. (2013) collected ratings of 450 websites from 548 volunteers. Models of perceived colourfulness
  and complexity, plus age and education, explained about 48% of the variance in appeal after 500 ms. Appeal fell
  sharply at high complexity and slightly at the lowest. People over 45 liked low complexity more, and education
  interacted with colourfulness. Even award-winning sites were disliked by many raters.
- **What is beautiful is usable, and the reverse** [research]. Perceived aesthetics and perceived usability
  correlated strongly before and after use of a simulated ATM (Tractinsky et al. 2000). Tuch et al. (2012, CHB, 80
  participants, an online shop) found aesthetics did not change perceived usability, while poor usability lowered
  aesthetic ratings after use. The halo is real but the working product can undo it.

For design: the first screen is judged before it is read. Value structure, complexity and typicality carry that
judgement, so set them first. Feelings beyond overall appeal need the check in §7.

## 4. Three levels and the arc

### Norman's three levels

Norman (*Emotional Design*, 2004) describes three levels of processing. [convention]: a framework from a
cognitive scientist, widely used, untested as a model.

| Level | What it is | Levers |
|---|---|---|
| Visceral | the first look, before thought | colour, shape, type, space, image (§3 is evidence for this level) |
| Behavioural | how it feels to use | response time, motion, feedback, press physics, states |
| Reflective | what using it says about me | brand, story, the "in on something" signal, the goosebump moment |

The goosebump (SPEC §5) aims at the visceral and reflective levels; the floor and `motion-system` carry the other.

### The peak-end rule

[research] People's later evaluation of an experience tracks its most intense moment and its end, and barely
tracks its length:
- Film clips rated moment by moment: duration had little effect on the remembered evaluation (Fredrickson &
  Kahneman 1993).
- Cold water: most people chose to repeat a longer trial that ended less painfully over a shorter one (Kahneman,
  Fredrickson, Schreiber & Redelmeier 1993).
- Colonoscopy (n = 154) and lithotripsy (n = 133): remembered pain correlated with peak pain and pain in the last
  three minutes (Redelmeier & Kahneman 1996).
- Meta-analysis of 174 effect sizes: the peak-end effect is large (r ≈ .58) and holds across conditions, but is
  about equal to the effect of the average intensity across the whole experience (Alaybek et al. 2022).

Applied to a page or flow [convention]:
1. Plan the arc: first impression → understanding → peak → end. Write it in `DESIGN.md` as a line per stage with
   its target feeling.
2. One peak: the goosebump moment, placed where the product delivers value.
3. Design the end as carefully as the hero: the success state, the confirmation, the last section and footer,
   the empty inbox after the last task.

Limits:
- The studies used single episodes with clear affect (pain, film clips). None of the sources above tested web
  pages or apps; the transfer is a reasonable guess.
- The average matters about as much as the peak and end (Alaybek et al. 2022), so a bad middle still counts, and
  duration neglect does not license adding steps.
- It is about memory. Using a good ending to cover a bad experience or a hidden cost breaks Tom's honesty rules.

## 5. Shape and sound symbolism

### Curvature preference

- [research] People liked curved versions of objects more than sharp-angled ones (Bar & Neta 2006),
  and the effect held with symmetry and balance controlled (Silvia & Barona 2009).
- [research] It is a liking for curves more than a dislike of angles; a threat account could not fully explain
  it (Bertamini et al. 2016).
- [research] A meta-analysis of 61 studies found the effect reliable but not universal: Hedges' g ≈ 0.39, which the
  authors call medium, moderated by presentation time, stimulus type, expertise and task (Chuquichambi et al.
  2022). Art and design training changes it (Silvia & Barona 2009).
- For design: rounded corners and curved forms lean toward liked and soft. "Angular reads precise or aggressive"
  is [convention]; the research measured liking only.

### Bouba/kiki

- [research] Köhler (1929) reported that people match nonsense words to shapes (the "takete-maluma" pair).
  Ramachandran & Hubbard (2001) renamed it with "bouba" and "kiki".
- [research] Across 25 languages, 10 writing systems and 917 participants, 72% of responses were congruent
  overall. "Bouba" matched round reliably in 22 of 25 languages, "kiki" matched spiky in 11 of 25. Roman-script
  languages scored 75% against 63% for others, an uncertain difference (Ćwiek et al. 2022).
- [research] Which sounds carry it: consonants carry it more than vowels (Fort, Martin & Peperkamp 2015).
  Sonorants (m, n, l) lean round and voiceless stops lean spiky (Nielsen & Rendall 2011). Vowel backness,
  consonant voicing and place of articulation each have an effect, stronger when combined (D'Onofrio 2014).

### Sounds in brand names

- [research] Front vowels (as in "bee", "bit") conveyed smaller, lighter, milder, thinner, faster, colder; back
  vowels the opposite (Klink 2000, as summarised by Yorkston & Menon 2004; Klink's own abstract was not
  available).
- [research] "Frosh" ice cream was rated creamier, smoother and richer than "Frish" by undergraduates. People
  discounted it only when told, as they saw the name, that it was a test name, and not under cognitive load
  (Yorkston & Menon 2004). Small studies, one category.

### Check of `dice/spaces/phonemes.json` "soundSymbolism"

It broadly matches the sources (voiceless stops and front vowels sharp; sonorants and back rounded vowels round;
front vowels small and quick, back vowels large and slow). Three small gaps: (1) its `about` text credits voiced
stops as round to Nielsen & Rendall 2011, whose finding is sonorants versus stops; voicing comes from D'Onofrio
2014. (2) `soundProfile` counts every phoneme equally, while Fort et al. 2015 found consonants weigh more. (3) CH, R,
W and NG are placed by extension; no checked paper tested them. For a lean on shape and timing, it is good enough.

## 6. Type and feeling

- [research] Readers ascribe personality to typefaces and to text passages, and notice when they clash (Brumberger
  2003a, 2003b).
- [research] Perceived personality tracks the font's design family: serif, sans serif, modern, monospace, script
  or display (Shaikh, Chaparro & Fox 2006, 20 fonts). Published in a university lab newsletter without journal
  peer review.
- [research] Six design dimensions (elaborate, harmony, natural, flourish, weight, compressed) predict impressions
  such as pleasing, engaging, reassuring and prominent, with trade-offs between them (Henderson, Giese & Cote 2004).
- [research] Brands set in a font that suited the product were chosen about twice as often across 10 product
  categories (Doyle & Bottomley 2004). Fit depends on matching the font's and the product's potency and activity,
  and also on the font's meaning by itself (Doyle & Bottomley 2006).
- [research] Handwritten-looking type adds human presence, except for functional products (Schroll et al. 2018).
- [convention] Everything finer: small caps and wide tracking read boutique; heavy rounded type reads friendly;
  high-contrast serifs read luxury; mono reads technical; condensed heavy reads urgent. Designers agree on these;
  no source above tested them.

## 7. Checking it

### The agent panel (every round)

[convention] A cheap proxy, built for this set. Protocol:

1. **Capture.** Screenshots at 1440×900 (above the fold) and 390 px wide (first phone screen), after the load
   motion settles. Then two more:
   - **Rest state:** the same screens with reduced motion forced (headless Chrome:
     `--force-prefers-reduced-motion`). Every element must be visible in its finished state. Content that waits
     for a script or an animation to appear is a floor finding before any rating (Tom's rule: an element's resting
     style is its finished state). [tested] One page in the first runs hid its whole hero behind a script-driven
     reveal and was rated "empty, murky, unfinished".
   - **Motion:** stills can't show motion, and motion is where §2 tells energy and playfulness to live. When
     energy or mood is targeted, add a strip of three frames from the load (about 0.3 s, 1 s and settled) or a
     5-10 s screen recording, and tell raters which frame is which.
2. **Raters.** Five fresh agents. Each gets only the images and the prompt below: no brief, no targets, no
   project name, no other rater's answers.
3. **Prompt.** First: "Give three words for what this feels like." Then the ten axes, each as "1 = [left pole], 7
   = [right pole]", in a shuffled order. Words come before ratings so the axes don't prime them.
4. **Score.** Take the median per axis across the five.
5. **Findings.** A targeted axis whose median is more than 1.5 points from target. Any anti-feeling or its
   near-synonyms in any rater's words. Note also any targeted axis where raters spread 4 points or more: the
   design reads ambiguously there.
6. **Act.** Pick levers from §2 per finding, change, re-run. Log medians and words per round in `DESIGN.md`.

It can tell you whether the design sends a consistent signal and whether an anti-feeling shows to a reader with no
context. It can't stand in for people:
- Models can match some human response patterns when conditioned carefully
  (Argyle et al. 2023), and they also misportray and flatten demographic groups (Wang, Morgenstern & Dickerson
  2025).
- Five agents are not five independent viewers. They share training, and the atlas tests (SPEC §3.1) showed
  agents converging on the same answers.
- It sees only the visceral level. Use, response time and the end of a flow are out of reach.
- Age and education change first impressions (Reinecke et al. 2013). The panel has no age.

### The five-second test (people, before launch)

[convention] A screen is shown for five seconds, then hidden, and the viewer answers a few questions. Gronier
(2016) studied its validity; only the method is used here, as the full text could not be checked. To run it cheaply:
- **5 or more people** from the audience, not the team: in person with a laptop and a timer, on a video call, or
  with an online testing tool. Show the desktop first screen for 5 s, then hide it.
- Ask, in this order: "What do you remember?" · "What is this for?" · "Three words for how it felt." · then the
  targeted axes only, 1-7.
- Report medians and every word. Same findings rules as the panel.
- Run it through `design:user-research` for anything important (SPEC §3.2).

## 8. Sources

| Source | Link | Supports |
|---|---|---|
| Alaybek, Dalal, Fyffe et al. 2022. All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect. *OBHDP* 170 | [10.1016/j.obhdp.2022.104149](https://doi.org/10.1016/j.obhdp.2022.104149) | peak-end r ≈ .58 over 174 effects; comparable to the average |
| Argyle, Busby, Fulda et al. 2023. Out of One, Many: Using language models to simulate human samples. *Political Analysis* | [10.1017/pan.2023.2](https://doi.org/10.1017/pan.2023.2) | models can mimic some human response distributions |
| Bar & Neta 2006. Humans prefer curved visual objects. *Psychological Science* 17(8):645-648 | [10.1111/j.1467-9280.2006.01759.x](https://doi.org/10.1111/j.1467-9280.2006.01759.x) | curvature preference |
| Bertamini, Palumbo, Gheorghes & Galatsidas 2016. Do observers like curvature or do they dislike angularity? *Br J Psychol* 107(1):154-178 | [10.1111/bjop.12132](https://doi.org/10.1111/bjop.12132) | liking curves, threat account weak |
| Brumberger 2003a. The rhetoric of typography: The persona of typeface and text. *Technical Communication* 50(2):206-223 | [TUG bibliography with abstract](https://tug.ctan.org/biblio/bibtex/contrib/bestpapers/typography.bib) | readers ascribe personality to typefaces |
| Brumberger 2003b. The rhetoric of typography: The awareness and impact of typeface appropriateness. *Technical Communication* 50(2):224-231 | [Ingenta](https://www.ingentaconnect.com/contentone/stc/tc/2003/00000050/00000002/art00008) | typeface and text persona clashes |
| Chuquichambi, Vartanian, Skov et al. 2022. How universal is preference for visual curvature? *Ann NY Acad Sci* 1518(1):151-165 | [10.1111/nyas.14919](https://doi.org/10.1111/nyas.14919) | g ≈ 0.39, reliable but not universal |
| Ćwiek, Fuchs, Draxler et al. 2022. The bouba/kiki effect is robust across cultures and writing systems. *Phil Trans R Soc B* 377(1841):20200390 | [10.1098/rstb.2020.0390](https://doi.org/10.1098/rstb.2020.0390) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8591387) | 25 languages, 917 people, 72% congruent |
| D'Onofrio 2014. Phonetic detail and dimensionality in sound-shape correspondences. *Language and Speech* 57(3):367-393 | [10.1177/0023830913507694](https://doi.org/10.1177/0023830913507694) | backness, voicing and place each matter |
| Doyle & Bottomley 2004. Font appropriateness and brand choice. *J Business Research* 57(8):873-880 | [10.1016/S0148-2963(02)00487-3](https://doi.org/10.1016/S0148-2963(02)00487-3) | appropriate fonts chosen about twice as often |
| Doyle & Bottomley 2006. Dressed for the occasion: Font-product congruity in the perception of logotype. *J Consumer Psychology* 16(2):112-123 | [10.1207/s15327663jcp1602_2](https://doi.org/10.1207/s15327663jcp1602_2) | fit via potency and activity |
| Fort, Martin & Peperkamp 2015. Consonants are more important than vowels in the bouba-kiki effect. *Language and Speech* 58(2):247-266 | [10.1177/0023830914534951](https://doi.org/10.1177/0023830914534951) | consonant weight |
| Fredrickson & Kahneman 1993. Duration neglect in retrospective evaluations of affective episodes. *JPSP* 65(1):45-55 | [10.1037/0022-3514.65.1.45](https://doi.org/10.1037/0022-3514.65.1.45) | duration neglect |
| Fuchs, Schreier & van Osselaer 2015. The handmade effect: What's love got to do with it? *J Marketing* 79(2):98-110 | [10.1509/jm.14.0018](https://doi.org/10.1509/jm.14.0018) | handmade raises attractiveness |
| Gronier 2016. Measuring the first impression: Testing the validity of the 5 second test. *J Usability Studies* 12(1):8-25 | [UXPA journal](https://uxpajournal.org/author/guillaume-gronier) | the five-second test method (citation only) |
| Henderson, Giese & Cote 2004. Impression management using typeface design. *J Marketing* 68(4):60-72 | [10.1509/jmkg.68.4.60.42736](https://doi.org/10.1509/jmkg.68.4.60.42736) | six typeface dimensions and impressions |
| Kahneman, Fredrickson, Schreiber & Redelmeier 1993. When more pain is preferred to less: Adding a better end. *Psychological Science* 4(6):401-405 | [10.1111/j.1467-9280.1993.tb00589.x](https://doi.org/10.1111/j.1467-9280.1993.tb00589.x) | better end preferred |
| Klink 2000. Creating brand names with meaning: The use of sound symbolism. *Marketing Letters* 11(1):5-20 | [10.1023/A:1008184423824](https://doi.org/10.1023/A:1008184423824) | front vowels small, light, fast (via Yorkston & Menon) |
| Köhler 1929. *Gestalt Psychology*. Liveright | cited via Nielsen & Rendall 2011 | origin of the shape-word matching |
| Lindgaard, Fernandes, Dudek & Brown 2006. Attention web designers: You have 50 milliseconds to make a good first impression! *BIT* 25(2):115-126 | [10.1080/01449290500330448](https://doi.org/10.1080/01449290500330448) | appeal at 50 ms ≈ at 500 ms |
| Nielsen & Rendall 2011. The sound of round. *Can J Exp Psychol* 65(2):115-124 | [10.1037/a0022268](https://doi.org/10.1037/a0022268) | consonants track shape |
| Norman 2004. *Emotional Design: Why We Love (or Hate) Everyday Things*. Basic Books | [review record](https://doi.org/10.5860/choice.41-6846) | three levels |
| Osgood, Suci & Tannenbaum 1957. *The Measurement of Meaning*. University of Illinois Press | [publisher](https://www.press.uillinois.edu/books/?id=p745393) | semantic differential scales |
| Pracejus, Olsen & O'Guinn 2006. How nothing became something: White space, rhetoric, history, and meaning. *J Consumer Research* 33(1):82-90 | [10.1086/504138](https://doi.org/10.1086/504138) | white space read as prestige; meaning is historical |
| Ramachandran & Hubbard 2001. Synaesthesia: A window into perception, thought and language. *J Consciousness Studies* 8(12):3-34 | [Benjamins bibliography record](https://benjamins.com/online/emetbib/publications/9099) | named bouba/kiki |
| Redelmeier & Kahneman 1996. Patients' memories of painful medical treatments. *Pain* 66(1):3-8 | [10.1016/0304-3959(96)02994-6](https://doi.org/10.1016/0304-3959(96)02994-6) | peak and last minutes predict memory |
| Reinecke, Yeh, Miratrix et al. 2013. Predicting users' first impressions of website aesthetics with a quantification of perceived visual complexity and colorfulness. *CHI '13*:2049-2058 | [10.1145/2470654.2481281](https://doi.org/10.1145/2470654.2481281) | complexity and colourfulness; age and education effects |
| Schroll, Schnurr & Grewal 2018. Humanizing products with handwritten typefaces. *J Consumer Research* 45(3):648-672 | [10.1093/jcr/ucy014](https://doi.org/10.1093/jcr/ucy014) | handwritten type adds human presence |
| Sevilla & Townsend 2016. The space-to-product ratio effect. *J Marketing Research* 53(5):665-681 | [10.1509/jmr.13.0601](https://doi.org/10.1509/jmr.13.0601) | space raises perceived value and prestige |
| Shaikh, Chaparro & Fox 2006. Perception of fonts: Perceived personality traits and uses. *Usability News* 8(1) | [ERAU record](https://portfolio.erau.edu/en/publications/perception-of-fonts-perceived-personality-traits-and-uses/) | font personality by family |
| Silvia & Barona 2009. Do people prefer curved objects? *Empirical Studies of the Arts* 27(1):25-42 | [10.2190/EM.27.1.b](https://doi.org/10.2190/EM.27.1.b) | curvature with confounds controlled; expertise |
| Tractinsky, Katz & Ikar 2000. What is beautiful is usable. *Interacting with Computers* 13(2):127-145 | [10.1016/S0953-5438(00)00031-X](https://doi.org/10.1016/S0953-5438(00)00031-X) | aesthetics and perceived usability |
| Tuch, Presslaber, Stöcklin, Opwis & Bargas-Avila 2012. The role of visual complexity and prototypicality regarding first impression of websites. *IJHCS* 70(11):794-811 | [10.1016/j.ijhcs.2012.06.003](https://doi.org/10.1016/j.ijhcs.2012.06.003) | complexity and typicality at 17-50 ms |
| Tuch, Roth, Hornbæk, Opwis & Bargas-Avila 2012. Is beautiful really usable? *Computers in Human Behavior* 28(5):1596-1607 | [Google Research record](https://research.google/pubs/is-beautiful-really-usable-toward-understanding-the-relation-between-usability-aesthetics-and-affect-in-hci/) | usability changes aesthetics after use |
| Valdez & Mehrabian 1994. Effects of color on emotions. *J Exp Psychol: General* 123(4):394-409 | [10.1037/0096-3445.123.4.394](https://doi.org/10.1037/0096-3445.123.4.394) | saturation and brightness drive arousal and pleasure |
| Wang, Morgenstern & Dickerson 2025. Large language models that replace human participants can harmfully misportray and flatten identity groups. *Nature Machine Intelligence* | [10.1038/s42256-025-00986-z](https://doi.org/10.1038/s42256-025-00986-z) | limits of agents as raters |
| W3C 2023. Web Content Accessibility Guidelines (WCAG) 2.2 | [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/) | contrast, flashing, focus |
