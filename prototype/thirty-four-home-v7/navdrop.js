/* ZT homepage v7 · the Inventory dropdown in the main navigation (client, 8 Dec 2026).
   Opens on a click, like Brands; closes on a second click, a click elsewhere, Escape or a choice. */
(() => {
  const drop = document.querySelector('.nav__drop');
  if (!drop) return;
  const btn = drop.querySelector('.nav__droptrigger'), menu = drop.querySelector('.nav__dropmenu');
  let closeT, quiet = false;

  const set = open => {
    clearTimeout(closeT);
    btn.setAttribute('aria-expanded', String(open));
    drop.classList.toggle('is-open', open);
    if (open) {
      menu.hidden = false;
      menu.style.setProperty('--navh', drop.closest('.nav').offsetHeight + 'px');   // the band starts under the bar's own keys
      requestAnimationFrame(() => menu.classList.add('is-shown'));
      const veil = document.querySelector('.mega.is-open') && document.querySelector('.mega-veil');
      if (veil) { quiet = true; veil.click(); quiet = false; }   // Brands' menu steps aside (that click must not close this one)
    } else {
      menu.classList.remove('is-shown');
      closeT = setTimeout(() => { menu.hidden = true; }, 420);
    }
  };
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';

  btn.addEventListener('click', e => {
    e.preventDefault();
    set(!isOpen());
    if (isOpen() && e.detail === 0) { const f = menu.querySelector('a'); f && f.focus({ preventScroll: true }); }
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if (!quiet && isOpen() && !drop.contains(e.target)) set(false); }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); }
  });
  drop.addEventListener('focusout', e => { if (isOpen() && !drop.contains(e.relatedTarget)) set(false); });
})();
