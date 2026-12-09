---
name: motion-system
description: Use when adding or changing animation, transitions, hover or press feedback, scroll effects, page or view transitions, springs, 3D or canvas scenes, or when motion feels janky, abrupt, laggy or "too much". Gives the motion tokens, the rules for when things move at all, and how to build it so it's smooth, interruptible and has a designed reduced-motion version.
---

# Motion system

Motion that explains, feels physical and never lags, built on the user's house tokens. Paths below start at
`${CLAUDE_PLUGIN_ROOT}`, the Goosebumps plugin folder; if you read this file straight from the repo and see it
unfilled, it means the repo root. Run `node "${CLAUDE_PLUGIN_ROOT}/tools/taste.mjs"` first: the user's own motion
notes beat these defaults.

## Does it move at all?

1. **The frequency gate.** No motion on actions used 100+ times a day or triggered from the keyboard (opening a
   command menu, moving between list rows, typing). Those are instant. A signature on a daily tool is expressive on
   first use and milestones, instant after that.
2. **A nameable purpose**, or it doesn't move: **feedback** (press, hover, success), **spatial** (where something
   came from or went), **state** (on/off, loading, done), **explain** (a diagram that builds), or **delight**, for the
   one signature moment only.
3. **The page's motion approach** comes from `${CLAUDE_PLUGIN_ROOT}/dice/pools/page-motions.json` (still, a
   whole-screen opening, a scroll scene, the page as an object, one moment, ambient, section entrances, between views,
   type in motion, physics). "Still" is a real answer.
4. **Never the fade-up rise** (opacity from 0 plus a short slide up) as an entrance. It's the AI reflex the user
   ruled out; `shoot.mjs` and the showroom's `look.mjs` flag it.

## Tokens (the house defaults, from `guidelines/tom.md`)

```css
:root {
  --ease-reveal: cubic-bezier(.22, 1, .36, 1);   /* things arriving, revealing */
  --ease-pop:    cubic-bezier(.34, 1.56, .64, 1); /* overshoot pops: stickers, badges */
  --ease-write:  cubic-bezier(.5, 0, .3, 1);      /* pen strokes, drawing */
  --dur-press: 160ms;  --dur-hover: 160ms;
  --dur-enter: 380ms;  /* 300-450 ms when a page has entrances at all */
  --dur-exit: 170ms;   /* exits take 40-50% of the entrance */
}
```
Springs: stiffness 170-340, damping 12-20; bouncy only for stickers and pops. Arrive slow, leave quick.

## Building it

- **Choreography as a timeline comment**, including what doesn't move:
  `/* 0-0.7s plates slide in · 0.7s bar settles · 1.1s label writes · rest */`.
- **Interruptible:** CSS transitions (not keyframes) for UI state so a reversal mid-way doesn't jump; springs for
  gestures and drags. A drag follows the pointer exactly; only the lean eases.
- **Physical press feedback:** a small squash on press (scale .96-.98), shadow drops, lean while dragging.
- **Cheap properties only:** `transform`, `opacity`, `filter`, `clip-path`. No animating `width`, `height`, `top`,
  `left`, `margin`, or `box-shadow` on large areas. Pause loops off screen (IntersectionObserver) and when the tab
  is hidden.
- **Reduced motion is a designed version, not an off switch:** keep opacity and colour changes, drop spatial
  movement, rest on the finished frame. Everything must be visible at rest. A pinned scroll scene can become its
  chapters stacked as stills.
  ```css
  @media (prefers-reduced-motion: reduce) {
    .plate { animation: none; transform: none; }       /* rests where it lands */
    .toast { transition: opacity var(--dur-exit) linear; } /* state change stays */
  }
  ```
  In showroom mock-ups use `:root[data-motion="reduce"]` instead (the runtime sets it).
- **Endless loops** stop within 5 s or get a pause control (WCAG 2.2.2). Nothing flashes more than 3 times a second
  (2.3.1).
- **RTL:** mirror transforms and transform origins, draw paths right to left, slide from the reading start.
- **Libraries:** CSS and WAAPI first. Motion or GSAP when there's a real timeline or a scroll scrub. three.js or
  canvas for scenes. Rive or Lottie for illustrated loops. Read the library's own current docs for the API.

## Checking it

- Slow it to 10% (the showroom's speed control, or DevTools' animation panel) and watch for what's subtly wrong:
  a jump at the start, two things fighting, an ease that stops dead.
- `node "${CLAUDE_PLUGIN_ROOT}/tools/critic/shoot.mjs" <page>`: motion frames at 0.3, 1 and 3 s, the rest state,
  fade-ups, loops without a pause, page weight.
- On a mid-range phone, or with 4x CPU throttling: no dropped frames on the signature.

Code-level motion hygiene beyond this: `web-design-guidelines`. The signature moment itself: `goosebump`.
