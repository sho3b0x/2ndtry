// Shane Morton — personal site
// Expand/shrink accordion used on media.html.
// Each accordion item is a button (title bar) + a content panel.
// Clicking the button toggles the panel open/closed and animates
// its height so it visibly "expands out" instead of snapping.

document.addEventListener('DOMContentLoaded', function () {
  var headers = document.querySelectorAll('.accordion-header');

  headers.forEach(function (header) {
    header.addEventListener('click', function () {
      var panelId = header.getAttribute('aria-controls');
      var panel = document.getElementById(panelId);
      var isOpen = header.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        // collapse
        panel.style.maxHeight = panel.scrollHeight + 'px'; // set current height first
        requestAnimationFrame(function () {
          panel.style.maxHeight = '0px';
        });
        header.setAttribute('aria-expanded', 'false');
        header.classList.remove('is-open');
      } else {
        // expand
        header.setAttribute('aria-expanded', 'true');
        header.classList.add('is-open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // Keep open panels correctly sized if the window is resized
  // (e.g. text reflows to more/fewer lines on rotation).
  window.addEventListener('resize', function () {
    document.querySelectorAll('.accordion-header.is-open').forEach(function (header) {
      var panel = document.getElementById(header.getAttribute('aria-controls'));
      panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });
});

// Mobile nav: toggle button shows/hides the link list on small screens.
// (Without JS the links stay visible; see the html.js rules in style.css.)
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.taskbar__toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  // Reset when rotating/resizing up to the desktop layout.
  window.matchMedia('(min-width: 801px)').addEventListener('change', function (e) {
    if (e.matches) setOpen(false);
  });
});
