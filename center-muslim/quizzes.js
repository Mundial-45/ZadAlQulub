/* «مركز المسلم» · cuestionarios (sin penalizaciones; se pueden repetir) */
(function (W) {
  var C = W.ZadCenter, U = C.ui, mk = U.mk, t = U.t, P = C.Progress, run = null;
  function norm(s) { return C.stripMarks(String(s || '')).toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function render(v, r, a) {
    var Q = C.data.quizzes;
    if (r === 'quizzes') {
      v.appendChild(C.head(t('الِاخْتِبَارَاتُ', 'Cuestionarios')));
      var l = mk('div', 'cm-list');
      Q.forEach(function (q) { var s = P.quiz(q.id); l.appendChild(C.row(t(q.titleAr, q.titleEs), q.questions.length + (U.isEs() ? ' preguntas' : ' أَسْئِلَةٍ'), s.attempts.length ? t('أَفْضَلُ ', 'Mejor ') + s.best + '%' : '', function () { run = null; C.go('quiz', { id: q.id }); }, s.best >= 80 ? 'ok' : '')); });
      v.appendChild(l); return;
    }
    var q = Q.filter(function (x) { return x.id === a.id; })[0]; if (!q) return C.go('quizzes');
    if (!run || run.id !== q.id) run = { id: q.id, i: 0, score: 0, done: false, answered: false };
    P.setLast('quiz', q.id, t(q.titleAr, q.titleEs));
    v.appendChild(C.head(t(q.titleAr, q.titleEs)));
    v.appendChild(mk('div', 'cm-review', 'مُحْتَوًى قَيْدُ الْمُرَاجَعَةِ · Contenido pendiente de revisión del administrador.'));
    if (run.done) { return result(v, q); }
    var ques = q.questions[run.i], c = mk('div', 'cm-card');
    var bar = mk('div', 'cm-bar'), bi = mk('i'); bi.style.width = (run.i * 100 / q.questions.length) + '%'; bar.appendChild(bi); c.appendChild(bar);
    c.appendChild(mk('p', 'cm-src', (run.i + 1) + '/' + q.questions.length));
    c.appendChild(mk('p', 'cm-es', ques.es)); if (ques.ar) c.appendChild(mk('p', 'cm-ar', ques.ar));
    var fb = mk('div');
    function finish(ok) {
      if (run.answered) return; run.answered = true; if (ok) run.score++;
      fb.appendChild(mk('div', ok ? 'cm-note' : 'cm-review', (ok ? t('صَحِيحٌ ✓', 'Correcto ✓') : t('لَيْسَ كَذَلِكَ', 'No exactamente')) + ' — ' + ques.exp));
      var nx = mk('button', 'cm-btn', run.i + 1 < q.questions.length ? t('التَّالِي', 'Siguiente') : t('النَّتِيجَةُ', 'Ver resultado'));
      nx.onclick = function () { run.answered = false; if (run.i + 1 < q.questions.length) run.i++; else { run.done = true; run.pct = P.addQuizAttempt(q.id, run.score, q.questions.length); } C.render(); };
      fb.appendChild(nx);
    }
    if (ques.type === 'mc' || ques.type === 'ident') {
      var order = shuffle(ques.opts.map(function (o, i) { return i; })), btns = [];
      order.forEach(function (oi) {
        var b = mk('button', 'cm-opt', ques.opts[oi]); b.type = 'button'; btns.push(b);
        b.onclick = function () { if (run.answered) return; var ok = oi === ques.ans; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) btns[order.indexOf(ques.ans)].classList.add('right'); finish(ok); };
        c.appendChild(b);
      });
    } else if (ques.type === 'tf') {
      var tb = [];
      [[true, 'صَحِيحٌ', 'Verdadero'], [false, 'خَطَأٌ', 'Falso']].forEach(function (o) {
        var b = mk('button', 'cm-opt', t(o[1], o[2])); b.type = 'button'; tb.push([o[0], b]);
        b.onclick = function () { if (run.answered) return; var ok = o[0] === ques.ans; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) tb.forEach(function (x) { if (x[0] === ques.ans) x[1].classList.add('right'); }); finish(ok); };
        c.appendChild(b);
      });
    } else if (ques.type === 'fill') {
      var inp = mk('input', 'cm-input'); inp.type = 'text'; inp.dir = 'auto'; inp.style.fontFamily = 'inherit'; c.appendChild(inp);
      var ck = mk('button', 'cm-btn', t('تَحَقَّقْ', 'Comprobar')); ck.style.marginTop = '.5rem';
      ck.onclick = function () { if (run.answered) return; var val = norm(inp.value), ok = [ques.ans].concat(ques.alts || []).some(function (x) { return norm(x) === val; }); inp.disabled = true; finish(ok); };
      c.appendChild(ck);
    } else if (ques.type === 'match') {
      var left = null, matched = 0, errors = 0, rights = shuffle(ques.pairs.map(function (p) { return p[1]; }));
      var wrap = mk('div', 'cm-grid'), colL = mk('div'), colR = mk('div');
      ques.pairs.forEach(function (p) { var b = mk('button', 'cm-opt', p[0]); b.onclick = function () { if (b.dataset.m) return; if (left) left.style.borderColor = ''; left = b; b.style.borderColor = '#2563eb'; }; colL.appendChild(b); });
      rights.forEach(function (rt) {
        var b = mk('button', 'cm-opt', rt);
        b.onclick = function () {
          if (!left || b.dataset.m) return;
          var p = ques.pairs.filter(function (x) { return x[0] === left.textContent; })[0];
          if (p[1] === rt) { left.classList.add('right'); b.classList.add('right'); left.dataset.m = b.dataset.m = 1; left.style.borderColor = ''; left = null; if (++matched === ques.pairs.length) finish(errors === 0); }
          else { errors++; b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); }, 600); }
        };
        colR.appendChild(b);
      });
      wrap.appendChild(colL); wrap.appendChild(colR); wrap.style.gridTemplateColumns = '1fr 1fr'; c.appendChild(wrap);
    }
    c.appendChild(fb); v.appendChild(c);
  }
  function result(v, q) {
    var c = mk('div', 'cm-card'); c.appendChild(mk('h3', '', t('النَّتِيجَةُ', 'Resultado')));
    c.appendChild(mk('p', 'cm-es', run.score + '/' + q.questions.length + ' · ' + run.pct + '%'));
    c.appendChild(mk('p', 'cm-src', t('أَفْضَلُ نَتِيجَةٍ: ', 'Mejor resultado: ') + P.quiz(q.id).best + '%'));
    var h = P.quiz(q.id).attempts.slice(-5).reverse(); if (h.length) c.appendChild(mk('p', 'cm-src', t('السِّجِلُّ: ', 'Historial: ') + h.map(function (x) { return x.pct + '%'; }).join(' · ')));
    var bs = mk('div', 'cm-btns'), rp = mk('button', 'cm-btn', t('أَعِدِ الِاخْتِبَارَ', 'Repetir')); rp.onclick = function () { run = null; C.render(); };
    var ls = mk('button', 'cm-btn alt', t('الِاخْتِبَارَاتُ', 'Cuestionarios')); ls.onclick = function () { run = null; C.go('quizzes'); };
    bs.appendChild(rp); bs.appendChild(ls); c.appendChild(bs); v.appendChild(c);
  }
  C.Quizzes = { render: render };
})(window);
