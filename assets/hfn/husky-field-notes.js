(function () {
  function send(name, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name, site: 'siberian-husky-world' }, params || {}));
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  document.addEventListener('click', function (e) {
    var cta = e.target.closest('[data-shw-cta]');
    if (cta) send('shw_cta_click', { from: cta.getAttribute('data-shw-cta') || 'link' });
    var open = document.querySelector('details.shw-mnav[open]');
    if (open && !open.contains(e.target)) open.removeAttribute('open');
  });
  var menu = document.querySelector('details.shw-mnav');
  if (menu) menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) menu.removeAttribute('open');
  });
})();
