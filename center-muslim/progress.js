/* «مركز المسلم» · progreso local y privado. Solo localStorage (clave propia, con versión). */
(function (W) {
  var C = W.ZadCenter = W.ZadCenter || {};
  var KEY = 'zad_center_v1', VER = 1;
  var INTERVALS = [0, 1, 3, 7, 30]; // días de repetición espaciada
  function blank() { return { v: VER, lessons: {}, memo: {}, quizzes: {}, challenges: {}, last: null }; }
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function validate(d) {
    if (!isObj(d) || d.v !== VER) return blank();
    var o = blank();
    ['lessons', 'memo', 'quizzes', 'challenges'].forEach(function (k) { if (isObj(d[k])) o[k] = d[k]; });
    if (isObj(d.last) && typeof d.last.type === 'string') o.last = d.last;
    return o;
  }
  var cache = null;
  function load() {
    if (cache) return cache;
    try { var raw = W.localStorage.getItem(KEY); cache = raw ? validate(JSON.parse(raw)) : blank(); }
    catch (e) { cache = blank(); }
    return cache;
  }
  function save() { try { W.localStorage.setItem(KEY, JSON.stringify(cache || blank())); return true; } catch (e) { return false; } }
  function dayKey(t) { var d = new Date(t || Date.now()); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var P = C.Progress = {
    KEY: KEY, VER: VER, INTERVALS: INTERVALS, dayKey: dayKey,
    get: load,
    reset: function () { cache = blank(); save(); },
    exportJSON: function () { return JSON.stringify(load()); },
    importJSON: function (s) { try { var d = JSON.parse(s); if (!isObj(d) || d.v !== VER) return false; cache = validate(d); save(); return true; } catch (e) { return false; } },
    setLast: function (type, id, title) { load().last = { type: type, id: id, title: title || '', ts: Date.now() }; save(); },
    lessonDone: function (id) { return !!load().lessons[id]; },
    setLessonDone: function (id, on) { var d = load(); if (on) d.lessons[id] = { ts: Date.now() }; else delete d.lessons[id]; save(); },
    // Memorización: nivel 'new' | 'learning' | 'memorized' | 'review'
    memo: function (id) { return load().memo[id] || { level: 'new', box: 0, next: 0, reviews: 0 }; },
    setMemoLevel: function (id, level) {
      var d = load(), m = d.memo[id] || { level: 'new', box: 0, next: 0, reviews: 0 };
      m.level = level; if (level === 'memorized') { m.box = Math.max(m.box, 1); m.next = Date.now() + INTERVALS[m.box] * 864e5; }
      if (level === 'new') { m.box = 0; m.next = 0; }
      d.memo[id] = m; save();
    },
    // resultado de un repaso: 'good' sube de caja; 'bad' vuelve a la caja 0 y marca «necesita repaso»
    reviewMemo: function (id, good) {
      var d = load(), m = d.memo[id] || { level: 'learning', box: 0, next: 0, reviews: 0 };
      m.reviews++; m.last = Date.now();
      if (good) { m.box = Math.min(m.box + 1, INTERVALS.length - 1); m.level = m.box >= 2 ? 'memorized' : 'learning'; }
      else { m.box = 0; m.level = 'review'; }
      m.next = Date.now() + INTERVALS[m.box] * 864e5; d.memo[id] = m; save();
    },
    resetMemo: function (id) { var d = load(); delete d.memo[id]; save(); },
    unitDone: function (id, i) { var m = load().memo[id]; return !!(m && m.units && m.units[i]); },
    unitsCount: function (id) { var m = load().memo[id]; return m && m.units ? Object.keys(m.units).length : 0; },
    setUnit: function (id, i, on, total) {
      var d = load(), m = d.memo[id] || { level: 'new', box: 0, next: 0, reviews: 0 };
      m.units = m.units || {}; if (on) m.units[i] = 1; else delete m.units[i];
      var n = Object.keys(m.units).length;
      if (total && n >= total) { m.level = 'memorized'; m.box = Math.max(m.box || 0, 1); m.next = Date.now() + INTERVALS[m.box] * 864e5; }
      else if (n > 0 && m.level !== 'memorized') m.level = 'learning';
      else if (n === 0 && m.level !== 'review') m.level = 'new';
      else if (total && n < total && m.level === 'memorized') m.level = 'learning';
      d.memo[id] = m; save();
    },
    dueMemo: function () { var d = load(), now = Date.now(); return Object.keys(d.memo).filter(function (k) { var m = d.memo[k]; return m.level !== 'new' && m.next && m.next <= now; }); },
    quiz: function (id) { return load().quizzes[id] || { best: 0, attempts: [] }; },
    addQuizAttempt: function (id, score, total) {
      var d = load(), q = d.quizzes[id] || { best: 0, attempts: [] };
      var pct = total ? Math.round(score * 100 / total) : 0;
      q.attempts.push({ ts: Date.now(), score: score, total: total, pct: pct }); if (q.attempts.length > 30) q.attempts.shift();
      q.best = Math.max(q.best || 0, pct); d.quizzes[id] = q; save(); return pct;
    },
    challengeDone: function (day, key) { var c = load().challenges[day]; return !!(c && c[key]); },
    setChallenge: function (day, key, on) { var d = load(); d.challenges[day] = d.challenges[day] || {}; if (on) d.challenges[day][key] = Date.now(); else delete d.challenges[day][key]; save(); },
    stats: function () {
      var d = load(), L = (C.data && C.data.lessons) || [], M = (C.data && C.data.memo) || [];
      var lessonsDone = L.filter(function (l) { return d.lessons[l.id]; }).length;
      var mem = Object.keys(d.memo).filter(function (k) { return d.memo[k].level === 'memorized'; }).length;
      var qs = Object.keys(d.quizzes), best = qs.length ? Math.round(qs.reduce(function (a, k) { return a + (d.quizzes[k].best || 0); }, 0) / qs.length) : 0;
      return { lessons: lessonsDone, lessonsTotal: L.length, memorized: mem, memoTotal: M.length, quizzes: qs.length, avgBest: best };
    }
  };
})(window);
