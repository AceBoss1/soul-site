{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Count the hero OG Score up once on load. The final number is already in the HTML.
  const el = document.querySelector('[data-count]');
  if (el && !reduce) {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const fmt = n => Math.round(n).toLocaleString('en-US');
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(end * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // App screens carousel: buttons and arrow keys.
  const car = document.getElementById('car');
  const go = dir => {
    if (!car) return;
    const item = car.querySelector('figure');
    const w = item ? item.getBoundingClientRect().width + 18 : 260;
    car.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' });
  };
  document.getElementById('prev')?.addEventListener('click', () => go(-1));
  document.getElementById('next')?.addEventListener('click', () => go(1));
  car?.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });

  // Waitlist is a placeholder until sign-ups open.
  const wl = document.getElementById('wl'), msg = document.getElementById('wl-msg');
  wl?.addEventListener('click', () => { if (msg) msg.hidden = false; });

  // Three-line menu: opens a list of every section, closes on a pick, Escape or a click outside.
  const mb = document.getElementById('menu-btn'), menu = document.getElementById('menu');
  const setMenu = open => {
    if (!mb || !menu) return;
    menu.hidden = !open;
    mb.setAttribute('aria-expanded', String(open));
    mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mb.querySelector('use')?.setAttribute('href', open ? '#i-x' : '#i-menu');
  };
  mb?.addEventListener('click', e => { e.stopPropagation(); setMenu(menu.hidden); });
  menu?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (menu && !menu.hidden && !menu.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); mb.focus(); }
  });
}
