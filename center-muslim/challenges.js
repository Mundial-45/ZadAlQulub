/* «مركز المسلم» · retos diarios y semanales (hábitos de estudio, sin obligaciones religiosas nuevas) */
(function (W) {
  var C = W.ZadCenter, U = C.ui, mk = U.mk, t = U.t, P = C.Progress;
  function weekStart() { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
  function auto(kind) {
    var d = P.get(), w = weekStart();
    if (kind === 'lessons') return Object.keys(d.lessons).filter(function (k) { return d.lessons[k].ts >= w; }).length;
    if (kind === 'quizzes') return Object.keys(d.quizzes).reduce(function (n, k) { return n + d.quizzes[k].attempts.filter(function (x) { return x.ts >= w; }).length; }, 0);
    if (kind === 'reviews') return Object.keys(d.memo).filter(function (k) { return d.memo[k].last >= w; }).length;
    return 0;
  }
  function render(v) {
    var day = P.dayKey(), ch = C.data.challenges;
    v.appendChild(C.head(t('التَّحَدِّيَاتُ', 'Retos')));
    v.appendChild(mk('p', 'cm-sub', t('عَادَاتٌ لِلتَّعَلُّمِ فَقَطْ، بِلَا تَرْتِيبٍ وَلَا عُقُوبَةٍ', 'Solo hábitos de estudio: sin clasificaciones ni penalizaciones')));
    var c = mk('div', 'cm-card'); c.appendChild(mk('h3', '', t('تَحَدِّيَاتُ الْيَوْمِ', 'Retos de hoy')));
    var done = 0;
    ch.daily.forEach(function (x) {
      var on = P.challengeDone(day, x.id); if (on) done++;
      var r = C.row((on ? '✓ ' : '○ ') + t(x.ar, x.es), null, x.go ? t('اذْهَبْ', 'Ir') : '', null, on ? 'ok' : '');
      r.onclick = function (e) { if (x.go && e.target.classList.contains('cm-badge')) return C.go(x.go); P.setChallenge(day, x.id, !on); C.render(); };
      c.appendChild(r);
    });
    c.appendChild(mk('p', 'cm-src', done + '/' + ch.daily.length)); v.appendChild(c);
    var w = mk('div', 'cm-card'); w.appendChild(mk('h3', '', t('تَحَدِّيَاتُ الْأُسْبُوعِ', 'Retos de la semana')));
    ch.weekly.forEach(function (x) {
      var n = Math.min(auto(x.auto), x.n), r = C.row((n >= x.n ? '✓ ' : '○ ') + t(x.ar, x.es), null, n + '/' + x.n, function () {}, n >= x.n ? 'ok' : '');
      w.appendChild(r);
    });
    v.appendChild(w);
  }
  C.Challenges = { render: render };
})(window);
