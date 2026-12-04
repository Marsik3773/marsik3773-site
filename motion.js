'use strict';
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if(entry.isIntersecting) {
   entry.target.classList.add('on');
   observer.unobserve(entry.target);
  }
 }, {threshold:.08});
 for (const item of document.querySelectorAll('[data-reveal]')) {
  if(item.getBoundingClientRect().top > innerHeight + 20) {
   item.classList.add('reveal');
   observer.observe(item);
  }
 }
}
