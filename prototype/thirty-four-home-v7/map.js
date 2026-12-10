/* ZT homepage v7 · the map (the first map lives untouched in ../thirty-four-home-v4/; round 5's 3D state plates are in git history and v7 CREATIVE_MEDIA_PLAN.md).
   Round 7, 9 Dec 2026 (Alex: "esli paneli ne budet i vse budet na karte samoj"): no block beside the map. The heading and the way back stand on the map,
   the cities' names are its buttons, and the chosen city's card carries the showrooms, phones and links (read from the list in the page, which is not shown).
   Both levels are closer: the whole view frames Minnesota to North Carolina, cropped; a state fills the frame.
   Round 6, 9 Dec 2026, after Alex's sketch "MAP" and his words "snachala karta celikom, mozhet nemnogo zoomed out, a kogda chtoto vibiraetsja mi imenno berem odin shtat":
   the lower 48 as ONE landmass, flat, seen from above, in the approved dark cartography (contours in the water, relief on the land, state lines as hairlines).
   Two levels: the whole map with both cities, nothing chosen; or one state, large and cropped by the frame, with the city's dot, one short straight leader and one solid card.
   Drawn with the 2D canvas, not WebGL: a flat map needs no camera, the paths are cached once, and only a move redraws.
   Role: MAIN of its block; the block beside it is the whole list without the map. Budget: one 270 KB data file and the 146 KB relief, no library, redraw only while moving.
   26 Nov 2026 (Alex): no scroll journey, no street-level zoom; the page's scroll never moves the map. Reduced motion: the view cuts, nothing travels.
   Sources: US Census boundaries (us-atlas 3.0.1); Natural Earth coasts (world-atlas 2.0.2); relief from Terrain Tiles (SRTM, GMTED2010, ETOPO1);
   the Minneapolis showroom located from OpenStreetMap. Rebuilt with tools/map/geo-v7.py (mode "land") and bake-v7.py. */

const NAMES = { NC: 'North Carolina', MN: 'Minnesota' };
const CITY_OF = { NC: 'Charlotte', MN: 'Minneapolis' };
const LEAD = 64, LEAD_ANGLE = 56 * Math.PI / 180;               // the leader stands at the angle of the slanted keys: 56 degrees from the horizontal (skewX -34)
const LX = Math.round(LEAD * Math.cos(LEAD_ANGLE)), LY = Math.round(LEAD * Math.sin(LEAD_ANGLE));
const LEAD_D = 200, LXD = Math.round(LEAD_D * Math.cos(LEAD_ANGLE)), LYD = Math.round(LEAD_D * Math.sin(LEAD_ANGLE));   // card d: a longer leader lifts the wide card off the state

function pathOf(rings, close = true) {
  const p = new Path2D();
  rings.forEach(r => { p.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) p.lineTo(r[i], r[i + 1]); if (close) p.closePath(); });
  return p;
}
const polysPath = polys => pathOf(polys.flat());
function bboxOf(polys) {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  polys.forEach(p => { const r = p[0]; for (let i = 0; i < r.length; i += 2) { b[0] = Math.min(b[0], r[i]); b[1] = Math.min(b[1], r[i + 1]); b[2] = Math.max(b[2], r[i]); b[3] = Math.max(b[3], r[i + 1]); } });
  return b;
}

export async function mountAtlas(root, { gsap, motion, fine }) {
  const img = new Image(); img.decoding = 'async'; img.src = 'assets/map/relief.webp?v=60';
  const host = root.closest('.group');
  // ?map=p, on trial (Alex, 9 Dec 2026: "variant eshe odnoj karti po tomu chto ti nashel na pinterest"): the map drawn as a grey contour sheet
  const MAP = new URLSearchParams(location.search).get('map') === 'p' ? 'p' : null;
  let data, iso = null;
  try { [data, , iso] = await Promise.all([fetch('assets/map/lower48.json?v=1').then(r => { if (!r.ok) throw new Error('map'); return r.json(); }), img.decode().catch(() => null),
    MAP ? fetch('assets/map/contours.json?v=2').then(r => r.ok ? r.json() : null).catch(() => null) : null]); }
  catch (e) { host.classList.add('no-atlas'); return null; }                 // no map: the list stands alone, full width
  const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
  const pinsBox = root.querySelector('.atlas__tags'), side = root.querySelector('.atlas__side'), view = root.querySelector('.atlas__view');
  if (!ctx) { host.classList.add('no-atlas'); return null; }
  const stacked = window.matchMedia('(max-width: 1024px)'), phone = window.matchMedia('(max-width: 640px)');

  /* ---------- the paths, made once, in map units ---------- */
  const US = polysPath(data.us), NB = polysPath(data.nb), INNER = pathOf(data.inner, false), GRID = pathOf(data.grid, false);
  const COAST = data.coast.map(level => pathOf(level, false));
  const STATE = {}; Object.entries(data.states).forEach(([k, s]) => { STATE[k] = { path: polysPath(s.polys), box: s.bbox }; });
  const USBOX = bboxOf(data.us.filter(p => { const b = bboxOf([p]); return (b[2] - b[0]) * (b[3] - b[1]) > 40; }));
  const RB = data.bounds;                                       // the relief's sheet: x0, x1, z0, z1
  /* ---------- ?map=p: isolines of the land (tools/map/contours-v7.py), every fifth an index line; a fine square grid in the water ---------- */
  let ISO = null, ISO_IX = null, FINE = null;
  if (MAP && iso) {
    root.dataset.map = MAP;                                      // only with its lines loaded: without them the map stays as it is
    ISO = new Path2D(); ISO_IX = new Path2D(); const q = iso.scale || 1;
    iso.lines.forEach(([li, r]) => { const p = li % 5 === 0 ? ISO_IX : ISO; p.moveTo(r[0] * q, r[1] * q); for (let i = 2; i < r.length; i += 2) p.lineTo(r[i] * q, r[i + 1] * q); });
    FINE = new Path2D(); for (let x = -900; x <= 1100; x += 10) { FINE.moveTo(x, -1000); FINE.lineTo(x, 700); } for (let y = -1000; y <= 700; y += 10) { FINE.moveTo(-900, y); FINE.lineTo(1100, y); }
  }
  const LL = { NC: '35.23° N   80.84° W', MN: '44.97° N   93.40° W' };   // Charlotte's centre (as projected in bake-v7.py); the Minneapolis showroom (OpenStreetMap)

  /* ---------- the list in the page: not shown with the map, but every word on the map is read from it ---------- */
  const items = [...side.querySelectorAll('[data-li]')];
  const head = root.querySelector('.atlas__head'), backBtn = head.querySelector('.atlas__back'), hint = head.querySelector('.atlas__hint');
  const cardsBox = document.createElement('div'); cardsBox.className = 'atlas__cards'; view.append(cardsBox);
  let big = null;
  if (MAP && iso) { big = document.createElement('p'); big.className = 'atlas__big'; big.setAttribute('aria-hidden', 'true'); big.innerHTML = '<b></b><span></span>'; view.append(big); }
  const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
  const esc = t => t.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  const link = (a, cls = '') => a ? `<a${cls ? ` class="${cls}"` : ''} href="${esc(a.getAttribute('href'))}"${a.getAttribute('rel') ? ` rel="${a.getAttribute('rel')}"` : ''}>${esc(txt(a))}${cls ? '' : ' ' + ARROW}</a>` : '';

  /* ---------- the card's material, on trial (Alex, 9 Dec 2026: "cards polnaja huinja ... smotri pinterest, glassy cards"):
     ?card=a frosted dark glass, ?card=b clear glass, ?card=c the slanted key: a glass plate whose left edge is the leader itself, rising from the dot at 56 degrees,
     the lines of type set along that edge, and the ground under it lifted rather than frosted (Alex: "surprise me"). Without it the round 7 ivory card stands, until Alex chooses. ---------- */
  const CARD = (q => ['a', 'b', 'c', 'd'].includes(q) ? q : null)(new URLSearchParams(location.search).get('card'));
  if (CARD) root.dataset.card = CARD;
  const DIR = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
  // the glass card: the city large, the state small; per address the street with one Directions, then each showroom as its mark (a link to its site) and its phone
  function glassCard(c, li, stateName) {
    const groups = li ? [...li.querySelectorAll('.atlas__group')].map(g => {
      const lis = [...g.querySelectorAll('li[data-mark]')], addr = g.querySelector('.atlas__addr'), dir = addr.querySelector('a');
      const shops = lis.map(x => {
        const site = x.querySelector('a:not(.atlas__tel)'), tel = x.querySelector('.atlas__tel'), name = txt(site);
        return `<li class="gc__shop" data-slant><a class="gc__site" href="${esc(site.getAttribute('href'))}" rel="noopener" aria-label="${esc(name)}, website"><i class="mark mark--${x.dataset.mark}" aria-hidden="true"></i>${DIR}</a>`
          + (lis.length === 1 ? `<span class="gc__name">${esc(name)}</span>` : '')
          + (tel ? `<a class="gc__tel" href="${esc(tel.getAttribute('href'))}" aria-label="Call ${esc(name)}, ${esc(txt(tel))}">${esc(txt(tel))}</a>` : '') + '</li>';
      }).join('');
      return `<div class="gc__addr"><p class="gc__street" data-slant><span>${esc(txt(addr.querySelector('span')))}</span>`
        + (dir ? `<a class="gc__dir" href="${esc(dir.getAttribute('href'))}" rel="noopener">Directions ${DIR}</a>` : '') + `</p>`
        + `<ul class="gc__shops${lis.length === 1 ? ' is-one' : ''}" role="list">${shops}</ul></div>`;
    }).join('') : '';
    return `<div class="gc__head" data-slant><p class="gc__city">${esc(c.n)}</p><p class="gc__state">${esc(stateName)}</p></div><div class="gc__body">${groups}</div>`;
  }

  // d (Alex's reference "News & Events", 9 Dec 2026: "kak takoj tip, no bolee rasshirennaja versija"): a wide editorial card. Top: a real photograph of
  // the city's showroom and the city large; under a hairline, one cell per address between vertical hairlines: the street and Directions, then each
  // showroom as its mark, its name (the link to its site) and its phone. Photographs: the ones the Showrooms section already uses.
  const PHOTO = { NC: ['assets/img/tryon-facade.jpg', 'The Rolls-Royce Motor Cars Charlotte showroom on South Tryon Street', '44% 50%'],
    MN: ['assets/img/twin-cities-performance-ferrari.jpg', 'The Twin Cities Performance Ferrari showroom on Wayzata Boulevard', '50% 100%'] };
  function wideCard(c, li, stateName) {
    const ph = PHOTO[c.s];
    const cells = li ? [...li.querySelectorAll('.atlas__group')].map(g => {
      const lis = [...g.querySelectorAll('li[data-mark]')], addr = g.querySelector('.atlas__addr'), dir = addr.querySelector('a');
      const shops = lis.map(x => {
        const site = x.querySelector('a:not(.atlas__tel)'), tel = x.querySelector('.atlas__tel'), name = txt(site);
        return `<li class="gd__shop"><i class="mark mark--${x.dataset.mark}" aria-hidden="true"></i><a class="gd__site" href="${esc(site.getAttribute('href'))}" rel="noopener">${esc(name.replace(/\s+\S+$/, ''))} <span class="atlas__nw">${esc(name.split(' ').pop())}${DIR}</span></a>`
          + (tel ? `<a class="gc__tel" href="${esc(tel.getAttribute('href'))}" aria-label="Call ${esc(name)}, ${esc(txt(tel))}">${esc(txt(tel))}</a>` : '') + '</li>';
      }).join('');
      return `<div class="gd__cell"><p class="gd__line"><span>${esc(txt(addr.querySelector('span')))}</span>`
        + (dir ? `<a class="gc__dir" href="${esc(dir.getAttribute('href'))}" rel="noopener">Directions ${DIR}</a>` : '') + `</p><ul class="gd__shops" role="list">${shops}</ul></div>`;
    }) : [];
    return `<div class="gd__top">${ph ? `<span class="gd__ph"><img src="${ph[0]}" alt="${esc(ph[1])}" loading="lazy" decoding="async" style="object-position:${ph[2]}"></span>` : ''}`
      + `<div class="gd__title"><p class="gc__city">${esc(c.n)}</p><p class="gc__state">${esc(stateName)}</p></div></div>`
      + `<div class="gd__row${cells.length === 1 ? ' is-one' : ''}">${cells.join('')}</div>`;
  }

  // c: every line of the plate starts a fixed gap off the 56-degree edge, so the type follows the leader up the plate (desktop only; the phone sheet is square)
  const SLANT = Math.tan(34 * Math.PI / 180);
  function slant(card) {
    const rows = [...card.querySelectorAll('[data-slant]')]; rows.forEach(r => { r.style.marginLeft = ''; });
    if (CARD !== 'c' || stacked.matches) { card.style.removeProperty('--h'); return; }
    // one pass on the natural layout: the rows do not wrap (map.css), so moving them sideways cannot change the plate's height
    const H = card.offsetHeight, cr = card.getBoundingClientRect();
    rows.map(r => { const rr = r.getBoundingClientRect(); return [r, rr.top - cr.top, rr.left - cr.left]; })
      .forEach(([r, y, left]) => { r.style.marginLeft = `${Math.max(0, Math.round((H - y) * SLANT + 18 - left))}px`; });
    card.style.setProperty('--h', `${card.offsetHeight}px`);
  }

  /* ---------- a city on the map: a button (the dot and the name), the leader, and its card ---------- */
  const cities = data.cities.map(c => {
    const li = items.find(q => q.dataset.li === c.s), stateName = li ? txt(li.querySelector('.atlas__state span')) : NAMES[c.s];
    const shops = li ? [...li.querySelectorAll('.atlas__group')].map(g => {
      const lis = [...g.querySelectorAll('li[data-mark]')], addr = g.querySelector('.atlas__addr');
      return `<div class="atlas__shop"><span class="atlas__marks" aria-hidden="true">${lis.map(x => `<i class="mark mark--${x.dataset.mark}"></i>`).join('')}</span>`
        + `<p class="atlas__where"><span>${esc(txt(addr.querySelector('span')))}</span>${link(addr.querySelector('a'))}</p>`
        + `<ul class="atlas__rows" role="list">${lis.map(x => `<li>${link(x.querySelector('a:not(.atlas__tel)'))}${link(x.querySelector('.atlas__tel'), 'atlas__tel')}</li>`).join('')}</ul></div>`;
    }).join('') : '';
    const el = document.createElement('div'); el.className = 'atlas__at'; el.dataset.s = c.s;
    el.innerHTML = `<button class="atlas__pick" type="button" aria-pressed="false" aria-controls="atlas-card-${c.s}"><i class="atlas__dot" aria-hidden="true"></i><span class="atlas__name">${c.n}</span></button><i class="atlas__lead" aria-hidden="true"></i>`;
    pinsBox.append(el);
    const card = document.createElement('div'); card.className = 'atlas__card'; card.id = `atlas-card-${c.s}`; card.dataset.s = c.s;
    card.setAttribute('role', 'region'); card.setAttribute('aria-label', `${c.n} showrooms`);
    card.innerHTML = CARD === 'd' ? wideCard(c, li, stateName) : CARD ? glassCard(c, li, stateName) : `<p class="atlas__ct">${c.n} <span>${esc(stateName)}</span></p><div class="atlas__shops">${shops}</div>`;
    if (CARD) card.classList.add('gc', `gc--${CARD}`);
    cardsBox.append(card);
    return { ...c, el, card, pick: el.querySelector('.atlas__pick'), label: el.querySelector('.atlas__name') };
  });

  /* ---------- the view: a centre in map units and a scale in px per unit. Two levels only ---------- */
  let W = 1, H = 1, dpr = 1, focus = [0, 0, 1, 1], room = [0, 0, 1, 1];
  const cam = { x: 0, y: 0, k: 1, ox: 0, oy: 0 };
  let active = null, hot = null, visible = false, moving = null;
  // focus: where the subject is framed (under the heading); room: where the card may stand
  function frames(k) {
    const pad = parseFloat(getComputedStyle(root).getPropertyValue('--pad')) || 24, top = parseFloat(getComputedStyle(root).getPropertyValue('--top')) || 104;
    const below = top + head.offsetHeight + 16;
    if (stacked.matches) {
      const c = k && cities.find(q => q.s === k), foot = H - (c ? c.card.offsetHeight + 40 : 32);
      return [[pad * .5, below, W - pad * .5, foot], [0, 0, W, H]];
    }
    return [[pad, below, W - pad, H - 72], [pad, top - 24, W - pad, H - 40]];
  }
  const centreOf = r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
  // the whole view: Minnesota to North Carolina, cropped, the land running off every edge (Alex's sketch); a phone takes a narrower piece
  const WHOLE = { wide: [-140, -392, 300, -4], phone: [-112, -392, 262, -52] };
  function target(k) {
    [focus, room] = frames(k);
    const r = focus, fw = r[2] - r[0], fh = r[3] - r[1];
    if (!k) {
      const b = phone.matches ? WHOLE.phone : WHOLE.wide, s = Math.min(fw / (b[2] - b[0]), fh / (b[3] - b[1]));
      return keep({ x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, k: s });
    }
    const b = STATE[k].box, bw = b[2] - b[0], bh = b[3] - b[1];
    const s = Math.min(fw / bw, fh / bh) * (stacked.matches ? 1.0 : CARD === 'd' ? .72 : 1.08);   // d: the state smaller, so the wide card stands beside it
    const v = { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, k: s };
    const c = cities.find(q => q.s === k); if (!c) return keep(v);
    const [ox, oy] = centreOf(r), px = ox + (c.p[0] - v.x) * s, py = oy + (c.p[1] - v.y) * s, m = 16;
    let dx = 0, dy = 0;
    if (stacked.matches) {                                       // the dot stays clear of the card and of the heading
      const box = [px - 40, py - 40, px + 40, py + 40];
      if (box[2] > r[2]) dx = box[2] - r[2]; if (box[0] - dx < r[0]) dx = box[0] - r[0];
      if (box[1] < r[1]) dy = box[1] - r[1]; if (box[3] - dy > r[3]) dy = box[3] - r[3];
    } else {                                                     // the card stands inside the frame: the view slides, the scale stays
      const cw = c.card.offsetWidth, ch = c.card.offsetHeight, R = room;
      const lx = CARD === 'd' ? LXD : LX, ly = CARD === 'd' ? LYD : LY, box = [px - 20, py - ly - ch, px + lx + cw, py + 20];
      if (box[2] > R[2] - m) dx = box[2] - (R[2] - m); if (box[0] - dx < R[0] + m) dx = box[0] - (R[0] + m);
      if (box[1] < R[1] + m) dy = box[1] - (R[1] + m); if (box[3] - dy > R[3] - m) dy = box[3] - (R[3] - m);
    }
    v.x += dx / s; v.y += dy / s; return keep(v);
  }
  // the drawn sheet ends (geo-v7.py: x -1005..895, y -565..735): the frame never shows its edge
  const SHEET = [-1000, -560, 890, 730];
  function keep(v) {
    const [ox, oy] = centreOf(focus), top = v.y - oy / v.k, foot = v.y + (H - oy) / v.k, left = v.x - ox / v.k, right = v.x + (W - ox) / v.k;
    if (top < SHEET[1]) v.y += SHEET[1] - top; else if (foot > SHEET[3]) v.y -= foot - SHEET[3];
    if (left < SHEET[0]) v.x += SHEET[0] - left; else if (right > SHEET[2]) v.x -= right - SHEET[2];
    v.ox = ox; v.oy = oy; return v;                              // the frame's centre travels with the view (on phones it rises when the card comes up)
  }
  const toScreen = (x, y) => { const { ox, oy } = cam; return [ox + (x - cam.x) * cam.k, oy + (y - cam.y) * cam.k]; };

  /* ---------- one frame ---------- */
  const A = a => `rgba(239, 237, 232, ${a})`;
  function draw() {
    if (!visible && !moving) return;
    const { ox, oy, k } = cam, u = 1 / k;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (ox - cam.x * k), dpr * (oy - cam.y * k));
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (ISO) drawP(u); else {
    // the water: the graticule, faint, then the contours off every coast
    ctx.lineWidth = u; ctx.strokeStyle = A(.04); ctx.stroke(GRID);
    const fade = [.22, .15, .11, .08, .06, .045];
    COAST.forEach((p, i) => { ctx.strokeStyle = A(fade[i] || .04); ctx.stroke(p); });
    // the neighbours: land, a step quieter than the States
    ctx.fillStyle = '#16191b'; ctx.fill(NB, 'evenodd'); ctx.strokeStyle = A(.12); ctx.stroke(NB);
    // the lower 48: one mass, its relief laid on it
    ctx.fillStyle = '#1e2224'; ctx.fill(US, 'evenodd');
    if (img.complete && img.naturalWidth) {
      ctx.save(); ctx.clip(US, 'evenodd'); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .62;
      ctx.drawImage(img, RB[0], RB[2], RB[1] - RB[0], RB[3] - RB[2]); ctx.restore();
    }
    // the two states, very slightly lit; the chosen one a little more
    Object.entries(STATE).forEach(([key, s]) => { ctx.fillStyle = A(key === active ? .075 : key === hot ? .06 : .035); ctx.fill(s.path, 'evenodd'); });
    ctx.strokeStyle = A(.1); ctx.stroke(INNER);
    ctx.strokeStyle = A(.3); ctx.stroke(US);
    Object.entries(STATE).forEach(([key, s]) => { ctx.lineWidth = (key === active ? 1.25 : 1) * u; ctx.strokeStyle = A(key === active ? .7 : key === hot ? .55 : .4); ctx.stroke(s.path); });
    }
    // the dots, names, leader and card follow the map
    cities.forEach(c => {
      const [x, y] = toScreen(c.p[0], c.p[1]); c.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (!stacked.matches) { const lx = CARD === 'd' ? LXD : LX, ly = CARD === 'd' ? LYD : LY;
        c.card.style.setProperty('--x', `${(x + lx).toFixed(1)}px`); c.card.style.setProperty('--y', `${(y - ly - c.card.offsetHeight).toFixed(1)}px`);
        if (CARD === 'c') c.el.style.setProperty('--lead', `${(LEAD + c.card.offsetHeight / Math.sin(LEAD_ANGLE)).toFixed(1)}px`); }
      if (!moving) c.el.classList.toggle('is-left', x + 40 + c.label.offsetWidth > W - 8);   // a name that would leave the frame stands on the dot's other side
      if (big && c.s === active) {                                 // p: the chosen city's name set large on the map, left of its dot (on phones, under the heading)
        if (stacked.matches) { big.style.transform = 'none'; big.classList.add('is-top'); }
        else { big.classList.remove('is-top'); big.style.transform = `translate3d(${(x - 34).toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-100%, -50%)`; }
      }
    });
  }
  // p: monochrome; the sea a flat grey-black with a fine square grid, the land built from its own isolines, the chosen state a lighter plate
  function drawP(u) {
    ctx.lineWidth = u;
    ctx.strokeStyle = A(.03); ctx.stroke(FINE);
    ctx.strokeStyle = A(.07); ctx.stroke(GRID);
    const fade = [.16, .11, .08, .06, .045, .035];
    COAST.forEach((p, i) => { ctx.strokeStyle = A(fade[i] || .03); ctx.stroke(p); });
    ctx.fillStyle = '#121314'; ctx.fill(NB, 'evenodd'); ctx.strokeStyle = A(.1); ctx.stroke(NB);
    ctx.fillStyle = '#17181a'; ctx.fill(US, 'evenodd');
    ctx.save(); ctx.clip(US, 'evenodd');
    ctx.strokeStyle = A(.075); ctx.stroke(ISO); ctx.strokeStyle = A(.14); ctx.stroke(ISO_IX);
    ctx.restore();
    ctx.strokeStyle = A(.11); ctx.stroke(INNER);
    ctx.strokeStyle = A(.32); ctx.stroke(US);
    Object.entries(STATE).forEach(([key, s]) => {
      const on = key === active, h = key === hot;
      if (on || h) {
        ctx.fillStyle = A(on ? .06 : .03); ctx.fill(s.path, 'evenodd');
        ctx.save(); ctx.clip(s.path, 'evenodd'); ctx.strokeStyle = A(on ? .24 : .15); ctx.stroke(ISO); ctx.strokeStyle = A(on ? .42 : .26); ctx.stroke(ISO_IX); ctx.restore();
      }
      ctx.lineWidth = (on ? 1.25 : 1) * u; ctx.strokeStyle = A(on ? .85 : h ? .6 : .42); ctx.stroke(s.path); ctx.lineWidth = u;
    });
  }

  function paint() {
    cities.forEach(c => {
      const on = c.s === active;
      c.el.classList.toggle('is-chosen', on && !moving);
      c.el.classList.toggle('is-hot', c.s === hot);
      c.el.classList.toggle('is-away', !!active && !on);
      c.card.classList.toggle('is-on', on && !moving);
      c.pick.setAttribute('aria-pressed', String(on));
      c.pick.setAttribute('aria-label', on ? `${c.n}: back to both cities` : `${c.n}, ${NAMES[c.s]}: show its showrooms`);
    });
    root.classList.toggle('is-state', !!active);
    if (big) { const c = cities.find(q => q.s === active); if (c) { big.firstChild.textContent = c.n; big.lastChild.textContent = `${NAMES[c.s]}   ${LL[c.s] || ''}`; } big.classList.toggle('is-on', !!active && !moving); }
    canvas.style.cursor = active ? 'zoom-out' : hot ? 'pointer' : 'default';
    draw();
  }

  /* ---------- the move: the scale changes evenly (log), and the point being zoomed on keeps a straight way across the screen ---------- */
  function go(k) {
    const to = target(k), from = { ...cam };
    if (moving) moving.kill();
    if (!motion) { Object.assign(cam, to); moving = null; paint(); return; }
    const t = { v: 0 }, same = Math.abs(to.k / from.k - 1) < .02;
    moving = gsap.to(t, {
      v: 1, duration: same ? .9 : 1.35, ease: 'power3.inOut',
      onUpdate() {
        const kk = from.k * Math.pow(to.k / from.k, t.v), w = same ? t.v : (1 - from.k / kk) / (1 - from.k / to.k);
        cam.k = kk; cam.x = from.x + (to.x - from.x) * w; cam.y = from.y + (to.y - from.y) * w; cam.ox = from.ox + (to.ox - from.ox) * t.v; cam.oy = from.oy + (to.oy - from.oy) * t.v; draw();
      },
      onComplete() { moving = null; Object.assign(cam, to); paint(); },
    });
    paint();
  }

  /* ---------- choosing: on the map only. The heading's line swaps "Choose a city" for the way back; nothing jumps ---------- */
  let lastKey = false;
  document.addEventListener('keydown', () => { lastKey = true; }, true); ['pointerdown', 'wheel'].forEach(t => document.addEventListener(t, () => { lastKey = false; }, { capture: true, passive: true }));
  const pickOf = k => cities.find(c => c.s === k).pick;
  function select(k) {
    if (k === active) return;
    const was = active; active = k; hot = null;
    backBtn.hidden = !active; hint.hidden = !!active;
    if (lastKey && was && !k && (document.activeElement === backBtn || document.activeElement === document.body || cardsBox.contains(document.activeElement))) pickOf(was).focus({ preventScroll: true });   // back: the focus returns to the city it left
    go(k);
  }
  const back = () => select(null);
  // stacked (tablet, phone): a city chosen brings the whole map into view
  const showMap = () => { if (!stacked.matches) return; const r = view.getBoundingClientRect(); if (r.top >= -2 && r.bottom <= window.innerHeight + 2) return; const y = r.top + window.scrollY - Math.max(0, (window.innerHeight - r.height) / 2); window.ztLenis ? window.ztLenis.scrollTo(y, { immediate: !motion, duration: 1.1 }) : window.scrollTo({ top: y, behavior: motion ? 'smooth' : 'auto' }); };
  backBtn.addEventListener('click', back);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.defaultPrevented || !visible || !active || document.querySelector('.nav.is-open, .stage.is-open, .mega.is-open, .is-inquiring')) return;
    e.preventDefault(); back();
  });
  const hover = k => { if (active || k === hot) return; hot = k; paint(); };
  // a city's button chooses it; on the chosen one it returns (Alex, 28 Nov 2026)
  pinsBox.addEventListener('click', e => { const b = e.target.closest('.atlas__pick'); if (!b) return; const k = b.closest('.atlas__at').dataset.s; if (k === active) back(); else { select(k); showMap(); } });
  pinsBox.addEventListener('mouseover', e => { if (!fine) return; const c = e.target.closest('.atlas__at'); hover(c ? c.dataset.s : null); });
  pinsBox.addEventListener('focusin', e => { const c = e.target.closest('.atlas__at'); if (c) hover(c.dataset.s); });
  pinsBox.addEventListener('focusout', () => hover(null));

  /* ---------- the map answers one click: a state chooses it; with a state chosen, a click on the map returns ---------- */
  const at = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function stateAt(x, y) {
    const { ox, oy, k } = cam;
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (ox - cam.x * k), dpr * (oy - cam.y * k));
    for (const key of Object.keys(STATE)) if (ctx.isPointInPath(STATE[key].path, x * dpr, y * dpr, 'evenodd')) return key;
    return null;
  }
  let down = null;
  canvas.addEventListener('pointerdown', e => { down = at(e); });
  canvas.addEventListener('pointerup', e => {
    const d = down, p = at(e); down = null; if (!d || Math.hypot(p[0] - d[0], p[1] - d[1]) > 8) return;
    if (active) back(); else { const k = stateAt(...p); if (k) { select(k); showMap(); } }
  });
  canvas.addEventListener('pointermove', e => { if (!fine || e.pointerType === 'touch' || active || moving) return; hover(stateAt(...at(e))); });
  canvas.addEventListener('pointerleave', () => hover(null));

  /* ---------- size and visibility ---------- */
  function size() {
    W = view.clientWidth; H = view.clientHeight; if (!W || !H) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (moving) { moving.kill(); moving = null; }
    cities.forEach(c => slant(c.card));
    Object.assign(cam, target(active)); paint();
  }
  new ResizeObserver(size).observe(view);
  new IntersectionObserver(es => es.forEach(en => { visible = en.isIntersecting; if (visible) draw(); }), { threshold: 0 }).observe(canvas);
  visible = true; size(); paint();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { cities.forEach(c => slant(c.card)); if (!moving) { Object.assign(cam, target(active)); draw(); } });
  host.classList.add('has-atlas');
  return { select };
}
