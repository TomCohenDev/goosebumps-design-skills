// The showroom page (SPEC §6.9): browse, watch, recolour, understand, decide. Choices go to the local server, which
// writes .design/choices.json; nothing here is the record. View settings are remembered per browser only.
(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  };
  const DEVICES = { desktop: { w: 1280, h: 800 }, phone: { w: 390, h: 844 } };
  const AXES = [
    ['mood', 'serious', 'playful'], ['temperature', 'cool, clinical', 'warm, human'], ['energy', 'calm', 'energetic'],
    ['make', 'mass-made', 'boutique, crafted'], ['price', 'accessible, everyday', 'premium, exclusive'], ['voice', 'quiet', 'bold'],
    ['hand', 'precise, machine', 'handmade, imperfect'], ['novelty', 'familiar', 'unique, strange'], ['risk', 'safe, trustworthy', 'edgy'],
    ['age', 'mature', 'youthful'],
  ];
  const KIND = { own: 'own', harmony: 'harmony', value: 'value', temperature: 'temperature', wild: 'wild card' };
  const DIE = '<svg class="die" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3" fill="currentColor" opacity=".15" stroke="currentColor" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="currentColor"/><circle cx="11" cy="5" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="5" cy="11" r="1.4" fill="currentColor"/><circle cx="11" cy="11" r="1.4" fill="currentColor"/></svg>';

  const saved = (() => { try { return JSON.parse(localStorage.getItem('gb-showroom') || '{}'); } catch { return {}; } })();
  const S = {
    data: null, choices: [], frames: new Map(),
    view: saved.view || 'grid', device: saved.device || 'desktop', sync: saved.sync ?? true, speed: 1,
    motion: 'full', mode: 'light', draws: false, scheme: {}, current: null, syncing: null, mixPreview: null,
  };
  const remember = () => { try { localStorage.setItem('gb-showroom', JSON.stringify({ view: S.view, device: S.device, sync: S.sync })); } catch { /* fine */ } };

  // ---------- server ----------
  async function load() {
    const [m, c] = await Promise.all([fetch('/api/manifest').then((r) => r.json()), fetch('/api/choices').then((r) => r.json())]);
    S.data = m; S.choices = c.events || [];
  }
  async function post(ev, okText) {
    try {
      const r = await fetch('/api/choices', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(ev) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || r.statusText);
      S.choices.push(j.saved);
      status(okText || 'Saved to .design/choices.json');
      renderDecide(); renderNotes(); pinAll();
      return j.saved;
    } catch (err) { status(`Not saved: ${err.message}`, true); return null; }
  }
  let statusTimer;
  function status(text, err = false) {
    const el = $('#status');
    el.textContent = text; el.className = `status on${err ? ' err' : ''}`;
    clearTimeout(statusTimer); statusTimer = setTimeout(() => { el.className = 'status'; }, err ? 6000 : 2600);
  }

  // ---------- helpers ----------
  const M = () => S.data.manifest;
  const dirs = () => M().directions || [];
  const dirById = (id) => dirs().find((d) => d.id === id);
  const letter = (i) => String.fromCharCode(65 + i);
  const letterOf = (id) => letter(dirs().findIndex((d) => d.id === id));
  const schemeOf = (d) => d.schemes.find((s) => s.id === S.scheme[d.id]) || d.schemes[0];
  const here = () => ({ gate: M().gate, round: M().round || 1 });
  const DECISIONS = new Set(['pick', 'mix', 'you-choose', 'ai-pick', 'another-round', 'approve', 'skip-gate', 'feeling']);
  const mine = (e) => e.gate === here().gate && e.round === here().round;
  const latestDecision = () => S.choices.filter((e) => mine(e) && DECISIONS.has(e.type)).at(-1);

  // ---------- controls ----------
  function seg(label, options, value, onChange) {
    const wrap = h('span', { class: 'ctl' }, h('span', { class: 'ctl-label' }, label));
    const g = h('span', { class: 'seg', role: 'group', 'aria-label': label });
    for (const [v, text] of options) {
      g.append(h('button', { type: 'button', 'aria-pressed': String(v === value), onclick: () => {
        for (const b of g.children) b.setAttribute('aria-pressed', 'false');
        g.querySelector(`[data-v="${v}"]`).setAttribute('aria-pressed', 'true');
        onChange(v);
      }, 'data-v': v }, text));
    }
    wrap.append(g);
    return wrap;
  }
  function renderControls() {
    const c = $('#controls'); c.textContent = '';
    c.append(
      seg('View', [['grid', 'Side by side'], ['single', 'One at a time']], S.view, (v) => { S.view = v; remember(); renderMain(); }),
      seg('Frame', [['desktop', 'Desktop'], ['phone', 'Phone']], S.device, (v) => { S.device = v; remember(); renderMain(); }),
      seg('Scroll', [['on', 'Together'], ['off', 'Apart']], S.sync ? 'on' : 'off', (v) => { S.sync = v === 'on'; remember(); }),
      seg('Speed', [['1', '100%'], ['0.25', '25%'], ['0.1', '10%']], String(S.speed), (v) => { S.speed = Number(v); eachGb((gb) => gb.setSpeed(S.speed)); }),
      seg('Motion', [['full', 'Full'], ['reduce', 'Reduced']], S.motion, (v) => { S.motion = v; eachGb((gb) => gb.setMotion(v)); }),
      seg('Mode', [['light', 'Light'], ['dark', 'Dark']], S.mode, (v) => { S.mode = v; for (const d of dirs()) applyScheme(d); }),
      seg('Draws', [['off', 'Hide'], ['on', 'Show']], S.draws ? 'on' : 'off', (v) => { S.draws = v === 'on'; for (const d of dirs()) applyDraws(d); }),
      h('button', { class: 'btn', type: 'button', onclick: () => { for (const d of dirs()) replay(d); } }, 'Replay all'),
    );
  }

  // ---------- frames ----------
  function eachGb(fn) { for (const f of S.frames.values()) { const gb = f.iframe.contentWindow?.gb; if (gb) fn(gb, f); } }
  function gbOf(d) { return S.frames.get(d.id)?.iframe.contentWindow?.gb; }
  function frameFor(d) {
    const dev = DEVICES[S.device];
    const wrap = h('div', { class: `frame-wrap ${S.device}` });
    const frame = h('div', { class: 'frame' });
    const iframe = h('iframe', { src: `/m/${encodeURIComponent(d.file)}`, title: `${letterOf(d.id)}: ${d.name}`, width: dev.w, height: dev.h, loading: 'eager' });
    frame.append(iframe); wrap.append(frame);
    const fit = () => {
      const avail = wrap.clientWidth - (S.device === 'phone' ? 32 : 0);
      const scale = Math.min(1, avail / dev.w);
      frame.style.transform = `scale(${scale})`;
      frame.style.width = `${dev.w}px`; frame.style.height = `${dev.h}px`;
      wrap.style.height = `${dev.h * scale + (S.device === 'phone' ? 20 : 0)}px`;
      if (S.device === 'phone') frame.style.marginRight = `${dev.w * (scale - 1)}px`;
      frame.style.marginBottom = `${dev.h * (scale - 1)}px`;
    };
    new ResizeObserver(fit).observe(wrap);
    iframe.addEventListener('load', () => whenReady(d, iframe));
    S.frames.set(d.id, { iframe, wrap });
    return wrap;
  }
  function whenReady(d, iframe, tries = 0) {
    const gb = iframe.contentWindow?.gb;
    if (!gb) { if (tries < 40) setTimeout(() => whenReady(d, iframe, tries + 1), 50); return; }
    gb.setSpeed(S.speed); gb.setMotion(S.motion);
    applyScheme(d); applyDraws(d); pin(d);
    iframe.contentWindow.addEventListener('scroll', () => onScroll(d), { passive: true });
  }
  function applyScheme(d) {
    const gb = gbOf(d); if (!gb) return;
    if (S.mixPreview && S.mixPreview.target === d.id) { gb.applyTokens(S.mixPreview.tokens); S.mixPreview.fonts.forEach((f) => gb.addStylesheet(f)); return; }
    gb.setScheme(schemeOf(d), S.mode);
  }
  function applyDraws(d) {
    const gb = gbOf(d); if (!gb) return;
    if (!S.draws) { gb.setDraws(null); return; }
    const draws = S.data.draws[d.id] || {};
    gb.setDraws(Object.fromEntries(Object.entries(draws).map(([id, x]) => [id, { label: x.label, word: x.value && x.value.closest ? x.value.closest : null }])));
  }
  function replay(d) {
    const f = S.frames.get(d.id); if (!f) return;
    f.iframe.contentWindow.location.reload();
  }
  function onScroll(d) {
    if (!S.sync || S.view !== 'grid') return;
    if (S.syncing && S.syncing !== d.id) return;
    const gb = gbOf(d); if (!gb) return;
    S.syncing = d.id;
    clearTimeout(onScroll.t); onScroll.t = setTimeout(() => { S.syncing = null; }, 150);
    const at = gb.sectionAtTop(); if (!at) return;
    eachGb((other, f) => { if (f !== S.frames.get(d.id)) other.scrollToSection(at.id, at.fraction); });
  }

  // ---------- pins and notes ----------
  const marksFor = (d) => S.choices.filter((e) => mine(e) && e.direction === d.id && ['like', 'dislike', 'comment'].includes(e.type));
  function pin(d) {
    const gb = gbOf(d); if (!gb) return;
    gb.setPins(marksFor(d).map((e, i) => ({ n: i + 1, selector: e.element && e.element.selector, kind: e.type })).filter((p) => p.selector));
  }
  function pinAll() { for (const d of dirs()) pin(d); }
  function notesList(d) {
    const ul = h('ul', { class: 'notes', 'data-notes': d.id });
    marksFor(d).forEach((e, i) => {
      const what = e.type === 'comment' ? `"${e.text}"` : e.type === 'like' ? 'Liked' : 'Disliked';
      const on = e.element ? ` · ${e.element.text ? `"${e.element.text.slice(0, 50)}"` : e.element.id || 'page'}` : ' · whole direction';
      ul.append(h('li', {}, h('span', { class: `n ${e.type}` }, String(i + 1)), `${what}${e.note ? ` "${e.note}"` : ''}`, h('span', { class: 'kind' }, on)));
    });
    return ul;
  }
  function renderNotes() { for (const d of dirs()) { const old = document.querySelector(`[data-notes="${d.id}"]`); if (old) old.replaceWith(notesList(d)); } }

  // ---------- marking an element ----------
  // Highlights the picked direction without reloading any frame (they keep their scroll and state).
  function markPicked() {
    const l = latestDecision();
    const id = l && ['pick', 'ai-pick', 'approve'].includes(l.type) ? l.direction : null;
    document.querySelectorAll('article.dir').forEach((el) => el.classList.toggle('picked', el.dataset.id === id));
  }
  // The frame's runtime, waiting up to 5 s while the frame (re)loads.
  async function readyGb(d) {
    for (let i = 0; i < 100; i++) { const gb = gbOf(d); if (gb) return gb; await new Promise((r) => setTimeout(r, 50)); }
    return null;
  }
  async function mark(d, card) {
    const gb = await readyGb(d);
    if (!gb) { status(`${letterOf(d.id)} hasn't loaded; try Replay, then mark again`, true); return; }
    card.classList.add('marking');
    status(`Click an element in ${letterOf(d.id)}. Esc cancels.`);
    S.frames.get(d.id).iframe.focus();
    const el = await gb.pick();
    card.classList.remove('marking');
    if (!el) { status('Cancelled'); return; }
    const dlg = $('#mark');
    $('#mark-title').textContent = `${letterOf(d.id)} · ${d.name}`;
    $('#mark-el').textContent = `${el.id ? `${el.id} › ` : ''}"${el.text}"`;
    $('#mark-text').value = '';
    const scheme = schemeOf(d).id;
    dlg.querySelectorAll('[data-kind]').forEach((b) => {
      b.onclick = async () => {
        const kind = b.dataset.kind;
        const text = $('#mark-text').value.trim();
        if (kind === 'comment' && !text) { $('#mark-text').focus(); return; }
        const ev = kind === 'comment' ? { type: 'comment', direction: d.id, element: el, text, scheme } : { type: kind, direction: d.id, element: el, scheme, note: text || undefined };
        if (await post(ev)) dlg.close();
      };
    });
    dlg.showModal();
  }
  function ask(title, label, onSave) {
    const dlg = $('#ask');
    $('#ask-title').textContent = title; $('#ask-label').textContent = label; $('#ask-text').value = '';
    $('#ask-ok').onclick = async () => { if (await onSave($('#ask-text').value.trim() || undefined)) dlg.close(); };
    dlg.showModal();
  }

  // ---------- cards ----------
  function feelTable(d) {
    const targets = (M().feeling && M().feeling.targets) || {};
    const panel = schemeOf(d).panel || null;
    const keys = AXES.map((a) => a[0]).filter((k) => targets[k] !== undefined || (panel && panel[k] !== undefined));
    if (!keys.length) return h('p', { class: 'hint' }, 'No feeling targets in the manifest.');
    const t = h('table', { class: 'feel' }, h('thead', {}, h('tr', {}, h('th', {}, 'Axis'), h('th', {}, 'Target'), h('th', {}, `Panel (${schemeOf(d).name || schemeOf(d).id})`))));
    const tb = h('tbody');
    for (const k of keys) {
      const tg = targets[k]; const p = panel ? panel[k] : undefined;
      const off = tg !== undefined && p !== undefined && Math.abs(p - tg) > 1.5;
      tb.append(h('tr', {}, h('td', {}, k), h('td', { class: 'num' }, tg ?? '–'), h('td', { class: `num${off ? ' off' : ''}` }, p ?? 'not rated', off ? ` (off by ${Math.abs(p - tg)})` : '')));
    }
    t.append(tb);
    return t;
  }
  function drawsList(d) {
    const draws = S.data.draws[d.id] || {};
    const ids = Object.keys(draws);
    if (!ids.length) return h('p', { class: 'hint' }, d.game ? 'Nothing drawn in this game.' : 'Not played on the game.');
    const ul = h('ul', { class: 'draws' });
    for (const id of ids.sort()) {
      const li = h('li', { html: DIE });
      li.append(h('code', {}, id), ' ', draws[id].label.slice(id.length + 2));
      ul.append(li);
    }
    return ul;
  }
  function schemeButtons(d, card) {
    const box = h('div', { class: 'schemes', role: 'group', 'aria-label': `${d.name} colour schemes` });
    for (const s of d.schemes) {
      const t = s[S.mode] || s.light;
      const b = h('button', { type: 'button', class: 'swatch', 'aria-pressed': String(schemeOf(d).id === s.id), title: `${s.name || s.id} (${KIND[s.kind] || s.kind})`, onclick: () => {
        S.scheme[d.id] = s.id;
        box.querySelectorAll('.swatch').forEach((x) => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        if (S.mixPreview && S.mixPreview.target === d.id) S.mixPreview = null;
        applyScheme(d);
        const feel = card.querySelector('[data-feel]'); if (feel) feel.replaceChildren(feelTable(d));
      } },
      h('span', { class: 'chips3' }, h('i', { style: `background:${t['--bg']}` }), h('i', { style: `background:${t['--accent']}` }), h('i', { style: `background:${t['--text']}` })),
      s.name || s.id, h('span', { class: 'kind' }, KIND[s.kind] || s.kind));
      box.append(b);
    }
    return box;
  }
  function card(d, i) {
    const picked = (() => { const l = latestDecision(); return l && (l.type === 'pick' || l.type === 'ai-pick' || l.type === 'approve') && l.direction === d.id; })();
    const el = h('article', { class: `dir${picked ? ' picked' : ''}`, 'data-id': d.id });
    const fromList = d.fromShortlist && (S.data.shortlist || []).some((c) => c.card === d.card);
    el.append(
      h('div', { class: 'dir-head' }, h('span', { class: 'letter', 'aria-hidden': 'true' }, letter(i)), h('h2', {}, d.name),
        d.card ? h('span', { class: 'chip' }, `${d.card}${d.family ? ` · ${d.family}` : ''}`) : null,
        fromList ? h('span', { class: 'chip drawn', html: `${DIE}from the drawn shortlist` }) : null),
      frameFor(d),
    );
    if (d.schemes.length > 1 || M().gate === 'direction') el.append(schemeButtons(d, el));
    if (d.pitch) el.append(h('p', { class: 'pitch' }, d.pitch));
    if (d.avoided) el.append(h('p', { class: 'avoided' }, h('b', {}, 'Avoided: '), d.avoided));
    if (d.motion && d.motion.approach) el.append(h('p', { class: 'avoided' }, h('b', {}, `Motion, ${d.motion.approach}: `), d.motion.idea || ''));
    if (Array.isArray(d.findings) && d.findings.length) el.append(h('details', { class: 'more', open: true }, h('summary', {}, `Critic's findings (${d.findings.length})`), h('ul', { class: 'findings' }, d.findings.map((f) => h('li', {}, f)))));
    el.append(
      h('details', { class: 'more' }, h('summary', {}, 'Feeling: targets and panel ratings'), h('div', { 'data-feel': '' }, feelTable(d))),
      h('details', { class: 'more' }, h('summary', { html: `${DIE}Drawn by the game (${Object.keys(S.data.draws[d.id] || {}).length})` }), drawsList(d)),
    );
    const actions = h('div', { class: 'actions' });
    if (M().gate === 'sections') actions.append(h('button', { type: 'button', class: 'btn primary', onclick: () => post({ type: 'approve', direction: d.id }, `Approved ${letter(i)}`) }, 'Approve'));
    else actions.append(h('button', { type: 'button', class: 'btn primary', onclick: async () => { if (await post({ type: 'pick', direction: d.id, scheme: schemeOf(d).id, mode: S.mode }, `Picked ${letter(i)} in ${schemeOf(d).name || schemeOf(d).id}`)) markPicked(); } }, 'Pick this'));
    actions.append(
      h('button', { type: 'button', class: 'btn', onclick: () => post({ type: 'like', direction: d.id, scheme: schemeOf(d).id }, `Liked ${letter(i)}`) }, 'Like'),
      h('button', { type: 'button', class: 'btn', onclick: () => post({ type: 'dislike', direction: d.id, scheme: schemeOf(d).id }, `Disliked ${letter(i)}`) }, 'Dislike'),
      h('button', { type: 'button', class: 'btn', onclick: () => mark(d, el) }, 'Mark an element'),
      h('button', { type: 'button', class: 'btn', onclick: () => replay(d) }, 'Replay'),
      h('a', { class: 'btn', href: `/m/${encodeURIComponent(d.file)}?scheme=${encodeURIComponent(schemeOf(d).id)}&mode=${S.mode}`, target: '_blank', rel: 'noopener' }, 'Open alone'),
    );
    el.append(actions, notesList(d));
    return el;
  }

  // ---------- main ----------
  function renderMain() {
    const main = $('#main'); main.textContent = ''; S.frames.clear();
    if (M().gate === 'feeling') { main.append(feelingForm()); return; }
    if (S.view === 'grid') {
      main.append(h('div', { class: 'grid' }, dirs().map((d, i) => card(d, i))));
    } else {
      S.current = dirById(S.current) ? S.current : dirs()[0]?.id;
      const tabs = h('div', { class: 'tabs', role: 'tablist' }, dirs().map((d, i) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(d.id === S.current), onclick: () => { S.current = d.id; renderMain(); } }, `${letter(i)} · ${d.name}`)));
      const i = dirs().findIndex((d) => d.id === S.current);
      main.append(h('div', { class: 'single' }, tabs, card(dirs()[i], i)));
    }
  }

  // ---------- decide ----------
  function describe(e) {
    if (!e) return 'Nothing decided yet at this gate.';
    const n = (id) => { const d = dirById(id); return d ? `${letterOf(id)} · ${d.name}` : id; };
    switch (e.type) {
      case 'pick': return `You picked ${n(e.direction)}, scheme ${e.scheme} (${e.mode}).`;
      case 'ai-pick': return `The AI picked ${n(e.direction)}, scheme ${e.scheme}: ${e.why}`;
      case 'you-choose': return 'You asked the AI to choose. It will pick and say why.';
      case 'another-round': return `You asked for another round${e.note ? `: "${e.note}"` : '.'}`;
      case 'approve': return `You approved ${n(e.direction)}.`;
      case 'skip-gate': return 'You skipped this gate.';
      case 'feeling': return 'Feeling brief saved.';
      case 'mix': return `Mix: ${[...Object.entries(e.sections).map(([s, id]) => `${s} from ${letterOf(id)}`), ...Object.entries(e.tokens).map(([g, v]) => (g === 'colour' ? `colour from ${letterOf(v.direction)} (${v.scheme})` : `${g} from ${letterOf(v)}`))].join(', ')}.`;
      default: return e.type;
    }
  }
  function select(options, value) {
    const s = h('select');
    for (const [v, t] of options) s.append(h('option', { value: v, selected: v === value }, t));
    return s;
  }
  function renderDecide() {
    const box = $('#decide'); box.textContent = '';
    box.append(h('h2', {}, 'Your decision'), h('div', { class: 'decision' }, describe(latestDecision())));
    if (M().gate === 'feeling') return;
    const savedFeeling = S.choices.filter((e) => e.type === 'feeling').at(-1);
    box.append(h('details', { class: 'more' },
      h('summary', {}, savedFeeling ? 'Feeling brief (yours, saved)' : 'Feeling brief (the AI\'s draft: adjust it)'),
      feelingForm(true)));
    const opts = dirs().map((d, i) => [d.id, `${letter(i)} · ${d.name}`]);
    if (M().gate === 'direction' && dirs().length > 1) {
      const grid = h('div', { class: 'mix' });
      const sel = {};
      for (const s of M().sections || []) { sel[s] = select(opts, dirs()[0].id); grid.append(h('label', {}, s), sel[s]); }
      const colourDir = select(opts, dirs()[0].id);
      const colourScheme = h('select');
      const fillSchemes = () => { colourScheme.textContent = ''; for (const s of dirById(colourDir.value).schemes) colourScheme.append(h('option', { value: s.id }, `${s.name || s.id} (${KIND[s.kind] || s.kind})`)); };
      colourDir.addEventListener('change', fillSchemes); fillSchemes();
      grid.append(h('label', {}, 'colour'), h('div', { class: 'two' }, colourDir, colourScheme));
      for (const g of ['type', 'shape', 'motion']) { sel[`t:${g}`] = select(opts, dirs()[0].id); grid.append(h('label', {}, g), sel[`t:${g}`]); }
      const recipe = () => ({
        type: 'mix',
        sections: Object.fromEntries((M().sections || []).map((s) => [s, sel[s].value])),
        tokens: { colour: { direction: colourDir.value, scheme: colourScheme.value, mode: S.mode }, ...Object.fromEntries(['type', 'shape', 'motion'].map((g) => [g, sel[`t:${g}`].value])) },
      });
      const preview = () => {
        const r = recipe();
        const target = r.sections[(M().sections || [])[0]] || dirs()[0].id;
        const cd = dirById(r.tokens.colour.direction);
        const tokens = { ...(cd.schemes.find((s) => s.id === r.tokens.colour.scheme)[S.mode]) };
        const fonts = [];
        const missing = [];
        for (const g of ['type', 'shape', 'motion']) {
          const src = dirById(r.tokens[g]);
          if (src.tokens && src.tokens[g]) Object.assign(tokens, src.tokens[g]); else if (src.id !== target) missing.push(`${g} (${letterOf(src.id)} lists no ${g} tokens)`);
          if (g === 'type' && src.fonts) fonts.push(...[].concat(src.fonts));
        }
        S.mixPreview = { target, tokens, fonts };
        S.view = 'single'; S.current = target; renderControls(); renderMain();
        status(missing.length ? `Previewing on ${letterOf(target)}; not shown: ${missing.join(', ')}` : `Previewing the token mix on ${letterOf(target)}`);
      };
      box.append(
        h('h2', {}, 'Mix'),
        h('p', { class: 'hint' }, 'Take each section and token group from any direction. Preview shows the colour, type, shape and motion tokens on the hero\'s direction; mixed sections are built in the next round.'),
        grid,
        h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'btn', onclick: preview }, 'Preview tokens'),
          h('button', { type: 'button', class: 'btn primary', onclick: () => post(recipe(), 'Mix saved') }, 'Save this mix'),
          S.mixPreview ? h('button', { type: 'button', class: 'btn', onclick: () => { S.mixPreview = null; renderMain(); } }, 'Clear preview') : null),
      );
    }
    box.append(
      h('h2', {}, 'Or'),
      h('div', { class: 'stack' },
        h('button', { type: 'button', class: 'btn', onclick: () => ask('You choose', 'Anything the AI should weigh? (optional)', (note) => post({ type: 'you-choose', note }, 'Saved: the AI will choose and say why')) }, 'You choose (the AI picks and says why)'),
        h('button', { type: 'button', class: 'btn', onclick: () => ask('Another round', 'What should the next round try?', (note) => post({ type: 'another-round', note }, 'Saved: another round')) }, 'Another round'),
        h('button', { type: 'button', class: 'btn', onclick: () => ask('Skip this gate', 'Why skip it? (optional)', (note) => post({ type: 'skip-gate', gate: M().gate, note }, 'Saved: gate skipped')) }, 'Skip this gate'),
      ),
      h('p', { class: 'hint' }, 'Everything you pick, like or comment on is saved to .design/choices.json, and the agent reads it at its next step.'),
    );
  }

  // ---------- gate 1: feeling ----------
  function feelingForm(compact = false) {
    const saved = S.choices.filter((e) => e.type === 'feeling').at(-1);
    const f = saved ? { ...M().feeling, targets: saved.targets, anti: saved.anti } : (M().feeling || {});
    const targets = { ...(f.targets || {}) };
    const form = h('form', { class: `feeling-form${compact ? ' compact' : ''}`, onsubmit: (e) => e.preventDefault() });
    if (!compact) form.append(h('h2', {}, 'How should it feel?'));
    form.append(h('p', { class: 'hint' },'Set each slider; leave the ones that don\'t matter in the middle. 1 and 7 are the ends.'));
    for (const [k, lo, hi] of AXES) {
      const v = targets[k] ?? 4;
      const out = h('output', {}, String(v));
      const input = h('input', { type: 'range', min: 1, max: 7, step: 1, value: v, 'aria-label': `${k}: ${lo} to ${hi}`, oninput: (e) => { out.textContent = e.target.value; targets[k] = Number(e.target.value); } });
      form.append(h('div', { class: 'axis' }, h('span', {}, lo), h('span', {}, input, ' ', out), h('span', {}, hi)));
    }
    const anti = h('input', { type: 'text', value: (f.anti || []).join(', '), 'aria-label': 'Anti-feelings, comma separated', style: 'width:100%;padding:6px;border:1px solid var(--line);border-radius:6px;background:var(--bg)' });
    form.append(h('label', {}, 'Never feel like (comma separated)'), anti);
    if (Array.isArray(f.examples) && f.examples.length) {
      form.append(h('h3', {}, 'Styles from the atlas near these positions'), h('div', { class: 'examples' }, f.examples.map((x) => h('div', {}, h('b', {}, x.card), x.family ? ` · ${x.family}` : '', x.note ? ` · ${x.note}` : ''))));
    }
    form.append(h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn primary', onclick: () => post({ type: 'feeling', targets: Object.fromEntries(Object.entries(targets).map(([k, v]) => [k, Number(v)])), anti: anti.value.split(',').map((x) => x.trim()).filter(Boolean) }, 'Feeling brief saved') }, 'Save the feeling brief')));
    return form;
  }

  // ---------- start ----------
  function renderBanner() {
    const b = $('#banner');
    const c = S.data.check;
    if (!c || c.ok) { b.hidden = true; return; }
    b.hidden = false; b.textContent = '';
    b.append(h('details', {}, h('summary', {}, `Not ready to show: ${c.problems.length} problem(s) from the showroom check`), h('ul', {}, c.problems.map((p) => h('li', {}, p)))));
  }
  async function start() {
    try { await load(); } catch (err) { $('#main').textContent = `Couldn't reach the showroom server: ${err.message}`; return; }
    if (!S.data.manifest) { $('#main').textContent = (S.data.check && S.data.check.problems[0]) || 'No manifest yet.'; return; }
    document.title = `Showroom · ${M().project || ''}`;
    $('#project').textContent = M().project || 'Showroom';
    $('#gate').textContent = `${M().gate} gate · round ${M().round || 1}`;
    $('#seed').textContent = S.data.seed ? `seed ${S.data.seed}` : '';
    renderControls(); renderBanner(); renderMain(); renderDecide();
  }
  start();
})();
