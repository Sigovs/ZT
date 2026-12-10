/* ZT · inventory.html, the listing page (SRP_VDP_DIRECTION.md §3; search added 10 Dec 2026).
   Alex, 10 Dec 2026: "nam nuzhen search bar kak s drop downs tak i key word". A template for any stock, not only the 11 studio cars:
   one search band (a keyword field over a row of dropdowns, every list built from the stock with its counts), the active filters as
   straight tags with Clear all, the sentence that says honestly what is shown and of how many, sort, 24 cars a page, Compare.
   Everything lives in the URL (replaceState, so Back leaves the page and a link shares the state).
   ?test=scale adds inventory-test.js: ~60 INVENTED cars for checking the layout and the filters at scale, marked on screen.
   Data: inventory-data.js; the card: cards.js; the dropdowns: listbox.js. Without script the page is the default list in the markup. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const D = window.ZT_INVENTORY, C = window.ZTCards, P = window.ZTPop;
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 900px)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const sayEl = $('[data-say]'), status = $('[data-status]'), back = $('[data-back]');
  const lots = $('[data-lots]'), cmpEl = $('[data-cmp]'), emptyEl = $('[data-empty]'), errEl = $('[data-error]'), controls = $('[data-controls]');

  if (!D || !C || !P || !Array.isArray(D.cars)) {   // the data did not arrive: never "0 cars"
    sayEl.textContent = 'The inventory could not be loaded';
    lots.hidden = true; errEl.hidden = false; if (controls) controls.hidden = true; $$('[data-refine-open]').forEach(k => { k.hidden = true; });
    return;
  }
  const TEST = new URLSearchParams(location.search).get('test') === 'scale' && D.testCount > 0;
  const ALL = TEST ? D.cars.slice() : D.cars.filter(c => !c.test);   // the TEST cars never enter the default listing
  const N = ALL.length, PAGE = 24;
  const READ = ALL.filter(c => !c.testData).length;
  const brands = Object.fromEntries(D.brands.map(b => [b.key, b]));
  const esc = C.esc;
  const slug = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const mid = c => `${c.brand}~${slug(c.model)}`;
  const nfmt = n => n.toLocaleString('en-US');
  const short$ = n => (n >= 1e6 ? '$' + (Math.round(n / 1e5) / 10).toString().replace(/\.0$/, '') + 'M' : n >= 1e3 ? '$' + Math.round(n / 1e3) + 'k' : '$' + n);
  const LIVE = 'https://www.charlottemclaren.com/all-inventory/';   // the feed the 24 Nov counts came from (the homepage finder's)
  const liveURL = b => LIVE + `?make=%5B${encodeURIComponent(b.name.toUpperCase())}%5D&main=make`;
  const ARROW_OUT = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
  const X = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7 7 17M7 7l10 10"/></svg>';

  /* ---------- what the stock holds: every list below is built from it ---------- */
  const makeOf = Object.fromEntries(ALL.map(c => [c.brand, c.make]));
  const modelOf = Object.fromEntries(ALL.map(c => [mid(c), c.model]));
  const bodyOf = Object.fromEntries(ALL.filter(c => c.body).map(c => [slug(c.body), c.body]));
  const COND = { new: c => c.condition === 'New', 'pre-owned': c => c.condition === 'Used', certified: c => c.certified === true };
  const COND_NAME = { new: 'New', 'pre-owned': 'Pre-owned', certified: 'Certified' };

  // the keyword: year, make, model, trim, colors, body, stock number, VIN, condition; every word typed must be found
  const HAY = new Map(ALL.map(c => {
    const h = norm([c.year, c.make, c.model, c.trim, c.body, c.exterior, c.interior, c.stock, c.vin, c.listingNo, C.cond(c.condition), c.condition, c.drivetrain, c.transmission].filter(Boolean).join(' '));
    return [c, h + ' ' + h.replace(/[\s\-–·/]+/g, '')];
  }));
  const words = q => norm(q).split(/\s+/).filter(Boolean);
  const qMatch = (c, q) => words(q).every(w => HAY.get(c).includes(w.replace(/[\-–]/g, '')) || HAY.get(c).includes(w));

  /* ---------- state, from and to the URL ---------- */
  const q = new URLSearchParams(location.search);
  const list = k => (q.get(k) || '').split(',').map(s => s.trim()).filter(Boolean);
  const range = (k, ok) => { const m = /^(\d*)-(\d*)$/.exec(q.get(k) || ''); if (!m) return [null, null]; const a = m[1] ? +m[1] : null, b = m[2] ? +m[2] : null; return [ok(a) ? a : null, ok(b) ? b : null]; };
  const state = {
    q: (q.get('q') || '').slice(0, 80),
    make: [...new Set([...list('make'), ...list('brand')])].filter(k => makeOf[k]),
    model: list('model').filter(k => modelOf[k]),
    year: range('year', v => v != null && v > 1900 && v < 2100),
    price: range('price', v => v != null && v > 0),
    miles: [1000, 5000, 10000, 25000, 50000].includes(+q.get('miles')) ? +q.get('miles') : null,
    body: list('body').filter(k => bodyOf[k]),
    condition: COND[q.get('condition')] ? q.get('condition') : '',
    sort: C.SORTS[q.get('sort')] ? q.get('sort') : 'price-desc',
    page: Math.max(1, Math.min(50, parseInt(q.get('page'), 10) || 1)),
    compare: (q.get('compare') || '').split(',').filter(id => ALL.some(c => c.id === id)).slice(0, 3)
  };
  state.model.forEach(m => { const k = m.split('~')[0]; if (!state.make.includes(k)) state.make.push(k); });   // a model ticks its make
  if (!state.compare.length) { try { state.compare = (JSON.parse(sessionStorage.getItem('zt-cmp')) || []).filter(id => ALL.some(c => c.id === id)).slice(0, 3); } catch (e) { /* none */ } }
  let comparing = q.has('compare') && state.compare.length >= 2;
  const anyFilter = (s = state) => !!(s.q || s.make.length || s.model.length || s.year[0] != null || s.year[1] != null || s.price[0] != null || s.price[1] != null || s.miles != null || s.body.length || s.condition);
  const rangeParam = ([a, b]) => (a == null && b == null ? '' : `${a == null ? '' : a}-${b == null ? '' : b}`);
  const parseRange = v => { const m = /^(\d*)-(\d*)$/.exec(v || ''); return m ? [m[1] ? +m[1] : null, m[2] ? +m[2] : null] : [null, null]; };
  function params() {
    const p = new URLSearchParams();
    if (TEST) p.set('test', 'scale');
    if (state.q) p.set('q', state.q);
    if (state.condition) p.set('condition', state.condition);
    if (state.make.length) p.set('make', state.make.join(','));
    if (state.model.length) p.set('model', state.model.join(','));
    if (rangeParam(state.year)) p.set('year', rangeParam(state.year));
    if (rangeParam(state.price)) p.set('price', rangeParam(state.price));
    if (state.miles != null) p.set('miles', state.miles);
    if (state.body.length) p.set('body', state.body.join(','));
    if (state.sort !== 'price-desc') p.set('sort', state.sort);
    if (state.page > 1) p.set('page', state.page);
    return p;
  }
  function writeURL() {
    const p = params();
    if (comparing) p.set('compare', state.compare.join(','));
    try { sessionStorage.setItem('zt-cmp', JSON.stringify(state.compare)); } catch (e) { /* private window */ }
    const s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    // the vehicle page's "back" keeps this query and knows how many cars it led from
    const b = params(); b.delete('page');
    try { sessionStorage.setItem('zt-srp', 'inventory.html' + (b.toString() ? '?' + b : '')); sessionStorage.setItem('zt-srp-n', String(shown().length)); } catch (e) { /* private window */ }
  }

  /* ---------- matching: each filter can be left out, which is how every list counts what a click would return ---------- */
  function match(c, s = state, skip = '') {
    if (skip !== 'q' && s.q && !qMatch(c, s.q)) return false;
    if (skip !== 'condition' && s.condition && !COND[s.condition](c)) return false;
    if (skip !== 'make' && skip !== 'model' && (s.make.length || s.model.length)) {
      if (!s.make.includes(c.brand)) return false;
      const mine = s.model.filter(m => m.startsWith(c.brand + '~'));
      if (mine.length && !mine.includes(mid(c))) return false;
    }
    if (skip === 'model' && s.make.length && !s.make.includes(c.brand)) return false;
    if (skip !== 'year') { if (s.year[0] != null && c.year < s.year[0]) return false; if (s.year[1] != null && c.year > s.year[1]) return false; }
    if (skip !== 'price' && (s.price[0] != null || s.price[1] != null)) {
      if (c.price == null) return false;   // "Price on request" cannot be said to be inside a range
      if (s.price[0] != null && c.price < s.price[0]) return false; if (s.price[1] != null && c.price > s.price[1]) return false;
    }
    if (skip !== 'miles' && s.miles != null && (c.miles == null || c.miles >= s.miles)) return false;
    if (skip !== 'body' && s.body.length && !(c.body && s.body.includes(slug(c.body)))) return false;
    return true;
  }
  const shown = () => ALL.filter(c => match(c)).sort(C.SORTS[state.sort]);
  const without = k => ALL.filter(c => match(c, state, k));

  /* ---------- the filters: one dropdown each ---------- */
  const FIVE = D.brands.map(b => b.key);
  const FILTERS = [
    {
      key: 'condition', label: 'Condition', kind: 'single',
      options() {
        const base = without('condition');
        return [{ value: '', label: 'Any condition', count: base.length },
          ...Object.keys(COND).map(k => ({ value: k, label: COND_NAME[k], count: base.filter(COND[k]).length, keep: k === 'certified' }))];
      },
      value: () => (state.condition ? COND_NAME[state.condition] : ''),
      selected: v => v === state.condition,
      pick(v) { state.condition = v; }
    },
    {
      key: 'make', label: 'Make', kind: 'multi',
      options() {
        const base = without('make'), keys = Object.keys(makeOf);
        const five = FIVE.filter(k => keys.includes(k)), rest = keys.filter(k => !FIVE.includes(k)).sort((a, b) => makeOf[a].localeCompare(makeOf[b]));
        const row = k => ({ value: k, label: makeOf[k], count: base.filter(c => c.brand === k).length });
        if (!rest.length) return five.map(row);
        return [...five.map(row), { divider: true }, ...rest.map(row)];   // the five first, then every other make; a hairline between
      },
      value: () => (state.make.length === 1 ? makeOf[state.make[0]] : state.make.length ? `${state.make.length} makes` : ''),
      selected: v => state.make.includes(v),
      pick(v) {
        const i = state.make.indexOf(v);
        if (i >= 0) { state.make.splice(i, 1); state.model = state.model.filter(m => !m.startsWith(v + '~')); }   // a make unticked drops its models
        else state.make.push(v);
      },
      clear() { state.make = []; state.model = []; }
    },
    {
      key: 'model', label: 'Model', kind: 'multi',
      options() {
        const base = without('model');
        const pool = ALL.filter(c => !state.make.length || state.make.includes(c.brand));
        const ids = [...new Set(pool.map(mid))];
        const byMake = {};
        ids.forEach(id => { const k = id.split('~')[0]; (byMake[k] = byMake[k] || []).push(id); });
        const mk = Object.keys(byMake).sort((a, b) => (FIVE.includes(b) - FIVE.includes(a)) || (FIVE.indexOf(a) - FIVE.indexOf(b)) || makeOf[a].localeCompare(makeOf[b]));
        const row = id => ({ value: id, label: modelOf[id], count: base.filter(c => mid(c) === id).length });
        if (mk.length === 1) return byMake[mk[0]].sort((a, b) => modelOf[a].localeCompare(modelOf[b], 'en', { numeric: true })).map(row);
        return mk.flatMap(k => [{ group: makeOf[k] }, ...byMake[k].sort((a, b) => modelOf[a].localeCompare(modelOf[b], 'en', { numeric: true })).map(row)]);
      },
      value: () => (state.model.length === 1 ? modelOf[state.model[0]] : state.model.length ? `${state.model.length} models` : ''),
      selected: v => state.model.includes(v),
      pick(v) {
        const i = state.model.indexOf(v);
        if (i >= 0) state.model.splice(i, 1);
        else { state.model.push(v); const k = v.split('~')[0]; if (!state.make.includes(k)) state.make.push(k); }   // a model ticks its make
      },
      clear() { state.model = []; }
    },
    { key: 'year', label: 'Year', kind: 'slider' },
    { key: 'price', label: 'Price', kind: 'slider' },
    {
      key: 'miles', label: 'Mileage', kind: 'single',
      options() {
        const base = without('miles');
        const rows = [1000, 5000, 10000, 25000, 50000].map(t => ({ value: String(t), label: `Under ${nfmt(t)} mi`, count: base.filter(c => c.miles != null && c.miles < t).length }));
        return [{ value: '', label: 'Any mileage', count: base.length }, ...rows.filter(o => (o.count && o.count < base.length) || +o.value === state.miles)];
      },
      value: () => (state.miles != null ? `Under ${nfmt(state.miles)} mi` : ''),
      selected: v => (v === '' ? state.miles == null : +v === state.miles),
      pick(v) { state.miles = v === '' ? null : +v; }
    },
    {
      key: 'body', label: 'Body style', kind: 'multi',
      options() {
        const base = without('body');
        return Object.keys(bodyOf).sort((a, b) => bodyOf[a].localeCompare(bodyOf[b])).map(k => ({ value: k, label: bodyOf[k], count: base.filter(c => c.body && slug(c.body) === k).length }));
      },
      value: () => (state.body.length === 1 ? bodyOf[state.body[0]] : state.body.length ? `${state.body.length} styles` : ''),
      selected: v => state.body.includes(v),
      pick(v) { const i = state.body.indexOf(v); if (i >= 0) state.body.splice(i, 1); else state.body.push(v); },
      clear() { state.body = []; }
    }
  ];
  // a filter with nothing to choose between (one body style in the whole stock, no prices) is not drawn
  // the condition is the tabs above the search; the sliders are drawn on their own
  const live = FILTERS.filter(f => f.kind !== 'slider' && f.key !== 'condition' && (f.key === 'make' || f.options().filter(o => !o.group && !o.divider).length > 1));

  /* ---------- drawing the dropdowns ---------- */
  const filtersEl = $('[data-filters]');
  const dd = {};   // key -> { box, pop, lists: [listbox api, ...] }
  $('[data-dds]', filtersEl).innerHTML = live.map(f => {
    const id = 'f-' + f.key;
    // a multi-choice list keeps one quiet word at its foot, Clear; a single choice applies at once and closes, no foot
    const foot = f.kind === 'multi' ? '<div class="dd__foot"><button class="dd__clear" type="button" data-clear>Clear</button></div>' : f.foot ? '<p class="dd__note" data-foot hidden></p>' : '';
    return `<div class="dd dd--filter" data-dd="${f.key}">
      <button class="dd__key" type="button" id="${id}-key" aria-haspopup="listbox"><span class="dd__label" id="${id}-key-label">${f.label}</span><span class="dd__value" data-value></span>${P.CHEV}</button>
      <div class="dd__pop dd__pop--${f.kind}" id="${id}-pop" role="group" aria-labelledby="${id}-key-label"><div class="dd__scroll"><ul class="dd__list" aria-labelledby="${id}-key-label"></ul></div>${foot}</div>
    </div>`;
  }).join('');

  // Alex: never an option that returns nothing. A chosen option always stays, so it can be taken back
  function drawList(f) {
    const d = dd[f.key], lb = d.lists[0], id = `f-${f.key}`;
    const rows = f.options().filter(o => o.group || o.divider || f.selected(o.value) || o.count > 0);
    // a group heading or a divider with nothing under it goes too
    const clean = rows.filter((o, i) => !(o.group || o.divider) || (rows[i + 1] && !rows[i + 1].group && !rows[i + 1].divider));
    lb.el.innerHTML = clean.map((o, i) => o.divider ? '<li class="opt__rule" role="separator"></li>' : o.group
      ? `<li class="opt__group" role="presentation">${esc(o.group)}</li>`
      : P.option(`${id}-${i}-${slug(o.value) || 'any'}`, o.value, o.label, { selected: f.selected(o.value), count: o.count })).join('');
    lb.keep(lb._last);
    const v = f.value();
    $('[data-value]', d.box).textContent = v || 'Any';
    d.box.classList.toggle('is-set', !!v);
    const clr = $('[data-clear]', d.box); if (clr) clr.disabled = !v;
    const note = $('[data-foot]', d.box); if (note) { const t = f.foot(); note.textContent = t; note.hidden = !t; }
    P.fade(lb.el.parentElement);
  }
  live.forEach(f => {
    const box = $(`[data-dd="${f.key}"]`, filtersEl), key = $('.dd__key', box), popEl = $('.dd__pop', box);
    const d = dd[f.key] = { box, lists: [] };
    d.pop = P.pop(key, popEl, { onOpen: () => drawList(f) });
    const ul = $('.dd__list', box);
    const lb = P.listbox(ul, {
      multi: f.kind === 'multi',
      onPick(v) {
        lb._last = v; f.pick(v); change();
        if (f.kind === 'single') d.pop.hide(true); else drawList(f);
      }
    });
    d.lists.push(lb);
    const clr = $('[data-clear]', box);
    if (clr) clr.addEventListener('click', () => { f.clear(); change(); drawList(f); ul.focus(); });
    drawList(f);
  });
  /* ---------- the condition tabs: All · New · Certified · Pre-Owned, the page's primary switch (the map's joined city keys);
     the chosen one filled ivory; counts as a quiet superscript; arrow keys move along them; ?condition= in the URL ---------- */
  const tabs = $$('[data-ctab]');
  function drawTabs() {
    const base = without('condition');
    tabs.forEach(t => {
      const v = t.dataset.ctab, on = v === state.condition;
      t.setAttribute('aria-pressed', String(on));
      $('sup', t).textContent = v ? base.filter(COND[v]).length : base.length;
    });
  }
  tabs.forEach(t => t.addEventListener('click', () => { if (state.condition === t.dataset.ctab) return; state.condition = t.dataset.ctab; change(); t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }));
  const tabRow = $('[data-ctabs]');
  tabRow.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault(); const nx = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; nx.focus(); nx.click();
  });

  /* ---------- Year and Price: two-handle sliders over what the stock holds. Year by 1; price by $5k below $100k, $25k to $500k,
     $100k above. Live while dragging (debounced), the count updating; the page never jumps. "Price on request" cars leave the
     set once the price range is narrowed, and one quiet line under the slider says so only then ---------- */
  const yrs = ALL.map(c => c.year), prs = ALL.map(c => c.price).filter(p => p != null);
  const YSTEPS = (() => { const a = Math.min(...yrs), b = Math.max(...yrs), out = []; for (let y = a; y <= b; y++) out.push(y); return out; })();
  const PSTEPS = (() => {
    if (!prs.length) return [];
    const lo = Math.min(...prs), hi = Math.max(...prs), out = [];
    let v = lo < 100000 ? Math.floor(lo / 5000) * 5000 : lo < 500000 ? Math.floor(lo / 25000) * 25000 : Math.floor(lo / 100000) * 100000;
    while (v < hi) { out.push(v); v += v < 100000 ? 5000 : v < 500000 ? 25000 : 100000; }
    out.push(v);
    return out;
  })();
  const SL = {
    year: { steps: YSTEPS, fmt: y => String(y), word: 'Year', get: () => state.year, set: r => { state.year = r; } },
    price: { steps: PSTEPS, fmt: p => (p >= 1e6 ? '$' + (p / 1e6).toFixed(p % 1e6 ? 2 : 0).replace(/0$/, '') + 'M' : '$' + nfmt(p)), word: 'Price', get: () => state.price, set: r => { state.price = r; } }
  };
  function sliderValue(k) {
    const sl = SL[k], [a, b] = sl.get(); if (a == null && b == null) return '';
    const lo = a == null ? sl.steps[0] : a, hi = b == null ? sl.steps[sl.steps.length - 1] : b;
    return k === 'price' ? `${short$(lo)} – ${short$(hi)}` : `${lo} – ${hi}`;
  }
  const slidersEl = $('[data-sliders]');
  slidersEl.innerHTML = Object.entries(SL).filter(([, sl]) => sl.steps.length > 1).map(([k, sl]) => `
    <div class="rng" data-rng="${k}">
      <div class="rng__head"><span class="rng__label" id="rng-${k}-l">${sl.word}</span><span class="rng__val" data-rng-val aria-hidden="true"></span></div>
      <div class="rng__track" data-track><span class="rng__fill" data-fill></span>
        <span class="rng__thumb" role="slider" tabindex="0" data-thumb="0" aria-labelledby="rng-${k}-l"></span>
        <span class="rng__thumb" role="slider" tabindex="0" data-thumb="1" aria-labelledby="rng-${k}-l"></span>
      </div>
      
    </div>`).join('');
  const idxOf = (steps, v, end) => (v == null ? (end ? steps.length - 1 : 0) : Math.max(0, steps.findIndex(s2 => s2 >= v)) || 0);
  function drawSlider(k) {
    const el = $(`[data-rng="${k}"]`, slidersEl); if (!el) return;
    const sl = SL[k], n = sl.steps.length - 1, [a, b] = sl.get();
    const i0 = a == null ? 0 : idxOf(sl.steps, a), i1 = b == null ? n : Math.max(i0, sl.steps.findIndex(s2 => s2 >= b) === -1 ? n : sl.steps.findIndex(s2 => s2 >= b));
    const [t0, t1] = $$('[data-thumb]', el);
    [[t0, i0, 'from'], [t1, i1, 'to']].forEach(([t, i, w]) => {
      t.style.left = (i / n) * 100 + '%';
      t.setAttribute('aria-valuemin', sl.steps[0]); t.setAttribute('aria-valuemax', sl.steps[n]); t.setAttribute('aria-valuenow', sl.steps[i]);
      t.setAttribute('aria-valuetext', `${sl.word} ${w} ${k === 'price' ? '$' + nfmt(sl.steps[i]) : sl.steps[i]}`);
      t.dataset.i = i;
    });
    // where the two handles meet, the one that can still move stands on top: the low one in the right half, the high one elsewhere
    t0.classList.toggle('is-top', i0 > n / 2); t1.classList.toggle('is-top', i0 <= n / 2);
    $('[data-fill]', el).style.left = (i0 / n) * 100 + '%'; $('[data-fill]', el).style.right = (100 - (i1 / n) * 100) + '%';
    $('[data-rng-val]', el).textContent = `${sl.fmt(sl.steps[i0])} – ${sl.fmt(sl.steps[i1])}`;
    el.classList.toggle('is-set', i0 > 0 || i1 < n);
    const note = $('[data-rng-note]', el);
    if (note) note.hidden = !((i0 > 0 || i1 < n) && without('price').some(c => c.price == null));
  }
  let slT;
  function setSlider(k, i0, i1, live) {
    const sl = SL[k], n = sl.steps.length - 1;
    i0 = Math.max(0, Math.min(i0, i1)); i1 = Math.min(n, Math.max(i1, i0));
    sl.set([i0 === 0 ? null : sl.steps[i0], i1 === n ? null : sl.steps[i1]]);
    drawSlider(k);
    clearTimeout(slT);
    slT = setTimeout(() => { state.page = 1; comparing = false; drawAll(); writeURL(); paint(); }, live ? 160 : 0);
  }
  $$('[data-rng]', slidersEl).forEach(el => {
    const k = el.dataset.rng, sl = SL[k], n = sl.steps.length - 1, track = $('[data-track]', el), thumbs = $$('[data-thumb]', el);
    const cur = () => thumbs.map(t => +t.dataset.i);
    thumbs.forEach((t, w) => {
      t.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
        let [i0, i1] = cur();
        if (step) { if (w === 0) i0 = Math.min(i1, Math.max(0, i0 + step)); else i1 = Math.max(i0, Math.min(n, i1 + step)); }
        else if (e.key === 'Home') { if (w === 0) i0 = 0; else i1 = i0; }
        else if (e.key === 'End') { if (w === 0) i0 = i1; else i1 = n; }
        else return;
        e.preventDefault(); setSlider(k, i0, i1, true);
      });
      t.addEventListener('pointerdown', e => {
        e.preventDefault(); t.setPointerCapture(e.pointerId); t.focus({ preventScroll: true }); el.classList.add('is-dragging');
        const move = ev => {
          const r = track.getBoundingClientRect(), i = Math.round(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * n);
          let [i0, i1] = cur(); if (w === 0) i0 = Math.min(i, i1); else i1 = Math.max(i, i0);
          setSlider(k, i0, i1, true);
        };
        const up = () => { t.removeEventListener('pointermove', move); t.removeEventListener('pointerup', up); el.classList.remove('is-dragging'); };
        t.addEventListener('pointermove', move); t.addEventListener('pointerup', up);
      });
    });
    // a press on the track moves the nearer handle there
    track.addEventListener('pointerdown', e => {
      if (e.target.closest('[data-thumb]')) return;
      const r = track.getBoundingClientRect(), i = Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * n);
      let [i0, i1] = cur(); if (Math.abs(i - i0) <= Math.abs(i - i1)) i0 = Math.min(i, i1); else i1 = Math.max(i, i0);
      setSlider(k, i0, i1, false);
    });
  });
  const drawAll = () => { live.forEach(drawList); drawTabs(); Object.keys(SL).forEach(drawSlider); };
  drawAll();

  /* ---------- the keyword ---------- */
  const qForm = $('[data-q]'), qInput = $('#q'), qClear = $('[data-q-clear]');
  qInput.value = state.q;
  // the placeholder says the whole of what the field reads where it fits; on a phone the short form, never cut off
  const hint = () => { qInput.placeholder = innerWidth < 640 ? 'Make, model or stock number' : 'Make, model, year, color or stock number'; };
  hint(); addEventListener('resize', hint);
  let qT;
  const syncQ = () => { qForm.classList.toggle('has-q', !!qInput.value); qClear.hidden = !qInput.value; };
  syncQ();
  qInput.addEventListener('input', () => {
    syncQ(); clearTimeout(qT);
    qT = setTimeout(() => { const v = qInput.value.trim().slice(0, 80); if (v === state.q) return; state.q = v; change(true); }, 220);
  });
  qForm.addEventListener('submit', e => { e.preventDefault(); clearTimeout(qT); const v = qInput.value.trim().slice(0, 80); if (v !== state.q) { state.q = v; change(true); } });
  qClear.addEventListener('click', () => { qInput.value = ''; syncQ(); clearTimeout(qT); if (state.q) { state.q = ''; change(true); } qInput.focus(); });
  qInput.addEventListener('keydown', e => { if (e.key === 'Escape' && qInput.value) { e.preventDefault(); qClear.click(); } });

  /* ---------- the active filters: straight tags, each one removes itself ---------- */
  const chipsEl = $('[data-chips]');
  function chips() {
    const out = [];
    if (state.q) out.push(['q', '', 'Search', `“${state.q}”`]);
    if (state.condition) out.push(['condition', '', 'Condition', COND_NAME[state.condition]]);
    state.make.forEach(k => { if (!state.model.some(m => m.startsWith(k + '~'))) out.push(['make', k, 'Make', makeOf[k]]); });
    state.model.forEach(k => out.push(['model', k, 'Model', `${makeOf[k.split('~')[0]]} ${modelOf[k]}`]));
    const yv = sliderValue('year'); if (yv) out.push(['year', '', 'Year', yv]);
    const pv = sliderValue('price'); if (pv) out.push(['price', '', 'Price', pv]);
    if (state.miles != null) out.push(['miles', '', 'Miles', `Under ${nfmt(state.miles)} mi`]);
    state.body.forEach(k => out.push(['body', k, 'Body style', bodyOf[k]]));
    return out;
  }
  function drawChips() {
    const list = chips();
    // a redraw keeps the keyboard where it was: the same tag, else the tag now in its place
    const had = chipsEl.contains(document.activeElement) ? $$('[data-rm]', chipsEl).indexOf(document.activeElement) : -1;
    chipsEl.innerHTML = list.map(([k, v, label, text]) => `<li><button class="chip" type="button" data-rm="${k}" data-v="${esc(v)}" aria-label="Remove ${esc(label)}: ${esc(text)}"><span class="chip__k">${esc(label)}</span><span class="chip__v">${esc(text)}</span>${X}</button></li>`).join('')
      + (list.length > 1 ? `<li><button class="chip chip--all" type="button" data-rm="all"><span class="chip__v">Clear all</span></button></li>` : '');
    chipsEl.hidden = !list.length;
    if (had >= 0) { const now = $$('[data-rm]', chipsEl); (now[Math.min(had, now.length - 1)] || qInput).focus({ preventScroll: true }); }
    root.classList.toggle('has-filters', !!list.length);
    $$('[data-refine-count]').forEach(el => { el.textContent = list.length ? String(list.length) : ''; el.hidden = !list.length; });
  }
  function clearAll() { Object.assign(state, { q: '', make: [], model: [], year: [null, null], price: [null, null], miles: null, body: [], condition: '' }); qInput.value = ''; syncQ(); }
  chipsEl.addEventListener('click', e => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    const k = b.dataset.rm, v = b.dataset.v;
    const items = $$('[data-rm]', chipsEl), i = items.indexOf(b);
    if (k === 'all') clearAll();
    else if (k === 'q') { state.q = ''; qInput.value = ''; syncQ(); }
    else if (k === 'condition') state.condition = '';
    else if (k === 'make') { state.make = state.make.filter(x => x !== v); state.model = state.model.filter(m => !m.startsWith(v + '~')); }
    else if (k === 'model') { state.model = state.model.filter(x => x !== v); }
    else if (k === 'year') state.year = [null, null];
    else if (k === 'price') state.price = [null, null];
    else if (k === 'miles') state.miles = null;
    else if (k === 'body') state.body = state.body.filter(x => x !== v);
    change();
    // the focus stays in the row: the tag that took this one's place, else the search field
    const now = $$('[data-rm]', chipsEl);
    (now[Math.min(i, now.length - 1)] || qInput).focus({ preventScroll: true });
  });

  /* ---------- the count under the heading: what is shown and of how many; "of N" only where a counted total exists.
     Its sources stay in the data file (Alex, 10 Dec 2026: no dates or provenance notes on the page) ---------- */
  const num = n => `<span class="num"><span>${nfmt(n)}</span></span>`;
  function sentence(n) {
    const cw = state.condition && state.condition !== 'certified' ? (state.condition === 'new' ? 'new' : 'pre-owned') : '';
    const one = state.make.length === 1 ? state.make[0] : null, b = one && brands[one];
    const plural = k => (brands[k] ? brands[k].plural : makeOf[k] + 's');
    const noun = n1 => (one && !state.model.length ? (n1 === 1 ? makeOf[one] : plural(one)) : (n1 === 1 ? 'car' : 'cars'));
    const q1 = state.q ? ` for “${state.q}”` : '';
    if (comparing) return { say: `Comparing ${num(state.compare.length)} cars`, live: `Comparing ${state.compare.length} cars` };
    if (TEST) {
      if (!n) return { say: 'No test cars match', live: 'No test cars match' };
      return anyFilter()
        ? { say: `Showing ${num(n)} of ${N} test cars`, live: `Showing ${n} of ${N} test cars${q1}` }
        : { say: `Showing ${num(N)} test cars`, live: `Showing ${N} test cars` };
    }
    if (!n) {
      if (state.condition === 'certified' && !state.q && !state.make.length && !state.body.length) return { say: 'No cars marked certified', live: 'No cars marked certified' };
      return { say: `No ${cw ? cw + ' ' : ''}${noun(2)} match`, live: `No ${cw ? cw + ' ' : ''}${noun(2)} match${q1}` };
    }
    const onlyMake = b && !state.model.length && !state.q && !state.condition && state.year.every(v => v == null) && state.price.every(v => v == null) && state.miles == null && !state.body.length;
    if (onlyMake) { const of = D.stock.brands[b.key]; return { say: `Showing ${num(n)} ${noun(n)} of ${of}`, live: `Showing ${n} ${noun(n)} of ${of}` }; }
    if (anyFilter()) return { say: `Showing ${num(n)} ${cw ? cw + ' ' : ''}${noun(n)}`, live: `Showing ${n} ${cw ? cw + ' ' : ''}${noun(n)}${q1}` };
    return { say: `Showing ${num(n)} of ${D.stock.total}`, live: `Showing ${n} of ${D.stock.total}` };
  }
  let lastN = null;
  function writeSentence(n) {
    const s = sentence(n);
    sayEl.innerHTML = s.say; status.textContent = s.live + '.';
    const shownN = comparing ? state.compare.length : n;
    if (motion && lastN !== null && lastN !== shownN) {   // the number rolls over, like the navigation's words
      const inner = $('.num > span', sayEl);
      if (inner) inner.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    }
    lastN = shownN;
    back.hidden = !comparing;
    $('[data-back-label]', back).textContent = `Back to ${comparing ? shown().length : N} cars`;
    back.href = 'inventory.html' + (params().toString() ? '?' + params() : '');
    document.title = (comparing ? 'Compare' : TEST ? 'Inventory (test data)' : 'Inventory') + ' · ZT Automotive Collection';
    $$('[data-refine-show]').forEach(el => { el.textContent = n ? `Show ${nfmt(n)} ${n === 1 ? 'car' : 'cars'}` : 'Show the result'; });
  }

  /* ---------- the floor ---------- */
  const cols = () => getComputedStyle(lots).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
  function routeItem(n) {
    if (TEST) return '';
    const b = state.make.length === 1 && brands[state.make[0]];
    const say = b ? `More ${b.plural} are listed at the showroom.` : 'More cars are listed at the showrooms.';
    const links = b
      ? `<a href="${liveURL(b)}" rel="noopener"><span>${D.stock.brands[b.key] === 1 ? 'See it' : 'See them all'} in the Charlotte inventory</span>${ARROW_OUT}</a>`
      : `<a href="${D.dealers['mclaren-charlotte'].inventory}" rel="noopener"><span>All inventory at McLaren Charlotte</span>${ARROW_OUT}</a><a href="${D.dealers['rolls-royce-charlotte'].inventory}" rel="noopener"><span>All inventory at Rolls-Royce Motor Cars Charlotte</span>${ARROW_OUT}</a>`;
    const k = cols(), rest = n % k, span = rest ? k - rest : k;
    return `<li class="route${rest ? '' : ' is-row'}" style="--span:${span}"><p class="route__say">${say}</p><p class="where__go">${links}</p></li>`;
  }
  const moreEl = $('[data-more-cars]');
  function drawMore(total, upto) {
    moreEl.hidden = total <= upto;
    if (moreEl.hidden) return;
    $('[data-more-say]', moreEl).textContent = `${nfmt(upto)} of ${nfmt(total)} shown`;
    const next = Math.min(PAGE, total - upto);
    $('[data-more-key] .roll > span', moreEl).textContent = `Show ${next} more`;
  }
  function paint() {
    const list = shown(), upto = Math.min(list.length, state.page * PAGE);
    errEl.hidden = true; root.classList.toggle('is-comparing', comparing);
    if (comparing) {
      lots.hidden = true; emptyEl.hidden = true; cmpEl.hidden = false; moreEl.hidden = true; drawCompare();
    } else if (!list.length) {
      lots.hidden = true; cmpEl.hidden = true; emptyEl.hidden = false; moreEl.hidden = true; drawEmpty();
    } else {
      cmpEl.hidden = true; emptyEl.hidden = true; lots.hidden = false;
      lots.innerHTML = list.slice(0, upto).map((c, i) => C.card(c, i, { compare: true, vt: true })).join('') + (upto >= list.length ? routeItem(list.length) : '');
      $$('.lot', lots).forEach((l, i) => l.style.setProperty('--k', Math.min(i, 12)));
      wireCards(lots);
      drawMore(list.length, upto);
    }
    writeSentence(list.length); drawChips(); writeBar();
  }
  // one state at a time: the cards leave, then the next ones arrive; the floor keeps its height until they are in, nothing above it moves
  let swapT;
  function swap() {
    writeURL();
    if (!motion || lots.hidden) { paint(); return; }
    clearTimeout(swapT);
    lots.style.setProperty('--hold', lots.offsetHeight + 'px'); lots.classList.add('is-swapping', 'is-out'); lots.classList.remove('is-in');
    // the sentence, the tags and the counts change at once; only the cards wait for their exit
    writeSentence(shown().length); drawChips();
    swapT = setTimeout(() => {
      lots.classList.remove('is-out'); paint(); lots.classList.add('is-in');
      setTimeout(() => lots.classList.remove('is-in', 'is-swapping'), 900);
    }, 210);
  }
  function change() { state.page = 1; comparing = false; drawAll(); swap(); }

  // "Show 24 more": the next cards join the floor; the keyboard lands on the first of them
  $('[data-more-key]', moreEl).addEventListener('click', () => {
    const list = shown(), from = state.page * PAGE;
    state.page += 1; writeURL();
    const upto = Math.min(list.length, state.page * PAGE);
    const r = $('.route', lots); if (r) r.remove();
    lots.insertAdjacentHTML('beforeend', list.slice(from, upto).map((c, i) => C.card(c, 9 + i, { compare: true, vt: true })).join('') + (upto >= list.length ? routeItem(list.length) : ''));
    const fresh = $$('.lot', lots).slice(from);
    fresh.forEach((l, i) => { l.style.setProperty('--k', Math.min(i, 12)); if (motion) l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: Math.min(i, 12) * 40, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' }); });
    wireCards(lots, from);
    drawMore(list.length, upto);
    if (fresh[0]) $('a', fresh[0]).focus({ preventScroll: true });
    status.textContent = `${upto} of ${list.length} cars shown.`;
  });

  /* ---------- the empty state ---------- */
  function drawEmpty() {
    const ask = $('[data-empty-ask]'), label = $('[data-empty-ask-label]'), one = state.make.length === 1 ? makeOf[state.make[0]] : '';
    if (state.condition === 'certified' && !TEST) {
      $('[data-empty-line]').textContent = 'None of the listings shown here is marked certified. The team can tell you which cars carry a manufacturer program.';
      label.textContent = 'Ask about certified cars';
      ask.dataset.topic = 'I would like to know which cars are certified, and under which manufacturer program.';
      emptyEl.dataset.placeholder = 'certified undefined';
    } else {
      $('[data-empty-line]').textContent = TEST
        ? 'Nothing in the test data matches. Remove a filter above.'
        : 'Nothing here matches all of this. Remove a filter above, or ask the team: the showrooms have more cars than this page shows.';
      label.textContent = one ? `Ask about a ${one}` : 'Ask the team';
      ask.dataset.topic = state.q ? `I am looking for: ${state.q}.` : `I am looking for a ${one || 'car'}.`;
      delete emptyEl.dataset.placeholder;
    }
    ask.dataset.brand = one && brands[state.make[0]] ? one : '';
    $('[data-reset] .roll > span').textContent = 'Clear all filters';
    $('[data-empty-route]').innerHTML = routeItem(0).replace(/^<li class="route[^"]*" style="[^"]*">/, '').replace(/<\/li>$/, '');
  }
  $('[data-reset]').addEventListener('click', e => { e.preventDefault(); clearAll(); change(); qInput.focus({ preventScroll: true }); });

  /* ---------- the card tools: Save, Share, Text, Compare ---------- */
  const KEY = 'zt-saved';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private window */ } };
  const tell = (el, word, rest) => {
    $$('.is-told', el.parentElement).forEach(o => { if (o !== el) { clearTimeout(o._t); o.classList.remove('is-told'); o.dataset.tip = o._rest; } });
    el._rest = rest; el.dataset.tip = word; el.classList.add('is-told'); status.textContent = word; clearTimeout(el._t);
    el._t = setTimeout(() => { el.classList.remove('is-told'); el.dataset.tip = rest; }, 1600);
  };
  function wireCards(scope, from = 0) {
    $$('.lot__tools', scope).slice(from).forEach(box => {
      const { name, url, id } = box.dataset, abs = new URL(url, location.href).href;
      const save = $('[data-tool="save"]', box), share = $('[data-tool="share"]', box), text = $('[data-tool="text"]', box), cmp = $('[data-tool="compare"]', box);
      const paintSave = () => { const on = read().includes(abs); save.setAttribute('aria-pressed', String(on)); if (!save.classList.contains('is-told')) save.dataset.tip = on ? 'Saved' : 'Save'; };
      paintSave();
      save.addEventListener('click', () => { let s = read(); const on = !s.includes(abs); s = on ? s.concat(abs) : s.filter(u => u !== abs); write(s); paintSave(); tell(save, on ? 'Saved' : 'Removed', on ? 'Saved' : 'Save'); });
      // Share and Text open the same panels as the vehicle page, for this card's car (panels.js listens for them on every card)
      text.href = 'sms:?&body=' + encodeURIComponent(name + ' ' + abs);
      const on = state.compare.includes(id);
      cmp.setAttribute('aria-pressed', String(on)); cmp.dataset.tip = on ? 'Comparing' : 'Compare';
      cmp.addEventListener('click', () => {
        const i = state.compare.indexOf(id);
        if (i >= 0) state.compare.splice(i, 1);
        else if (state.compare.length >= 3) { tell(cmp, 'Three at most', 'Compare'); return; }
        else state.compare.push(id);
        const now = state.compare.includes(id);
        cmp.setAttribute('aria-pressed', String(now)); tell(cmp, now ? 'Added' : 'Removed', now ? 'Comparing' : 'Compare');
        writeURL(); writeBar();
      });
    });
    // a photograph that fails keeps its box, the name and the facts
    $$('.lot__car--photo img', scope).forEach(img => {
      const miss = () => img.parentElement.classList.add('is-missing');
      if (img.complete && !img.naturalWidth && img.src) miss(); else img.addEventListener('error', miss, { once: true });
    });
  }

  /* ---------- Compare: the band, then the comparison in place of the grid ---------- */
  const bar = $('[data-cmpbar]');
  function writeBar() {
    const n = state.compare.length, show = n > 0 && !comparing;
    bar.hidden = !show; root.classList.toggle('has-cmpbar', show);
    if (!show) return;
    const names = state.compare.map(id => ALL.find(c => c.id === id).model);
    $('[data-cmpbar-say]').innerHTML = `<b>Compare ${n}:</b> ${esc(names.join(', '))}${n < 2 ? ' · choose one or two more' : ''}`;
    $('[data-cmp-go]').disabled = n < 2;
  }
  $('[data-cmp-go]').addEventListener('click', () => { if (state.compare.length < 2) return; comparing = true; writeURL(); paint(); window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'auto' }); $('#srp-title').setAttribute('tabindex', '-1'); $('#srp-title').focus({ preventScroll: true }); });
  $('[data-cmp-clear]').addEventListener('click', () => { state.compare = []; writeURL(); $$('[data-tool="compare"]', lots).forEach(b => { b.setAttribute('aria-pressed', 'false'); b.dataset.tip = 'Compare'; }); writeBar(); status.textContent = 'Comparison cleared.'; });
  back.addEventListener('click', e => { if (!comparing) return; e.preventDefault(); comparing = false; writeURL(); paint(); const first = $('[data-tool="compare"][aria-pressed="true"]', lots); if (first) first.closest('.lot').querySelector('a').focus({ preventScroll: false }); });

  const ROWS = [
    ['Price', c => C.money(c.price), 'is-price is-num'], ['Year', c => c.year, 'is-num'], ['Condition', c => C.cond(c.condition)], ['Miles', c => (c.miles == null ? null : C.miles(c.miles)), 'is-num'],
    ['Exterior', c => c.exterior], ['Interior', c => c.interior], ['Engine', c => c.engine], ['Drivetrain', c => c.drivetrain], ['Transmission', c => c.transmission],
    ['Listed by', c => C.dealer(c).name]
  ];
  function drawCompare() {
    const cars = state.compare.map(id => ALL.find(c => c.id === id));
    cmpEl.style.setProperty('--cols', cars.length);
    const rows = ROWS.filter(([, get]) => cars.some(c => { const v = get(c); return v != null && v !== ''; }));   // a row no car fills is not drawn
    const head = cars.map((c, i) => `<th scope="col"><span class="cmp__photo"><img src="${C.photo(c)}" srcset="${C.photo(c, 800)} 800w, ${C.photo(c)} 1600w" sizes="(max-width: 900px) 70vw, 30vw" width="1600" height="1067" alt="${esc(C.nameOf(c))}, the listing’s photograph" ${i < 3 ? '' : 'loading="lazy"'}></span><span class="cmp__name">${C.mark(c)}<b>${esc(c.model)}</b></span></th>`).join('');
    const body = rows.map(([label, get, cls]) => `<tr><th scope="row">${label}</th>${cars.map(c => { const v = get(c); return v == null || v === '' ? '<td class="is-none"><span aria-hidden="true">–</span><span class="sr-only">Not given by the listing</span></td>' : `<td class="${cls || ''}">${esc(v)}</td>`; }).join('')}</tr>`).join('');
    const foot = cars.map(c => `<td><a class="btn btn--line" href="${C.url(c)}"><span class="roll"><span>View this car</span></span></a></td>`).join('');
    cmpEl.innerHTML = `<table><colgroup><col class="cmp__label">${cars.map(() => '<col>').join('')}</colgroup><thead><tr><td></td>${head}</tr></thead><tbody>${body}</tbody><tfoot><tr><th></th>${foot}</tr></tfoot></table>`;
  }

  /* ---------- sort: the same dropdown, on the line of the tags ---------- */
  const sortSel = $('[data-sort]');
  sortSel.value = state.sort;
  P.enhance(sortSel, { className: 'dd--sort' });
  sortSel.addEventListener('change', () => { if (state.sort === sortSel.value) return; state.sort = sortSel.value; state.page = 1; swap(); status.textContent = `Sorted by ${C.SORT_NAMES[state.sort].toLowerCase()}.`; });

  /* ---------- phones: the dropdowns and the sort live in the Inquire panel's frame; the search field stays on the page ---------- */
  const refine = $('#refine'), refineBody = $('[data-refine-body]'), rveil = $('.ask-veil--refine'), footKey = $('.srp__refine-key');
  const sortBox = $('[data-sortbox]'), sortHome = sortBox.parentElement, band = $('[data-band]');
  const place = () => {
    P.close();
    if (phone.matches) { if (filtersEl.parentElement !== refineBody) { refineBody.append(filtersEl, sortBox); } }
    else if (filtersEl.parentElement !== band) { band.append(filtersEl); sortHome.append(sortBox); }
  };
  place(); phone.addEventListener('change', place);
  let rT, rOpener = null;
  const openRefine = from => {
    rOpener = from || document.activeElement;
    clearTimeout(rT); refine.hidden = false; rveil.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('refine-open')));
    setTimeout(() => { const f = $('.dd__key', refine); f && f.focus({ preventScroll: true }); }, 350);
  };
  const closeRefine = () => {
    if (!root.classList.contains('refine-open')) return;
    P.close(); root.classList.remove('refine-open'); rT = setTimeout(() => { refine.hidden = true; rveil.hidden = true; }, 650);
    (rOpener && rOpener.offsetParent ? rOpener : $('[data-refine-open]')).focus({ preventScroll: true });
  };
  $$('[data-refine-open]').forEach(k => k.addEventListener('click', () => openRefine(k)));
  document.addEventListener('click', e => { if (e.target.closest('[data-refine-close]')) closeRefine(); if (e.target.closest('[data-refine-clear]')) { clearAll(); change(); } });
  document.addEventListener('keydown', e => {
    if (!root.classList.contains('refine-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeRefine(); return; }
    if (e.key === 'Tab') {
      const f = $$('button, select, [role="listbox"], input', refine).filter(x => !x.disabled && x.offsetParent && x.tabIndex >= 0); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  // the key at the foot shows only once the key under the search field has left the screen (one bottom layer at a time with Compare)
  const inlineKey = $('.srp__refine-inline');
  if ('IntersectionObserver' in window && inlineKey) new IntersectionObserver(es => root.classList.toggle('refine-away', !es[0].isIntersecting && es[0].boundingClientRect.top < 0)).observe(inlineKey);

  /* ---------- Inquire, opened from the empty state: the topic is written for the visitor, if they have not written one ---------- */
  document.addEventListener('zt:inquire', e => {
    const o = e.detail.opener; if (!o || !o.dataset || o.dataset.topic === undefined) return;
    const form = $('#inquire form'); if (!form) return;
    if (o.dataset.topic && !form.message.value.trim()) form.message.value = o.dataset.topic;
    if (o.dataset.brand) { form.brand.value = o.dataset.brand; form.brand.dispatchEvent(new Event('change')); }
  });
  P.enhance($('#inquire select[name="brand"]'), { className: 'dd--field' });

  /* the bars step aside at the footer, so the page ends on its own foot */
  const foot = $('#foot');
  if ('IntersectionObserver' in window && foot) new IntersectionObserver(es => { bar.classList.toggle('is-away', es[0].isIntersecting); root.classList.toggle('foot-in', es[0].isIntersecting); }, { rootMargin: '0px 0px -40px 0px' }).observe(foot);

  // test data is said on screen, above the cars, never only in the code
  const testBand = $('[data-testband]');
  if (TEST) { testBand.hidden = false; root.classList.add('is-test'); }

  // first paint: the markup already holds the default list (no script); the state from the URL replaces it without a swap
  root.classList.add('srp-init'); paint(); writeURL();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('srp-init')));
  addEventListener('resize', () => { const r = $('.route', lots); if (r && !lots.hidden) { const n = $$('.lot', lots).length, k = cols(), rest = n % k; r.style.setProperty('--span', rest ? k - rest : k); r.classList.toggle('is-row', !rest); } });
})();
