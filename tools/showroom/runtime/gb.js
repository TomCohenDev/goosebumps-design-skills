// The showroom runtime (SPEC §6.9). Every mock-up loads it with <script src="/runtime/gb.js"></script>.
// It gives the showroom a handle on the mock-up: colour schemes, motion speed, reduced motion, element picking for
// likes and comments, die marks on drawn decisions, and comment pins. Mock-ups use three things from it:
//   :root[data-motion="reduce"]  instead of @media (prefers-reduced-motion), so the showroom can switch it
//   gb.now()                     a clock in ms that slows with the showroom's speed, for JS-driven animation
//   gb.reduced()                 true when the still version should show
// URL parameters work on their own too: ?scheme=<id>&mode=dark&motion=reduce&speed=0.25
(() => {
  if (window.gb) return;
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const state = { speed: 1, motion: null, scheme: null, mode: 'light', tokens: {}, draws: null, pins: [] };

  // Motion: the attribute every mock-up styles against.
  function setMotion(m) {
    state.motion = m === 'reduce' || m === 'full' ? m : null;
    root.dataset.motion = state.motion ?? (mq.matches ? 'reduce' : 'full');
    root.dispatchEvent(new CustomEvent('gb:motion', { detail: root.dataset.motion }));
  }
  mq.addEventListener('change', () => { if (!state.motion) setMotion(null); });
  setMotion(q.get('motion'));

  // Speed: Web Animations (CSS animations and transitions included) get the playback rate; JS animation uses gb.now().
  let clock = 0; let last = performance.now();
  const now = () => clock + (performance.now() - last) * state.speed;
  function setSpeed(s) {
    clock = now(); last = performance.now();
    state.speed = Math.max(0.01, Math.min(4, Number(s) || 1));
    root.style.setProperty('--gb-speed', String(state.speed));
    applyRate();
  }
  function applyRate() {
    if (!document.getAnimations) return;
    for (const a of document.getAnimations()) if (a.playbackRate !== state.speed) a.playbackRate = state.speed;
  }

  // Schemes: tokens are CSS custom properties on :root.
  function applyTokens(tokens) {
    for (const k of Object.keys(state.tokens)) if (!(k in tokens)) root.style.removeProperty(k);
    for (const [k, v] of Object.entries(tokens)) root.style.setProperty(k, v);
    state.tokens = { ...tokens };
  }
  function setScheme(scheme, mode = 'light', extra = {}) {
    state.scheme = scheme?.id ?? null; state.mode = mode;
    applyTokens({ ...(scheme ? scheme[mode] : {}), ...extra });
    root.dataset.scheme = state.scheme ?? '';
    root.dataset.mode = mode;
    root.style.colorScheme = mode;
  }
  function addStylesheet(href) {
    if (!href || document.querySelector(`link[data-gb-font="${CSS.escape(href)}"]`)) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href; l.dataset.gbFont = href;
    document.head.appendChild(l);
  }

  // The overlay: die marks and pins, drawn above the page without touching its layout.
  let layer = null;
  function overlay() {
    if (layer && layer.isConnected) return layer;
    layer = document.createElement('div');
    layer.setAttribute('data-gb-overlay', '');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483646;';
    document.body.appendChild(layer);
    return layer;
  }
  const DIE = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#111"/><circle cx="11" cy="5" r="1.4" fill="#111"/><circle cx="8" cy="8" r="1.4" fill="#111"/><circle cx="5" cy="11" r="1.4" fill="#111"/><circle cx="11" cy="11" r="1.4" fill="#111"/></svg>';
  const badgeStyle = 'position:absolute;display:flex;align-items:center;gap:4px;font:600 11px/1 system-ui,sans-serif;padding:3px 6px 3px 4px;border-radius:999px;background:#111;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35);white-space:nowrap;max-width:260px;overflow:hidden;text-overflow:ellipsis;';
  function render() {
    const l = overlay();
    l.textContent = '';
    if (state.draws) {
      for (const el of document.querySelectorAll('[data-gb-drawn]')) {
        const ids = el.getAttribute('data-gb-drawn').split(/\s+/).filter(Boolean);
        if (!ids.length) continue;
        const r = el === document.body ? { left: 8, top: 8 } : el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        const b = document.createElement('div');
        b.style.cssText = `${badgeStyle}left:${Math.max(4, r.left + 4)}px;top:${Math.max(4, r.top + 4)}px;`;
        const words = ids.map((id) => state.draws[id]?.word).filter(Boolean);
        b.innerHTML = DIE;
        b.append(` ${ids.length === 1 ? ids[0] : `${ids.length} drawn`}${words.length ? ` · ${words.join(', ')}` : ''}`);
        b.title = ids.map((id) => state.draws[id]?.label ?? id).join('\n');
        l.appendChild(b);
      }
    }
    state.pins.forEach((p, i) => {
      const el = find(p.selector);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const d = document.createElement('div');
      d.textContent = String(p.n ?? i + 1);
      d.style.cssText = `position:absolute;left:${Math.max(2, r.right - 14)}px;top:${Math.max(2, r.top - 10)}px;width:22px;height:22px;border-radius:50% 50% 50% 0;background:${p.kind === 'dislike' ? '#B42318' : p.kind === 'like' ? '#067647' : '#1D4ED8'};color:#fff;font:700 11px/22px system-ui,sans-serif;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.4);`;
      l.appendChild(d);
    });
  }
  function find(selector) {
    try { return selector ? document.querySelector(selector) : null; } catch { return null; }
  }

  // Picking an element: hover outline, click to choose, Escape to cancel.
  function selectorFor(el) {
    const anchor = el.closest('[data-gb-id]');
    const parts = [];
    let n = el;
    while (n && n !== anchor && n !== document.body && n.nodeType === 1) {
      const same = [...n.parentElement.children].filter((c) => c.tagName === n.tagName);
      parts.unshift(same.length > 1 ? `${n.tagName.toLowerCase()}:nth-of-type(${same.indexOf(n) + 1})` : n.tagName.toLowerCase());
      n = n.parentElement;
    }
    const head = anchor ? `[data-gb-id="${anchor.getAttribute('data-gb-id')}"]` : 'body';
    return parts.length ? `${head} > ${parts.join(' > ')}` : head;
  }
  function pick() {
    return new Promise((resolve) => {
      const box = document.createElement('div');
      box.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483647;outline:2px solid #1D4ED8;outline-offset:2px;background:rgba(29,78,216,.08);transition:all 60ms linear;';
      document.body.appendChild(box);
      const prevCursor = root.style.cursor; root.style.cursor = 'crosshair';
      let current = null;
      const over = (e) => {
        current = e.target;
        const r = current.getBoundingClientRect();
        Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      };
      const done = (val) => {
        removeEventListener('mouseover', over, true); removeEventListener('click', click, true); removeEventListener('keydown', key, true);
        box.remove(); root.style.cursor = prevCursor; resolve(val);
      };
      const click = (e) => {
        e.preventDefault(); e.stopPropagation();
        const el = e.target;
        const anchor = el.closest('[data-gb-id]');
        done({ id: anchor ? anchor.getAttribute('data-gb-id') : null, selector: selectorFor(el), text: (el.innerText || el.getAttribute('aria-label') || el.tagName.toLowerCase()).trim().replace(/\s+/g, ' ').slice(0, 120) });
      };
      const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); done(null); } };
      addEventListener('mouseover', over, true); addEventListener('click', click, true); addEventListener('keydown', key, true);
    });
  }

  // Sections, for scrolling directions together.
  function sectionAtTop() {
    const els = [...document.querySelectorAll('[data-gb-id]')].filter((e) => !e.parentElement.closest('[data-gb-id]'));
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0) return { id: el.getAttribute('data-gb-id'), fraction: r.height ? Math.min(1, Math.max(0, -r.top / r.height)) : 0 };
    }
    return null;
  }
  function scrollToSection(id, fraction = 0) {
    const el = document.querySelector(`[data-gb-id="${CSS.escape(id)}"]`);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + fraction * r.height, behavior: 'instant' });
    return true;
  }

  function loop() {
    applyRate();
    if (state.draws || state.pins.length) render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.gb = {
    now, reduced: () => root.dataset.motion === 'reduce',
    setMotion, setSpeed, setScheme, applyTokens, addStylesheet,
    setDraws(draws) { state.draws = draws; render(); },
    setPins(pins) { state.pins = pins ?? []; render(); },
    pick, sectionAtTop, scrollToSection,
    get state() { return { ...state }; },
  };

  // Standalone: ?scheme=&mode=&speed= read the manifest from the showroom server.
  if (q.get('speed')) setSpeed(q.get('speed'));
  if (q.get('scheme') || q.get('mode')) {
    fetch('/api/manifest').then((r) => r.json()).then(({ manifest }) => {
      const file = location.pathname.split('/').pop();
      const d = manifest?.directions?.find((x) => x.file === file);
      const s = d?.schemes?.find((x) => x.id === q.get('scheme')) ?? d?.schemes?.[0];
      if (s) setScheme(s, q.get('mode') === 'dark' ? 'dark' : 'light');
      root.dispatchEvent(new CustomEvent('gb:ready'));
    }).catch(() => {});
  }
})();
