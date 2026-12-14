(() => {
  const view = document.querySelector('#skeletik');
  if (!view) return;
  const figure = view.closest('.hero-figure');
  const poster = figure.querySelector('.figure-poster');
  const toggle = figure.querySelector('.figure-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let rotate = !reduced.matches;
  const paint = () => {
    view.toggleAttribute('auto-rotate', rotate);
    toggle.setAttribute('aria-pressed', String(rotate));
  };
  const ready = () => {
    figure.classList.add('is-ready');
    poster.setAttribute('aria-hidden', 'true');
    toggle.hidden = false;
    paint();
  };
  view.addEventListener('load', ready, {once:true});
  if (view.loaded) ready();
  toggle.addEventListener('click', () => { rotate = !rotate; paint(); });
  reduced.addEventListener('change', event => { rotate = !event.matches; paint(); });
  // Leave the static poster available if WebGL or the module cannot load.
  view.addEventListener('error', () => {
    figure.classList.remove('is-ready');
    poster.removeAttribute('aria-hidden');
    toggle.hidden = true;
  });
})();
