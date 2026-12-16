(function () {
  'use strict';

  var header = document.querySelector('[data-site-header]');
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    if (!header || !toggle) return;
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (header && toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(!header.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setNav(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (header.classList.contains('is-open') && !header.contains(event.target)) {
        setNav(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setNav(false);
    });
  }

  var content = document.querySelector('.post-content');
  if (!content) return;

  var paragraphs = content.querySelectorAll(':scope > p');

  paragraphs.forEach(function (paragraph) {
    var images = paragraph.querySelectorAll('img');
    if (images.length !== 1 || paragraph.textContent.trim() !== '') return;

    var image = images[0];
    image.setAttribute('loading', 'lazy');
    image.setAttribute('decoding', 'async');

    var figure = document.createElement('figure');
    figure.className = 'post-figure';
    paragraph.parentNode.insertBefore(figure, paragraph);
    figure.appendChild(image);
    paragraph.remove();

    var captionText = (image.getAttribute('title') || image.getAttribute('alt') || '').trim();
    if (captionText) {
      var caption = document.createElement('figcaption');
      caption.textContent = captionText;
      figure.appendChild(caption);
    }
  });
})();
