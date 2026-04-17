(() => {
  'use strict';

  // ===== Mobile nav =====
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // ===== Scroll reveal =====
  const revealSelectors = [
    '.section-head',
    '.problem-card',
    '.service-card',
    '.process-step',
    '.team-card',
    '.review-card',
    '.price-card',
    '.contact-card',
    '.cta-container > *',
    '.hero-content',
    '.hero-visual'
  ];
  const revealEls = document.querySelectorAll(revealSelectors.join(','));
  revealEls.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // ===== Phone mask =====
  const phoneInput = document.querySelector('input[name="phone"]');
  if (phoneInput) {
    phoneInput.addEventListener('input', e => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
      let formatted = '';
      if (digits.length) {
        const d = digits.startsWith('8') ? '7' + digits.slice(1) : digits;
        formatted = '+7';
        if (d.length > 1) formatted += ' (' + d.slice(1, 4);
        if (d.length >= 5) formatted += ') ' + d.slice(4, 7);
        if (d.length >= 8) formatted += '-' + d.slice(7, 9);
        if (d.length >= 10) formatted += '-' + d.slice(9, 11);
      }
      e.target.value = formatted;
    });
  }

  // ===== Form submission =====
  const form = document.getElementById('ctaForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const city = (data.get('city') || 'Алматы').toString();

      if (!name || phone.replace(/\D/g, '').length < 11) {
        form.querySelector('input[name="name"]').focus();
        return;
      }

      const waNumber = city === 'Астана' ? '77055624205' : '77055115884';
      const msg = `Здравствуйте! Хочу записаться на приём.%0AИмя: ${encodeURIComponent(name)}%0AТелефон: ${encodeURIComponent(phone)}%0AГород: ${encodeURIComponent(city)}`;
      const waUrl = `https://wa.me/${waNumber}?text=${msg}`;

      const success = form.querySelector('.form-success');
      if (success) success.hidden = false;

      setTimeout(() => window.open(waUrl, '_blank', 'noopener'), 400);
    });
  }

  // ===== Header shadow on scroll =====
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 2px 18px rgba(0,0,0,0.06)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
