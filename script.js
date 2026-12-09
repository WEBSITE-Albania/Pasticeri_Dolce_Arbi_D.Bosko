/* Pasticeri Arbi — draws the pastry illustration line by line on load.
   Without JavaScript (or with reduced motion) the illustration is simply shown. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg = document.querySelector('.sketch--vitrine');
  if (reduce || !svg) return;

  var paths = svg.querySelectorAll('.ink');
  if (!paths.length || typeof paths[0].getTotalLength !== 'function') return;

  Array.prototype.forEach.call(paths, function (path, i) {
    path.style.setProperty('--len', Math.ceil(path.getTotalLength()) + 2);
    path.style.setProperty('--delay', (0.2 + i * 0.22) + 's');
  });

  svg.classList.add('js-draw');
})();
