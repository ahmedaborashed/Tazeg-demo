// Design-only demo: switches the two views, nothing talks to a server.
(function () {
  var buttons = document.querySelectorAll('.seg-btn');
  var views = document.querySelectorAll('.view');

  function show(name, scroll) {
    views.forEach(function (v) { v.classList.toggle('active', v.dataset.viewPanel === name); });
    buttons.forEach(function (b) {
      var on = b.dataset.view === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (scroll) {
      var el = document.querySelector('.showcase-wrap');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.dataset.view, false); });
  });

  document.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').replace('#', '');
      if (id === 'app' || id === 'panel') { e.preventDefault(); show(id, true); }
    });
  });
})();
