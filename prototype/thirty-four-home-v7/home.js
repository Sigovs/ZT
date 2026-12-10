/* ZT homepage v7 · everything after the approved hero.
   Menu · films · marque columns that open in place · the house · inventory · service · showrooms · enquire.
   The 34° line is used where it starts or ends something; the rooms in between move on their own terms.
   Every section is complete without script and with reduced motion. */

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const motion = hasGSAP && !root.classList.contains('rm');
  const mobile = window.matchMedia('(max-width: 900px)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const M = Math.tan(34 * Math.PI / 180);
  const splitChars = el => { el.setAttribute('aria-label', el.textContent); el.innerHTML = [...el.textContent].map(c => `<span class="ch" aria-hidden="true"><span>${c === ' ' ? '&nbsp;' : c}</span></span>`).join(''); return $$('.ch > span', el); };
  // a heading set in lines (Showrooms, 9 Dec 2026) keeps its lines, and each word stays whole: a line never breaks inside a word
  const chars = t => [...t].map(c => `<span class="ch" aria-hidden="true"><span>${c}</span></span>`).join('');
  const splitLines = el => { el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim()); $$(':scope > span', el).forEach(line => { line.innerHTML = line.textContent.trim().split(/\s+/).map(w => `<span class="w">${chars(w)}</span>`).join(' '); }); return $$('.ch > span', el); };
  const lenis = () => window.ztLenis;
  const VP9 = !!document.createElement('video').canPlayType('video/webm; codecs="vp9"');
  const film = url => (VP9 ? url.replace(/\.mp4(\?|$)/, '.webm$1') : url);   // every MP4 in assets/ has a .webm beside it (9 Dec 2026)
  const goTo = (y, opts) => (lenis() ? lenis().scrollTo(y, opts) : window.scrollTo({ top: (typeof y === 'number' ? y : y.getBoundingClientRect().top + window.scrollY) + ((opts && opts.offset) || 0), behavior: motion ? 'smooth' : 'auto' }));   // the offset holds without Lenis too
  if (motion) gsap.registerPlugin(ScrollTrigger);

  /* =========================== mega menu =========================== */
  const nav = $('#nav'), mega = $('#mega'), veil = $('.mega-veil'), toggle = $('.nav__toggle');
  const navLinks = $$('.nav__links a'), megaGroups = $$('.mega [data-group]');
  // Inventory and Brands open one panel, each with its own contents (Alex, 9 Dec 2026: "mne nado odinakovij")
  const megaBtns = $$('[data-mega]'), panels = $$('.mega [data-panel]');
  let open = false, closeT, panel = 'brands';
  function setPanel(name) {
    panel = name;
    panels.forEach(p => { p.hidden = p.dataset.panel !== name; });
    megaBtns.forEach(b => b.setAttribute('aria-expanded', String(open && b.dataset.mega === name)));
    if (open) activate($('.mrow', $(`[data-panel="${name}"]`, mega)), true);
  }

  /* the viewfinder: one row is always active; its photograph is cut in over the last along the slanted keys' angle (CSS does the cut) */
  const frame = $('.mega__frame', mega), shots = frame ? $$('img', frame) : [];
  const roomy = window.matchMedia('(min-width: 1400px)');   // the band; below it the Menu sheet (1101 before 10 Dec 2026)
  let topShot = null, zTop = 1, hoverT, shotT;
  function showShot(id) {
    if (!frame || getComputedStyle(frame).display === 'none') return;
    const img = $(`[data-shot="${id}"]`, frame);
    if (!img || img === topShot) return;
    topShot = img;
    img.style.zIndex = ++zTop;
    img.classList.remove('is-in'); void img.offsetWidth; img.classList.add('is-in');
    const done = e => {
      if (e.target !== img) return;
      img.removeEventListener('transitionend', done);
      if (topShot === img) shots.forEach(o => { if (o !== img) o.classList.remove('is-in'); });   // the covered pictures go only once they are covered
    };
    img.addEventListener('transitionend', done);
  }
  function activate(row, first) {
    if (!row || !roomy.matches) return;
    $$('.mrow', row.parentElement).forEach(r => r.classList.toggle('is-active', r === row));
    clearTimeout(shotT);
    if (first) shotT = setTimeout(() => showShot(row.dataset.shot), 200);   // after the ground has begun to unroll
    else showShot(row.dataset.shot);
  }
  $$('.mega .mrow').forEach(row => {
    row.addEventListener('pointerenter', () => { clearTimeout(hoverT); hoverT = setTimeout(() => activate(row), 80); });   // a fast sweep does not flicker
    row.addEventListener('pointerleave', () => clearTimeout(hoverT));
    row.addEventListener('focusin', () => activate(row));
  });
  mega.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const mains = $$('[data-panel]:not([hidden]) .mrow__main', mega), i = mains.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const next = mains[(i + (e.key === 'ArrowDown' ? 1 : mains.length - 1)) % mains.length];
    next.focus({ preventScroll: true });
  });
  // the nine photographs are fetched the first time the visitor comes near a word that opens the panel
  let preloaded = false;
  const preload = () => { if (preloaded) return; preloaded = true; shots.forEach(i => { i.loading = 'eager'; i.decode && i.decode().catch(() => {}); }); };
  [...megaBtns, toggle].forEach(b => { b.addEventListener('pointerenter', preload, { once: true }); b.addEventListener('focus', preload, { once: true }); });
  function setHot(key) {
    navLinks.forEach(a => a.classList.toggle('is-hot', !!key && a === key));
    megaGroups.forEach(c => c.classList.toggle('is-hot', !!key && c.dataset.group === key.dataset.menu));
  }
  function setOpen(v, link) {
    clearTimeout(closeT);
    if (v) setHot(link || null);
    if (v === open) return;
    open = v;
    mega.classList.toggle('is-open', v); veil.classList.toggle('is-open', v); nav.classList.toggle('is-open', v);
    toggle.setAttribute('aria-expanded', String(v)); megaBtns.forEach(b => b.setAttribute('aria-expanded', String(v && b.dataset.mega === panel)));
    $('.nav__toggle-label').textContent = v ? 'Close' : 'Menu';
    mega.inert = !v;
    if (v) {
      mega.style.setProperty('--navh', nav.offsetHeight + 'px');   // the stuck bar is shorter; the rows start under the bar as it is now
      mega.scrollTop = 0; lenis() && lenis().stop();
      preload(); activate($('.mrow', $(`[data-panel="${panel}"]`, mega)), true);   // every open starts on the first row
    } else {
      setHot(null); if (!worldOpen) lenis() && lenis().start();
      clearTimeout(shotT);
      setTimeout(() => { if (!open) { topShot = null; shots.forEach(o => o.classList.remove('is-in')); } }, 450);   // the next open cuts into an empty frame
    }
  }
  mega.inert = true;
  toggle.addEventListener('click', () => { if (!open) setPanel('brands'); setOpen(!open); if (open) { const f = $('a', mega); f && f.focus({ preventScroll: true }); } });
  // the panel opens with a click on Inventory or Brands, never with a hover (Alex, 25 Nov 2026). A second click on the same word closes it;
  // a click on the other word changes the contents in place. Every other link goes to its section.
  megaBtns.forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    if (open && panel === btn.dataset.mega) { setOpen(false); return; }
    setPanel(btn.dataset.mega); setOpen(true, btn);
    if (e.detail === 0) { const f = $('[data-panel]:not([hidden]) a', mega); f && f.focus({ preventScroll: true }); }
  }));
  navLinks.forEach(a => { if (!a.hasAttribute('data-mega')) a.addEventListener('click', () => setOpen(false)); });
  let opener = toggle;
  [...megaBtns, toggle].forEach(b => b.addEventListener('click', () => { opener = b; }));
  veil.addEventListener('click', () => setOpen(false));
  mega.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });

  /* in-page links: the page runs on Lenis and one pinned scene, so targets are resolved here */
  const stageEnd = () => {
    const st = hasGSAP && ScrollTrigger.getAll().find(t => t.trigger === $('#stage') && t.pin);
    return st ? st.end : $('#marques');            // phones and static pages: the bands are in normal flow
  };
  const targetOf = hash => (hash === '#marques' ? stageEnd() : hash === '#top' ? 0 : $(hash));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.dataset.open) return;
    const t = targetOf(a.getAttribute('href'));
    if (t === null || t === undefined) return;
    e.preventDefault();
    if (a.dataset.filter) applyFilter(a.dataset.filter);
    // a section lands under the bar, not behind it (phone, 10 Dec 2026: the Collection's word was hidden by the header); a pinned stage's end is a number and lands as it is
    setTimeout(() => goTo(t, { duration: 1.2, offset: typeof t === 'number' ? 0 : -nav.offsetHeight }), 60);   // after the menu has released the scroll
  });

  /* =========================== films ===========================
     Three films on the page. Only the hero's is fetched up front; the others get a source when they come near
     the viewport. A film plays only while it is on screen. Phones and reduced motion show the poster frame
     until the visitor presses play. */
  const films = {};
  let worldOpen = false;
  $$('video[data-film]').forEach(v => { films[v.dataset.film] = { el: v, wanted: motion && !mobile, inView: false }; });
  // the hero's McLaren film plays on phones as well, like the other brands' films in the bar (Alex, 10 Dec 2026: "mclaren video ne igrajet na mobile"); reduced motion keeps the still
  if (films.hero && motion) films.hero.wanted = true;
  // the Service film plays on phones too, full screen and held (Alex, 10 Dec 2026: "play by default")
  if (films.craft && motion) films.craft.wanted = true;
  // 10 Dec 2026: the hero opens on McLaren's film. A phone held upright gets its first frame cropped for portrait; a phone on its side keeps the wide frame
  const portrait = window.matchMedia('(orientation: portrait)').matches;
  const HERO_STILL = mobile && portrait ? 'assets/video/hero-poster-mclaren-phone.jpg?v=2' : 'assets/video/hero-poster-mclaren.jpg?v=2';
  if (mobile && portrait && films.hero) films.hero.el.poster = HERO_STILL;
  let syncFilm = function (name) {
    const f = films[name]; if (!f) return;
    const play = f.wanted && f.inView && !document.hidden && !worldOpen;
    if (play) {
      if (f.el.dataset.src && !f.el.getAttribute('src')) f.el.src = film(f.el.dataset.src);
      const p = f.el.play(); if (p && p.catch) p.catch(() => {});
    } else f.el.pause();
    $$(`[data-film-toggle="${name}"]`).forEach(b => { b.setAttribute('aria-pressed', String(!f.wanted)); $('span', b).textContent = f.wanted ? 'Pause film' : 'Play film'; });
  };
  const syncAll = () => Object.keys(films).forEach(syncFilm);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { const f = films[en.target.dataset.film]; f.inView = en.isIntersecting; syncFilm(en.target.dataset.film); }), { rootMargin: '160px 0px' });
    Object.values(films).forEach(f => io.observe(f.el));
  }
  $$('[data-film-toggle]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const f = films[b.dataset.filmToggle]; f.wanted = !f.wanted; if (f.wanted) f.inView = true; syncFilm(b.dataset.filmToggle); }));
  document.addEventListener('visibilitychange', syncAll);
  syncAll();

  /* hero: each marque brings its own footage into the bar. A marque film is fetched the first time its mark is
     chosen and shown once it is actually playing; until then, and for marques without film, the still holds.
     Only one film plays at a time: choosing another marque pauses the opening (McLaren) film. */
  const marqueFilms = {};
  $$('video[data-marque-film]').forEach(v => {
    marqueFilms[v.dataset.marqueFilm] = v;
    v.addEventListener('playing', () => v.classList.add('is-playing'));
  });
  // the slide whose plate holds the page's own hero film (McLaren since 10 Dec 2026); every other slide has a marque film
  const HERO_KEY = films.hero && films.hero.el.closest('[data-plate]') ? films.hero.el.closest('[data-plate]').dataset.plate : 'collection';
  let heroKey = HERO_KEY;
  const heroAllowed = () => !root.classList.contains('rm') && (mobile || films.hero.wanted) && films.hero.inView && !document.hidden;
  function syncHero() {
    const mf = marqueFilms[heroKey];
    Object.entries(marqueFilms).forEach(([k, v]) => { if (k !== heroKey) { v.pause(); v.classList.remove('is-playing'); } });
    if (mf && heroAllowed()) {
      if (!mf.getAttribute('src')) mf.src = film(mf.dataset.src);
      const pr = mf.play(); if (pr && pr.catch) pr.catch(() => {});
    } else if (mf) mf.pause();
    const hero = films.hero.el;
    if (heroKey === HERO_KEY && films.hero.wanted && films.hero.inView && !document.hidden) { const pr = hero.play(); if (pr && pr.catch) pr.catch(() => {}); }
    else hero.pause();
  }
  document.addEventListener('zt:marque', e => { heroKey = e.detail.key; syncHero(); });
  const syncFilmBase = syncFilm;
  syncFilm = name => { syncFilmBase(name); if (name === 'hero') syncHero(); };

  // whichever film is in the bar, reduced to a 64×36 field of light, sits behind the word
  const amb = $('.hero__ambient');
  if (amb && !(motion && !mobile)) {
    const still = new Image(); still.src = HERO_STILL;
    still.decode().then(() => { amb.getContext('2d').drawImage(still, 0, 0, amb.width, amb.height); amb.classList.add('is-on'); }).catch(() => {});
  }
  if (amb && films.hero && motion && !mobile) {
    const ctx = amb.getContext('2d'); let n = 0;
    gsap.ticker.add(() => {
      if (n++ % 2) return;
      const v = marqueFilms[heroKey] && marqueFilms[heroKey].classList.contains('is-playing') ? marqueFilms[heroKey] : films.hero.el;
      if (v.paused || v.readyState < 2) return;
      try { ctx.drawImage(v, 0, 0, amb.width, amb.height); amb.classList.add('is-on'); } catch (err) { /* frame not ready */ }
    });
  }

  /* =========================== 2 · marque columns open in place ===========================
     No overlay and no second interface: the column itself widens until it is the scene. The other four fold
     to spines at its side and stay one click away. While the columns travel their edges lean, then stand
     upright again. On phones the 34° band grows taller instead. Scrolling is never locked. */
  const monolith = $('.monolith'), cols = $$('.col', monolith), closeAll = $('.monolith__close');
  const LEAN = 0.5;                                              // how far the edges lean while travelling
  let openKey = null, mBusy = false;
  const colOf = key => cols.find(c => c.dataset.col === key);
  const lines = col => $$('.col__open h3 > span, .col__place > span', col);
  const flat = 'polygon(0px 0px, 100% 0px, 100% 100%, 0px 100%)';
  if (mobile) cols.forEach(c => { c._base = c.offsetHeight - monolith.clientWidth * M; });   // the band's own height, before anything opens

  function settle(key) {                                         // final state, written without motion
    cols.forEach(c => {
      const on = c.dataset.col === key;
      c.classList.toggle('is-open', on); c.classList.toggle('is-spine', !!key && !on);
      $('.col__hit', c).setAttribute('aria-expanded', String(on));
      $('.sr-only', $('.col__hit', c)).textContent = c.querySelector('.col__name').textContent + (on ? ': close' : ': open');
    });
    monolith.classList.toggle('is-open', !!key);
    closeAll.hidden = !key || mobile;
    openKey = key;
  }

  function travel(key, instant) {
    const from = openKey;
    if (mBusy || key === from) return;
    if (!motion || instant) {
      settle(key);
      if (motion) cols.forEach(c => { gsap.set(c, mobile ? { clearProps: '--band' } : { flexGrow: key ? (c.dataset.col === key ? 14 : 0) : 1 }); gsap.set($('.col__body', c), { y: 0, x: 0, autoAlpha: 1 }); gsap.set(lines(c), { yPercent: 0 }); gsap.set($('.col__acts', c), { autoAlpha: 1, y: 0 }); if (!key) gsap.set(c, { clearProps: 'flexGrow' }); });
      if (!motion || !mobile) cols.forEach(c => { const img = $('img', c); img.style.objectPosition = c.dataset.col === key ? c.dataset.posOpen : ''; });
      if (hasGSAP) ScrollTrigger.refresh();
      return;
    }
    mBusy = true;
    monolith.classList.add('is-busy');
    const next = key && colOf(key), prev = from && colOf(from);
    const tl = gsap.timeline({ defaults: { ease: 'expo.inOut' }, onComplete: () => { monolith.classList.remove('is-busy'); mBusy = false; if (!key && !mobile) gsap.set(cols, { clearProps: 'flexGrow' }); if (mobile) ScrollTrigger.refresh(); } });

    // the text of the column being left goes first
    if (prev) {
      tl.to(lines(prev), { yPercent: 125, duration: 0.45, ease: 'power3.in', stagger: 0.03 }, 0)
        .to($('.col__acts', prev), { autoAlpha: 0, y: 10, duration: 0.3, ease: 'power2.in' }, 0)
        .to($('.col__body', prev), { y: 0, duration: 0.9 }, 0.1);
    }
    // desktop: the mark leaves at once, and comes back last, in the open column's bottom right corner (Alex, 26 Nov 2026)
    if (!mobile) [prev, next].forEach(c => c && gsap.set($('.col__body', c), { autoAlpha: 0, x: 0 }));
    settle(key);                                                 // classes first, so the open block can be measured
    const t0 = prev ? 0.3 : 0;

    if (mobile) {
      // phones: the band keeps its 34° cuts and grows taller
      cols.forEach(c => {
        const on = c === next, base = c._base;
        const target = on ? base + $('.col__open', c).offsetHeight + 28 : base;
        tl.to(c, { '--band': target + 'px', duration: 1.0 }, t0);
      });
    } else {
      // desktop: the columns trade width; their edges lean while they travel and stand up again
      const lean = { p: 0 };
      tl.to(cols, { flexGrow: i => (key ? (cols[i] === next ? 14 : 0) : 1), duration: 1.25 }, t0)
        .to(lean, { p: 1, duration: 1.25, ease: 'none', onUpdate: () => {
          const k = Math.sin(Math.PI * lean.p);
          cols.forEach(c => { const sk = Math.min(c.offsetWidth * LEAN, 120) * k; c.style.clipPath = sk < 0.5 ? flat : `polygon(${sk}px 0px, 100% 0px, calc(100% - ${sk}px) 100%, 0px 100%)`; });
        } }, t0);
      cols.forEach(c => tl.to($('img', c), { objectPosition: c === next ? c.dataset.posOpen : c.dataset.pos, duration: 1.25 }, t0));
    }
    if (next) {
      const bodyEl = $('.col__body', next), y0 = +gsap.getProperty(bodyEl, 'y') || 0;
      const lift = Math.max(0, bodyEl.getBoundingClientRect().bottom - y0 - $('.col__open', next).getBoundingClientRect().top + (mobile ? 16 : 28));
      tl.fromTo($('img', next), { scale: 1.1 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, t0 + 0.1)
        .to($('.col__body', next), mobile ? { y: -lift, duration: 1.1 } : { y: 0, duration: 0.01 }, t0 + 0.1)
        .fromTo(lines(next), { yPercent: 125 }, { yPercent: 0, duration: 1.0, ease: 'expo.out', stagger: 0.07 }, t0 + 0.6)
        .fromTo($('.col__acts', next), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out' }, t0 + 0.85);
      if (!mobile) tl.fromTo(bodyEl, { autoAlpha: 0, x: 72 }, { autoAlpha: 1, x: 0, duration: 1.0, ease: 'expo.out' }, t0 + 1.45);
    }
    if (prev && !key && !mobile) tl.to($('.col__body', prev), { autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, t0 + 1.0);
  }

  cols.forEach(c => $('.col__hit', c).addEventListener('click', () => travel(openKey === c.dataset.col ? null : c.dataset.col)));
  closeAll.addEventListener('click', () => { travel(null); const h = openKey && $('.col__hit', colOf(openKey)); h && h.focus({ preventScroll: true }); });
  document.addEventListener('zt:monolith', e => { if (!e.detail.live && openKey) travel(null, true); });   // scrolled back into the hero
  if (motion && !mobile) ScrollTrigger.create({ trigger: '#house', start: 'top top', onEnter: () => openKey && travel(null, true) });
  // menu marks: travel to the columns, then open the one that was asked for
  document.addEventListener('click', e => {
    const opener = e.target.closest('[data-open]');
    if (!opener || opener.dataset.open === 'inquire') return;   // Inquire is inquire.js's: it is not a brand column (it threw with reduced motion and on phones)
    e.preventDefault();
    const key = opener.dataset.open;
    setTimeout(() => goTo(mobile || !motion ? colOf(key) : stageEnd(), { duration: 1.2, offset: mobile || !motion ? -nav.offsetHeight : 0 }), 60);   // the column stands under the bar as it is (-60 on phones before 10 Dec 2026; below 800 the bar has the marks' second row)
    setTimeout(() => travel(key), motion ? 1500 : 100);
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (open) { setOpen(false); opener.focus(); } else if (openKey) travel(null);
  });

  /* =========================== 4 · inventory ===========================
     Real stock in profile on glass cards. The filter swaps which cars are shown; the finder goes to the live listings. */
  const stock = $('.stock');
  const lots = $$('.lot[data-marque]', stock), lotAll = $('[data-lot-all]', stock), stockStatus = $('[data-stock-status]', stock);
  const FACETS = JSON.parse($('[data-facets]', stock).textContent);
  const LIVE = 'https://www.charlottemclaren.com/all-inventory/';
  const liveURL = (make, model) => LIVE + (make ? `?make=%5B${encodeURIComponent(make)}%5D${model ? `&model=%5B${encodeURIComponent(model)}%5D` : ''}&main=make` : '');
  const MAKE_OF = { czinger: ['CZINGER', 'Czinger'], ferrari: ['FERRARI', 'Ferrari'], koenigsegg: ['KOENIGSEGG', 'Koenigsegg'], mclaren: ['MCLAREN', 'McLaren'], 'rolls-royce': ['ROLLS-ROYCE', 'Rolls-Royce'] };
  const sumOf = make => FACETS[make].reduce((n, m) => n + m[2], 0);
  let stockKey = 'all', stockTl;

  // the cards lift, the cars drive in from the right
  function driveIn(list, stagger = 0.07) {
    const cards = list.map(l => $(':scope > a', l)), text = list.flatMap(l => $$('.lot__id, .lot__facts', l));
    // v7, 9 Dec 2026: a listing photograph fills its frame, so the picture drives in inside the frame (a slight overscale
    // keeps the frame covered); a cut-out car (v6 markup) still drives in as a whole
    const cars = list.map(l => { const c = $('.lot__car', l); return c.classList.contains('lot__car--photo') ? $('img', c) : c; });
    const isPhoto = c => c.tagName === 'IMG';
    return gsap.timeline()
      .fromTo(cards, { y: 46 }, { y: 0, duration: 1.2, stagger, ease: 'expo.out', clearProps: 'transform' }, 0)
      .fromTo(cars, { x: i => isPhoto(cars[i]) ? 0 : (mobile ? 40 : 90), xPercent: i => isPhoto(cars[i]) ? (mobile ? 3 : 4) : 0, scale: i => isPhoto(cars[i]) ? 1.1 : 1, autoAlpha: 0 },
        { x: 0, xPercent: 0, scale: 1, autoAlpha: 1, duration: 1.25, stagger, ease: 'expo.out', clearProps: 'transform,opacity,visibility' }, 0.1)
      .fromTo(text, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: stagger / 2, ease: 'power2.out', clearProps: 'opacity,visibility' }, 0.45);
  }
  function setLots(key) {
    const strip = stock.classList.contains('is-strip');   // v6: the strip carries every car we have, and ends on the way to all of them
    lots.forEach(l => { l.hidden = key === 'all' ? l.hasAttribute('data-more') : l.dataset.marque !== key; });   // the strip shows seven cars (Alex, 1 Dec 2026: four out)
    const m = MAKE_OF[key];
    lotAll.hidden = !m && !strip;
    if (!m && strip) { $('a', lotAll).href = LIVE; $('[data-all-label]', lotAll).textContent = 'All cars in stock'; }
    stock.classList.toggle('is-filtered', !!m);
    if (m) {
      const n = sumOf(m[0]);
      $('a', lotAll).href = liveURL(m[0]);
      $('[data-all-label]', lotAll).textContent = n === 1 ? `The only ${m[1]} in stock` : `All ${n} from ${m[1]}`;
    }
    const n = lots.filter(l => !l.hidden).length;
    stock.classList.toggle('is-full', n >= 3);
    stockStatus.textContent = m ? `${n} ${m[1]} shown of ${sumOf(m[0])} in stock` : 'Cars from all five brands shown';
  }
  function applyFilter(key) {
    $$('.filter__btn', stock).forEach(b => { const on = b.dataset.filter === key; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    if (key === stockKey) return;
    stockKey = key;
    if (!motion) { setLots(key); return; }
    rowTls.forEach(t => t.progress(1));
    if (stockTl) stockTl.kill();
    const leaving = lots.concat(lotAll).filter(l => !l.hidden);
    // one state at a time: the cars on the line leave, then the next ones arrive
    stockTl = gsap.timeline();
    stockTl.to(leaving, { autoAlpha: 0, duration: 0.28, ease: 'power2.in' })
      .add(() => {
        gsap.set(lots.concat(lotAll), { clearProps: 'opacity,visibility' });
        setLots(key);
        stockTl.add(driveIn(lots.filter(l => !l.hidden)));
        if (!lotAll.hidden) gsap.fromTo(lotAll, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 0.5, clearProps: 'opacity,visibility' });
        ScrollTrigger.refresh();
      });
  }
  $$('.filter__btn', stock).forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  if (stock.classList.contains('is-strip')) setLots('all');

  {   // save, share, text. Saved cars are remembered in this browser only; a text carries the car and its link to any number
    const KEY = 'zt-saved';
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
    const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private window */ } };
    const tell = (el, word, rest) => {
      $$('.is-told', el.parentElement).forEach(o => { if (o !== el) { clearTimeout(o._t); o.classList.remove('is-told'); o.dataset.tip = o._rest; } });
      el._rest = rest; el.dataset.tip = word; el.classList.add('is-told'); stockStatus.textContent = word; clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove('is-told'); el.dataset.tip = rest; }, 1600); };
    let saved = read();
    $$('.lot__tools', stock).forEach(box => {
      const { name, url } = box.dataset, save = $('[data-tool="save"]', box), share = $('[data-tool="share"]', box), text = $('[data-tool="text"]', box);
      const paint = () => { const on = saved.includes(url); save.setAttribute('aria-pressed', String(on)); if (!save.classList.contains('is-told')) save.dataset.tip = on ? 'Saved' : 'Save'; };
      paint();
      save.addEventListener('click', () => { const on = !saved.includes(url); saved = on ? saved.concat(url) : saved.filter(u => u !== url); write(saved); paint(); tell(save, on ? 'Saved' : 'Removed', on ? 'Saved' : 'Save'); });
      share.addEventListener('click', async () => {
        if (navigator.share && !fine) { try { await navigator.share({ title: name, url }); } catch (e) { /* closed */ } return; }
        try { await navigator.clipboard.writeText(url); tell(share, 'Link copied', 'Share'); } catch (e) { tell(share, 'Copy failed', 'Share'); }
      });
      text.href = 'sms:?&body=' + encodeURIComponent(name + ' ' + url);
    });
  }

  {   // the finder: make, then model, then the live listings with both already applied
    const find = $('[data-find]', stock), mk = $('[data-make]', find), md = $('[data-model]', find), label = $('[data-find-label]', find);
    const total = Object.keys(FACETS).reduce((n, k) => n + sumOf(k), 0);
    const say = () => {
      const m = mk.value && FACETS[mk.value], one = m && md.value && m.find(x => x[0] === md.value);
      const n = one ? one[2] : m ? sumOf(mk.value) : total;
      label.textContent = m ? `Show ${n}` : `Browse all ${n}`;
    };
    const fill = () => {
      const m = FACETS[mk.value];
      md.length = 1;
      (m || []).forEach(x => md.add(new Option(`${x[1]} (${x[2]})`, x[0])));
      md.disabled = !m;
      say();
    };
    mk.addEventListener('change', fill);
    md.addEventListener('change', say);
    fill();
    // "Browse all 240" with no make chosen lands on the Collection's own listing page (10 Dec 2026); a make goes to the live feed as before
    find.addEventListener('submit', e => { e.preventDefault(); window.location.href = mk.value ? liveURL(mk.value, md.value) : 'inventory.html'; });
  }

  const rowTls = [];
  if (motion) {
    const word = $('[data-word]', stock), shown = lots.filter(l => !l.hidden), per = mobile ? 1 : 3;
    // the word is Alex's own drawing (assets/the-collection.svg): it is written on from the left, once
    const hand = $('.stock__hand', stock);
    if (hand) gsap.fromTo(hand, { clipPath: 'inset(-12% 100% -12% -2%)' }, { clipPath: 'inset(-12% -2% -12% -2%)', duration: 1.7, ease: 'power2.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: stock, start: 'top 68%', once: true } });
    else if (word) gsap.from(splitChars(word), { yPercent: 135, duration: 1.2, stagger: 0.035, ease: 'expo.out', scrollTrigger: { trigger: stock, start: 'top 68%', once: true } });
    if (stock.classList.contains('is-strip')) {
      const tl = driveIn(shown.slice(0, mobile ? 2 : 4), 0.1).pause(0);
      rowTls.push(tl);
      ScrollTrigger.create({ trigger: stock, start: 'top 72%', once: true, onEnter: () => tl.play() });
      if (!mobile) {
        // the strip is pinned while the page's own scroll carries it sideways, to its last card
        const row = $('.lots', stock), cta = $('.nav__cta');
        const run = () => Math.max(0, row.scrollWidth - (stock.clientWidth - row.offsetLeft));
        const docked = () => innerWidth > 1200 && getComputedStyle($('.filter', stock)).display !== 'none';   // the tabs are hidden for now (1 Dec 2026)   // wide screens: the tabs stand in the navigation's row while the strip runs
        const navc = () => { if (cta) stock.style.setProperty('--navc', Math.round(10 + cta.offsetHeight / 2) + 'px'); };   // the compact (stuck) bar: 10px above its keys
        navc(); ScrollTrigger.addEventListener('refreshInit', navc);
        gsap.to(row, { x: () => -run(), ease: 'none', scrollTrigger: { trigger: stock, start: () => (stock.offsetHeight < innerHeight ? 'bottom bottom' : 'top top'), end: () => '+=' + run(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });   // a strip shorter than the screen pins on its foot: no empty grey band under it (audit, 9 Dec 2026)
        ScrollTrigger.create({ trigger: stock, start: 'top 110px', end: () => '+=' + (110 + run() + 80), invalidateOnRefresh: true,
          onToggle: self => document.documentElement.classList.toggle('strip-docked', self.isActive && docked()) });
        ScrollTrigger.sort(); ScrollTrigger.refresh();   // the brands' pin (main.js) was made first but stands lower on the page: order by position
      }
    } else for (let i = 0; i < shown.length; i += per) {
      const row = shown.slice(i, i + per), tl = driveIn(row, 0.12).pause(0);
      rowTls.push(tl);
      ScrollTrigger.create({ trigger: row[0], start: 'top 82%', once: true, onEnter: () => tl.play() });
    }
  }


  /* =========================== beyond the showroom: the filmstrip ===========================
     The strip is a native sideways scroller (touch, trackpad, keyboard) that can also be dragged with a mouse.
     Its tiles are in the markup. If data-feed is given an endpoint, the same shape is fetched and drawn instead;
     that endpoint must be a server the dealership controls, so no Instagram token ever reaches the page. */
  {
    const strip = $('.reelstrip'), track = $('.reelstrip__track', strip);
    const feed = strip.dataset.feed;
    if (feed) fetch(feed).then(r => r.json()).then(d => {
      const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
      track.innerHTML = d.posts.map(p => `<li class="post post--${esc(p.shape)}" data-y="${+p.y || 0}"><a class="post__link" href="${esc(p.url)}" rel="noopener"><span class="post__media"><img src="${esc(p.img)}" alt="${esc(p.alt)}" loading="lazy">${p.kind === 'reel' ? '<span class="post__kind">Reel</span>' : ''}</span><span class="post__cap"><b>${esc(p.handle)}</b><span>${esc(p.cap)}</span></span></a></li>`).join('');
    }).catch(() => { /* the curated tiles stay */ });
    // drag with a mouse; a drag never becomes a click
    let down = false, x0 = 0, s0 = 0, moved = 0;
    strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; x0 = e.clientX; s0 = strip.scrollLeft; });
    window.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; moved = Math.max(moved, Math.abs(dx)); if (moved > 6) strip.classList.add('is-dragging'); strip.scrollLeft = s0 - dx; });
    window.addEventListener('pointerup', () => { down = false; setTimeout(() => strip.classList.remove('is-dragging'), 0); });
    strip.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    strip.addEventListener('dragstart', e => e.preventDefault());
    // the one reel that moves plays while the pointer rests on it
    $$('.post video', strip).forEach(v => {
      const tile = v.closest('.post');
      v.addEventListener('playing', () => v.classList.add('is-playing'));
      if (fine && motion) {
        tile.addEventListener('mouseenter', () => { if (!v.getAttribute('src')) v.src = film(v.dataset.src); const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); });
        tile.addEventListener('mouseleave', () => { v.pause(); v.classList.remove('is-playing'); });
      }
    });
    if (motion) {
      gsap.from('.beyond__head .ln > span', { yPercent: 135, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.beyond__head', start: 'top 82%', once: true } });
      // the strip arrives already travelling: a short drift tied to the page scroll, then it is the visitor's
      if (!mobile) gsap.fromTo(track, { x: () => innerWidth * 0.14 }, { x: 0, ease: 'none', scrollTrigger: { trigger: strip, start: 'top bottom', end: 'top 30%', scrub: 0.6 } });
    }
  }

  /* service: the call to book opens the Inquire panel with the subject already written, if the visitor has not written one */
  {
    const cta = $('.craft__cta');
    if (cta) cta.addEventListener('click', () => { const m = $('#inquire textarea[name="message"]'); if (m && !m.value.trim()) m.value = 'I would like to schedule a service appointment.'; });
  }

  /* =========================== showrooms: two doors =========================== */
  const doors = $$('[data-door]');
  function openDoor(d) {
    if (d.classList.contains('is-open')) return;
    doors.forEach(x => { const on = x === d; x.classList.toggle('is-open', on); $('.doorway__title', x).setAttribute('aria-expanded', String(on)); });
    if (mobile && hasGSAP) setTimeout(() => ScrollTrigger.refresh(), 950);
  }
  // every door's body keeps the height of the tallest, so the numbers and streets stand at one height and the spare room falls under the foot
  const bodies = doors.map(d => $('.doorway__body', d));
  const fitDoors = () => { bodies.forEach(b => { b.style.minHeight = ''; }); if (mobile) return; const m = Math.max(...bodies.map(b => b.offsetHeight)); bodies.forEach(b => { b.style.minHeight = m + 'px'; }); };
  fitDoors(); window.addEventListener('resize', fitDoors); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitDoors);
  doors.forEach(d => {
    $('.doorway__title', d).addEventListener('click', () => openDoor(d));
    d.addEventListener('click', e => { if (!e.target.closest('a, button')) openDoor(d); });
    if (fine) d.addEventListener('mouseenter', () => openDoor(d));
    d.addEventListener('focusin', () => openDoor(d));
  });

  /* =========================== scroll-led motion — each room has its own =========================== */
  if (motion) {
    // photographs open upward out of their own frame — once
    $$('[data-reveal]').forEach(f => {
      const box = $('.clipbox', f), img = $('img', f);
      gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 84%', once: true } })
        .fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
        .fromTo(img, { scale: 1.2 }, { scale: f.classList.contains('skyline') ? 1.08 : 1, duration: 1.9, ease: 'expo.out' }, 0.1);
    });

    // the house: calm. Lines of type rise out of their own baselines; the building opens from its left edge
    // and drifts a few pixels inside its frame.
    gsap.from('.house__head .ln > span', { yPercent: 135, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.house__head', start: 'top 82%', once: true } });
    const photo = $('.house__photo .clipbox'), pimg = $('img', photo);
    gsap.fromTo(photo, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: photo, start: 'top 86%', once: true } });
    gsap.fromTo(pimg, { yPercent: -3.5 }, { yPercent: 3.5, ease: 'none', scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.sum .ln > span', { yPercent: 135, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.sum', start: 'top 90%', once: true } });
    // the three lines slide to their common left edge with the scroll, each from further away
    $$('.sum .ln').forEach((l, i) => gsap.fromTo(l, { x: () => [0.05, 0.2, 0.46][i] * window.innerWidth }, { x: 0, ease: 'power1.out', scrollTrigger: { trigger: '.sum', start: 'top 92%', end: () => `top ${[58, 50, 42][i]}%`, scrub: 0.7, invalidateOnRefresh: true } }));

    // service (Alex, 9 Dec 2026): the section holds; the words leave upward while the film opens from its frame to
    // the whole screen, and the call to book arrives in the last third. Pinned and scrubbed on desktop only.
    {
      const craft = $('.craft'), body = $('.craft__body', craft), head = $$('.eyebrow, h2', body), rows = $('.services', body);
      const call = $('.craft__call', craft), cta = $('.craft__cta', craft), veil = $('.craft__veil', craft), screen = $('.craft__screen', craft);
      const navCta = $('.nav__cta');
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px) and (min-height: 600px)', () => {
        craft.classList.add('is-staged'); document.documentElement.classList.add('craft-held');
        const navh = () => craft.style.setProperty('--navh', Math.round(20 + (navCta ? navCta.offsetHeight : 46)) + 'px');   // the stuck bar: its key and 10px above and below
        navh();
        // the held screen has to carry every row; where it cannot (a short window), the section stays static
        const room = craft.clientHeight - parseFloat(getComputedStyle(craft).paddingTop) - parseFloat(getComputedStyle(craft).paddingBottom);
        if (body.offsetHeight > room) { craft.classList.remove('is-staged'); document.documentElement.classList.remove('craft-held'); craft.style.removeProperty('--navh'); return; }
        // Alex, 9 Dec 2026: "nemnogo pauzu nad" — the words leave first, completely; the frame stands alone a beat; then the film opens.
        // Later: once the film is open, the line and the key rise into it on their own (time, not scroll); scrolling on
        // sends them up and away first, and only then does the bare film leave. The arrival moves the line and the key,
        // the scrubbed exit moves their wrapper, so a fast scroll during the arrival never makes either one jump.
        // The timeline is written in screen heights of scroll, so the scrub maps one unit to one screen.
        const T = 1.66;                                // the staged part's length in screen heights
        const OVER = 1;                                // then the open film holds one more screen while Buy, sell, trade slides over it (Alex, 10 Dec 2026)
        const OPEN = 1.008, EXIT = 1.31;               // the film is fully open; the call starts to leave
        const parts = [...call.children];
        let shown = false;
        const gate = () => craft.classList.toggle('is-called', shown && tl.time() < EXIT);
        const arrive = gsap.timeline({ paused: true, onComplete: () => { shown = true; gate(); }, onReverseComplete: gate })
          .fromTo(parts, { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: 1.05, stagger: 0.12, ease: 'expo.out', immediateRender: false });
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: craft, start: 'top top', end: () => '+=' + Math.round(innerHeight * (T + OVER)), pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true, onRefreshInit: navh },
          onUpdate: () => {
            const t = tl.time();
            if (t >= OPEN - 0.01 && (arrive.reversed() || arrive.progress() === 0)) { arrive.timeScale(1).play(); }   // reached the open film: the call rises in
            else if (t < OPEN - 0.1 && !arrive.reversed() && arrive.progress() > 0) { shown = false; arrive.timeScale(1.8).reverse(); }   // the film closes again: it sinks back, ready to rise again
            gate();
          }
        });
        tl.to(head, { y: () => -innerHeight * 0.32, duration: 0.364 }, 0)                       // 0–0.39: the words rise and are gone
          .to(head, { opacity: 0, duration: 0.28, ease: 'power1.in' }, 0.056)
          .to(rows, { y: () => -innerHeight * 0.4, duration: 0.364 }, 0.028)
          .to(rows, { opacity: 0, duration: 0.28, ease: 'power1.in' }, 0.112)
          // 0.39–0.53: the frame alone, still in its place
          .to(craft, { '--open': 1, duration: 0.476, ease: 'power2.inOut' }, 0.532)              // 0.53–1.01: the film opens
          .to(veil, { opacity: 1, duration: 0.35 }, 0.7)                                         // 0.70–1.05: the scrim
          // 1.01–1.31: the call rises in on its own and stands
          .fromTo(call, { y: 0, opacity: 1 }, { y: () => -innerHeight * 0.22, duration: 0.2, ease: 'power1.in', immediateRender: false }, EXIT)   // 1.31–1.51: it rises and is gone
          .to(call, { opacity: 0, duration: 0.15, ease: 'power1.in' }, EXIT + 0.02)
          .to({}, { duration: 0.15 + OVER }, EXIT + 0.2);                                        // 1.51–2.66: the bare film; in its last screen the next section covers it
        const st = tl.scrollTrigger;
        // keyboard: a row taken in focus brings the words back; the key taken in focus brings the middle of the hold
        const toRows = () => { if (st.progress > 0.03) goTo(st.start, { duration: 0.9 }); };
        const toCall = () => { if (!craft.classList.contains('is-called')) goTo(st.start + (st.end - st.start) * (((OPEN + EXIT) / 2) / (T + OVER)), { duration: 0.9 }); };
        body.addEventListener('focusin', toRows); cta.addEventListener('focus', toCall);
        return () => {
          body.removeEventListener('focusin', toRows); cta.removeEventListener('focus', toCall);
          arrive.kill(); gsap.set(parts, { clearProps: 'opacity,transform' }); craft.classList.remove('is-staged', 'is-called'); document.documentElement.classList.remove('craft-held'); craft.style.removeProperty('--navh'); craft.style.removeProperty('--open');
        };
      });
      // phones: no hold. The film widens to the full bleed as it arrives and the call rises once over it
      mm.add('(max-width: 900px)', () => {
        gsap.fromTo(screen, { clipPath: 'inset(0% 6% 0% 6%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: screen, start: 'top 96%', end: 'top 40%', scrub: 0.6 } });
        gsap.from(call.children, { opacity: 0, y: 24, duration: 1.1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: screen, start: 'top 55%', once: true } });
      });
    }

    // buy, sell, trade: the three verbs are set, letter by letter
    {
      const verbs = $$('.verb'), build = (list, trigger) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top 74%', once: true } });
        list.forEach((v, i) => {
          const t = i * 0.16, rows = $$('p, li', v);
          tl.from(splitChars($('h3', v)), { yPercent: 135, duration: 1.3, stagger: 0.06, ease: 'expo.out' }, 0.15 + t)
            .fromTo(rows, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out', clearProps: 'all' }, 0.6 + t);
        });
        return tl;
      };
      if (mobile) verbs.forEach(v => build([v], v));
      else build(verbs, '.deal__cols').fromTo('.deal__cols', { '--line': 0 }, { '--line': 1, duration: 1.4, ease: 'expo.inOut' }, 0).from(verbs.slice(1), { borderLeftColor: 'rgba(11,12,13,0)', duration: 0.8, ease: 'power2.out', clearProps: 'borderLeftColor' }, 0.5);
    }


    // interlude: the bars arrive from alternating ends, the way the monogram is drawn; then the ivory faces of
    // the outer two are drawn off along the bar and the word turns from ink to light. Scrubbed, never pinned.
    {
      const creed = $('.creed'), strips = $$('.cbar__strip', creed), faces = $$('.cbar__face', creed);
      gsap.timeline({ scrollTrigger: { trigger: creed, start: 'top 88%', end: mobile ? 'top 20%' : 'top 4%', scrub: 1 } })
        .fromTo(strips[0], { xPercent: -170 }, { xPercent: 0, ease: 'power3.out', duration: 1 }, 0)
        .fromTo(strips[1], { xPercent: 210 }, { xPercent: 0, ease: 'power3.out', duration: 1 }, 0.14)
        .fromTo(strips[2], { xPercent: -150 }, { xPercent: 0, ease: 'power3.out', duration: 1 }, 0.28)
        .fromTo($$('.cbar__media > img, .cbar__media > video', creed), { scale: 1.2 }, { scale: 1, ease: 'none', duration: 1.28 }, 0);
      gsap.timeline({ scrollTrigger: { trigger: creed, start: mobile ? 'top 30%' : 'top 22%', end: mobile ? 'top -30%' : 'top -34%', scrub: 0.8 } })
        .fromTo(faces[0], { '--wipe': '0%' }, { '--wipe': '100%', ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo(faces[1], { '--wipe': '0%' }, { '--wipe': '100%', ease: 'power2.inOut', duration: 1 }, 0.18);
    }

    // showrooms: the two doors widen from an inset block to the full width
    gsap.from(splitLines($('.rooms__head h2')), { yPercent: 135, duration: 1.2, stagger: 0.035, ease: 'expo.out', scrollTrigger: { trigger: '.rooms__head', start: 'top 80%', once: true } });
    if (!mobile) {
      gsap.fromTo('.doors', { clipPath: 'inset(16% 9% 0% 9%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.doors', start: 'top 96%', end: 'top 34%', scrub: 0.5 } });
      gsap.fromTo('.skyline img', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.skyline', start: 'top bottom', end: 'bottom top', scrub: true } });
    }

    // enquire: the ground turns to paper along the 34° line
    const door = $('#door'), ground = $('.door__ground');
    let rise = door.clientWidth * M;
    const paint = p => { const a = rise * (1 - p); ground.style.setProperty('--a', a + 'px'); ground.style.setProperty('--b', (a - rise) + 'px'); };
    paint(0);
    ScrollTrigger.create({
      trigger: door, start: 'top bottom', end: 'top 12%', scrub: true,
      onRefreshInit: () => { rise = door.clientWidth * M; },
      onUpdate: self => paint(self.progress), onRefresh: self => paint(self.progress)
    });
    const word = $('[data-enquire]');
    word.setAttribute('aria-hidden', 'true');
    word.innerHTML = [...word.textContent].map(c => `<span class="ch"><span>${c}</span></span>`).join('');
    gsap.timeline({ scrollTrigger: { trigger: '.enquire', start: 'top 62%', once: true } })
      .from('.enquire__frame', { scaleX: 0, duration: 1.3, ease: 'expo.inOut', clearProps: 'transform' }, 0)
      .from('.enquire__word .ch > span', { yPercent: 135, duration: 1.1, stagger: 0.04, ease: 'expo.out' }, 0.45);
  }

  /* =========================== nav: stays; past the hero it is a compact bar ===========================
     Plain scroll logic, so it also holds with reduced motion. Over a paper ground it inverts. */
  {
    const first = $('.stock.is-strip') || $('#house'), lights = $$('[data-ground="light"]');
    let lastY = window.scrollY, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, down = y > lastY + 2, up = y < lastY - 2;
      const past = first.getBoundingClientRect().top < window.innerHeight * 0.55;
      nav.classList.toggle('is-stuck', past);                    // it stays on the way down as well (Alex, 26 Nov 2026)
      const line = 48;
      nav.classList.toggle('is-diff', lights.some(el => { const r = el.getBoundingClientRect(); return r.top < line && r.bottom > line; }));
      lastY = y;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* =========================== the map: the night earth (map-globe.js), fetched when its block comes near; without it, the list in the page =========================== */
  {
    const atlas = $('[data-atlas]');
    if (atlas && hasGSAP && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect();
        import('./map-globe.js?v=39').then(m => m.mountAtlas(atlas, { gsap, ScrollTrigger, motion, fine })).then(a => { if (a && motion) ScrollTrigger.refresh(); }).catch(() => atlas.closest('.group').classList.add('no-atlas'));   // no map: the list
      }, { rootMargin: '1400px 0px' });
      io.observe(atlas.closest('.group'));
    } else if (atlas) atlas.closest('.group').classList.add('no-atlas');
  }

  /* fonts and late images change measurements */
  if (motion) {
    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
  }
})();
