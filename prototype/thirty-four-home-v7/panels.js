/* ZT · Share and Text to phone, 10 Dec 2026 (Alex: "share i text to phone nado posmotretj kak na Cauley Ferrari, no v nashem
   stile"; "dolzhno bitj iz odnoj sistemi"). Two panels in the Inquire panel's frame (.ask: the same paper side panel, the same
   slide, the same close), built here so the listing and the vehicle page can open them for any car:
     ZTPanels.open('share' | 'text', { name: '2019 McLaren Senna', url: 'https://…/vehicle.html?car=…' }, opener)
   Text to phone: one line naming the car, one US phone field with a live mask, one key. Share: Copy link (announced), the
   device's own share sheet where it exists, then an email form. PLACEHOLDER: neither form is connected; on send each says so
   plainly, like Inquire, and never claims that anything was sent. The open panel lives in the URL (?form=text|share), so Back
   closes it; Escape and the close key return the focus to the key that opened it; the focus stays inside while it is open. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const X = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  const LINK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>';
  const SHARE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v6.5h14V13"/></svg>';
  const NOT_SENT = 'Prototype: this form is not connected yet, nothing was sent.';

  // the markup: one veil, two panels, in the Inquire panel's classes (v4.css .ask) and its composition (head, lede, form, foot)
  const wrap = document.createElement('div');
  wrap.innerHTML = `
<div class="ask-veil ask-veil--panel" data-panel-close hidden></div>
<div class="dlg" id="text-panel" role="dialog" aria-modal="true" aria-labelledby="text-title" aria-describedby="text-line" hidden data-placeholder="form not connected">
  <button class="dlg__close" type="button" data-panel-close aria-label="Close">${X}</button>
  <h2 class="dlg__title" id="text-title">Continue on your phone</h2>
  <p class="dlg__lede" id="text-line" data-car-line></p>
  <form class="ask__form dlg__form" novalidate data-form="text">
    <label class="phone"><span class="sr-only">Mobile number, United States</span><span class="phone__field"><span class="phone__cc" aria-hidden="true">+1</span><input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(___) ___-____" maxlength="14" required aria-describedby="text-note"></span></label>
    <button class="ask__send" type="submit"><span>Send details</span>${ARROW}</button>
    <p class="ask__note" id="text-note" data-note aria-live="polite"></p>
  </form>
</div>
<aside class="ask ask--panel ask--share" id="share-panel" role="dialog" aria-modal="true" aria-labelledby="share-title" hidden data-lenis-prevent data-placeholder="email form not connected">
  <div class="ask__head"><h2 id="share-title">Share</h2><button class="ask__close" type="button" data-panel-close aria-label="Close">${X}</button></div>
  <p class="ask__lede" data-car-line></p>
  <div class="share__now">
    <button class="share__key" type="button" data-copy>${LINK}<span data-copy-label>Copy link</span></button>
    <button class="share__key" type="button" data-native hidden>${SHARE}<span>Share with an app</span></button>
  </div>
  <p class="sr-only" aria-live="polite" data-share-live></p>
  <h3 class="share__or">Send by email</h3>
  <form class="ask__form" novalidate data-form="share">
    <label><span>Your email*</span><input name="from" type="email" autocomplete="email" required></label>
    <label><span>Their email*</span><input name="to" type="email" autocomplete="off" required></label>
    <label><span>Message</span><textarea name="message" rows="4"></textarea></label>
    <label class="check"><input type="checkbox" name="photos" checked><span class="check__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7"/></svg></span><span class="check__text">Attach photographs</span></label>
    <div class="share__foot"><p class="share__req">* Required</p><button class="ask__send" type="submit"><span>Send</span>${ARROW}</button></div>
    <p class="ask__note" data-note aria-live="polite"></p>
  </form>
</aside>`;
  document.body.append(...wrap.children);

  /* ---------- the dealer platform's standard forms (All Auto Network: Value your trade, Apply for financing, Schedule a test
     drive), in the same frame. PLACEHOLDER: not connected; the car is pinned at the top; on send each says so plainly ---------- */
  const F = (name, label, o = {}) => `<label${o.half ? ' class="is-half"' : ''}><span>${label}${o.req ? '*' : ''}</span>${o.area ? `<textarea name="${name}" rows="3"></textarea>` : `<input name="${name}" type="${o.type || 'text'}"${o.auto ? ` autocomplete="${o.auto}"` : ''}${o.mode ? ` inputmode="${o.mode}"` : ''}${o.req ? ' required' : ''}${o.ph ? ` placeholder="${o.ph}"` : ''}>`}</label>`;
  const you = F('name', 'Your name', { req: true, auto: 'name' }) + F('email', 'Email', { req: true, type: 'email', auto: 'email' }) + F('phone', 'Phone', { type: 'tel', auto: 'tel', mode: 'tel' });
  const FORMS = {
    trade: { title: 'Value your trade', lede: 'Tell the team about the car you would trade in; they reply with a value.',
      fields: `<div class="ask__row">${F('t_year', 'Year', { mode: 'numeric', req: true })}${F('t_miles', 'Mileage', { mode: 'numeric', req: true })}</div><div class="ask__row">${F('t_make', 'Make', { req: true })}${F('t_model', 'Model', { req: true })}</div>${F('t_vin', 'VIN, if you have it')}${you}` },
    finance: { title: 'Apply for financing', lede: 'Start an application for this car; the team follows up with the full form.',
      fields: `${you}${F('zip', 'ZIP code', { mode: 'numeric', auto: 'postal-code' })}${F('down', 'Down payment you have in mind', { mode: 'numeric' })}` },
    testdrive: { title: 'Schedule a test drive', lede: 'Say when suits you; the team confirms a time.',
      fields: `${you}${F('when', 'When suits you', { ph: 'e.g. Saturday morning' })}${F('note', 'Anything else', { area: true })}` }
  };
  const fwrap = document.createElement('div');
  fwrap.innerHTML = Object.entries(FORMS).map(([k, f]) => `
<aside class="ask ask--panel ask--form" id="${k}-panel" role="dialog" aria-modal="true" aria-labelledby="${k}-title" hidden data-lenis-prevent data-placeholder="form not connected">
  <div class="ask__head"><h2 id="${k}-title">${f.title}</h2><button class="ask__close" type="button" data-panel-close aria-label="Close">${X}</button></div>
  <p class="ask__car ask__car--fixed" data-car-pin></p>
  <p class="ask__lede">${f.lede}</p>
  <form class="ask__form" novalidate data-form="${k}">${f.fields}
    <div class="share__foot"><p class="share__req">* Required</p><button class="ask__send" type="submit"><span>Send</span>${ARROW}</button></div>
    <p class="ask__note" data-note aria-live="polite"></p>
  </form>
</aside>`).join('');
  document.body.append(...fwrap.children);

  const veil = $('.ask-veil--panel');
  const panels = { text: $('#text-panel'), share: $('#share-panel'), trade: $('#trade-panel'), finance: $('#finance-panel'), testdrive: $('#testdrive-panel') };
  Object.keys(FORMS).forEach(k => {
    const form = $(`[data-form="${k}"]`);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const note = $('[data-note]', form);
      const bad = $$('[required]', form).filter(x => !x.value.trim() || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value.trim())));
      $$('label', form).forEach(l => l.classList.remove('is-bad'));
      bad.forEach(x => x.closest('label').classList.add('is-bad'));
      if (bad.length) { note.textContent = 'Please fill in the fields marked with an asterisk.'; bad[0].focus(); return; }
      note.textContent = NOT_SENT;
    });
  });
  let current = null, opener = null, car = null, pushed = false, hideT;

  /* ---------- open and close ---------- */
  function fill(name, url) {
    car = { name, url };
    panels.text.querySelector('[data-car-line]').textContent = `Receive this ${name} on your phone, with its details and photographs.`;
    panels.share.querySelector('[data-car-line]').textContent = name;
    $$('[data-car-pin]').forEach(p => { p.textContent = name; });
    const msg = panels.share.querySelector('textarea[name="message"]');
    if (!msg.dataset.touched) msg.value = `Thought you'd like this: ${name} — ${url}`;
    $$('[data-note]').forEach(n => { n.textContent = ''; });
    $('[data-copy-label]').textContent = 'Copy link';
    $('[data-native]').hidden = !navigator.share;
  }
  function show(kind, from, push = true) {
    const p = panels[kind]; if (!p) return;
    if (current && current !== kind) hide(false, false);
    clearTimeout(hideT);
    current = kind; opener = from || document.activeElement;
    p.hidden = false; veil.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { p.classList.add('is-open'); veil.classList.add('is-open'); root.classList.add('panel-open'); }));
    if (window.ztLenis) window.ztLenis.stop();
    if (push) {   // the panel is a place in the history: Back closes it
      const u = new URL(location.href); u.searchParams.set('form', kind);
      history.pushState({ ztForm: kind }, '', u); pushed = true;
    }
    setTimeout(() => { const f = kind === 'text' ? $('input[name="phone"]', p) : kind === 'share' ? $('[data-copy]', p) : $('input', p); f && f.focus({ preventScroll: true }); }, 350);
  }
  function hide(back = true, viaHistory = false) {
    if (!current) return;
    const p = panels[current];
    p.classList.remove('is-open'); veil.classList.remove('is-open'); root.classList.remove('panel-open');
    hideT = setTimeout(() => { p.hidden = true; veil.hidden = true; }, 650);
    if (window.ztLenis) window.ztLenis.start();
    current = null;
    if (!viaHistory) {
      if (pushed && history.state && history.state.ztForm) { pushed = false; history.back(); }
      else { const u = new URL(location.href); if (u.searchParams.has('form')) { u.searchParams.delete('form'); history.replaceState(history.state, '', u); } }
    }
    if (back && opener && opener.focus) opener.focus({ preventScroll: true });
  }
  addEventListener('popstate', () => {
    const f = new URL(location.href).searchParams.get('form');
    if (!f && current) { pushed = false; hide(true, true); }
    else if (f && panels[f] && current !== f && car) show(f, opener, false);
  });
  document.addEventListener('click', e => { if (e.target.closest('[data-panel-close]')) hide(); });
  document.addEventListener('keydown', e => {
    if (!current) return;
    const p = panels[current];
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(); return; }
    if (e.key === 'Tab') {   // the focus stays inside the panel
      const f = $$('a[href], button, input, textarea', p).filter(x => !x.disabled && !x.hidden && x.offsetParent && x.type !== 'hidden');
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }, true);

  /* ---------- Text to phone: a live US mask, ten digits ---------- */
  const phone = $('input[name="phone"]', panels.text);
  const digits = v => { let d = v.replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); return d.slice(0, 10); };
  const mask = d => (d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d.length ? `(${d}` : '');
  phone.addEventListener('input', () => { const d = digits(phone.value); phone.value = mask(d); phone.closest('label').classList.remove('is-bad'); });
  $('[data-form="text"]').addEventListener('submit', e => {
    e.preventDefault();
    const note = $('[data-note]', e.currentTarget), d = digits(phone.value);
    if (d.length !== 10) { phone.closest('label').classList.add('is-bad'); note.textContent = 'Please enter a 10-digit US mobile number.'; phone.focus(); return; }
    note.textContent = NOT_SENT;
  });

  /* ---------- Share: copy, the device's sheet, the email form ---------- */
  const live = $('[data-share-live]'), copyLabel = $('[data-copy-label]');
  $('[data-copy]').addEventListener('click', async () => {
    if (!car) return;
    let ok = false;
    try { await navigator.clipboard.writeText(car.url); ok = true; } catch (e) {
      // older browsers: a selected field and the copy command
      const t = Object.assign(document.createElement('textarea'), { value: car.url }); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.append(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } t.remove();
    }
    copyLabel.textContent = ok ? 'Link copied' : 'Copy failed, select the address bar';
    live.textContent = ok ? 'Link copied.' : 'The link could not be copied.';
    clearTimeout(copyLabel._t); copyLabel._t = setTimeout(() => { copyLabel.textContent = 'Copy link'; }, 2400);
  });
  $('[data-native]').addEventListener('click', async () => { if (!car) return; try { await navigator.share({ title: car.name, url: car.url }); } catch (e) { /* closed */ } });
  const shareForm = $('[data-form="share"]');
  $('textarea[name="message"]', shareForm).addEventListener('input', e => { e.target.dataset.touched = '1'; });
  shareForm.addEventListener('submit', e => {
    e.preventDefault();
    const note = $('[data-note]', shareForm);
    const bad = $$('[required]', shareForm).filter(x => !/^\S+@\S+\.\S+$/.test(x.value.trim()));
    $$('label', shareForm).forEach(l => l.classList.remove('is-bad'));
    bad.forEach(x => x.closest('label').classList.add('is-bad'));
    if (bad.length) { note.textContent = 'Please enter both email addresses.'; bad[0].focus(); return; }
    note.textContent = NOT_SENT;
  });

  // every card's Share and Text discs (the Collection card, on any page) open these panels for that card's car; the sms: link
  // stays in the markup for a page without script
  document.addEventListener('click', e => {
    const t = e.target.closest('.lot__tools [data-tool="share"], .lot__tools [data-tool="text"]'); if (!t) return;
    const box = t.closest('.lot__tools'); e.preventDefault(); e.stopImmediatePropagation();
    fill(box.dataset.name, new URL(box.dataset.url, location.href).href); show(t.dataset.tool === 'share' ? 'share' : 'text', t);
  }, true);

  window.ZTPanels = {
    open(kind, c, from) { fill(c.name, c.url); show(kind, from); },
    close: () => hide()
  };
  // a link that arrives with ?form= opens its panel once the page has said which car it is (ZTPanels.ready)
  window.ZTPanels.ready = c => { const f = new URL(location.href).searchParams.get('form'); if (f && panels[f]) { fill(c.name, c.url); show(f, null, false); } };
})();
