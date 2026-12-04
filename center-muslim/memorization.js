/* «مركز المسلم» · memorización guiada por aleya / frase: leer y escuchar → ocultar → ordenar → recitar */
(function (W) {
  var C = W.ZadCenter, U = C.ui, mk = U.mk, t = U.t, P = C.Progress;
  var LV = { 'new': ['جَدِيدٌ', 'Nuevo', ''], learning: ['قَيْدُ الْحِفْظِ', 'En memorización', 'warn'], memorized: ['مَحْفُوظٌ', 'Memorizado', 'ok'], review: ['يَحْتَاجُ مُرَاجَعَةً', 'Necesita repaso', 'warn'] };
  var STAGES = [['قِرَاءَةٌ', 'Leer y escuchar'], ['إِخْفَاءٌ', 'Ocultar'], ['تَرْتِيبٌ', 'Ordenar'], ['تِلَاوَةٌ', 'Recitar']];
  var audio = null, S = { id: null, i: 0, stage: 0, hide: 1, shown: false, bank: null };
  function words(s) { return s.split(/\s+/).filter(Boolean); }
  function pad(n, w) { return ('000' + n).slice(-w); }
  function find(id) { return C.data.memo.filter(function (x) { return x.id === id; })[0]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function stopAudio() { try { if (audio) { audio.pause(); audio = null; } } catch (e) {} }
  function audioBtn(m, u) {
    if (m.type !== 'quran') return null;
    var b = mk('button', 'cm-btn alt', '▶ ' + t('اسْتَمِعْ', 'Escuchar')); b.type = 'button';
    b.onclick = function () {
      stopAudio(); audio = new Audio('https://everyayah.com/data/Alafasy_128kbps/' + pad(m.sura, 3) + pad(u.n, 3) + '.mp3');
      audio.onerror = function () { b.textContent = t('الصَّوْتُ غَيْرُ مُتَاحٍ', 'Audio no disponible ahora'); };
      audio.play().catch(function () { b.textContent = t('الصَّوْتُ غَيْرُ مُتَاحٍ', 'Audio no disponible ahora'); });
    };
    return b;
  }
  function list(v) {
    v.appendChild(C.head(t('الْحِفْظُ', 'Memorizar')));
    v.appendChild(mk('p', 'cm-sub', t('اخْتَرْ نَصًّا ثُمَّ تَدَرَّبْ عَلَيْهِ آيَةً آيَةً', 'Elige un texto y practícalo aleya por aleya (o frase por frase)')));
    var due = P.dueMemo();
    if (due.length) v.appendChild(mk('div', 'cm-note', t('لَدَيْكَ ' + due.length + ' نَصٌّ لِلْمُرَاجَعَةِ الْيَوْمَ', 'Tienes ' + due.length + ' texto(s) para repasar hoy')));
    var l = mk('div', 'cm-list');
    C.data.memo.forEach(function (m) {
      var s = P.memo(m.id), lv = LV[s.level];
      l.appendChild(C.row(t(m.titleAr, m.titleEs), m.ref + ' · ' + P.unitsCount(m.id) + '/' + m.units.length, t(lv[0], lv[1]), function () { C.go('memoitem', { id: m.id }); }, lv[2]));
    });
    v.appendChild(l);
  }
  function item(v, m) {
    stopAudio(); P.setLast('memoitem', m.id, t(m.titleAr, m.titleEs));
    var st = P.memo(m.id), lv = LV[st.level], n = m.units.length, done = P.unitsCount(m.id);
    v.appendChild(C.head(t(m.titleAr, m.titleEs)));
    v.appendChild(mk('div', 'cm-review', 'مُحْتَوًى قَيْدُ الْمُرَاجَعَةِ · Contenido pendiente de revisión del administrador.'));
    var c = mk('div', 'cm-card'); c.appendChild(mk('span', 'cm-badge ' + lv[2], t(lv[0], lv[1])));
    c.appendChild(mk('p', 'cm-src', m.ref + ' · ' + t('أَجْزَاءٌ مُتْقَنَةٌ: ', 'partes dominadas: ') + done + '/' + n));
    var bar = mk('div', 'cm-bar'), bi = mk('i'); bi.style.width = Math.round(done * 100 / n) + '%'; bar.appendChild(bi); c.appendChild(bar); v.appendChild(c);
    var uc = mk('div', 'cm-card'); uc.appendChild(mk('h3', '', m.type === 'quran' ? t('الْآيَاتُ', 'Aleyas') : t('الْجُمَلُ', 'Frases')));
    m.units.forEach(function (u, i) {
      var r = C.row((m.type === 'quran' ? u.n + '. ' : (i + 1) + '. ') + u.ar.slice(0, 46) + (u.ar.length > 46 ? '…' : ''), null, P.unitDone(m.id, i) ? '✓' : '›', function () { S = { id: m.id, i: i, stage: 0, hide: 1, shown: false, bank: null }; C.go('memounit', { id: m.id, i: i }); }, P.unitDone(m.id, i) ? 'ok' : '');
      r.querySelector('span').style.fontFamily = "'Amiri',serif"; r.querySelector('span').style.direction = 'rtl'; uc.appendChild(r);
    });
    v.appendChild(uc);
    var fc = mk('div', 'cm-card'); fc.appendChild(mk('h3', '', t('النَّصُّ كَامِلًا', 'Texto completo')));
    fc.appendChild(mk('p', 'cm-ar', m.ar)); fc.appendChild(mk('p', 'cm-es', m.es)); fc.appendChild(mk('p', 'cm-src', m.ref)); v.appendChild(fc);
    if (st.level !== 'new') {
      var rv = mk('div', 'cm-card'); rv.appendChild(mk('h3', '', t('مُرَاجَعَةٌ مُتَبَاعِدَةٌ', 'Repaso espaciado')));
      rv.appendChild(mk('p', 'cm-src', t('بَعْدَ ٠ / ١ / ٣ / ٧ / ٣٠ يَوْمًا', 'Tras 0 / 1 / 3 / 7 / 30 días') + (st.next ? ' · ' + t('الْقَادِمَةُ: ', 'próximo: ') + new Date(st.next).toLocaleDateString() : '')));
      var rb = mk('div', 'cm-btns'), g = mk('button', 'cm-btn', t('تَذَكَّرْتُهُ', 'Lo recordé')), bd = mk('button', 'cm-btn bad', t('أَحْتَاجُ مُرَاجَعَةً', 'Necesito repasar'));
      g.onclick = function () { P.reviewMemo(m.id, true); C.render(); }; bd.onclick = function () { P.reviewMemo(m.id, false); C.render(); };
      rb.appendChild(g); rb.appendChild(bd); rv.appendChild(rb); v.appendChild(rv);
    }
    var rs = mk('button', 'cm-btn alt', t('إِعَادَةُ الْبَدْءِ', 'Reiniciar este texto')); rs.onclick = function () { P.resetMemo(m.id); C.render(); };
    v.appendChild(rs);
  }
  function unit(v, m, i) {
    var u = m.units[i], n = m.units.length;
    if (S.id !== m.id || S.i !== i) S = { id: m.id, i: i, stage: 0, hide: 1, shown: false, bank: null };
    v.appendChild(C.head((m.type === 'quran' ? t('آيَةٌ ', 'Aleya ') + u.n : t('جُمْلَةٌ ', 'Frase ') + (i + 1)) + ' · ' + t(m.titleAr, m.titleEs)));
    var tabs = mk('div', 'cm-btns');
    STAGES.forEach(function (s, k) { var b = mk('button', 'cm-btn' + (S.stage === k ? '' : ' alt'), (k + 1) + '. ' + t(s[0], s[1])); b.onclick = function () { stopAudio(); S.stage = k; S.shown = false; S.bank = null; C.render(); }; tabs.appendChild(b); });
    v.appendChild(tabs);
    var c = mk('div', 'cm-card'), ws = words(u.ar);
    if (S.stage === 0) {
      c.appendChild(mk('p', 'cm-ar', u.ar)); if (u.es) c.appendChild(mk('p', 'cm-es', u.es));
      var ab = audioBtn(m, u); var bs = mk('div', 'cm-btns'); if (ab) bs.appendChild(ab); c.appendChild(bs);
      c.appendChild(mk('p', 'cm-src', t('اقْرَأْهَا بِصَوْتٍ عَالٍ عِدَّةَ مَرَّاتٍ مَعَ الِاسْتِمَاعِ، ثُمَّ انْتَقِلْ لِلْخُطْوَةِ التَّالِيَةِ', 'Léela en voz alta varias veces mientras escuchas; luego pasa al siguiente paso.')));
    } else if (S.stage === 1) {
      var lvls = [0, 0.34, 0.67, 1], k = lvls[S.hide], hidden = {};
      var order = ws.map(function (w, q) { return q; }).sort(function (a, b) { return ((a * 7 + 3) % 11) - ((b * 7 + 3) % 11) || a - b; });
      order.slice(0, Math.round(ws.length * k)).forEach(function (q) { hidden[q] = 1; });
      var ar = mk('p', 'cm-ar'); ws.forEach(function (w, q) { var sp = mk('span', hidden[q] ? 'cm-hide' : '', w + ' '); if (hidden[q]) sp.onclick = function () { sp.classList.toggle('on'); }; ar.appendChild(sp); }); c.appendChild(ar);
      c.appendChild(mk('p', 'cm-src', t('مُسْتَوَى الْإِخْفَاءِ: ', 'Nivel de ocultación: ') + Math.round(k * 100) + '% · ' + t('اضْغَطْ عَلَى الْكَلِمَةِ لِإِظْهَارِهَا', 'toca una palabra oculta para verla')));
      var hb = mk('div', 'cm-btns'), less = mk('button', 'cm-btn alt', t('إِظْهَارُ الْمَزِيدِ', 'Mostrar más')), more = mk('button', 'cm-btn', t('إِخْفَاءُ الْمَزِيدِ', 'Ocultar más'));
      less.onclick = function () { S.hide = Math.max(0, S.hide - 1); C.render(); }; more.onclick = function () { S.hide = Math.min(3, S.hide + 1); C.render(); }; hb.appendChild(less); hb.appendChild(more); c.appendChild(hb);
    } else if (S.stage === 2) {
      var chunks = []; for (var q = 0; q < ws.length; q += 3) chunks.push(ws.slice(q, q + 3).join(' '));
      if (!S.bank) S.bank = { pos: 0, order: shuffle(chunks.map(function (x, q) { return q; })), chunks: chunks };
      var B = S.bank, ans = mk('p', 'cm-ar'); ans.textContent = B.chunks.slice(0, B.pos).join(' ') || '…'; c.appendChild(ans);
      if (B.pos >= B.chunks.length) c.appendChild(mk('div', 'cm-note', t('أَحْسَنْتَ! رَتَّبْتَهَا صَحِيحَةً', '¡Bien! Lo has ordenado correctamente.')));
      else {
        c.appendChild(mk('p', 'cm-src', t('اخْتَرِ الْجُزْءَ التَّالِيَ بِالتَّرْتِيبِ', 'Toca el siguiente fragmento en orden')));
        var bk = mk('div', 'cm-btns'); bk.style.direction = 'rtl';
        B.order.filter(function (x) { return x >= B.pos; }).forEach(function (x) { var b = mk('button', 'cm-opt', B.chunks[x]); b.style.width = 'auto'; b.style.fontFamily = "'Amiri',serif"; b.style.fontSize = '1.2rem'; b.style.textAlign = 'center'; b.onclick = function () { if (x === B.pos) { B.pos++; C.render(); } else { b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); }, 500); } }; bk.appendChild(b); });
        c.appendChild(bk);
      }
    } else {
      var ar2 = mk('p', 'cm-ar'); ar2.textContent = S.shown ? u.ar : '؟ ؟ ؟'; c.appendChild(ar2);
      if (S.shown && u.es) c.appendChild(mk('p', 'cm-es', u.es));
      c.appendChild(mk('p', 'cm-src', t('تِلْوُهَا مِنَ الذَّاكِرَةِ، ثُمَّ تَحَقَّقْ', 'Recítala de memoria y luego comprueba.')));
      var rb2 = mk('div', 'cm-btns');
      if (!S.shown) { var sh = mk('button', 'cm-btn', t('إِظْهَارُ النَّصِّ', 'Mostrar el texto')); sh.onclick = function () { S.shown = true; C.render(); }; rb2.appendChild(sh); }
      else {
        var ok = mk('button', 'cm-btn', t('تَلَوْتُهَا صَحِيحَةً', 'La recité bien')), no = mk('button', 'cm-btn bad', t('أُعِيدُ', 'Repetir'));
        ok.onclick = function () { P.setUnit(m.id, i, true, n); S.shown = false; if (i + 1 < n) { S = { id: m.id, i: i + 1, stage: 0, hide: 1, shown: false, bank: null }; C.set('memounit', { id: m.id, i: i + 1 }); } else C.set('memoitem', { id: m.id }); C.render(); W.scrollTo(0, 0); };
        no.onclick = function () { P.setUnit(m.id, i, false, n); S.shown = false; S.stage = 0; C.render(); };
        rb2.appendChild(ok); rb2.appendChild(no);
      }
      c.appendChild(rb2);
    }
    v.appendChild(c);
    var nv = mk('div', 'cm-btns');
    if (i > 0) { var pb = mk('button', 'cm-btn alt', t('→ السَّابِقَةُ', '← Anterior')); pb.onclick = function () { C.go('memounit', { id: m.id, i: i - 1 }); }; nv.appendChild(pb); }
    var ib = mk('button', 'cm-btn alt', t('النَّصُّ', 'Texto')); ib.onclick = function () { C.go('memoitem', { id: m.id }); }; nv.appendChild(ib);
    if (i + 1 < n) { var nb = mk('button', 'cm-btn alt', t('التَّالِيَةُ ←', 'Siguiente →')); nb.onclick = function () { C.go('memounit', { id: m.id, i: i + 1 }); }; nv.appendChild(nb); }
    v.appendChild(nv);
  }
  function render(v, r, a) {
    if (r === 'memo') return list(v);
    var m = find(a.id); if (!m) return C.go('memo');
    if (r === 'memounit') return unit(v, m, a.i || 0);
    item(v, m);
  }
  C.Memo = { render: render };
})(window);
