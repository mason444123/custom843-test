(() => {
  'use strict';
  const story = document.querySelector('[data-ny-story]');
  if (!story) return;
  const rail = story.querySelector('.ny-story__rail');
  const slides = Array.from(rail.querySelectorAll('.ny-story__slide'));
  const dots = Array.from(story.querySelectorAll('.ny-story__dot'));
  const prev = story.querySelector('.ny-story__arrow--prev');
  const next = story.querySelector('.ny-story__arrow--next');
  const count = story.querySelector('.ny-story__count');
  const live = story.querySelector('.ny-story__a11y');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let settleTimer;
  let drag = null;

  function preload(index) {
    [index - 1, index, index + 1].forEach(i => {
      const img = slides[i]?.querySelector('img');
      if (img) img.loading = 'eager';
    });
  }
  function update(index, announce = false) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    preload(current);
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    count.textContent = `${current + 1} / ${slides.length}`;
    if (announce) live.textContent = `Карточка ${current + 1} из ${slides.length}: ${slides[current].dataset.title}`;
  }
  function go(index) {
    const target = Math.max(0, Math.min(slides.length - 1, index));
    update(target, true);
    rail.scrollTo({ left: slides[target].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }
  function nearest() {
    const left = rail.scrollLeft;
    const base = slides[0].offsetLeft;
    return slides.reduce((best, slide, i) => Math.abs(slide.offsetLeft - base - left) < Math.abs(slides[best].offsetLeft - base - left) ? i : best, 0);
  }
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
  rail.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => update(nearest()), 110);
  }, { passive:true });
  rail.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      go(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  // Native touch scrolling preserves vertical page scrolling; mouse gets drag-to-scroll.
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = { x:event.clientX, left:rail.scrollLeft, start:current };
    rail.setPointerCapture(event.pointerId);
    rail.classList.add('is-dragging');
  });
  rail.addEventListener('pointermove', event => {
    if (drag && event.pointerType === 'mouse') rail.scrollLeft = drag.left - (event.clientX - drag.x);
  });
  function endDrag(event) {
    if (!drag || event.pointerType !== 'mouse') return;
    const distance = event.clientX - drag.x;
    const target = Math.abs(distance) > 40 ? drag.start + (distance < 0 ? 1 : -1) : drag.start;
    drag = null;
    rail.classList.remove('is-dragging');
    go(target);
  }
  rail.addEventListener('pointerup', endDrag);
  rail.addEventListener('pointercancel', endDrag);
  window.addEventListener('resize', () => {
    rail.scrollTo({left:slides[current].offsetLeft - slides[0].offsetLeft, behavior:'auto'});
  });
  update(0);
})();
