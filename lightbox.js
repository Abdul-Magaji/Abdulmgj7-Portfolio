(function () {
  var imgs = [].slice.call(document.querySelectorAll('.grid3 img'));
  if (!imgs.length || typeof HTMLDialogElement === 'undefined') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Image preview');
  dlg.innerHTML =
    '<button class="lb-close" type="button" aria-label="Close preview">\u2715</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous image">\u2039</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" type="button" aria-label="Next image">\u203A</button>' +
    '<p class="lb-count" aria-live="polite"></p>';
  document.body.appendChild(dlg);

  var big = dlg.querySelector('figure img');
  var cap = dlg.querySelector('figcaption');
  var count = dlg.querySelector('.lb-count');
  var prev = dlg.querySelector('.lb-prev');
  var next = dlg.querySelector('.lb-next');
  var cur = 0;
  var opener = null;

  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    var s = imgs[cur];
    big.src = s.getAttribute('data-full') || s.currentSrc || s.src;
    big.alt = s.alt;
    cap.textContent = s.getAttribute('data-caption') || s.alt;
    count.textContent = (cur + 1) + ' / ' + imgs.length;
  }

  imgs.forEach(function (img, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'thumb';
    b.setAttribute('aria-label', 'Open image ' + (i + 1) + ': ' + img.alt);
    img.parentNode.insertBefore(b, img);
    b.appendChild(img);
    b.addEventListener('click', function () {
      opener = b;
      show(i);
      document.documentElement.style.overflow = 'hidden';
      dlg.showModal();
    });
  });

  if (imgs.length < 2) { prev.hidden = true; next.hidden = true; count.hidden = true; }

  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  prev.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });

  // Clicking the dark area outside the image closes the preview.
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.tagName === 'FIGURE') dlg.close();
  });

  // Arrow keys move between images; Escape is handled by the dialog itself.
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(cur - 1); }
    else if (e.key === 'ArrowRight') { show(cur + 1); }
  });

  // Swipe left or right on touch screens.
  var x0 = null;
  dlg.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) show(dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });

  // Restore scrolling and return focus to the image that was opened.
  dlg.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    big.removeAttribute('src');
    if (opener) opener.focus();
  });
})();