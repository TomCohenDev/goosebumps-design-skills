# Goosebumps design skills

**Goosebumps** is a design skill set for Claude: a UX/UI designer, design reviewer and constant design critic for
any UI (sites, SaaS apps, dashboards, mobile and desktop). The idea is design good enough to give people goosebumps.
This repo, `goosebumps-design-skills`, is where the set lives.

The set keeps the professional floor that good design skills already give, and adds what they leave out: for every
product, a **goosebump**, a signature moment invented from that product's own world (a bold animation, an unusual
interaction, a self-playing demo), checked for smoothness, clarity, accessibility and honesty.

**Setting it up:** it's a Claude Code plugin served straight from this repo. Type
`/plugin install goosebumps --marketplace TomCohenDev/goosebumps-design-skills` in Claude Code, or tell your AI "set
up Goosebumps from https://github.com/TomCohenDev/goosebumps-design-skills" ([`SETUP.md`](SETUP.md)). Nothing is
copied by hand.

**Status:** all eight skills are built: `showroom` (live options to scroll, slow down, recolour, compare, pick, mix and
comment on), `taste-log` (the user's feedback in their own words, carried into every later session and project),
`design-critic` (renders any page at three widths and measures alignment, contrast, tap targets, focus, dead links,
page weight and motion), `goosebump` (the signature moment), `motion-system`, `design-method` (the whole process,
brief to build), `app-surfaces` and `native-surfaces`. Under them: the 16.6% game (`tools/roll.mjs`), the style
atlas (194 styles), the feeling and colour guides, and the shared guidelines (`tom.md`, `floor.md`, `ai-tells.md`,
`wow-mechanisms.md`, `ledger.md`). 142 tests (`npm test`, Node 20+, no dependencies; the browser checks need Node 22+
and a local Chrome or Edge, and skip without them). The later skills were shipped without agent test runs and are
being tested in real use. The decision template and pools in `dice/` are drafts waiting for Tom's review.

- [`SPEC.md`](SPEC.md): what the set does, Tom's house taste, the goosebump method, the eight skills (including the
  showroom, where the user scrolls, recolours and picks live mock-ups), how they hand off to the skills already
  installed, and the test-first build plan.
- The research behind the spec (a survey of public design skills, a review of Tom's sites and apps, and his own
  design feedback) is kept private and isn't in this repo.

**The game.** 16.6% of every UI Goosebumps builds is decided by a script drawing from a real random source, never
by the AI. The AI's job is to make the best design it can with those pieces on the board. See SPEC.md §5.5.

Related: [claude-skills](https://github.com/TomCohenDev/claude-skills), Tom's curated skill set. This repo follows
its rules: known sources, pinned commits, read in full, one job per skill, no hooks.

## Licence

Free to use, copy, change and sell, with no credit required: [MIT No Attribution](LICENSE). The word data in
`dice/spaces/` keeps its own licences ([`NOTICE.md`](dice/spaces/NOTICE.md)).
