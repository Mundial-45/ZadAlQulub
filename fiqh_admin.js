// Fiqh as-Sunnah (solo modo admin): carga los libros bajo demanda para no pesar a los demás usuarios.
(function () {
  var FILES = ['tahara.js', 'salah.js', 'zakat.js', 'siyam.js', 'janaiz.js', 'dhikr.js', 'hajj.js', 'zawaj.js', 'index.js', 'fiqh-view.js'], loading = false, loaded = false;
  function adminOk() { return typeof isAdminMode === 'function' && isAdminMode(); }
  function load(i) {
    if (i >= FILES.length) { loaded = true; if (typeof window.refreshFiqhHomeCard === 'function') window.refreshFiqhHomeCard(); return; }
    var s = document.createElement('script'); s.src = 'fiqh-alsunnah/' + FILES[i] + '?v=20261129zy'; s.onload = function () { load(i + 1); }; s.onerror = function () { loading = false; };
    document.body.appendChild(s);
  }
  function start() { if (loading || loaded || !adminOk()) return; loading = true; load(0); }
  window.addEventListener('zad-admin', start);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
