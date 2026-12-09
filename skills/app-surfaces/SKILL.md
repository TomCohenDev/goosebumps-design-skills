---
name: app-surfaces
description: Use when designing, building or reviewing an app screen, SaaS product, dashboard, admin panel, editor, data table, settings page, command palette, navigation shell or internal tool (operate mode). Covers structure, every screen state, safety nets like undo, clarity for non-technical users, and the functional signature at the moment of value.
---

# App surfaces (operate mode)

Tools people use every day: fast, clear, forgiving, and memorable at the one moment the product delivers. Paths
below start at `${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin folder; if you read this file straight from the repo
and see it unfilled, it means the repo root. Start with `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"`.

## Clarity first

- **A non-technical person gets it at a glance.** Fewer elements; cut anything redundant (a "view members" list
  nobody asked for). Think through the flow before the screen.
- **Status in words, not spinners:** "found 12 passages, writing an answer…". Name what's happening and how far.
- **Copy:** no catchphrases; say what each control does (`guidelines/tom.md`, Copy).

## Structure

- **Navigation shell:** one clear primary nav; the current place always visible; no more than two levels.
- **Density:** a comfortable default; a compact mode where people scan many rows. Keep 24 px minimum targets.
- **Data tables:** sticky header, sort and filter, column control for wide data, bulk actions on selection,
  numbers in tabular figures and right-aligned, horizontal scroll on mobile (never a squashed table).
- **Keyboard-first** where people work all day: a command palette, shortcuts shown in tooltips and menus, focus
  that's always visible.

## Every state, designed

For each screen: **empty** (what it is, and the one action that fills it), **loading** (skeleton or status words,
never a blank), **error** (what happened, in plain words, and the way out), **partial** (some data failed), and
**no permission** (why, and who to ask). Missing states are this user's known weak spot: the critic checks them.

## Safety nets

- **Undo instead of confirm dialogs.** Do it, then offer undo in a toast. Confirm only what can't be undone
  (deleting an account, sending money), and say exactly what will happen.
- **Optimistic updates** with rollback and a clear message if the server refuses.
- **Toasts** that arrive and leave on their own; errors stay until dismissed.
- **Editors:** direct manipulation with snapping; clicking outside deselects; a change history and undo; resizable
  panels; padding at the canvas edges so a full-bleed element's edges stay visible; inputs and dropdowns that look
  designed, not default.

## Motion in tools

The frequency gate rules here (`motion-system`): no motion on actions used 100+ times a day or from the keyboard.
Transitions explain where things went (a dialog grows from its button); 70-250 ms; nothing in the path of a
repeated task.

## The functional signature

The value moment becomes the signature: the instant the product does its job (an answer written back in place, a
dialog that grows from its trigger, data that visibly settles into its new state, an APPROVED stamp). Expressive on
first use and milestones, instant after that. Invent it with `goosebump`.

## Hand-offs

Charts and KPI tiles: `dataviz`. Signup: `signup`. First run and empty-state onboarding: `onboarding`. Review:
`design-critic` (it renders and measures the screen).
