# Colour

How to choose, build and check colour for a Goosebumps design (SPEC.md §3.2, §6.9). Written for an agent in the
middle of a job: it has a feeling brief and needs palette decisions it can make and then check.

Every guideline carries a label. **[research]**: a peer-reviewed finding, with how far it generalises.
**[standard]**: WCAG or a CSS specification. **[convention]**: designers' practice that hasn't been tested. Most of
this file is convention; the labels say which parts aren't. The feeling axes and the agent-panel check live in
`guidelines/feeling.md`; this file only says what colour can do to them.

## 1. Order of work: function first, feeling second

1. **Assign meaning before choosing hues.** List what colour has to carry on this surface: states (error, warning,
   success, selected, disabled), categories (chart series, tags), focus, links, the primary action. [convention]
2. **One meaning per colour, everywhere.** If red means "error" in the form, it can't mean "new" on a badge or
   "brand" on a button. Keep a written role table in `DESIGN.md` (role → token → value) and give tokens role
   names (`--color-danger`), not hue names (`--red-500`). [convention]
3. **Never colour alone.** Every state carried by colour also has text, an icon, a shape or a position. This is a
   Level A requirement (§5). [standard]
4. **Then feeling.** Ground, neutrals, accent and secondary colours are tuned to the feeling brief (§6), inside
   the roles above. Tom's house rule agrees: one saturated accent on calm neutrals (SPEC.md §4).

## 2. Value structure before hue

- **Lightness carries the design.** Turn a screenshot greyscale (or squint). If the hierarchy, the primary action
  and the reading order still hold, the value structure works and hue is free to do mood. If they disappear, no
  hue choice will save it. Plan three to five value bands (ground, surface, line, muted text, ink) and know which
  band every element sits in. [convention; the greyscale check is common practice, not a tested method]
- **Pair preference leans on lightness contrast.** In lab ratings of colour pairs, liking for a pair rose with
  hue similarity and depended strongly on lightness contrast between the two colours (Schloss & Palmer 2011).
  [research: rated swatch pairs; says nothing about whole interfaces]
- **Proportions: dominant / secondary / accent.** Start from roughly 60% dominant (ground and large surfaces), 30%
  secondary (panels, type, illustration), 10% accent (the primary action, the one highlight). "60-30-10" is an
  interior-decorating rule of thumb, not a finding. Move the split on purpose. [convention]
- **How loud a palette feels** is mostly three dials: the accent's share of the area, its chroma, and the range of
  lightness in the whole palette. Loud: accent over ~15% of the area, chroma near the gamut edge, a full black-to-
  white range. Quiet: accent under ~5%, chroma under 0.10, most of the page within a narrow lightness band.
  [convention; the thresholds are starting points]

## 3. Harmony

Harmony schemes are hue relationships on a colour wheel. They are conventions from painting and colour-theory
teaching. One controlled study helps calibrate them: pair harmony and pair preference both **rose with hue
similarity**, pairs of strongly contrasting hues were judged neither harmonious nor preferable, but a figure colour
was liked more as its hue contrast with the background grew (Schloss & Palmer 2011) [research: rated swatch
pairs; a starting point, not a law]. Read that as: similar hues for large areas, hue contrast for the small accent.

| Scheme | Hue relationship (OKLCH h) | What it tends to read as [convention] |
|---|---|---|
| Monochrome | one hue, many lightness and chroma steps | calm, unified, controlled; can feel flat without a strong value structure |
| Analogous | hues within ~30-60° of each other | cohesive, natural, low tension; the safest for large areas |
| Complementary | two hues ~180° apart | high tension and vivid at full chroma; works as ground + small accent, fights when used 50/50 |
| Split-complementary | base hue plus the two hues ~150° and ~210° from it | contrast with less clash than a straight complement |
| Triadic | three hues ~120° apart | lively, playful, busy; needs one dominant and two minor |

Rules of use [convention]: one hue dominates and the others are smaller or lower in chroma; judge harmony on the
real layout, not a swatch strip; state colours sit outside the harmony and keep their meaning.

## 4. Building palettes in OKLCH

### Why OKLCH

OKLCH is the polar form of Oklab (Ottosson 2020): **L** lightness 0-1, **C** chroma (0 is grey; in sRGB the most
vivid blues reach about 0.31, most hues less), **h** hue in degrees. Oklab was designed to predict perceived
lightness, chroma and hue well, so that one can change without moving the others. His post shows the older
models' problems: in HSV, yellow, magenta and cyan look much lighter than red and blue at the same "value", and
CIELAB predicts blue hues badly. [standard: OKLCH is specified in CSS Color 4; the model was published as a blog
post, not a peer-reviewed paper]

What this buys in practice:
- **Equal L steps look like equal steps**, so a ramp built on L is even without hand-tuning.
- **Contrast becomes roughly predictable from L.** In HSL, `hsl(60 100% 50%)` (#FFFF00) is 1.07:1 on white and
  `hsl(240 100% 50%)` (#0000FF) is 8.59:1, at the same "lightness". In OKLCH, six hues at L 0.55, C 0.12 all land
  between 4.43:1 and 5.18:1 on white. Close, not equal: WCAG luminance is a different model, so **always compute
  the ratio**. (All ratios in this file come from `tools/roll/color.mjs`.)
- **Hue stays put** when you change L or C, so a lighter accent is still the same colour family.

### In CSS [standard]

- `oklch(L C h)` and `color-mix()` are Baseline widely available (across browsers since May 2023, per MDN).
- **Relative colour syntax**, `oklch(from var(--accent) calc(l + 0.1) c h)`, is Baseline newly available since
  16 September 2024 (Chrome 125, Firefox 128, Safari 18) and expected to be widely available on 16 March 2027
  (web-features). Use it for derived tokens behind `@supports`, with a precomputed value as the fallback.
- **Gamut.** OKLCH can name colours outside sRGB. Display P3 screens show more chroma; others get a gamut-mapped
  version with lower chroma (CSS Color 4). Write the sRGB value as the default and widen only inside
  `@media (color-gamut: p3)` (Baseline widely available since February 2023). Check contrast on the sRGB value
  too, since sRGB screens show that value or a mapped one.

```css
:root {
  --ground:  oklch(0.97 0.008 250);          /* #F1F6FA */
  --ink:     oklch(0.22 0.012 250);          /* #161B20, 15.9:1 on ground */
  --accent:  oklch(0.575 0.2306 30);         /* #E11100, 4.51:1 on ground (solved, see below) */
  --accent-hover: oklch(0.52 0.2 30);        /* precomputed fallback */
  --accent-tint: color-mix(in oklch, var(--accent) 12%, var(--ground));
}
@supports (color: oklch(from red l c h)) {
  :root { --accent-hover: oklch(from var(--accent) calc(l - 0.055) calc(c * 0.87) h); }
}
@media (color-gamut: p3) {
  :root { --accent: oklch(0.575 0.26 30); }  /* more chroma on P3; re-check contrast */
}
```

### Worked example: a neutral ramp

A cool neutral at h 250. L steps of 0.07-0.10, with chroma tapered at both ends so the lightest and darkest steps
stay in gamut. Contrast computed with the repo script (WCAG 2 ratio).

| Step | oklch | Hex | vs white | vs step 50 | vs step 950 | Use |
|---|---|---|---|---|---|---|
| 50 | 0.97 0.008 250 | #F1F6FA | 1.09 | 1.00 | 17.55 | light ground |
| 100 | 0.93 0.012 250 | #E2E9F0 | 1.22 | 1.13 | 15.59 | surface, dark-mode text |
| 200 | 0.86 0.018 250 | #C8D2DD | 1.53 | 1.41 | 12.47 | hairline on light |
| 300 | 0.77 0.022 250 | #AAB6C2 | 2.06 | 1.90 | 9.26 | disabled (no contrast rule) |
| 400 | 0.67 0.024 250 | #8A97A4 | 2.98 | 2.74 | 6.40 | muted text on dark |
| 500 | 0.57 0.024 250 | #6D7985 | 4.45 | 4.09 | 4.30 | borders of inputs on light (3:1 passes) |
| 600 | 0.48 0.022 250 | #545F6A | 6.52 | 5.99 | 2.93 | muted text on light |
| 700 | 0.39 0.020 250 | #3D4650 | 9.59 | 8.81 | 1.99 | secondary text |
| 800 | 0.30 0.016 250 | #282F36 | 13.55 | 12.45 | 1.41 | dark surface (elevated) |
| 900 | 0.22 0.012 250 | #161B20 | 17.33 | 15.93 | 1.10 | ink, dark surface |
| 950 | 0.17 0.010 250 | #0C1014 | 19.09 | 17.55 | 1.00 | dark ground |

Note step 500: 4.45:1 on white, just under the text floor, even though L 0.57 "looks" mid-grey. That is why the
ratio is computed, not guessed.

### Worked example: an accent solved for contrast

`tools/roll/color.mjs` already does this for the game's drawn accent (SPEC.md §5.5): for a hue, it walks L from 0
to 1 in steps of 0.005, takes the most chroma that fits in sRGB at each L, and keeps the most vivid one that still
reaches 4.5:1 on the ground. Roll defaults: light ground `#FFFFFF`, dark ground `#121212` (`--ground`,
`--dark-ground`). It checks the WCAG 2 ratio only, and only sRGB.

For hue 30 (a red-orange) on the ramp above:
- on step 50 (#F1F6FA): `oklch(0.575 0.2306 30)` = **#E11100**, 4.51:1
- on step 950 (#0C1014): `oklch(0.63 0.2527 30)` = **#FE1500**, 4.84:1

The solver maximises chroma, so it lands on the gamut edge. That is right for "the most vivid accent that passes";
it is not always right for dark mode (§8). Use the same method for any accent you choose yourself: fix h, then
solve L and C against every ground the accent will sit on.

## 5. Contrast and colour vision

### WCAG 2.2: the requirement [standard]

WCAG 2.2 is a W3C Recommendation (current edition dated 12 December 2024). The floor in this repo is AA:

| Criterion | Level | Rule |
|---|---|---|
| 1.4.3 Contrast (Minimum) | AA | text and images of text 4.5:1; large text (18 pt, or 14 pt bold) 3:1 |
| 1.4.11 Non-text Contrast | AA | 3:1 against adjacent colours for visual information needed to identify UI components and states, and for parts of graphics needed to understand the content |
| 1.4.1 Use of Color | A | colour is not the only visual means of conveying information, indicating an action, prompting a response or distinguishing an element |
| 2.4.13 Focus Appearance | AAA | focus indicator area at least a 2 CSS px perimeter, 3:1 between focused and unfocused states |

2.4.7 (AA) only requires focus to be visible; aim for the 2.4.13 numbers anyway with a 2 px ring in accent or
ink [convention]. Inactive controls are exempt from 1.4.11; Tom's "no faded text" rule still applies.

### APCA: an informative second check

APCA (Accessible Perceptual Contrast Algorithm) reports **Lc** values and ties the contrast needed to font size
and weight, which the WCAG 2 ratio ignores. Its documentation suggests Lc 90 preferred for body text (Lc 75
minimum for body columns at 18 px/400), Lc 60 for other content text (24 px/400 or 16 px bold), Lc 45 for large
headlines and fine pictograms, Lc 30 for placeholder and disabled text, Lc 15 as the floor for anything visible.

Status, carefully: APCA is **not part of WCAG 2.2** and is not a W3C standard. Its documentation is written by its
author, an invited expert, as personal opinion. WCAG 3 is a **Working Draft** (latest dated 10 September 2026); its
text-contrast requirement reads "[contrast measure to be determined]" and an editor's note says the algorithm "is
yet to be determined". The W3C's own overview (updated 16 November 2026) says WCAG 3 isn't expected to be a
finished standard for a few years, won't supersede WCAG 2, and recommends meeting WCAG 2.2 now.

Use: pass WCAG 2.2 first, always. Then run APCA as a second look. It is most useful for thin or small text and for
dark mode; if a pair passes WCAG but sits far below the Lc guide for its size and weight, raise the contrast or
enlarge the type. Never ship a pair that fails WCAG 2.2 because it passes APCA.

### Colour vision deficiency: what to check

About 1 in 12 men have a colour vision deficiency, far fewer women (NEI). Red-green types are the most common
(deuteranomaly most of all); blue-yellow types are less common; full monochromacy is rare (NEI). Check:

1. **Simulate** protanopia, deuteranopia, tritanopia and achromatopsia (Chrome DevTools: Rendering → Emulate vision
   deficiencies) on every state and every chart.
2. **State pairs differ in lightness**, not only hue. An error red and a success green at the same L collapse for
   red-green CVD; separate them by at least 0.15 L, or carry the state in an icon and a word. [convention]
3. **Charts:** more than about five categorical series can't be told apart by hue alone; add direct labels,
   patterns or position. (The `dataviz` skill owns chart palettes.) [convention]
4. **Links in body text** are underlined, or differ from surrounding text by 3:1 and gain a non-colour cue on
   hover and focus. [convention]

## 6. Feeling from colour: what the research supports

Read this section as a source of **hypotheses to test in the design**, then check them with the agent panel and
people (`guidelines/feeling.md`). Colour research mostly uses swatches, chips or fictitious logos rated by student
or online samples. It tells you which way a dial tends to push, not what a finished page will feel like.

### The findings

- **Valdez & Mehrabian 1994** [research: Munsell colour chips, not screens; regression on rated emotion]. Saturation
  and brightness had "strong and consistent effects"; hue effects were weaker. Their standardised equations:
  Pleasure = .69 brightness + .22 saturation; Arousal = −.31 brightness + .60 saturation; Dominance = −.76
  brightness + .32 saturation. So: lighter colours read more pleasant and *calmer*; more saturated colours read
  more arousing; darker, saturated colours read more dominant. At the hue level, the most arousing hues were
  green-yellow, blue-green and green, and the least were purple-blue and yellow-red, which is not the popular
  "red excites, blue calms" story.
- **Gorn, Chattopadhyay, Yi & Dahl 1997** [research: one experiment on print ads, between-subjects, plus a survey of
  managers]. Higher-value (lighter) colours increased liking for the ad, through feeling relaxed. Higher chroma
  increased feelings of excitement, which also raised liking. Hue was manipulated too; the abstract reports results
  for value and chroma only.
- **Palmer & Schloss 2010, ecological valence** [research: rated colour swatches]. People like colours associated
  with things they like (blues with clear sky and clean water) and dislike colours associated with things they
  dislike (browns with faeces and rotten food). Meaning comes from objects and experience, so what a colour is
  attached to on the page can change it.
- **Elliot & Maier, colour-in-context theory** (2012; reviewed 2014) [research: a theory, with mixed evidence].
  Colour carries meaning, and the meaning and response depend on the physical and psychological context. Their
  2014 review calls the literature "nascent" and says boundary conditions and real-world generalisability need
  much more work before recommendations are warranted. Elliot (2015) adds that much of it is underpowered, which
  inflates effect sizes, and that colour is usually controlled at the device rather than the spectral level.
- **The replication problem** [research]. Elliot et al. 2007 reported that seeing red before a test lowered scores.
  A 2020 meta-analysis of 67 effect sizes (Gnambs) found no difference for anagram and knowledge tests, a small
  effect for reasoning tests, much larger effects in early studies than later ones, and **no evidential value after
  correcting for publication bias**. Larsson & von Stumm (2015, 200 British adults) found no effect of red on
  intelligence test scores. Pre-registered replications of "red makes people more attractive" found d = 0.09 and
  d = −0.09 (Lehmann & Calin-Jageman 2017). Treat single-study colour effects on behaviour as unproven.
- **Labrecque & Milne 2012** (online 2011) [research: four studies with fictitious brand logos shown on screen;
  full text not checked here]. Study 1 linked hues to Aaker's (1997) brand personality dimensions (sincerity,
  excitement, competence, sophistication, ruggedness); Study 2 tested saturation and value as amplifiers. The title
  findings are red → excitement and blue → competence. Secondary summaries add white/pink → sincerity,
  black/purple → sophistication, brown → ruggedness; those are unverified against the paper.

### Mapped to the axes (hypotheses, not rules)

| Axis | Colour hypothesis to try | Support |
|---|---|---|
| Energy (calm ↔ energetic) | raise chroma for energy; lighter, lower-chroma palettes for calm. Lightness alone tends to *lower* arousal | [research] Valdez & Mehrabian; Gorn et al. |
| Voice (quiet ↔ bold) | darker values plus higher chroma read more dominant; wide lightness range and a large accent area read loud | [research] for dominance (V&M); [convention] for range and area |
| Mood (serious ↔ playful) | lighter and more saturated reads more pleasant; more hues reads playful (SPEC's "2 colours restrained, 5+ playful") | [research] pleasure (V&M); [convention] palette size |
| Temperature (cool ↔ warm) | tint neutrals toward h 50-90 for warm, 220-260 for cool; warm accents | [convention]; hue-level effects are the weakest in the research |
| Price (everyday ↔ premium) | fewer hues, low-chroma neutrals, deep values, one restrained accent; black and purple are the reported "sophistication" hues | [convention]; Labrecque & Milne pairing unverified |
| Risk (safe ↔ edgy) | safe: category-familiar hues, moderate chroma, conventional state colours; edgy: unexpected hue pairs, chroma at the gamut edge, clashing complements | [convention]; blue → competence is one study's logo finding |
| Age (mature ↔ youthful) | youthful: high chroma, light grounds, more hues; mature: muted chroma, deeper values | [convention] |

The other axes (make, hand, novelty) are carried more by texture, type and shape than by colour; see
`guidelines/feeling.md`.

### Myths, and why each is weak

| Claim | Why it's weak |
|---|---|
| "Blue means trust" | Hue effects are the weakest in the research; the closest finding (blue → competence) comes from fictitious logos in one set of studies, and measures ratings, not trusting behaviour. In a category where every competitor is blue, blue reads "default", not "trustworthy" [convention]. |
| "Red increases appetite" | Repeated in reviews (Singh 2006 lists it as something managers can do), but this guide found no primary experiment to check. Colour-in-context says the meaning depends on the setting. |
| "Red lowers performance / red is the avoid colour" | No evidential value after publication-bias correction (Gnambs 2020); a 200-adult test found nothing (Larsson & von Stumm 2015). |
| "Red makes people more attractive" | Pre-registered replications found effects near zero (Lehmann & Calin-Jageman 2017). |
| "Warm colours excite, cool colours calm" | Saturation and brightness drive arousal more than hue; at the hue level, green-yellow, blue-green and green were the most arousing (Valdez & Mehrabian 1994). |
| "62-90% of a snap judgement is based on colour alone" | Stated in Singh 2006, which is a literature review, not a study that measured it. |
| "Colour raises brand recognition by 80%" | Widely repeated, attributed to a Loyola University Maryland study; no primary source could be found. Don't cite it. |
| "Orange is cheap, purple is luxury, green is eco" | Category and culture conventions, not properties of the hue (§7). They can be true in one market and wrong in the next. |

## 7. Culture and context

- **Context sets meaning.** The same red is danger on a dashboard, appetite on a food site (nightwing-ph.com) and
  energy on a sports page. That's colour-in-context theory's main claim; the weaker part is how strongly the
  meaning then changes behaviour. [research for the claim; convention for the examples]
- **Mostly shared, partly local.** 4,598 people from 30 nations associated 20 emotions with 12 colour terms; the
  patterns were highly similar across nations (average r = .88), yet nation still predicted associations beyond
  the shared pattern, and similarity was higher between nations that are linguistically or geographically close
  (Jonauskaite et al. 2020). [research: colour *words*, not colour patches]
- **A documented local difference: yellow and joy.** Across 6,625 people in 55 countries, people living farther
  from the equator and in rainier countries were more likely to associate yellow with joy (Jonauskaite et al.
  2019). [research: colour words and emotion terms]
- **Brand colour meanings vary across markets.** An eight-country study found both shared and different colour
  meanings and preferences (Madden, Hewett & Roth 2000). [research; the abstract doesn't list the specific
  differences, so none are claimed here]
- **Category beats wheel.** In practice the strongest meaning a colour has is what competitors in the category
  already use. Look at 6-10 real competitors before deciding, and decide on purpose whether to match or break the
  category colour. For other markets (Hebrew included), check meanings with people from that market; lists of
  "what colours mean in country X" are rarely sourced. [convention]

## 8. Dark mode

Design dark mode as a second palette. Apple: dark-mode colours "aren't necessarily inversions" of light ones.

- **Elevation by lightness.** Apple uses two background sets in iOS dark mode: dimmer *base* colours for what
  recedes, brighter *elevated* colours for what comes forward. Material lightens surfaces at higher elevation,
  because shadows are less visible on dark grounds (first with primary-tinted overlays, now with tonal surface
  roles). In OKLCH: raise surface L by about 0.03 per level (ramp steps 950 → 900 → 800 above). [platform guidance]
- **No pure black ground.** Material uses dark grey instead of black, citing shadow visibility and eye strain for
  light text, with `#121212` as the bottom layer (also the roll script's default dark ground). [platform guidance]
- **Soften the brightest whites.** Material sets high-emphasis text at 87% opacity, medium at 60%, disabled at 38%;
  Apple suggests slightly darkening images with white backgrounds so they don't glow. In OKLCH, use ink around L
  0.90-0.93 rather than 1.0 (step 100 above is 15.6:1 on step 950). [platform guidance; the L range is convention]
- **Desaturate accents.** Material's codelab says saturated colours "visually vibrate" against dark backgrounds.
  The solver's dark accent (#FE1500, C 0.25) is the most vivid option; `oklch(0.72 0.15 30)` = #F47C6B is calmer
  at 7.22:1 on step 950. Lower C by 20-40%, raise L to keep contrast, keep a drawn hue (§9). [platform guidance;
  the percentages are convention]
- **Contrast floor is the same.** Apple asks for at least 4.5:1 and suggests striving for 7:1 for custom colours,
  especially small text. Run APCA here too (§5).

## 9. Scheme variants for the showroom

SPEC.md §6.9 gives each mock-up 3-5 colour schemes. Build them as token sets over the same role table, so one
switch swaps the palette in light and dark. Recipes below assume the direction's palette is written in OKLCH as
ground, surfaces, line, muted, ink, secondary hue(s) h_s and accent (L_a, C_a, h_a).

**Fixed across every scheme:**
- **A drawn accent hue.** If the 16.6% game (SPEC.md §5.5) drew the accent, h_a stays the same in every scheme. L_a
  and C_a are re-solved per ground (that's how the roll script already gives a light and a dark value). Only Tom
  can veto the draw, with `--veto`. If the AI chose the accent, the schemes may move it.
- **State colours keep their meaning** (red-family error, green-family success, and so on); only their L and C are
  re-solved for each ground.
- **The floor.** Every scheme passes §5 in light and dark before it's shown: text 4.5:1 (large 3:1), components
  and focus 3:1, CVD simulation clean. A scheme that fails is fixed or dropped, never shown with a note.

| Scheme | What moves | By how much |
|---|---|---|
| 1. Direction's own | nothing | the palette the direction was designed in |
| 2. Harmony variant | h_s (secondary hues) and the neutral tint hue | switch harmony: complementary (h_a + 180) → analogous (h_a ± 30-45); analogous → split-complementary (h_a + 150 and h_a + 210); any → triadic (h_a ± 120). Keep every token's L and C; re-solve L where contrast fails |
| 3. Value variant | L of ground, surfaces, ink; C of accent | **flip**: light ground L 0.95-0.98 ↔ dark ground L 0.15-0.20, surfaces +0.03 L per elevation, ink L 0.90-0.93, accent C −20-40%. **Or deep-tone**: ground L 0.30-0.40 with C 0.04-0.08 in the dominant hue, ink L ≥ 0.93, accent re-solved on that ground |
| 4. Temperature variant | neutral tint hue and C; h_s | warm: neutrals to h 50-90, C +0.005-0.015; cool: neutrals to h 220-260. Secondary hues rotate 20-40° the same way. Accent fixed if drawn |
| 5. Wild card | ground hue and C, proportions | a ground hue at least 90° from every hue in the direction's own palette, or a chromatic ground (C 0.08-0.15) where the direction used neutrals, or swap the 60/30 roles. Accent and states as above |

A worked catch: moving the step-50 ground of §4 to a warm tint (`oklch(0.97 0.008 70)` = #F9F4EF) drops the
solved hue-30 accent from 4.51:1 to **4.49:1**. Any change to a ground means re-solving every colour that sits on
it. The roll script's solver does this for one hue against one ground; run it per scheme and per ground.

Each scheme ships with the agent panel's ratings next to the feeling targets (SPEC.md §6.9; the panel protocol is
in `guidelines/feeling.md`). A miss of more than 1.5 points is a critic finding, shown next to the scheme.

## 10. Sources

How each was checked: **abstract** = abstract read via OpenAlex or the publisher record, with authors, year, venue
and DOI confirmed; **page** = the page opened and the cited text found.

| Source | Link | Supports | Checked |
|---|---|---|---|
| Valdez, P., & Mehrabian, A. (1994). Effects of color on emotions. *J. Exp. Psych.: General*, 123(4), 394-409 | [doi:10.1037/0096-3445.123.4.394](https://doi.org/10.1037/0096-3445.123.4.394) | saturation and brightness vs pleasure, arousal, dominance; hue weaker | abstract |
| Gorn, G. J., Chattopadhyay, A., Yi, T., & Dahl, D. W. (1997). Effects of color as an executional cue in advertising. *Management Science*, 43(10), 1387-1400 | [doi:10.1287/mnsc.43.10.1387](https://doi.org/10.1287/mnsc.43.10.1387) | value → relaxation → liking; chroma → excitement → liking | abstract |
| Palmer, S. E., & Schloss, K. B. (2010). An ecological valence theory of human color preference. *PNAS*, 107(19), 8877-8882 | [doi:10.1073/pnas.0906172107](https://doi.org/10.1073/pnas.0906172107) | preferences follow liked and disliked associated objects | abstract |
| Schloss, K. B., & Palmer, S. E. (2011). Aesthetic response to color combinations: preference, harmony, and similarity. *Atten. Percept. Psychophys.*, 73(2), 551-571 | [doi:10.3758/s13414-010-0027-0](https://doi.org/10.3758/s13414-010-0027-0) | harmony and pair preference rise with hue similarity; lightness contrast; figure-ground hue contrast | abstract |
| Elliot, A. J., & Maier, M. A. (2012). Color-in-context theory. *Advances in Experimental Social Psychology*, 45, 61-125 | [doi:10.1016/B978-0-12-394286-9.00002-0](https://doi.org/10.1016/B978-0-12-394286-9.00002-0) | the theory (described via Elliot 2015) | metadata only; content from Elliot 2015 |
| Elliot, A. J., & Maier, M. A. (2014). Color psychology. *Annual Review of Psychology*, 65, 95-120 | [doi:10.1146/annurev-psych-010213-115035](https://doi.org/10.1146/annurev-psych-010213-115035) | literature "nascent"; generalisability unproven | abstract |
| Elliot, A. J. (2015). Color and psychological functioning: a review. *Frontiers in Psychology*, 6, 368 | [doi:10.3389/fpsyg.2015.00368](https://doi.org/10.3389/fpsyg.2015.00368) | context premise; underpowered studies; device-level colour control | page |
| Elliot, A. J., Maier, M. A., Moller, A. C., Friedman, R., & Meinhardt, J. (2007). Color and psychological functioning: the effect of red on performance attainment. *JEP: General*, 136(1), 154-168 | [doi:10.1037/0096-3445.136.1.154](https://doi.org/10.1037/0096-3445.136.1.154) | the original red-impairs-performance claim | abstract |
| Gnambs, T. (2020). Limited evidence for the effect of red color on cognitive performance: a meta-analysis. *Psychonomic Bulletin & Review*, 27(6), 1374-1382 | [doi:10.3758/s13423-020-01772-1](https://doi.org/10.3758/s13423-020-01772-1) | no evidential value after bias correction | abstract |
| Larsson, E. E. C., & von Stumm, S. (2015). Seeing red? *Intelligence*, 48, 133-136 | [doi:10.1016/j.intell.2014.11.007](https://doi.org/10.1016/j.intell.2014.11.007) | null red effect, 200 adults | page (LSE repository) |
| Lehmann, G. K., & Calin-Jageman, R. J. (2017). Is red really romantic? *Social Psychology*, 48(3), 174-183 | [doi:10.1027/1864-9335/a000296](https://doi.org/10.1027/1864-9335/a000296) | pre-registered replications near zero | abstract |
| Labrecque, L. I., & Milne, G. R. (2012). Exciting red and competent blue. *J. Academy of Marketing Science*, 40(5), 711-727 (online 2011) | [doi:10.1007/s11747-010-0245-y](https://doi.org/10.1007/s11747-010-0245-y) | hue → brand personality; saturation and value as amplifiers | abstract summary and metadata; full text paywalled; per-hue pairings beyond the title not verified |
| Aaker, J. L. (1997). Dimensions of brand personality. *J. Marketing Research*, 34(3), 347-356 | [doi:10.1177/002224379703400304](https://doi.org/10.1177/002224379703400304) | the five dimensions | abstract |
| Singh, S. (2006). Impact of color on marketing. *Management Decision*, 44(6), 783-789 | [doi:10.1108/00251740610673332](https://doi.org/10.1108/00251740610673332) | source of the "62-90%" and appetite claims (a review) | abstract |
| Jonauskaite, D., et al. (2020). Universal patterns in color-emotion associations. *Psychological Science*, 31(10), 1245-1260 | [doi:10.1177/0956797620948810](https://doi.org/10.1177/0956797620948810) | 30 nations, r = .88, nation still predicts | abstract |
| Jonauskaite, D., et al. (2019). The sun is no fun without rain. *J. Environmental Psychology*, 66, 101350 | [doi:10.1016/j.jenvp.2019.101350](https://doi.org/10.1016/j.jenvp.2019.101350) | yellow-joy varies with latitude and rain | page (White Rose repository) |
| Madden, T. J., Hewett, K., & Roth, M. S. (2000). Managing images in different cultures. *J. International Marketing*, 8(4), 90-107 | [doi:10.1509/jimk.8.4.90.19795](https://doi.org/10.1509/jimk.8.4.90.19795) | colour meanings differ and overlap across 8 countries | abstract |
| Ottosson, B. (2020, 23 Dec). A perceptual color space for image processing | [bottosson.github.io/posts/oklab](https://bottosson.github.io/posts/oklab/) | Oklab's goals; HSV and CIELAB problems | page |
| W3C (2024). WCAG 2.2, Recommendation, edition of 12 Dec 2024 | [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/) | 1.4.1, 1.4.3, 1.4.11, 2.4.7, 2.4.13 | page |
| W3C (2026). WCAG 3.0 Working Draft, 10 Sep 2026 | [w3.org/TR/wcag-3.0](https://www.w3.org/TR/wcag-3.0/) | contrast measure "to be determined" | page |
| W3C WAI. WCAG 3 Introduction (updated 16 Nov 2026) | [w3.org/WAI/.../wcag3-intro](https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/) | years from done; won't supersede WCAG 2 | page |
| APCA documentation, "Why APCA" | [git.apcacontrast.com/documentation/WhyAPCA](https://git.apcacontrast.com/documentation/WhyAPCA) | Lc guide values; author's own opinion | page |
| MDN, web-features and W3C CSS Color 4 (Candidate Recommendation Draft, 7 Dec 2026) | [oklch](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch) · [color-mix](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix) · [relative colors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors) · [color-gamut](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/color-gamut) · [web-features: relative-color](https://web-platform-dx.github.io/web-features-explorer/features/relative-color/) · [css-color-4](https://www.w3.org/TR/css-color-4/) | syntax; Baseline dates (relative colour newly available 2024-09-16, widely 2027-03-16); gamut mapping lowers chroma | page |
| Apple HIG: Dark Mode | [developer.apple.com/.../dark-mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) | not inversions; base vs elevated; 4.5:1, strive for 7:1; soften whites | page (via its JSON) |
| Material Components for Android: Dark theme | [github.com/material-components/.../Dark.md](https://github.com/material-components/material-components-android/blob/master/docs/theming/Dark.md) | dark grey not black; lighter surfaces at higher elevation | page |
| Google codelab: Design a dark theme with Material and Figma | [codelabs.developers.google.com/.../design-material-darktheme](https://codelabs.developers.google.com/codelabs/design-material-darktheme) | `#121212`; saturated colours vibrate; 87/60/38% text | page |
| National Eye Institute: Color blindness; Types of CVD | [nei.nih.gov/.../color-blindness](https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness) | about 1 in 12 men; red-green most common | page |
| `tools/roll/color.mjs` (this repo) | `tools/roll/color.mjs` | accent solver; all computed ratios in this file | code read and run |
