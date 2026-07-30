document.addEventListener('DOMContentLoaded', function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Scroll reveal ----
  var revealEls = document.querySelectorAll('.reveal');
  if (prefersReduced) {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el, i) {
      el.style.setProperty('--d', (i % 6) * 70 + 'ms');
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  // ---- Count-up numbers (diagram stats) ----
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var counted = new WeakSet();
    var animateCount = function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (prefersReduced) { el.textContent = target; return; }
      var duration = 800;
      var startTime = null;
      function step(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        el.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !counted.has(entry.target)) {
            counted.add(entry.target);
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    }
  }

  // ---- Experience timeline fill (draws as you scroll) ----
  var fill = document.querySelector('.timeline-fill');
  var list = document.querySelector('.rel-list');
  if (fill && list && !prefersReduced) {
    var ticking = false;
    var updateFill = function () {
      var rect = list.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var total = rect.height;
      var visible = Math.min(Math.max(vh * 0.75 - rect.top, 0), total);
      fill.style.height = visible + 'px';
      ticking = false;
    };
    updateFill();
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateFill);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', updateFill);
  } else if (fill) {
    fill.style.height = '100%';
  }
});
