/* ZT · the Collection card and the shared wording, for inventory.html and vehicle.html (and the build step that writes the
   no-script fallback into inventory.html). The card is the homepage Collection card: the same markup and classes
   (.lot, .lot__car--photo, .lot__body, .lot__go, .lot__tools), so v4.css styles it once for every page.
   The only addition is a fourth tool, Compare, built like the other three. */
(g => {
  const D = g.ZT_INVENTORY;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = n => (n == null ? 'Price on request' : '$' + n.toLocaleString('en-US'));
  const miles = n => (n == null ? '' : n.toLocaleString('en-US') + ' mi');
  const cond = c => (c === 'Used' ? 'Pre-owned' : 'New');
  const nameOf = c => `${c.year} ${c.make} ${c.model}`;
  const fullName = c => `${nameOf(c)}${c.trim ? ' ' + c.trim : ''}`;
  const dealer = c => D.dealers[c.listedBy];
  const url = c => `vehicle.html?car=${encodeURIComponent(c.id)}`;
  const brandOf = key => D.brands.find(b => b.key === key);
  // the mark classes of base.css (the full Rolls-Royce wordmark on cards, as on the homepage). A make without a drawn mark
  // (any car a dealer group lists beyond the five, 10 Dec 2026) carries its name in type in the same place
  const hasMark = c => D.brands.some(b => b.key === c.brand);
  const mark = c => (hasMark(c) ? `<span class="mark mark--${c.brand}" aria-hidden="true"></span>` : `<span class="lot__make">${esc(c.make)}</span>`);
  const ICON = {
    save: '<svg viewBox="0 0 24 24"><path d="M7 4.5h10V20l-5-4-5 4z"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M12 15V4M8 8l4-4 4 4M5 13v6.5h14V13"/></svg>',
    text: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11.5h-9L7 20v-3.5H4zM8 9.3h8M8 12.5h5"/></svg>',
    // two frames side by side on one floor line: the glyph keeps the set's 1.6 stroke and 24-unit box
    compare: '<svg viewBox="0 0 24 24"><path d="M3.5 6.5h7v9h-7zM13.5 6.5h7v9h-7zM3 19h18"/></svg>'
  };
  const photo = (c, w) => `${c.cardPhoto}${w === 800 ? '-800' : ''}.webp?v=2`;
  // eager: the first row only (LCP); the rest arrive as they come near
  function card(c, i = 9, opts = {}) {
    const n = esc(nameOf(c)), facts = `${cond(c.condition)} ${c.year}`, d = dealer(c);
    const mi = c.miles == null ? '' : `<span>${miles(c.miles)}</span>`;
    const vt = opts.vt ? ` style="view-transition-name: car-${esc(c.id)}"` : '';
    return `<li class="lot" data-marque="${c.brand}" data-id="${esc(c.id)}"${c.testData ? ' data-test' : ''}><a href="${url(c)}" aria-label="${c.testData ? 'Test listing, not real: ' : ''}${esc(facts)} ${esc(c.make)} ${esc(c.model)}${c.miles == null ? '' : ', ' + esc(miles(c.miles).replace(' mi', ' miles'))}, ${esc(money(c.price))}. View details">
          <span class="lot__car lot__car--photo"${vt}><img src="${photo(c)}" srcset="${photo(c, 800)} 800w, ${photo(c)} 1600w" sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 1100px) 50vw, 34vw" width="1600" height="1067" alt="" ${i < 3 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">${c.testData ? '<span class="lot__test">Test listing</span>' : ''}</span>
          <span class="lot__body"><span class="lot__id">${mark(c)}<b>${esc(c.model)}</b></span>
          <span class="lot__facts"><span>${facts}</span>${mi}<span class="lot__price">${money(c.price)}</span></span></span>
          <span class="lot__go" aria-hidden="true"><b>View Details</b><svg viewBox="0 0 20 20"><path d="M5.8 5.8h8.3v8.3M14.1 5.8 5.8 14.1"/></svg></span>
        </a><div class="lot__tools" data-name="${n}" data-url="${esc(url(c))}" data-id="${esc(c.id)}">
          <button type="button" data-tool="save" aria-pressed="false" aria-label="Save ${n}" data-tip="Save">${ICON.save}</button><button type="button" data-tool="share" aria-label="Share ${n}" data-tip="Share">${ICON.share}</button><a data-tool="text" href="sms:?&amp;body=" aria-label="Text ${n} to a phone" data-tip="Text">${ICON.text}</a>${opts.compare ? `<button type="button" data-tool="compare" aria-pressed="false" aria-label="Compare ${n}" data-tip="Compare">${ICON.compare}</button>` : ''}
        </div></li>`;
  }
  // default order: price, high to low; "Price on request" last in both price orders
  const SORTS = {
    'price-desc': (a, b) => (a.price == null) - (b.price == null) || (b.price || 0) - (a.price || 0),
    'price-asc': (a, b) => (a.price == null) - (b.price == null) || (a.price || 0) - (b.price || 0),
    'year-desc': (a, b) => b.year - a.year || (b.price || 0) - (a.price || 0),
    'miles-asc': (a, b) => (a.miles == null) - (b.miles == null) || a.miles - b.miles,
    'year-asc': (a, b) => a.year - b.year || (b.price || 0) - (a.price || 0)
  };
  const SORT_NAMES = { 'price-desc': 'Price, high to low', 'price-asc': 'Price, low to high', 'year-desc': 'Year, newest first', 'year-asc': 'Year, oldest first', 'miles-asc': 'Miles, lowest first' };
  g.ZTCards = { esc, money, miles, cond, nameOf, fullName, dealer, url, brandOf, mark, hasMark, card, photo, ICON, SORTS, SORT_NAMES };
})(typeof window !== 'undefined' ? window : globalThis);
