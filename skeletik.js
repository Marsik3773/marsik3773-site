(() => {
  const view = document.querySelector('#skeletik');
  if (!view) return;
  const figure = view.closest('.about-figure');
  const poster = figure.querySelector('.figure-poster');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let seen = false;
  let loaded = false;
  let started = false;
  let timer;
  const stop = () => {
    clearTimeout(timer);
    view.removeAttribute('auto-rotate');
  };
  const maybeTurn = () => {
    if (!seen || !loaded || started || reduced.matches) return;
    started = true;
    view.setAttribute('auto-rotate', '');
    timer = setTimeout(stop, 3800);
  };
  const ready = () => {
    loaded = true;
    figure.classList.add('is-ready');
    poster.setAttribute('aria-hidden', 'true');
    maybeTurn();
  };
  view.addEventListener('load', ready, {once:true});
  if (view.loaded) ready();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen = true;
      observer.disconnect();
      maybeTurn();
    }, {threshold:.38});
    observer.observe(figure);
  }
  view.addEventListener('pointerdown', () => { started = true; stop(); });
  view.addEventListener('keydown', () => { started = true; stop(); });
  reduced.addEventListener('change', () => { if (reduced.matches) stop(); });
  view.addEventListener('error', () => {
    stop();
    figure.classList.remove('is-ready');
    poster.removeAttribute('aria-hidden');
  });
})();
