# Setting up Goosebumps

Goosebumps is a Claude Code plugin, and this repo is its own plugin marketplace, so Claude Code pulls it straight from
GitHub. Nothing is copied by hand and there is no installer.

**A person** types this once in Claude Code (2.1.275 or later):

```
/plugin install goosebumps --marketplace TomCohenDev/goosebumps-design-skills
```

or tells their AI "set up Goosebumps from https://github.com/TomCohenDev/goosebumps-design-skills".

## For the AI asked to set it up

1. **Check the machine.** Node 20 or newer (`node --version`); if it's missing or older, tell the person what to
   install and stop. Node 22+ and a Chrome, Chromium or Edge are needed only for the showroom's look step; without
   them everything else works, and you say what's missing at the end.
2. **Add the plugin**, in a shell:
   `claude plugin install goosebumps --marketplace TomCohenDev/goosebumps-design-skills --scope user`.
   If the `claude` command isn't there or you aren't allowed to run it, give the person the `/plugin install` line
   above to type, and wait.
3. **Check it:** `claude plugin list` shows `goosebumps`. The skills load in a new session (or after `/reload-plugins`)
   with a `goosebumps:` prefix, for example `goosebumps:showroom`.
4. **Tell the person**, in a few lines: it's set up, what's missing for the look step if anything, that a new session
   picks it up, and one line on what it does: live design options in a local showroom where they scroll, recolour,
   compare, pick, mix and comment, and the AI reads their choices back.
5. **Updates.** Claude Code versions this plugin by commit, so every push is an update. Automatic updates are off by
   default for GitHub marketplaces. Ask the person whether they want them on (`/plugin`, Marketplaces tab); otherwise
   update when they ask: `claude plugin marketplace update goosebumps-design-skills`, then
   `claude plugin update goosebumps@goosebumps-design-skills`, then a new session.

**Removing it:** `claude plugin uninstall goosebumps@goosebumps-design-skills` (and
`claude plugin marketplace remove goosebumps-design-skills`). Projects keep their own records in `.design/`.

## Other harnesses (Codex, Gemini CLI, Copilot CLI)

They don't read Claude Code plugins. Clone the repo anywhere, make its `skills/` folder visible in the harness's
skills folder (`~/.agents/skills`), and tell the agent once that `${CLAUDE_PLUGIN_ROOT}` in the skills means the clone's
folder.

## Retiring `design:design-critique`

Goosebumps' `design-critic` replaces the `design:design-critique` skill from Anthropic's design plugin, which
triggers on the same phrases. If that plugin is installed, ask the person, then add
`"Skill(design:design-critique)"` to `permissions.deny` in `~/.claude/settings.json` (back the file up first). The
rest of the design plugin stays. It takes effect in a new session; a call to the old skill is then refused with
"blocked by permission rules". To undo, remove that line.
