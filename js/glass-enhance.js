/* Dakwat Space — lightweight enhancement script.
   Adds scroll-reveal to existing cards/sections without requiring any
   changes to each page's HTML. Safe no-op if elements aren't found. */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Fade/slide-in on scroll (content sections, cards, media) ---------- */
  var targets = document.querySelectorAll(
    '.order-config-card, .service-card, .title, .section-heading, .video-container, ' +
    '.photo-text, .image-text, .image-text-2, .image-text-home'
  );

  if (targets.length) {
    targets.forEach(function (el) {
      el.classList.add('gfx-reveal');
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('gfx-in');
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry, i) {
            if (entry.isIntersecting) {
              // tiny stagger so neighbouring blocks don't pop in all at once
              setTimeout(function () {
                entry.target.classList.add('gfx-in');
              }, Math.min(i, 6) * 60);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
      );

      targets.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ---------- Subtle parallax drift on big media blocks ---------- */
  if (!reduceMotion) {
    var parallaxEls = document.querySelectorAll('.video-container');
    if (parallaxEls.length) {
      var ticking = false;
      function updateParallax() {
        var vh = window.innerHeight || 800;
        parallaxEls.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          var center = rect.top + rect.height / 2;
          var offset = (center - vh / 2) / vh; // -0.5..0.5 roughly
          var drift = Math.max(-18, Math.min(18, -offset * 24));
          el.style.transform = 'translateY(' + drift + 'px)';
        });
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
      window.addEventListener('resize', updateParallax);
      updateParallax();
    }
  }
})();
