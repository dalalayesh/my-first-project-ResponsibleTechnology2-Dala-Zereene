/**
 * DMZ — Scroll Reveals, Subtle Parallax, Sticky Nav & Back-to-Top
 */

window.DMZ_ANIMATIONS = (() => {
  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal, .reveal-stagger');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initHeaderAndParallax() {
    const header = document.getElementById('site-header');
    const backToTop = document.getElementById('back-to-top');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxNodes = prefersReduced ? [] : document.querySelectorAll('[data-parallax]');

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 24);
        if (backToTop) backToTop.classList.toggle('is-visible', y > 450);

        parallaxNodes.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const offset = (rect.top - window.innerHeight * 0.5) * -0.05;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
          }
        });
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function init() {
    initScrollReveals();
    initHeaderAndParallax();
  }

  return { init, initScrollReveals };
})();
