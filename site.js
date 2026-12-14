/* site.js — navigation, filtres, animations accessibles, CV et visionneuse */
(function () {
  'use strict';
  var en = document.documentElement.lang === 'en';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* First-visit cinematic intro: preload page images/fonts, with a readable minimum. */
  var intro = document.querySelector('.intro-loader');
  if (intro && !reduced && document.documentElement.classList.contains('intro-loading')) {
    var introImages = Array.prototype.map.call(document.images, function (image) {
      var source = image.currentSrc || image.src;
      return new Promise(function (resolve) {
        if (!source) { resolve(); return; }
        var preload = new Image();
        var finished = false;
        function finish() { if (!finished) { finished = true; resolve(); } }
        preload.onload = finish;
        preload.onerror = finish;
        preload.src = source;
        if (preload.complete) finish();
      });
    });
    var fontReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(function () {}) : Promise.resolve();
    var introMinimum = new Promise(function (resolve) { window.setTimeout(resolve, 2450); });
    Promise.allSettled(introImages.concat([fontReady, introMinimum])).then(function () {
      window.clearTimeout(window.__kgIntroFailsafe);
      try { sessionStorage.setItem('kg-intro-seen', '1'); } catch (error) {}
      document.documentElement.classList.remove('intro-loading');
      document.body.classList.add('intro-complete');
      window.setTimeout(function () {
        intro.hidden = true;
        document.body.classList.remove('intro-complete');
      }, 1500);
    });
  }

  /* Hero entrance and portrait are composed in CSS; no pointer canvas or scroll zoom. */

  function setMenu(open) {
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('nav');
    if (!burger || !nav) return;
    nav.classList.toggle('ouvert', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Fermer le menu') : (en ? 'Open menu' : 'Ouvrir le menu'));
  }

  /* Mobile navigation */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('ouvert')) {
        setMenu(false);
        burger.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (nav.classList.contains('ouvert') && !nav.contains(event.target) && !burger.contains(event.target)) setMenu(false);
    });
  }

  /* Print / save CV */
  var printButton = document.querySelector('[data-imprimer]');
  if (printButton) printButton.addEventListener('click', function () { window.print(); });

  /* Filters for the photo gallery and journey timeline */
  document.querySelectorAll('[data-filtres]').forEach(function (group) {
    var target = document.querySelector(group.getAttribute('data-filtres'));
    if (!target) return;
    group.querySelectorAll('button').forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-f');
        group.querySelectorAll('button').forEach(function (item) {
          item.setAttribute('aria-pressed', String(item === button));
        });
        target.querySelectorAll('[data-g]').forEach(function (item) {
          item.hidden = !(filter === 'tout' || item.getAttribute('data-g').split(' ').indexOf(filter) !== -1);
        });
        target.querySelectorAll('.annee').forEach(function (year) {
          year.hidden = !year.querySelector('[data-g]:not([hidden])');
        });
      });
    });
  });

  /* Show optional event photos only when their named image files are present. */
  document.querySelectorAll('[data-photo-autoshow]').forEach(function (figure) {
    var image = figure.querySelector('img');
    if (!image) return;
    function revealLoadedImage() {
      if (image.naturalWidth > 0) figure.hidden = false;
    }
    image.addEventListener('load', revealLoadedImage);
    revealLoadedImage();
  });

  /* Progressive scroll reveals and reading progress; content stays visible without JS/reduced motion. */
  if (!reduced && 'IntersectionObserver' in window) {
    var revealTargets = document.querySelectorAll(
      '.about-copy, .section-heading, .project-row, .award-feature, .media-feature, .now-item, .galerie figure, .carte, .prix, .evt, .eng, .rub, .bandeau, .etape'
    );
    document.documentElement.classList.add('motion-ready');
    revealTargets.forEach(function (item, index) {
      item.setAttribute('data-motion', '');
      var siblings = item.parentElement ? Array.prototype.indexOf.call(item.parentElement.children, item) : index;
      item.style.setProperty('--motion-delay', Math.min(siblings, 4) * 65 + 'ms');
    });
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    revealTargets.forEach(function (item) { revealObserver.observe(item); });

    var progress = document.createElement('div');
    progress.id = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);
    var ticking = false;
    function updateProgress() {
      var range = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, window.scrollY / range) : 0) + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  /* Accessible image lightbox with keyboard navigation */
  var photoSelector = '.galerie img, .cas-hero figure img, .photo-hero img, .prix figure img, .eng-photo-grid img, .eng-photo img';
  function getPhotos() {
    return Array.prototype.slice.call(document.querySelectorAll(photoSelector)).filter(function (img) {
      var figure = img.closest('figure');
      return img.offsetParent !== null && !(figure && figure.hidden);
    });
  }
  var photoCandidates = Array.prototype.slice.call(document.querySelectorAll(photoSelector));
  if (!photoCandidates.length || typeof HTMLDialogElement === 'undefined') return;

  var labels = en
    ? { label: 'Photo viewer', close: 'Close', prev: 'Previous photo', next: 'Next photo' }
    : { label: 'Visionneuse de photos', close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante' };
  var dialog = document.createElement('dialog');
  dialog.className = 'visionneuse';
  dialog.setAttribute('aria-label', labels.label);
  dialog.innerHTML = '<button type="button" class="v-fermer" aria-label="' + labels.close + '">×</button>' +
    '<button type="button" class="v-prec" aria-label="' + labels.prev + '">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="v-suiv" aria-label="' + labels.next + '">›</button>';
  document.body.appendChild(dialog);
  var large = dialog.querySelector('img');
  var caption = dialog.querySelector('figcaption');
  var current = 0;

  function showPhoto(index) {
    var photos = getPhotos();
    if (!photos.length) return;
    current = (index + photos.length) % photos.length;
    var image = photos[current];
    large.src = image.currentSrc || image.src;
    large.alt = image.alt;
    var figure = image.closest('figure');
    var label = figure && figure.querySelector('figcaption');
    caption.textContent = label ? label.textContent : '';
    caption.hidden = !label;
    dialog.querySelector('.v-prec').hidden = dialog.querySelector('.v-suiv').hidden = photos.length < 2;
  }

  photoCandidates.forEach(function (image) {
    image.style.cursor = 'zoom-in';
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', (en ? 'Enlarge: ' : 'Agrandir : ') + image.alt);
    function open() {
      var visiblePhotos = getPhotos();
      var photoIndex = visiblePhotos.indexOf(image);
      if (photoIndex < 0) return;
      showPhoto(photoIndex);
      dialog.showModal();
    }
    image.addEventListener('click', open);
    image.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
  dialog.querySelector('.v-fermer').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.v-prec').addEventListener('click', function () { showPhoto(current - 1); });
  dialog.querySelector('.v-suiv').addEventListener('click', function () { showPhoto(current + 1); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
})();
