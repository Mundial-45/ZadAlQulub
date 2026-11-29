# Fiqh as-Sunnah — plan y seguimiento (trabajo nocturno)

Objetivo: tener la sección **Fiqh as-Sunnah** completa (árabe + español), corregida y con hadices verificados.
La sección es solo para modo admin (`fiqh_admin.js` carga los libros bajo demanda).

## Reglas
- ALEYAS: texto árabe en riwaya de Hafs 'an 'Asim (rasm uzmaní), copiado literal de una fuente fiable (el Corán de la app / quran.com / Tanzil), con sura:aleya. Traducción al español: la de Isa García tal como está en QuranEnc (quranenc.com, traducción española), literal, sin reescribir ni mezclar. Comprobar cada aleya contra esas dos fuentes.
- FUENTES: solo fuentes de Ahl as-Sunna wa-l-Yama'a (sunníes): Dorar.net, Sunnah.com, IslamWeb, Shamela/Waqfeya (libros de ulemas sunníes reconocidos, p. ej. Fiqh as-Sunna de Sayyid Sabiq, con las tahqiq/tajrij de al-Albani), islamqa, fatwas de comités sunníes. Nada de fuentes chiíes, ahmadíes, ni sitios sin atribución. Para cada punto de desacuerdo entre las cuatro escuelas, indicarlo como está en la fuente.
- Commits SIN líneas de atribución de Claude ni "Co-Authored-By". Mensaje corto en español. Push directo a la rama principal.
- No tocar nada fuera de `fiqh-alsunnah/`, `fiqh_admin.js` y los estilos `.fiqh-*` / `#fiqhView` salvo que sea imprescindible.
- Nunca dejar un archivo con error de sintaxis: `node --check fiqh-alsunnah/*.js` antes de cada commit.
- No inventar nada. Texto árabe de fuente fiable; si no se puede verificar, marcarlo en este archivo (sección "Pendiente de verificar") y no publicarlo como verificado.
- Hadices y atsar: comprobar texto, fuente y grado en Dorar.net y Sunnah.com (skill `dorar-hadith-check`). Cualquier discrepancia se anota aquí.
- La traducción al español la hace Claude a partir del árabe; los versículos coránicos con la traducción ya usada en la app (Isa García) cuando exista.
- Sumar `?v=` nuevo al cargar scripts si hace falta, y subir la versión de caché en `sw.js` (`zad-vNNN`) en cada commit que toque archivos de la app.
- Fuentes usadas: anotarlas por libro en la tabla de abajo.

## Formato de datos (ver `tahara.js` como modelo completo)
`window.FiqhBooks.<id> = { id, title:{ar,es}, intro:{ar,es}, sections:[ { id, title, intro?, topics:[ { id, title, summary, content:{ar:[{heading,text}], es:[{heading,text}]}, issues? } ] } ] }`.
Los libros esqueleto (salah, zakat, siyam, hajj) solo tienen `summary`: hay que añadir `content` a cada tema.

## Índice de Fiqh as-Sunnah (Sayyid Sabiq)
Fuente del índice: Shamela, https://shamela.ws/book/9486 (دار الكتاب العربي، بيروت، ط3 1397هـ; numeración conforme a la edición impresa), "فهرس الموضوعات". 66 temas de primer nivel, en este orden. Solo se fijaron los temas de primer nivel; los títulos de capítulos (باب) de cada uno se listarán al empezar cada libro.

| # | Árabe | Español (orientativo) | id propuesto | Estado |
|---|---|---|---|---|
| 1 | مقدمة | Introducción | muqaddima | por crear |
| 2 | الطهارة | Purificación | tahara | contenido (Dorar); revisar |
| 3 | الصلاة | Oración | salah | hasta sesión 19 parcial (sesión 19: +4 temas hasta Sabiq p. 171, págs. web 164-171: صفة الجلوس للتشهد، التشهد الأول، الصلاة على النبي، الدعاء قبل السلام; sigue «الأذكار والأدعية بعد السلام» (web p.171, ap. 20)); (sesión 18: +4 temas hasta Sabiq p. 169, págs. web 159-164: هيئة السجود، مقدار السجود وأذكاره، الجلوس بين السجدتين والدعاء، جلسة الاستراحة; sigue «صفة الجلوس للتشهد»); (sesión 17: +5 temas hasta Sabiq pp. 159-160, págs. web 155-159: تكبيرات الانتقال، هيئات الركوع، الذكر في الركوع، أذكار الرفع، الهوي إلى السجود; sigue «هيئة السجود»): 12 temas con contenido (Sabiq pp. 90-100 de la ed. impresa; págs. web 85-100: منزلة الصلاة، حكم تارك الصلاة، على من تجب، الإشارات القرآنية، الظهر والإبراد، العصر، المغرب، العشاء، الصبح، إدراك ركعة، النوم عن الصلاة، الأوقات المنهي عنها); resto esqueleto | Shamela 9486, págs. web 85-93 (النص); aleyas: QuranEnc API spanish_garcia (Hafs/Isa García) | (sesión 16: págs. web 147-154; continuar desde https://shamela.ws/book/9486/155, تكبيرات الانتقال) Continuar desde https://shamela.ws/book/9486/111 (después de دعاء أم سلمة عند أذان المغرب, p.110), luego شروط الصلاة، كيفية الصلاة... Hadices tal como los atribuye Sabiq, sin verificar en Dorar/Sunnah.com (ver pendiente) |
| 4 | الزكاة | Zakat | zakat | esqueleto |
| 5 | الصيام | Ayuno | siyam | esqueleto |
| 6 | الجنائز | Funerales | janaiz | por crear |
| 7 | الذكر | Dhikr (recuerdo de Allah) | dhikr | por crear |
| 8 | الحج | Hajj y Umra | hajj | esqueleto |
| 9 | الزواج | Matrimonio | zawaj | por crear |
| 10 | الطلاق | Divorcio | talaq | por crear |
| 11 | الخلع | Jul' | khul | por crear |
| 12 | الظهار | Zihar | zihar | por crear |
| 13 | الفسخ | Anulación del matrimonio | faskh | por crear |
| 14 | اللعان | Li'an | liaan | por crear |
| 15 | العدة | 'Idda | idda | por crear |
| 16 | الحضانة | Custodia de los hijos | hadana | por crear |
| 17 | الحدود | Hudud | hudud | por crear |
| 18 | الجنايات | Delitos / qisas | jinayat | por crear |
| 19 | القسامة | Qasama | qasama | por crear |
| 20 | التعزير | Ta'zir | taazir | por crear |
| 21 | الجهاد | Yihad | jihad | por crear |
| 22 | الأيمان | Juramentos | aymaan | por crear |
| 23 | النذر | Votos | nadhr | por crear |
| 24 | البيع | Compraventa | bayc | por crear |
| 25 | البيوع | Tipos de ventas | buyu | por crear |
| 26 | السلم | Salam | salam | por crear |
| 27 | الربا | Riba | riba | por crear |
| 28 | القرض | Préstamo | qard | por crear |
| 29 | الرهن | Prenda | rahn | por crear |
| 30 | المزارعة | Muzara'a | muzaraa | por crear |
| 31 | إحياء الموات | Cultivo de tierra muerta | ihyaa | por crear |
| 32 | الإجارة | Arrendamiento | ijara | por crear |
| 33 | المضاربة | Mudaraba | mudaraba | por crear |
| 34 | الحوالة | Traspaso de deuda | hawala | por crear |
| 35 | الشفعة | Shuf'a | shufa | por crear |
| 36 | الوكالة | Representación | wakala | por crear |
| 37 | العارية | Préstamo de uso | ariya | por crear |
| 38 | الوديعة | Depósito | wadia | por crear |
| 39 | الغصب | Usurpación | ghasb | por crear |
| 40 | اللقيط | Niño expósito | laqit | por crear |
| 41 | اللقطة | Objeto hallado | luqata | por crear |
| 42 | الأطعمة | Alimentos | atima | por crear |
| 43 | الذكاة الشرعية | Sacrificio lícito | dhakat | por crear |
| 44 | الصيد | Caza | sayd | por crear |
| 45 | الأضحية | Udhiya | udhiya | por crear |
| 46 | العقيقة | 'Aqiqa | aqiqa | por crear |
| 47 | الكفالة | Fianza | kafala | por crear |
| 48 | المساقاة | Musaqa | musaqa | por crear |
| 49 | الجعالة | Ju'ala | jaala | por crear |
| 50 | الشركة | Sociedad | sharika | por crear |
| 51 | الصلح | Reconciliación | sulh | por crear |
| 52 | القضاء | Judicatura | qada | por crear |
| 53 | الدعاوى والبينات | Demandas y pruebas | dawa | por crear |
| 54 | الإقرار | Reconocimiento | iqrar | por crear |
| 55 | الشهادة | Testimonio | shahada | por crear |
| 56 | اليمين | Juramento judicial | yamin | por crear |
| 57 | الإكراه | Coacción | ikrah | por crear |
| 58 | اللباس | Vestimenta | libas | por crear |
| 59 | المسابقة | Competiciones | musabaqa | por crear |
| 60 | الوقف | Waqf | waqf | por crear |
| 61 | الهبة | Donación | hiba | por crear |
| 62 | العمرى | 'Umra (cesión vitalicia) | umra_hiba | por crear |
| 63 | الرقبى | Ruqba | ruqba | por crear |
| 64 | الحجر | Interdicción | hajr | por crear |
| 65 | الوصية | Testamento | wasiyya | por crear |
| 66 | الفرائض | Herencias | faraid | por crear |

Notas del índice:
- "البيع" (24) y "البيوع" (25) figuran como entradas separadas en Shamela.
- I'tikaf no aparece como tema de primer nivel en el índice de Shamela; probablemente es un capítulo dentro de الصيام (por confirmar al abordar siyam). Hasta entonces `itikaf` queda como subapartado de siyam.
- Orden recomendado de trabajo: seguir el orden del índice (tahara → salah → zakat → siyam → janaiz → dhikr → hajj → ...).

## Libros
| Libro | id | Estado | Fuente del texto | Notas |
|---|---|---|---|---|
| Purificación | tahara | contenido completo (basado en la Enciclopedia Fiqhiyya de Dorar); revisar hadices y traducción | Dorar.net | |
| Oración | salah | parcial: 25 temas (hasta رفع اليدين, Sabiq pp. 138-143 págs. web 133-138); antes: 10 temas con contenido (Sabiq, págs. web 85-100: مكانة الصلاة، حكم تارك الصلاة، على من تجب، الإشارات القرآنية، وقت الظهر والإبراد، العصر، المغرب، العشاء، الصبح، إدراك ركعة); resto esqueleto | Shamela 9486, págs. web 85-100 (النص); aleyas: QuranEnc API spanish_garcia (Hafs/Isa García) | Continuar desde https://shamela.ws/book/9486/111 (después de دعاء أم سلمة عند أذان المغرب, p.110), luego شروط الصلاة، كيفية الصلاة... Hadices tal como los atribuye Sabiq, sin verificar en Dorar/Sunnah.com (ver pendiente) |
| Zakat | zakat | esqueleto | pendiente (Shamela 9486, tema 4) | |
| Ayuno | siyam | esqueleto | pendiente (Shamela 9486, tema 5) | |
| Hajj y Umra | hajj | esqueleto | pendiente (Shamela 9486, tema 8) | |
| Funerales (Janaiz) | janaiz | por crear | pendiente (Shamela 9486, tema 6) | |
| Resto | — | ver índice arriba | pendiente | |

## Registro de sesiones
(Cada sesión añade una línea: fecha/hora, qué se hizo, qué queda.)
- 2026-11-28: fijado el índice completo (66 temas de primer nivel, fuente Shamela 9486) en este archivo. No se tocaron archivos de la app (sin cambio de sw.js). Queda: empezar por salah (listar capítulos desde Shamela, añadir `content` árabe + español con hadices verificados), luego zakat, siyam, janaiz...
- 2026-11-28 (sesión 2): intento de salah sin éxito: Shamela, Dorar, Sunnah.com y QuranEnc no son accesibles desde el entorno (curl sin red; WebFetch con permiso sin respuesta). No se añadió contenido ni se tocó la app. Queda todo igual: salah primero.
- 2026-11-28 (sesión 3, 20:37 UTC): de nuevo bloqueados (proxy 403) shamela.ws, dorar.net, sunnah.com, quranenc.com e islamweb.net; WebSearch solo devuelve enlaces sin texto. No se añadió contenido ni se tocó la app. Queda todo igual: salah primero. Hace falta permitir esos dominios en Ajustes > Capacidades de claude.ai.
- 2026-11-28 (sesión 4): mismo bloqueo (proxy 403) en shamela.ws, dorar.net, sunnah.com, quranenc.com e islamweb.net. Sin fuente verificable no se añadió contenido ni se tocó la app (sin cambio de sw.js). Queda todo igual: salah primero; hay que permitir esos dominios en Ajustes > Capacidades de claude.ai.
- 2026-11-28 (sesión 5): Shamela y QuranEnc ya accesibles (Dorar y Sunnah.com siguen en 403/Cloudflare). salah: añadidos 4 temas con árabe de Sabiq (Shamela págs. 85-93) y traducción propia; aleyas literales de QuranEnc. Correcciones de erratas de la edición digital: «الوتر واجب» (la web trae «واحد»), «أبو محمد» (trae «أو محمد»), hamzas normalizadas. sw.js zad-v143, fiqh_admin.js ?v=20261128c. Queda: salah desde pág. 94 (وقت الظهر) en adelante, luego zakat...

- 2026-11-28 (sesión 6): salah, pp. 94-100 de Shamela (tiempos del dhuhr con el ibrad, asr con aleya 2:238 de QuranEnc, magrib, isha, subh, idrak de una rak'a): 6 temas con árabe de Sabiq y traducción propia. Erratas corregidas de la edición digital: «ترجيح» (trae «رجيح»), «وذهب المحققون» (trae «وذهبت»), «أو تحدث» (trae «أو أو»), hamzas normalizadas. sw.js zad-v144, fiqh_admin.js ?v=20261128d. Dorar/Sunnah.com no consultados (hadices sin cotejar). Quitado «en curso». Queda: salah desde pág. 100 (النوم عن الصلاة أو نسيانها), luego zakat...
- 2026-11-28 (sesión 7): salah, págs. 100-103 de Shamela: 2 temas nuevos (النوم عن الصلاة أو نسيانها; الأوقات المنهي عن الصلاة فيها con las opiniones de las escuelas) con árabe de Sabiq y traducción propia. Erratas corregidas de la edición digital: «سربنا»→«سرينا», «بلال»→«بلالا», «الفي»→«الفيء», «والنقل»→«والنفل», «أدركتالناس»→«أدركت الناس», «ابن الوليد/ابن المسيب»→«بن», hamzas normalizadas. Las notas al pie van al final del texto con numeración corrida (6, 7 donde la fuente reinicia en 1). sw.js zad-v146, fiqh_admin.js ?v=20261128e. Dorar/Sunnah.com no consultados. Queda: salah desde pág. 103 (التطوع بعد طلوع الفجر), luego الأذان، شروط الصلاة..., zakat...

- 2026-11-28 (sesión 8): salah, págs. 103-110 de Shamela: 7 temas nuevos (التطوع بعد الفجر، التطوع أثناء الإقامة، الأذان وفضله، سبب مشروعيته، كيفية الأذان والتثويب، كيفية الإقامة، الذكر والدعاء عند الأذان) con árabe de Sabiq y traducción propia; nueva sección «الأذان والإقامة». Erratas corregidas de la edición digital: «وليس وليس», «الموذن»→«المؤذن», «من قبله»→«من قلبه», «مد صوته»→«مدى صوته», «عبد الله بن عبد ربه»→«عبد الله بن زيد بن عبد ربه», «ولو ابن خزيمة»→«رواه ابن خزيمة», hamzas normalizadas. sw.js zad-v147, fiqh_admin.js ?v=20261128f. Dorar/Sunnah.com no consultados. Queda: salah desde p.110 (دعاء أم سلمة y siguientes), شروط الصلاة..., zakat...

- 2026-11-28 (sesión 9, 23:10 UTC): salah, págs. web 110-120 de Shamela (ids 110-115): añadido el hadiz de Umm Salama al tema adhan-dhikr y 6 temas nuevos en «الأذان والإقامة» (الذكر عند الإقامة، صفات المؤذن، وقت الأذان والفصل، من يقيم ومتى يقام، الخروج بعد الأذان والأذان للفائتة، أذان النساء/مسجد صلي فيه/الفصل بين الإقامة والصلاة) con árabe de Sabiq y traducción propia. Erratas corregidas: «طافة»→«طاقة», «إقامهتم»→«إقامتهم», «حي الصلاة»→«حي على الصلاة», «ابن عبد الرحمن»→«بن», «إذ أمكن»→«إذا أمكن», «ويحذر»→«ويحدر», hamzas normalizadas. sw.js zad-v148, fiqh_admin.js ?v=20261128g. Dorar/Sunnah.com no consultados. Queda: salah desde p.120 (después de الفصل بين الإقامة والصلاة): شروط الصلاة، كيفية الصلاة..., luego zakat...

- 2026-11-28 (sesión 10, 23:50 UTC): salah, págs. web 116-120 de Shamela (ids 116-120 = pp. impresas 121-124): 1 tema nuevo en «الأذان والإقامة» (أذان غير المؤذن الراتب وما أضيف إلى الأذان) y nueva sección «شروط الصلاة» con 2 temas (العلم بدخول الوقت y الطهارة del hadaz con 5:6; طهارة البدن والثوب والمكان con 74:4 y Shawkani/Rawda). Aleyas literales de QuranEnc (spanish_garcia). Erratas corregidas: «بكز»→«بكر», «باختيار الثقة»→«باخبار الثقة», «ناقض»→«ناقش», «وإما أن صلاته»→«وأما أن», «١٥ - الجهر»→«5 - الجهر», «بليل كثير» (nota 1), hamzas normalizadas. sw.js zad-v149, fiqh_admin.js ?v=20261128h. Dorar/Sunnah.com no consultados. Queda: salah desde p.125 impresa (id 120: 4. سترة العورة, حد العورة...), luego استقبال القبلة, النية, كيفية الصلاة..., zakat...

- 2026-11-29 (sesión 11, 00:30 UTC): salah, págs. web 120-126 de Shamela (pp. impresas 125-129): 5 temas nuevos en «شروط الصلاة» (سترة العورة وحد عورة الرجل con 7:31 y las dos posturas sobre el muslo; حد عورة المرأة con 24:31; ما يجب وما يستحب de ropa y كشف الرأس; استقبال القبلة con 2:144 y 2:286; متى يسقط الاستقبال con 2:115 y 2:239). Aleyas literales de QuranEnc (spanish_garcia; se citan fragmentos literales, sin la nota al pie). Erratas corregidas de la edición digital: «يوخ»→«يوم», «قس بن شماس»→«قيس», «حبير»→«جبير», «في تاريخ»→«في تاريخه», «عبد الرازق»→«عبد الرزاق», «ما صلاة»→«ما صلى», «أنزل عليه الله قرآن»→«أنزل عليه الليلة قرآن», «وقرأه البخاري»→«وقواه البخاري», hamzas normalizadas. sw.js zad-v150, fiqh_admin.js ?v=20261129a. Dorar/Sunnah.com no consultados. Queda: salah desde p.129 impresa (id 126, [كيفية الصلاة]: hadiz de Abu Malik al-Ash'ari y el del «musi' salatahu»), luego النية، صفة الصلاة..., zakat...

- 2026-11-29 (sesión 12): salah, págs. web 126-132 de Shamela (pp. impresas 131-137): 1 tema nuevo en «صفة الصلاة» (حديث أبي مالك الأشعري y حديث المسيء صلاته) y nueva sección «فرائض الصلاة» con 6 temas (النية con 98:5; تكبيرة الإحرام; القيام con 2:238; قراءة الفاتحة y las tres posturas sobre la basmala; من لم يحسن القراءة; الركوع con 22:77). Aleyas literales de QuranEnc (spanish_garcia; fragmentos donde Sabiq cita parte). Erratas corregidas de la edición digital: «التفظ»→«التلفظ», «رايحة»→«رابحة», «عمر بن حصين»→«عمران», «عبد الله بن عمر»→«عمرو» (hadiz de la oración sentado), «منذلين»→«متذللين», «لا تعلق بها»→«لا تعلق لها», «إعانة اللهفان»→«إغاثة اللهفان», «معتركا لاهل», «والنسائي والبيهقي»→«ورواه», hamzas normalizadas. sw.js zad-v151, fiqh_admin.js ?v=20261129b. Dorar/Sunnah.com no consultados. Queda: salah desde id 132 (después del ruku‘: الاعتدال، السجود، الجلوس والتشهد...), luego sunan, zakat...

- 2026-11-29 (sesión 13, 01:10 UTC): salah, págs. web 133-138 de Shamela (pp. impresas 138-143): 4 temas nuevos en «فرائض الصلاة» (الاعتدال بعد الركوع; السجود y sus siete miembros; القعود الأخير والتشهد con las versiones de Ibn Mas‘ud, Ibn ‘Abbas y ‘Umar; السلام con la discusión de una o dos taslimas) y nueva sección «سنن الصلاة» con 1 tema (رفع اليدين: takbir, ruku‘, levantarse). Sin aleyas nuevas. Erratas corregidas de la edición digital: «أذكيه»→«أذنيه», «البلاد التاسعة»→«الشاسعة», «ويقيه»→«يفيد», «ولاى رفعهما»→«ولا يرفعهما», «ابن المدايني»→«ابن المديني», «التسليمتين أصح»→«التسليمتان», «لا ينظر إلى صلاة»→«لا ينظر [الله] إلى صلاة» (glosa entre corchetes), hamzas normalizadas. sw.js zad-v152, fiqh_admin.js ?v=20261129c. Dorar/Sunnah.com no consultados. Queda: salah desde id 138 (después de رفع اليدين en ruku‘: la cuarta elevación, وضع اليمنى على اليسرى، دعاء الاستفتاح...), luego el resto de sunan, zakat...

- 2026-11-29 (sesión 14, 02:00 UTC): salah, págs. web 138-143 de Shamela (pp. impresas 143-148): completado رفع اليدين (la frase de Ibn Hibban estaba truncada: «هذا أحسن خبر روى أهل الكوفة…»; añadidos la respuesta sobre Ibn Mas‘ud/az-Zayla‘i, la cuarta elevación y la igualdad de la mujer) y 2 temas nuevos en «سنن الصلاة»: وضع اليمين على الشمال (Sahl, Yabir, Hulb, Wa’il; lugar de las manos) y دعاء الاستفتاح والاستعاذة (8 invocaciones; 16:98 y fragmento 5:6 de QuranEnc spanish_garcia, literales). Erratas corregidas de la edición digital: «رصغها»→«رسغها», «الصراع»→«الصرع», «الكثير»→«الكبر» (nafj), «كبيرة»→«تكبيرة», hamzas normalizadas. sw.js zad-v153, fiqh_admin.js ?v=20261129d. Dorar/Sunnah.com no consultados. Queda: salah desde pág. 143 (الاستعاذة ya hecha; siguen التأمين، قراءة ما تيسر من القرآن، الجهر والإسرار، ...), luego el resto de sunan, zakat...

- 2026-11-29 (sesión 15, 02:10 UTC): salah, págs. web 143-147 de Shamela (pp. impresas 148-152): 3 temas nuevos en «سنن الصلاة» (الاستعاذة في الركعة الأولى فقط con Ibn al-Qayyim y Shawkani; التأمين con sus hadices y la coincidencia con el imam; القراءة بعد الفاتحة con Abu Qatada, Sa‘d en Kufa, Abu Hurayra, Ibn ‘Abbas, el imam de Quba’). Sin aleyas nuevas. Erratas corregidas de la edición digital: «ليش»→«ليس», «ولفط»→«ولفظ», «دعاه»→«معناه», «فإنا رأيته»→«فأنا», «ومن وراء»→«ومن وراءه», «لا تحسن» añadido en la queja contra Sa‘d según el sentido (la web: «تصلي»), hamzas normalizadas. sw.js zad-v154, fiqh_admin.js ?v=20261129e. Dorar/Sunnah.com no consultados. Queda: salah desde p.147 (hadiz del hombre de Yuhayna con «إذا زلزلت»; luego الجهر والإسرار، التكبير للانتقال، ...), resto de sunan, zakat...
- 2026-11-29 (sesión 16, 02:40 UTC): salah, págs. web 147-154 de Shamela (pp. impresas 152-159): completado el hadiz del hombre de Yuhayna en القراءة بعد الفاتحة y 4 temas nuevos en «سنن الصلاة» (هدي النبي في القراءة بعد الفاتحة según Ibn al-Qayyim; ما يستحب أثناء القراءة con 95:8, 75:40, 77:50, 87:1 de QuranEnc; مواضع الجهر والإسرار; القراءة خلف الإمام con 7:204). Erratas corregidas de la edición digital: «أفان»→«أفتان», «قال مالك»→«ما لك», «ولميلتفتوا»→«ولم يلتفتوا», «إن أن»→«إلى أن», «فأنه»→«فإنه», duplicado «وأما قوله… المغرب» eliminado, «أمر نسي»→«نسبي», «شئ»→«شيء», hamzas normalizadas. sw.js zad-v155, fiqh_admin.js ?v=20261129f. Dorar/Sunnah.com no consultados. Queda: salah desde p.155 (تكبيرات الانتقال, هيئات الركوع...), resto de sunan, zakat...
- 2026-11-29 (sesión 17, 03:10 UTC): salah, págs. web 155-159 de Shamela (pp. impresas 160-164): 5 temas nuevos en «سنن الصلاة» (تكبيرات الانتقال; هيئات الركوع; الذكر في الركوع con 56:74 y 110:3 de QuranEnc; أذكار الرفع من الركوع y el debate sobre el ma'mum; كيفية الهوي إلى السجود). Erratas/ajustes de la edición digital: «كانيقول»→«كان يقول», «الاشجعي»→«الأشجعي», «عمر النخعي»→«عمر والنخعي» (probable), «وسبحان ذي الجبروت»→«سبحان ذي الجبروت» (el hadiz de Awf), hamzas normalizadas, notas al pie renumeradas. sw.js zad-v156, fiqh_admin.js ?v=20261129g. Dorar/Sunnah.com no consultados. Queda: salah desde p.159 (هيئة السجود: تمكين الأنف والجبهة, ...), resto de sunan, zakat...

- 2026-11-29 (sesión 18, 03:50 UTC): salah, págs. web 159-164 de Shamela (pp. impresas 164-169): 4 temas nuevos en «سنن الصلاة» (هيئة السجود; مقدار السجود وأذكاره con 87:1 de QuranEnc y 7 súplicas; صفة الجلوس بين السجدتين con el iftirash, la iq‘a’ y el dua; جلسة الاستراحة según Ibn al-Qayyim). Ajustes de la edición digital: «أحسنالخالقين»→«أحسن الخالقين», «علهيا»→«عليها», «المفرد»→«المنفرد», «شئ»→«شيء», hamzas normalizadas; añadido el paréntesis de cierre del hadiz de Anas. sw.js zad-v157, ?v=20261129h. Queda: «صفة الجلوس للتشهد» (p. impresa 169, web 164) y siguientes.
- 2026-11-29 (sesión 19, 04:10 UTC): salah, págs. web 164-171 de Shamela (pp. impresas 169-176): 4 temas nuevos en «سنن الصلاة» (صفة الجلوس للتشهد con las tres posturas de la mano y el dedo, opiniones de las escuelas e iftirash/tawarruk; التشهد الأول con su regla y el tajfif; الصلاة على النبي; الدعاء قبل السلام con 11 súplicas y 2:201 de QuranEnc). Ajustes de la edición digital: «يدبه»→«يديه», «اليسى»→«اليسرى», «ابن بحينة/ابن الحويرث»→«بن», «(ح)»→«(ج)», «بشئ/شئ»→«شيء», hamzas normalizadas, notas al pie al final con numeración propia. sw.js zad-v158, ?v=20261129i. Queda: «الأذكار والأدعية بعد السلام» (p. impresa 175, web 171-172 en adelante: ya leídas las 7 primeras fórmulas) y siguientes sunan, zakat...

## Pendiente de verificar
- salah (sesión 16): hadices de Abu Sa'id (Dhuhr), Zayd ibn Zabit/Marwan, 'A'isha (Nasa'i, Al-A'raf), Mu'adh («أفتان»), Yabir ibn Samura, Umm al-Fadl, Ibn 'Umar (As-Saffat), 'Amr ibn Shu'ayb, Ibn Mas'ud (nazá'ir), el de Yuhayna (Abu Dawud), Hudhayfa (Muslim), Abu Bakr/'Umar (Ahmad/Abu Dawud), 'Imran ibn Husayn, «إذا كبر الإمام فكبروا» (Sabiq: lo declaró sahih Muslim) y «من كان له إمام» tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Los cuatro hadices de embellecer la voz («زينوا أصواتكم», «ليس منا من لم يتغن», «إن أحسن الناس صوتا», «ما أذن الله») no llevan atribución en la fuente. Lectura propia: «ما لك» (la web trae «مالك»). La frase de Ibn al-Qayyim «العناوين ليست لابن القيم» se conserva como nota.
- salah (sesión 17): hadices de Ibn Mas'ud (takbir), Abu Hurayra, Ibn 'Abbas/'Ikrima, 'Uqba ibn 'Amir (ruku' y 56:74), Abu Humayd, 'A'isha (Muslim), 'Ali (Marasil de Abu Dawud), Mus'ab ibn Sa'd, Hudhayfa, 'Ali, 'Awf ibn Malik, 'A'isha, Rifa'a, Ibn Abi Awfa, Abu Sa'id, Wa'il ibn Hujr (rodillas antes que manos) tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Lecturas propias a confirmar con la ed. impresa: «عن عمر والنخعي» (la web trae «عمر النخعي», probablemente «عمر y an-Naja'i»); «سبحان ذي الجبروت» (la web trae «وسبحان»); nota al pie de «الجد» (la web: «الحظ والعظمة. والغني:» — frase confusa, ajustada); «أو أمدح أهل الثناء» (la web: «أو مدح»). El hadiz de Abu Humayd de la p.155 lo atribuye Sabiq solo a an-Nasa'i.
- I'tikaf: confirmar si es capítulo dentro de الصيام en la obra (no aparece como tema de primer nivel).
- Títulos en español del índice: orientativos, a revisar al crear cada libro.
- salah (temas añadidos en sesión 5): texto, fuente y grado de TODOS los hadices (Muslim, Abu Dawud, Ahmad, Tabarani, Ibn Hibban, Abu Ya'la, etc.) tal como los atribuye Sabiq; sin cotejar en Dorar.net/Sunnah.com por bloqueo (Cloudflare 403). Cotejar cuando haya acceso. Sin tajrij de al-Albani todavía.
- salah (sesión 6): hadices de los tiempos (Bujari, Muslim, Ahmad, Tabarani, Abu Dawud, Bayhaqi, Tirmidhi, Ibn Juzayma, etc.) tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. En el hadiz de Musnad sobre el magrib la web dice «ابن أبي أيوب الأنصاري»; se escribió «أبو أيوب الأنصاري» (probable errata): confirmar. En el hadiz de Abu Musa sobre el magrib la web omite la frase de enlace del 2.º día; se transcribió tal cual. El «جدب لنا» de Ibn Mas'ud queda como en la fuente: confirmar la lectura.
- salah (sesión 7): hadices de Abu Qatada (Nasa'i/Tirmidhi), Anas, 'Imran ibn Husayn (Ahmad), Abu Sa'id, 'Amr ibn 'Abasa, 'Uqba ibn 'Amir, Jubayr ibn Mut'im tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. La nota al pie «لقوة دليل كل» termina así en la fuente (probable «كل منهم»): confirmar. La cita de al-Baji en al-Mabsut (Malik, ibn Wahb) sin cotejar.
- salah (sesión 8): hadices de Ibn 'Umar/Yasar, Abu Hurayra, 'Abd Allah ibn Sarŷis, Ibn 'Abbas, Abu Musa, Abu l-Darda', 'Uqba, al-Bara', Mu'awiya, 'Abd Allah ibn Zayd, Abu Mahdhura, 'Umar, Yabir, Anas, Sahl ibn Sa'd tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com (el de Ibn Maŷa/Ahmad sobre Yasar lo da Sabiq como débil). El hadiz nº5 del mérito del adhan («الإمام ضامن...») no lleva atribución en la fuente. En la fuente falta la nota (2) de «يتحينون الصلاة» (se puso una glosa propia: «calculaban su momento»): confirmar. Las lecturas «مدى صوته», «من قلبه» y «عبد الله بن زيد بن عبد ربه» son correcciones propias de la edición digital: confirmar con la ed. impresa. Pendiente de incluir el hadiz de Umm Salama (دعاء عند أذان المغرب, p.110-111) y su fuente.
- salah (sesión 9): hadices de Umm Salama (sin atribución en la fuente), 'Uzman ibn Abi l-'As, al-Muhayir ibn Qunfudh, Abu Yuhayfa, Bilal, Abu Sa'id, Ibn 'Umar, Ibn Mas'ud, Yabir ibn Samura, Abu Hurayra, Mu'adh al-Yuhani, Anas, 'A'isha y el de Abu 'Ubayda sobre el Foso, tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. En «صفات المؤذن» 7 la web trae «ويحذر» (leído «ويحدر», hadr de la iqama). En el dicho de at-Tirmidhi sobre quien no responde al adhan la web dice «وقال بعض أهل هذا»; se transcribió «بعض أهل العلم: هذا» (corrección propia): confirmar con la ed. impresa. «أبو الشعثاء» de la fuente.
- salah (sesión 10): hadices de Ibn 'Umar (لا يقبل الله صلاة بغير طهور), Anas (تنزهوا من البول; Daraqutni lo declara hasan), 'Ali (المذي), 'A'isha (المستحاضة), Yabir ibn Samura, Mu'awiya/Umm Habiba, Abu Sa'id (los nalayn), Abu Hurayra (el beduino), y el de ad-Daylami sobre besar los pulgares (Sabiq cita al-Maqasid: no es auténtico), tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. «باختيار الثقة»: la web trae «باختيار» (leído «باخبار»): confirmar con la ed. impresa. En el texto de Ibn Hayar sobre el adhan: «قاله الحافظ في الفتح» se glosó «[Ibn Hayar]» y «[as-Sajawi]» en el comentario de al-Maqasid (glosas propias del español): confirmar. Autoría del «dicho de Muhammad ‘Abduh» sobre el tasbih tal como la da Sabiq, sin cotejar.
- salah (sesión 11): hadices de Salama ibn al-Akwa' (زره ولو بشوكة; Sabiq dice «رواه البخاري في تاريخه»), 'A'isha (استحياء الملائكة de 'Uzman), Anas (Jaybar), Jabir (la piedra de la Kaaba), Abu Dharr/'Abd Allah ibn as-Samit, Muhammad ibn Jahsh (Ma'mar), Jarhad, 'A'isha (لا يقبل الله صلاة حائض), Umm Salama (الدرع السابغ; Sabiq: mawquf), Abu Hurayra (أو لكلكم ثوبان; ما بين المشرق والمغرب قبلة), Ibn 'Umar (فليلبس ثوبيه), Burayda, al-Hasan ibn 'Ali, Ibn 'Abbas (القلنسوة; Ibn 'Asakir), al-Bara', Ibn 'Umar (Quba'), 'Amir ibn Rabi'a, an-Naja'i, tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Lecturas propias de erratas a confirmar con la ed. impresa: «جبير بن الحويرث», «قيس بن شماس», «وقواه البخاري» (la web trae «وقرأه»), «أنزل عليه الليلة» (la web trae «الله»), «وعن مسلم، عن أبي العالية» (se dejó como en la fuente). En el 7:31 Sabiq cita «يا بني آدم خذوا زينتكم عند كل مسجد»; se puso el fragmento de QuranEnc. Nombres transliterados como en sesiones previas (j→y): Yahsh, Yarhad, Yubayr.
- salah (sesión 12): hadices de Abu Malik al-Ash'ari (Ahmad/Abu Ya'la/Hakim), Abu Hurayra (el musi'), 'Ali (مفتاح الصلاة), Abu Humayd, 'Ubada, Abu Hurayra (خداج; لا تجزئ), Abu Sa'id, Nu'aym al-Muŷmir, Anas (basmala), Rifa'a ibn Rafi', Abu Qatada, Abu Mas'ud al-Badri, Hudhayfa, 'Imran ibn Husayn, 'Abd Allah ibn 'Amr, Abu Musa, tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Lecturas propias a confirmar con la ed. impresa: «فكان تكبيرة في أول ركعة ست تكبيرات» (se dejó como en la fuente), «أفاء الفيء», «ويخفى ذلك على خلفائه», «ورواه ابن حبان وأبو حاتم» (como en la fuente), «لا تعلق لها باللسان». El «hadiz de Abu Humayd» de Ibn Maŷa y el de ‘Ali (al-Bazzar) sin cotejar.
- salah (sesión 13): hadices de Abu Humayd (فقار, أمكن أنفه), ‘A’isha, Abu Hurayra (لا ينظر; رفع يديه مدا), al-‘Abbas (سبعة آراب), Ibn ‘Abbas (سبعة أعظم; التشهد), Ibn Mas‘ud (التشهد; «لأصلين لكم»), ‘Umar (tashahhud de Malik), ‘Ali, ‘Amir ibn Sa‘d, Wa’il ibn Hujr, Ibn ‘Umar (rafʿ al-yadayn), Malik ibn al-Huwayrith, tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Lecturas propias a confirmar con la ed. impresa: «[الله]» en «لا ينظر», «التسليمتان», «ولا يرفعهما بين السجدتين», «ابن المديني», «يفيد». El dicho final «قال ابن حبان: هذا أحسن» está truncado en la edición digital (se transcribió tal cual). En el hadiz de Ibn ‘Abbas sobre los siete miembros las versiones se unieron como en la fuente. En español «[censurable]» en el dicho de Ibn al-Madini es glosa propia.
- salah (sesión 14): hadices de Ibn ‘Umar/‘Ali (rafʿ al-yadayn al tercer rak‘a), Sahl ibn Sa‘d (Abu Hazim), «إنا معشر الأنبياء» (sin atribución en la fuente), Yabir, Hulb at-Ta’i, Wa’il ibn Hujr, Abu Hurayra (الاستفتاح), ‘Ali, ‘Umar (Muslim, cadena interrumpida), ‘A’isha (dos), Yubayr ibn Mut‘im, Ibn ‘Abbas, tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Lecturas propias a confirmar con la ed. impresa: «الصرع» (la web trae «الصراع»), «الكبر» (la web trae «الكثير»), «رسغها». «Ibn Qudama» en la traducción de al-Mugni es glosa propia. La frase de Ibn Hibban del tema رفع اليدين (sesión 13) ya no está truncada: se completó con la pág. 139. La nota (2) tras «مقدار الرفع» no aparece en la fuente.
- salah (sesión 15): hadices de Abu Hurayra (nahada, amin x4), Nu‘aym al-Mujmir, Wa’il ibn Hujr, ‘A’isha, Abu Qatada, Yabir ibn Samura (Sa‘d), Ibn ‘Abbas (Daraqutni), ‘Abd Allah ibn as-Sa’ib, Anas (imam de Quba’), tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com. Lecturas propias a confirmar con la ed. impresa: «إنما يكفي استفتاح واحد» (Ibn al-Qayyim; el contexto pide «استعاذة»), «قال الحسين» (¿al-Hasan?), «وقال عبد الله بن ثابت عن أنس», «لا تحسن تصلي» (la web: «أنك تصلي»), «ومن وراءه». En el hadiz de Sa‘d se corrigió la queja a «لا تحسن تصلي» por el contexto. Glosas propias entre corchetes en español: [Ibn Hayar], [al-Bujari y Muslim], [sola].
- salah (sesión 18): hadices de Wa'il ibn Hujr (frente entre las palmas), Abu Humayd, 'Uqba ibn 'Amir y Hudhayfa (tasbih en sujud), Anas (diez tasbihat), Abu Hurayra, 'Ali, Ibn 'Abbas (nur; Dawud), 'A'isha (cinco), Ibn 'Umar, Tawus/Ibn 'Abbas (iq'a'), Hudhayfa e Ibn 'Abbas (dua entre sajdas; Tirmidhi: «wa ŷburni»), Malik ibn al-Huwayrit/Abu Humayd (jalsat al-istiraha), tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com (Dorar y Sunnah.com siguen bloqueados). Lecturas propias: «المنفرد» (la web trae «المفرد»), «أستحب» (trae «استحب»), «واجبرني» en la nota de Tirmidhi. La frase de Ibn al-Qayyim sobre jalsat al-istiraha está duplicada en la web («ومجرد فعله دائما…»); se dejó una sola vez.
- salah (sesión 19): hadices de Ibn ‘Umar (‘aqd 53), Wa’il ibn Hujr (tahrik del dedo; Bayhaqi), az-Zubayr (no sobrepasa la mirada), Numayr al-Juza‘i, Anas (Sa‘d: «ahad»), Abu Humayd (iftirash/tawarruk), ‘Abd Allah ibn Buhayna, Ibn Mas‘ud (como piedras al rojo; ‘Ubayda no oyó de su padre), Abu Mas‘ud al-Badri, Ka‘b ibn ‘Ujra, Fadala ibn ‘Ubayd, Abu Hurayra, ‘A’isha, ‘Ali, ‘Abd Allah ibn ‘Amr, Mihyan ibn al-Adra‘, Shaddad ibn Aws, ‘Ammar, Abu Salih, Ibn Mas‘ud (dos), Anas (an-Nasa’i), ‘Umayr ibn Sa‘d, tal como los atribuye Sabiq, sin cotejar en Dorar/Sunnah.com (siguen bloqueados). Lecturas propias: «وهو قول الشافعي، وفي رواية عند الحنفية» (la frase cruza dos páginas y se dejó como en la fuente); «لم يدع نبي ولا صالح بشيء إلا دخل» (última frase de ibn Mas‘ud, tal cual); «فلما ركع وتشهد» (en el hadiz de Anas; la web así); 2:201 se puso el fragmento de QuranEnc (Sabiq lo cita sin tashkil). Nombres transliterados como en sesiones previas (j→y).
