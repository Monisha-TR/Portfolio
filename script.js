(function () {
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  function closeMenu() {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Active nav link
  var links = Array.prototype.slice.call(navLinks.querySelectorAll('a[href^="#"]:not(.btn)'));
  var map = links.map(function (a) {
    var id = a.getAttribute('href').slice(1);
    return { a: a, el: id === 'top' ? document.querySelector('.hero') : document.getElementById(id) };
  }).filter(function (x) { return x.el; });

  function onScroll() {
    var y = window.scrollY + 120, current = map[0];
    map.forEach(function (m) { if (m.el.offsetTop <= y) current = m; });
    links.forEach(function (a) { a.classList.toggle('active', current && a === current.a); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
