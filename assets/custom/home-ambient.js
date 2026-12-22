/* Winterfall by baguviix (MIT); small ambient dots for the home page. */
(function () {
  'use strict';
  if (!window.Winterfall) return;

  window.Winterfall.create({
    preset: 'gentle',
    particleCount: 120,
    speed: 1,
    minSize: 1.8,
    maxSize: 4.5,
    color: '#fff2e8',
    wind: 0.1,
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
        ctx.lineTo(0, arm * 0.16);
      }
    }
  });

  const canvas = document.querySelector('.snowfall-canvas');
  if (canvas) {
    canvas.classList.add('home-ambient');
    canvas.style.opacity = '0.95';
  }
}());
