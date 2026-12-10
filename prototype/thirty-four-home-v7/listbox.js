/* ZT · dropdowns and listboxes for inventory.html, vehicle.html and vehicle-concept.html (10 Dec 2026).
   Replaces every native <select> list on these pages: the OS list set its options flush against its own edge, in the
   system font and the system blue (Alex: "nikogda text ne dolzhen prilipatj"). One construction for all of them:
   a straight key (the trigger) opens an ink panel under it; the panel holds one or two WAI-ARIA listboxes.
   Keys: Arrow Up/Down, Home/End, type-ahead, Enter or Space to choose, Escape to close; focus returns to the key.
   Outside click or focus leaving closes it. One panel is open at a time.
     ZTPop.pop(trigger, panel, opts)      the open/close behaviour of a key and its panel
     ZTPop.listbox(ul, opts)              keyboard and pointer behaviour of one role="listbox" (aria-activedescendant)
     ZTPop.enhance(select, opts)          turns a native <select> into key + panel + listbox; the select stays in the
                                          form (hidden) so its value is still submitted, and is what a page without
                                          script shows */
(g => {
  let open = null, uid = 0;
  const CHEV = '<svg class="dd__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5 12 15.5 18 9.5"/></svg>';
  const TICK = '<svg class="opt__tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- a key and its panel ---------- */
  function pop(trigger, panel, o = {}) {
    if (!panel.id) panel.id = 'pop-' + (++uid);
    const box = trigger.closest('[data-dd]') || trigger.parentElement;
    const api = { trigger, panel, box, isOpen: false, show, hide, toggle: () => (api.isOpen ? hide() : show()) };
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', panel.id);
    panel.hidden = true;
    function place() {
      // the panel opens under its key and never leaves the window: it turns to the key's right edge when the left one would overflow
      box.classList.remove('is-end');
      if (getComputedStyle(panel).position !== 'absolute') return;
      const r = panel.getBoundingClientRect();
      if (r.right > document.documentElement.clientWidth - 16) box.classList.add('is-end');
    }
    function show(focus = true) {
      if (open && open !== api) open.hide(false);
      open = api; api.isOpen = true;
      panel.hidden = false; box.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      o.onOpen && o.onOpen();
      place();
      if (focus) { const lb = panel.querySelector('[role="listbox"]'); (lb || panel).focus({ preventScroll: true }); }
    }
    function hide(back = true) {
      if (!api.isOpen) return;
      api.isOpen = false; if (open === api) open = null;
      panel.hidden = true; box.classList.remove('is-open', 'is-end');
      trigger.setAttribute('aria-expanded', 'false');
      o.onClose && o.onClose();
      if (back) trigger.focus({ preventScroll: true });
    }
    // opened by a pointer, the keyboard's frame on the first option stays undrawn until a key is pressed in the list
    trigger.addEventListener('click', e => { e.preventDefault(); panel.toggleAttribute('data-pointer', e.detail > 0); api.toggle(); });
    panel.addEventListener('keydown', e => { if (e.key !== 'Tab') panel.removeAttribute('data-pointer'); }, true);
    trigger.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(); } });
    panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(true); } });
    return api;
  }
  // outside: a press or a focus anywhere else closes the open panel (without taking the focus back)
  const outside = e => { if (open && !open.panel.contains(e.target) && !open.trigger.contains(e.target)) open.hide(false); };
  document.addEventListener('pointerdown', outside, true);
  document.addEventListener('focusin', outside);
  addEventListener('resize', () => { if (open && getComputedStyle(open.panel).position === 'absolute') open.hide(false); });

  /* ---------- one listbox ---------- */
  function listbox(ul, o = {}) {
    if (!ul.id) ul.id = 'lb-' + (++uid);
    ul.setAttribute('role', 'listbox'); ul.tabIndex = 0;
    if (o.multi) ul.setAttribute('aria-multiselectable', 'true');
    let typed = '', typedT;
    const opts = () => [...ul.querySelectorAll('[role="option"]')];
    const usable = () => opts().filter(x => x.getAttribute('aria-disabled') !== 'true');
    const current = () => ul.querySelector('[role="option"].is-active');
    function setActive(x, scroll = true) {
      opts().forEach(y => y.classList.toggle('is-active', y === x));
      if (x) { ul.setAttribute('aria-activedescendant', x.id); if (scroll) x.scrollIntoView({ block: 'nearest' }); }
      else ul.removeAttribute('aria-activedescendant');
    }
    function pick(x) { if (x && x.getAttribute('aria-disabled') !== 'true') o.onPick && o.onPick(x.dataset.value, x); }
    ul.addEventListener('focus', () => {
      const a = current();
      if (a && a.getAttribute('aria-disabled') !== 'true') return;
      setActive(usable().find(x => x.getAttribute('aria-selected') === 'true') || usable()[0]);
    });
    ul.addEventListener('keydown', e => {
      const list = usable(); let i = list.indexOf(current());
      if (e.key === 'ArrowDown') i = Math.min(list.length - 1, i + 1);
      else if (e.key === 'ArrowUp') i = Math.max(0, i - 1);
      else if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = list.length - 1;
      else if (e.key === 'PageDown') i = Math.min(list.length - 1, i + 8);
      else if (e.key === 'PageUp') i = Math.max(0, i - 8);
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(list[i]); return; }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        // type-ahead: the letters typed within 600 ms find the next option that starts with them
        typed += e.key.toLowerCase(); clearTimeout(typedT); typedT = setTimeout(() => { typed = ''; }, 600);
        const from = typed.length === 1 ? i + 1 : Math.max(0, i), ring = [...list.slice(from), ...list.slice(0, from)];
        const hit = ring.find(x => (x.dataset.label || x.textContent).trim().toLowerCase().startsWith(typed));
        if (hit) setActive(hit);
        return;
      } else return;
      e.preventDefault(); setActive(list[i]);
    });
    ul.addEventListener('click', e => { const x = e.target.closest('[role="option"]'); if (!x || !ul.contains(x)) return; setActive(x, false); pick(x); });
    ul.addEventListener('pointermove', e => { const x = e.target.closest('[role="option"]'); if (x && x.getAttribute('aria-disabled') !== 'true' && !x.classList.contains('is-active')) setActive(x, false); });
    return {
      el: ul, setActive,
      // after the options are rewritten (counts change as filters change), the keyboard stays on the same value
      keep(value) { const x = opts().find(y => y.dataset.value === value); setActive(x || null, false); },
      activeValue: () => { const a = current(); return a ? a.dataset.value : null; }
    };
  }

  // one option: a tick that only the chosen ones show (a second carrier beside the weight), the words, a count at the right
  function option(id, value, label, { selected = false, disabled = false, count = null, note = '' } = {}) {
    return `<li role="option" id="${esc(id)}" data-value="${esc(value)}" data-label="${esc(label)}" aria-selected="${selected}"${disabled ? ' aria-disabled="true"' : ''}>${TICK}<span class="opt__label">${esc(label)}${note ? `<span class="opt__note">${esc(note)}</span>` : ''}</span>${count == null ? '' : `<span class="opt__n">${count}</span>`}</li>`;
  }

  /* ---------- a native <select>, enhanced ---------- */
  function enhance(select, o = {}) {
    if (!select || select.dataset.enhanced) return null;
    select.dataset.enhanced = '1';
    const id = 'sel-' + (++uid);
    const wrap = document.createElement('div');
    wrap.className = 'dd dd--select' + (o.className ? ' ' + o.className : '');
    wrap.setAttribute('data-dd', '');
    const label = select.closest('label') && select.closest('label').querySelector('span');
    if (label && !label.id) label.id = id + '-label';
    wrap.innerHTML = `<button class="dd__key" type="button" id="${id}-key" aria-haspopup="listbox"${label ? ` aria-labelledby="${label.id} ${id}-key"` : ''}><span class="dd__value"></span>${CHEV}</button><div class="dd__pop dd__pop--single" id="${id}-pop"><div class="dd__scroll"><ul class="dd__list"${label ? ` aria-labelledby="${label.id}"` : ` aria-label="${esc(o.label || select.name)}"`}></ul></div></div>`;
    select.before(wrap);
    select.classList.add('dd__native'); select.tabIndex = -1; select.setAttribute('aria-hidden', 'true');
    const key = wrap.querySelector('.dd__key'), val = wrap.querySelector('.dd__value'), ul = wrap.querySelector('.dd__list');
    const draw = () => {
      let html = '', n = 0;
      [...select.children].forEach(ch => {
        const one = op => option(`${id}-o${n++}`, op.value, op.textContent.trim(), { selected: op.selected, disabled: op.disabled });
        if (ch.tagName === 'OPTGROUP') html += `<li class="opt__group" role="presentation">${esc(ch.label)}</li>` + [...ch.children].map(one).join('');
        else html += one(ch);
      });
      ul.innerHTML = html;
      const sel = select.options[select.selectedIndex];
      val.textContent = sel ? sel.textContent.trim() : '';
      wrap.classList.toggle('is-empty', !select.value);
    };
    draw();
    const p = pop(key, wrap.querySelector('.dd__pop'), { onOpen: () => { lb.keep(select.value); fade(ul.parentElement); } });
    const lb = listbox(ul, {
      onPick(v) {
        if (select.value !== v) { select.value = v; select.dispatchEvent(new Event('change', { bubbles: true })); }
        draw(); p.hide(true);
      }
    });
    // a value set by script (a page prefilling the form) redraws the key
    select.addEventListener('change', draw);
    return { wrap, key, redraw: draw, pop: p, listbox: lb };
  }

  // a long list scrolls inside its panel with no scrollbar drawn; a soft fade at the edge that has more says so
  function fade(sc) {
    if (!sc) return;
    const upd = () => { sc.classList.toggle('is-more-below', sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2); sc.classList.toggle('is-more-above', sc.scrollTop > 2); };
    if (!sc._fade) { sc._fade = true; sc.addEventListener('scroll', upd, { passive: true }); }
    requestAnimationFrame(upd);
  }

  g.ZTPop = { pop, listbox, option, enhance, fade, CHEV, TICK, esc, close: () => open && open.hide(false), get open() { return open; } };
})(window);
