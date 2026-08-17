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
