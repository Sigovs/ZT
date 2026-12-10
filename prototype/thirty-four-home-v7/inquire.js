/* v6, 1 Dec 2026 — Inquire: a panel slides in from the right with a short form (Alex).
   PLACEHOLDER: the form is not connected; on send it says so plainly. */
(() => {
  const panel = document.getElementById('inquire'), veil = document.querySelector('.ask-veil');
  if (!panel) return;
  const form = panel.querySelector('[data-ask-form]'), note = panel.querySelector('[data-ask-note]');
  let opener = null, t;
  const open = from => {
    opener = from || document.activeElement;
    clearTimeout(t);
    panel.hidden = false; veil.hidden = false;
    // 10 Dec 2026: the listing and vehicle pages prefill the form from the key that opened it (vdp.js, srp.js); the homepage ignores it
    document.dispatchEvent(new CustomEvent('zt:inquire', { detail: { opener } }));
    requestAnimationFrame(() => requestAnimationFrame(() => { document.documentElement.classList.add('ask-open'); }));
    if (window.ztLenis) window.ztLenis.stop();
    setTimeout(() => { const f = panel.querySelector('input'); if (f) f.focus({ preventScroll: true }); }, 350);
  };
  const close = () => {
    document.documentElement.classList.remove('ask-open');
    if (window.ztLenis) window.ztLenis.start();
    t = setTimeout(() => { panel.hidden = true; veil.hidden = true; }, 650);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-open="inquire"]');
    if (a) { e.preventDefault(); open(a); return; }
    if (e.target.closest('[data-ask-close]')) close();
  });
  document.addEventListener('keydown', e => {
    if (!document.documentElement.classList.contains('ask-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {   // keep the focus inside the panel
      const f = [...panel.querySelectorAll('a[href], button, input, select, textarea')].filter(x => !x.disabled && x.offsetParent);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].filter(x => !x.value.trim() || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value)));
    form.querySelectorAll('label').forEach(l => l.classList.remove('is-bad'));
    bad.forEach(x => x.closest('label').classList.add('is-bad'));
    if (bad.length) { note.textContent = 'Please fill in your name and a valid email.'; bad[0].focus(); return; }
    note.textContent = 'Prototype: this form is not connected yet, nothing was sent.';
  });
})();
