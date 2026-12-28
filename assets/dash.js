// Standalone replacement for the dashboard runtime the page was prototyped in.
// It provides only what the page uses: dash.data, dash.calc, dash.draw, dash.params,
// dash.setParams, dash.onData, dash.setLink and dash.colors. The page code itself is unchanged.
// Data files are listed in data/sources.json and loaded once with d3.csv (values stay strings,
// as the page expects; the page converts them with Number()).
(function () {
  'use strict';
  const sources = {};      // id -> { status, data }
  const calcs = {};        // id -> { inputs, fn }
  const calcCache = {};    // id -> { stamp, value }
  const draws = new Map(); // id -> fn(element)
  const listeners = [];
  let stamp = 0;

  const readParams = () => {
    const q = new URLSearchParams(location.search);
    return { type: q.get('type') || 'ALL' };
  };
  let params = readParams();

  // Charts size themselves from their container's width. A chart drawn while its tab is hidden
  // sees a width of 0, so each drawn element is watched and redrawn once its width changes
  // (tab shown, window resized).
  const drawnWidth = new WeakMap();
  const elementDraw = new WeakMap();
  const callDraw = (el, fn, id) => {
    drawnWidth.set(el, el.clientWidth);
    try { fn(el); } catch (err) { console.error('draw "' + id + '" failed', err); }
  };
  let pending = new Set(), frame = 0;
  const watcher = typeof ResizeObserver === 'function' ? new ResizeObserver((entries) => {
    for (const e of entries) {
      const w = e.target.clientWidth;
      if (w > 0 && w !== drawnWidth.get(e.target)) pending.add(e.target);
    }
    if (pending.size && !frame) frame = requestAnimationFrame(() => {
      const els = pending; pending = new Set(); frame = 0;
      for (const el of els) { const d = elementDraw.get(el); if (d) callDraw(el, d.fn, d.id); }
    });
  }) : null;
  const runDraw = (id) => {
    const fn = draws.get(id);
    if (!fn) return;
    for (const el of document.querySelectorAll('[data-draw="' + id + '"]')) {
      if (watcher && !elementDraw.has(el)) watcher.observe(el);
      elementDraw.set(el, { fn, id });
      callDraw(el, fn, id);
    }
  };
  const redrawAll = () => { for (const id of draws.keys()) runDraw(id); };

  const data = (id) => {
    if (calcs[id]) {
      const c = calcs[id];
      const ins = c.inputs.map((i) => data(i));
      const bad = ins.find((s) => s.status === 'error' || s.status === 'missing');
      if (bad) return { status: 'error', data: [] };
      if (ins.some((s) => s.status !== 'ok')) return { status: 'loading', data: [] };
      const hit = calcCache[id];
      if (hit && hit.stamp === stamp) return hit.value;
      let value;
      try { value = { status: 'ok', data: c.fn(...ins.map((s) => s.data)) }; }
      catch (err) { console.error('calc "' + id + '" failed', err); value = { status: 'error', data: [] }; }
      calcCache[id] = { stamp, value };
      return value;
    }
    return sources[id] || { status: 'missing', data: [] };
  };

  const notify = () => {
    stamp += 1;
    redrawAll();
    for (const cb of listeners) { try { cb(); } catch (err) { console.error(err); } }
  };

  window.dash = {
    colors: ['#257de0', '#e07a25', '#1f9e9a', '#c9a21a', '#b3489a', '#3f9a3f', '#7a5cc8', '#c83839'],
    data,
    calc(id, spec) { calcs[id] = { inputs: spec.inputs || [], fn: spec.fn }; },
    draw(id, fn) { if (fn) draws.set(id, fn); runDraw(id); },
    params: () => ({ ...params }),
    setParams(p) {
      params = { ...params, ...p };
      const q = new URLSearchParams(location.search);
      if (params.type && params.type !== 'ALL') q.set('type', params.type); else q.delete('type');
      const qs = q.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
      notify();
    },
    onData(cb) { listeners.push(cb); cb(); },
    setLink(tab) { history.replaceState(null, '', location.pathname + location.search + '#' + tab); },
  };

  // Load every data file listed in data/sources.json.
  const start = async () => {
    let manifest;
    try {
      manifest = await d3.json('data/sources.json');
    } catch (err) {
      console.error('could not load data/sources.json', err);
      return;
    }
    const ids = Object.keys(manifest.sources);
    for (const id of ids) sources[id] = { status: 'loading', data: [] };
    notify();
    await Promise.all(ids.map(async (id) => {
      try {
        sources[id] = { status: 'ok', data: await d3.csv(manifest.sources[id].file) };
      } catch (err) {
        console.error('could not load ' + manifest.sources[id].file, err);
        sources[id] = { status: 'error', data: [] };
      }
      notify();
    }));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
