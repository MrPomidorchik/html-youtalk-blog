(function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.mobile-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', function () {
    var isOpen = menu.classList.toggle('mobile-menu_open');
    burger.classList.toggle('burger_active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-hidden', String(!isOpen));
  });

  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target) && !burger.contains(e.target)) {
      menu.classList.remove('mobile-menu_open');
      burger.classList.remove('burger_active');
      burger.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    }
  });
}());
