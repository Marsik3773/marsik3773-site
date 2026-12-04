'use strict';
(() => {
  const box = document.querySelector('[data-carousel]');
  const stage = box.querySelector('.stage');
  const slides = [...box.querySelectorAll('.slide')];
  const dots = [...box.querySelectorAll('[data-go]')];
  const caption = box.querySelector('[data-caption-out]');
  const count = box.querySelector('[data-count]');
  const total = slides.length;
  let active = 0, touch = null, cleanup = 0;
  const two = n => String(n).padStart(2, '0');
  function show(requested, direction) {
    const next = (requested + total) % total;
    if (next === active) return;
    direction ??= next > active ? 1 : -1;
    clearTimeout(cleanup);
    slides.forEach(x => x.classList.remove('was-active'));
    const old = slides[active], current = slides[next];
    current.style.setProperty('--shift', direction > 0 ? '4%' : '-4%');
    old.style.setProperty('--leave', direction > 0 ? '-4%' : '4%');
    void current.offsetWidth;
    old.classList.replace('active', 'was-active');
    old.setAttribute('aria-hidden', 'true');
    current.classList.add('active');
    current.removeAttribute('aria-hidden');
    dots[active].removeAttribute('aria-current');
    dots[next].setAttribute('aria-current', 'true');
    active = next;
    count.textContent = two(next + 1) + ' / ' + two(total);
    caption.textContent = current.dataset.caption;
    cleanup = setTimeout(() => old.classList.remove('was-active'), 650);
  }
  box.querySelector('[data-prev]').addEventListener('click', () => show(active - 1, -1));
  box.querySelector('[data-next]').addEventListener('click', () => show(active + 1, 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  box.addEventListener('keydown', e => {
    const commands = {ArrowLeft:[active - 1,-1], ArrowRight:[active + 1,1], Home:[0,-1], End:[total - 1,1]};
    if (!Object.hasOwn(commands,e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    show(...commands[e.key]);
  });
  stage.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? [e.touches[0].clientX,e.touches[0].clientY] : null; }, {passive:true});
  stage.addEventListener('touchcancel', () => { touch = null; });
  stage.addEventListener('touchend', e => {
    if (!touch || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touch[0], dy = e.changedTouches[0].clientY - touch[1];
    touch = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(active + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, {passive:true});
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) {e.target.classList.add('is-visible'); observer.unobserve(e.target);}
    }), {threshold:.08});
    document.querySelectorAll('[data-reveal]').forEach(x => {if (x.getBoundingClientRect().top > innerHeight + 20) {x.classList.add('reveal-ready');observer.observe(x);}});
  }
})();
