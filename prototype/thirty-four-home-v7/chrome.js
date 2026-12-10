/* ZT · the shared chrome for the pages beyond the homepage (inventory.html, vehicle.html): the stuck navigation and the
   mega menu, with the homepage's markup, classes and behaviour (home.js, "mega menu"). The Inquire panel is inquire.js.
   home.js stays the homepage's own: it drives the hero, the brand columns and the map, none of which exist here.
   When home.js is next refactored, its menu block can import this file instead of carrying a copy (10 Dec 2026). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) root.classList.add('rm');   // the card and nav rules written for the homepage's reduced-motion state

  const nav = $('#nav'), mega = $('#mega'), veil = $('.mega-veil'), toggle = $('.nav__toggle');
  if (!nav || !mega) return;
  const megaBtns = $$('[data-mega]'), panels = $$('.mega [data-panel]');
  let open = false, panel = 'inventory', shotT, hoverT, topShot = null, zTop = 1;
  const frame = $('.mega__frame', mega), shots = frame ? $$('img', frame) : [];
  const roomy = matchMedia('(min-width: 1400px)');   // the band; below it the Menu sheet (1101 before 10 Dec 2026)

  function showShot(id) {
    if (!frame || getComputedStyle(frame).display === 'none') return;
    const img = $(`[data-shot="${id}"]`, frame);
    if (!img || img === topShot) return;
    topShot = img;
    img.style.zIndex = ++zTop;
    img.classList.remove('is-in'); void img.offsetWidth; img.classList.add('is-in');
    const done = e => { if (e.target !== img) return; img.removeEventListener('transitionend', done); if (topShot === img) shots.forEach(o => { if (o !== img) o.classList.remove('is-in'); }); };
    img.addEventListener('transitionend', done);
  }
  function activate(row, first) {
    if (!row || !roomy.matches) return;
    $$('.mrow', row.parentElement).forEach(r => r.classList.toggle('is-active', r === row));
    clearTimeout(shotT);
    if (first) shotT = setTimeout(() => showShot(row.dataset.shot), 200); else showShot(row.dataset.shot);
  }
  $$('.mega .mrow').forEach(row => {
    row.addEventListener('pointerenter', () => { clearTimeout(hoverT); hoverT = setTimeout(() => activate(row), 80); });
    row.addEventListener('pointerleave', () => clearTimeout(hoverT));
    row.addEventListener('focusin', () => activate(row));
  });
  mega.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const mains = $$('[data-panel]:not([hidden]) .mrow__main', mega), i = mains.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    mains[(i + (e.key === 'ArrowDown' ? 1 : mains.length - 1)) % mains.length].focus({ preventScroll: true });
  });
  let preloaded = false;
  const preload = () => { if (preloaded) return; preloaded = true; shots.forEach(i => { i.loading = 'eager'; i.decode && i.decode().catch(() => {}); }); };
  [...megaBtns, toggle].forEach(b => { b.addEventListener('pointerenter', preload, { once: true }); b.addEventListener('focus', preload, { once: true }); });

  function setPanel(name) {
    panel = name;
    panels.forEach(p => { p.hidden = p.dataset.panel !== name; });
    megaBtns.forEach(b => b.setAttribute('aria-expanded', String(open && b.dataset.mega === name)));
    if (open) activate($('.mrow', $(`[data-panel="${name}"]`, mega)), true);
  }
  function setOpen(v, link) {
    $$('.nav__links a').forEach(a => a.classList.toggle('is-hot', v && a === link));
    if (v === open) return;
    open = v;
    mega.classList.toggle('is-open', v); veil.classList.toggle('is-open', v); nav.classList.toggle('is-open', v);
    root.classList.toggle('menu-open', v);   // srp.js and vdp.js step their foot bars aside
    toggle.setAttribute('aria-expanded', String(v));
    megaBtns.forEach(b => b.setAttribute('aria-expanded', String(v && b.dataset.mega === panel)));
    $('.nav__toggle-label').textContent = v ? 'Close' : 'Menu';
    mega.inert = !v;
    if (v) {
      mega.style.setProperty('--navh', nav.offsetHeight + 'px');
      mega.scrollTop = 0; preload(); activate($('.mrow', $(`[data-panel="${panel}"]`, mega)), true);
    } else {
      clearTimeout(shotT);
      setTimeout(() => { if (!open) { topShot = null; shots.forEach(o => o.classList.remove('is-in')); } }, 450);
    }
  }
  mega.inert = true;
  let opener = toggle;
  toggle.addEventListener('click', () => { opener = toggle; if (!open) setPanel('brands'); setOpen(!open); if (open) { const f = $('a', mega); f && f.focus({ preventScroll: true }); } });
  megaBtns.forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation(); opener = btn;
    if (open && panel === btn.dataset.mega) { setOpen(false); return; }
    setPanel(btn.dataset.mega); setOpen(true, btn);
    if (e.detail === 0) { const f = $('[data-panel]:not([hidden]) a', mega); f && f.focus({ preventScroll: true }); }
  }));
  veil.addEventListener('click', () => setOpen(false));
  mega.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { setOpen(false); opener.focus(); } });
  window.ztMenu = { close: () => setOpen(false) };
})();
