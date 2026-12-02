// ahwal.js — «أدعية حسب حالتي · Súplicas según mi situación». Sección propia (solo modo admin en la web mientras se construye).
// Contenido exclusivo de esta sección: cada situación (grupo) lleva sus propias súplicas. Las categorías son carpetas.
// Cada súplica se añade tras verificarla (Corán en Hafs con traducción de Isa García; hadices en Dorar.net / Sunnah.com).
const ahwalData = [
 {
  "id": "ah_sick",
  "titleAr": "أنا مريض",
  "titleEs": "Estoy enfermo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿وَأَيُّوبَ إِذۡ نَادَىٰ رَبَّهُۥٓ أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّٰحِمِينَ ٨٣﴾",
      "note": "سورة الأنبياء · الآية ٨٣",
      "noteEs": "Corán 21:83 (Los Profetas)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "[El Profeta] Job invocó a su Señor: “[¡Oh, Dios! Tú bien sabes que] he sido probado con enfermedades, pero Tú eres el más Misericordioso”."
    },
    {
      "itemNumber": 2,
      "text": "﴿وَإِذَا مَرِضۡتُ فَهُوَ يَشۡفِينِ ٨٠﴾",
      "note": "سورة الشعراء · الآية ٨٠",
      "noteEs": "Corán 26:80 (Los Poetas)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Cuando enfermo, Él es Quien me cura."
    },
    {
      "itemNumber": 3,
      "text": "﴿وَنُنَزِّلُ مِنَ ٱلۡقُرۡءَانِ مَا هُوَ شِفَآءٞ وَرَحۡمَةٞ لِّلۡمُؤۡمِنِينَ وَلَا يَزِيدُ ٱلظَّٰلِمِينَ إِلَّا خَسَارٗا ٨٢﴾",
      "note": "سورة الإسراء · الآية ٨٢",
      "noteEs": "Corán 17:82 (El Viaje Nocturno)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Revelo en el Corán lo que es sanación y misericordia para los creyentes, pero al mismo tiempo no hace sino aumentar la perdición de los idólatras."
    },
    {
      "itemNumber": 4,
      "text": "﴿لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾",
      "note": "سورة البقرة · الآية ٢٨٦",
      "noteEs": "Corán 2:286 (La Vaca)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”."
    },
    {
      "itemNumber": 5,
      "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
      "note": "رواه البخاري (٥٦٧٥ و٥٧٤٣) من حديث عائشة رضي الله عنها: كان النبي ﷺ يقولها للمريض، وكان يعوّذ بها بعض أهله ويمسح بيده اليمنى.",
      "noteEs": "Bujari (5675 y 5743), de Aisha (que Dios esté complacido con ella): el Profeta ﷺ la decía al enfermo y con ella protegía a algunos de los suyos pasándoles la mano derecha.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad»."
    },
    {
      "itemNumber": 6,
      "text": "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
      "note": "رواه مسلم (٢١٨٦) من حديث أبي سعيد رضي الله عنه: رقية جبريل عليه السلام للنبي ﷺ.",
      "noteEs": "Muslim (2186), de Abu Said (que Dios esté complacido con él): la ruqya que Yibril (la paz sea con él) recitó al Profeta ﷺ.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«En el nombre de Dios te recito la ruqya, contra todo lo que te dañe, contra el mal de toda alma y de todo ojo envidioso. Que Dios te sane. En el nombre de Dios te recito la ruqya»."
    },
    {
      "itemNumber": 7,
      "text": "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
      "note": "رواه مسلم (٢٢٠٢): يضع يده على موضع الألم من جسده ويقول «بسم الله» ثلاثاً، ثم يقول هذا الدعاء سبع مرات.",
      "noteEs": "Muslim (2202): se pone la mano sobre el lugar del dolor, se dice «Bismil·lah» tres veces y luego esta súplica siete veces.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 7,
      "maxCount": 7,
      "explanationEs": "«Me refugio en la fuerza de Dios y en Su poder del mal que siento y del que temo»."
    },
    {
      "itemNumber": 8,
      "text": "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
      "note": "رواه أبو داود (٣١٠٦) والترمذي (٢٠٨٣) من حديث ابن عباس رضي الله عنهما، وصححه الألباني: «ما من عبد مسلم يعود مريضاً لم يحضر أجله فيقول عنده سبع مرات… إلا عافاه الله من ذلك المرض».",
      "noteEs": "Abu Dawud (3106) y Tirmidhi (2083), de Ibn Abbas; Albani lo declaró auténtico: quien visite a un enfermo cuyo plazo no ha llegado y lo diga siete veces, Dios lo cura de esa enfermedad.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 7,
      "maxCount": 7,
      "explanationEs": "«Pido a Dios, el Grandioso, Señor del Trono Majestuoso, que te cure»."
    },
    {
      "itemNumber": 9,
      "text": "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ",
      "note": "رواه البخاري (٣٦١٦) من حديث ابن عباس رضي الله عنهما: كان النبي ﷺ إذا دخل على مريض يعوده قال ذلك.",
      "noteEs": "Bujari (3616), de Ibn Abbas: cuando el Profeta ﷺ visitaba a un enfermo, decía estas palabras.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No pasa nada: será una purificación, si Dios quiere»."
    },
    {
      "itemNumber": 10,
      "text": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
      "note": "رواه الترمذي (٣٥٠٥) وصححه الألباني: «دعوة ذي النون إذ دعا وهو في بطن الحوت… لم يدع بها رجل مسلم في شيء قط إلا استجاب الله له».",
      "noteEs": "Tirmidhi (3505), autenticado por Albani: la súplica de Dhun-Nun (Yunus) en el vientre del pez; ningún musulmán la dice por cualquier asunto sin que Dios le responda.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No hay más dios que Tú, glorificado seas. En verdad, he sido de los injustos»."
    },
    {
      "itemNumber": 11,
      "text": "سَلُوا اللَّهَ الْعَفْوَ وَالْعَافِيَةَ، فَإِنَّ أَحَدًا لَمْ يُعْطَ بَعْدَ الْيَقِينِ خَيْرًا مِنَ الْعَافِيَةِ",
      "note": "رواه الترمذي (٣٥٥٨) من حديث أبي بكر رضي الله عنه، وصححه الألباني. توجيه نبوي بسؤال العافية.",
      "noteEs": "Tirmidhi (3558), de Abu Bakr (que Dios esté complacido con él), autenticado por Albani. Es una enseñanza profética para pedir el bienestar.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Pedid a Dios el perdón y el bienestar, pues a nadie se le ha dado, después de la certeza, nada mejor que el bienestar»."
    },
    {
      "itemNumber": 12,
      "text": "اللَّهُمَّ إِنِّي ضَعِيفٌ وَأَنْتَ الْقَوِيُّ، وَسَقِيمٌ وَأَنْتَ الشَّافِي، فَاشْفِنِي شِفَاءً تَامًّا لَا يُغَادِرُ سَقَمًا، وَاجْعَلْ مَرَضِي طَهُورًا لِذُنُوبِي وَرِفْعَةً لِدَرَجَاتِي، وَارْزُقْنِي الصَّبْرَ وَالرِّضَا، وَأَلْبِسْنِي لِبَاسَ الصِّحَّةِ وَالْعَافِيَةِ، وَلَا تَجْعَلْ مُصِيبَتِي فِي دِينِي، يَا أَرْحَمَ الرَّاحِمِينَ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Yo soy débil y Tú eres el Fuerte; estoy enfermo y Tú eres el Sanador. Cúrame con una curación completa que no deje rastro de enfermedad, haz de mi enfermedad una purificación de mis pecados y una elevación de mis grados, concédeme paciencia y conformidad, vísteme con el manto de la salud y el bienestar, y no hagas que mi desgracia afecte a mi religión, oh el más Misericordioso de los misericordiosos»."
    }
  ]
 },
 {
  "id": "ah_pain",
  "titleAr": "أعاني من ألم",
  "titleEs": "Sufro un dolor",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿وَأَيُّوبَ إِذۡ نَادَىٰ رَبَّهُۥٓ أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّٰحِمِينَ ٨٣﴾",
      "note": "سورة الأنبياء · الآية ٨٣",
      "noteEs": "Corán 21:83 (Los Profetas)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "[El Profeta] Job invocó a su Señor: “[¡Oh, Dios! Tú bien sabes que] he sido probado con enfermedades, pero Tú eres el más Misericordioso”."
    },
    {
      "itemNumber": 2,
      "text": "﴿وَنُنَزِّلُ مِنَ ٱلۡقُرۡءَانِ مَا هُوَ شِفَآءٞ وَرَحۡمَةٞ لِّلۡمُؤۡمِنِينَ وَلَا يَزِيدُ ٱلظَّٰلِمِينَ إِلَّا خَسَارٗا ٨٢﴾",
      "note": "سورة الإسراء · الآية ٨٢",
      "noteEs": "Corán 17:82 (El Viaje Nocturno)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Revelo en el Corán lo que es sanación y misericordia para los creyentes, pero al mismo tiempo no hace sino aumentar la perdición de los idólatras."
    },
    {
      "itemNumber": 3,
      "text": "﴿لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾",
      "note": "سورة البقرة · الآية ٢٨٦",
      "noteEs": "Corán 2:286 (La Vaca)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”."
    },
    {
      "itemNumber": 4,
      "text": "﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ مَٰلِكِ يَوۡمِ ٱلدِّينِ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾",
      "note": "سورة الفاتحة · الآيات ١-٧",
      "noteEs": "Corán 1:1-7 (La Apertura)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron."
    },
    {
      "itemNumber": 5,
      "text": "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
      "note": "رواه مسلم (٢٢٠٢): يضع يده على موضع الألم من جسده ويقول «بسم الله» ثلاثاً، ثم يقول هذا الدعاء سبع مرات.",
      "noteEs": "Muslim (2202): se pone la mano sobre el lugar del dolor, se dice «Bismil·lah» tres veces y luego esta súplica siete veces.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 7,
      "maxCount": 7,
      "explanationEs": "«Me refugio en la fuerza de Dios y en Su poder del mal que siento y del que temo»."
    },
    {
      "itemNumber": 6,
      "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
      "note": "رواه البخاري (٥٦٧٥ و٥٧٤٣) من حديث عائشة رضي الله عنها: كان النبي ﷺ يقولها للمريض، وكان يعوّذ بها بعض أهله ويمسح بيده اليمنى.",
      "noteEs": "Bujari (5675 y 5743), de Aisha (que Dios esté complacido con ella): el Profeta ﷺ la decía al enfermo y con ella protegía a algunos de los suyos pasándoles la mano derecha.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad»."
    },
    {
      "itemNumber": 7,
      "text": "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
      "note": "رواه مسلم (٩١٨) من حديث أم سلمة رضي الله عنها: «ما من عبد تصيبه مصيبة فيقول…» إلا أجره الله وأخلف له خيراً منها.",
      "noteEs": "Muslim (918), de Umm Salama: a quien le sobrevenga una desgracia y diga esto, Dios lo recompensa y le da algo mejor.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Somos de Dios y a Él regresaremos. ¡Oh Dios! Recompénsame en mi desgracia y dame algo mejor a cambio»."
    },
    {
      "itemNumber": 8,
      "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
      "note": "رواه ابن ماجه (٣٨٧١) وأبو داود (٥٠٧٤) من حديث ابن عمر رضي الله عنهما، وصححه الألباني.",
      "noteEs": "Ibn Mayah (3871) y Abu Dawud (5074), de Ibn Umar, autenticado por Albani.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Te pido el perdón y el bienestar en esta vida y en la otra»."
    },
    {
      "itemNumber": 9,
      "text": "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
      "note": "رواه البخاري (٦٣٤٥-٦٣٤٦) ومسلم من حديث ابن عباس رضي الله عنهما: كان النبي ﷺ يقولها عند الكرب.",
      "noteEs": "Bujari (6345-6346) y Muslim, de Ibn Abbas: el Profeta ﷺ la decía en la angustia.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No hay más dios que Dios, el Grandioso, el Clemente. No hay más dios que Dios, Señor del Trono Majestuoso. No hay más dios que Dios, Señor de los cielos, Señor de la tierra y Señor del Trono Generoso»."
    },
    {
      "itemNumber": 10,
      "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "note": "رواه البخاري (٦٣٨٤) ومسلم من حديث أبي موسى الأشعري رضي الله عنه: «ألا أدلك على كلمة هي كنز من كنوز الجنة».",
      "noteEs": "Bujari (6384) y Muslim, de Abu Musa al-Ashari: «¿Te indico unas palabras que son un tesoro del Paraíso?».",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No hay fuerza ni poder sino en Dios»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ يَا مَنْ بِيَدِهِ الشِّفَاءُ وَالدَّوَاءُ، قَدِ اشْتَدَّ بِيَ الْأَلَمُ وَضَاقَتْ بِيَ الْحِيلَةُ، فَلَا مَلْجَأَ لِي إِلَّا إِلَيْكَ، فَخَفِّفْ عَنِّي وَجَعِي، وَأَنْزِلْ عَلَى قَلْبِي السَّكِينَةَ، وَارْزُقْنِي صَبْرًا جَمِيلًا يُرْضِيكَ عَنِّي، وَاجْعَلْ مَا أُصِيبُ بِهِ كَفَّارَةً لِخَطَايَايَ وَرِفْعَةً لِي عِنْدَكَ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Oh Aquel en cuya mano están la curación y el remedio: el dolor se ha vuelto intenso y se me acaban los recursos; no tengo más refugio que Tú. Alivia mi dolor, haz descender serenidad sobre mi corazón, concédeme una paciencia hermosa que Te complazca, y haz de lo que me ocurre una expiación de mis faltas y una elevación para mí junto a Ti»."
    }
  ]
 },
 {
  "id": "ah_tired",
  "titleAr": "أشعر بالتعب والإرهاق",
  "titleEs": "Me siento cansado y agotado",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾",
      "note": "سورة البقرة · الآية ٢٨٦",
      "noteEs": "Corán 2:286 (La Vaca)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”."
    },
    {
      "itemNumber": 2,
      "text": "﴿فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰٓ إِلَى ٱلظِّلِّ فَقَالَ رَبِّ إِنِّي لِمَآ أَنزَلۡتَ إِلَيَّ مِنۡ خَيۡرٖ فَقِيرٞ ٢٤﴾",
      "note": "سورة القصص · الآية ٢٤",
      "noteEs": "Corán 28:24 (El Relato)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Entonces [Moisés] abrevó al rebaño por ellas, y al terminar se retiró a la sombra y exclamó: “¡Señor mío! Realmente necesito cualquier gracia que me concedas”."
    },
    {
      "itemNumber": 3,
      "text": "﴿فَسَتَذۡكُرُونَ مَآ أَقُولُ لَكُمۡۚ وَأُفَوِّضُ أَمۡرِيٓ إِلَى ٱللَّهِۚ إِنَّ ٱللَّهَ بَصِيرُۢ بِٱلۡعِبَادِ ٤٤﴾",
      "note": "سورة غافر · الآية ٤٤",
      "noteEs": "Corán 40:44 (El Perdonador)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Ya se acordarán de esto que les digo, pero [me refugio en Dios y] confío mis asuntos a Él. Dios ve bien lo que hacen Sus siervos”."
    },
    {
      "itemNumber": 4,
      "text": "﴿قَالَ رَبِّ ٱشۡرَحۡ لِي صَدۡرِي وَيَسِّرۡ لِيٓ أَمۡرِي وَٱحۡلُلۡ عُقۡدَةٗ مِّن لِّسَانِي يَفۡقَهُواْ قَوۡلِي ٢٨﴾",
      "note": "سورة طه · الآيات ٢٥-٢٨",
      "noteEs": "Corán 20:25-28 (Taha)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Dijo [Moisés]: “¡Señor mío! Abre mi corazón [y dame valor], facilita mi misión, suelta el nudo que hay en mi lengua para que comprendan mis palabras,"
    },
    {
      "itemNumber": 5,
      "text": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
      "note": "رواه الترمذي (٣٥٢٤) من حديث أنس رضي الله عنه: كان النبي ﷺ إذا كَرَبَه أمر قال ذلك. وحسّنه الألباني.",
      "noteEs": "Tirmidhi (3524), de Anas: cuando algo angustiaba al Profeta ﷺ, decía esto. Albani lo consideró bueno (hasan).",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Viviente, oh Sustentador! Por Tu misericordia pido auxilio»."
    },
    {
      "itemNumber": 6,
      "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
      "note": "رواه البخاري (٦٣٦٩) من حديث أنس رضي الله عنه.",
      "noteEs": "Bujari (6369), de Anas (que Dios esté complacido con él).",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Me refugio en Ti de la preocupación y la tristeza, de la incapacidad y la desgana, de la avaricia y la cobardía, de la carga de las deudas y del dominio de los hombres»."
    },
    {
      "itemNumber": 7,
      "text": "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ",
      "note": "رواه البخاري (٣١١٣) ومسلم من حديث علي رضي الله عنه: أوصى النبي ﷺ فاطمة رضي الله عنها حين اشتكت تعب الطحن بهذا الذكر عند النوم وقال إنه «خير لكما من خادم».",
      "noteEs": "Bujari (3113) y Muslim, de Ali: el Profeta ﷺ aconsejó a Fátima (que Dios esté complacido con ella), que se quejaba del cansancio de la molienda, este dhikr al acostarse: «es mejor para vosotros que un sirviente». Se dice 33 + 33 + 34 veces.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Glorificado sea Dios (33), alabado sea Dios (33), Dios es el más grande (34)»."
    },
    {
      "itemNumber": 8,
      "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "note": "رواه البخاري (٦٣٨٤) ومسلم من حديث أبي موسى الأشعري رضي الله عنه: «ألا أدلك على كلمة هي كنز من كنوز الجنة».",
      "noteEs": "Bujari (6384) y Muslim, de Abu Musa al-Ashari: «¿Te indico unas palabras que son un tesoro del Paraíso?».",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No hay fuerza ni poder sino en Dios»."
    },
    {
      "itemNumber": 9,
      "text": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
      "note": "رواه البخاري (٤٥٦٣) من حديث ابن عباس رضي الله عنهما: قالها إبراهيم عليه السلام حين أُلقي في النار، وقالها محمد ﷺ حين قيل له: إن الناس قد جمعوا لكم.",
      "noteEs": "Bujari (4563), de Ibn Abbas: la dijo Ibrahim (la paz sea con él) cuando fue arrojado al fuego y Muhámmad ﷺ cuando le dijeron que la gente se había reunido contra ellos.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Nos basta Dios; ¡qué excelente Protector!»."
    },
    {
      "itemNumber": 10,
      "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
      "note": "رواه ابن ماجه (٣٨٧١) وأبو داود (٥٠٧٤) من حديث ابن عمر رضي الله عنهما، وصححه الألباني.",
      "noteEs": "Ibn Mayah (3871) y Abu Dawud (5074), de Ibn Umar, autenticado por Albani.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Te pido el perdón y el bienestar en esta vida y en la otra»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ إِنِّي أَشْكُو إِلَيْكَ تَعَبَ جَسَدِي وَإِرْهَاقَ نَفْسِي وَضَعْفَ حِيلَتِي، فَجَدِّدْ لِي قُوَّتِي وَنَشَاطِي، وَبَارِكْ لِي فِي وَقْتِي وَجُهْدِي، وَاجْعَلْ رَاحَتِي فِي طَاعَتِكَ وَتَعَبِي فِي مَرْضَاتِكَ، وَأَعِنِّي عَلَى أَدَاءِ مَا افْتَرَضْتَ عَلَيَّ، وَلَا تُحَمِّلْنِي مَا لَا طَاقَةَ لِي بِهِ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Me quejo ante Ti del cansancio de mi cuerpo, del agotamiento de mi alma y de la debilidad de mis recursos. Renueva mis fuerzas y mi ánimo, bendice mi tiempo y mi esfuerzo, haz que mi descanso esté en obedecerte y mi fatiga en lo que Te complace, ayúdame a cumplir lo que me has impuesto y no me cargues con lo que no puedo soportar»."
    }
  ]
 },
 {
  "id": "ah_insomnia",
  "titleAr": "أعاني من الأرق",
  "titleEs": "Sufro de insomnio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿وَجَعَلۡنَا نَوۡمَكُمۡ سُبَاتٗا وَجَعَلۡنَا ٱلَّيۡلَ لِبَاسٗا وَجَعَلۡنَا ٱلنَّهَارَ مَعَاشٗا ١١﴾",
      "note": "سورة النبأ · الآيات ٩-١١",
      "noteEs": "Corán 78:9-11 (La Noticia)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "hice que el sueño sea descanso, que la noche lo cubra, que el día sea para procurar el sustento,"
    },
    {
      "itemNumber": 2,
      "text": "﴿ٱلَّذِينَ ءَامَنُواْ وَتَطۡمَئِنُّ قُلُوبُهُم بِذِكۡرِ ٱللَّهِۗ أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ ٢٨﴾",
      "note": "سورة الرعد · الآية ٢٨",
      "noteEs": "Corán 13:28 (El Trueno)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Los corazones de los creyentes se sosiegan con el recuerdo de Dios. ¿Acaso no es con el recuerdo de Dios que se sosiegan los corazones?"
    },
    {
      "itemNumber": 3,
      "text": "﴿هُوَ ٱلَّذِيٓ أَنزَلَ ٱلسَّكِينَةَ فِي قُلُوبِ ٱلۡمُؤۡمِنِينَ لِيَزۡدَادُوٓاْ إِيمَٰنٗا مَّعَ إِيمَٰنِهِمۡۗ وَلِلَّهِ جُنُودُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۚ وَكَانَ ٱللَّهُ عَلِيمًا حَكِيمٗا ٤﴾",
      "note": "سورة الفتح · الآية ٤",
      "noteEs": "Corán 48:4 (La Victoria)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Él es Quien hizo descender el sosiego en los corazones de los creyentes para aumentarles fe a la fe que ya tenían. A Dios pertenecen los ejércitos de los cielos y de la Tierra; y Dios lo sabe todo, es Sabio."
    },
    {
      "itemNumber": 4,
      "text": "﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ ٢٥٥﴾",
      "note": "سورة البقرة · الآية ٢٥٥",
      "noteEs": "Corán 2:255 (La Vaca)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "¡Dios! No existe nada ni nadie con derecho a ser adorado excepto Él, el Viviente [Eterno], el Sustentador [y Gobernador de toda la creación]. No Lo afectan somnolencia ni sueño. Suyo es cuanto hay en los cielos y la Tierra. ¿Quién podrá interceder ante Él si no es con Su permiso? Conoce el pasado y el futuro [lo manifiesto y lo oculto] y nadie abarca de Su conocimiento salvo lo que Él quiere. El escabel de Su Trono abarca los cielos y la Tierra, y la custodia [y mantenimiento] de ambos no Lo agobia. Y Él es el Sublime, el Grandioso."
    },
    {
      "itemNumber": 5,
      "text": "﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
      "note": "سور الإخلاص والفلق والناس (المعوّذات). كان النبي ﷺ يقرؤها ثلاثاً وينفث في كفّيه ويمسح بهما جسده: رواه البخاري (٥٠١٧) من حديث عائشة رضي الله عنها.",
      "noteEs": "Corán 112, 113 y 114 (las tres suras de refugio). El Profeta ﷺ las recitaba tres veces, soplaba suavemente en las palmas y se las pasaba por el cuerpo: Bujari (5017), de Aisha.",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”. Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”. Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”."
    },
    {
      "itemNumber": 6,
      "text": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
      "note": "رواه البخاري (٦٣٢٤) من حديث حذيفة رضي الله عنه: كان النبي ﷺ إذا أخذ مضجعه من الليل قال ذلك.",
      "noteEs": "Bujari (6324), de Hudhaifa: al acostarse por la noche, el Profeta ﷺ lo decía.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«En Tu nombre, oh Dios, muero y vivo»."
    },
    {
      "itemNumber": 7,
      "text": "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
      "note": "رواه البخاري (٦٣٢٠) ومسلم (٢٧١٤) من حديث أبي هريرة رضي الله عنه.",
      "noteEs": "Bujari (6320) y Muslim (2714), de Abu Huraira.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«En Tu nombre, Señor mío, apoyo mi costado y con Tu ayuda lo levanto. Si retienes mi alma, ten misericordia de ella; y si la devuelves, protégela como proteges a Tus siervos justos»."
    },
    {
      "itemNumber": 8,
      "text": "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
      "note": "رواه أبو داود (٥٠٤٥) من حديث حفصة رضي الله عنها: كان النبي ﷺ إذا أراد أن يرقد وضع يده اليمنى تحت خده ثم قال ذلك ثلاث مرات.",
      "noteEs": "Abu Dawud (5045), de Hafsa: al acostarse, el Profeta ﷺ ponía la mano derecha bajo la mejilla y lo decía tres veces.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«¡Oh Dios! Presérvame de Tu castigo el día en que resucites a Tus siervos»."
    },
    {
      "itemNumber": 9,
      "text": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "note": "رواه البخاري (١١٥٤) من حديث عبادة بن الصامت رضي الله عنه: من تعارّ من الليل فقال ذلك ثم قال «اللهم اغفر لي» أو دعا استُجيب له، فإن توضأ وصلى قُبلت صلاته.",
      "noteEs": "Bujari (1154), de Ubada ibn as-Samit: quien se despierte de noche y diga esto, luego pida perdón o suplique, se le responderá; y si hace la ablución y reza, se le acepta la oración.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No hay más dios que Dios, único, sin asociado. Suyo es el reino y Suya la alabanza, y Él tiene poder sobre todas las cosas. Alabado sea Dios, glorificado sea Dios, no hay más dios que Dios, Dios es el más grande y no hay fuerza ni poder sino en Dios»."
    },
    {
      "itemNumber": 10,
      "text": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ",
      "note": "رواه مسلم (٢٧١٥) من حديث أنس رضي الله عنه: كان النبي ﷺ إذا أوى إلى فراشه قال ذلك.",
      "noteEs": "Muslim (2715), de Anas: al acostarse, el Profeta ﷺ lo decía.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Alabado sea Dios, que nos dio de comer y de beber, nos bastó y nos dio cobijo; ¡cuántos hay que no tienen quien les baste ni quien les dé cobijo!»."
    },
    {
      "itemNumber": 11,
      "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      "note": "رواه مسلم (٢٧٠٨) من حديث أبي هريرة رضي الله عنه: «من قالها ثلاث مرات حين يمسي لم تضره حُمَّة تلك الليلة».",
      "noteEs": "Muslim (2708), de Abu Huraira: quien la diga tres veces al atardecer, no le dañará ese anochecer ningún veneno ni picadura.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado»."
    },
    {
      "itemNumber": 12,
      "text": "اللَّهُمَّ إِنَّكَ تَعْلَمُ سَهَرِي وَقَلَقِي وَمَا يَشْغَلُ قَلْبِي، فَأَنْزِلْ عَلَيَّ سَكِينَتَكَ، وَاصْرِفْ عَنْ قَلْبِي كُلَّ هَمٍّ وَوَسْوَاسٍ، وَارْزُقْنِي نَوْمًا هَادِئًا مُرِيحًا أَسْتَعِينُ بِهِ عَلَى طَاعَتِكَ، وَاحْفَظْنِي بِحِفْظِكَ مِنْ كُلِّ شَيْطَانٍ وَفَزَعٍ وَضِيقٍ، فَأَنْتَ الْحَيُّ الْقَيُّومُ الَّذِي لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Tú conoces mis desvelos, mi inquietud y lo que ocupa mi corazón. Haz descender sobre mí Tu serenidad, aparta de mi corazón toda preocupación y susurro, concédeme un sueño tranquilo y reparador con el que me ayude a obedecerte, y protégeme con Tu protección de todo demonio, sobresalto y angustia. Tú eres el Viviente, el Sustentador, a quien no vence ni el sopor ni el sueño»."
    }
  ]
 },
 {
  "id": "ah_waswas",
  "titleAr": "أعاني من الوسواس",
  "titleEs": "Sufro de susurros y obsesiones",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿وَقُل رَّبِّ أَعُوذُ بِكَ مِنۡ هَمَزَٰتِ ٱلشَّيَٰطِينِ وَأَعُوذُ بِكَ رَبِّ أَن يَحۡضُرُونِ ٩٨﴾",
      "note": "سورة المؤمنون · الآيات ٩٧-٩٨",
      "noteEs": "Corán 23:97-98 (Los Creyentes)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Di: “¡Señor mío! Me refugio en Ti de los susurros de los demonios, y me refugio en Ti, oh, Señor, de su presencia maligna”."
    },
    {
      "itemNumber": 2,
      "text": "﴿ٱلَّذِينَ ءَامَنُواْ وَتَطۡمَئِنُّ قُلُوبُهُم بِذِكۡرِ ٱللَّهِۗ أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ ٢٨﴾",
      "note": "سورة الرعد · الآية ٢٨",
      "noteEs": "Corán 13:28 (El Trueno)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Los corazones de los creyentes se sosiegan con el recuerdo de Dios. ¿Acaso no es con el recuerdo de Dios que se sosiegan los corazones?"
    },
    {
      "itemNumber": 3,
      "text": "﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
      "note": "سور الإخلاص والفلق والناس (المعوّذات). كان النبي ﷺ يقرؤها ثلاثاً وينفث في كفّيه ويمسح بهما جسده: رواه البخاري (٥٠١٧) من حديث عائشة رضي الله عنها.",
      "noteEs": "Corán 112, 113 y 114 (las tres suras de refugio). El Profeta ﷺ las recitaba tres veces, soplaba suavemente en las palmas y se las pasaba por el cuerpo: Bujari (5017), de Aisha.",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”. Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”. Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”."
    },
    {
      "itemNumber": 4,
      "text": "﴿قَالَ رَبِّ ٱشۡرَحۡ لِي صَدۡرِي وَيَسِّرۡ لِيٓ أَمۡرِي وَٱحۡلُلۡ عُقۡدَةٗ مِّن لِّسَانِي يَفۡقَهُواْ قَوۡلِي ٢٨﴾",
      "note": "سورة طه · الآيات ٢٥-٢٨",
      "noteEs": "Corán 20:25-28 (Taha)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Dijo [Moisés]: “¡Señor mío! Abre mi corazón [y dame valor], facilita mi misión, suelta el nudo que hay en mi lengua para que comprendan mis palabras,"
    },
    {
      "itemNumber": 5,
      "text": "الْحَمْدُ لِلَّهِ الَّذِي رَدَّ كَيْدَهُ إِلَى الْوَسْوَسَةِ",
      "note": "رواه أبو داود (٥١١٢) من حديث ابن عباس رضي الله عنهما، وصححه الألباني: قاله النبي ﷺ لمن شكا إليه وسوسة في صدره.",
      "noteEs": "Abu Dawud (5112), de Ibn Abbas, autenticado por Albani: se lo dijo el Profeta ﷺ a quien se quejó de susurros en el pecho.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Alabado sea Dios, que ha devuelto la artimaña de Shaitán a un simple susurro»."
    },
    {
      "itemNumber": 6,
      "text": "آمَنْتُ بِاللَّهِ وَرُسُلِهِ",
      "note": "رواه مسلم (١٣٤) من حديث أبي هريرة رضي الله عنه: إذا بلغ الوسواس أن يقول «من خلق الله؟» فليقل ذلك وليستعذ بالله وينتهِ.",
      "noteEs": "Muslim (134), de Abu Huraira: cuando el susurro llegue a preguntar «¿quién creó a Dios?», que diga esto, busque refugio en Dios y lo deje.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Creo en Dios y en Sus mensajeros»."
    },
    {
      "itemNumber": 7,
      "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      "note": "رواه مسلم (٢٧٠٨) من حديث أبي هريرة رضي الله عنه: «من قالها ثلاث مرات حين يمسي لم تضره حُمَّة تلك الليلة».",
      "noteEs": "Muslim (2708), de Abu Huraira: quien la diga tres veces al atardecer, no le dañará ese anochecer ningún veneno ni picadura.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado»."
    },
    {
      "itemNumber": 8,
      "text": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
      "note": "رواه البخاري (٤٥٦٣) من حديث ابن عباس رضي الله عنهما: قالها إبراهيم عليه السلام حين أُلقي في النار، وقالها محمد ﷺ حين قيل له: إن الناس قد جمعوا لكم.",
      "noteEs": "Bujari (4563), de Ibn Abbas: la dijo Ibrahim (la paz sea con él) cuando fue arrojado al fuego y Muhámmad ﷺ cuando le dijeron que la gente se había reunido contra ellos.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Nos basta Dios; ¡qué excelente Protector!»."
    },
    {
      "itemNumber": 9,
      "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "note": "رواه البخاري (٦٣٨٤) ومسلم من حديث أبي موسى الأشعري رضي الله عنه: «ألا أدلك على كلمة هي كنز من كنوز الجنة».",
      "noteEs": "Bujari (6384) y Muslim, de Abu Musa al-Ashari: «¿Te indico unas palabras que son un tesoro del Paraíso?».",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No hay fuerza ni poder sino en Dios»."
    },
    {
      "itemNumber": 10,
      "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      "note": "رواه أبو داود (٥٠٨٨) والترمذي (٣٣٨٨) وابن ماجه من حديث عثمان بن عفان رضي الله عنه: من قالها ثلاثاً صباحاً ومساءً لم يضره شيء.",
      "noteEs": "Abu Dawud (5088), Tirmidhi (3388) e Ibn Mayah, de Uzmán ibn Affán: quien la diga tres veces por la mañana y por la tarde, nada le dañará.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«En el nombre de Dios, con cuyo nombre nada daña en la tierra ni en el cielo; Él es el que todo lo oye, el que todo lo sabe»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَسَاوِسِ الشَّيْطَانِ وَخَطَرَاتِ السُّوءِ، فَثَبِّتْ قَلْبِي عَلَى الْيَقِينِ وَحُسْنِ الظَّنِّ بِكَ، وَاشْرَحْ صَدْرِي لِلتَّوْحِيدِ وَالطُّمَأْنِينَةِ، وَاصْرِفْ عَنِّي الشُّكُوكَ وَالْأَوْهَامَ، وَأَعِنِّي عَلَى الْإِعْرَاضِ عَمَّا يُلْقِيهِ الشَّيْطَانُ، وَاجْعَلْنِي مِنْ عِبَادِكَ الَّذِينَ لَيْسَ لِلشَّيْطَانِ عَلَيْهِمْ سُلْطَانٌ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Me refugio en Ti de los susurros de Shaitán y de los pensamientos malos. Afianza mi corazón en la certeza y en pensar bien de Ti, abre mi pecho a la unicidad y a la calma, aparta de mí las dudas y las ilusiones, ayúdame a ignorar lo que Shaitán me arroja y haz que sea de Tus siervos sobre quienes Shaitán no tiene autoridad»."
    }
  ]
 },
 {
  "id": "ah_fear_illness",
  "titleAr": "أخاف من المرض",
  "titleEs": "Tengo miedo a la enfermedad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿قُل لَّن يُصِيبَنَآ إِلَّا مَا كَتَبَ ٱللَّهُ لَنَا هُوَ مَوۡلَىٰنَاۚ وَعَلَى ٱللَّهِ فَلۡيَتَوَكَّلِ ٱلۡمُؤۡمِنُونَ ٥١﴾",
      "note": "سورة التوبة · الآية ٥١",
      "noteEs": "Corán 9:51 (El Arrepentimiento)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Diles [¡Oh, Mujámmad!]: “Solo nos sucede lo que Dios decretó para nosotros. Él es nuestro Guardián, y a Dios se encomiendan los creyentes”."
    },
    {
      "itemNumber": 2,
      "text": "﴿ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدۡ جَمَعُواْ لَكُمۡ فَٱخۡشَوۡهُمۡ فَزَادَهُمۡ إِيمَٰنٗا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ ١٧٣﴾",
      "note": "سورة آل عمران · الآية ١٧٣",
      "noteEs": "Corán 3:173 (La Familia de Imran)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "A ellos les fue dicho: “Los enemigos se han agrupado contra ustedes, no podrán con ellos”. Pero esto solo les aumentó la fe y dijeron: “Dios es suficiente para nosotros, porque Él es el mejor protector”,"
    },
    {
      "itemNumber": 3,
      "text": "﴿فَإِن تَوَلَّوۡاْ فَقُلۡ حَسۡبِيَ ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَۖ عَلَيۡهِ تَوَكَّلۡتُۖ وَهُوَ رَبُّ ٱلۡعَرۡشِ ٱلۡعَظِيمِ ١٢٩﴾",
      "note": "سورة التوبة · الآية ١٢٩",
      "noteEs": "Corán 9:129 (El Arrepentimiento)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "[¡Oh, Mujámmad!] Si rechazan [el Mensaje] diles: “Me es suficiente con Dios, no hay otra divinidad salvo Él, a Él me encomiendo y Él es el Señor del Trono grandioso”."
    },
    {
      "itemNumber": 4,
      "text": "﴿وَإِن يَمۡسَسۡكَ ٱللَّهُ بِضُرّٖ فَلَا كَاشِفَ لَهُۥٓ إِلَّا هُوَۖ وَإِن يُرِدۡكَ بِخَيۡرٖ فَلَا رَآدَّ لِفَضۡلِهِۦۚ يُصِيبُ بِهِۦ مَن يَشَآءُ مِنۡ عِبَادِهِۦۚ وَهُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ ١٠٧﴾",
      "note": "سورة يونس · الآية ١٠٧",
      "noteEs": "Corán 10:107 (Jonás)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Si Dios te azota con una desgracia, nadie excepto Él podrá librarte de ella. Y si te concede un bien, nadie podrá impedir que te alcance. Dios concede Su gracia a quien quiere de Sus siervos. Él es el Absolvedor, el Misericordioso."
    },
    {
      "itemNumber": 5,
      "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ",
      "note": "رواه أبو داود (١٥٥٤) والنسائي من حديث أنس رضي الله عنه، وصححه الألباني.",
      "noteEs": "Abu Dawud (1554) y Nasai, de Anas; Albani lo declaró auténtico.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Me refugio en Ti de la lepra blanca, de la locura, de la lepra y de las peores enfermedades»."
    },
    {
      "itemNumber": 6,
      "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
      "note": "رواه مسلم (٢٧٣٩) من حديث عبد الله بن عمر رضي الله عنهما.",
      "noteEs": "Muslim (2739), de Abdullah ibn Umar.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Me refugio en Ti de que desaparezca Tu bendición, de que cambie el bienestar que me diste, de Tu castigo repentino y de todo Tu enojo»."
    },
    {
      "itemNumber": 7,
      "text": "سَلُوا اللَّهَ الْعَفْوَ وَالْعَافِيَةَ، فَإِنَّ أَحَدًا لَمْ يُعْطَ بَعْدَ الْيَقِينِ خَيْرًا مِنَ الْعَافِيَةِ",
      "note": "رواه الترمذي (٣٥٥٨) من حديث أبي بكر رضي الله عنه، وصححه الألباني. توجيه نبوي بسؤال العافية.",
      "noteEs": "Tirmidhi (3558), de Abu Bakr (que Dios esté complacido con él), autenticado por Albani. Es una enseñanza profética para pedir el bienestar.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Pedid a Dios el perdón y el bienestar, pues a nadie se le ha dado, después de la certeza, nada mejor que el bienestar»."
    },
    {
      "itemNumber": 8,
      "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
      "note": "رواه ابن ماجه (٣٨٧١) وأبو داود (٥٠٧٤) من حديث ابن عمر رضي الله عنهما، وصححه الألباني.",
      "noteEs": "Ibn Mayah (3871) y Abu Dawud (5074), de Ibn Umar, autenticado por Albani.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Te pido el perdón y el bienestar en esta vida y en la otra»."
    },
    {
      "itemNumber": 9,
      "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      "note": "رواه أبو داود (٥٠٨٨) والترمذي (٣٣٨٨) وابن ماجه من حديث عثمان بن عفان رضي الله عنه: من قالها ثلاثاً صباحاً ومساءً لم يضره شيء.",
      "noteEs": "Abu Dawud (5088), Tirmidhi (3388) e Ibn Mayah, de Uzmán ibn Affán: quien la diga tres veces por la mañana y por la tarde, nada le dañará.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«En el nombre de Dios, con cuyo nombre nada daña en la tierra ni en el cielo; Él es el que todo lo oye, el que todo lo sabe»."
    },
    {
      "itemNumber": 10,
      "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      "note": "رواه مسلم (٢٧٠٨) من حديث أبي هريرة رضي الله عنه: «من قالها ثلاث مرات حين يمسي لم تضره حُمَّة تلك الليلة».",
      "noteEs": "Muslim (2708), de Abu Huraira: quien la diga tres veces al atardecer, no le dañará ese anochecer ningún veneno ni picadura.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ إِنِّي أَخَافُ زَوَالَ عَافِيَتِكَ فَاحْفَظْ عَلَيَّ صِحَّتِي، وَاجْعَلْ خَوْفِي مِنَ الْمَرَضِ تَوَكُّلًا عَلَيْكَ لَا قَلَقًا يُرْهِقُ قَلْبِي، وَاصْرِفْ عَنِّي وَعَنْ أَحِبَّتِي كُلَّ سُوءٍ وَبَلَاءٍ، وَاكْتُبْ لَنَا الْعَافِيَةَ فِي الدِّينِ وَالدُّنْيَا وَالْآخِرَةِ، وَارْزُقْنِي الرِّضَا بِمَا قَدَّرْتَ، فَلَا يُصِيبُنَا إِلَّا مَا كَتَبْتَ لَنَا.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Temo que desaparezca el bienestar que me diste: protege mi salud. Haz que mi miedo a la enfermedad sea confianza en Ti y no una inquietud que agote mi corazón, aparta de mí y de mis seres queridos todo mal y toda prueba, escríbenos el bienestar en la religión, en esta vida y en la otra, y concédeme la conformidad con lo que has decretado, pues nada nos alcanzará salvo lo que Tú nos has escrito»."
    }
  ]
 },
 {
  "id": "ah_heal_dear",
  "titleAr": "أطلب الشفاء لشخص عزيز",
  "titleEs": "Pido la curación de un ser querido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿وَأَيُّوبَ إِذۡ نَادَىٰ رَبَّهُۥٓ أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّٰحِمِينَ ٨٣﴾",
      "note": "سورة الأنبياء · الآية ٨٣",
      "noteEs": "Corán 21:83 (Los Profetas)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "[El Profeta] Job invocó a su Señor: “[¡Oh, Dios! Tú bien sabes que] he sido probado con enfermedades, pero Tú eres el más Misericordioso”."
    },
    {
      "itemNumber": 2,
      "text": "﴿وَإِذَا مَرِضۡتُ فَهُوَ يَشۡفِينِ ٨٠﴾",
      "note": "سورة الشعراء · الآية ٨٠",
      "noteEs": "Corán 26:80 (Los Poetas)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Cuando enfermo, Él es Quien me cura."
    },
    {
      "itemNumber": 3,
      "text": "﴿وَنُنَزِّلُ مِنَ ٱلۡقُرۡءَانِ مَا هُوَ شِفَآءٞ وَرَحۡمَةٞ لِّلۡمُؤۡمِنِينَ وَلَا يَزِيدُ ٱلظَّٰلِمِينَ إِلَّا خَسَارٗا ٨٢﴾",
      "note": "سورة الإسراء · الآية ٨٢",
      "noteEs": "Corán 17:82 (El Viaje Nocturno)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Revelo en el Corán lo que es sanación y misericordia para los creyentes, pero al mismo tiempo no hace sino aumentar la perdición de los idólatras."
    },
    {
      "itemNumber": 4,
      "text": "﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ مَٰلِكِ يَوۡمِ ٱلدِّينِ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾",
      "note": "سورة الفاتحة · الآيات ١-٧",
      "noteEs": "Corán 1:1-7 (La Apertura)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron."
    },
    {
      "itemNumber": 5,
      "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
      "note": "رواه البخاري (٥٦٧٥ و٥٧٤٣) من حديث عائشة رضي الله عنها: كان النبي ﷺ يقولها للمريض، وكان يعوّذ بها بعض أهله ويمسح بيده اليمنى.",
      "noteEs": "Bujari (5675 y 5743), de Aisha (que Dios esté complacido con ella): el Profeta ﷺ la decía al enfermo y con ella protegía a algunos de los suyos pasándoles la mano derecha.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad»."
    },
    {
      "itemNumber": 6,
      "text": "اللَّهُمَّ اشْفِ عَبْدَكَ، يَنْكَأُ لَكَ عَدُوًّا، أَوْ يَمْشِي لَكَ إِلَى صَلَاةٍ",
      "note": "رواه أبو داود (٣١٠٧) من حديث عبد الله بن عمرو رضي الله عنهما: يقولها عائد المريض. وصححه الألباني.",
      "noteEs": "Abu Dawud (3107), de Abdullah ibn Amr: lo dice quien visita al enfermo. Albani lo declaró auténtico. Una variante dice «caminar hacia el funeral» en lugar de «hacia la oración».",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Cura a Tu siervo, para que sea útil a Tu causa o camine hacia la oración»."
    },
    {
      "itemNumber": 7,
      "text": "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
      "note": "رواه أبو داود (٣١٠٦) والترمذي (٢٠٨٣) من حديث ابن عباس رضي الله عنهما، وصححه الألباني: «ما من عبد مسلم يعود مريضاً لم يحضر أجله فيقول عنده سبع مرات… إلا عافاه الله من ذلك المرض».",
      "noteEs": "Abu Dawud (3106) y Tirmidhi (2083), de Ibn Abbas; Albani lo declaró auténtico: quien visite a un enfermo cuyo plazo no ha llegado y lo diga siete veces, Dios lo cura de esa enfermedad.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 7,
      "maxCount": 7,
      "explanationEs": "«Pido a Dios, el Grandioso, Señor del Trono Majestuoso, que te cure»."
    },
    {
      "itemNumber": 8,
      "text": "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
      "note": "رواه مسلم (٢١٨٦) من حديث أبي سعيد رضي الله عنه: رقية جبريل عليه السلام للنبي ﷺ.",
      "noteEs": "Muslim (2186), de Abu Said (que Dios esté complacido con él): la ruqya que Yibril (la paz sea con él) recitó al Profeta ﷺ.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«En el nombre de Dios te recito la ruqya, contra todo lo que te dañe, contra el mal de toda alma y de todo ojo envidioso. Que Dios te sane. En el nombre de Dios te recito la ruqya»."
    },
    {
      "itemNumber": 9,
      "text": "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ",
      "note": "رواه البخاري (٣٦١٦) من حديث ابن عباس رضي الله عنهما: كان النبي ﷺ إذا دخل على مريض يعوده قال ذلك.",
      "noteEs": "Bujari (3616), de Ibn Abbas: cuando el Profeta ﷺ visitaba a un enfermo, decía estas palabras.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«No pasa nada: será una purificación, si Dios quiere»."
    },
    {
      "itemNumber": 10,
      "text": "سَلُوا اللَّهَ الْعَفْوَ وَالْعَافِيَةَ، فَإِنَّ أَحَدًا لَمْ يُعْطَ بَعْدَ الْيَقِينِ خَيْرًا مِنَ الْعَافِيَةِ",
      "note": "رواه الترمذي (٣٥٥٨) من حديث أبي بكر رضي الله عنه، وصححه الألباني. توجيه نبوي بسؤال العافية.",
      "noteEs": "Tirmidhi (3558), de Abu Bakr (que Dios esté complacido con él), autenticado por Albani. Es una enseñanza profética para pedir el bienestar.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Pedid a Dios el perdón y el bienestar, pues a nadie se le ha dado, después de la certeza, nada mejor que el bienestar»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ إِنَّ مَنْ أُحِبُّ مُبْتَلًى بِمَرَضِهِ بَيْنَ يَدَيْكَ، وَقَلْبِي مُعَلَّقٌ بِرَحْمَتِكَ، فَاشْفِهِ شِفَاءً لَا يُغَادِرُ سَقَمًا، وَخَفِّفْ عَنْهُ أَلَمَهُ، وَأَنْزِلْ عَلَيْهِ السَّكِينَةَ وَالصَّبْرَ، وَارْزُقْنَا وَإِيَّاهُ الرِّضَا بِقَضَائِكَ، وَاجْعَلْ مَا أَصَابَهُ رِفْعَةً لَهُ وَكَفَّارَةً، وَرُدَّهُ إِلَى أَهْلِهِ سَالِمًا مُعَافًى بِفَضْلِكَ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Quien amo está probado con su enfermedad ante Ti y mi corazón está colgado de Tu misericordia. Cúralo con una curación que no deje rastro de enfermedad, alivia su dolor, haz descender sobre él la serenidad y la paciencia, concédenos a él y a mí la conformidad con Tu decreto, haz de lo que le ha ocurrido una elevación y una expiación para él, y devuélvelo a su familia sano y restablecido por Tu favor»."
    }
  ]
 },
 {
  "id": "ah_ruqya",
  "titleAr": "أريد الرقية الشرعية",
  "titleEs": "Quiero la ruqya legítima",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ مَٰلِكِ يَوۡمِ ٱلدِّينِ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾",
      "note": "سورة الفاتحة · الآيات ١-٧",
      "noteEs": "Corán 1:1-7 (La Apertura)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron."
    },
    {
      "itemNumber": 2,
      "text": "﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ ٢٥٥﴾",
      "note": "سورة البقرة · الآية ٢٥٥",
      "noteEs": "Corán 2:255 (La Vaca)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "¡Dios! No existe nada ni nadie con derecho a ser adorado excepto Él, el Viviente [Eterno], el Sustentador [y Gobernador de toda la creación]. No Lo afectan somnolencia ni sueño. Suyo es cuanto hay en los cielos y la Tierra. ¿Quién podrá interceder ante Él si no es con Su permiso? Conoce el pasado y el futuro [lo manifiesto y lo oculto] y nadie abarca de Su conocimiento salvo lo que Él quiere. El escabel de Su Trono abarca los cielos y la Tierra, y la custodia [y mantenimiento] de ambos no Lo agobia. Y Él es el Sublime, el Grandioso."
    },
    {
      "itemNumber": 3,
      "text": "﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
      "note": "سور الإخلاص والفلق والناس (المعوّذات). كان النبي ﷺ يقرؤها ثلاثاً وينفث في كفّيه ويمسح بهما جسده: رواه البخاري (٥٠١٧) من حديث عائشة رضي الله عنها.",
      "noteEs": "Corán 112, 113 y 114 (las tres suras de refugio). El Profeta ﷺ las recitaba tres veces, soplaba suavemente en las palmas y se las pasaba por el cuerpo: Bujari (5017), de Aisha.",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”. Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”. Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”."
    },
    {
      "itemNumber": 4,
      "text": "﴿وَنُنَزِّلُ مِنَ ٱلۡقُرۡءَانِ مَا هُوَ شِفَآءٞ وَرَحۡمَةٞ لِّلۡمُؤۡمِنِينَ وَلَا يَزِيدُ ٱلظَّٰلِمِينَ إِلَّا خَسَارٗا ٨٢﴾",
      "note": "سورة الإسراء · الآية ٨٢",
      "noteEs": "Corán 17:82 (El Viaje Nocturno)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Revelo en el Corán lo que es sanación y misericordia para los creyentes, pero al mismo tiempo no hace sino aumentar la perdición de los idólatras."
    },
    {
      "itemNumber": 5,
      "text": "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
      "note": "رواه مسلم (٢١٨٦) من حديث أبي سعيد رضي الله عنه: رقية جبريل عليه السلام للنبي ﷺ.",
      "noteEs": "Muslim (2186), de Abu Said (que Dios esté complacido con él): la ruqya que Yibril (la paz sea con él) recitó al Profeta ﷺ.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«En el nombre de Dios te recito la ruqya, contra todo lo que te dañe, contra el mal de toda alma y de todo ojo envidioso. Que Dios te sane. En el nombre de Dios te recito la ruqya»."
    },
    {
      "itemNumber": 6,
      "text": "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
      "note": "رواه مسلم (٢٢٠٢): يضع يده على موضع الألم من جسده ويقول «بسم الله» ثلاثاً، ثم يقول هذا الدعاء سبع مرات.",
      "noteEs": "Muslim (2202): se pone la mano sobre el lugar del dolor, se dice «Bismil·lah» tres veces y luego esta súplica siete veces.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 7,
      "maxCount": 7,
      "explanationEs": "«Me refugio en la fuerza de Dios y en Su poder del mal que siento y del que temo»."
    },
    {
      "itemNumber": 7,
      "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      "note": "رواه مسلم (٢٧٠٨) من حديث أبي هريرة رضي الله عنه: «من قالها ثلاث مرات حين يمسي لم تضره حُمَّة تلك الليلة».",
      "noteEs": "Muslim (2708), de Abu Huraira: quien la diga tres veces al atardecer, no le dañará ese anochecer ningún veneno ni picadura.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado»."
    },
    {
      "itemNumber": 8,
      "text": "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
      "note": "رواه البخاري (٣٣٧١) من حديث ابن عباس رضي الله عنهما: كان النبي ﷺ يعوّذ بها الحسن والحسين. ويقولها المرء لأبنائه ولمن يخاف عليه.",
      "noteEs": "Bujari (3371), de Ibn Abbas: el Profeta ﷺ protegía con ella a Hasan y Husain. Para una sola persona se dice «Uidhuka» (أُعِيذُكَ) en lugar de «Uidhukuma».",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Os pongo bajo la protección de las palabras perfectas de Dios, contra todo demonio, todo animal dañino y todo mal de ojo»."
    },
    {
      "itemNumber": 9,
      "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
      "note": "رواه البخاري (٥٦٧٥ و٥٧٤٣) من حديث عائشة رضي الله عنها: كان النبي ﷺ يقولها للمريض، وكان يعوّذ بها بعض أهله ويمسح بيده اليمنى.",
      "noteEs": "Bujari (5675 y 5743), de Aisha (que Dios esté complacido con ella): el Profeta ﷺ la decía al enfermo y con ella protegía a algunos de los suyos pasándoles la mano derecha.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad»."
    },
    {
      "itemNumber": 10,
      "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      "note": "رواه أبو داود (٥٠٨٨) والترمذي (٣٣٨٨) وابن ماجه من حديث عثمان بن عفان رضي الله عنه: من قالها ثلاثاً صباحاً ومساءً لم يضره شيء.",
      "noteEs": "Abu Dawud (5088), Tirmidhi (3388) e Ibn Mayah, de Uzmán ibn Affán: quien la diga tres veces por la mañana y por la tarde, nada le dañará.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«En el nombre de Dios, con cuyo nombre nada daña en la tierra ni en el cielo; Él es el que todo lo oye, el que todo lo sabe»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ إِنِّي أَسْتَشْفِي بِكَلَامِكَ وَأَتَوَكَّلُ عَلَيْكَ، فَاجْعَلِ الْقُرْآنَ شِفَاءً لِي وَرَحْمَةً، وَأَذْهِبْ بِهِ كُلَّ ضُرٍّ وَسُوءٍ وَأَذًى، وَاحْفَظْنِي بِأَسْمَائِكَ الْحُسْنَى وَكَلِمَاتِكَ التَّامَّاتِ مِنْ شَرِّ كُلِّ ذِي شَرٍّ، وَاجْعَلْ رُقْيَتِي خَالِصَةً لِوَجْهِكَ، لَا أَرَى النَّفْعَ إِلَّا مِنْكَ وَلَا الضُّرَّ إِلَّا بِإِذْنِكَ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Busco la curación en Tu palabra y confío en Ti. Haz del Corán una curación y una misericordia para mí, aleja con él todo daño, mal y perjuicio, protégeme con Tus nombres más bellos y Tus palabras perfectas del mal de todo malhechor, y haz que mi ruqya sea sincera solo por Ti: no veo el beneficio sino en Ti, ni el daño sino con Tu permiso»."
    }
  ]
 },
 {
  "id": "ah_evil_eye",
  "titleAr": "أطلب الحماية من العين والحسد",
  "titleEs": "Pido protección del mal de ojo y la envidia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "text": "﴿وَلَوۡلَآ إِذۡ دَخَلۡتَ جَنَّتَكَ قُلۡتَ مَا شَآءَ ٱللَّهُ لَا قُوَّةَ إِلَّا بِٱللَّهِۚ إِن تَرَنِ أَنَا۠ أَقَلَّ مِنكَ مَالٗا وَوَلَدٗا ٣٩﴾",
      "note": "سورة الكهف · الآية ٣٩",
      "noteEs": "Corán 18:39 (La Caverna)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Deberías haber dicho cuando ingresaste a tus viñedos: ‘Esto es lo que Dios ha querido, todo el poder proviene de Dios’. Ya ves que poseo menos riqueza e hijos que tú."
    },
    {
      "itemNumber": 2,
      "text": "﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
      "note": "سور الإخلاص والفلق والناس (المعوّذات). كان النبي ﷺ يقرؤها ثلاثاً وينفث في كفّيه ويمسح بهما جسده: رواه البخاري (٥٠١٧) من حديث عائشة رضي الله عنها.",
      "noteEs": "Corán 112, 113 y 114 (las tres suras de refugio). El Profeta ﷺ las recitaba tres veces, soplaba suavemente en las palmas y se las pasaba por el cuerpo: Bujari (5017), de Aisha.",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”. Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”. Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”."
    },
    {
      "itemNumber": 3,
      "text": "﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ ٢٥٥﴾",
      "note": "سورة البقرة · الآية ٢٥٥",
      "noteEs": "Corán 2:255 (La Vaca)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "¡Dios! No existe nada ni nadie con derecho a ser adorado excepto Él, el Viviente [Eterno], el Sustentador [y Gobernador de toda la creación]. No Lo afectan somnolencia ni sueño. Suyo es cuanto hay en los cielos y la Tierra. ¿Quién podrá interceder ante Él si no es con Su permiso? Conoce el pasado y el futuro [lo manifiesto y lo oculto] y nadie abarca de Su conocimiento salvo lo que Él quiere. El escabel de Su Trono abarca los cielos y la Tierra, y la custodia [y mantenimiento] de ambos no Lo agobia. Y Él es el Sublime, el Grandioso."
    },
    {
      "itemNumber": 4,
      "text": "﴿وَإِن يَمۡسَسۡكَ ٱللَّهُ بِضُرّٖ فَلَا كَاشِفَ لَهُۥٓ إِلَّا هُوَۖ وَإِن يُرِدۡكَ بِخَيۡرٖ فَلَا رَآدَّ لِفَضۡلِهِۦۚ يُصِيبُ بِهِۦ مَن يَشَآءُ مِنۡ عِبَادِهِۦۚ وَهُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ ١٠٧﴾",
      "note": "سورة يونس · الآية ١٠٧",
      "noteEs": "Corán 10:107 (Jonás)",
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "explanationEs": "Si Dios te azota con una desgracia, nadie excepto Él podrá librarte de ella. Y si te concede un bien, nadie podrá impedir que te alcance. Dios concede Su gracia a quien quiere de Sus siervos. Él es el Absolvedor, el Misericordioso."
    },
    {
      "itemNumber": 5,
      "text": "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
      "note": "رواه البخاري (٣٣٧١) من حديث ابن عباس رضي الله عنهما: كان النبي ﷺ يعوّذ بها الحسن والحسين. ويقولها المرء لأبنائه ولمن يخاف عليه.",
      "noteEs": "Bujari (3371), de Ibn Abbas: el Profeta ﷺ protegía con ella a Hasan y Husain. Para una sola persona se dice «Uidhuka» (أُعِيذُكَ) en lugar de «Uidhukuma».",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Os pongo bajo la protección de las palabras perfectas de Dios, contra todo demonio, todo animal dañino y todo mal de ojo»."
    },
    {
      "itemNumber": 6,
      "text": "إِذَا رَأَى أَحَدُكُمْ مِنْ أَخِيهِ مَا يُعْجِبُهُ فَلْيَدْعُ لَهُ بِالْبَرَكَةِ",
      "note": "رواه ابن ماجه (٣٥٠٩) من حديث عامر بن ربيعة رضي الله عنه، وصححه الألباني. وهو من أعظم ما يدفع العين.",
      "noteEs": "Ibn Mayah (3509), de Amir ibn Rabía; autenticado por Albani. Es una de las mejores defensas contra el mal de ojo. La fórmula concreta no está fijada en el hadiz; es una aplicación de la enseñanza.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«Cuando alguno de vosotros vea en su hermano algo que le agrade, que pida para él la bendición». Por ejemplo: «Ma sha Allah, ¡que Dios te bendiga en ello!»."
    },
    {
      "itemNumber": 7,
      "text": "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
      "note": "رواه مسلم (٢١٨٦) من حديث أبي سعيد رضي الله عنه: رقية جبريل عليه السلام للنبي ﷺ.",
      "noteEs": "Muslim (2186), de Abu Said (que Dios esté complacido con él): la ruqya que Yibril (la paz sea con él) recitó al Profeta ﷺ.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«En el nombre de Dios te recito la ruqya, contra todo lo que te dañe, contra el mal de toda alma y de todo ojo envidioso. Que Dios te sane. En el nombre de Dios te recito la ruqya»."
    },
    {
      "itemNumber": 8,
      "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      "note": "رواه مسلم (٢٧٠٨) من حديث أبي هريرة رضي الله عنه: «من قالها ثلاث مرات حين يمسي لم تضره حُمَّة تلك الليلة».",
      "noteEs": "Muslim (2708), de Abu Huraira: quien la diga tres veces al atardecer, no le dañará ese anochecer ningún veneno ni picadura.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado»."
    },
    {
      "itemNumber": 9,
      "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      "note": "رواه أبو داود (٥٠٨٨) والترمذي (٣٣٨٨) وابن ماجه من حديث عثمان بن عفان رضي الله عنه: من قالها ثلاثاً صباحاً ومساءً لم يضره شيء.",
      "noteEs": "Abu Dawud (5088), Tirmidhi (3388) e Ibn Mayah, de Uzmán ibn Affán: quien la diga tres veces por la mañana y por la tarde, nada le dañará.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "count": 3,
      "maxCount": 3,
      "explanationEs": "«En el nombre de Dios, con cuyo nombre nada daña en la tierra ni en el cielo; Él es el que todo lo oye, el que todo lo sabe»."
    },
    {
      "itemNumber": 10,
      "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
      "note": "رواه البخاري (٥٦٧٥ و٥٧٤٣) من حديث عائشة رضي الله عنها: كان النبي ﷺ يقولها للمريض، وكان يعوّذ بها بعض أهله ويمسح بيده اليمنى.",
      "noteEs": "Bujari (5675 y 5743), de Aisha (que Dios esté complacido con ella): el Profeta ﷺ la decía al enfermo y con ella protegía a algunos de los suyos pasándoles la mano derecha.",
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "noCounter": true,
      "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad»."
    },
    {
      "itemNumber": 11,
      "text": "اللَّهُمَّ احْفَظْنِي وَأَهْلِي وَمَالِي مِنْ كُلِّ عَيْنٍ لَامَّةٍ وَحَاسِدٍ وَذِي شَرٍّ، وَبَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَاجْعَلْنَا فِي حِفْظِكَ وَرِعَايَتِكَ، وَاكْفِنَا شَرَّ مَنْ يَكِيدُ لَنَا، وَطَهِّرْ قُلُوبَنَا مِنَ الْحَسَدِ وَالْغِلِّ، وَاجْعَلْنَا نَقُولُ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ كُلَّمَا رَأَيْنَا مَا يُعْجِبُنَا، إِنَّكَ سَمِيعٌ قَرِيبٌ مُجِيبٌ.",
      "note": "دعاء عام صِيغ بألفاظ سهلة ومعانٍ مأخوذة من القرآن والسنة (ليس نصاً مرفوعاً).",
      "noteEs": "Súplica general redactada en palabras sencillas con ideas tomadas del Corán y la Sunna (no es un texto transmitido del Profeta).",
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "noCounter": true,
      "explanationEs": "«¡Oh Dios! Protégeme a mí, a mi familia y a mis bienes de todo mal de ojo, de todo envidioso y de todo malhechor. Bendícenos en lo que nos has dado, ponnos bajo Tu protección y cuidado, líbranos del mal de quien maquina contra nosotros, purifica nuestros corazones de la envidia y el rencor, y haznos decir “Ma sha Allah, la qüwwata illa bil·lah” cada vez que veamos algo que nos guste. Tú eres Quien oye, está cerca y responde»."
    }
  ]
 },
 {
  "id": "ah_sad",
  "titleAr": "أنا حزين",
  "titleEs": "Estoy triste",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_worried",
  "titleAr": "أنا مهموم",
  "titleEs": "Estoy agobiado por las preocupaciones",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_anxious_afraid",
  "titleAr": "أنا قلق وخائف",
  "titleEs": "Estoy ansioso y con miedo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_distress",
  "titleAr": "أشعر بالضيق والكرب",
  "titleEs": "Siento opresión y angustia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_lonely",
  "titleAr": "أشعر بالوحدة",
  "titleEs": "Me siento solo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_frustrated",
  "titleAr": "أشعر بالإحباط",
  "titleEs": "Me siento frustrado",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_hard_trial",
  "titleAr": "أمر بابتلاء صعب",
  "titleEs": "Atravieso una prueba difícil",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_patience",
  "titleAr": "أحتاج إلى الصبر والقوة",
  "titleEs": "Necesito paciencia y fortaleza",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_peace",
  "titleAr": "أريد راحة البال والطمأنينة",
  "titleEs": "Quiero paz interior y sosiego",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_fear_future",
  "titleAr": "أخاف من المستقبل",
  "titleEs": "Tengo miedo al futuro",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_seek_rizq",
  "titleAr": "أطلب الرزق",
  "titleEs": "Busco sustento",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_seek_job",
  "titleAr": "أبحث عن عمل",
  "titleEs": "Busco trabajo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_new_job",
  "titleAr": "أريد وظيفة جديدة",
  "titleEs": "Quiero un nuevo empleo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_more_income",
  "titleAr": "أريد زيادة دخلي",
  "titleEs": "Quiero aumentar mis ingresos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_in_debt",
  "titleAr": "أنا مديون",
  "titleEs": "Tengo deudas",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_cant_pay",
  "titleAr": "لا أستطيع سداد ديوني",
  "titleEs": "No puedo pagar mis deudas",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_financial_strain",
  "titleAr": "أعاني من ضيق مالي",
  "titleEs": "Atravieso apuros económicos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_barakah_money",
  "titleAr": "أريد البركة في مالي",
  "titleEs": "Quiero bendición en mi dinero",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_business",
  "titleAr": "أريد النجاح في تجارتي",
  "titleEs": "Quiero éxito en mi negocio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_lose_job",
  "titleAr": "أخاف من فقدان عملي",
  "titleEs": "Temo perder mi trabajo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_poverty",
  "titleAr": "أريد التخلص من الفقر والحاجة",
  "titleEs": "Quiero salir de la pobreza y la necesidad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_seek_house",
  "titleAr": "أطلب منزلاً",
  "titleEs": "Busco una casa",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_buy_house",
  "titleAr": "أريد شراء منزل",
  "titleEs": "Quiero comprar una casa",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_suitable_housing",
  "titleAr": "أبحث عن سكن مناسب",
  "titleEs": "Busco una vivienda adecuada",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_move_better",
  "titleAr": "أريد الانتقال إلى مكان أفضل",
  "titleEs": "Quiero mudarme a un lugar mejor",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_new_country",
  "titleAr": "أريد الاستقرار في بلد جديد",
  "titleEs": "Quiero establecerme en un país nuevo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_easy_travel",
  "titleAr": "أطلب تيسير السفر والهجرة",
  "titleEs": "Pido facilidad en el viaje y la emigración",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_blessed_home",
  "titleAr": "أريد بيتاً مباركاً",
  "titleEs": "Quiero un hogar bendecido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_protect_home",
  "titleAr": "أطلب حماية منزلي وأهلي",
  "titleEs": "Pido protección para mi casa y mi familia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_righteous_offspring",
  "titleAr": "أطلب الذرية الصالحة",
  "titleEs": "Pido descendencia piadosa",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_guide_children",
  "titleAr": "أريد هداية أبنائي",
  "titleEs": "Quiero la guía de mis hijos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_fear_children",
  "titleAr": "أخاف على أبنائي",
  "titleEs": "Temo por mis hijos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_spouse_righteous",
  "titleAr": "أطلب صلاح زوجي أو زوجتي",
  "titleEs": "Pido la rectitud de mi pareja",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_fix_marriage",
  "titleAr": "أريد إصلاح علاقتي الزوجية",
  "titleEs": "Quiero arreglar mi matrimonio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_family_problems",
  "titleAr": "أعاني من مشاكل عائلية",
  "titleEs": "Tengo problemas familiares",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_heal_parents",
  "titleAr": "أطلب الشفاء لوالديّ",
  "titleEs": "Pido la curación de mis padres",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_barakah_family",
  "titleAr": "أريد البركة في أهلي",
  "titleEs": "Quiero bendición para mi familia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_protect_family",
  "titleAr": "أطلب الحماية لعائلتي",
  "titleEs": "Pido protección para mi familia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_tawba",
  "titleAr": "أريد التوبة",
  "titleEs": "Quiero arrepentirme",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_prayer_steadfast",
  "titleAr": "أريد الثبات على الصلاة",
  "titleEs": "Quiero constancia en la oración",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_guidance",
  "titleAr": "أريد الهداية",
  "titleEs": "Quiero la guía",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_leave_sins",
  "titleAr": "أريد التخلص من المعاصي",
  "titleEs": "Quiero dejar los pecados",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_strong_iman",
  "titleAr": "أريد تقوية إيماني",
  "titleEs": "Quiero fortalecer mi fe",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_good_ending",
  "titleAr": "أطلب حسن الخاتمة",
  "titleEs": "Pido un buen final",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_grave_punishment",
  "titleAr": "أخاف من عذاب القبر",
  "titleEs": "Temo el castigo de la tumba",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_forgiveness",
  "titleAr": "أطلب المغفرة والرحمة",
  "titleEs": "Pido perdón y misericordia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_memorize_quran",
  "titleAr": "أريد حفظ القرآن",
  "titleEs": "Quiero memorizar el Corán",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_khushu",
  "titleAr": "أريد الخشوع في الصلاة",
  "titleEs": "Quiero recogimiento en la oración",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_oppressed",
  "titleAr": "أتعرض للظلم",
  "titleEs": "Sufro una injusticia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_victory_oppressor",
  "titleAr": "أريد النصر على من ظلمني",
  "titleEs": "Quiero auxilio frente a quien me oprimió",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_no_solution",
  "titleAr": "أواجه مشكلة لا أجد لها حلاً",
  "titleEs": "Tengo un problema sin solución",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_need_fulfilled",
  "titleAr": "أريد قضاء حاجتي",
  "titleEs": "Quiero que se cumpla mi necesidad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_awaiting_news",
  "titleAr": "أنتظر خبراً مهماً",
  "titleEs": "Espero una noticia importante",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_ease_hard",
  "titleAr": "أريد تيسير أمر صعب",
  "titleEs": "Quiero facilidad en un asunto difícil",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_exit_ordeal",
  "titleAr": "أريد الخروج من محنة",
  "titleEs": "Quiero salir de una tribulación",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_relief",
  "titleAr": "أطلب الفرج",
  "titleEs": "Pido alivio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_protect_people",
  "titleAr": "أطلب الحماية من شر الناس",
  "titleEs": "Pido protección del mal de la gente",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_exam",
  "titleAr": "أستعد للامتحان",
  "titleEs": "Me preparo para un examen",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_success",
  "titleAr": "أطلب النجاح والتوفيق",
  "titleEs": "Pido éxito y acierto",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_understanding",
  "titleAr": "أريد الفهم وسرعة الحفظ",
  "titleEs": "Quiero comprensión y rapidez al memorizar",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_new_opportunity",
  "titleAr": "أبحث عن فرصة جديدة",
  "titleEs": "Busco una nueva oportunidad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_right_decision",
  "titleAr": "أريد اتخاذ قرار صحيح",
  "titleEs": "Quiero tomar una decisión acertada",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_project",
  "titleAr": "أطلب التوفيق في مشروع",
  "titleEs": "Pido acierto en un proyecto",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_travel",
  "titleAr": "أريد السفر",
  "titleEs": "Voy a viajar",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_ease_affairs",
  "titleAr": "أريد تيسير أموري",
  "titleEs": "Quiero que mis asuntos se faciliten",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_marry",
  "titleAr": "أريد الزواج",
  "titleEs": "Quiero casarme",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_righteous_spouse",
  "titleAr": "أبحث عن زوج أو زوجة صالحة",
  "titleEs": "Busco una pareja piadosa",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_miss_deceased",
  "titleAr": "أشتاق إلى شخص متوفى",
  "titleEs": "Echo de menos a un fallecido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_mercy_dead",
  "titleAr": "أطلب الرحمة لموتاي",
  "titleEs": "Pido misericordia para mis difuntos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_urgent_need",
  "titleAr": "أريد قضاء حاجة عاجلة",
  "titleEs": "Tengo una necesidad urgente",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_husn_zann",
  "titleAr": "أريد حسن الظن بالله",
  "titleEs": "Quiero tener buena opinión de Allah",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_gratitude",
  "titleAr": "أريد شكر الله على نعمه",
  "titleEs": "Quiero agradecer a Allah sus bendiciones",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_relief_beloved",
  "titleAr": "أريد الفرج لشخص أحبه",
  "titleEs": "Quiero alivio para alguien a quien amo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 }
];

(function (global) {
  const groups = ahwalData;
  const sectionModule = {
    id: 'ahwal',
    folders: [{id:"ahcat_health",titleAr:"الصحة والشفاء",titleEs:"Salud",children:["ah_sick","ah_pain","ah_tired","ah_insomnia","ah_waswas","ah_fear_illness","ah_heal_dear","ah_ruqya","ah_evil_eye"]},{id:"ahcat_emotional",titleAr:"الحالة النفسية",titleEs:"Estado emocional",children:["ah_sad","ah_worried","ah_anxious_afraid","ah_distress","ah_lonely","ah_frustrated","ah_hard_trial","ah_patience","ah_peace","ah_fear_future"]},{id:"ahcat_rizq",titleAr:"الرزق والمال والعمل",titleEs:"Sustento y trabajo",children:["ah_seek_rizq","ah_seek_job","ah_new_job","ah_more_income","ah_in_debt","ah_cant_pay","ah_financial_strain","ah_barakah_money","ah_business","ah_lose_job","ah_poverty"]},{id:"ahcat_home",titleAr:"السكن والاستقرار",titleEs:"Vivienda y estabilidad",children:["ah_seek_house","ah_buy_house","ah_suitable_housing","ah_move_better","ah_new_country","ah_easy_travel","ah_blessed_home","ah_protect_home"]},{id:"ahcat_family",titleAr:"الأسرة والأبناء",titleEs:"Familia",children:["ah_righteous_offspring","ah_guide_children","ah_fear_children","ah_spouse_righteous","ah_fix_marriage","ah_family_problems","ah_heal_parents","ah_barakah_family","ah_protect_family"]},{id:"ahcat_faith",titleAr:"الدين والإيمان",titleEs:"Fe y espiritualidad",children:["ah_tawba","ah_prayer_steadfast","ah_guidance","ah_leave_sins","ah_strong_iman","ah_good_ending","ah_grave_punishment","ah_forgiveness","ah_memorize_quran","ah_khushu"]},{id:"ahcat_trials",titleAr:"المشاكل والابتلاءات",titleEs:"Problemas y dificultades",children:["ah_oppressed","ah_victory_oppressor","ah_no_solution","ah_need_fulfilled","ah_awaiting_news","ah_ease_hard","ah_exit_ordeal","ah_relief","ah_protect_people"]},{id:"ahcat_study",titleAr:"الدراسة والمستقبل",titleEs:"Estudios y futuro",children:["ah_exam","ah_success","ah_understanding","ah_new_opportunity","ah_right_decision","ah_project","ah_travel","ah_ease_affairs"]},{id:"ahcat_other",titleAr:"الزواج والعلاقات وحالات أخرى",titleEs:"Matrimonio, relaciones y otras situaciones",children:["ah_marry","ah_righteous_spouse","ah_miss_deceased","ah_mercy_dead","ah_urgent_need","ah_husn_zann","ah_gratitude","ah_relief_beloved"]}],
    getGroups: function () { return groups; },
    findGroup: function (groupId) { return groups.find(function (g) { return g.id === groupId; }) || null; },
    getTitle: function () { return (typeof currentLang !== 'undefined' && currentLang === 'es') ? 'Súplicas según mi situación' : 'أَدْعِيَةٌ حَسَبَ حَالَتِي'; },
    isDevotional: true,
    isQuranItem: function (item) { return false; },
    getCountUnit: function (es) { return es ? 'súplicas' : 'أدعية'; },
    open: function (skipPushState) {
      if (typeof global.showSection === 'function') global.showSection('ahwal', !!skipPushState);
    }
  };
  global.ZadSectionModules = global.ZadSectionModules || {};
  global.ZadSectionModules['ahwal'] = sectionModule;
  global.openAhwalSection = function (skipPushState) { sectionModule.open(!!skipPushState); };
})(window);
