/* A&A Cinematic Studios — progressive polish only. The page is complete without this file. */
(function () {
  'use strict';

  // Current year in the footer
  var year = document.querySelector('.js-year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Header: transparent at the top, solid once the page scrolls
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Hero timecode: runs at 24 fps while the hero is on screen (decorative, aria-hidden)
  var tc = document.querySelector('.js-timecode');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!tc || reduce.matches) return;

  var start = performance.now();
  var visible = true;
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };

  var tick = function (now) {
    if (visible) {
      var frames = Math.floor((now - start) / (1000 / 24));
      var f = frames % 24;
      var s = Math.floor(frames / 24);
      tc.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(f);
    }
    if (!reduce.matches) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(tc.closest('.hero') || tc);
  }
})();
