---
name: native-surfaces
description: Use when designing, building or reviewing a mobile or desktop app UI - iOS, Android, Flutter, React Native, Capacitor, Tauri or Electron - including home screens, navigation, gestures, haptics, sheets, permission prompts, offline states and store screenshots.
---

# Native surfaces

Apps that feel made for the device in the hand. Paths below start at `${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin
folder; if you read this file straight from the repo and see it unfilled, it means the repo root. Start with
`node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"`; app rules from `app-surfaces` (states, undo, status words) apply
here too.

## Platform conventions

- **Follow the platform's patterns** (Apple's Human Interface Guidelines, Material 3): tab bars for 3-5 top-level
  places, stacks with a back gesture, sheets for focused tasks, the platform's own pickers and share sheet. Break a
  convention only for the signature, and say why.
- **Thumb zone:** primary actions in the bottom third, reachable one-handed; nothing important in the top corners
  on a tall phone.
- **Targets:** 44 x 44 pt (iOS) or 48 x 48 dp (Android) at minimum.
- **Safe areas:** respect notches, the home indicator and rounded corners; edge-to-edge backgrounds, inset content.

## Touch and physics

- **Gestures that can be discovered:** every swipe has a visible affordance or a button that does the same thing.
- **Haptics paired with press physics:** a light tick on selection changes, a firmer one on success or a snap
  point, a warning pattern on errors, always together with the visual squash or settle, never alone. (Missing in
  all of this user's native shells so far: add it.)
- **Platform springs** for gestures and **shared-element transitions** between list and detail.
- **Type scales with the user:** Dynamic Type and Android font scaling up to the largest accessibility sizes, with
  layouts that wrap instead of truncating.

## Device realities

- **Permission prompts** at the moment of need, after a sentence in the app's own UI that says why. Never at launch.
- **Offline and slow:** cached content first, a clear offline state, queued actions that sync later with a visible
  status.
- **Store screenshots** show the real UI doing its job, with one plain line each; no invented ratings or reviews.

## The native signature

The gesture people touch most, done at 120%: a spring swipe stack (the user's gomlin), a drag-to-spin object (the
user's tick3d tower). Invent it with `goosebump`, build it with `motion-system`, and pair it with haptics. Check it on
a real mid-range device: no dropped frames.
