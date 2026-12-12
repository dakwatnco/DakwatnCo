/* Dakwat Space — lightweight enhancement script.
   Adds scroll-reveal to existing cards/sections without requiring any
   changes to each page's HTML. Safe no-op if elements aren't found. */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var targets = document.querySelectorAll(
    '.order-config-card, .service-card'
  );

  if (!targets.length) return;

  targets.forEach(function (el) {
    el.classList.add('gfx-reveal');
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) {
      el.classList.add('gfx-in');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('gfx-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();
