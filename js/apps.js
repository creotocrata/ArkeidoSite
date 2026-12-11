// apps.js — catálogo (filtros), galeria das aplicações (lightbox) e trailer.
(function () {
  // filtros do catálogo
  var bar = document.getElementById('cat-filters'), grid = document.getElementById('app-grid');
  if (bar && grid) bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    bar.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x === b); });
    grid.querySelectorAll('.app-card').forEach(function (c) {
      c.hidden = b.dataset.filter !== 'all' && c.dataset.cat !== b.dataset.filter;
    });
  });

  var lb = document.getElementById('lb'); if (!lb) return;
  var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), vbox = lb.querySelector('.lb-v');
  var list = [], at = 0;
  function lang() { return document.documentElement.lang || 'pt'; }
  function tr(k) { var d = (window.I18N_EXTRA || {})[lang()] || {}; return d[k] || ''; }
  function show(i) {
    at = (i + list.length) % list.length;
    var a = list[at];
    vbox.textContent = ''; img.hidden = false;
    img.src = a.getAttribute('href'); img.alt = tr(a.dataset.cap);
    cap.textContent = tr(a.dataset.cap) + (list.length > 1 ? '  ·  ' + (at + 1) + ' / ' + list.length : '');
    lb.classList.toggle('single', list.length < 2);
  }
  function open(a) {
    // a capa e a galeria são a mesma série de imagens
    var all = Array.prototype.slice.call(document.querySelectorAll('.gallery .g-item'));
    list = all.length ? all : [a];
    var i = list.findIndex(function (x) { return x.getAttribute('href') === a.getAttribute('href'); });
    show(i < 0 ? 0 : i); lb.showModal();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.g-item'); if (a) { e.preventDefault(); open(a); return; }
    var v = e.target.closest('[data-video]');
    if (v) {
      e.preventDefault();
      var l = lang() === 'pt' ? 'pt' : 'en';
      list = []; img.hidden = true; cap.textContent = ''; lb.classList.add('single');
      vbox.innerHTML = '<video controls autoplay playsinline preload="metadata" poster="/media/trailer_' + l + '.jpg">' +
        '<source src="/videos/arkeido_trailer_' + l + '.mp4" type="video/mp4"></video>';
      lb.showModal();
    }
  });
  lb.querySelector('.lb-x').addEventListener('click', function () { lb.close(); });
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(at - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(at + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener('close', function () { vbox.textContent = ''; });   // pára o vídeo
  document.addEventListener('keydown', function (e) {
    if (!lb.open || !list.length) return;
    if (e.key === 'ArrowLeft') show(at - 1); else if (e.key === 'ArrowRight') show(at + 1);
  });
  document.addEventListener('langchange', function () { if (lb.open && list.length) show(at); });
})();
