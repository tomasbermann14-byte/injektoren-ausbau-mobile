/* Jednoduchý lightbox galerie (Esc, šipky, swipe). */
(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('.gal-link'));
  if (!links.length) return;
  var idx = 0, lastFocus = null;

  var lb = document.createElement('div');
  lb.className = 'lb'; lb.hidden = true;
  lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Vergrößertes Foto');
  lb.innerHTML = '<button type="button" class="lb-btn lb-close" aria-label="Schließen (Esc)">×</button>'
    + '<button type="button" class="lb-btn lb-prev" aria-label="Vorheriges Foto">‹</button>'
    + '<figure class="lb-fig"><img class="lb-img" alt=""><figcaption class="lb-cap"><span class="lb-text"></span><span class="lb-count"></span></figcaption></figure>'
    + '<button type="button" class="lb-btn lb-next" aria-label="Nächstes Foto">›</button>';
  document.body.appendChild(lb);
  var img = lb.querySelector('.lb-img'), text = lb.querySelector('.lb-text'), count = lb.querySelector('.lb-count');
  var bClose = lb.querySelector('.lb-close'), bPrev = lb.querySelector('.lb-prev'), bNext = lb.querySelector('.lb-next');

  function show(i) {
    idx = (i + links.length) % links.length;
    var a = links[idx], t = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = t ? t.alt : '';
    if (a.dataset.w) { img.width = a.dataset.w; img.height = a.dataset.h; }
    text.textContent = a.dataset.caption || '';
    count.textContent = (idx + 1) + ' / ' + links.length;
    // přednačtení sousední fotky
    var n = links[(idx + 1) % links.length]; if (n) { var p = new Image(); p.src = n.getAttribute('href'); }
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i); lb.hidden = false; document.body.classList.add('lb-open'); bClose.focus();
  }
  function close() {
    lb.hidden = true; document.body.classList.remove('lb-open'); img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
  });
  bClose.addEventListener('click', close);
  bPrev.addEventListener('click', function () { show(idx - 1); });
  bNext.addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
    else if (e.key === 'Tab') { // focus jen v lightboxu
      var f = [bClose, bPrev, bNext], k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  var x0 = null, y0 = null;
  lb.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
    x0 = y0 = null;
  }, { passive: true });
})();
