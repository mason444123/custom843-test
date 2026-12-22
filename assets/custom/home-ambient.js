/* Winterfall by baguviix (MIT); small ambient dots for the home page. */
(function () {
  'use strict';
  if (!window.Winterfall) return;

  window.Winterfall.create({
    preset: 'gentle',
    particleCount: 48,
    speed: 0.55,
    minSize: 1,
    maxSize: 2.4,
    color: '#ffe1d8',
    wind: 0.06,
    gusts: false,
    interactive: false,
    burst: false,
    controls: false,
    autoScale: true,
    respectReducedMotion: true,
    zIndex: 9000,
    shape: 'dot',
    customDesigns: {
      dot: function (ctx, arm) {
        ctx.moveTo(0, 0);
        ctx.lineTo(0, arm * 0.015);
      }
    }
  });

  const canvas = document.querySelector('.snowfall-canvas');
  if (canvas) {
    canvas.classList.add('home-ambient');
    canvas.style.opacity = '0.72';
  }
}());
