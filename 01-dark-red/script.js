(() => {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky header
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Burger menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    nav.classList.toggle('is-open');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
  }));

  // Phone mask (+7 (___) ___-__-__)
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => {
    input.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.startsWith('8')) v = '7' + v.slice(1);
      if (!v.startsWith('7')) v = '7' + v;
      v = v.slice(0, 11);
      let out = '+7';
      if (v.length > 1) out += ' (' + v.slice(1, 4);
      if (v.length >= 4) out += ') ' + v.slice(4, 7);
      if (v.length >= 7) out += '-' + v.slice(7, 9);
      if (v.length >= 9) out += '-' + v.slice(9, 11);
      e.target.value = out;
    });
    input.addEventListener('focus', e => {
      if (!e.target.value) e.target.value = '+7 ';
    });
  });

  // Form submit (no backend — open WhatsApp with prefilled message)
  const form = document.getElementById('leadForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const phone = data.get('phone')?.toString().trim();
    if (!name || !phone) {
      alert('Пожалуйста, укажите имя и телефон.');
      return;
    }
    const lines = [
      `Здравствуйте! Заявка с сайта АНТ OMODA.`,
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      data.get('topic') ? `Интересует: ${data.get('topic')}` : '',
      data.get('time') ? `Удобное время: ${data.get('time')}` : '',
      data.get('comment') ? `Комментарий: ${data.get('comment')}` : ''
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/73852230030?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank');

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Заявка отправлена ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      form.reset();
    }, 2500);
  });

  // Reveal on scroll
  const revealTargets = document.querySelectorAll('.card-adv, .card-srv, .step, .review, .contact-card, .price-row:not(.price-row--head), .hero__card');
  revealTargets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => io.observe(el));

  // Smooth scroll offset for sticky header
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href.length <= 1) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
