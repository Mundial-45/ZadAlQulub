/* «مركز المسلم · Centro del musulmán» · pantalla principal y navegación. SOLO modo admin (web de GitHub). */
(function (W) {
  var C = W.ZadCenter = W.ZadCenter || {};
  var D = document, view = null, loaded = {}, cur = { r: 'home', a: null };
  function isEs() { try { if (typeof currentLang !== 'undefined') return currentLang === 'es'; } catch (e) {} return false; }
  function admin() { return typeof W.isAdminMode === 'function' && W.isAdminMode(); }
  function mk(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function t(ar, es) { return isEs() ? es : ar; }
  var ICON = {
    learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/></svg>',
    memo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z"/><path d="M9.5 20h5"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><path d="M12 17h.01"/></svg>',
    chal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.5 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>',
    path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V4l14 5-14 5"/></svg>',
    prog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
  };
  C.ui = { mk: mk, t: t, isEs: isEs, ICON: ICON };

  (function () { var st = mk('style'); st.id = 'cmIconStyle'; st.textContent = '.cm-ic svg{fill:none!important;stroke:currentColor!important}.cm-ic svg *{fill:none!important}.cm-tile svg,.cm-tile svg *{fill:none!important}'; D.head.appendChild(st); })();
  function ensureCss() {
    if (D.getElementById('cmCss')) return;
    var l = mk('link'); l.id = 'cmCss'; l.rel = 'stylesheet'; l.href = 'center-muslim/center.css'; D.head.appendChild(l);
  }
  function ensureView() {
    if (view && view.isConnected) return view;
    view = D.getElementById('centerView');
    if (!view) { view = mk('div', 'hidden'); view.id = 'centerView'; var m = D.querySelector('main'); (m || D.body).appendChild(view); }
    return view;
  }
  function loadScript(src) {
    return new Promise(function (ok, ko) {
      if (loaded[src]) return ok();
      var s = mk('script'); s.src = src; s.onload = function () { loaded[src] = 1; ok(); }; s.onerror = function () { ko(new Error(src)); }; D.head.appendChild(s);
    });
  }
  var FILES = ['progress.js', 'lessons_data.js', 'memorization_data.js', 'quizzes_data.js', 'challenges_data.js', 'lessons.js', 'memorization.js', 'quizzes.js', 'challenges.js'];
  function loadAll() {
    return FILES.reduce(function (p, f) { return p.then(function () { return C.Progress && f === 'progress.js' ? 0 : loadScript('center-muslim/' + f); }); }, Promise.resolve());
  }
  C.back = function () { if (W.history.length > 1) W.history.back(); else C.go('home'); };
  C.head = function (title, noBack) {
    var h = mk('div', 'cm-head'), b = mk('button', 'cm-back', noBack ? '' : t('رجوع', 'Volver')); b.type = 'button';
    if (noBack) b.style.visibility = 'hidden'; else b.onclick = C.back;
    h.appendChild(b); h.appendChild(mk('h2', 'cm-title', title)); var sp = mk('div'); sp.style.minWidth = '4rem'; h.appendChild(sp); return h;
  };
  C.row = function (title, sub, badge, onclick, cls) {
    var b = mk('button', 'cm-row'); b.type = 'button';
    var l = mk('div'); l.appendChild(mk('span', '', title)); if (sub) l.appendChild(mk('small', '', sub)); b.appendChild(l);
    if (badge) b.appendChild(mk('span', 'cm-badge ' + (cls || ''), badge));
    b.onclick = onclick; return b;
  };
  C.stripMarks = function (s) { return String(s || '').normalize('NFD').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '').normalize('NFC').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي'); };

  function home(v) {
    var P = C.Progress, st = P.stats(), last = P.get().last;
    v.appendChild(C.head(t('مَرْكَزُ الْمُسْلِمِ', 'Centro del musulmán'), true));
    v.appendChild(mk('p', 'cm-sub', t('تَعَلَّمْ، احْفَظْ، اخْتَبِرْ نَفْسَكَ — بِلَا ضَغْطٍ وَبِخُصُوصِيَّةٍ تَامَّةٍ', 'Aprende, memoriza y ponte a prueba, sin presión y con total privacidad')));
    if (last) {
      var c = mk('div', 'cm-card'); c.appendChild(mk('h3', '', t('تَابِعْ مِنْ حَيْثُ تَوَقَّفْتَ', 'Continuar donde lo dejaste')));
      c.appendChild(C.row(last.title || last.type, null, '›', function () { C.go(last.type, { id: last.id }); })); v.appendChild(c);
    }
    var g = mk('div', 'cm-grid');
    [['learn', 'learn', 'التَّعَلُّمُ', 'Aprender', st.lessons + '/' + st.lessonsTotal], ['memo', 'memo', 'الْحِفْظُ', 'Memorizar', st.memorized + '/' + st.memoTotal], ['quizzes', 'quiz', 'الِاخْتِبَارَاتُ', 'Cuestionarios', st.quizzes + ''], ['challenges', 'chal', 'التَّحَدِّيَاتُ', 'Retos', '']].forEach(function (m) {
      var b = mk('button', 'cm-tile'); b.type = 'button'; b.innerHTML = ICON[m[1]];
      b.appendChild(mk('span', '', t(m[2], m[3]))); if (m[4]) b.appendChild(mk('small', '', m[4]));
      b.onclick = function () { C.go(m[0]); }; g.appendChild(b);
    });
    v.appendChild(g);
    var l = mk('div', 'cm-list'); l.style.marginTop = '.8rem';
    l.appendChild(C.row(t('مَسَارِي التَّعْلِيمِيُّ', 'Mi ruta de aprendizaje'), t('خَمْسَةُ مُسْتَوَيَاتٍ', 'Cinco niveles'), '›', function () { C.go('paths'); }));
    l.appendChild(C.row(t('تَقَدُّمِي', 'Mi progreso'), t('خَاصٌّ بِجِهَازِكَ فَقَطْ', 'Solo en tu dispositivo'), '›', function () { C.go('progress'); }));
    v.appendChild(l);
    v.appendChild(mk('p', 'cm-sub', t('وَضْعُ الْمُشْرِفِ فَقَطْ · الْمُحْتَوَى قَيْدُ الْمُرَاجَعَةِ', 'Solo modo admin · contenido pendiente de revisión')));
  }
  function progress(v) {
    var P = C.Progress, st = P.stats();
    v.appendChild(C.head(t('تَقَدُّمِي', 'Mi progreso')));
    var c = mk('div', 'cm-card');
    [[t('دُرُوسٌ مُكْتَمِلَةٌ', 'Lecciones completadas'), st.lessons, st.lessonsTotal], [t('نُصُوصٌ مَحْفُوظَةٌ', 'Textos memorizados'), st.memorized, st.memoTotal]].forEach(function (x) {
      c.appendChild(mk('div', '', x[0] + ': ' + x[1] + '/' + x[2]));
      var b = mk('div', 'cm-bar'), i = mk('i'); i.style.width = (x[2] ? Math.round(x[1] * 100 / x[2]) : 0) + '%'; b.appendChild(i); c.appendChild(b); c.appendChild(mk('div')).style.height = '.5rem';
    });
    c.appendChild(mk('div', '', t('اخْتِبَارَاتٌ مُجْرَاةٌ: ', 'Cuestionarios realizados: ') + st.quizzes + (st.quizzes ? ' · ' + t('مُتَوَسِّطُ أَفْضَلِ النَّتَائِجِ ', 'media de mejores notas ') + st.avgBest + '%' : '')));
    v.appendChild(c);
    var c2 = mk('div', 'cm-card'); c2.appendChild(mk('h3', '', t('نُسْخَةٌ احْتِيَاطِيَّةٌ', 'Copia de seguridad (exportar / importar)')));
    var ta = mk('textarea', 'cm-input'); ta.rows = 3; ta.style.direction = 'ltr'; ta.style.fontFamily = 'monospace'; ta.style.fontSize = '.7rem'; c2.appendChild(ta);
    var bs = mk('div', 'cm-btns');
    var be = mk('button', 'cm-btn alt', t('تَصْدِيرٌ', 'Exportar')); be.onclick = function () { ta.value = P.exportJSON(); };
    var bi = mk('button', 'cm-btn alt', t('اسْتِيرَادٌ', 'Importar')); bi.onclick = function () { if (P.importJSON(ta.value)) C.go('progress'); else alert(t('بَيَانَاتٌ غَيْرُ صَالِحَةٍ', 'Datos no válidos')); };
    var br = mk('button', 'cm-btn bad', t('مَسْحُ التَّقَدُّمِ', 'Borrar progreso')); br.onclick = function () { if (confirm(t('هَلْ تُرِيدُ مَسْحَ كُلِّ التَّقَدُّمِ؟', '¿Borrar todo el progreso?'))) { P.reset(); C.go('progress'); } };
    bs.appendChild(be); bs.appendChild(bi); bs.appendChild(br); c2.appendChild(bs); v.appendChild(c2);
  }
  function paths(v) {
    var P = C.Progress, prev = true, L = C.data.lessons;
    v.appendChild(C.head(t('مَسَارِي التَّعْلِيمِيُّ', 'Mi ruta de aprendizaje')));
    v.appendChild(mk('p', 'cm-sub', t('الْمُسْتَوَيَاتُ تُفْتَحُ تَدْرِيجِيًّا، وَيُمْكِنُكَ دَائِمًا تَصَفُّحُ كُلِّ الدُّرُوسِ مِنْ «التَّعَلُّمِ»', 'Los niveles se desbloquean poco a poco; siempre puedes consultar todas las lecciones desde «Aprender»')));
    var l = mk('div', 'cm-list');
    C.data.paths.forEach(function (p) {
      var n = p.lessons.length, done = p.lessons.filter(function (id) { return P.lessonDone(id); }).length;
      var soon = !n, open = prev && !soon;
      var card = mk('div', 'cm-card'); card.appendChild(mk('h3', '', t(p.ar, p.es) + (soon ? '' : ' · ' + done + '/' + n)));
      if (soon) card.appendChild(mk('span', 'cm-badge lock', t('قَرِيبًا', 'Próximamente')));
      else if (!open) card.appendChild(mk('span', 'cm-badge lock', t('أَكْمِلِ الْمُسْتَوَى السَّابِقَ', 'Completa el nivel anterior')));
      else p.lessons.forEach(function (id) { var ls = L.filter(function (x) { return x.id === id; })[0]; if (ls) card.appendChild(C.row(t(ls.titleAr, ls.titleEs), null, P.lessonDone(id) ? '✓' : '›', function () { C.go('lesson', { id: id }); }, P.lessonDone(id) ? 'ok' : '')); });
      l.appendChild(card);
      prev = prev && !soon && done === n;
    });
    v.appendChild(l);
  }

  function render() {
    var v = ensureView(); v.innerHTML = ''; v.dir = isEs() ? 'ltr' : 'rtl';
    var r = cur.r, a = cur.a || {};
    try {
      if (r === 'home') home(v);
      else if (r === 'progress') progress(v);
      else if (r === 'paths') paths(v);
      else if (r === 'learn' || r === 'subject' || r === 'lesson') C.Lessons.render(v, r, a);
      else if (r === 'memo' || r === 'memoitem' || r === 'memounit') C.Memo.render(v, r, a);
      else if (r === 'quizzes' || r === 'quiz') C.Quizzes.render(v, r, a);
      else if (r === 'challenges') C.Challenges.render(v, a);
      else home(v);
    } catch (e) { v.innerHTML = ''; v.appendChild(C.head('Error')); v.appendChild(mk('p', 'cm-sub', String(e && e.message || e))); if (W.console) console.error('[center]', e); }
  }
  C.render = render;
  C.go = function (r, a, noPush) {
    if (!admin()) return;
    ensureCss();
    loadAll().then(function () {
      cur = { r: r, a: a || null };
      if (typeof W.hideAllViews === 'function') W.hideAllViews();
      render(); ensureView().classList.remove('hidden'); W.scrollTo({ top: 0, behavior: 'instant' });
      if (!noPush && W.history && W.history.pushState) { try { W.history.pushState({ view: 'center', r: r, a: a || null }, '', '#center' + (r === 'home' ? '' : '-' + r)); } catch (e) {} }
    }).catch(function (e) { if (W.console) console.error('[center] carga', e); });
  };
  C.set = function (r, a) { cur = { r: r, a: a || null }; };
  W.showCenter = function () { C.go('home'); };

  var origHide = W.hideAllViews;
  W.hideAllViews = function () { var r = origHide && origHide.apply(this, arguments); if (view) view.classList.add('hidden'); return r; };
  W.addEventListener('popstate', function (e) {
    var st = e.state; if (st && st.view === 'center') { e.stopImmediatePropagation(); C.go(st.r || 'home', st.a, true); }
  }, true);

  function ensureCard() {
    var base = D.querySelector('#homeView button[onclick="showFavorites()"]'), card = D.getElementById('cmHomeCard');
    if (!admin()) { if (card) card.remove(); return; }
    if (!base || !base.parentNode) return;
    if (!card) {
      card = mk('button', base.className.replace(/bg-gradient-to-br|from-rose-600|to-rose-800|hover:from-rose-700/g, '').trim());
      card.id = 'cmHomeCard'; card.type = 'button';
      card.style.cssText = 'background: linear-gradient(135deg, #1d4ed8, #1e3a8a) !important;';
      card.onclick = function () { C.go('home'); };
      base.parentNode.insertBefore(card, D.getElementById('ahHomeCard') || D.getElementById('zxHomeCard') || base);
    }
    card.innerHTML = '<span class="home-icon-wrap" style="display:flex;align-items:center;justify-content:center;color:#fff"><span class="cm-ic" style="width:62%;height:62%;display:block">' + ICON.learn + '</span></span><span class="block"><span class="block text-lg sm:text-xl font-bold" id="cmTitle"></span><span class="block text-blue-100 text-[10px] sm:text-xs mt-0.5 line-clamp-1" id="cmSub"></span></span>';
    card.querySelector('#cmTitle').textContent = t('مَرْكَزُ الْمُسْلِمِ', 'Centro del musulmán');
    card.querySelector('#cmSub').textContent = t('تَعَلَّمْ وَاحْفَظْ وَاخْتَبِرْ نَفْسَكَ', 'Aprende, memoriza y ponte a prueba');
    try { W.dispatchEvent(new Event('resize')); } catch (e) {}
  }
  var origLang = W.applyLanguageUI;
  W.applyLanguageUI = function () { var r = origLang && origLang.apply(this, arguments); try { ensureCard(); if (view && !view.classList.contains('hidden') && C.Lessons) render(); } catch (e) {} return r; };
  W.addEventListener('zad-admin', function () { try { ensureCard(); if (!admin() && view) view.classList.add('hidden'); } catch (e) {} });
  function init() { ensureCard(); setTimeout(ensureCard, 400); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})(window);
