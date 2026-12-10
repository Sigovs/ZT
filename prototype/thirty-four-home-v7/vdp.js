/* ZT · vehicle.html?car=<id>, the classic vehicle page (10 Dec 2026; redone the same night after Alex: "eto ochenj slabenjko.
   Posmotri eshe raz Vegas i Prestige", then "nuzhen car description. finance tab ... gallery photo?!").
   The feature set of Alex's own platform (All Auto Network: Vegas Auto Gallery, Prestige Imports; Cauley Ferrari), in ZT's
   language, on ink:
     header: Back to inventory (keeps the query) · breadcrumb · H1 year make model trim · stock · VIN · miles
     gallery: 1 + 4 mosaic; on the large frame ‹ › arrows, the count, "View full screen"; "See all N photos" on the last tile;
              any photograph opens the viewer (arrows, ←/→, swipe, count, thumbnail rail, zoom, Escape, focus return)
     price card (sticky): price, the listing's fee lines, the total large; CARFAX by VIN; Inquire; Call; Schedule a test drive;
              Value your trade; Apply for financing; Window sticker when listed; Save · Share · Text to phone
     facts as tiles · a sticky section nav: Overview · Equipment · Finance · Photos · Contact
     sections: About this vehicle (the listing's own description, only when it has one) · Options and equipment (folded at 12)
              · Finance calculator (live, client-side) · Photos (every one) · Contact (inline form, not connected, and the dealer:
              address and directions, sales and service, hours when the listing states them) · Related vehicles (‹ › row)
   Phones: swipe gallery with count, then title, price card, facts; the stuck navigation carries Inquire (one persistent layer).
   Provenance lives in inventory-data.js and comments, never on the page (Alex). PLACEHOLDERS: every form (not connected),
   the CARFAX partner id. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const D = window.ZT_INVENTORY, C = window.ZTCards, P = window.ZTPop;
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 900px)');
  const { esc, money, miles, cond, dealer } = C;
  const I = {
    out: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    back: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    grid: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
    full: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    prev: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>',
    next: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
  };
  const pad = n => String(n).padStart(2, '0');
  const fmt$ = n => '$' + Math.round(n).toLocaleString('en-US');
  // the price as an object (SRP_VDP_VISUAL §2): the $ raised and smaller, whole dollars, never broken
  const priceObj = n => n == null ? 'Price on request' : `<span class="cur">$</span>${Math.round(n).toLocaleString('en-US')}`;

  const id = new URLSearchParams(location.search).get('car') || '';
  const car = D.cars.find(c => c.id === id);
  const pool = D.cars.filter(c => c !== car && (!c.test || (car && car.test && c.testData)));
  const realN = D.cars.filter(c => !c.test).length;

  // "back" keeps the listing's query. A query from the test view never reaches a real car's page
  let srp = 'inventory.html';
  try { srp = sessionStorage.getItem('zt-srp') || srp; } catch (e) { /* private window */ }
  if (/[?&]test=/.test(srp) && !(car && car.testData)) srp = 'inventory.html';

  /* ---------- a car that is not (or no longer) listed: honest, never "sold" ---------- */
  if (!car) {
    $('[data-gone]').hidden = false;
    $('[data-gone-lots]').innerHTML = D.cars.filter(c => !c.test).sort(C.SORTS['price-desc']).slice(0, 3).map((c, i) => C.card(c, i)).join('');
    $('[data-all-cars] span').textContent = `All ${realN} cars`;
    document.title = 'No longer listed · ZT Automotive Collection';
    return;
  }

  const d = dealer(car);
  const name = `${car.make} ${car.model}`, full = C.fullName(car);
  document.title = `${car.year} ${name}${car.testData ? ' (test listing)' : ''} · ZT Automotive Collection`;
  const abs = location.href.split('#')[0].replace(/([?&])form=[^&]*&?/, '$1').replace(/[?&]$/, '');

  /* ---------- the photographs, whatever the listing has ---------- */
  const shots = (() => {
    if (car.photos) {
      const p = car.photos, big = Math.max(...p.widths);
      return p.frames.map((f, i) => ({ src: `${p.path}${pad(f)}-${big}.webp`, set: p.widths.map(w => `${p.path}${pad(f)}-${w}.webp ${w}w`).join(', '), thumb: `${p.path}${pad(f)}-800.webp`, w: 1600, h: Math.round(1600 / p.ratio), pos: '50% 62%', alt: `${full}, photograph ${i + 1} of ${p.frames.length}` }));
    }
    if (car.gallery) {
      const g = car.gallery, frames = g.chapters.flatMap(ch => ch.frames);
      return frames.map(f => ({ src: `${g.path}${pad(f)}-1920.webp`, set: [800, 1280, 1920].map(w => `${g.path}${pad(f)}-${w}.webp ${w}w`).join(', '), thumb: `${g.path}${pad(f)}-800.webp`, w: 1920, h: 1280, pos: '50% 55%', alt: `${full}: ${(g.alt && g.alt[f]) || 'photograph'}` }));
    }
    return [{ src: C.photo(car), set: `${C.photo(car, 800)} 800w, ${C.photo(car)} 1600w`, thumb: C.photo(car, 800), w: 1600, h: 1067, pos: '50% 55%', alt: `${full}, front three-quarter view` }];
  })();
  const T = shots.length;
  const img = (s, sizes, eager) => `<img src="${s.src}" srcset="${s.set}" sizes="${sizes}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" style="object-position:${s.pos}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

  /* ---------- header ---------- */
  const metaBits = [cond(car.condition), car.miles == null ? '' : miles(car.miles), car.stock ? `Stock ${car.stock}` : '', car.vin ? `VIN ${car.vin}` : ''].filter(Boolean);
  const crumb = `<nav class="vh__crumb" aria-label="Breadcrumb">
      <a class="vh__back" href="${esc(srp)}">${I.back}<span>Back to inventory</span></a>
      <ol class="vh__path" role="list"><li><a href="index.html">Home</a></li><li><a href="${esc(srp)}">Inventory</a></li><li aria-current="page">${esc(car.year)} ${esc(name)}</li></ol>
    </nav>`;
  const head = `<header class="vh${T >= 5 ? '' : ' is-band'}">
      ${car.testData ? '<p class="vh__test">Test listing: invented, not for sale.</p>' : ''}
      <div class="vh__row">
        <div class="vh__id">
          <h1 class="vh__title" id="car-title" tabindex="-1"><span class="vh__kicker">${esc(car.year)} ${esc(car.make)}${car.trim ? ` · ${esc(car.trim)}` : ''}</span> <span class="vh__name">${esc(car.model)}</span></h1>
        </div>
        <div class="vh__price">
          ${car.price == null ? '<p class="vh__total is-request">Price on request</p>' : `<p class="vh__sub">${car.priceLines ? 'Total with listed fees' : 'Price'}</p><p class="vh__total">${priceObj(car.price)}</p>`}
        </div>
      </div>
      <p class="vh__meta">${metaBits.map(b => `<span>${esc(b)}</span>`).join('')}</p>
    </header>`;

  /* ---------- the gallery (VDP_FIRST_SCREEN.md, with Alex's Vegas NSX reference: title above, full bleed) ----------
     ≥ 5 photos: 1 + 4, edge to edge; the large frame about half the width, a 2 × 2 of equal tiles; 4px seams; the main tile
       shows the lead frame (never one with baked-in text), the small ones the next four of the set; ‹ › at the far edges page
       the set (the next photo becomes the large frame); the count and "Full screen" on the large frame; "See all N photos"
       on the last tile opens the viewer as a grid
     1–4 photos: no mosaic and no empty tile: the photo (whole, at its own ratio) beside the price card, on the --pad edges */
  const MOS = T >= 5;
  const startAt = car.leadFrame != null ? Math.max(0, shots.findIndex((x, i) => i === car.leadFrame)) : 0;
  const focal = car.focal || null;
  const tileImg = (k, cls, sizes, eager) => `<img class="${cls}" src="${shots[k].src}" srcset="${shots[k].set}" sizes="${sizes}" width="${shots[k].w}" height="${shots[k].h}" alt="${esc(shots[k].alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const gallery = MOS
    ? `<section class="mo${T >= 7 ? ' has-six' : ''}" aria-label="Photographs of this car" data-mosaic${focal ? ` style="--focal:${focal}"` : ''}>
        <div class="mo__main" data-main>
          <button class="mo__frame" type="button" data-open-at="main" aria-haspopup="dialog" aria-label="View photograph ${startAt + 1} of ${T} full screen">${tileImg(startAt, 'mo__img', '(max-width: 900px) 100vw, 52vw', true)}</button>
          <p class="ph-count" aria-live="polite" data-main-count>${startAt + 1} / ${T}</p>
          <button class="ph-full" type="button" data-open-at="main" aria-haspopup="dialog">${I.full}<span>Full screen</span></button>
        </div>
        ${[1, 2, 3, 4, 5, 6].filter(k => k <= 4 || T >= 7).map(k => `<button class="mo__tile${k > 4 ? ' mo__tile--wide' : ''}" type="button" data-tile="${k}" data-open-at="${(startAt + k) % T}" aria-haspopup="dialog" aria-label="View photograph ${((startAt + k) % T) + 1} of ${T} full screen">${tileImg((startAt + k) % T, 'mo__img', '(max-width: 1100px) 25vw, 24vw', false)}${k === 4 || k === 6 ? `<span class="mo__all mo__all--${k}">${I.grid}<span>See all ${T} photos</span></span>` : ''}</button>`).join('')}
        <button class="mo__page mo__page--prev" type="button" data-page="-1" aria-label="Previous photograph">${I.prev}</button>
        <button class="mo__page mo__page--next" type="button" data-page="1" aria-label="Next photograph">${I.next}</button>
      </section>`
    : `<section class="band" aria-label="Photographs of this car" data-band${focal ? ` style="--focal:${focal}"` : ''}>
        <div class="band__photo" data-main style="--ratio:${shots[0].w} / ${shots[0].h}">
          <button class="mo__frame" type="button" data-open-at="main" aria-haspopup="dialog" aria-label="View photograph 1 of ${T} full screen">${tileImg(0, 'band__img', '(max-width: 900px) 100vw, 66vw', true)}</button>
          ${T > 1 ? `<button class="ph-arrow ph-arrow--prev" type="button" data-page="-1" aria-label="Previous photograph">${I.prev}</button><button class="ph-arrow ph-arrow--next" type="button" data-page="1" aria-label="Next photograph">${I.next}</button><p class="ph-count" aria-live="polite" data-main-count>1 / ${T}</p>` : ''}
          <button class="ph-full" type="button" data-open-at="main" aria-haspopup="dialog">${I.full}<span>Full screen</span></button>
        </div>
        <div class="band__lane" data-lane></div>
      </section>`;
  const swipe = `<section class="sw" aria-label="Photographs of this car" data-swipe>
      <div class="sw__track" data-track>${shots.map((x, i) => `<figure class="sw__slide">${img(x, '100vw', i === 0)}</figure>`).join('')}</div>
      <p class="ph-count sw__count" data-count>1 / ${T}</p>
      <button class="ph-full sw__full" type="button" data-open-at="current" aria-haspopup="dialog">${I.full}<span>Full screen</span></button>
    </section>`;

  /* ---------- the price card ---------- */
  const shortName = d.short || d.name;
  const total = car.priceLines ? car.priceLines[car.priceLines.length - 1] : null;
  const price = car.priceLines
    ? `<dl class="pc__lines">${car.priceLines.slice(0, -1).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}</dd></div>`).join('')}</dl>
       <p class="pc__label">${esc(total[0])}</p><p class="pc__price">${priceObj(car.price)}</p>
       ${car.priceNote ? `<p class="pc__note">${esc(car.priceNote.replace(/,? as the listing states\.?$/, '.'))}</p>` : ''}`
    : car.price == null ? '<p class="pc__price is-request">Price on request</p>' : `<p class="pc__label">Price</p><p class="pc__price">${priceObj(car.price)}</p>`;
  /* CARFAX: CARFAX's own "Show me the CARFAX" artwork, downloaded byte for byte on 10 Dec 2026 from
     https://www.prestigeimports.com/wp-content/themes/aanWordpress/images/carfax_icons/showme.svg (Vegas Auto Gallery serves the
     same file) to assets/carfax/showme.svg; never redrawn. No 1-Owner artwork is served by either site, and no listing here states
     a CARFAX one-owner record, so none is shown. PLACEHOLDER: the dealer's CARFAX partner id */
  const carfax = car.vin ? `<a class="cfx" href="https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=PARTNER_ID_PLACEHOLDER&amp;vin=${encodeURIComponent(car.vin)}" rel="noopener" data-placeholder="CARFAX partner id not set"><img src="assets/carfax/showme.svg" width="150" height="51" alt="Show me the CARFAX: the history report for this VIN"></a>` : '';
  // the card's fixed order (VDP_FIRST_SCREEN.md §4): price block · Inquire · Call | Schedule a test drive · CARFAX · the platform's
  // quiet keys · Save · Share · Text
  const card = `<aside class="pc" id="price-card" aria-label="Price and contact" data-pc>
      <div class="pc__price-block">${price}</div>
      <div class="pc__keys">
        <a class="btn btn--ink pc__inquire" href="index.html#enquire" data-open="inquire" aria-haspopup="dialog" data-car-inquire><span class="roll"><span>Inquire about this car</span></span></a>
        <div class="pc__pair">
          ${d.tel ? `<a class="btn btn--line pc__call" href="tel:${d.tel}" aria-label="Call ${esc(d.name)}, ${esc(d.phone)}"><span class="pc__k">Call ${esc(d.phone)}</span></a>` : ''}
          <button class="btn btn--line pc__drive" type="button" data-form-open="testdrive" aria-haspopup="dialog"><span class="pc__k">Schedule a test drive</span></button>
        </div>
      </div>
      ${carfax}
      <ul class="pc__links" role="list">
        <li><button type="button" data-form-open="trade" aria-haspopup="dialog"><span>Value your trade</span>${I.next}</button></li>
        <li><button type="button" data-form-open="finance" aria-haspopup="dialog"><span>Apply for financing</span>${I.next}</button></li>
        ${car.windowSticker ? `<li><a href="${esc(car.windowSticker)}" rel="noopener"><span>Window sticker</span>${I.out}</a></li>` : ''}
      </ul>
      ${d.terms ? `<p class="pc__terms">${d.terms.map(esc).join(' · ')}</p>` : ''}
      <div class="pc__tools">
        <button type="button" data-tool="save" aria-pressed="false">${C.ICON.save}<span>Save</span></button>
        <button type="button" data-tool="share" aria-haspopup="dialog">${C.ICON.share}<span>Share</span></button>
        <a data-tool="text" href="sms:?&amp;body=" aria-haspopup="dialog">${C.ICON.text}<span>Text to phone</span></a>
      </div>
    </aside>`;

  /* ---------- the facts as tiles: only what the listing gives (no Cylinders field in any listing read) ---------- */
  const SPEC = [['Miles', car.miles == null ? null : car.miles.toLocaleString('en-US')], ['Exterior', car.exterior], ['Interior', car.interior], ['Engine', car.engine], ['Transmission', car.transmission], ['Drivetrain', car.drivetrain], ['Body style', car.body], ['Cylinders', car.cylinders], ['Stock', car.stock], ['VIN', car.vin]].filter(r => r[1]);
  const fcols = SPEC.length <= 4 ? Math.max(SPEC.length, 2) : SPEC.length % 4 === 0 ? 4 : SPEC.length % 3 === 0 ? 3 : 4;
  const fspan = SPEC.length % fcols ? fcols - (SPEC.length % fcols) + 1 : 1;
  const facts = SPEC.length ? `<dl class="facts__grid" style="--cols:${fcols}">${SPEC.map(([k, v], i) => `<div class="facts__tile"${i === SPEC.length - 1 && fspan > 1 ? ` style="grid-column: span ${fspan}"` : ''}><dt>${k}</dt><dd${k === 'VIN' ? ' class="is-code"' : ''}>${esc(v)}</dd></div>`).join('')}</dl>` : '';

  /* ---------- the sections, as the platform's accordion (Prestige): a tone band with a glyph, the title and a straight chevron
     key; real <button aria-expanded>; all open on desktop, only the first on phones ---------- */
  const G = {
    overview: '<path d="M12 8v.5M12 11v5"/><circle cx="12" cy="12" r="8.5"/>',
    equipment: '<path d="M9 7h10M9 12h10M9 17h10M5 7h.5M5 12h.5M5 17h.5"/>',
    finance: '<rect x="5.5" y="3.5" width="13" height="17"/><path d="M8.5 7.5h7M8.5 11.5h1M11.5 11.5h1M14.5 11.5h1M8.5 14.5h1M11.5 14.5h1M14.5 14.5h1M8.5 17.5h1M11.5 17.5h1M14.5 17.5h1"/>',
    photos: '<rect x="3.5" y="5.5" width="17" height="13"/><path d="m3.5 15.5 5-4 4 3 3-2 5 4"/><circle cx="15.5" cy="9.5" r="1.2"/>',
    contact: '<path d="M3.5 6.5h17v11h-17z"/><path d="m4 7 8 6 8-6"/>',
    related: '<path d="M4 15.5h16M6.5 15.5l1.8-4.5h7.4l1.8 4.5M7.5 18.5v-3M16.5 18.5v-3"/>'
  };
  const S = [];
  // Overview: the listing's own description, verbatim. The Collection's eleven listings carry only their option list in that field
  // (shown under Options and equipment) and lease / warranty lines (promises, CP6), so they have no Overview section
  const hl = (car.highlights || []).length ? `<ul class="hlist" role="list">${car.highlights.map(h => `<li>${esc(h.text)}</li>`).join('')}</ul>` : '';
  const about = (car.description || []).map(p => `<p>${esc(p)}</p>`).join('');
  if (about || hl) S.push(['overview', 'About this vehicle', `${about ? `<div class="about">${about}</div>` : ''}${hl ? `<h3 class="sec__sub">${about ? 'This car' : 'Highlights'}</h3>${hl}` : ''}`]);
  // equipment: the listing's lines, cleaned the same way every time (doubled quotes, a stray quote, "Label Label value", a bare "Yes")
  const clean = t => String(t).replace(/""/g, '"').replace(/(^|\s)"(?=\s|$)/g, '$1').replace(/^(\w[\w-]*) \1 /i, '$1 ').replace(/\s+Yes$/i, '').replace(/\s{2,}/g, ' ').trim();
  const groups = car.options ? Object.entries(car.options).map(([g, l]) => [g, (l || []).map(clean).filter(Boolean)]).filter(([, l]) => l.length) : [];
  const lines = groups.reduce((n, [, l]) => n + l.length, 0), FOLD = lines > 16 ? 12 : Infinity;
  if (lines) {
    let k = 0;
    // a car whose listing has no description and no highlights: its options ARE the story, so About carries them (Alex, final
    // polish §2: About is never empty); otherwise they stand in their own section
    const solo = !about && !hl;
    S.push([solo ? 'overview' : 'equipment', solo ? 'About this vehicle' : 'Options and equipment', `${solo ? '<h3 class="sec__sub sec__sub--first">Options and equipment</h3>' : ''}<div class="equip3${lines > FOLD ? ' is-folded' : ''}" id="equip-cols" data-equip>${groups.map(([g, l]) => {
        const items = l.map(x => `<li${k++ >= FOLD ? ' data-more' : ''}>${esc(x)}</li>`).join('');
        return `<div class="equip3__group"${k - l.length >= FOLD ? ' data-more' : ''}>${groups.length > 1 ? `<h3>${esc(g)}</h3>` : ''}<ul role="list">${items}</ul></div>`;
      }).join('')}</div>
      ${lines > FOLD ? `<button class="k3 equip2__more" type="button" aria-expanded="false" aria-controls="equip-cols" data-equip-more><span class="roll"><span>Show all ${lines}</span></span>${I.next}</button>` : ''}`]);
  }
  // Finance: the platform's six fields, all in the browser; nothing is sent. "Price on request": the total stays empty, with a line
  const totalPrice = car.price;
  S.push(['finance', 'Finance calculator', `<form class="calc" novalidate data-calc>
      <div class="calc__grid">
        <label class="fld"><span>Total price, incl. fees ($)</span><input name="total" inputmode="decimal" autocomplete="off"></label>
        <label class="fld"><span>Down payment ($)</span><input name="down" inputmode="decimal" autocomplete="off"></label>
        <label class="fld"><span>Loan amount ($)</span><input name="loan" inputmode="decimal" autocomplete="off"></label>
        <label class="fld"><span>APR (%)</span><input name="apr" inputmode="decimal" autocomplete="off"></label>
        <label class="fld fld--select"><span>Loan length (months)</span><select name="term"><option value="24">24</option><option value="36">36</option><option value="48">48</option><option value="60" selected>60</option><option value="72">72</option><option value="84">84</option></select></label>
        <div class="fld fld--out"><span id="pay-label">Monthly payment</span><output class="calc__pay" name="pay" aria-labelledby="pay-label" aria-live="polite" tabindex="-1" data-pay>–</output></div>
      </div>
      <p class="calc__msg" aria-live="polite" data-calc-msg>${totalPrice == null ? 'This car is priced on request: enter a price to estimate a payment.' : ''}</p>
      <div class="calc__keys"><button class="btn btn--line" type="button" data-calc-clear><span class="roll"><span>Clear form</span></span></button><button class="btn btn--ink" type="submit"><span class="roll"><span>Calculate payments</span></span>${I.arrow}</button></div>
      <p class="calc__note">Estimate only — not a financing offer. Contact ${esc(d.name)} for current rates and terms.</p>
    </form>`]);
  // the first eight frames, then every one in place (SRP_VDP_VISUAL §5: never a 2,000px wall)
  // the brief (Alex, VDP refinement §06): a curated first eight; every photograph through the viewer's grid, never a long wall
  const PF = T > 8 ? 8 : Infinity;
  S.push(['photos', `Photos (${T})`, `<ul class="pgrid${T > PF ? ' is-folded' : ''}" role="list" id="pgrid" data-pgrid>${shots.map((s, i) => `<li${i >= PF ? ' data-more' : ''}><button type="button" data-open-at="${i}" aria-haspopup="dialog" aria-label="View photograph ${i + 1} of ${T} full screen"><img src="${s.thumb}" alt="" width="${s.w}" height="${s.h}" loading="lazy" decoding="async" style="object-position:${s.pos}"></button></li>`).join('')}</ul>${T > PF ? `<button class="k3 pgrid__all" type="button" data-open-at="0" data-grid aria-haspopup="dialog"><span class="roll"><span>View all ${T} photos</span></span>${I.next}</button>` : ''}`]);
  const opening = `I'm interested in the ${full}${car.stock ? ` (stock ${car.stock})` : ''}.`;
  const contactHtml = `<div class="contact">
      <form class="ask__form inline-form" novalidate data-inline data-placeholder="form not connected">
        <div class="ask__row"><label><span>First name*</span><input name="first" autocomplete="given-name" required></label><label><span>Last name*</span><input name="last" autocomplete="family-name" required></label></div>
        <div class="ask__row"><label><span>Email*</span><input name="email" type="email" autocomplete="email" required></label><label><span>Phone</span><input name="phone" type="tel" autocomplete="tel"></label></div>
        <label><span>Message</span><textarea name="message" rows="4">${esc(opening)}</textarea></label>
        <label class="check"><input type="checkbox" name="consent" required><span class="check__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7"/></svg></span><span class="check__text">${esc(d.name)} may contact me about this car by email, phone or text.*</span></label>
        <div class="share__foot"><p class="share__req">* Required</p><button class="ask__send" type="submit"><span>Send</span>${I.arrow}</button></div>
        <p class="ask__note" data-note aria-live="polite"></p>
      </form>
      <div class="shop">
        <div class="shop__top">
          ${d.city ? `<p class="shop__city">${esc(d.city)}</p>` : ''}
          <h3 class="shop__name">${esc(d.name)}</h3>
          ${d.street ? `<p class="shop__addr">${esc(d.street)}<br>${esc(d.zip || d.city)}</p>` : ''}
        </div>
        <div class="shop__foot">
        <dl class="shop__lines">
          ${d.tel ? `<div><dt>Sales</dt><dd><a href="tel:${d.tel}">${esc(d.phone)}</a></dd></div>` : ''}
          ${d.serviceTel ? `<div><dt>Service</dt><dd><a href="tel:${d.serviceTel}">${esc(d.servicePhone)}</a></dd></div>` : ''}
        </dl>
        ${d.hours ? `<div class="shop__hours"><h4>Sales hours</h4><p>${d.hours.map(([x, h]) => `<span>${x}</span><span>${h}</span>`).join('')}</p></div>` : ''}
        ${d.serviceHours ? `<div class="shop__hours"><h4>Service hours</h4><p>${d.serviceHours.map(([x, h]) => `<span>${x}</span><span>${h}</span>`).join('')}</p></div>` : ''}
        ${d.directions ? `<a class="btn btn--line shop__go" href="${esc(d.directions)}" rel="noopener"><span class="roll"><span>Get directions</span></span>${I.out}</a>` : ''}
        </div>
      </div>
    </div>`;
  /* ---------- related vehicles: same make first, then the nearest price; a row of cards with ‹ › ---------- */
  const near = (a, b) => Math.abs((a.price || 0) - (car.price || 0)) - Math.abs((b.price || 0) - (car.price || 0));
  const same = pool.filter(c => c.brand === car.brand).sort(near);
  const more = [...same, ...[...pool].sort(near).filter(c => !same.includes(c))].slice(0, 8);
  const chapter = (k, title, extra, html) => `<section class="vch vch--${k}${k === 'related' ? ' related' : ''}" id="s-${k}" aria-labelledby="s-${k}-t">
      <div class="vch__head"><h2 class="vch__title" id="s-${k}-t" tabindex="-1">${title}</h2>${extra}</div>
      ${html}
    </section>`;
  const contactCh = chapter('contact', 'Contact', '', contactHtml);
  const relatedCh = more.length ? chapter('related', 'Related vehicles', `<div class="rel__ctl"><button class="rel__arrow" type="button" data-rel="-1" aria-label="Previous cars">${I.prev}</button><button class="rel__arrow" type="button" data-rel="1" aria-label="More cars">${I.next}</button><a class="k3" href="inventory.html"><span class="roll"><span>All ${realN} cars</span></span>${I.arrow}</a></div>`,
      `<div class="stock is-strip related__floor rel__row" data-rel-row><ol class="lots" role="list" aria-label="Related vehicles">${more.map(c => C.card(c, 9)).join('')}</ol></div>`) : '';
  const TABS = [...S.map(([k, label]) => [k, label]), ['contact', 'Contact'], ...(more.length ? [['related', 'Related']] : [])];
  const firstOnly = phone.matches;
  const nav = `<nav class="anchors" aria-label="On this page" data-snav><ul role="list">${TABS.map(([k, label]) => `<li><a href="#s-${k}" data-snav-to="${k}">${label.replace(/ \(\d+\)$/, '').replace('About this vehicle', 'Overview').replace('Options and equipment', 'Equipment').replace('Finance calculator', 'Finance').replace('Related vehicles', 'Related')}</a></li>`).join('')}</ul></nav>`;
  const CHEV = '<svg class="acc__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5 12 15.5 18 9.5"/></svg>';
  const sections = S.map(([k, label, html], i) => {
    // the finance calculator is a tool: closed until asked for (refinement §07)
    // About is open at every width; Finance is closed at every width; the rest open on desktop, closed on phones (final polish §2–3)
    const open = k === 'overview' || (k !== 'finance' && !firstOnly);
    return `<section class="acc vsec vsec--${k}" id="s-${k}">
      <h2 class="acc__h"><button class="acc__btn" type="button" id="s-${k}-t" aria-expanded="${open}" aria-controls="s-${k}-body"><svg class="acc__glyph" viewBox="0 0 24 24" aria-hidden="true">${G[k]}</svg><span class="acc__title">${label}</span><span class="acc__key">${CHEV}</span></button></h2>
      <div class="acc__body" id="s-${k}-body" role="region" aria-labelledby="s-${k}-t"${open ? '' : ' hidden'}>${html}</div>
    </section>`;
  }).join('');

  $('[data-car]').innerHTML = `
    <div class="vh__top">${crumb}${head}</div>
    ${gallery}${swipe}
    <div class="vdp__grid${MOS ? '' : ' is-band'}">
      <div class="vdp__main">${facts}${nav}${sections}</div>
      ${MOS ? card : ''}
    </div>
    ${contactCh}${relatedCh}`;
  if (!MOS) $('[data-lane]').innerHTML = card;
  // the foot bar (VDP_FIRST_SCREEN.md §5): price and Inquire, only while the card's own Inquire key is off screen; never with the card
  const bar = document.createElement('div');
  bar.className = 'cbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Price and inquire');
  bar.innerHTML = `<p class="cbar__say"><span>${esc(car.year)} ${esc(name)}</span><b>${money(car.price)}</b></p>
    ${d.tel ? `<a class="cbar__call" href="tel:${d.tel}" aria-label="Call ${esc(d.name)}, ${esc(d.phone)}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.6 16.6 0 0 1 4.6 5.5a2 2 0 0 1 2-2z"/></svg></a>` : ''}
    <a class="btn btn--ink cbar__go" href="index.html#enquire" data-open="inquire" aria-haspopup="dialog" data-car-inquire><span class="roll"><span>Inquire</span></span></a>`;
  document.body.append(bar);

  /* ---------- paging: ‹ › step the set; the large frame shows photo i and the tiles i+1 … i+4 ---------- */
  const main = $('[data-main]'), mainCount = $('[data-main-count]');
  let mi = MOS ? startAt : 0;
  const setImg = (im, k) => { const x = shots[k]; im.srcset = x.set; im.src = x.src; im.alt = x.alt; };
  function mainShow(i) {
    mi = (i + T) % T;
    const im = $('img', main), tiles = $$('[data-tile]');
    const apply = () => {
      setImg(im, mi);
      tiles.forEach(t => { const k = (mi + +t.dataset.tile) % T; setImg($('img', t), k); t.dataset.openAt = k; labelTile(t, k); });
    };
    if (motion) { [im, ...tiles.map(t => $('img', t))].forEach(x => { x.style.opacity = '0'; }); setTimeout(() => { apply(); const done = () => [im, ...tiles.map(t => $('img', t))].forEach(x => { x.style.opacity = ''; }); if (im.decode) im.decode().then(done, done); else done(); }, 200); } else apply();
    if (mainCount) mainCount.textContent = `${mi + 1} / ${T}`;
    $('.mo__frame', main).setAttribute('aria-label', `View photograph ${mi + 1} of ${T} full screen`);
  }
  // the last visible tile opens every photo as a grid; its name says so
  const veilOn = t => { const v = $('.mo__all', t); return !!v && getComputedStyle(v).display !== 'none'; };
  const labelTile = (t, k) => t.setAttribute('aria-label', veilOn(t) ? `See all ${T} photos` : `View photograph ${k + 1} of ${T} full screen`);
  const relabel = () => $$('[data-tile]').forEach(t => labelTile(t, +t.dataset.openAt));
  relabel(); addEventListener('resize', relabel);
  $$('[data-page]').forEach(b => b.addEventListener('click', () => mainShow(mi + +b.dataset.page)));
  const gal = $('[data-mosaic]') || $('[data-band]');
  gal.addEventListener('keydown', e => { if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && T > 1 && !e.target.closest('.band__lane')) { e.preventDefault(); mainShow(mi + (e.key === 'ArrowRight' ? 1 : -1)); } });

  /* ---------- the viewer: arrows, ←/→, swipe, the count, a rail of every photograph, zoom; Escape returns the focus ---------- */
  const viewer = $('#viewer'), vImg = $('[data-viewer-img]'), vN = $('[data-viewer-n]'), vClose = $('[data-viewer-close]'), rail = $('[data-viewer-rail]'), zoom = $('[data-viewer-zoom]'), vStage = $('[data-viewer-stage]');
  $('[data-viewer-title]').textContent = `${car.year} ${name}`;
  $$('[data-viewer-step]', viewer).forEach(bt => { bt.hidden = T < 2; });
  rail.innerHTML = T > 1 ? `<ol role="list" aria-label="All ${T} photos">${shots.map((s, i) => `<li><button type="button" data-rail="${i}" aria-label="Photograph ${i + 1} of ${T}" tabindex="-1"><img src="${s.thumb}" alt="" loading="lazy" decoding="async"></button></li>`).join('')}</ol>` : '';
  rail.hidden = T < 2;
  const railBtns = $$('[data-rail]', rail);
  let vOpener = null, vi = 0, cur = 0;
  function setZoom(on, e) {
    vStage.classList.toggle('is-zoomed', on); zoom.setAttribute('aria-pressed', String(on)); $('span', zoom).textContent = on ? 'Zoom out' : 'Zoom';
    if (on && e) { const r = vImg.getBoundingClientRect(); vImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; } else if (!on) vImg.style.transformOrigin = '50% 50%';
  }
  function vShow(i) {
    vi = (i + T) % T; const s = shots[vi];
    setZoom(false);
    vImg.srcset = s.set; vImg.sizes = '100vw'; vImg.src = s.src; vImg.alt = s.alt; vImg.width = s.w; vImg.height = s.h;
    vN.textContent = T > 1 ? `${vi + 1} / ${T}` : '';
    railBtns.forEach((b, k) => { if (k === vi) { b.setAttribute('aria-current', 'true'); b.tabIndex = 0; b.scrollIntoView({ block: 'nearest', inline: 'center' }); } else { b.removeAttribute('aria-current'); b.tabIndex = -1; } });
    [1, -1].forEach(dx => { const n = shots[(vi + dx + T) % T]; const pre = new Image(); pre.sizes = '100vw'; pre.srcset = n.set; });
  }
  function openViewer(e) {
    vOpener = e.currentTarget;
    const at = vOpener.dataset.openAt;
    viewer.classList.toggle('is-grid', vOpener.dataset.grid != null || (!!vOpener.dataset.tile && veilOn(vOpener)));
    vShow(at === 'main' ? mi : at === 'current' ? cur : +at || 0);
    viewer.hidden = false; root.classList.add('viewer-open');
    if (window.ztLenis) window.ztLenis.stop();
    vClose.focus();
  }
  function closeViewer() {
    viewer.hidden = true; root.classList.remove('viewer-open'); setZoom(false);
    if (window.ztLenis) window.ztLenis.start();
    if (phone.matches) { const tr = $('[data-track]'); tr.scrollLeft = tr.clientWidth * vi; }
    (vOpener || $('.mo__frame')).focus({ preventScroll: true });
  }
  $$('[data-open-at]').forEach(o => o.addEventListener('click', openViewer));
  vClose.addEventListener('click', closeViewer);
  $$('[data-viewer-step]', viewer).forEach(bt => bt.addEventListener('click', () => vShow(vi + +bt.dataset.viewerStep)));
  railBtns.forEach((b, k) => b.addEventListener('click', () => { const wasGrid = viewer.classList.contains('is-grid'); viewer.classList.remove('is-grid'); vShow(k); if (wasGrid) vClose.focus(); }));
  zoom.addEventListener('click', () => setZoom(!vStage.classList.contains('is-zoomed')));
  vImg.addEventListener('click', e => setZoom(!vStage.classList.contains('is-zoomed'), e));
  vImg.addEventListener('pointermove', e => { if (!vStage.classList.contains('is-zoomed') || e.pointerType !== 'mouse') return; const r = vImg.getBoundingClientRect(); vImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (vStage.classList.contains('is-zoomed')) setZoom(false); else closeViewer(); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); if (T > 1) { vShow(vi + (e.key === 'ArrowRight' ? 1 : -1)); if (rail.contains(document.activeElement)) railBtns[vi].focus({ preventScroll: true }); } return; }
    if (e.key === 'Tab') {
      const f = $$('button', viewer).filter(x => !x.hidden && x.offsetParent && x.tabIndex >= 0), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  let x0 = null, y0 = 0;
  vStage.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; x0 = e.clientX; y0 = e.clientY; });
  vStage.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (T > 1 && !vStage.classList.contains('is-zoomed') && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) vShow(vi + (dx < 0 ? 1 : -1)); });
  vStage.addEventListener('pointercancel', () => { x0 = null; });

  // phones: the swipe row reports where it came to rest
  const track = $('[data-track]'), countEl = $('[data-count]');
  let st;
  track.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i !== cur) { cur = i; countEl.textContent = `${i + 1} / ${T}`; } }, 80); }, { passive: true });

  /* ---------- equipment: folded after 12 lines, opened in place ---------- */
  const eqMore = $('[data-equip-more]');
  if (eqMore) eqMore.addEventListener('click', () => {
    const cols = $('[data-equip]'), open = cols.classList.toggle('is-folded') === false;
    eqMore.setAttribute('aria-expanded', String(open));
    $('.roll > span', eqMore).textContent = open ? 'Show fewer' : `Show all ${lines}`;
    if (open) { const first = $('li[data-more]', cols); if (first) { first.tabIndex = -1; first.focus({ preventScroll: true }); } }
  });

  const pMore = $('[data-pmore]');
  if (pMore) pMore.addEventListener('click', () => {
    const g = $('[data-pgrid]'), open = g.classList.toggle('is-folded') === false;
    pMore.setAttribute('aria-expanded', String(open));
    $('.roll > span', pMore).textContent = open ? 'Show fewer' : `Show all ${T}`;
    if (open) $('li[data-more] button', g).focus({ preventScroll: true });
  });

  /* ---------- the finance calculator: the platform's six fields; the standard amortization formula, live; Calculate also
     moves the focus to the result and announces it. No negatives; the down payment never above the total ---------- */
  {
    const f = $('[data-calc]'), pay = $('[data-pay]'), msg = $('[data-calc-msg]');
    const num = v => { const n = parseFloat(String(v).replace(/[^0-9.]/g, '')); return isFinite(n) ? n : 0; };
    const two = n => Math.round(n).toLocaleString('en-US');   // whole dollars: no .00 (SRP_VDP_VISUAL §2)
    P.enhance(f.term, { className: 'dd--calc' });
    const defaults = () => {
      f.total.value = totalPrice ? two(totalPrice) : '';
      f.down.value = totalPrice ? two(totalPrice * .1) : '';
      f.loan.value = totalPrice ? two(totalPrice * .9) : '';
      f.apr.value = '8.99';
      f.term.value = '60'; f.term.dispatchEvent(new Event('change'));
    };
    const calc = () => {
      const total = num(f.total.value), loan = num(f.loan.value), apr = num(f.apr.value), n = +f.term.value, r = apr / 1200;
      if (!total || !loan || !n) { pay.textContent = '–'; return null; }
      const m = r ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
      pay.textContent = '$' + two(m);
      return m;
    };
    const fromTotalOrDown = () => {
      const total = num(f.total.value); let down = num(f.down.value);
      if (down > total) { down = total; msg.textContent = 'The down payment cannot be more than the total price.'; } else msg.textContent = '';
      f.loan.value = total ? two(Math.max(0, total - down)) : '';
    };
    const fromLoan = () => { const total = num(f.total.value), loan = Math.min(num(f.loan.value), total); f.down.value = total ? two(Math.max(0, total - loan)) : ''; };
    f.total.addEventListener('input', () => { fromTotalOrDown(); calc(); });
    f.down.addEventListener('input', () => { fromTotalOrDown(); calc(); });
    f.loan.addEventListener('input', () => { fromLoan(); calc(); });
    f.apr.addEventListener('input', calc); f.term.addEventListener('change', calc);
    [f.total, f.down, f.loan, f.apr].forEach(el => el.addEventListener('blur', () => { if (el.value !== '') el.value = el.name === 'apr' ? String(num(el.value)) : two(num(el.value)); }));
    f.addEventListener('submit', e => {
      e.preventDefault();
      const m = calc();
      if (m == null) { msg.textContent = num(f.total.value) ? 'Enter a loan amount and a term.' : 'Enter the total price to estimate a payment.'; (num(f.total.value) ? f.loan : f.total).focus(); return; }
      msg.textContent = `Estimated monthly payment: $${two(m)} for ${f.term.value} months at ${num(f.apr.value)}% APR.`;
      pay.focus();
    });
    $('[data-calc-clear]').addEventListener('click', () => { defaults(); msg.textContent = totalPrice == null ? 'This car is priced on request: enter a price to estimate a payment.' : ''; calc(); f.total.focus(); });
    defaults(); calc();
  }

  /* ---------- the accordion: each panel opens and closes by its height, eased (Alex, 10 Dec: "akkordeon dolzhen otkryvatsja
     mjagche"); reduced motion: instant. The section tabs scroll there smoothly ("linki anchor spuskatj mjagche, ne rublenije
     toprom") and mark the section in view ---------- */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = 'cubic-bezier(.16, 1, .3, 1)';
  function setAcc(b, open, now) {
    const body = $('#' + b.getAttribute('aria-controls')), sec = b.closest('.acc');
    b.setAttribute('aria-expanded', String(open));
    // .is-open carries the open section's tone and padding; on close it stays on until the panel has shut, so the tone leaves
    // with the content instead of vanishing on the click
    if (RM || now) { body.hidden = !open; body.style.height = ''; if (sec) sec.classList.toggle('is-open', open); return; }
    body.getAnimations().forEach(a => a.cancel());
    if (open) { body.hidden = false; if (sec) sec.classList.add('is-open'); }
    // the panel's padding is part of what it takes up: it is animated with the height, so nothing is left to snap shut at the end
    const cs = getComputedStyle(body), pt = cs.paddingTop, pb = cs.paddingBottom, mt = cs.marginTop;
    const h = body.getBoundingClientRect().height;
    const full = { height: h + 'px', paddingTop: pt, paddingBottom: pb, marginTop: mt, opacity: 1 }, none = { height: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: '0px', opacity: 0 };
    body.style.overflow = 'hidden'; body.style.boxSizing = 'border-box';
    const anim = body.animate(open ? [none, full] : [full, none], { duration: Math.min(900, 380 + h * 0.25), easing: ease });
    anim.onfinish = () => { body.style.overflow = ''; body.style.boxSizing = ''; if (!open) { body.hidden = true; if (sec) sec.classList.toggle('is-open', false); } };
  }
  $$('.acc__btn').forEach(b => { const a = b.closest('.acc'); if (a) a.classList.toggle('is-open', b.getAttribute('aria-expanded') === 'true'); });
  $$('.acc__btn').forEach(b => b.addEventListener('click', () => setAcc(b, b.getAttribute('aria-expanded') !== 'true')));
  // the section tabs: open the section, then glide to it; the tab of the section in view is marked
  const navH = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--navh')) || 72) + 24;
  $$('[data-snav-to]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const k = a.dataset.snavTo, b = $(`button#s-${k}-t`), sec = $(`#s-${k}`);
    if (b && b.getAttribute('aria-expanded') !== 'true') setAcc(b, true, true);
    const y = sec.getBoundingClientRect().top + scrollY - navH();
    scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#s-' + k);
    (b || $(`#s-${k}-t`)).focus({ preventScroll: true });
  }));
  {
    const tabs = $$('[data-snav-to]'), secs = tabs.map(t => $(`#s-${t.dataset.snavTo}`)).filter(Boolean);
    const mark = () => {
      const line = navH() + 80; let cur = null;
      secs.forEach(s => { if (s.getBoundingClientRect().top <= line) cur = s.id.slice(2); });
      tabs.forEach(t => t.classList.toggle('is-current', t.dataset.snavTo === (cur || tabs[0].dataset.snavTo)));
    };
    addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true }); mark();
  }

  /* ---------- the inline contact form: NOT connected, like the Inquire panel; it says so plainly on send ---------- */
  {
    const form = $('[data-inline]'), note = $('[data-note]', form);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = $$('[required]', form).filter(x => (x.type === 'checkbox' ? !x.checked : !x.value.trim()) || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value.trim())));
      $$('label', form).forEach(l => l.classList.remove('is-bad'));
      bad.forEach(x => x.closest('label').classList.add('is-bad'));
      if (bad.length) { note.textContent = 'Please fill in the fields marked with an asterisk.'; bad[0].focus(); return; }
      note.textContent = 'Prototype: this form is not connected yet, nothing was sent.';
    });
  }

  /* ---------- related: the row moves a card at a time ---------- */
  if ($('[data-rel-row]')) {
    const row = $('[data-rel-row]'), [pv, nx] = $$('[data-rel]');
    $$('[data-rel]').forEach(b => b.addEventListener('click', () => { const c = $('.lot', row); row.scrollBy({ left: (+b.dataset.rel) * ((c ? c.offsetWidth : 300) + 16), behavior: motion ? 'smooth' : 'auto' }); }));
    // the keys show only when there are more cars than the row shows at once
    const sync = () => { pv.disabled = row.scrollLeft < 4; nx.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4; pv.hidden = nx.hidden = row.scrollWidth <= row.clientWidth + 4; };
    row.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); requestAnimationFrame(sync);
  }

  /* ---------- Save · Share · Text; the platform forms ---------- */
  const live = document.body.appendChild(Object.assign(document.createElement('p'), { className: 'sr-only' }));
  live.setAttribute('aria-live', 'polite');
  {
    const box = $('.pc__tools'), save = $('[data-tool="save"]', box), share = $('[data-tool="share"]', box), text = $('[data-tool="text"]', box);
    const read = () => { try { return JSON.parse(localStorage.getItem('zt-saved')) || []; } catch (e) { return []; } };
    const paintSave = () => { const on = read().includes(abs); save.setAttribute('aria-pressed', String(on)); $('span', save).textContent = on ? 'Saved' : 'Save'; };
    paintSave();
    save.addEventListener('click', () => { let s = read(); const on = !s.includes(abs); s = on ? s.concat(abs) : s.filter(u => u !== abs); try { localStorage.setItem('zt-saved', JSON.stringify(s)); } catch (e) { /* private window */ } paintSave(); live.textContent = on ? 'Saved' : 'Removed from saved'; });
    share.addEventListener('click', () => window.ZTPanels.open('share', { name: full, url: abs }, share));
    text.href = 'sms:?&body=' + encodeURIComponent(full + ' ' + abs);
    text.addEventListener('click', e => { e.preventDefault(); window.ZTPanels.open('text', { name: full, url: abs }, text); });
  }
  $$('.related .lot__tools').forEach(box => {
    const url = new URL(box.dataset.url, location.href).href, save = $('[data-tool="save"]', box);
    $('[data-tool="text"]', box).href = 'sms:?&body=' + encodeURIComponent(box.dataset.name + ' ' + url);   // Share and Text: panels.js, for every card
    const read = () => { try { return JSON.parse(localStorage.getItem('zt-saved')) || []; } catch (e) { return []; } };
    const paintSave = () => { const on = read().includes(url); save.setAttribute('aria-pressed', String(on)); save.dataset.tip = on ? 'Saved' : 'Save'; };
    paintSave();
    save.addEventListener('click', () => { let s = read(); const on = !s.includes(url); s = on ? s.concat(url) : s.filter(u => u !== url); try { localStorage.setItem('zt-saved', JSON.stringify(s)); } catch (e) { /* private window */ } paintSave(); });
  });
  $$('[data-form-open]').forEach(b => b.addEventListener('click', () => window.ZTPanels.open(b.dataset.formOpen, { name: full, url: abs }, b)));
  window.ZTPanels.ready({ name: full, url: abs });

  /* ---------- the price card sticks under the bar when it fits (≥ 5 photos, wide screens); the foot bar shows only while the
     card's own Inquire key is out of view, the Inquire panel is closed and the footer is not in view (two persistent layers) ---------- */
  const pc = $('[data-pc]');
  const fit = () => { const nv = $('#nav'), top = (nv ? nv.offsetHeight : 64) + 16; pc.classList.toggle('is-sticky', MOS && innerWidth >= 1280 && pc.offsetHeight < innerHeight - top - 16); pc.style.setProperty('--stick', top + 'px'); };
  fit(); addEventListener('resize', fit);
  if ('IntersectionObserver' in window) {
    let keyOut = true, footIn = false, headOut = false;
    const sync = () => bar.classList.toggle('is-up', keyOut && headOut && !footIn);
    const hp = $('.vh__price'), cp = $('.pc__price');
    if (hp) new IntersectionObserver(es => { headOut = !es[0].isIntersecting; sync(); }).observe(hp); else headOut = true;
    if (hp && cp) new IntersectionObserver(es => { hp.classList.toggle('is-quiet', es[0].isIntersecting && getComputedStyle(cp).display !== 'none' && cp.offsetParent !== null); }).observe(cp);
    new IntersectionObserver(es => { keyOut = !es[0].isIntersecting; sync(); }).observe($('.pc [data-car-inquire]'));
    new IntersectionObserver(es => { footIn = es[0].isIntersecting; sync(); }, { rootMargin: '0px 0px -10% 0px' }).observe($('#foot'));
  }

  /* ---------- Inquire, prefilled with this car (from any Inquire key, the navigation's included) ---------- */
  P.enhance($('#inquire select[name="brand"]'), { className: 'dd--field' });
  const call = $('#inquire .ask__call');
  if (call && d.tel) call.innerHTML = `Or call ${esc(d.name)} at <a href="tel:${d.tel}">${esc(d.phone)}</a>`;
  const line = `${full} · Stock ${car.stock || '–'} · ${money(car.price)}`;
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
})();
