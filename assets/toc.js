// Подсветка текущего раздела в оглавлении урока.
// Необязательное улучшение: без скрипта оглавление работает как обычные ссылки.
(function () {
  var toc = document.querySelector('.toc');
  if (!toc || !('IntersectionObserver' in window)) return;

  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var byId = {};
  links.forEach(function (a) {
    var id = decodeURIComponent(a.getAttribute('href').slice(1));
    var el = document.getElementById(id);
    if (el) byId[id] = { link: a, el: el };
  });
  var strip = toc.querySelector('ol');
  var visible = {};

  function setCurrent(id) {
    links.forEach(function (a) { a.removeAttribute('aria-current'); });
    var item = byId[id];
    if (!item) return;
    item.link.setAttribute('aria-current', 'true');
    // родительский пункт тоже отмечаем
    var parentLi = item.link.closest('.toc-sub');
    var top = parentLi ? parentLi.parentElement.querySelector(':scope > a') : item.link;
    if (top) top.setAttribute('aria-current', 'true');
    // на телефоне докручиваем ленту до активного пункта (только по горизонтали)
    if (strip && strip.scrollWidth > strip.clientWidth && top) {
      var left = top.offsetLeft - (strip.clientWidth - top.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
    }
  }

  var order = Object.keys(byId);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    var current = null;
    for (var i = 0; i < order.length; i++) {
      if (visible[order[i]]) current = order[i];
    }
    if (current) setCurrent(current);
  }, { rootMargin: '-20% 0px -70% 0px' });

  order.forEach(function (id) {
    // вложенные разделы идут в порядке оглавления, поэтому побеждает самый глубокий видимый
    io.observe(byId[id].el);
  });
})();
