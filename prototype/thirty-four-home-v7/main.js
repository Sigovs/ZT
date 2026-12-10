/* ZT — "Thirty-Four Degrees" · motion and interaction (homepage v7)
   One geometry drives the hero: a band at 34° (the angle of the ZT monogram's bars).
   1. Entrance: the film fills the screen from the first paint, with the slogan and the menu in place; then glass closes
      over it and leaves the bar. Nothing is hidden first, and it takes about a second.
   2. Marque selector: five marks. Each wipes its own footage into the bar along the bar's axis.
      The slogan stays.
   3. Scroll: the bar slides out along its axis; the monolith columns waiting
      beneath it rise, flatten their 34° cut and become the second screen.      */

(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // slope of the hero's diagonal. On desktop it is the angle of the slanted keys (Enquire, See the inventory: skewX(-34deg), that is 56 degrees from the horizontal), so the two read as one line (Alex, 28 Nov 2026). Phones keep the 34-degree band: a steeper one would stand almost upright on a narrow screen.
  const M = Math.tan((window.matchMedia('(max-width: 900px)').matches ? 34 : 56) * Math.PI / 180);
  const stage = $('#stage');
  const heroEl = $('.hero');
  // phones get their own composition: the bar crosses the screen, the columns become stacked bands
  const mqMobile = window.matchMedia('(max-width: 900px)');
  const mobile = mqMobile.matches;
  const bar = $('.bar');
  const plates = $('.bar__plates'), glassEdge = $('.hero__edge');
  const wordEl = $('[data-display]');
  const cols = $$('.col');
  const monolith = $('.monolith');
  // 10 Dec 2026: the hero opens on McLaren and runs in the brands' order, McLaren, Rolls-Royce, Ferrari, Koenigsegg, Czinger, then again
  // (Alex: "na hero sliders nachinajutsja s McLaren itd, ne s Czinger"). The Collection slide, which played Czinger's film, is gone, so every slide is a brand.
  const items = $$('.index__item');
  const ORDER = items, N = items.length;
  const FIRST = items.find(b => b.classList.contains('is-active')) || items[0];
  const creditEl = $('[data-readout-credit]');
  const nowMark = $('[data-now-mark]'), nowName = $('[data-now-name]'), stepN = $('[data-step-n]');
  // ?hero=reel|strokes|type|none switches between the compositions that were explored; none is the one chosen (Alex, 24 Nov 2026)
  heroEl.dataset.hero = (new URLSearchParams(location.search).get('hero') || 'none');
  const name = btn => { nowMark.className = 'mark mark--' + btn.dataset.key; nowName.textContent = btn.getAttribute('aria-label'); stepN.textContent = (ORDER.indexOf(btn) + 1) + ' / ' + N; };
  const stepFrom = (btn, d) => ORDER[(ORDER.indexOf(btn) + d + N) % N];
  // a drag or swipe across the film steps to the next or the previous brand (Alex, 10 Dec 2026: "chtobi slaidi mozhno bilo menjatj na drag").
  // It presses the hidden step keys, so every path (motion, reduced motion) answers the same way. Vertical moves stay the page's scroll
  // (the hero is touch-action: pan-y); a press that starts on a key or a link is left to that key
  {
    let x0 = null, y0 = 0, pid = null;
    heroEl.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('a, button, video[controls]')) return; x0 = e.clientX; y0 = e.clientY; pid = e.pointerId; });
    heroEl.addEventListener('pointerup', e => {
      if (x0 == null || e.pointerId !== pid) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      const key = document.querySelector(`[data-step="${dx < 0 ? 1 : -1}"]`); if (key) key.click();
    });
    heroEl.addEventListener('pointercancel', () => { x0 = null; });
    heroEl.addEventListener('dragstart', e => e.preventDefault());
  }
  const announce = key => document.dispatchEvent(new CustomEvent('zt:marque', { detail: { key } }));
  // the large line is about the company on every slide; under it the brand's name alone, with two buttons: Current range and Inventory (Alex, 28 Nov 2026)
  const pager = heroEl.dataset.hero === 'none';
  const whatEl = $('.hero__what'), whatP = $('p', whatEl), whatA = $('[data-range]', whatEl), moreA = $('[data-inv]', whatEl);   // the brand's Current range is the second key since 10 Dec 2026
  const WORDS = {
    // the large line changes with every slide (Alex, 28 Nov 2026) and stays about the company. Czinger's, Ferrari's and Koenigsegg's are the slogans written earlier; McLaren's and Rolls-Royce's are new copy, to be approved.
    czinger: { lines: ['Five brands.', 'One house.'], sub: 'Czinger', cta: 'Current range', filter: 'czinger' },
    ferrari: { lines: ['Extraordinary,', 'by name.'], sub: 'Ferrari', cta: 'Current range', filter: 'ferrari' },
    koenigsegg: { lines: ['Driven by', 'excellence.'], sub: 'Koenigsegg', cta: 'Current range', filter: 'koenigsegg' },
    mclaren: { lines: ['Built to be', 'collected.'], sub: 'McLaren', cta: 'Current range', filter: 'mclaren' },
    'rolls-royce': { lines: ['Kept for', 'the few.'], sub: 'Rolls-Royce', cta: 'Current range', filter: 'rolls-royce' },
  };
  const put = key => { const w = WORDS[key]; if (!w) return; wordEl.innerHTML = w.lines.map(l => `<span class="line">${l}</span>`).join(' '); whatP.textContent = w.sub; whatP.classList.add('is-brand'); whatA.firstChild.textContent = w.cta + ' '; whatA.dataset.filter = w.filter; if (moreA) moreA.hidden = false; };

  /* ---------- geometry ---------- */
  const G = { W: 0, H: 0, cx: 0, cy: 0, T: 0, gap: 0 };
  function measure() {
    G.W = heroEl.clientWidth; G.H = heroEl.clientHeight;
    if (mobile) { G.cx = G.W * 0.5; G.cy = G.H * 0.39; G.T = G.H * 0.31; G.gap = 14; return; }
    G.cy = G.H * 0.56;  G.cx = G.W * 0.40 + 0.18 * G.H / M;   // the screen is divided 40 / 60 (Alex, 28 Nov 2026; 30 / 70 was tried first): at mid-height the diagonal stands at 40% of the width, the film has the other 60%
    G.T = G.H * 0.48;   G.gap = Math.max(18, G.H * 0.026);
  }
  // v6, 30 Nov 2026: no diagonal on the hero for now (Alex: "ubiraj diogonalj s indexa"). The band stays thick enough to cover the whole screen, so the film is full and has no edge.
  const measureDiag = measure;
  measure = function () { measureDiag(); G.T = 2 * Math.max(G.cy + M * G.cx, G.H - G.cy + M * (G.W - G.cx)) + 8; };
  // the control is a broken line laid along the bar: above its upper edge on desktop, below its lower edge on phones
  function placeReel() {
    const n = Math.sqrt(1 + M * M), d = mobile ? 30 : Math.max(26, G.H * 0.036), sgn = mobile ? 1 : -1;
    const xA = mobile ? G.W * 0.07 : G.W * 0.1;
    const edge = G.cy - M * (xA - G.cx) + sgn * G.T / 2;
    heroEl.style.setProperty('--rx', (xA + sgn * M * d / n) + 'px');
    heroEl.style.setProperty('--ry', (edge + sgn * d / n) + 'px');
  }
  // band state: t = thickness, s = slide along the band axis (px)
  const band = { t: 0, s: 0 };
  function drawBar() {
    const k = 1 / Math.sqrt(1 + M * M);
    const dx = band.s * k, dy = -band.s * M * k;
    const cx = G.cx + dx, cy = G.cy + dy;
    const c = x => cy - M * (x - cx);
    const x0 = -60, x1 = G.W + 60, h = band.t / 2;
    // on desktop the film has no lower edge: below the diagonal it is clear to the foot of the screen, no glass and no dark corner (Alex, 28 Nov 2026)
    const low = x => (mobile ? c(x) + h : Math.max(c(x) + h, G.H + 60));
    bar.style.clipPath =
      `polygon(${x0}px ${c(x0) - h}px, ${x1}px ${c(x1) - h}px, ${x1}px ${low(x1)}px, ${x0}px ${low(x0)}px)`;
    if (glassEdge) glassEdge.style.clipPath = `polygon(${x0}px ${c(x0) - h - 1.4}px, ${x1}px ${c(x1) - h - 1.4}px, ${x1}px ${c(x1) - h}px, ${x0}px ${c(x0) - h}px)`;
    // the footage moves a little less than the band → depth along the same axis
    plates.style.transform = 'none';   // v6: no diagonal, so the footage stays put while it fades (it used to slide with the band)
  }

  /* columns: their tops follow the bar's lower edge, then flatten */
  const colState = { p: 1, intro: 0 };   // v6: the columns stand in their own screen after the inventory, never under the hero
  const ease = hasGSAP ? window.gsap.parseEase('power3.inOut') : (x => x);
  function drawCols() {
    if (mobile || monolith.classList.contains('is-open') || monolith.classList.contains('is-busy')) return;
    const n = cols.length;
    cols.forEach((col, i) => {
      const x0 = col.offsetLeft, x1 = x0 + col.offsetWidth;
      const lower = x => G.H + M * (G.W - x) + 2;                 // the columns wait wholly below the screen and keep the 34-degree slant as they rise
      const delay = (n - 1 - i) * 0.09;                        // right-hand columns lead, like the diagonal
      const local = Math.min(Math.max((colState.p - delay) / (1 - 0.36), 0), 1);
      const e = ease(local);
      const push = colState.intro * G.H;
      const a = Math.max(0, (lower(x0) + push) * (1 - e));
      const b = Math.max(0, (lower(x1) + push) * (1 - e));
      col.style.clipPath = `polygon(0 ${a}px, 100% ${b}px, 100% 100%, 0 100%)`;
      col.style.setProperty('--peek', (1 - e).toFixed(4));   // 1 while the column lies under the hero's diagonal, 0 when it stands: its photograph is unseen on the hero
    });
  }

  /* ---------- the brand pill on the line of the hero's buttons (v6, 1 Dec 2026). Set before the reduced-motion branch, so the still page has it too (10 Dec 2026: without it the marks stood over the menu) ---------- */
  {
    const what = $('.hero__what'), pill = $('.hero .index');
    const line = () => {
      if (mobile || !what || !pill) return;
      const a = $('a:not([hidden])', what); if (!a) return;
      const y = what.offsetTop + a.offsetTop + a.offsetHeight / 2;
      heroEl.style.setProperty('--pill-top', Math.round(y - pill.offsetHeight / 2) + 'px');
    };
    line();
    if (window.ResizeObserver && what) new ResizeObserver(line).observe(what);
    window.addEventListener('resize', line);
  }

  /* ---------- reduced motion / no GSAP: a designed static page ---------- */
  if (reduce || !hasGSAP) {
    document.documentElement.classList.add('rm');
    heroEl.classList.add('is-set'); measure(); placeReel(); band.t = G.T; drawBar();
    if (!mobile) cols.forEach(c => (c.style.clipPath = 'none'));
    let cur = FIRST;                                             // the slides never turn by themselves here; a press chooses one
    items.forEach(btn => btn.addEventListener('click', () => {
      if (cur === btn) return;
      cur = btn;
      const key = cur.dataset.key;
      items.forEach(b => { b.classList.toggle('is-active', b === cur); b.setAttribute('aria-pressed', String(b === cur)); });
      $$('.plate').forEach(p => p.classList.toggle('is-active', p.dataset.plate === key));
      creditEl.textContent = cur.dataset.credit; name(cur); put(key);
      announce(key);
    }));
    $$('[data-step]').forEach(b => b.addEventListener('click', () => stepFrom(cur, +b.dataset.step).click()));
    window.addEventListener('resize', () => { measure(); placeReel(); drawBar(); });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  // the entrance is a designed opening — always start the experience at the top
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------- Lenis on GSAP's ticker ---------- */
  const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.085 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.ztLenis = lenis;                                      // home.js: menu lock, jumps

  measure(); placeReel();
  const FULL = 2 * Math.max(G.cy + M * G.cx, G.H - G.cy + M * (G.W - G.cx)) + 8;        // a band so thick that it covers the screen
  band.t = FULL; drawBar();
  drawCols(); monolith.classList.add('is-live');

  /* ---------- 1 · entrance ---------- */
  gsap.set('[data-intro="fade"]', { autoAlpha: 0 });
  const intro = gsap.timeline({ delay: 0.35, onComplete: () => { band.t = G.T; drawBar(); } });
  intro
    .add(() => heroEl.classList.add('is-set'), 0.55)
    .to(band, { t: () => G.T, duration: 1.05, ease: 'expo.inOut', onUpdate: drawBar }, 0)
    .to('[data-intro="fade"]', { autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, 0.8);

  /* ---------- 2 · marque selector ---------- */
  let current = FIRST.dataset.key, busy = false, queued;
  // the words leave and arrive with one sideways cut, like the film
  const said = [wordEl, whatEl];   // the inner word, not the h1: the scroll's own fade lives on the h1
  let sayTl;
  function say(key) {
    if (!WORDS[key]) return;
    // only this timeline is stopped: killing every tween of the block also killed the scroll's fade, and the words then stayed over the brand columns
    if (sayTl) sayTl.kill();
    sayTl = gsap.timeline()
      .to(said, { clipPath: 'inset(-20% 100% -20% -6%)', duration: 0.42, ease: 'power3.in', stagger: 0.05 })
      .add(() => put(key))
      .fromTo(said, { clipPath: 'inset(-20% 100% -20% -6%)' }, { clipPath: 'inset(-20% -6% -20% -6%)', duration: 0.95, ease: 'expo.out', stagger: 0.08, clearProps: 'clipPath' });
  }
  function setMarque(btn) {
    btn = btn || FIRST;                                        // "back to the start" is the first brand: there is no Collection slide any more
    const key = btn.dataset.key;
    if (key === current) return;
    if (busy) { queued = btn; return; }
    busy = true;
    items.forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    const next = $(`.plate[data-plate="${key}"]`);
    const prev = $(`.plate[data-plate="${current}"]`);
    current = key;
    announce(key);
    say(key);

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        prev.classList.remove('is-active');
        next.classList.add('is-active'); next.classList.remove('is-entering');
        busy = false;
        if (queued !== undefined) { const q = queued; queued = undefined; setMarque(q); }
      }
    });
    // footage: wipe in along the band's axis (mask gradient at 56° = perpendicular to the 34° bars)
    next.classList.add('is-entering');
    tl.fromTo(next, { '--w': '-16%' }, { '--w': '110%', duration: 1.05, ease: 'power3.inOut' }, 0)
      .fromTo(next.children, { scale: 1.12, xPercent: -3 }, { scale: 1, xPercent: 0, duration: 1.6, ease: 'expo.out' }, 0);
    // the chosen marque is named by its mark, alone, under the word
    tl.to(nowMark, { yPercent: -112, duration: 0.3, ease: 'power3.in' }, 0)
      .add(() => name(btn), 0.32)
      .fromTo(nowMark, { yPercent: 112 }, { yPercent: 0, duration: 0.9, ease: 'expo.out' }, 0.34);
    // the credit follows
    tl.to(creditEl, { autoAlpha: 0, duration: 0.25 }, 0)
      .add(() => { creditEl.textContent = btn.dataset.credit; }, 0.3)
      .to(creditEl, { autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, 0.5);
    // v6, 1 Dec 2026: no photograph between films (Alex: "kartinki photo pri perekljuchenije ne dolzhni pokazivatsja").
    // A slide with a film comes in only once that film is playing; the one before holds until then (at most 4 s).
    // 10 Dec 2026: McLaren's opening film plays on phones too, so it is waited for like the others.
    const film = $('.plate__film, video.film', next);
    if (film && !document.documentElement.classList.contains('rm') && !film.classList.contains('is-playing') && (film.paused || film.readyState < 3)) {
      let go = () => { go = () => {}; film.removeEventListener('playing', go); tl.play(); };
      film.addEventListener('playing', () => go(), { once: true });
      setTimeout(() => go(), 4000);
    } else tl.play();
  }
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let homeT;
  const indexEl = $('.index');
  if (pager) {
    // the small logos in the corner are the pagination: a press chooses the film; left alone, the films follow one another
    const reel = items.filter(b => b.hasAttribute('data-film')), HOLD = 9000;
    let turnT;
    const idle = () => !document.hidden && window.scrollY < 40 && !document.querySelector('#nav.is-open') && $('[data-film-toggle="hero"]').getAttribute('aria-pressed') !== 'true' && !indexEl.matches(':hover, :focus-within');
    const turn = () => { clearTimeout(turnT); turnT = setTimeout(() => { if (idle()) setMarque(reel[(reel.findIndex(b => b.dataset.key === current) + 1) % reel.length]); turn(); }, HOLD); };
    reel.forEach(btn => btn.addEventListener('click', () => { setMarque(btn); turn(); }));
    $$('[data-step]').forEach(b => b.addEventListener('click', turn));   // a drag or a step restarts the wait, like a press on a mark
    intro.eventCallback('onComplete', () => { band.t = G.T; drawBar(); turn(); });
  } else {
    items.forEach(btn => {
      if (fine) btn.addEventListener('mouseenter', () => setMarque(btn));
      btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) setMarque(btn); });   // keyboard only: a tap also focuses
      // touch: a tap selects; a second tap on the same mark returns to the first film
      btn.addEventListener('click', () => setMarque(!fine && current === btn.dataset.key ? null : btn));
    });
    // leaving the selector returns the bar to the first film
    indexEl.addEventListener('mouseleave', () => { homeT = setTimeout(() => { if (!indexEl.contains(document.activeElement)) setMarque(null); }, 700); });
    indexEl.addEventListener('mouseenter', () => clearTimeout(homeT));
  }
  // the explored variants return to the first film when the selector is left; the chosen pager keeps the brand that was picked
  if (!pager) indexEl.addEventListener('focusout', e => { if (!indexEl.contains(e.relatedTarget) && heroEl.dataset.hero !== 'type') setMarque(null); });
  // steps taken while a film is still arriving count from the one already asked for, so quick drags never fold into one
  $$('[data-step]').forEach(b => b.addEventListener('click', () => setMarque(stepFrom(queued || items.find(x => x.dataset.key === current) || FIRST, +b.dataset.step))));

  /* ---------- 3 · scroll: the bar leaves along its axis, the monolith rises ---------- */
  if (mobile) {
    // no pin on phones: the bar leaves along its axis as the hero scrolls away
    gsap.timeline({ scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: 1, invalidateOnRefresh: true } })
      .to(band, { s: () => G.W * 1.7, duration: 1, ease: 'power1.in', onUpdate: drawBar }, 0)
      .to('.display', { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: 'power1.in' }, 0)
      .to('.hero__what', { autoAlpha: 0, duration: 0.5, ease: 'power1.in' }, 0);
    monolith.classList.add('is-live');
  } else {
    // v6: no pin. The hero scrolls away like a page; its words leave first, the film stays whole
    monolith.classList.add('is-live');
    gsap.set('.col > img', { scale: 1 });
    gsap.timeline({ scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: 1, invalidateOnRefresh: true } })
      .to('.display', { yPercent: -30, autoAlpha: 0, duration: 0.6, ease: 'power1.in' }, 0)
      .to('.hero__what', { y: -60, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0)
      .fromTo('.pick, .scrollcue, .hero__film', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: 'power1.in', immediateRender: false }, 0)   // explicit start: the intro had them hidden when this was first drawn, so going back up kept them hidden (1 Dec 2026)
      .to(plates, { yPercent: 12, duration: 1, ease: 'none' }, 0);
    // the five brands hold the screen for a moment before the page goes on (Alex, 1 Dec 2026: "s tormozom nemnogo, pin stop")
    const brandstage = $('.brandstage');
    if (brandstage) ScrollTrigger.create({ trigger: brandstage, start: 'top top', end: () => '+=' + Math.round(innerHeight * 0.6), pin: true, anticipatePin: 1, invalidateOnRefresh: true });
  }

  /* ---------- resize ---------- */
  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => { if (mqMobile.matches !== mobile) { location.reload(); return; } measure(); placeReel(); if (!intro.isActive()) band.t = G.T; drawBar(); drawCols(); ScrollTrigger.refresh(); }, 120);
  });
  // column widths change on hover in screen 2 → keep the clip in sync while flex animates
  if (!mobile) {
    cols.forEach(c => c.addEventListener('transitionrun', e => { if (e.target === c) gsap.ticker.add(drawCols); }));
    cols.forEach(c => c.addEventListener('transitionend', e => { if (e.target === c) gsap.ticker.remove(drawCols); }));
  }
})();
