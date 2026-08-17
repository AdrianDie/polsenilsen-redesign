// Pølsenilsen — redesign interactions

(function header() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

(function drawer() {
  const openBtn = document.getElementById('openDrawer');
  const closeBtn = document.getElementById('closeDrawer');
  const drawer = document.getElementById('mobileDrawer');
  const scrim = document.getElementById('scrim');
  if (!openBtn || !drawer) return;

  function open() {
    drawer.classList.add('open');
    scrim.classList.add('open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    drawer.classList.remove('open');
    scrim.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  scrim.addEventListener('click', close);
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();

(function marquee() {
  const track = document.getElementById('stripTrack');
  if (!track) return;
  const items = ['Kebab', 'Burger', 'Pølse', 'Fish & Chips', 'Familiedrevet', 'Torget, Sandefjord'];
  const build = () => items.map((t) => `<span>${t}</span><span class="dot">•</span>`).join('');
  track.innerHTML = build() + build();
})();

(function openStatus() {
  const textEl = document.getElementById('openText');
  const badgeEl = document.getElementById('openBadge');
  if (!textEl || !badgeEl) return;

  // Mon–Thu & Sun: 11:00–23:00. Fri–Sat: 10:00–03:30 (past midnight).
  const schedule = {
    0: { open: 11 * 60, close: 23 * 60 },
    1: { open: 11 * 60, close: 23 * 60 },
    2: { open: 11 * 60, close: 23 * 60 },
    3: { open: 11 * 60, close: 23 * 60 },
    4: { open: 11 * 60, close: 23 * 60 },
    5: { open: 10 * 60, close: 27 * 60 + 30 },
    6: { open: 10 * 60, close: 27 * 60 + 30 },
  };

  function isOpenNow(date) {
    const day = date.getDay();
    const minutes = date.getHours() * 60 + date.getMinutes();
    const today = schedule[day];
    if (minutes >= today.open && minutes < Math.min(today.close, 24 * 60)) return true;
    const yesterday = schedule[(day + 6) % 7];
    if (yesterday.close > 24 * 60) {
      const spillover = yesterday.close - 24 * 60;
      if (minutes < spillover) return true;
    }
    return false;
  }

  const open = isOpenNow(new Date());
  badgeEl.classList.toggle('closed', !open);
  textEl.textContent = open ? 'Åpent nå' : 'Stengt nå';
})();

(function highlightToday() {
  const rows = document.querySelectorAll('.hours-row[data-days]');
  if (!rows.length) return;
  const today = String(new Date().getDay());
  rows.forEach((row) => {
    const days = row.getAttribute('data-days').split(',');
    if (days.includes(today)) row.classList.add('today');
  });
})();

(function reveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => io.observe(el));
})();

(function year() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();
