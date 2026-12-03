/* «مركز المسلم» · lecciones */
(function (W) {
  var C = W.ZadCenter, U = C.ui, mk = U.mk, t = U.t, P = C.Progress;
  function lessonsOf(sid) { return C.data.lessons.filter(function (l) { return l.subject === sid; }); }
  function sec(v, title, node) { var c = mk('div', 'cm-card'); c.appendChild(mk('h3', '', title)); c.appendChild(node); v.appendChild(c); return c; }
  function para(txt) { return mk('p', 'cm-es', txt); }
  function render(v, r, a) {
    if (r === 'learn') {
      v.appendChild(C.head(t('التَّعَلُّمُ', 'Aprender')));
      var l = mk('div', 'cm-list');
      C.data.subjects.forEach(function (s) {
        var ls = lessonsOf(s.id), d = ls.filter(function (x) { return P.lessonDone(x.id); }).length;
        l.appendChild(C.row(t(s.ar, s.es), ls.length ? null : t('قَرِيبًا', 'Próximamente'), ls.length ? d + '/' + ls.length : '', function () { C.go('subject', { id: s.id }); }, ls.length && d === ls.length ? 'ok' : ''));
      });
      v.appendChild(l); return;
    }
    if (r === 'subject') {
      var s = C.data.subjects.filter(function (x) { return x.id === a.id; })[0]; if (!s) return C.go('learn');
      v.appendChild(C.head(t(s.ar, s.es)));
      var ls2 = lessonsOf(s.id), lst = mk('div', 'cm-list');
      if (!ls2.length) v.appendChild(mk('p', 'cm-sub', t('لَا تُوجَدُ دُرُوسٌ بَعْدُ — قَرِيبًا', 'Aún no hay lecciones en esta materia. Próximamente.')));
      ls2.forEach(function (x) { lst.appendChild(C.row(t(x.titleAr, x.titleEs), null, P.lessonDone(x.id) ? '✓' : '›', function () { C.go('lesson', { id: x.id }); }, P.lessonDone(x.id) ? 'ok' : '')); });
      v.appendChild(lst); return;
    }
    var L = C.data.lessons, i = L.map(function (x) { return x.id; }).indexOf(a.id), x = L[i];
    if (!x) return C.go('learn');
    P.setLast('lesson', x.id, t(x.titleAr, x.titleEs));
    v.appendChild(C.head(t(x.titleAr, x.titleEs)));
    v.appendChild(mk('div', 'cm-review', 'مُحْتَوًى قَيْدُ الْمُرَاجَعَةِ · Contenido pendiente de revisión del administrador.'));
    sec(v, t('مُقَدِّمَةٌ', 'Introducción'), para(x.introEs));
    var body = mk('div'); x.bodyEs.forEach(function (p) { body.appendChild(para(p)); }); sec(v, t('الشَّرْحُ', 'Explicación'), body);
    var orig = mk('div'); orig.appendChild(mk('p', 'cm-ar', x.textAr)); orig.appendChild(para(x.textEs)); sec(v, t('النَّصُّ الْأَصْلِيُّ', 'Texto original y traducción'), orig);
    var q = mk('div'); x.quran.forEach(function (z) { q.appendChild(mk('p', 'cm-ar', z.ar)); q.appendChild(para(z.es)); q.appendChild(mk('p', 'cm-src', 'Corán ' + z.ref + (z.noteEs ? ' · ' + z.noteEs : ''))); }); sec(v, t('مِنَ الْقُرْآنِ', 'Evidencia del Corán'), q);
    var s2 = mk('div'); x.sunna.forEach(function (z) { s2.appendChild(mk('p', 'cm-ar', z.ar)); s2.appendChild(para(z.es)); s2.appendChild(mk('p', 'cm-src', z.src)); }); sec(v, t('مِنَ السُّنَّةِ', 'Evidencia de la Sunna'), s2);
    var rf = mk('div'); x.sources.forEach(function (z) { rf.appendChild(mk('p', 'cm-src', '• ' + z)); }); sec(v, t('الْمَرَاجِعُ', 'Referencias'), rf);
    var te = mk('div'); x.teachings.forEach(function (z) { te.appendChild(para('• ' + z)); }); sec(v, t('الْفَوَائِدُ', 'Enseñanzas'), te);
    var ex = mk('div'); x.examples.forEach(function (z) { ex.appendChild(para('• ' + z)); }); sec(v, t('أَمْثِلَةٌ', 'Ejemplos'), ex);
    if (x.noteEs) v.appendChild(mk('div', 'cm-note', x.noteEs));
    sec(v, t('الْخُلَاصَةُ', 'Resumen'), para(x.summaryEs));
    var done = P.lessonDone(x.id), bs = mk('div', 'cm-btns');
    var bd = mk('button', 'cm-btn' + (done ? ' alt' : ''), done ? t('✓ مُكْتَمِلٌ — إِلْغَاءٌ', '✓ Completada — desmarcar') : t('تَحْدِيدٌ كَمُكْتَمِلٍ', 'Marcar como completada'));
    bd.onclick = function () { P.setLessonDone(x.id, !P.lessonDone(x.id)); C.render(); }; bs.appendChild(bd); v.appendChild(bs);
    var nv = mk('div', 'cm-btns');
    if (L[i - 1]) { var bp = mk('button', 'cm-btn alt', t('→ السَّابِقُ', '← Anterior')); bp.onclick = function () { C.go('lesson', { id: L[i - 1].id }); }; nv.appendChild(bp); }
    var bb = mk('button', 'cm-btn alt', t('الْمَوَادُّ', 'Materias')); bb.onclick = function () { C.go('learn'); }; nv.appendChild(bb);
    if (L[i + 1]) { var bn = mk('button', 'cm-btn alt', t('التَّالِي ←', 'Siguiente →')); bn.onclick = function () { C.go('lesson', { id: L[i + 1].id }); }; nv.appendChild(bn); }
    v.appendChild(nv);
  }
  C.Lessons = { render: render };
})(window);
