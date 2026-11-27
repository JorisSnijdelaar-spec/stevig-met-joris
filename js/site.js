/* Stevig met Joris: rustig infaden bij scrollen. Zonder JavaScript is alle inhoud gewoon zichtbaar. */
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var els = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (it) {
      if (it.isIntersecting) { it.target.classList.add('in'); io.unobserve(it.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  els.forEach(function (e) { io.observe(e); });
});
