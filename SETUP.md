# Setting up Goosebumps

This file is for the AI doing the setup. A person sets Goosebumps up by telling their AI "set up Goosebumps from
https://github.com/TomCohenDev/goosebumps-design-skills". They don't run anything themselves. You do every step,
and you tell them what you did at the end.

Goosebumps changes nothing outside two places: its own folder (`$GB`) and one folder per skill in the harness's
skills folder. No hooks, no global settings, no packages, no network after the clone.

## Setting it up

1. **Find the skills folder.** Claude Code: `~/.claude/skills`. Codex, Gemini CLI and Copilot CLI: `~/.agents/skills`.
   Another harness: its documented personal skills folder; if you can't find one, tell the person and stop.
2. **Check the machine.** You need `git` and Node 20 or newer (`node --version`). If Node is missing or older, tell
   the person what to install and stop. Node 22+ and a Chrome, Chromium or Edge are needed only for the showroom's
   look step; without them setup still works, and you say what's missing at the end.
3. **Put Goosebumps in its folder (`$GB`):** `~/.claude/goosebumps` (`~/.agents/goosebumps` for the other
   harnesses). If it's already there, `git pull` in it. Otherwise
   `git clone https://github.com/TomCohenDev/goosebumps-design-skills ~/.claude/goosebumps`. Clone fresh even when
   another clone exists on the machine, since a development clone may hold unfinished work. Use a different folder
   only when the person asks for one.
4. **Run the tests.** `npm test` in `$GB`. There's nothing to install first: no dependencies. Every test has to pass;
   the two browser tests skip on a machine without Chrome or Node 22, and that's fine. A full run takes about a
   minute. If anything fails, or the run is still going after 5 minutes, stop it (and any Chrome it started) and
   show the person the failing or last lines.
5. **Add the skills.** `node $GB/tools/setup.mjs --skills-dir <the skills folder>`. It copies each skill with `$GB`
   filled in and marks it as a Goosebumps skill. If it stops because a skill folder with the same name is already
   there and isn't a Goosebumps one, ask the person what to do; don't move or delete it yourself.
6. **Check.** `node $GB/tools/setup.mjs --skills-dir <the skills folder> --check` lists each skill and what the
   machine is missing.
7. **Tell the person**, in a few lines: where `$GB` is, which skills are set up, what's missing for the look step if
   anything, and that a new session picks the skills up. Then one line on what Goosebumps does: live design options
   in a local showroom where they scroll, recolour, compare, pick, mix and comment, and the AI reads their choices
   back (the `showroom` skill; `$GB/README.md` has the rest).

## Updating it

When the person asks to update Goosebumps: `git pull` in `$GB`, `npm test`, then step 5 again. Step 5 replaces only
the Goosebumps skills.

## Removing it

When the person asks to remove Goosebumps: `node $GB/tools/setup.mjs --skills-dir <the skills folder> --remove`
takes out the Goosebumps skills and nothing else. Then ask before deleting `$GB` itself, because projects keep their
own records in `.design/` and the person may want the folder for reference.

## Later skills

When a `design-critic` skill appears in `$GB/skills/`, it replaces the `design:design-critique` skill from Anthropic's
design plugin. That step will be added here when `design-critic` ships; until then, leave the design plugin alone.
