/* «مركز المسلم» · memorización (Corán y hadices verificados) */
(function (W) {
  var C = W.ZadCenter, U = C.ui, mk = U.mk, t = U.t, P = C.Progress;
  var LV = { 'new': ['جَدِيدٌ', 'Nuevo', ''], learning: ['قَيْدُ الْحِفْظِ', 'En memorización', 'warn'], memorized: ['مَحْفُوظٌ', 'Memorizado', 'ok'], review: ['يَحْتَاجُ مُرَاجَعَةً', 'Necesita repaso', 'warn'] };
  function words(s) { return s.split(/\s+/).filter(Boolean); }
  function render(v, r, a) {
    var M = C.data.memo;
    if (r === 'memo') {
      v.appendChild(C.head(t('الْحِفْظُ', 'Memorizar')));
      var due = P.dueMemo();
      if (due.length) v.appendChild(mk('div', 'cm-note', t('لَدَيْكَ ' + due.length + ' نَصٌّ لِلْمُرَاجَعَةِ الْيَوْمَ', 'Tienes ' + due.length + ' texto(s) para repasar hoy')));
      var l = mk('div', 'cm-list');
      M.forEach(function (m) { var s = P.memo(m.id), lv = LV[s.level]; l.appendChild(C.row(t(m.titleAr, m.titleEs), m.ref, t(lv[0], lv[1]), function () { C.go('memoitem', { id: m.id }); }, lv[2])); });
      v.appendChild(l); return;
    }
    var m = M.filter(function (x) { return x.id === a.id; })[0]; if (!m) return C.go('memo');
    P.setLast('memoitem', m.id, t(m.titleAr, m.titleEs));
    var mode = a.mode || 'full', st = P.memo(m.id), lv = LV[st.level];
    v.appendChild(C.head(t(m.titleAr, m.titleEs)));
    v.appendChild(mk('div', 'cm-review', 'مُحْتَوًى قَيْدُ الْمُرَاجَعَةِ · Contenido pendiente de revisión del administrador.'));
    var c = mk('div', 'cm-card'); c.appendChild(mk('span', 'cm-badge ' + lv[2], t(lv[0], lv[1])));
    var ar = mk('p', 'cm-ar'); c.appendChild(ar);
    var ws = words(m.ar);
    if (mode === 'full') ar.textContent = m.ar;
    else ws.forEach(function (w, i) {
      var hide = mode === 'hide' ? (i % 2 === 1) : (i % 3 === 2);
      var sp = mk('span', hide ? 'cm-hide' : '', w + ' '); if (hide) sp.onclick = function () { sp.classList.toggle('on'); }; ar.appendChild(sp);
    });
    if (mode === 'full' || mode === 'hide') c.appendChild(mk('p', 'cm-es', m.es));
    c.appendChild(mk('p', 'cm-src', m.ref)); v.appendChild(c);
    var md = mk('div', 'cm-btns');
    [['full', 'عَرْضٌ كَامِلٌ', 'Ver completo'], ['hide', 'إِخْفَاءُ كَلِمَاتٍ', 'Ocultar palabras'], ['hide2', 'كَلِمَاتٌ نَاقِصَةٌ', 'Palabras incompletas']].forEach(function (b) {
      var e = mk('button', 'cm-btn' + (mode === b[0] ? '' : ' alt'), t(b[1], b[2])); e.onclick = function () { C.set('memoitem', { id: m.id, mode: b[0] }); C.render(); }; md.appendChild(e);
    });
    v.appendChild(md);
    var lb = mk('div', 'cm-btns');
    [['learning', 'قَيْدُ الْحِفْظِ', 'En memorización'], ['memorized', 'مَحْفُوظٌ', 'Memorizado'], ['new', 'جَدِيدٌ', 'Nuevo']].forEach(function (b) {
      var e = mk('button', 'cm-btn alt', t(b[1], b[2])); e.onclick = function () { P.setMemoLevel(m.id, b[0]); C.render(); }; lb.appendChild(e);
    });
    v.appendChild(lb);
    var rv = mk('div', 'cm-card'); rv.appendChild(mk('h3', '', t('مُرَاجَعَةٌ (تَكْرَارٌ مُتَبَاعِدٌ: ٠ / ١ / ٣ / ٧ / ٣٠ يَوْمًا)', 'Repaso (repetición espaciada: 0 / 1 / 3 / 7 / 30 días)')));
    var rb = mk('div', 'cm-btns');
    var g = mk('button', 'cm-btn', t('أَحْسَنْتُ', 'Lo recordé')); g.onclick = function () { P.reviewMemo(m.id, true); C.render(); };
    var bd = mk('button', 'cm-btn bad', t('أَحْتَاجُ مُرَاجَعَةً', 'Necesito repasar')); bd.onclick = function () { P.reviewMemo(m.id, false); C.render(); };
    rb.appendChild(g); rb.appendChild(bd); rv.appendChild(rb);
    if (st.next) rv.appendChild(mk('p', 'cm-src', t('الْمُرَاجَعَةُ الْقَادِمَةُ: ', 'Próximo repaso: ') + new Date(st.next).toLocaleDateString()));
    v.appendChild(rv);
  }
  C.Memo = { render: render };
})(window);
