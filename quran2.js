// quran2.js — «القرآن الكريم (جديد)». Sección de prueba, solo visible en modo admin.
// Mismas páginas de quran_pages/, lectura continua con scroll vertical. Pulsar sobre la página abre un panel lateral con selector de
// sura / hizb / juz, ir a página, modo noche y marcadores. El zoom es con dos dedos.
(function () {
  'use strict';

  var TOTAL = 638;
  var K_LAST = 'quran2_last_page_v1';
  var K_MARKS = 'quran2_marks_v1';
  var K_ZOOM = 'quran2_zoom_v1';
  var K_NIGHT = 'quran2_night_v1', K_TR = 'quran2_trlang_v1';
  var cur = 1;
  // Marca de ثمن por página (0 = ninguna, 1..7 = الثمن الأول، ربع، الثالث، نصف، الخامس، ثلاثة أرباع، السابع). Datos del mushaf de Warsh; sirve a esta edición de 638 páginas.
  var THUMN = '00012345677012345567012234556701223456701124456770123345677012334566701223456701223345670012344567001233456700123445670012344556700122344567012345667001233456670012334566701223456701123345667012345677012334567701123445677012344567001233455670012234567001233456670112234556701223455670122344567700123445670012334556770112345567011234556701223456670112344566701123445677012334556700112345567001234456700123345670011234556670012344567012344567011223455677012334556700122344566701123456770112334567001234566701122344566700122344566700123456670112344567701122344567701223445567700123345670011233445667001223345667001122345567701122344556667777';
  // Línea exacta (punto rojo de la imagen) donde empieza cada ثمن/ربع/نصف…: página*1000 + posición vertical en por mil. Son 479 marcas seguidas;
  // la n-ésima (n desde 1) es el hizb floor(n/8)+1, tramo n mod 8 (0 = comienzo de ese hizb).
  var DOTS = [4108,5501,6696,7692,8757,9631,10822,12051,13370,14628,15755,16761,17951,19245,20435,21697,22821,23948,25115,26501,27953,29049,30245,31305,32439,33888,35243,36763,37629,38702,39699,40759,41947,43244,44107,44820,46114,47245,48634,50104,51173,52500,53758,55051,56305,57632,58758,60052,61248,62696,63956,65057,66247,67573,69057,70503,71884,72565,74104,75693,76564,77633,78630,79569,80627,81825,83374,85115,86308,87307,88503,89694,91180,92439,93757,94824,96113,97122,98502,99820,101180,102436,103698,105108,106243,107504,108634,109822,111168,112373,113565,114495,116055,117502,118569,119763,121050,122379,123572,124893,126573,128047,129560,130889,132312,133761,135185,136697,138052,139168,140303,141246,142570,143634,144634,145632,146634,147694,149040,150698,152176,153696,154949,156245,157698,158952,160378,161698,163102,164500,165897,167243,168576,169698,171302,172572,173627,174692,176055,177430,178570,179374,180500,181762,182957,184368,185887,187567,188635,189628,191037,192054,193303,194317,195427,196242,197635,198705,200054,201110,202439,203883,204952,206183,207447,208570,209893,211302,212766,214110,215436,216633,218052,219237,220505,222051,223311,224497,225630,226634,228181,229239,230573,231698,233045,234254,235569,237306,238763,240179,241563,242951,244309,245691,247111,248572,249690,250765,251957,253174,254442,255493,256834,258238,259429,260827,262111,263571,264890,266504,268054,269368,270762,272179,273369,274565,275755,276829,278049,279498,280691,282109,283301,284308,285501,286831,288315,289689,291244,292308,293820,295433,297033,298504,299818,300892,302175,303239,304563,305887,307164,308444,309824,311047,312496,314119,315437,317168,318756,320246,321625,322688,323962,325049,326307,327571,328760,330053,331239,332171,333627,335111,336369,337497,338827,339949,341170,342365,343686,344829,346116,347440,348947,350436,351692,352948,354302,355759,357437,358565,359950,361367,362688,363948,365307,366365,367885,369044,370246,371171,372561,374177,375561,377044,378504,379692,381299,383044,384368,385759,386891,388051,389367,390826,392052,393238,394633,395758,397110,398053,399429,400953,402312,403628,404758,406247,407310,408504,409628,410882,412436,414240,415563,416631,417954,419496,421303,422814,424108,425561,426765,427825,429044,430179,431238,432054,433302,434442,435497,436759,438376,439564,440628,441494,442946,444176,446058,447375,448822,450243,451567,453107,454438,455498,456952,458498,459752,461170,462565,463814,465505,466884,468243,469628,471296,472821,474312,475565,476886,478243,479367,480816,481956,482948,484308,485563,486823,488307,489625,491234,492310,493168,494629,495755,497174,498184,499368,500499,501819,502953,504179,505303,506888,508500,510179,511885,513759,514884,516243,517759,519368,520495,522174,523824,525237,526630,528303,529882,531044,532172,533173,534244,535560,536694,538048,539299,540689,542178,543307,544881,546244,547497,548951,550180,551884,553695,555302,556440,558051,559498,560629,562180,563367,564567,566305,567757,569764,571044,572696,574696,576328,577434,578629,580178,581431,582565,583629,584763,586305,588305,589887,591498,593045,594685,596243,597437,599104,600817,602502,604047,605632,606827,608442,609950,611817,613363,615243,616378,617763,619568,620825,622168,623563,625560,627240,628700,630945,632889,635818];
  var DOT_AR = ['', 'ثمن', 'ربع', 'ثمن', 'نصف', 'ثمن', 'ربع', 'ثمن'];
  var DOT_ES = ['', '1/8', '1/4', '1/8', '1/2', '1/8', '1/4', '1/8'];
  // Sajda (punto azul en la imagen): página*1000 + posición vertical en por mil.
  var SAJDA = [176761,252233,274564,296562,314120,339947,372561,388051,426178,467495,494627];
  var THUMN_AR = ['', 'الثمن الأول', 'ربع الحزب', 'الثمن الثالث', 'نصف الحزب', 'الثمن الخامس', 'ثلاثة أرباع الحزب', 'الثمن السابع'];
  var THUMN_ES = ['', 'Octavo 1 del hizb', 'Cuarto del hizb', 'Octavo 3 del hizb', 'Medio hizb', 'Octavo 5 del hizb', 'Tres cuartos del hizb', 'Octavo 7 del hizb'];
  var JUZ_AR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر', 'العشرون', 'الحادي والعشرون', 'الثاني والعشرون', 'الثالث والعشرون', 'الرابع والعشرون', 'الخامس والعشرون', 'السادس والعشرون', 'السابع والعشرون', 'الثامن والعشرون', 'التاسع والعشرون', 'الثلاثون'];
  function hizbOf(p) { var h = 1; for (var i = 0; i < quranAhzab.length; i++) { if (quranAhzab[i].page <= p) h = quranAhzab[i].id; else break; } return h; }

  function trEs() { var v = get(K_TR); return v ? v === 'es' : appEs(); }
  function appEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
  function isEs() { return trEs(); }
  function adminOk() { return typeof isAdminMode === 'function' && isAdminMode(); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function toast(m) { if (typeof showToast === 'function') showToast(m); }
  function $(id) { return document.getElementById(id); }
  function mk(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function clampPage(n) { n = parseInt(n, 10); if (!n || n < 1) return 1; return n > TOTAL ? TOTAL : n; }
  function norm(s) {
    return String(s || '').replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
  }
  function marks() { try { var m = JSON.parse(get(K_MARKS) || '[]'); return Array.isArray(m) ? m : []; } catch (e) { return []; } }
  function saveMarks(m) { set(K_MARKS, JSON.stringify(m)); }

  // Página aproximada de una aya: reparte las ayas de la sura entre su página inicial y la de la sura siguiente.
  // No hay tabla aya→página de esta edición, así que el resultado puede variar ±1 página.
  function pageForAya(surahId, aya) {
    var s = quranSurahs[surahId - 1];
    if (!s) return 1;
    var next = quranSurahs[surahId];
    var end = next ? next.page : TOTAL;
    var span = Math.max(0, end - s.page);
    var a = Math.min(Math.max(1, aya), s.ayahs);
    return clampPage(s.page + Math.floor(((a - 1) / s.ayahs) * (span + (next ? 0.999 : 0))));
  }

  function ensureView() {
    var v = $('quran2View');
    if (v) return v;
    var host = $('quranReaderView');
    if (!host || !host.parentNode) return null;
    v = mk('div', 'hidden');
    v.id = 'quran2View';
    host.parentNode.insertBefore(v, host.nextSibling);
    v.innerHTML =
      '<style>' +
      '#quran2View{width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw)}' +
      '#q2Zoom{position:fixed;top:.55rem;right:.55rem;z-index:55;display:flex;gap:.1rem;direction:ltr}#q2Zoom button{background:transparent;border:0;color:#5b3a12;font-weight:800;font-size:1.05rem;padding:.55rem .55rem;text-shadow:0 0 3px #f6e2b8,0 0 3px #f6e2b8,0 0 6px #f6e2b8;cursor:pointer}#q2Zoom.hid{display:none}' +
      '#q2Menu{position:fixed;top:.55rem;right:.55rem;z-index:55;width:2.5rem;height:2.5rem;display:flex;align-items:center;justify-content:center;border-radius:.8rem;border:1px solid rgba(91,58,18,.35);background:rgba(246,226,184,.92);color:#5b3a12;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer}#q2Menu.hid{display:none}#q2Menu svg{width:22px;height:22px;fill:none;stroke:#5b3a12;stroke-width:2}#q2Menu svg *{fill:none;stroke:#5b3a12}' +
      '#quran2View .q2-hl{position:absolute;left:7%;width:86%;top:0;height:100%;z-index:1;pointer-events:none;animation:q2glow 2.2s ease-in-out forwards}#quran2View .q2-hr{position:absolute;border-radius:.4rem;background:rgba(255,214,90,.40);box-shadow:0 0 .9rem .25rem rgba(255,214,90,.5)}@keyframes q2glow{0%{opacity:0}18%{opacity:1}60%{opacity:1}100%{opacity:0}}' +
      '#quran2View .q2-box{background:#f6e2b8}#quran2View .q2-box img{mix-blend-mode:multiply}' +
      '#quran2View .q2-night .q2-box{background:transparent}#quran2View .q2-night .q2-box img{mix-blend-mode:normal}' +
      '#quran2View .q2-night img{filter:invert(1) hue-rotate(180deg) brightness(.9)}' +
      '#quran2View .q2-box{position:relative;width:100%;padding-bottom:126%}' +
      '#quran2View .q2-box img{position:absolute;left:7%;top:0;width:86%;height:100%;object-fit:contain}' +
      '#quran2View .q2-cad{height:.55rem;background-size:100% 100%;background-repeat:no-repeat}' +
      '#quran2View .q2-cad1{background-image:url(quran_pages/q2_cadre1.jpg)}#quran2View .q2-cad2{background-image:url(quran_pages/q2_cadre2.jpg)}' +
      '#quran2View .q2-hd{display:flex;align-items:center;justify-content:space-between;direction:rtl;height:2.7rem;padding:0 1.6rem;gap:.35rem;font-size:calc(min(.78rem,2.75vw) * var(--q2z,1));white-space:nowrap;overflow:hidden;color:#5b3a12;background:#f6e2b8;position:relative}' +
      '#quran2View .q2-hd>span{display:inline-block}#quran2View .q2-hd i{font-style:normal;margin-inline-start:.4rem}' +
      '#quran2View .q2-hz{padding:.12rem .65rem;border-radius:999px;transition:background .2s,color .2s,box-shadow .2s}#quran2View .q2-hz.q2-lit{color:#9f0f1d;font-weight:800;background:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 1px 6px rgba(0,0,0,.25)}' +
      '@keyframes q2pulse{0%{transform:scale(1)}40%{transform:scale(1.25);box-shadow:0 0 0 3px #fff,0 0 18px 6px rgba(255,255,255,.95)}100%{transform:scale(1)}}' +
      '#quran2View .q2-hz.q2-pulse{animation:q2pulse 1.4s ease-in-out}' +
      '#quran2View .q2-gut{position:absolute;left:0;top:0;bottom:0;width:7%;background:#f6e2b8;border-right:3px double #a8742a}' +
      '#quran2View .q2-gutr{position:absolute;right:0;top:0;bottom:0;width:7%;background:#f6e2b8;border-left:3px double #a8742a;box-shadow:inset 0 0 0 2px #e9cd8f}' +
      '#quran2View .q2-gx{box-shadow:inset 0 0 0 2px #e9cd8f}' +
      '#quran2View .q2-gut{background:#f6e2b8}' +
      '#quran2View .q2-tag{position:absolute;z-index:2;left:.6%;width:7.6%;transform:translateY(-50%);text-align:center;pointer-events:none;font-size:calc(.6rem * var(--q2z,1));line-height:1}' +
      '#quran2View .q2-tag .m{aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#c9473f;color:#fbe9d0;font-weight:700;clip-path:polygon(50.0% 0.0%,60.6% 10.4%,75.0% 6.7%,79.0% 21.0%,93.3% 25.0%,89.6% 39.4%,100.0% 50.0%,89.6% 60.6%,93.3% 75.0%,79.0% 79.0%,75.0% 93.3%,60.6% 89.6%,50.0% 100.0%,39.4% 89.6%,25.0% 93.3%,21.0% 79.0%,6.7% 75.0%,10.4% 60.6%,0.0% 50.0%,10.4% 39.4%,6.7% 25.0%,21.0% 21.0%,25.0% 6.7%,39.4% 10.4%);}' +
      '#quran2View .q2-tag.rb .m{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);font-size:.9em}' +
      '#quran2View .q2-tag.nf .m{clip-path:polygon(50.0% 0.0%,58.6% 6.8%,69.1% 3.8%,74.4% 13.4%,85.4% 14.6%,86.6% 25.6%,96.2% 30.9%,93.2% 41.4%,100.0% 50.0%,93.2% 58.6%,96.2% 69.1%,86.6% 74.4%,85.4% 85.4%,74.4% 86.6%,69.1% 96.2%,58.6% 93.2%,50.0% 100.0%,41.4% 93.2%,30.9% 96.2%,25.6% 86.6%,14.6% 85.4%,13.4% 74.4%,3.8% 69.1%,6.8% 58.6%,0.0% 50.0%,6.8% 41.4%,3.8% 30.9%,13.4% 25.6%,14.6% 14.6%,25.6% 13.4%,30.9% 3.8%,41.4% 6.8%);background:#b73a34}' +
      '#quran2View .q2-tag .n{margin:.35em auto 0;width:72%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#c9473f;color:#fbe9d0;font-size:.85em;font-weight:700;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}' +
      '#quran2View .q2-tag.up{transform:translateY(-100%)}#quran2View .q2-tag.dn{transform:none}' +
      '#quran2View .q2-tag.sj .m{clip-path:none;border-radius:50% 50% 46% 46% / 62% 62% 38% 38%;font-size:.8em;background:#b73a34;box-shadow:0 0 0 .3em #f6e2b8}' +
      '#quran2View .q2-tag.sj{width:6.2%;left:.9%}' +
      '#quran2View .q2-tag.hz0 .m{font-size:1.05em}' +
      '#quran2View .q2-ros{position:absolute;top:50%;transform:translateY(-52%);font-size:calc(1.15rem * var(--q2z,1));line-height:1;color:#a8742a}' +
      '#quran2View .q2-ros.r{right:.45rem}#quran2View .q2-ros.l{left:.45rem}' +
      '#quran2View .q2-num{height:2.2rem;line-height:2.2rem;text-align:center;font-size:calc(min(.9rem,3.4vw) * var(--q2z,1));color:#5b3a12;background:#f6e2b8;border-bottom:2px solid rgba(91,58,18,.22)}' +
      '#q2Drawer{position:fixed;top:0;bottom:0;right:0;width:min(82vw,20rem);z-index:60;background:#0f172a;color:#f1f5f9;box-shadow:-6px 0 24px rgba(0,0,0,.45);transform:translateX(105%);transition:transform .22s;display:flex;flex-direction:column;padding:.7rem;gap:.55rem;direction:rtl}' +
      '#q2Drawer{visibility:hidden;pointer-events:none;transform:translateX(130%)}#q2Drawer.open{transform:none;visibility:visible;pointer-events:auto}' +
      '#q2Drawer{right:4.4rem;width:min(68vw,17rem);top:.6rem;bottom:.6rem;border-radius:1rem;background:rgba(15,23,42,.94)}' +
      '#q2Drawer{top:50%!important;bottom:auto!important;height:min(26rem,86vh);margin-top:calc(min(26rem,86vh)/-2)}#q2Drawer[data-tab=h],#q2Drawer[data-tab=j],#q2Drawer[data-tab=l]{width:min(48vw,12rem)}#q2Drawer[data-tab=l]{height:auto!important;margin-top:-3.5rem!important}' +
      '#q2Drawer .q2-tabs,#q2Drawer>div:nth-child(1),#q2Drawer>div:nth-child(2),#q2Range{display:none!important}' +
      '#q2Drawer{background:rgba(253,243,221,.97);color:#3b2a10;border:2px solid #b8862b;box-shadow:-4px 0 18px rgba(91,58,18,.35)}' +
      '#q2Drawer .q2-field{background:#fff!important;border:1px solid #c9a24a!important;color:#3b2a10!important}' +
      '#q2Drawer .q2-row{border-bottom:1px solid rgba(184,134,43,.25)}' +
      '#q2Drawer .q2-row:active,#q2Drawer .q2-row.cur{background:rgba(201,162,74,.35)}' +
      '#q2Drawer .q2-am{background:#b8862b}' +
      '#q2Sheet{position:fixed;left:0;right:0;bottom:0;z-index:62;max-height:52vh;display:none;flex-direction:column;background:#fdf3dd;color:#3b2a10;border-top:2px solid #b8862b;border-radius:1rem 1rem 0 0;box-shadow:0 -6px 22px rgba(91,58,18,.4);padding:.6rem .8rem .5rem}#q2Sheet.open{display:flex}' +
      '#q2Sheet .sh-h{display:flex;align-items:center;justify-content:space-between;gap:.5rem;font-weight:800;font-size:.95rem;padding-bottom:.4rem;border-bottom:1px solid rgba(184,134,43,.4)}#q2Sheet .sh-x{border:0;background:rgba(184,134,43,.18);color:#7a1d1d;border-radius:50%;width:2rem;height:2rem;font-size:1rem;cursor:pointer}' +
      '#q2Sheet{direction:ltr}#q2Sheet .sh-b{text-align:left;overflow:auto;padding:.5rem .1rem;font-size:1.02rem;line-height:1.65;white-space:pre-wrap;-webkit-user-select:text;user-select:text}#q2Sheet .sh-b.ar{direction:rtl;font-size:1.15rem;text-align:right}' +
      '#q2Sheet .sh-f{margin-top:.6rem;padding-top:.4rem;border-top:1px dashed rgba(184,134,43,.5);font-size:.82rem;line-height:1.5;opacity:.85}' +
      '#q2Sheet .sh-c{font-size:.68rem;opacity:.65;padding-top:.3rem;text-align:center}' +
      '#q2Rail{position:fixed;top:0;bottom:0;right:0;width:4.2rem;max-width:24vw;z-index:61;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.55rem;background:transparent;pointer-events:none;transform:translateX(110%);transition:transform .2s;direction:ltr}' +
      '#q2Rail.open{transform:none}' +
      '#q2Rail button{pointer-events:auto;width:3.1rem;height:3.1rem;max-width:18vw;max-height:18vw;border-radius:50%;border:2px solid rgba(255,255,255,.9);background:radial-gradient(circle at 35% 30%,#fff,#dfeaf5 70%,#b9cbe0);box-shadow:0 2px 8px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.72rem;line-height:1;color:#7a1d1d;cursor:pointer;padding:0;font-family:inherit}' +
      '#q2Rail button.on{border-color:#f59e0b;box-shadow:0 0 0 2px #f59e0b,0 2px 8px rgba(0,0,0,.4)}' +
      '#q2Rail .ic{font-size:1.35rem}#q2Rail [data-rt=l]{font-size:.7rem;line-height:1.25;flex-direction:column}#q2Rail #q2RInfo{font-size:1.7rem;font-family:Georgia,serif;font-style:italic;color:#1d4e89}' +
      '#q2Drawer .q2-btn{padding:.4rem .7rem;border-radius:.7rem;font-weight:700;font-size:.8rem;cursor:pointer;background:#334155;color:#fff;border:0}' +
      '#q2Drawer .q2-ok{background:#059669}#q2Drawer .q2-am{background:#d97706}' +
      '#q2Drawer .q2-field{padding:.45rem .6rem;border-radius:.6rem;border:1px solid #475569;background:#1e293b;color:#f1f5f9;font-size:.85rem;min-width:0}' +
      '#q2Drawer .q2-tabs{display:flex;gap:.3rem}#q2Drawer .q2-tab{flex:1;padding:.4rem 0;border-radius:.6rem;background:#1e293b;color:#cbd5e1;font-size:.8rem;font-weight:700;text-align:center;cursor:pointer;border:0}' +
      '#q2Drawer .q2-tab.on{background:#d97706;color:#fff}' +
      '#q2Drawer .q2-list{flex:1;overflow:auto;min-height:0}' +
      '#q2Drawer .q2-row{display:flex;justify-content:space-between;gap:.5rem;padding:.5rem .55rem;border-radius:.6rem;cursor:pointer;font-size:.85rem}' +
      '#q2Drawer .q2-row:active,#q2Drawer .q2-row.cur{background:rgba(245,158,11,.25)}' +
      '</style>' +
      '<div id="q2Card" class="w-full max-w-2xl mx-auto select-none">' +
        '<div id="q2Wrap" style="overflow-x:auto;touch-action:pan-x pan-y;background:#fdca9b">' +
          '<div id="q2Pages" style="width:100%"></div>' +
        '</div>' +
      '</div>' +
      '<div id="q2Zoom"><button type="button" id="q2ZMinus" aria-label="A-">A-</button><button type="button" id="q2ZPlus" aria-label="A+">A+</button></div>' +
      '<div id="q2Sheet"><div class="sh-h"><span id="q2ShT"></span><button type="button" class="sh-x" id="q2ShX">✕</button></div><div class="sh-b" id="q2ShB"></div><div class="sh-c" id="q2ShC"></div></div>' +
      '<div id="q2Rail">' +
        '<button type="button" id="q2RClose" aria-label="close"><span class="ic">✕</span></button>' +
        '<button type="button" data-rt="s"></button>' +
        '<button type="button" data-rt="a"></button>' +
        '<button type="button" data-rt="h"></button>' +
        '<button type="button" data-rt="j"></button>' +
        '<button type="button" data-rt="m"><span class="ic">🔖</span></button>' +
        '<button type="button" data-rt="l"></button>' +
        '<button type="button" id="q2RInfo" aria-label="info">i</button>' +
        '<button type="button" id="q2RNight"><span class="ic">🌙</span></button>' +
        '<button type="button" id="q2RHome"><span class="ic">🏠</span></button>' +
      '</div>' +
      '<div id="q2Drawer" aria-hidden="true">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:.4rem">' +
          '<button type="button" id="q2Home" class="q2-btn" style="background:#ecfdf5;color:#047857"></button>' +
          '<button type="button" id="q2Close" class="q2-btn">✕</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:.4rem">' +
          '<input id="q2PageIn" type="number" min="1" max="' + TOTAL + '" class="q2-field" style="width:4.6rem;text-align:center" />' +
          '<button type="button" id="q2GoPage" class="q2-btn q2-ok"></button>' +
          '<button type="button" id="q2Star" class="q2-btn" style="font-size:1.1rem;padding:.2rem .6rem" aria-label="marcador">☆</button>' +
          '<button type="button" id="q2Night" class="q2-btn" style="font-size:1.1rem;padding:.2rem .6rem">🌙</button>' +
        '</div>' +
        '<input id="q2Range" type="range" min="1" max="' + TOTAL + '" value="1" dir="rtl" style="width:100%" />' +
        '<div class="q2-tabs">' +
          '<button type="button" class="q2-tab on" data-t="s"></button>' +
          '<button type="button" class="q2-tab" data-t="h"></button>' +
          '<button type="button" class="q2-tab" data-t="j"></button>' +
          '<button type="button" class="q2-tab" data-t="a"></button>' +
          '<button type="button" class="q2-tab" data-t="m">🔖</button>' +
        '</div>' +
        '<input id="q2Filter" type="text" class="q2-field" />' +
        '<div id="q2MarkAdd" style="display:none;gap:.4rem"><input id="q2Note" type="text" class="q2-field" style="flex:1" /><button type="button" id="q2AddMark" class="q2-btn q2-am"></button></div>' +
        '<div id="q2Results" class="q2-list"></div>' +
      '</div>';

    var tabs = v.querySelectorAll('.q2-tab');
    for (var ti = 0; ti < tabs.length; ti++) {
      tabs[ti].onclick = function () { tab = this.getAttribute('data-t'); renderResults(); };
    }
    $('q2Home').onclick = function () { goHome(); };
    var rbs = v.querySelectorAll('#q2Rail [data-rt]');
    for (var ri = 0; ri < rbs.length; ri++) {
      rbs[ri].onclick = function () {
        var t = this.getAttribute('data-rt'), dr = $('q2Drawer');
        if (dr.classList.contains('open') && tab === t) { panel(false); return; }
        tab = t; panel(true);
      };
    }
    $('q2RInfo').onclick = function () { showInfo(); };
    $('q2RClose').onclick = function () { drawer(false); };
    $('q2RNight').onclick = function () { set(K_NIGHT, get(K_NIGHT) === '1' ? '0' : '1'); applyView(); };
    $('q2RHome').onclick = function () { drawer(false); goHome(); };
    $('q2Close').onclick = function () { drawer(false); };
    $('q2GoPage').onclick = function () {
      var n = parseInt($('q2PageIn').value, 10);
      if (!n || n < 1 || n > TOTAL) { toast(isEs() ? ('Página entre 1 y ' + TOTAL) : ('الصفحة من 1 إلى ' + TOTAL)); return; }
      drawer(false); show(n, true);
    };
    $('q2Filter').oninput = renderResults;
    $('q2Night').onclick = function () { set(K_NIGHT, get(K_NIGHT) === '1' ? '0' : '1'); applyView(); };
    $('q2Range').onchange = function () { drawer(false); show(parseInt(this.value, 10), true); };
    $('q2Star').onclick = function () { toggleMark(); };
    $('q2AddMark').onclick = function () { toggleMark(true); };

    buildPages();
    // El panel lateral se abre con el botón de menú; pulsar sobre la página solo lo cierra si está abierto.
    $('q2ZPlus').onclick = function () { setZoom(zoomLevel() + 0.25, true); };
    $('q2ZMinus').onclick = function () { setZoom(zoomLevel() - 0.25, true); };
    $('q2ShX').onclick = function () { sheet(false); };
    setupLongPress(); setTimeout(ayasReady, 1500);
    $('q2Pages').addEventListener('contextmenu', function (e) { e.preventDefault(); });
    $('q2Pages').addEventListener('click', function () {
      if (Date.now() - pinchAt < 450 || Date.now() - lpAt < 700) return;
      if ($('q2Sheet').classList.contains('open')) { sheet(false); return; }
      drawer(!$('q2Rail').classList.contains('open'));
    });
    setupPinch();
    window.addEventListener('scroll', onScroll, { passive: true });
    applyLabels();
    renderResults();
    return v;
  }

  var tab = 's', pinchAt = 0, lpAt = 0, flat = null;

  // Pulsación larga sobre un aya: muestra el shar7 (árabe) o la tarjama (español) de esa aya.
  function showInfo() {
    var es = trEs(), B = $('q2ShB');
    $('q2Sheet').style.direction = es ? 'ltr' : 'rtl';
    $('q2ShT').textContent = es ? 'Información' : 'معلومات';
    B.className = 'sh-b' + (es ? '' : ' ar'); B.scrollTop = 0;
    B.textContent = es
      ? 'Mantén pulsada una ayah para ver su traducción (ES) o su tafsir (AR).\n\nLa traducción de Muhammad Isa García sigue la numeración de Hafs, mientras que este Mushaf es de Warsh. Por eso algunas ayahs no coinciden en número: en esos casos se muestran juntas las ayas Hafs que corresponden a cada aya Warsh. El significado (ma\'na) sí coincide.\n\nEl tafsir en árabe es «al-Mujtasar fi Tafsir al-Qur\'an al-Karim», del Markaz Tafsir.'
      : 'اضغط مطولًا على الآية لعرض ترجمتها (ES) أو تفسيرها (AR).\n\nترجمة محمد عيسى غارسيا مبنية على ترقيم حفص، بينما هذا المصحف برواية ورش، ولذلك قد لا تتطابق أرقام بعض الآيات؛ وفي هذه الحالة تُعرض آيات حفص المقابلة لكل آية في ورش معًا، والمعنى متطابق.\n\nالتفسير العربي هو «المختصر في تفسير القرآن الكريم» لمركز تفسير للدراسات القرآنية.';
    $('q2ShC').textContent = 'QuranEnc.com'; sheet(true);
  }
  function syncLang() { var b = $('q2RLang'); if (b) b.textContent = trEs() ? 'ES' : 'AR'; }
  function sheet(open) { var e = $('q2Sheet'); if (e) e.classList.toggle('open', !!open); }
  function ayaAtPoint(page, y, x) {
    if (!flat) { flat = []; window.Q2_AYAS.forEach(function (su, si) { su.forEach(function (v, ai) { flat.push([Math.floor(v / 1000000), Math.floor(v / 1000) % 1000, v % 1000, si, ai]); }); }); }
    var LH = 64, MK = 34;
    for (var i = 0; i < flat.length; i++) {
      var f = flat[i]; if (f[0] < page) continue; if (f[0] > page) return i;
      if (y < f[1] - LH / 2 || (Math.abs(y - f[1]) <= LH / 2 && x >= f[2] - MK)) return i;
    }
    return flat.length - 1;
  }
  function loadTr(cb) {
    var es = trEs(), name = es ? 'Q2_TR_ES' : 'Q2_TF_AR';
    if (window[name]) { cb(window[name]); return; }
    var sc = document.createElement('script'); sc.src = es ? 'quran_tarjama_es.js' : 'quran_tafsir_ar.js';
    sc.onload = function () { cb(window[name] || null); };
    sc.onerror = function () { cb(null); };
    document.head.appendChild(sc);
  }
  function showAyaInfo(idx) {
    var f = flat[idx], es = trEs(), sr = quranSurahs[f[3]];
    var title = (es ? sr.nameEs : sr.nameAr) + ' · ' + (es ? 'Ayah ' : 'آية ') + (f[4] + 1);
    var bx = $('q2Pages').childNodes[f[0] - 1].childNodes[3];
    var prev = idx > 0 ? window.Q2_AYAS[flat[idx - 1][3]][flat[idx - 1][4]] : 0;
    glow(bx, window.Q2_AYAS[f[3]][f[4]]);
    var T = $('q2ShT'), B = $('q2ShB'), C = $('q2ShC');
    T.textContent = title; B.className = 'sh-b' + (es ? '' : ' ar'); $('q2Sheet').style.direction = es ? 'ltr' : 'rtl'; B.textContent = '…'; B.scrollTop = 0; C.textContent = ''; sheet(true);
    loadTr(function (data) {
      var rec = data && data[f[3]] && data[f[3]][f[4]];
      B.textContent = ''; B.scrollTop = 0;
      if (!rec) { B.textContent = es ? 'Traducción no disponible.' : 'التفسير غير متوفر بعد.'; return; }
      B.appendChild(document.createTextNode(rec[0]));
      if (rec[1]) { var ft = mk('div', 'sh-f'); ft.textContent = rec[1]; B.appendChild(ft); }
      C.textContent = es ? 'Traducción: Muhammad Isa García · QuranEnc.com · v1.0.2' : 'المختصر في تفسير القرآن الكريم · مركز تفسير للدراسات القرآنية · QuranEnc.com';
    });
  }
  function setupLongPress() {
    var pg = $('q2Pages'), tm = 0, sx = 0, sy = 0;
    function clear() { if (tm) { clearTimeout(tm); tm = 0; } }
    function start(cx, cy) {
      clear(); sx = cx; sy = cy;
      tm = setTimeout(function () {
        tm = 0;
        if (!ayasReady()) return;
        var el = document.elementFromPoint(cx, cy); el = el && el.closest && el.closest('.q2-pg'); if (!el) return;
        var page = Array.prototype.indexOf.call(pg.childNodes, el) + 1, bx = el.childNodes[3], r = bx.getBoundingClientRect();
        var xx = ((cx - r.left) / r.width - 0.07) / 0.86 * 1000, yy = (cy - r.top) / r.height * 1000;
        if (xx < 0 || xx > 1000 || yy < 0 || yy > 1000) return;
        lpAt = Date.now();
        if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e) {} }
        showAyaInfo(ayaAtPoint(page, yy, xx));
      }, 480);
    }
    pg.addEventListener('touchstart', function (e) { if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY); else clear(); }, { passive: true });
    pg.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t && (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10)) clear(); }, { passive: true });
    pg.addEventListener('touchend', clear); pg.addEventListener('touchcancel', clear);
    pg.addEventListener('mousedown', function (e) { if (e.button === 0) start(e.clientX, e.clientY); });
    pg.addEventListener('mousemove', function (e) { if (tm && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) clear(); });
    pg.addEventListener('mouseup', clear);
  }
  function panel(open) {
    var d = $('q2Drawer'); if (!d) return;
    d.classList.toggle('open', !!open);
    d.setAttribute('aria-hidden', open ? 'false' : 'true');
    var rb = document.querySelectorAll('#q2Rail [data-rt]');
    for (var i = 0; i < rb.length; i++) rb[i].classList.toggle('on', !!open && rb[i].getAttribute('data-rt') === tab);
    if (open) renderResults();
  }
  function drawer(open) {
    var r = $('q2Rail'); if (!r) return;
    if (!open) panel(false);
    r.classList.toggle('open', !!open);
    var sh = $('q2Sheet'); if (sh) sh.style.right = open ? '4.4rem' : '0';
    var mb = $('q2Menu'); if (mb) mb.classList.toggle('hid', !!open);
    var zb = $('q2Zoom'); if (zb) zb.classList.toggle('hid', !!open);
  }

  // Zoom con dos dedos (sin botones): la anchura de las páginas cambia y se mantiene el punto central.
  function setupPinch() {
    var wrap = $('q2Wrap'), pg = $('q2Pages'), d0 = 0, z0 = 1, zt = 1;
    function dist(e) { var a = e.touches[0], b = e.touches[1]; return Math.sqrt(Math.pow(a.clientX - b.clientX, 2) + Math.pow(a.clientY - b.clientY, 2)); }
    wrap.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        d0 = dist(e); z0 = zoomLevel(); zt = z0; pinchAt = Date.now();
        // Durante el gesto solo se escala con transform (sin recalcular el diseño de 638 páginas): fluido.
        var ox = wrap.scrollLeft + wrap.clientWidth / 2, oy = window.pageYOffset + window.innerHeight / 2 - listTop();
        pg.style.transformOrigin = ox + 'px ' + oy + 'px';
        pg.style.willChange = 'transform';
      }
    }, { passive: true });
    wrap.addEventListener('touchmove', function (e) {
      if (e.touches.length !== 2 || !d0) return;
      e.preventDefault();
      pinchAt = Date.now();
      zt = Math.min(3, Math.max(1, z0 * dist(e) / d0));
      pg.style.transform = 'scale(' + (zt / z0) + ')';
    }, { passive: false });
    function end() {
      if (!d0) return;
      d0 = 0; pinchAt = Date.now();
      pg.style.transform = ''; pg.style.willChange = ''; pg.style.transformOrigin = '';
      setZoom(zt, true);   // un único recálculo al terminar el gesto
    }
    wrap.addEventListener('touchend', function (e) { if (e.touches.length < 2) end(); }, { passive: true });
    wrap.addEventListener('touchcancel', end, { passive: true });
  }
  function setZoom(z, keepPos) {
    z = Math.min(3, Math.max(1, Math.round(z * 100) / 100));
    var old = zoomLevel();
    if (z === old) return;
    set(K_ZOOM, String(z));
    var pg = $('q2Pages'), wrap = $('q2Wrap'), r = z / old, vh = window.innerHeight;
    var lt = listTop(), y = window.pageYOffset, sl = wrap.scrollLeft, w = wrap.clientWidth;
    var f = (y - lt + vh / 2) / pageH();   // posición del centro de la pantalla en «páginas» (todas miden lo mismo)
    pg.style.width = (z * 100) + '%';
    pg.style.setProperty('--q2z', String(z));
    if (keepPos) {
      programmatic++;
      window.scrollTo(0, Math.max(0, lt + f * pageH() - vh / 2));
      wrap.scrollLeft = (sl + w / 2) * r - w / 2;
      setTimeout(function () { programmatic = Math.max(0, programmatic - 1); }, 120);
    }
  }

  function zoomLevel() { var z = parseFloat(get(K_ZOOM)); return z >= 1 && z <= 3 ? z : 1; }
  function applyView() {
    var pg = $('q2Pages'); if (!pg) return;
    var z = zoomLevel();
    pg.style.width = (z * 100) + '%';
    pg.style.setProperty('--q2z', String(z));
    $('q2Wrap').classList.toggle('q2-night', get(K_NIGHT) === '1');
    $('q2Night').textContent = get(K_NIGHT) === '1' ? '☀️' : '🌙';
  }

  // Lectura continua: 638 huecos de página y solo se cargan las imágenes cercanas a la página actual.
  var KEEP_BEHIND = 3, KEEP_AHEAD = 6, PREFETCH = 10, programmatic = 0;
  function buildPages() {
    var pg = $('q2Pages'); if (!pg || pg.firstChild) return;
    var frag = document.createDocumentFragment();
    for (var i = 1; i <= TOTAL; i++) {
      var d = mk('div', 'q2-pg');
      d.setAttribute('data-p', i);
      d.appendChild(mk('div', 'q2-cad q2-cad1'));
      d.appendChild(mk('div', 'q2-hd'));
      d.appendChild(mk('div', 'q2-cad q2-cad2'));
      d.appendChild(mk('div', 'q2-box'));
      d.appendChild(mk('div', 'q2-num', String(i)));
      frag.appendChild(d);
    }
    pg.appendChild(frag);
    labelHeaders();
    labelMarks();
  }
  // Etiqueta pequeña al lado de la línea donde empieza cada marca (se superpone en el margen ornamental, no empuja la página).
  function labelMarks() {
    var pg = $('q2Pages'); if (!pg || !pg.firstChild) return;
    var es = isEs(), i, old = pg.querySelectorAll('.q2-tag');
    for (i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    for (i = 0; i < pg.childNodes.length; i++) { var bx0 = pg.childNodes[i].childNodes[3]; if (bx0 && !bx0.querySelector('.q2-gut')) { bx0.insertBefore(mk('div', 'q2-gutr'), bx0.firstChild); bx0.insertBefore(mk('div', 'q2-gut'), bx0.firstChild); } }
    for (i = 0; i < DOTS.length; i++) {
      var pgNo = Math.floor(DOTS[i] / 1000), y = DOTS[i] % 1000, n = i + 1, hz = Math.floor(n / 8) + 1, k = n % 8;
      var box = pg.childNodes[pgNo - 1] && pg.childNodes[pgNo - 1].childNodes[3]; if (!box) continue;
      var tg = mk('div', k ? (k == 4 ? 'q2-tag nf' : (k == 2 || k == 6 ? 'q2-tag rb' : 'q2-tag')) : 'q2-tag hz0');
      for (var q = 0; q < SAJDA.length; q++) if (Math.floor(SAJDA[q] / 1000) === pgNo && Math.abs(SAJDA[q] % 1000 - y) < 85) { tg.className += ' up'; break; }
      tg.style.top = (y / 10) + '%';
      tg.innerHTML = k ? '<div class="m">' + (es ? DOT_ES[k] : DOT_AR[k]) + '</div>' : '<div class="m">' + (es ? 'Hizb' : 'حزب') + '</div><div class="n">' + hz + '</div>';
      box.appendChild(tg);
    }
    for (i = 0; i < SAJDA.length; i++) {
      var sp = Math.floor(SAJDA[i] / 1000), sy = SAJDA[i] % 1000;
      var sb = pg.childNodes[sp - 1] && pg.childNodes[sp - 1].childNodes[3]; if (!sb) continue;
      var cls = 'q2-tag sj', j;
      for (j = 0; j < DOTS.length; j++) if (Math.floor(DOTS[j] / 1000) === sp && Math.abs(DOTS[j] % 1000 - sy) < 85) { sy = DOTS[j] % 1000; cls += ' dn'; break; }
      var st = mk('div', cls); st.style.top = (sy / 10) + '%';
      st.innerHTML = '<div class="m">' + (es ? 'Sajda' : 'سجدة') + '</div>';
      sb.appendChild(st);
    }
  }
  // (las sajdas se añaden dentro de labelMarks)
  // Cabecera de cada página (como el lector de referencia): juz | sura | hizb + marca de ثمن
  function labelHeaders() {
    var pg = $('q2Pages'); if (!pg || !pg.firstChild) return;
    var es = isEs();
    for (var i = 1; i <= TOTAL; i++) {
      var hd = pg.childNodes[i - 1].childNodes[1];
      var hz = hizbOf(i), jz = Math.ceil(hz / 2), tm = parseInt(THUMN.charAt(i - 1), 10) || 0;
      var sur = quranSurahs[0];
      for (var k = 0; k < quranSurahs.length; k++) { if (quranSurahs[k].page <= i) sur = quranSurahs[k]; else break; }
      var html = '<span class="q2-ros r">۞</span><span class="q2-ros l">۞</span>' +
        '<span>' + (es ? "Juz' " + jz : 'الجزء ' + JUZ_AR[jz - 1]) + '</span>' +
        '<span>' + (es ? 'Surah ' + sur.nameEs : 'سورة ' + sur.nameAr) + '</span>' +
        '<span>' + '<b class="' + (i > 1 && hz !== hizbOf(i - 1) || i === 1 ? 'q2-hz' : '') + '" style="font-weight:inherit;display:inline-block">' + (es ? 'Hizb ' : 'الحزب ') + hz + '</b>' + (tm ? '<i>' + (es ? THUMN_ES[tm] : THUMN_AR[tm]) + '</i>' : '') + '</span>';
      hd.innerHTML = html;
    }
  }
  function pageH() { var f = $('q2Pages') && $('q2Pages').firstChild; return f ? f.getBoundingClientRect().height || 1 : 1; } // con decimales: offsetHeight redondea y el error se acumula en 638 páginas
  function appHeader(hide) { var hd = document.querySelector('header'); if (hd) hd.style.display = hide ? 'none' : ''; }
  function barBottom() { return 0; }
  function listTop() { var pg = $('q2Pages'); return pg.getBoundingClientRect().top + window.pageYOffset; }
  function loadWindow() {
    var pg = $('q2Pages'); if (!pg) return;
    var lo = clampPage(cur - KEEP_BEHIND), hi = clampPage(cur + KEEP_AHEAD), i;
    // Quitar las lejanas
    for (i = 1; i <= TOTAL; i++) {
      if (i < lo - 2 || i > hi + 2) { var f = pg.childNodes[i - 1].childNodes[3], im0 = f.querySelector('img'); if (im0) f.removeChild(im0); }
    }
    // Cargar primero la página actual y después las más cercanas (así la red atiende antes lo que se ve)
    var order = [];
    for (i = lo; i <= hi; i++) order.push(i);
    order.sort(function (a, b) { return Math.abs(a - cur) - Math.abs(b - cur) || a - b; });
    order.forEach(function (n, k) {
      var d = pg.childNodes[n - 1].childNodes[3];
      if (d.querySelector('img')) return;
      var img = document.createElement('img'); img.alt = ''; img.decoding = 'async';
      if (k < 2) img.fetchPriority = 'high';
      img.src = 'quran_pages/page' + n + '.png'; d.appendChild(img);
    });
    prefetch();
  }
  // Precarga en segundo plano de las páginas siguientes (y alguna anterior): quedan en la caché y aparecen al instante.
  var pre = {}, preTimer = 0;
  function prefetch() {
    clearTimeout(preTimer);
    preTimer = setTimeout(function () {
      var list = [], k;
      for (k = KEEP_AHEAD + 1; k <= KEEP_AHEAD + PREFETCH; k++) list.push(cur + k);
      list.push(cur - KEEP_BEHIND - 1, cur - KEEP_BEHIND - 2);
      list.forEach(function (n) {
        if (n < 1 || n > TOTAL || pre[n]) return;
        pre[n] = 1; var im = new Image(); im.decoding = 'async'; im.src = 'quran_pages/page' + n + '.png';
      });
    }, 400);
  }
  // Aviso al llegar leyendo a la mitad del hizb o al comienzo de un hizb nuevo
  // Solo mientras la página donde empieza un hizb está centrada, su «الحزب N» se pone en blanco y pulsa una vez.
  var litEl = null;
  function notifyMark(prev, now) {
    if (litEl) { litEl.classList.remove('q2-lit', 'q2-pulse'); litEl = null; }
    if (now < 2 || hizbOf(now) === hizbOf(now - 1)) return;
    var pg = $('q2Pages'); if (!pg) return;
    var el = pg.childNodes[now - 1].querySelector('.q2-hz'); if (!el) return;
    el.classList.add('q2-lit', 'q2-pulse');
    litEl = el;
  }
  function setCur(p, notify) {
    var prevPage = cur;
    cur = clampPage(p);
    notifyMark(prevPage, cur);
    set(K_LAST, String(cur));
    $('q2PageIn').value = cur;
    $('q2Range').value = cur;
    updateStar();
    loadWindow();
    var v = $('quran2View');
    if (window.history && window.history.replaceState && v && !v.classList.contains('hidden')) {
      try { window.history.replaceState({ view: 'quran2', page: cur }, '', '#quran2-page-' + cur); } catch (e) {}
    }
  }
  function goTo(p) {
    p = clampPage(p);
    setCur(p);
    programmatic++;
    var ph = pageH(), vh = window.innerHeight, top = listTop() + (p - 1) * ph;
    window.scrollTo(0, Math.max(0, ph < vh ? top - (vh - ph) / 2 : top)); // la página queda centrada (o arriba si no cabe)
    setTimeout(function () { programmatic = Math.max(0, programmatic - 1); }, 120);
  }
  var scrollTimer = 0;
  function onScroll() {
    if (programmatic || scrollTimer) return;
    var v = $('quran2View'); if (!v || v.classList.contains('hidden')) return;
    scrollTimer = setTimeout(function () {
      scrollTimer = 0;
      var y = window.pageYOffset + window.innerHeight / 2 - listTop(); // página que está en el centro de la pantalla
      var p = clampPage(Math.floor(y / pageH()) + 1);
      if (p !== cur) setCur(p, true);
    }, 80);
  }

  function applyLabels() {
    var es = isEs();
    var set_ = function (id, t) { var e = $(id); if (e) e.textContent = t; };
    set_('q2Home', es ? 'Inicio' : 'الرئيسية');
    set_('q2GoPage', es ? 'Ir' : 'اذهب');
    set_('q2AddMark', es ? 'Marcar' : 'علّم');
    var tb = document.querySelectorAll('#q2Drawer .q2-tab');
    var names = { s: es ? 'Surah' : 'السور', h: es ? 'Hizb' : 'الأحزاب', j: es ? "Juz'" : 'الأجزاء', a: es ? 'Ayah' : 'آية' };
    for (var i = 0; i < tb.length; i++) { var k = tb[i].getAttribute('data-t'); if (names[k]) tb[i].textContent = names[k]; }
    var rl = { s: es ? 'Surah' : 'سورة', a: es ? 'Ayah' : 'آية', h: es ? 'Hizb' : 'الأحزاب', j: es ? "Juz'" : 'الأجزاء', l: 'x' };
    var rbl = document.querySelectorAll('#q2Rail [data-rt]');
    for (var q = 0; q < rbl.length; q++) { var kk = rbl[q].getAttribute('data-rt'); if (rl[kk]) { rbl[q].textContent = rl[kk]; if (kk === 'l') rbl[q].innerHTML = '<span>Idioma</span><span>لغة</span>'; } }
    var n = $('q2Note'); if (n) n.placeholder = es ? 'Nota (opcional)' : 'ملاحظة (اختياري)';
    var p = $('q2PageIn'); if (p) p.placeholder = '1…' + TOTAL;
  }

  function surahAt(p) { var s = quranSurahs[0]; for (var k = 0; k < quranSurahs.length; k++) { if (quranSurahs[k].page <= p) s = quranSurahs[k]; else break; } return s; }
  function addRow(box, title, sub, page, isCur) {
    var r = mk('div', 'q2-row' + (isCur ? ' cur' : ''));
    r.appendChild(mk('span', 'font-bold', title));
    if (sub) r.appendChild(mk('span', 'text-xs', sub));
    r.onclick = function () { drawer(false); show(page, true); };
    box.appendChild(r);
  }
  function renderResults() {
    var box = $('q2Results'); if (!box) return;
    var es = isEs(), pageLbl = es ? 'pág. ' : 'ص ';
    var q = norm($('q2Filter').value.trim());
    var tbs = document.querySelectorAll('#q2Drawer .q2-tab');
    for (var i = 0; i < tbs.length; i++) tbs[i].classList.toggle('on', tbs[i].getAttribute('data-t') === tab);
    $('q2Filter').style.display = (tab === 's' || (tab === 'a' && !ayaSurah)) ? '' : 'none';
    $('q2Filter').placeholder = es ? 'Filtrar suras por nombre o número…' : 'ابحث عن سورة بالاسم أو الرقم…';
    $('q2MarkAdd').style.display = tab === 'm' ? 'flex' : 'none';
    var dw = $('q2Drawer'); if (dw) dw.setAttribute('data-tab', tab);
    box.innerHTML = '';
    var hz = hizbOf(cur), jz = Math.ceil(hz / 2), cs = surahAt(cur);
    if (tab === 's') {
      quranSurahs.filter(function (s) {
        return !q || String(s.id) === q || norm(s.nameAr).indexOf(q) !== -1 || norm(s.nameEs).indexOf(q) !== -1;
      }).forEach(function (s) { addRow(box, s.id + ' · ' + (es ? s.nameEs : s.nameAr), pageLbl + s.page, s.page, s.id === cs.id); });
    } else if (tab === 'h') {
      quranAhzab.forEach(function (h) { addRow(box, (es ? 'Hizb ' : 'الحزب ') + h.id, '', h.page, h.id === hz); });
    } else if (tab === 'j') {
      for (var j = 1; j <= 30; j++) {
        var h = quranAhzab[2 * j - 2];
        addRow(box, (es ? "Juz' " : 'جزء ') + j, '', h.page, j === jz);
      }
    } else if (tab === 'l') {
      [['ar', 'العربية'], ['es', 'Español']].forEach(function (L) {
        var r = mk('div', 'q2-row' + ((trEs() ? 'es' : 'ar') === L[0] ? ' cur' : ''));
        r.appendChild(mk('span', 'font-bold', L[1]));
        r.onclick = function () { set(K_TR, L[0]); sheet(false); panel(false); applyLabels(); };
        box.appendChild(r);
      });
    } else if (tab === 'a') { renderAyas(box, q, es, pageLbl); }
    else { renderMarks(); }
  }

  // Ir a una aya: primero se elige la sura y después el número de aya (posiciones en quran_ayas.js).
  var ayaSurah = 0, ayasLoading = false;
  function ayasReady() {
    if (window.Q2_AYAS) return true;
    if (!ayasLoading) {
      ayasLoading = true;
      var sc = document.createElement('script'); sc.src = 'quran_ayas.js';
      sc.onload = function () { renderResults(); };
      sc.onerror = function () { ayasLoading = false; };
      document.head.appendChild(sc);
    }
    return false;
  }
  function renderAyas(box, q, es, pageLbl) {
    if (!ayasReady()) { box.appendChild(mk('div', 'text-sm p-2', '…')); return; }
    if (!ayaSurah) {
      quranSurahs.filter(function (s) {
        return !q || String(s.id) === q || norm(s.nameAr).indexOf(q) !== -1 || norm(s.nameEs).indexOf(q) !== -1;
      }).forEach(function (s) {
        var r = mk('div', 'q2-row'); r.appendChild(mk('span', 'font-bold', s.id + ' · ' + (es ? s.nameEs : s.nameAr)));
        r.appendChild(mk('span', 'text-xs', (window.Q2_AYAS[s.id - 1] || []).length + (es ? ' ayahs' : ' آية')));
        r.onclick = function () { ayaSurah = s.id; $('q2Filter').value = ''; renderResults(); };
        box.appendChild(r);
      });
      return;
    }
    var sr = quranSurahs[ayaSurah - 1], list = window.Q2_AYAS[ayaSurah - 1] || [];
    var back = mk('div', 'q2-row cur'); back.appendChild(mk('span', 'font-bold', '← ' + sr.id + ' · ' + (es ? sr.nameEs : sr.nameAr)));
    back.onclick = function () { ayaSurah = 0; renderResults(); };
    box.appendChild(back);
    var grid = mk('div', ''); grid.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:.35rem;margin-top:.5rem;direction:ltr';
    list.forEach(function (pos, i) {
      var b = mk('button', 'q2-btn', String(i + 1)); b.type = 'button'; b.style.padding = '.45rem 0';
      b.onclick = function () { drawer(false); goToAya(pos, i > 0 ? list[i - 1] : 0); };
      grid.appendChild(b);
    });
    box.appendChild(grid);
  }
  function goToAya(pos, prev) {
    var p = Math.floor(pos / 1000000), y = Math.floor(pos / 1000) % 1000;
    goTo(p);
    var pg = $('q2Pages'), el = pg && pg.childNodes[p - 1], bx = el && el.childNodes[3];
    if (!bx) return;
    var r = bx.getBoundingClientRect();
    programmatic++;
    window.scrollTo(0, Math.max(0, r.top + window.pageYOffset + r.height * y / 1000 - window.innerHeight / 2));
    setTimeout(function () { programmatic = Math.max(0, programmatic - 1); }, 120);
    glow(bx, pos);
  }
  // Luz transparente un instante sobre el aya: empieza justo después del número del aya anterior y acaba en su propio número.
  // Texto de derecha a izquierda: la primera línea va desde el número anterior hacia la izquierda, las intermedias enteras y la última desde la derecha hasta el número del aya.
  // Y (‰) de la primera línea de texto del aya 1 de cada sura (debajo del cuadro del nombre de la sura); -1 = arriba de la página.
  var SURA_START = [391, 345, 366, -1, 478, 891, 351, -1, -1, 222, 443, 390, -1, 804, 537, 341, 283, -1, 480, 135, 576, 465, 447, 286, 869, 172, 439, 606, 666, 668, 538, 955, 791, 348, 136, 351, 478, 481, 665, 786, 599, -1, 730, 674, 727, 729, 804, 487, 303, -1, -1, 131, 865, 959, 151, 667, 628, 149, -1, -1, 668, 667, 451, -1, 139, 533, 731, 919, 602, -1, 280, 406, 730, 599, -1, 600, 923, 920, 906, 738, 216, 348, 219, 927, 142, 337, 139, -1, 144, 531, 473, 210, 143, 666, 129, 674, 502, -1, -1, 584, 193, 825, 367, 751, 350, 923, 178, 674, -1, 419, 783, 293, 473, 785];
  var posIdx = null;
  function glow(bx, pos) {
    if (!window.Q2_AYAS) return;
    var old = document.querySelectorAll('#q2Pages .q2-hl'), i;
    for (i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    if (!posIdx) { posIdx = {}; window.Q2_AYAS.forEach(function (su, si) { su.forEach(function (v, ai) { posIdx[v] = [si, ai]; }); }); }
    var ix = posIdx[pos]; if (!ix) return;
    var si = ix[0], ai = ix[1], prev = 0;
    if (ai > 0) prev = window.Q2_AYAS[si][ai - 1]; else if (si > 0) prev = window.Q2_AYAS[si - 1][window.Q2_AYAS[si - 1].length - 1];
    var p = Math.floor(pos / 1000000), ye = Math.floor(pos / 1000) % 1000, xe = pos % 1000;
    var LH = 64, MK = 34, TOP = 38, BOT = 934;
    function seg(pg, ys, xs, yEnd, xEnd) {       // xEnd null = hasta el final de la página
      var el = $('q2Pages').childNodes[pg - 1], b = el && el.childNodes[3]; if (!b) return;
      var L = pg <= 2 ? 200 : 40, R = pg <= 2 ? 805 : 975;
      if (xs === null) xs = R;
      var n = Math.max(1, Math.round((yEnd - ys) / LH) + 1), k, boxes = [];
      if (yEnd < ys) { ys = yEnd; xs = R; n = 1; }
      for (k = 0; k < n; k++) {
        var yc = n === 1 ? yEnd : ys + k * (yEnd - ys) / (n - 1);
        var right = k === 0 ? xs : R, left = (k === n - 1 && xEnd !== null) ? xEnd - MK : L;
        if (right > left) boxes.push([yc, left, right]);
      }
      var wrap = mk('div', 'q2-hl');
      boxes.forEach(function (bb) {
        var d = mk('div', 'q2-hr');
        d.style.top = ((bb[0] - LH / 2) / 10) + '%'; d.style.height = (LH / 10) + '%';
        d.style.left = (bb[1] / 10) + '%'; d.style.width = ((bb[2] - bb[1]) / 10) + '%';
        wrap.appendChild(d);
      });
      b.appendChild(wrap);
      setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 2300);
    }
    if (ai === 0) {                                // primer aya de la sura: empieza debajo del cuadro con el nombre
      var y0 = SURA_START[si]; if (y0 > ye + 32) y0 = ye; seg(p, y0 >= 0 ? y0 : TOP, null, ye, xe);
      return;
    }
    var pp = Math.floor(prev / 1000000), py = Math.floor(prev / 1000) % 1000, px = prev % 1000;
    var xs = px - MK, ys = py;
    if (pp === p) {
      if (xs < 40 + 70) { ys += LH; xs = null; }
      seg(p, ys, xs, ye, xe);
    } else {                                       // el aya empieza en una página anterior y acaba en esta
      if (xs < 40 + 70) { ys += LH; xs = null; }
      if (ys <= BOT + LH / 2) seg(pp, ys, xs, BOT, null);
      seg(p, TOP, null, ye, xe);
    }
  }

  function isMarked(p) { return marks().some(function (m) { return m.page === p; }); }
  function toggleMark(withNote) {
    var m = marks(), i = -1;
    m.forEach(function (x, k) { if (x.page === cur) i = k; });
    if (i >= 0 && !withNote) { m.splice(i, 1); toast(isEs() ? 'Marcador quitado' : 'أُزيلت العلامة'); }
    else {
      var note = ($('q2Note') && $('q2Note').value || '').trim();
      if (i >= 0) m[i].note = note || m[i].note; else m.push({ page: cur, note: note, t: Date.now() });
      if ($('q2Note')) $('q2Note').value = '';
      toast(isEs() ? 'Marcador guardado' : 'تم حفظ العلامة');
    }
    saveMarks(m); updateStar(); renderMarks();
  }
  function updateStar() { var s = $('q2Star'); if (s) s.textContent = isMarked(cur) ? '★' : '☆'; }
  function renderMarks() {
    var box = $('q2Results'); if (!box || tab !== 'm') return;
    box.innerHTML = '';
    var m = marks().sort(function (a, b) { return a.page - b.page; });
    if (!m.length) { box.appendChild(mk('div', 'text-sm p-2', isEs() ? 'Sin marcadores todavía.' : 'لا توجد علامات بعد.')); return; }
    m.forEach(function (x) {
      var r = mk('div', 'q2-row');
      var l = mk('span', 'flex-1');
      l.appendChild(mk('span', 'font-bold', (isEs() ? 'Pág. ' : 'ص ') + x.page + ' · ' + (isEs() ? surahAt(x.page).nameEs : surahAt(x.page).nameAr)));
      if (x.note) l.appendChild(mk('span', 'block text-xs', x.note));
      var del = mk('span', 'font-bold px-2', '✕');
      del.style.color = '#fb7185';
      del.onclick = function (e) { e.stopPropagation(); saveMarks(marks().filter(function (y) { return y.page !== x.page; })); updateStar(); renderMarks(); };
      r.appendChild(l); r.appendChild(del);
      r.onclick = function () { drawer(false); show(x.page, true); };
      box.appendChild(r);
    });
  }

  function show(p, scrollTop, fromRange) {
    var v = ensureView(); if (!v) return;
    if (scrollTop === false) { setCur(p); return; }
    goTo(p);
  }

  function open(page, push) {
    if (!adminOk()) return;
    var v = ensureView(); if (!v) return;
    hideAllViews();
    appHeader(true);
    v.classList.remove('hidden');
    applyLabels();
    applyView();
    var start = page || parseInt(get(K_LAST), 10) || parseInt(get('quran_last_page_v1'), 10) || 1;
    if (push && window.history && window.history.pushState) {
      try { window.history.pushState({ view: 'quran2', page: clampPage(start) }, '', '#quran2-page-' + clampPage(start)); } catch (e) {}
    }
    setTimeout(function () { show(start, true); }, 0);
  }
  window.showQuran2 = function (page) { open(page, true); };

  var origHide = window.hideAllViews;
  window.hideAllViews = function () {
    origHide.apply(this, arguments);
    try { drawer(false); appHeader(false); } catch (e) {}
    var v = $('quran2View'); if (v) v.classList.add('hidden');
  };
  window.addEventListener('popstate', function (e) {
    var st = e.state;
    if (st && st.view === 'quran2') {
      e.stopImmediatePropagation();
      if (adminOk()) open(st.page, false); else goHome(true);
    }
  }, true);

  // Tarjeta en la pantalla principal, justo después de la de «القرآن الكريم». Solo en modo admin.
  function ensureHomeCard() {
    var base = document.querySelector('#homeView button[onclick="showQuranView()"]');
    var card = $('q2HomeCard');
    if (true) { if (card) card.remove(); return; } // oculto: sustituido por el mushaf de Madina
    if (!base || !base.parentNode) return;
    if (!card) {
      card = mk('button', base.className.replace(/from-amber-600|to-amber-800|hover:from-amber-700/g, '').trim());
      card.id = 'q2HomeCard';
      card.type = 'button';
      card.style.cssText = 'background: linear-gradient(135deg, #b45309, #78350f) !important;';
      card.onclick = function () { open(null, true); };
      base.parentNode.insertBefore(card, base.nextSibling);
    }
    var es = isEs();
    card.innerHTML = '<span class="home-icon-wrap"><img src="Iconos/Quran.webp" alt="" class="home-category-icon" loading="lazy" decoding="async"></span>' +
      '<span class="block"><span class="block text-lg sm:text-xl font-extrabold"></span><span class="block text-amber-100 text-xs mt-0.5 line-clamp-1"></span></span>';
    var sp = card.querySelectorAll('span.block span.block');
    sp[0].textContent = es ? 'Corán (nuevo) ⚙️' : 'القرآن الكريم (جديد) ⚙️';
    sp[1].textContent = es ? 'Prueba: lectura continua y panel lateral' : 'تجريبي: قراءة متواصلة ولوحة جانبية';
  }

  var origLang = window.applyLanguageUI;
  if (typeof origLang === 'function') {
    window.applyLanguageUI = function () {
      var r = origLang.apply(this, arguments);
      try { ensureHomeCard(); applyLabels(); labelHeaders(); labelMarks(); renderResults(); var v = $('quran2View'); if (v && !v.classList.contains('hidden')) setCur(cur); } catch (e) {}
      return r;
    };
  }
  window.addEventListener('zad-admin', function () { try { ensureHomeCard(); } catch (e) {} });
  function init() { ensureHomeCard(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
