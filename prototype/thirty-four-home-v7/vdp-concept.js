/* ZT · vehicle-concept.html?car=<id>: the walk-around concept (SRP_VDP_DIRECTION.md §4), kept for the future on Alex's word of
   10 Dec 2026 ("ideja horoshaja, ja bi ostavil eto na budushee"). Nothing on the site links here; vehicle.html is the classic page.
   Arrival (the card's own frame, its edges dissolved into the paper) · the walk-around, where the listing's own highlights
   turn the stage to the frame that shows them · the record · equipment, when the listing has it · where it is listed ·
   more from the Collection · the car bar. Data: inventory-data.js; the card: cards.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const D0 = window.ZT_INVENTORY, C = window.ZTCards;
  const D = { ...D0, cars: D0.cars.filter(c => !c.test) };   // the TEST car belongs to the classic template's checks only
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const { esc, money, miles, cond, dealer } = C;
  const ARROW_OUT = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
  const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  const N = D.cars.length;

  // "back" keeps the listing's query (srp.js remembers it for the visit)
  let srp = 'inventory.html';
  try { srp = sessionStorage.getItem('zt-srp') || srp; } catch (e) { /* private window */ }
  const srpN = (() => { try { const p = new URLSearchParams(srp.split('?')[1] || ''); if (p.get('compare')) return null; return D.cars.filter(c => (!p.get('brand') || c.brand === p.get('brand')) && (!p.get('condition') || (p.get('condition') === 'new' ? c.condition === 'New' : p.get('condition') === 'pre-owned' ? c.condition === 'Used' : c.certified === true))).length; } catch (e) { return N; } })();

  const id = new URLSearchParams(location.search).get('car') || decodeURIComponent(location.search.slice(1));   // vehicle.html?car=<id>, or the bare vehicle.html?<id>
  const car = D.cars.find(c => c.id === id);
  const nearest = (price, not) => [...D.cars].filter(c => c !== not).sort((a, b) => Math.abs((a.price || 0) - (price || 0)) - Math.abs((b.price || 0) - (price || 0)));

  /* ---------- a car that is not (or no longer) listed ---------- */
  if (!car) {
    const gone = $('[data-gone]');
    gone.hidden = false;
    $('[data-gone-lots]').innerHTML = [...D.cars].sort(C.SORTS['price-desc']).slice(0, 3).map((c, i) => C.card(c, i)).join('');
    $('[data-all-cars] span').textContent = `All ${N} cars`;

    document.title = 'No longer listed · ZT Automotive Collection';
    return;
  }

  const b = C.brandOf(car.brand), d = dealer(car), name = `${car.make} ${car.model}`, full = C.nameOf(car);
  document.title = `${car.year} ${name} · ZT Automotive Collection`;
  const facts = `<span>${cond(car.condition)} ${car.year}</span><span>${miles(car.miles)}</span><span class="vdp__price">${money(car.price)}</span>`;
  const g = car.gallery;
  const frames = g ? g.chapters.flatMap(ch => ch.frames.map(f => ({ f, ch: ch.name }))) : [];
  const src = (f, w) => `${g.path}${String(f).padStart(2, '0')}-${w}.webp`;
  const set = f => `${src(f, 800)} 800w, ${src(f, 1280)} 1280w, ${src(f, 1920)} 1920w`;
  const arrival = g
    ? `<img src="${src(car.photoFrame, 1920)}" srcset="${set(car.photoFrame)}" sizes="(max-width: 900px) 100vw, 75vw" width="1920" height="1280" alt="${esc(full)}, front three-quarter view, in the showroom’s studio" fetchpriority="high">`
    : `<img src="${C.photo(car)}" srcset="${C.photo(car, 800)} 800w, ${C.photo(car)} 1600w" sizes="(max-width: 900px) 100vw, 75vw" width="1600" height="1067" alt="${esc(full)}, front three-quarter view, in the showroom’s studio" fetchpriority="high">`;
  const tel = `<a class="btn btn--line" href="tel:${d.tel}"><span class="roll"><span>Call <span class="vdp__dealer">${esc(d.short || d.name)} </span>${d.phone}</span></span></a>`;

  /* ---------- 1 · arrival ---------- */
  let html = `<section class="arrive" aria-labelledby="car-title">
    <a class="arrive__back" href="${esc(srp)}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg><span>${srpN === null ? 'Back to the comparison' : `${srpN} ${srpN === 1 ? 'car' : 'cars'}`}</span></a>
    <figure class="arrive__frame" style="view-transition-name: car-${esc(car.id)}">${arrival}</figure>
    <div class="vdp__band" data-band>
      <div class="vdp__id">
        <h1 class="vdp__name" id="car-title" tabindex="-1"><span class="mark mark--${car.brand}" aria-hidden="true"></span><span class="sr-only">${esc(car.make)} </span><span>${esc(car.model)}</span></h1>
        <p class="vdp__facts">${facts}</p>
      </div>
      <div class="vdp__act">
        <div class="vdp__keys"><a class="btn btn--ink" href="index.html#enquire" data-open="inquire" aria-haspopup="dialog" data-car-inquire><span class="roll"><span>Inquire about this car</span></span></a>${tel}</div>
        <div class="vdp__tools" data-name="${esc(full)}">
          <button type="button" data-tool="save" aria-pressed="false">${C.ICON.save}<span>Save</span></button>
          <button type="button" data-tool="share">${C.ICON.share}<span>Share</span></button>
          <a data-tool="text" href="sms:?&amp;body=">${C.ICON.text}<span>Text to a phone</span></a>
        </div>
      </div>
    </div>
  </section>`;

  /* ---------- 2 · the walk-around (a car whose gallery is processed), or the way to the dealer's photographs ---------- */
  if (g) {
    const rows = (car.highlights || []).map(h => frames.some(x => x.f === h.frame)
      ? `<li><button type="button" data-frame="${h.frame}"><span>${esc(h.text)}</span>${ARROW}</button></li>`
      : `<li><span class="hl__text">${esc(h.text)}</span></li>`).join('');
    const chapters = g.chapters.map((ch, i) => `<button type="button" data-chapter="${i}" style="--n:${ch.frames.length}">${esc(ch.name)}</button>`).join('');
    html += `<section class="walk" aria-labelledby="walk-title">
      <h2 class="sr-only" id="walk-title">Photographs of this car</h2>
      <div class="walk__grid">
        <div class="walk__main">
          <div class="walk__stage" data-stage aria-roledescription="carousel" aria-label="${frames.length} photographs, the showroom’s own walk-around">
            <img alt="" decoding="async"><img alt="" decoding="async">
            <button class="walk__half walk__half--prev" type="button" data-step="-1" aria-label="Previous photograph"></button>
            <button class="walk__half walk__half--next" type="button" data-step="1" aria-label="Next photograph"></button>
          </div>
          <p class="sr-only" aria-live="polite" data-stage-live></p>
          <div class="walk__foot">
            <nav class="chapters" aria-label="Chapters" data-chapters>${chapters}</nav>
            <div class="walk__ctl">
              <button class="arrow" type="button" data-step="-1" aria-label="Previous photograph"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
              <span class="n" data-index>01 / ${String(frames.length).padStart(2, '0')}</span>
              <button class="arrow" type="button" data-step="1" aria-label="Next photograph">${ARROW}</button>
              <button class="btn btn--line walk__all" type="button" data-viewer-open aria-haspopup="dialog"><span class="roll"><span>All ${frames.length} photographs</span></span></button>
            </div>
          </div>
        </div>
        ${rows ? `<div class="walk__side"><ul class="hl" role="list">${rows}</ul></div>` : ''}
      </div>
    </section>`;
  }

  /* ---------- 3 · the record: only the facts the band does not show; a field the listing does not give is left out ---------- */
  const REC = [['Body style', car.body], ['Drivetrain', car.drivetrain], ['Engine', car.engine], ['Exterior', car.exterior], ['Interior', car.interior], ['Stock', car.stock], ['VIN', car.vin]].filter(r => r[1]);
  html += `<section class="record" aria-labelledby="record-title"><div class="record__grid">
      <h2 class="sec__title" id="record-title">Details</h2>
      <div><dl>${REC.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
</div>
    </div></section>`;

  /* ---------- 4 · equipment, only when the listing has an option list ---------- */
  if (car.options && Object.keys(car.options).length) {
    html += `<section class="equip" aria-labelledby="equip-title"><h2 class="sec__title" id="equip-title">Equipment</h2><div class="equip__cols">${Object.entries(car.options).map(([grp, lines]) => `<div class="equip__group">${Object.keys(car.options).length > 1 ? `<h3>${esc(grp)}</h3>` : ''}<ul role="list">${lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
  }

  /* ---------- 5 · where it is listed: the map's WHERE layer. "Listed by", never "at": we know who lists the car, not where it stands ---------- */
  html += `<section class="where" aria-labelledby="where-title"><div class="where__grid">
      <div><h2 class="where__city" id="where-title">${esc(d.city)}</h2></div>
      <div>
        <p class="where__go"><a href="${esc(d.directions)}" rel="noopener"><span>${esc(d.street)}</span>${ARROW_OUT}</a></p>
        <div class="where__who">
          <div><p class="lab">Listed by</p><p>${esc(d.name)}</p><p><a href="tel:${d.tel}">${d.phone}</a></p></div>
          ${d.hours ? `<div><p class="lab">Hours</p><p class="where__hours">${d.hours.map(([a, h]) => `<span>${a}</span><span>${h}</span>`).join('')}</p></div>` : ''}
        </div>
        <p class="where__go where__quiet"><a href="${esc(d.finance)}" rel="noopener"><span>Finance application</span>${ARROW_OUT}</a><a href="${esc(d.trade)}" rel="noopener"><span>Value your trade</span>${ARROW_OUT}</a></p>
      </div>
    </div></section>`;

  /* ---------- 6 · more from the Collection: same brand first, then the nearest price; never the car on screen ---------- */
  const same = D.cars.filter(c => c.brand === car.brand && c !== car).sort((a, c2) => Math.abs((a.price || 0) - (car.price || 0)) - Math.abs((c2.price || 0) - (car.price || 0)));
  const more = [...same, ...nearest(car.price, car).filter(c => !same.includes(c))].slice(0, 3);
  html += `<section class="related vdp__end" aria-labelledby="more-title">
      <div class="related__head"><h2 class="sec__title" id="more-title">More from the Collection</h2><p class="where__go"><a href="inventory.html"><span>All ${N} cars</span>${ARROW}</a></p></div>
      <div class="stock is-strip related__floor"><ol class="lots" role="list" aria-labelledby="more-title">${more.map(c => C.card(c, 9)).join('')}</ol></div>
    </section>`;
  $('[data-car]').innerHTML = html;

  /* ---------- the tools: Save, Share, Text, with words ---------- */
  {
    const box = $('.vdp__tools'), abs = location.href.split('#')[0];
    const save = $('[data-tool="save"]', box), share = $('[data-tool="share"]', box), text = $('[data-tool="text"]', box);
    const KEY = 'zt-saved';
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
    const live = $('[data-stage-live]') || document.body.appendChild(Object.assign(document.createElement('p'), { className: 'sr-only' }));
    live.setAttribute('aria-live', 'polite');
    const paint = () => { const on = read().includes(abs); save.setAttribute('aria-pressed', String(on)); $('span', save).textContent = on ? 'Saved' : 'Save'; };
    paint();
    save.addEventListener('click', () => { let s = read(); const on = !s.includes(abs); s = on ? s.concat(abs) : s.filter(u => u !== abs); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private window */ } paint(); live.textContent = on ? 'Saved' : 'Removed from saved'; });
    share.addEventListener('click', async () => {
      if (navigator.share && !fine) { try { await navigator.share({ title: full, url: abs }); } catch (e) { /* closed */ } return; }
      try { await navigator.clipboard.writeText(abs); $('span', share).textContent = 'Link copied'; } catch (e) { $('span', share).textContent = 'Copy failed'; }
      live.textContent = $('span', share).textContent; setTimeout(() => { $('span', share).textContent = 'Share'; }, 1800);
    });
    text.href = 'sms:?&body=' + encodeURIComponent(full + ' ' + abs);
  }
  // the related cards' own tools, as on the listing (no Compare here: it lives on the listing)
  $$('.related .lot__tools').forEach(box => {
    const abs = new URL(box.dataset.url, location.href).href, save = $('[data-tool="save"]', box), share = $('[data-tool="share"]', box);
    $('[data-tool="text"]', box).href = 'sms:?&body=' + encodeURIComponent(box.dataset.name + ' ' + abs);
    const read = () => { try { return JSON.parse(localStorage.getItem('zt-saved')) || []; } catch (e) { return []; } };
    const paint = () => { const on = read().includes(abs); save.setAttribute('aria-pressed', String(on)); save.dataset.tip = on ? 'Saved' : 'Save'; };
    paint();
    save.addEventListener('click', () => { let s = read(); const on = !s.includes(abs); s = on ? s.concat(abs) : s.filter(u => u !== abs); try { localStorage.setItem('zt-saved', JSON.stringify(s)); } catch (e) { /* private window */ } paint(); });
    share.addEventListener('click', async () => { if (navigator.share && !fine) { try { await navigator.share({ title: box.dataset.name, url: abs }); } catch (e) { /* closed */ } return; } try { await navigator.clipboard.writeText(abs); share.dataset.tip = 'Link copied'; } catch (e) { share.dataset.tip = 'Copy failed'; } setTimeout(() => { share.dataset.tip = 'Share'; }, 1600); });
  });

  /* ---------- the stage: one frame at a time, the outgoing leaves before the incoming arrives ---------- */
  if (g) {
    const stage = $('[data-stage]'), imgs = $$('img', stage), live = $('[data-stage-live]'), indexEl = $('[data-index]');
    const chapterBtns = $$('[data-chapters] button'), rows = $$('.hl button');
    const total = frames.length, pad = n => String(n).padStart(2, '0');
    let cur = -1, front = 0, token = 0;
    const load = f => new Promise(res => { const im = new Image(); im.sizes = stage.clientWidth > 900 ? '66vw' : '100vw'; im.srcset = set(f); im.src = src(f, 1280); (im.decode ? im.decode() : Promise.resolve()).then(res, res); setTimeout(res, 2500); });
    function paintUi(i) {
      const fr = frames[i];
      indexEl.textContent = `${pad(i + 1)} / ${pad(total)}`;
      g.chapters.forEach((ch, k) => {
        const on = ch.name === fr.ch, btn = chapterBtns[k];
        btn.setAttribute('aria-current', String(on));
        const pos = ch.frames.indexOf(fr.f), before = g.chapters.findIndex(x => x.name === fr.ch) > k;
        btn.style.setProperty('--p', on ? (pos + 1) / ch.frames.length : before ? 1 : 0);
      });
      rows.forEach(r => r.classList.toggle('is-active', +r.dataset.frame === fr.f));
      live.textContent = `Photograph ${i + 1} of ${total}, ${fr.ch}: ${(g.alt && g.alt[fr.f]) || ''}`;
    }
    async function show(i, instant) {
      i = (i + total) % total;
      if (i === cur) return;
      cur = i; const my = ++token, fr = frames[i];
      paintUi(i);
      const next = imgs[1 - front], prev = imgs[front];
      next.sizes = stage.clientWidth > 900 ? '66vw' : '100vw';
      next.srcset = set(fr.f); next.src = src(fr.f, 1280); next.alt = `${full}: ${(g.alt && g.alt[fr.f]) || 'photograph ' + (i + 1)}`;
      await (next.decode ? next.decode().catch(() => {}) : null);
      if (my !== token) return;
      if (!motion || instant || !prev.classList.contains('is-on')) {
        prev.classList.remove('is-on', 'is-leaving'); next.classList.add('is-on'); front = 1 - front;
      } else {
        prev.classList.add('is-leaving'); prev.classList.remove('is-on');
        await new Promise(r => setTimeout(r, 280));
        if (my !== token) return;
        prev.classList.remove('is-leaving'); next.classList.add('is-on'); front = 1 - front;
      }
      load(frames[(i + 1) % total].f); load(frames[(i - 1 + total) % total].f);   // the neighbors, so a step never waits
    }
    // the stage opens on the listing's first highlight, not on the arrival's own frame one screen above it
    const first = (car.highlights || []).map(h => frames.findIndex(x => x.f === h.frame)).find(i => i >= 0);
    show(first >= 0 ? first : Math.min(1, total - 1), true);
    $$('[data-step]', $('.walk')).forEach(bt => bt.addEventListener('click', () => show(cur + +bt.dataset.step)));
    chapterBtns.forEach((bt, k) => bt.addEventListener('click', () => show(frames.findIndex(x => x.f === g.chapters[k].frames[0]))));
    // the listing's own words turn the stage, as the menu's rows change its photograph
    let hoverT;
    rows.forEach(r => {
      const go = () => show(frames.findIndex(x => x.f === +r.dataset.frame));
      if (fine) { r.addEventListener('pointerenter', () => { clearTimeout(hoverT); hoverT = setTimeout(go, 90); }); r.addEventListener('pointerleave', () => clearTimeout(hoverT)); }
      r.addEventListener('focus', go);
      r.addEventListener('click', () => { go(); if (!fine) { const t = stage.getBoundingClientRect().top; if (t < 70 || t > innerHeight * .4) window.scrollTo({ top: scrollY + t - 80, behavior: motion ? 'smooth' : 'auto' }); } });
    });
    // keys: the arrows step whenever the walk-around holds the focus
    $('.walk').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if (e.target.closest('.hl')) return; e.preventDefault(); show(cur + (e.key === 'ArrowRight' ? 1 : -1)); } });
    // swipe
    let x0 = null, y0 = 0;
    stage.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1)); });
    stage.addEventListener('pointercancel', () => { x0 = null; });

    // the viewer: every frame, stacked, with the chapters as headings
    const viewer = $('#viewer'), vbody = $('[data-viewer-body]'), vopen = $('[data-viewer-open]'), vclose = $('[data-viewer-close]');
    $('[data-viewer-title]').textContent = `${full} · ${total} photographs`;
    vbody.innerHTML = g.chapters.map(ch => `<h3>${esc(ch.name)}</h3>` + ch.frames.map(f => `<img src="${src(f, 1280)}" srcset="${set(f)}" sizes="(max-width: 1440px) 100vw, 1440px" width="1920" height="1280" loading="lazy" decoding="async" alt="${esc(full)}: ${esc((g.alt && g.alt[f]) || '')}">`).join('')).join('');
    let vOpener = null;
    const openViewer = () => { vOpener = document.activeElement; viewer.hidden = false; root.classList.add('viewer-open'); viewer.scrollTop = 0; vclose.focus(); const at = vbody.querySelectorAll('img')[cur]; if (at && cur > 0) at.scrollIntoView({ block: 'start' }); };
    const closeViewer = () => { viewer.hidden = true; root.classList.remove('viewer-open'); (vOpener || vopen).focus({ preventScroll: true }); };
    vopen.addEventListener('click', openViewer); vclose.addEventListener('click', closeViewer);
    viewer.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); closeViewer(); } if (e.key === 'Tab') { e.preventDefault(); vclose.focus(); } });
  }

  /* ---------- the car bar ---------- */
  const bar = $('[data-carbar]');
  bar.inert = false; bar.removeAttribute('aria-hidden');
  bar.innerHTML = `<p class="carbar__say"><b>${esc(name)}</b> · ${car.year} · ${money(car.price)}</p>
    <a class="carbar__call" href="tel:${d.tel}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.6 16.6 0 0 1 4.6 5.5a2 2 0 0 1 2-2z"/></svg><span>Call</span></a>
    <a class="btn btn--ink" href="index.html#enquire" data-open="inquire" aria-haspopup="dialog" data-car-inquire><span class="roll"><span>${matchMedia('(max-width: 900px)').matches ? 'Inquire' : 'Inquire about this car'}</span></span></a>`;
  if ('IntersectionObserver' in window) {
    let bandGone = false, footIn = false;
    const sync = () => { bar.classList.toggle('is-up', bandGone && !footIn); };   // always in the Tab order: a key that takes the focus raises the bar (CSS :focus-within)
    new IntersectionObserver(es => { bandGone = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; sync(); }).observe($('.vdp__act'));   // the band's last mass; on phones the band itself has no box (display: contents)
    // it steps aside once the footer holds the lower half of the screen; until then it stays in the Tab order after the last card
    new IntersectionObserver(es => { footIn = es[0].isIntersecting; sync(); }, { rootMargin: '0px 0px -50% 0px' }).observe($('#foot'));
  }

  /* ---------- Inquire, prefilled with this car ---------- */
  const line = `${full} · Stock ${car.stock} · ${money(car.price)}`, opening = `I'm interested in the ${full} (stock ${car.stock}).`;
  document.addEventListener('zt:inquire', () => {
    const panel = $('#inquire'), form = $('form', panel); if (!form) return;
    let pin = $('.ask__car', panel);
    if (!pin && !panel.dataset.carCleared) {
      pin = document.createElement('p'); pin.className = 'ask__car';
      pin.innerHTML = `<span>${esc(line)}</span><button type="button">Not this car</button>`;
      $('.ask__head', panel).after(pin);
      let hidden = $('input[name="car"]', form);
      if (!hidden) { hidden = Object.assign(document.createElement('input'), { type: 'hidden', name: 'car' }); form.append(hidden); }
      hidden.value = car.id;
      $('button', pin).addEventListener('click', () => {
        panel.dataset.carCleared = '1'; hidden.value = '';
        if (form.message.value === opening) form.message.value = '';
        pin.remove(); form.brand.value = ''; form.brand.dispatchEvent(new Event('change')); (form.first || form.message).focus();
      });
    }
    if (!panel.dataset.carCleared) {
      if (!form.message.value.trim()) form.message.value = opening;
      if ([...form.brand.options].some(o => o.value === car.make || o.text === car.make)) { form.brand.value = car.make; form.brand.dispatchEvent(new Event('change')); }
    }
  });
  // the Inquire panel's Brand list: the ZT listbox instead of the OS list (listbox.js)
  if (window.ZTPop) ZTPop.enhance($('#inquire select[name="brand"]'), { className: 'dd--field' });
})();
