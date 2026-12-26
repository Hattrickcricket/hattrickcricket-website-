// Phones and tablets: hide the top header while scrolling down, bring it back when scrolling up.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var lastY = window.scrollY, ticking = false;
  function update() {
    var y = window.scrollY;
    if (window.innerWidth > 899 || y < 80 || document.body.classList.contains('nav-open')) header.classList.remove('is-hidden');
    else if (y > lastY + 4) header.classList.add('is-hidden');
    else if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
})();
