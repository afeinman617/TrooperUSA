(function () {
  var header = document.getElementById('site-header');
  var burger = document.getElementById('nav-burger');
  var items = Array.prototype.slice.call(document.querySelectorAll('.nav-item.has-menu'));
  var desktop = window.matchMedia('(min-width: 1024px)');
  var hoverable = window.matchMedia('(hover: hover)');
  var closeTimer = null;

  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.menu-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function closeAll(except) {
    items.forEach(function (item) { if (item !== except) setOpen(item, false); });
  }

  items.forEach(function (item) {
    var toggle = item.querySelector('.menu-toggle');

    // Click/tap toggles (desktop and mobile accordion).
    toggle.addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      if (desktop.matches) closeAll(item);
      setOpen(item, open);
    });

    // Desktop with a mouse: open on hover, close shortly after leaving.
    item.addEventListener('mouseenter', function () {
      if (!desktop.matches || !hoverable.matches) return;
      clearTimeout(closeTimer);
      closeAll(item);
      setOpen(item, true);
    });
    item.addEventListener('mouseleave', function () {
      if (!desktop.matches || !hoverable.matches) return;
      closeTimer = setTimeout(function () { setOpen(item, false); }, 150);
    });

    // Keyboard: leaving the menu with Tab closes it.
    item.addEventListener('focusout', function (e) {
      if (desktop.matches && !item.contains(e.relatedTarget)) setOpen(item, false);
    });
  });

  // Escape closes any open dropdown (and the mobile menu), returning focus.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = items.filter(function (i) { return i.classList.contains('is-open'); })[0];
    if (open && desktop.matches) {
      setOpen(open, false);
      open.querySelector('.menu-toggle').focus();
    } else if (header.classList.contains('nav-open')) {
      setMobile(false);
      burger.focus();
    }
  });

  // Click outside closes desktop dropdowns.
  document.addEventListener('click', function (e) {
    if (desktop.matches && !e.target.closest('.nav-item.has-menu')) closeAll();
  });

  // Mobile menu.
  function setMobile(open) {
    header.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-locked', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) closeAll();
  }
  burger.addEventListener('click', function () {
    setMobile(!header.classList.contains('nav-open'));
  });
  desktop.addEventListener('change', function () { setMobile(false); });

  // Shadow once the page scrolls.
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
