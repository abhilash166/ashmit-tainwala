(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menu
  const menu = $('#menu'), openB = $('#menuBtn'), closeB = $('#menuClose');
  const setMenu = (open) => {
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('open')); }
    else { menu.classList.remove('open'); setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 700); }
    openB.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeB.focus(); else openB.focus();
  };
  openB?.addEventListener('click', () => setMenu(true));
  closeB?.addEventListener('click', () => setMenu(false));
  $$('.menu__list a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });

  // Nav switches to dark over dark sections
  const nav = $('#nav');
  const darks = $$('.night, .foot');
  const checkNav = () => {
    const y = nav.getBoundingClientRect().bottom - 28;
    nav.classList.toggle('on-night', darks.some(d => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
  };
  addEventListener('scroll', checkNav, { passive: true }); checkNav();

  // Reveal on scroll (content stays visible without JS)
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // Five threads
  const threads = [
    ['01 / Education', 'MB Learning', 'Founded in November 2022 across India and the UAE to design learning journeys that happen beyond the classroom — for students and for the educators who lead them.'],
    ['02 / Community', 'Vibhaag Foundation', 'Started in August 2020 during COVID-19 to bring health and hygiene support to seniors and young people — and taken to the United Nations in 2024.'],
    ['03 / Sustainability', 'Payal Packaging Industries', 'Three months on the family factory floor to remove plastic lamination from boxes, without losing the premium finish clients expected.'],
    ['04 / Enterprise', 'Family ventures & internships', 'Adhvik Luxe gifting and Adhvik Events, plus internships at DSL Virtue Mall and Darpan Mangatrai Jewellers — learning how businesses actually run.'],
    ['05 / Academics', 'NUS, Mahindra University, Cornell', 'An MSc in Venture Creation at NUS, a BBA in business analytics at Mahindra University, and immersion programmes at Cornell and NUS.'],
  ];
  const nodes = $$('.circuit .node'), traces = $$('.circuit .trace');
  const pick = (n) => {
    nodes.forEach(g => g.classList.toggle('active', +g.dataset.n === n));
    traces.forEach(t => t.classList.toggle('live', +t.dataset.t === n));
    const [num, title, text] = threads[n];
    $('#tpNum').textContent = num; $('#tpTitle').textContent = title; $('#tpText').textContent = text;
  };
  nodes.forEach(g => {
    g.addEventListener('click', () => pick(+g.dataset.n));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+g.dataset.n); } });
  });
  if (nodes.length) pick(0);
})();
