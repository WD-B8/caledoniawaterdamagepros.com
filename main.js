(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('mnav');
  if (!btn || !nav) return;
  var BP = 900; // same breakpoint as main.css
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > BP) setOpen(false); });
})();
