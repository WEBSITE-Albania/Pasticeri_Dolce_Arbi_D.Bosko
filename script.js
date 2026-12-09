/* Pasticeri Arbi — the pastry illustrations draw themselves in, one after another.
   Without JavaScript (or with reduced motion) they are simply shown. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var doodles = Array.prototype.filter.call(
    document.querySelectorAll('.doodle'),
    function (svg) { return svg.getClientRects().length > 0; }   // visible ones only
  );
  if (!doodles.length) return;

  // draw from the top of the page downwards
  doodles.sort(function (a, b) {
    return a.getBoundingClientRect().top - b.getBoundingClientRect().top;
  });

  var ok = false;
  doodles.forEach(function (svg, i) {
    var path = svg.querySelector('.ink');
    if (!path || typeof path.getTotalLength !== 'function') return;

    // the stroke does not scale with the drawing, so measure the dash in both
    // user units and on-screen pixels and keep the larger value
    var len = path.getTotalLength();
    var m = path.getScreenCTM && path.getScreenCTM();
    var scale = m ? Math.sqrt(m.a * m.a + m.b * m.b) : 1;
    path.style.setProperty('--len', Math.ceil(len * Math.max(scale, 1)) + 4);
    path.style.setProperty('--delay', (0.25 + i * 0.2) + 's');
    ok = true;
  });

  if (ok) document.documentElement.classList.add('js-draw');
})();
