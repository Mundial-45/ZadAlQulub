// ahwal.js — «أدعية حسب حالتي · Súplicas según mi situación». Sección propia (solo modo admin en la web mientras se construye).
// Contenido exclusivo de esta sección: cada situación (grupo) lleva sus propias súplicas. Las categorías son carpetas.
// Cada súplica se añade tras verificarla (Corán en Hafs con traducción de Isa García; hadices en Dorar.net / Sunnah.com).
const ahwalData = [
 {
  "id": "ah_sick",
  "titleAr": "أنا مريض (ألم، تعب، إرهاق)",
  "titleEs": "Estoy enfermo (dolor, cansancio, agotamiento)",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِذَا مَرِضۡتُ فَهُوَ يَشۡفِينِ ٨٠﴾",
    "explanationEs": "Cuando enfermo, Él es Quien me cura.",
    "note": "الشعراء ٨٠",
    "noteEs": "Corán 26:80",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَأَيُّوبَ إِذۡ نَادَىٰ رَبَّهُۥٓ أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّٰحِمِينَ ٨٣﴾",
    "explanationEs": "[El Profeta] Job invocó a su Señor: “[¡Oh, Dios! Tú bien sabes que] he sido probado con enfermedades, pero Tú eres el más Misericordioso”.",
    "note": "الأنبياء ٨٣",
    "noteEs": "Corán 21:83",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
    "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad».",
    "note": "البخاري ٥٦٧٥",
    "noteEs": "Bujari 5675",
    "noteAfter": "يَقُولُهَا الْمَرْءُ لِلْمَرِيضِ وَيَمْسَحُ بِيَدِهِ الْيُمْنَى.",
    "noteAfterEs": "Se dice sobre el enfermo pasando la mano derecha.",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
    "explanationEs": "«Me refugio en la fuerza de Dios y en Su poder del mal que siento y del que temo».",
    "note": "مسلم ٢٢٠٢",
    "noteEs": "Muslim 2202",
    "noteBefore": "ضَعْ يَدَكَ عَلَى مَوْضِعِ الْأَلَمِ وَقُلْ «بِسْمِ اللَّهِ» ثَلَاثًا، ثُمَّ قُلْ سَبْعَ مَرَّاتٍ:",
    "noteBeforeEs": "Pon la mano sobre el lugar del dolor, di «Bismil·lah» tres veces y luego esto siete veces:",
    "count": 7,
    "maxCount": 7
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    "explanationEs": "«No hay más dios que Tú, glorificado seas. En verdad, he sido de los injustos».",
    "note": "الترمذي ٣٥٠٥ · صحيح",
    "noteEs": "Tirmidhi 3505 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de la preocupación y la tristeza, de la incapacidad y la desgana, de la avaricia y la cobardía, de la carga de las deudas y del dominio de los hombres».",
    "note": "البخاري ٦٣٦٩",
    "noteEs": "Bujari 6369",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَا شَافِيَ الْمَرْضَى وَمُعَافِيَ الْمُبْتَلَيْنَ، قَدْ نَزَلَ بِي الْمَرَضُ وَأَنْتَ أَرْحَمُ بِي مِنْ نَفْسِي، فَاكْتُبْ لِي شِفَاءً عَاجِلًا لَا يُغَادِرُ سَقَمًا، وَاجْعَلْ فِي مَرَضِي تَكْفِيرًا لِسَيِّئَاتِي وَرِفْعَةً لِدَرَجَاتِي، وَأَعِنِّي عَلَى الصَّبْرِ وَالشُّكْرِ.",
    "explanationEs": "«¡Oh Dios, Sanador de los enfermos y Quien da bienestar a los probados! La enfermedad ha caído sobre mí y Tú eres más compasivo conmigo que yo mismo: escríbeme una curación pronta que no deje rastro de enfermedad, haz de mi enfermedad una expiación de mis faltas y una elevación de mis grados, y ayúdame a ser paciente y agradecido».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ الْأَلَمَ قَدِ اشْتَدَّ وَالْقَلْبَ قَدْ ضَاقَ، وَأَنْتَ الَّذِي لَا يُعْجِزُكَ شَيْءٌ، فَاكْشِفْ عَنِّي هَذَا الْوَجَعَ، وَهَوِّنْ عَلَيَّ لَحَظَاتِهِ، وَأَلْهِمْنِي صَبْرًا يَحْمِلُنِي حَتَّى يَزُولَ، وَلَا تَجْعَلْ شِدَّتَهُ سَبَبًا لِسَخَطٍ أَوْ جَزَعٍ.",
    "explanationEs": "«¡Oh Dios! El dolor se ha intensificado y el corazón se ha estrechado; Tú eres Aquel a quien nada se le resiste. Aparta de mí este dolor, hazme más llevaderos sus momentos, inspírame una paciencia que me sostenga hasta que desaparezca y no permitas que su dureza me lleve al enojo o a la desesperación».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أُصْبِحُ مُتْعَبًا وَأُمْسِي مُثْقَلًا، وَلَا قُوَّةَ لِي إِلَّا بِكَ، فَجَدِّدْ نَشَاطِي وَاشْرَحْ صَدْرِي، وَبَارِكْ لِي فِي قَلِيلِ جُهْدِي حَتَّى يَكْفِيَنِي، وَاجْعَلْ تَعَبِي فِي الْخَيْرِ مَرْفُوعًا عِنْدَكَ وَمَأْجُورًا، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
    "explanationEs": "«¡Oh Dios! Amanezco cansado y anochezco agobiado y no tengo fuerza sino en Ti. Renueva mi ánimo, abre mi pecho, bendice mi poco esfuerzo hasta que me baste, haz que mi fatiga en el bien sea elevada y recompensada junto a Ti y no me dejes a mi suerte ni un instante».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنَّ جَسَدِي يَشْكُو الْإِرْهَاقَ وَقَلْبِي يَشْكُو الثِّقَلَ، فَامْنُنْ عَلَيَّ بِرَاحَةٍ تُعِيدُ إِلَيَّ نَفْسِي، وَقُوَّةٍ تُعِينُنِي عَلَى أَدَاءِ وَاجِبَاتِي، وَاجْعَلْ رَاحَتِي بَعْدَ التَّعَبِ مِنْ فَضْلِكَ، وَاصْرِفْ عَنِّي الْكَسَلَ وَالْفُتُورَ.",
    "explanationEs": "«Señor mío, mi cuerpo se queja de agotamiento y mi corazón de pesadez. Concédeme un descanso que me devuelva a mí mismo, una fuerza que me ayude a cumplir mis obligaciones, haz que mi reposo tras el cansancio sea un favor Tuyo y aparta de mí la pereza y el desánimo».",
    "noCounter": true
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
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَجَعَلۡنَا نَوۡمَكُمۡ سُبَاتٗا وَجَعَلۡنَا ٱلَّيۡلَ لِبَاسٗا وَجَعَلۡنَا ٱلنَّهَارَ مَعَاشٗا ١١﴾",
    "explanationEs": "hice que el sueño sea descanso, que la noche lo cubra, que el día sea para procurar el sustento,",
    "note": "النبأ ٩-١١",
    "noteEs": "Corán 78:9-11",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿ٱلَّذِينَ ءَامَنُواْ وَتَطۡمَئِنُّ قُلُوبُهُم بِذِكۡرِ ٱللَّهِۗ أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ ٢٨﴾",
    "explanationEs": "Los corazones de los creyentes se sosiegan con el recuerdo de Dios. ¿Acaso no es con el recuerdo de Dios que se sosiegan los corazones?",
    "note": "الرعد ٢٨",
    "noteEs": "Corán 13:28",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    "explanationEs": "«En Tu nombre, oh Dios, muero y vivo».",
    "note": "البخاري ٦٣٢٤",
    "noteEs": "Bujari 6324",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
    "explanationEs": "«En Tu nombre, Señor mío, apoyo mi costado y con Tu ayuda lo levanto. Si retienes mi alma, ten misericordia de ella; y si la devuelves, protégela como proteges a Tus siervos justos».",
    "note": "البخاري ٦٣٢٠",
    "noteEs": "Bujari 6320",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
    "explanationEs": "«¡Oh Dios! Presérvame de Tu castigo el día en que resucites a Tus siervos».",
    "note": "أبو داود ٥٠٤٥",
    "noteEs": "Abu Dawud 5045",
    "noteBefore": "ضَعْ يَدَكَ الْيُمْنَى تَحْتَ خَدِّكَ عِنْدَ النَّوْمِ وَقُلْ ثَلَاثًا:",
    "noteBeforeEs": "Al acostarte, pon la mano derecha bajo la mejilla y di tres veces:",
    "count": 3,
    "maxCount": 3
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    "explanationEs": "«No hay más dios que Dios, único, sin asociado. Suyo es el reino y Suya la alabanza, y Él tiene poder sobre todas las cosas. Alabado sea Dios, glorificado sea Dios, no hay más dios que Dios, Dios es el más grande y no hay fuerza ni poder sino en Dios».",
    "note": "البخاري ١١٥٤",
    "noteEs": "Bujari 1154",
    "noteBefore": "لِمَنِ اسْتَيْقَظَ مِنَ اللَّيْلِ:",
    "noteBeforeEs": "Para quien se despierta de noche:",
    "noteAfter": "ثُمَّ يَدْعُو، فَيُسْتَجَابُ لَهُ بِإِذْنِ اللَّهِ.",
    "noteAfterEs": "Luego puede suplicar y se le responderá, si Dios quiere.",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ عَيْنَيَّ تَسْهَرَانِ وَقَلْبِي مُتَعَلِّقٌ بِمَا يُقْلِقُهُ، فَأَنْزِلْ عَلَيَّ سَكِينَتَكَ وَأَلْقِ عَلَيَّ نُعَاسًا أَمَنَةً مِنْكَ، وَاصْرِفْ عَنْ فِكْرِي كُلَّ هَمٍّ وَظَنٍّ، وَاجْعَلْ نَوْمِي رَاحَةً لِجَسَدِي وَعَوْنًا لِي عَلَى طَاعَتِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Dios! Mis ojos se desvelan y mi corazón está pendiente de lo que lo inquieta. Haz descender sobre mí Tu serenidad, envíame un sopor tranquilizador de Tu parte, aparta de mi mente toda preocupación y conjetura y haz de mi sueño un descanso para mi cuerpo y una ayuda para obedecerte; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا مَنْ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، أَنْتَ تَرَى سَهَرِي وَتَسْمَعُ أَنِينِي، فَاكْفِنِي مَا أَهَمَّنِي مِنْ أَمْرِ الدُّنْيَا وَالْآخِرَةِ، وَأُسْلِمُ لَكَ أَمْرِي فَلَا تَكِلْنِي لِغَيْرِكَ، وَارْزُقْنِي نَوْمًا هَنِيئًا يُجَدِّدُ قُوَّتِي وَيُصْلِحُ حَالِي.",
    "explanationEs": "«Oh Tú, a quien no vence ni el sopor ni el sueño: Tú ves mi desvelo y oyes mi lamento. Líbrame de lo que me preocupa de esta vida y de la otra; te encomiendo mi asunto, no me dejes en manos de otro y concédeme un sueño placentero que renueve mis fuerzas y arregle mi estado».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أُسْلِمُ إِلَيْكَ كُلَّ مَا مَضَى مِنْ يَوْمِي، وَأُفَوِّضُ إِلَيْكَ كُلَّ مَا يَأْتِي فِي غَدِي، فَاغْفِرْ لِي زَلَّاتِي، وَأَذْهِبْ عَنِّي وَسَاوِسَ اللَّيْلِ وَأَفْكَارَهُ، وَاحْفَظْنِي بِحِفْظِكَ مِنْ كُلِّ شَيْطَانٍ وَكَابُوسٍ وَفَزَعٍ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Dios! Te entrego todo lo que pasó de mi día y Te encomiendo todo lo que traiga mi mañana. Perdona mis tropiezos, aparta de mí los susurros y pensamientos de la noche y protégeme con Tu protección de todo demonio, pesadilla y sobresalto; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ لَيْلِي سَكَنًا وَنَوْمِي سُبَاتًا وَرَاحَةً، وَاجْعَلْ آخِرَ مَا أَقُولُهُ ذِكْرَكَ وَحَمْدَكَ، وَإِنْ قُمْتُ فِي جَوْفِ اللَّيْلِ فَاجْعَلْهُ قِيَامًا خَاشِعًا وَدُعَاءً مُجَابًا، ثُمَّ رُدَّ إِلَيَّ نُعَاسِي بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Dios! Haz de mi noche un sosiego y de mi sueño un descanso; que lo último que diga sea Tu recuerdo y Tu alabanza. Si me levanto a medianoche, que sea para una oración recogida y una súplica aceptada, y luego devuélveme el sueño por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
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
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَقُل رَّبِّ أَعُوذُ بِكَ مِنۡ هَمَزَٰتِ ٱلشَّيَٰطِينِ وَأَعُوذُ بِكَ رَبِّ أَن يَحۡضُرُونِ ٩٨﴾",
    "explanationEs": "Di: “¡Señor mío! Me refugio en Ti de los susurros de los demonios, y me refugio en Ti, oh, Señor, de su presencia maligna”.",
    "note": "المؤمنون ٩٧-٩٨",
    "noteEs": "Corán 23:97-98",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
    "explanationEs": "Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”.",
    "note": "الناس ١-٦",
    "noteEs": "Corán 114:1-6",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "الْحَمْدُ لِلَّهِ الَّذِي رَدَّ كَيْدَهُ إِلَى الْوَسْوَسَةِ",
    "explanationEs": "«Alabado sea Dios, que ha devuelto la artimaña de Shaitán a un simple susurro».",
    "note": "أبو داود ٥١١٢ · صحيح",
    "noteEs": "Abu Dawud 5112 · auténtico",
    "noteAfter": "قَالَهُ النَّبِيُّ ﷺ لِمَنْ شَكَا الْوَسْوَسَةَ.",
    "noteAfterEs": "Se lo dijo el Profeta ﷺ a quien se quejó de susurros.",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "آمَنْتُ بِاللَّهِ وَرُسُلِهِ",
    "explanationEs": "«Creo en Dios y en Sus mensajeros».",
    "note": "مسلم ١٣٤",
    "noteEs": "Muslim 134",
    "noteBefore": "إِذَا جَاءَتْكَ الْوَسْوَسَةُ، قُلْ ذَلِكَ وَاسْتَعِذْ بِاللَّهِ وَانْتَهِ.",
    "noteBeforeEs": "Cuando llegue el susurro, di esto, busca refugio en Dios y déjalo.",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    "explanationEs": "«En el nombre de Dios, con cuyo nombre nada daña en la tierra ni en el cielo; Él es el que todo lo oye, el que todo lo sabe».",
    "note": "أبو داود ٥٠٨٨ · صحيح",
    "noteEs": "Abu Dawud 5088 · auténtico",
    "noteBefore": "ثَلَاثَ مَرَّاتٍ صَبَاحًا وَمَسَاءً:",
    "noteBeforeEs": "Tres veces por la mañana y por la tarde:",
    "count": 3,
    "maxCount": 3
   },
   {
    "itemNumber": 6,
    "text": "يَا مُقَلِّبَ الْقُلُوبِ، ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    "explanationEs": "¡Oh Tú que haces cambiar los corazones! Afianza mi corazón en Tu religión.",
    "latin": "Yā muqallibal-qulūb, thabbit qalbī ʿalā dīnik.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي",
    "noteEs": "Tirmidhi",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ وَوَسَاوِسِ الصُّدُورِ، فَأَغْلِقْ دُونِي أَبْوَابَ الشَّكِّ وَالْوَهْمِ، وَامْلَأْ قَلْبِي إِيمَانًا وَيَقِينًا، وَاجْعَلْنِي إِذَا خَطَرَ لِي خَاطِرُ السُّوءِ أَعْرَضْتُ عَنْهُ وَاسْتَعَذْتُ بِكَ.",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de los incitamientos de los demonios y de los susurros de los pechos. Cierra ante mí las puertas de la duda y la ilusión, llena mi corazón de fe y certeza y haz que, cuando me venga un mal pensamiento, me aparte de él y me refugie en Ti».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ ثَبِّتْ قَلْبِي عَلَى دِينِكَ، وَطَهِّرْ فِكْرِي مِنْ كُلِّ خَاطِرٍ يُؤْذِينِي، وَلَا تَجْعَلْ لِلشَّيْطَانِ عَلَيَّ سَبِيلًا، وَأَبْدِلْ خَوْفِي طُمَأْنِينَةً وَشَكِّي يَقِينًا، وَأَعِنِّي عَلَى أَنْ أَتْرُكَ مُجَادَلَةَ الْوَسْوَاسِ فَلَا أُطِيلَ النَّظَرَ فِيمَا يُلْقِيهِ.",
    "explanationEs": "«Señor mío, afianza mi corazón en Tu religión, purifica mi mente de todo pensamiento que me dañe, no des a Shaitán camino alguno sobre mí, cambia mi miedo por calma y mi duda por certeza, y ayúdame a no discutir con el susurro ni a detenerme en lo que me arroja».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اشْرَحْ لِي صَدْرِي، وَاجْعَلْ طُمَأْنِينَتِي بِذِكْرِكَ، وَاعْصِمْنِي مِنْ كَيْدِ الشَّيْطَانِ وَمَكْرِهِ، وَارْزُقْنِي سَلَامَةَ الْقَلْبِ وَصِحَّةَ الْفَهْمِ وَحُسْنَ الظَّنِّ بِكَ، وَلَا تَجْعَلْ شَيْئًا مِنْ هَذِهِ الْخَوَاطِرِ حُجَّةً عَلَيَّ وَلَا سَبَبًا لِعَذَابِي.",
    "explanationEs": "«¡Oh Dios! Abre mi pecho, haz que mi calma esté en Tu recuerdo y presérvame de la artimaña y el engaño de Shaitán. Concédeme un corazón sano, buen entendimiento y buena opinión de Ti, y que ninguno de estos pensamientos sea una prueba contra mí ni causa de mi castigo».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّكَ تَعْلَمُ أَنَّ هَذِهِ الْأَفْكَارَ تُؤْلِمُنِي وَأَنَّنِي أَكْرَهُهَا، فَاجْعَلْ كَرَاهِيَتِي لَهَا صَرِيحَ الْإِيمَانِ، وَاكْفِنِي شَرَّهَا، وَأَرِحْ قَلْبِي مِنْهَا، وَأَعِنِّي عَلَى الِانْشِغَالِ بِمَا يَنْفَعُنِي مِنْ ذِكْرِكَ وَطَاعَتِكَ وَعَمَلِي.",
    "explanationEs": "«¡Oh Dios! Tú sabes que estos pensamientos me hacen daño y que los aborrezco. Haz que ese rechazo sea fe pura, líbrame de su mal, da reposo a mi corazón y ayúdame a ocuparme en lo que me beneficia: Tu recuerdo, Tu obediencia y mi trabajo».",
    "noCounter": true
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
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُل لَّن يُصِيبَنَآ إِلَّا مَا كَتَبَ ٱللَّهُ لَنَا هُوَ مَوۡلَىٰنَاۚ وَعَلَى ٱللَّهِ فَلۡيَتَوَكَّلِ ٱلۡمُؤۡمِنُونَ ٥١﴾",
    "explanationEs": "Diles [¡Oh, Mujámmad!]: “Solo nos sucede lo que Dios decretó para nosotros. Él es nuestro Guardián, y a Dios se encomiendan los creyentes”.",
    "note": "التوبة ٥١",
    "noteEs": "Corán 9:51",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِن يَمۡسَسۡكَ ٱللَّهُ بِضُرّٖ فَلَا كَاشِفَ لَهُۥٓ إِلَّا هُوَۖ وَإِن يُرِدۡكَ بِخَيۡرٖ فَلَا رَآدَّ لِفَضۡلِهِۦۚ يُصِيبُ بِهِۦ مَن يَشَآءُ مِنۡ عِبَادِهِۦۚ وَهُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ ١٠٧﴾",
    "explanationEs": "Si Dios te azota con una desgracia, nadie excepto Él podrá librarte de ella. Y si te concede un bien, nadie podrá impedir que te alcance. Dios concede Su gracia a quien quiere de Sus siervos. Él es el Absolvedor, el Misericordioso.",
    "note": "يونس ١٠٧",
    "noteEs": "Corán 10:107",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de la lepra blanca, de la locura, de la lepra y de las peores enfermedades».",
    "note": "أبو داود ١٥٥٤ · صحيح",
    "noteEs": "Abu Dawud 1554 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de que desaparezca Tu bendición, de que cambie el bienestar que me diste, de Tu castigo repentino y de todo Tu enojo».",
    "note": "مسلم ٢٧٣٩",
    "noteEs": "Muslim 2739",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
    "explanationEs": "«¡Oh Dios! Te pido el perdón y el bienestar en esta vida y en la otra».",
    "note": "ابن ماجه ٣٨٧١ · صحيح",
    "noteEs": "Ibn Mayah 3871 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ.",
    "explanationEs": "¡Oh Allah! Concédeme salud en mi cuerpo. ¡Oh Allah! Concédeme salud en mi oído. ¡Oh Allah! Concédeme salud en mi vista. No hay más divinidad que Tú. ¡Oh Allah! Me refugio en Ti de la incredulidad y de la pobreza, y me refugio en Ti del castigo de la tumba. No hay más divinidad que Tú.",
    "latin": "Allāhumma ʿāfinī fī badanī, Allāhumma ʿāfinī fī samʿī, Allāhumma ʿāfinī fī baṣarī, lā ilāha illā ant. Allāhumma innī aʿūdhu bika minal-kufri wal-faqr, wa aʿūdhu bika min ʿadhābil-qabr, lā ilāha illā ant.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود · حسن",
    "noteEs": "Abu Dawud · hasan",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَخَافُ الْمَرَضَ وَأَنْتَ الْحَافِظُ الْمُعَافِي، فَاحْفَظْ لِي صِحَّتِي وَعَافِيَتِي، وَلَا تُرِنِي فِي نَفْسِي وَلَا فِيمَنْ أُحِبُّ مَكْرُوهًا، وَاجْعَلْ خَوْفِي دَافِعًا لِلْأَخْذِ بِالْأَسْبَابِ لَا بَابًا لِلْقَلَقِ وَالْوَسْوَاسِ.",
    "explanationEs": "«¡Oh Dios! Temo la enfermedad y Tú eres el Protector que da bienestar: guarda mi salud y mi bienestar, no me hagas ver nada desagradable en mí ni en quienes amo, y haz que mi miedo me empuje a tomar las medidas necesarias y no sea una puerta a la inquietud y al susurro».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنِّي أَتَوَكَّلُ عَلَيْكَ فِي صِحَّتِي وَأَهْلِي، فَاكْتُبْ لَنَا السَّلَامَةَ وَالْعَافِيَةَ، وَإِنْ قَدَّرْتَ ابْتِلَاءً فَأَلْهِمْنَا الصَّبْرَ وَالرِّضَا، وَاجْعَلْ قَلْبِي مُطْمَئِنًّا بِأَنَّ مَا كَتَبْتَهُ لِي هُوَ الْخَيْرُ، وَأَنَّ الْأَمْرَ كُلَّهُ بِيَدِكَ.",
    "explanationEs": "«Señor mío, confío en Ti por mi salud y mi familia: escríbenos la salvación y el bienestar. Si decretas una prueba, inspíranos paciencia y conformidad, y haz que mi corazón se tranquilice sabiendo que lo que has escrito para mí es lo mejor y que todo el asunto está en Tu mano».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَذْهِبْ عَنِّي الْأَوْهَامَ الَّتِي تُخَوِّفُنِي مِنْ كُلِّ عَارِضٍ فِي جَسَدِي، وَاشْرَحْ صَدْرِي بِالتَّوَكُّلِ عَلَيْكَ، وَاجْعَلْنِي أَطْلُبُ الْعِلَاجَ إِنْ لَزِمَ بِلَا ذُعْرٍ، وَأُسَلِّمُ لَكَ بَعْدَ ذَلِكَ، فَأَنْتَ الْحَكِيمُ الْخَبِيرُ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Dios! Aparta de mí las ilusiones que me asustan ante cada molestia de mi cuerpo, abre mi pecho a la confianza en Ti y haz que busque tratamiento, si hace falta, sin pánico, y que después me abandone a Ti: Tú eres el Sabio, el Bien Informado; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُسْنَ الْخَاتِمَةِ وَتَمَامَ الصِّحَّةِ، وَأَعُوذُ بِكَ مِنْ أَوْجَاعِ الْجَسَدِ وَأَسْقَامِهِ وَمِنْ قَلَقِ النَّفْسِ وَاضْطِرَابِهَا، وَاجْعَلْ عَافِيَتِي عَوْنًا لِي عَلَى طَاعَتِكَ، وَاجْعَلْ أَيَّامِي كُلَّهَا فِي حِفْظِكَ وَسَتْرِكَ.",
    "explanationEs": "«¡Oh Dios! Te pido un buen final y una salud completa, y me refugio en Ti de los dolores y enfermedades del cuerpo y de la inquietud y agitación del alma. Haz que mi bienestar sea ayuda para obedecerte y que todos mis días transcurran bajo Tu protección y Tu velo».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_evil_eye",
  "titleAr": "أخشى العين والحسد والسحر",
  "titleEs": "Temo el mal de ojo, la envidia y la magia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلَوۡلَآ إِذۡ دَخَلۡتَ جَنَّتَكَ قُلۡتَ مَا شَآءَ ٱللَّهُ لَا قُوَّةَ إِلَّا بِٱللَّهِۚ إِن تَرَنِ أَنَا۠ أَقَلَّ مِنكَ مَالٗا وَوَلَدٗا ٣٩﴾",
    "explanationEs": "Deberías haber dicho cuando ingresaste a tus viñedos: ‘Esto es lo que Dios ha querido, todo el poder proviene de Dios’. Ya ves que poseo menos riqueza e hijos que tú.",
    "note": "الكهف ٣٩",
    "noteEs": "Corán 18:39",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾",
    "explanationEs": "Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”.",
    "note": "الفلق ١-٥",
    "noteEs": "Corán 113:1-5",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِذَا رَأَى أَحَدُكُمْ مِنْ أَخِيهِ مَا يُعْجِبُهُ فَلْيَدْعُ لَهُ بِالْبَرَكَةِ",
    "explanationEs": "«Cuando alguno de vosotros vea en su hermano algo que le agrade, que pida para él la bendición». Por ejemplo: «Ma sha Allah, ¡que Dios te bendiga en ello!».",
    "note": "ابن ماجه ٣٥٠٩ · صحيح",
    "noteEs": "Ibn Mayah 3509 · auténtico",
    "noteAfter": "مِثَالُهُ: «مَا شَاءَ اللَّهُ، اللَّهُمَّ بَارِكْ فِيهِ».",
    "noteAfterEs": "Por ejemplo: «Ma sha Allah, ¡que Dios lo bendiga!».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado».",
    "note": "مسلم ٢٧٠٨",
    "noteEs": "Muslim 2708",
    "noteBefore": "ثَلَاثَ مَرَّاتٍ عِنْدَ الْمَسَاءِ:",
    "noteBeforeEs": "Tres veces al atardecer:",
    "count": 3,
    "maxCount": 3
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
    "explanationEs": "«En el nombre de Dios te recito la ruqya, contra todo lo que te dañe, contra el mal de toda alma y de todo ojo envidioso. Que Dios te sane. En el nombre de Dios te recito la ruqya».",
    "note": "مسلم ٢١٨٦",
    "noteEs": "Muslim 2186",
    "noteAfter": "رُقْيَةُ جِبْرِيلَ لِلنَّبِيِّ ﷺ.",
    "noteAfterEs": "La ruqya de Yibril al Profeta ﷺ.",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    "explanationEs": "«Os pongo bajo la protección de las palabras perfectas de Dios, contra todo demonio, todo animal dañino y todo mal de ojo».",
    "note": "البخاري ٣٣٧١",
    "noteEs": "Bujari 3371",
    "noteAfter": "لِوَاحِدٍ: «أُعِيذُكَ…». كَانَ النَّبِيُّ ﷺ يُعَوِّذُ بِهَا الْحَسَنَ وَالْحُسَيْنَ.",
    "noteAfterEs": "Para una persona: «Uidhuka…». El Profeta ﷺ protegía con ella a Hasan y Husain.",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ احْفَظْنِي وَأَهْلِي وَمَالِي وَوَلَدِي مِنْ كُلِّ عَيْنٍ لَامَّةٍ وَنَفْسٍ حَاسِدَةٍ، وَبَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَاكْفِنَا شَرَّ مَنْ يَحْسُدُ، وَاجْعَلْنَا فِي كَنَفِكَ وَرِعَايَتِكَ لَا يَصِلُ إِلَيْنَا مَكْرُوهٌ إِلَّا بِإِذْنِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Dios! Protégeme a mí, a mi familia, mis bienes y mis hijos de todo mal de ojo y de toda alma envidiosa; bendícenos en lo que nos has dado, líbranos del mal del envidioso y ponnos bajo Tu amparo y cuidado, de modo que nada desagradable nos alcance sino con Tu permiso; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنْ أَصَابَتْنِي عَيْنٌ أَوْ حَسَدٌ فَاشْفِنِي مِنْهُ شِفَاءً عَاجِلًا، وَارْدُدْ عَنِّي أَثَرَهُ، وَأَبْدِلْنِي بِهِ خَيْرًا، وَطَهِّرْ قَلْبِي مِنَ الْحَسَدِ وَالْغِلِّ تُجَاهَ إِخْوَانِي، وَاجْعَلْنِي مِمَّنْ إِذَا رَأَى مَا يُعْجِبُهُ بَارَكَ وَلَمْ يَحْسُدْ.",
    "explanationEs": "«Señor mío, si me alcanzó mal de ojo o envidia, cúrame pronto de ello, aparta su efecto y cámbialo por un bien; purifica mi corazón de envidia y rencor hacia mis hermanos y hazme de quienes, al ver algo que les gusta, piden la bendición y no envidian».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تَجْعَلَ نِعَمَكَ عَلَيَّ مَحْفُوظَةً بِحِفْظِكَ، وَأَنْ تُلْهِمَنِي الْقَوْلَ بِمَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ عِنْدَ كُلِّ نِعْمَةٍ، وَتَصْرِفَ عَنِّي أَعْيُنَ الْحَاسِدِينَ، وَتَسْتُرَنِي بِسِتْرِكَ الْجَمِيلِ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Dios! Te pido que mantengas Tus bendiciones sobre mí bajo Tu protección, que me inspires decir “Ma sha Allah, la qüwwata illa bil·lah” ante cada bendición, que apartes de mí los ojos de los envidiosos y que me cubras con Tu hermoso velo; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ أَعُوذُ بِكَ مِنْ شَرِّ مَا خَلَقْتَ وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ، وَأَسْأَلُكَ أَنْ تَكُونَ فِي حِفْظِكَ وَأَمَانِكَ نَفْسِي وَأَهْلِي وَبَيْتِي، وَأَنْ تُبْطِلَ كَيْدَ مَنْ كَادَ لِي، وَتَرُدَّ كَيْدَهُ فِي نَحْرِهِ، وَتُعَافِيَنِي مِنْهُ بِقُدْرَتِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«Señor mío, me refugio en Ti del mal de lo que has creado y del mal de todo malhechor. Te pido que mi persona, mi familia y mi casa estén bajo Tu protección y seguridad, que anules la maquinación de quien trame contra mí, hagas volver su trampa contra él y me des bienestar frente a ello con Tu poder; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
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
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قَالَ إِنَّمَآ أَشۡكُواْ بَثِّي وَحُزۡنِيٓ إِلَى ٱللَّهِ وَأَعۡلَمُ مِنَ ٱللَّهِ مَا لَا تَعۡلَمُونَ ٨٦﴾",
    "explanationEs": "Dijo [Jacob]: “Solo me quejo a Dios en mi lamento y mi dolor, y sé de Dios lo que ustedes no saben.",
    "note": "يوسف ٨٦",
    "noteEs": "Corán 12:86",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلَا تَهِنُواْ وَلَا تَحۡزَنُواْ وَأَنتُمُ ٱلۡأَعۡلَوۡنَ إِن كُنتُم مُّؤۡمِنِينَ ١٣٩﴾",
    "explanationEs": "No se desanimen ni entristezcan, porque los que obtendrán el éxito finalmente serán los creyentes.",
    "note": "آل عمران ١٣٩",
    "noteEs": "Corán 3:139",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    "explanationEs": "«Somos de Dios y a Él regresaremos. ¡Oh Dios! Recompénsame en mi desgracia y dame algo mejor a cambio».",
    "note": "مسلم ٩١٨",
    "noteEs": "Muslim 918",
    "noCounter": true,
    "latin": "Innā lillāhi wa innā ilayhi rājiʿūn, Allāhumma ʾjurnī fī muṣībatī wa akhlif lī khayran minhā.",
    "noteBefore": "عِنْدَ الْمُصِيبَةِ وَالْحُزْنِ:",
    "noteBeforeEs": "Ante la desgracia y la tristeza:"
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ الْعَظِيمَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.\n",
    "explanationEs": "¡Oh, Allah! Ciertamente, soy Tu siervo, hijo de Tu siervo y de Tu sierva. Mi frente está en Tu mano; Tu decreto se cumple sobre mí y Tu juicio sobre mí es justo. Te suplico por cada uno de los nombres que Te pertenecen, con los que Te has nombrado a Ti mismo, que has revelado en Tu Libro, que has enseñado a alguna de Tus criaturas o que has reservado en el conocimiento de lo oculto que solo Tú posees, que hagas del Noble Corán la primavera de mi corazón, la luz de mi pecho, el alivio de mi tristeza y la desaparición de mis preocupaciones.",
    "latin": "Allāhumma innī ʿabduka, ibnu ʿabdika, ibnu amatika. Nāṣiyatī biyadika, māḍin fiyya ḥukmuka, ʿadlun fiyya qaḍāʾuka. Asʾaluka bikulli ismin huwa laka, sammayta bihi nafsaka, aw anzaltahu fī kitābika, aw ʿallamtahu aḥadan min khalqika, aw istaʾtharta bihi fī ʿilmi al-ghaybi ʿindaka, an tajʿala al-Qurʾāna al-ʿaẓīma rabīʿa qalbī, wa nūra ṣadrī, wa jalāʾa ḥuznī, wa dhahāba hammī.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أحمد · صحيح",
    "noteEs": "Ahmad · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ.",
    "explanationEs": "¡Oh, Allah! Corrige y mejora mi religión, que es la protección de todos mis asuntos. Corrige y mejora mi vida mundanal, en la que transcurre mi existencia. Corrige y mejora mi vida en el Más Allá, hacia la que será mi regreso.\n\nHaz que la vida sea para mí un incremento en todo bien, y haz que la muerte sea un descanso para mí de todo mal.",
    "latin": "Allāhumma aṣliḥ lī dīnilladhī huwa ʿiṣmatu amrī, wa aṣliḥ lī dunyāyal-latī fīhā maʿāshī, wa aṣliḥ lī ākhiratil-latī fīhā maʿādī, wajʿalil-ḥayāta ziyādatan lī fī kulli khayr, wajʿalil-mawta rāḥatan lī min kulli sharr.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم",
    "noteEs": "Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    "explanationEs": "«¡Oh Viviente, oh Sustentador! Por Tu misericordia pido auxilio».",
    "note": "الترمذي ٣٥٢٤ · حسن",
    "noteEs": "Tirmidhi 3524 · hasan",
    "noCounter": true,
    "latin": "Yā Ḥayyu yā Qayyūmu bi-raḥmatika astaghīth."
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ إِنَّكَ تَعْلَمُ وَهُمْ لَا يَعْلَمُونَ، اللَّهُمَّ أَرِحْ قَلْبِي وَهَوِّنْ عَلَيَّ وَاسْقِنِي صَبْرًا، وَأَعُوذُ بِكَ مِنْ غَصَّةِ القَلْبِ وَضِيقِ النَّفَسِ، اللَّهُمَّ امْسَحْ عَلَى قَلْبِي بِرَحْمَةٍ مِنْكَ وَلَا تَجْعَلْ لِي حُزْنًا يُقْلِقُنِي.",
    "explanationEs": "Oh Allah, Tú sabes y ellos no saben. Oh Allah, da descanso a mi corazón, facilítame las cosas y dame paciencia. Me refugio en Ti de la angustia del corazón y la falta de aire. Oh Allah, acaricia mi corazón con una misericordia de Tu parte y no dejes en mí una tristeza que me perturbe.",
    "latin": "Allāhumma innaka taʿlamu wa hum lā yaʿlamūn, Allāhumma ariḥ qalbī wa hawwin ʿalayya wasqinī ṣabrā, wa aʿūdhu bika min ghaṣṣatil-qalbi wa ḍīqin-nafas, Allāhummam-saḥ ʿalā qalbī bi-raḥmatin minka wa lā tajʿal lī ḥuznan yuqliqunī.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اُجْبُرْنِي يَا اللَّهُ، فَإِنَّ بِي كُسُورًا لَا يَرَاهَا أَحَدٌ إِلَّا أَنْتَ، مُتَعَمِّقَةٌ فِي رُوحِي، تَسْلُبُ مِنِّي ضَحَكَاتِي وَهَنَاءَ أَيَّامِي. لَا أَحَدَ يَصِلُ إِلَيْهَا سِوَاكَ، يَا اللَّهُ.",
    "explanationEs": "¡Oh Allah! Repara lo que está roto en mí, pues llevo dentro heridas que nadie puede ver, excepto Tú; heridas profundamente arraigadas en mi alma, que me arrebatan las sonrisas y la serenidad de mis días. Nadie puede llegar hasta ellas excepto Tú, ¡oh Allah!",
    "latin": "Ujburnī yā Allāh, fa-inna bī kusūran lā yarāhā aḥadun illā anta, mutaʿammiqatun fī rūḥī, taslubu minnī ḍaḥakātī wa-hanāʾa ayyāmī. Lā aḥada yaṣilu ilayhā siwāka, yā Allāh.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "يَا رَبِّ، لَيْسَ لِي سِوَاكَ أَشْكُو إِلَيْهِ ضَعْفِي، وَلَا غَيْرُكَ أَبُثُّهُ حُزْنِي، فَأَنْتَ الَّذِي تَجْبُرُ الْكَسِيرَ، وَتُغِيثُ الْمَلْهُوفَ، وَتَغْفِرُ الذَّنْبَ، وَتَسْتُرُ الْعَيْبَ، وَتُجِيبُ الْمُضْطَرَّ إِذَا دَعَاكَ، وَتَكْشِفُ السُّوءَ عَمَّنْ نَادَاكَ، وَلَا يَخِيبُ مَنْ رَجَاكَ، وَلَا يَضِلُّ مَنِ اسْتَهْدَاكَ، وَلَا يَذِلُّ مَنْ وَالَاكَ. أَنْتَ الْعَلِيمُ بِالسَّرَائِرِ، الْخَبِيرُ بِالضَّمَائِرِ، الْمُطَّلِعُ عَلَى الْخَوَاطِرِ. أَنْتَ الَّذِي إِذَا دُعِيتَ أَجَبْتَ، وَإِذَا سُئِلْتَ أَعْطَيْتَ، وَإِذَا اسْتُغْفِرْتَ غَفَرْتَ. رَبِّ إِنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ، فَاكْشِفْ مَا بِي مِنْ ضُرٍّ، وَاجْبُرْ كَسْرِي، وَاسْتُرْ عَيْبِي، وَآنِسْ وَحْشَتِي، وَلَا تَجْعَلْنِي بِدُعَائِكَ شَقِيًّا، وَكُنْ بِي رَءُوفًا رَحِيمًا، يَا خَيْرَ الْمَسْئُولِينَ، وَيَا خَيْرَ الْمُعْطِينَ. يَا أَكْرَمَ الْأَكْرَمِينَ.",
    "explanationEs": "¡Oh Señor! No tengo a nadie más que a Ti a quien quejarme de mi debilidad, ni a nadie fuera de Ti a quien confiar mi tristeza: Tú eres Quien repara al quebrantado, socorre al afligido, perdona el pecado, cubre el defecto y responde al necesitado cuando Te invoca; apartas el mal de quien Te llama, y no queda defraudado quien Te espera, ni se extravía quien Te pide guía, ni es humillado quien Te toma por protector. Tú conoces los secretos, estás informado de las conciencias y ves los pensamientos más íntimos. Tú eres Quien, cuando se Te invoca, responde; cuando se Te pide, da; y cuando se Te pide perdón, perdona. Señor, el mal me ha alcanzado y Tú eres el más Misericordioso de los misericordiosos: aparta de mí el daño que padezco, repara mi quebranto, cubre mis defectos, acompaña mi soledad, no hagas que sea desdichado al invocarte y sé conmigo Compasivo y Misericordioso, oh el mejor de aquellos a quienes se pide y el mejor de los que dan. ¡Oh el más Generoso de los generosos!",
    "latin": "Yā Rabb, laysa lī siwāka ashkū ilayhi ḍaʿfī, wa lā ghayruka abuththuhu ḥuznī, fa-Anta alladhī tajburu al-kasīr, wa tughīthu al-malhūf, wa taghfiru adh-dhanb, wa tasturu al-ʿayb, wa tujību al-muḍṭarra idhā daʿāk, wa takshifu as-sūʾa ʿamman nādāk, wa lā yakhību man rajāk, wa lā yaḍillu mani istahdāk, wa lā yadhillu man wālāk. Antal-ʿAlīmu bis-sarāʾir, al-Khabīru biḍ-ḍamāʾir, al-Muṭṭaliʿu ʿalāl-khawāṭir. Anta alladhī idhā duʿīta ajabt, wa idhā suʾilta aʿṭayt, wa idhā istughfirta ghafart. Rabbi innī massaniya aḍ-ḍurru wa Anta arḥamu ar-rāḥimīn, fa-kshif mā bī min ḍurr, wajbur kasrī, wastur ʿaybī, wa ānis waḥshatī, wa lā tajʿalnī bi-duʿāʾika shaqiyyā, wa kun bī raʾūfan raḥīmā, yā khayra al-masʾūlīn, wa yā khayra al-muʿṭīn. Yā Akrama al-akramīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ إِنِّي ضَعِيفٌ فَقَوِّنِي، وَإِنِّي ذَلِيلٌ فَأَعِزِّنِي، وَإِنِّي فَقِيرٌ فَارْزُقْنِي، وَأَسْأَلُكَ خَيْرَ الأُمُورِ كُلِّهَا وَخَوَاتِمَ الخَيْرِ وَجَوَامِعَهُ.",
    "explanationEs": "¡Oh Allah! Soy débil, fortaléceme; estoy abatido, dame dignidad; soy pobre, provéeme. Te pido lo mejor de todos los asuntos, sus mejores desenlaces y todo bien que estos puedan reunir.",
    "latin": "Allāhumma innī ḍaʿīfun fa-qawwinī, wa innī dhalīlun fa-aʿizzinī, wa innī faqīrun farzuqnī, wa asʾaluka khayral-umūri kullihā wa khawātimal-khayri wa jawāmiʿah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_worried",
  "titleAr": "أنا مهموم وأشعر بالضيق",
  "titleEs": "Estoy agobiado y siento opresión",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَإِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا إِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرٗا ٦﴾",
    "explanationEs": "Con toda dificultad viene una facilidad. Realmente, con toda dificultad viene una facilidad.",
    "note": "الشرح ٥-٦",
    "noteEs": "Corán 94:5-6",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَإِذَا بَلَغۡنَ أَجَلَهُنَّ فَأَمۡسِكُوهُنَّ بِمَعۡرُوفٍ أَوۡ فَارِقُوهُنَّ بِمَعۡرُوفٖ وَأَشۡهِدُواْ ذَوَيۡ عَدۡلٖ مِّنكُمۡ وَأَقِيمُواْ ٱلشَّهَٰدَةَ لِلَّهِۚ ذَٰلِكُمۡ يُوعَظُ بِهِۦ مَن كَانَ يُؤۡمِنُ بِٱللَّهِ وَٱلۡيَوۡمِ ٱلۡأٓخِرِۚ وَمَن يَتَّقِ ٱللَّهَ يَجۡعَل لَّهُۥ مَخۡرَجٗا وَيَرۡزُقۡهُ مِنۡ حَيۡثُ لَا يَحۡتَسِبُۚ وَمَن يَتَوَكَّلۡ عَلَى ٱللَّهِ فَهُوَ حَسۡبُهُۥٓۚ إِنَّ ٱللَّهَ بَٰلِغُ أَمۡرِهِۦۚ قَدۡ جَعَلَ ٱللَّهُ لِكُلِّ شَيۡءٖ قَدۡرٗا ٣﴾",
    "explanationEs": "Cuando estén por finalizar su período de espera, pueden reconciliarse de forma justa o separarse en términos justos. Háganlo ante dos testigos neutrales de entre ustedes, y cumplan con su testimonio por Dios. Al cumplimiento de estas leyes es que se exhorta a quien cree en Dios y en el Día del Juicio. Sepan que a quien tenga temor de Dios, Él le dará una solución, y le dará sustento de donde no lo esperaba. Quien deposite su confianza en Dios, sepa que Él le será suficiente. Dios hará que el designio se cumpla, y ha establecido para cada cosa un término y una medida.",
    "note": "الطلاق ٢-٣",
    "noteEs": "Corán 65:2-3",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ.",
    "explanationEs": "Oh Allah, Tu misericordia espero, así que no me encomiendes a mí mismo ni por un parpadeo, y rectifica todos mis asuntos. No hay más divinidad que Tú.",
    "latin": "Allāhumma raḥmataka arjū, falā takilnī ilā nafsī ṭarfata ʿayn, wa aṣliḥ lī shaʾnī kullah, lā ilāha illā Ant.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود ٥٠٩٠ · حسن",
    "noteEs": "Abu Dawud 5090 · hasan",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ، وَرَبُّ الْأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ.",
    "explanationEs": "No hay divinidad digna de adoración excepto Allah, el Grandioso, el Indulgente. No hay divinidad digna de adoración excepto Allah, Señor del Grandioso Trono. No hay divinidad digna de adoración excepto Allah, Señor de los cielos, Señor de la tierra y Señor del Noble Trono.",
    "latin": "Lā ilāha illallāhul-ʿAẓīmul-Ḥalīm, lā ilāha illallāhu Rabbul-ʿArshil-ʿAẓīm, lā ilāha illallāhu Rabbus-samāwāti wa Rabbul-arḍi wa Rabbul-ʿArshil-Karīm.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ٦٣٤٦ ومسلم",
    "noteEs": "Bujari 6346 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُ، اللَّهُ رَبِّي، لَا أُشْرِكُ بِهِ شَيْئًا.",
    "explanationEs": "Allah, Allah es mi Señor, no le asocio absolutamente nada.",
    "latin": "Allāhu Allāhu rabbī lā ushriku bihi shayʾā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود وابن ماجه",
    "noteEs": "Abu Dawud e Ibn Mayah",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "لَا إِلَهَ إِلَّا اللَّهُ الكَرِيمُ الحَلِيمُ، سُبْحَانَهُ وَتَبَارَكَ اللَّهُ رَبُّ العَرْشِ العَظِيمِ، وَالحَمْدُ للَّهِ رَبِّ العَالَمِينَ.",
    "explanationEs": "No hay divinidad digna de adoración excepto Allah, el Generoso, el Clemente. ¡Glorificado y bendito sea Allah, Señor del Trono grandioso! Y toda alabanza pertenece a Allah, Señor de los mundos.",
    "latin": "Lā ilāha illallāhul-Karīmul-Ḥalīm, subḥānahū wa tabārakallāhu Rabbul-ʿarshil-ʿaẓīm, wal-ḥamdu lillāhi Rabbil-ʿālamīn.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أحمد والنسائي",
    "noteEs": "Ahmad y Nasai",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "إِلَهِي، أَنْتَ تَعْلَمُ مَا تُخْفِيهِ الصُّدُورُ، وَتَسْمَعُ دُعَاءَ الْمُضْطَرِّ إِذَا نَادَاكَ، فَلَا تَرُدَّنِي خَائِبًا وَأَنَا أَقِفُ بِبَابِكَ. يَا رَبِّ، إِنْ ضَاقَ رِزْقِي فَافْتَحْ لِي مِنْ فَضْلِكَ، وَإِنْ ثَقُلَ دَيْنِي فَأَعِنِّي عَلَى قَضَائِهِ، وَإِنْ ضَعُفَتْ نَفْسِي فَقَوِّهَا بِطَاعَتِكَ. لَا تَجْعَلْ حَاجَتِي إِلَى النَّاسِ تُذِلُّنِي، وَلَا تَجْعَلْ غِنَايَ بِمَا رَزَقْتَنِي يُنْسِينِي فَقْرِي إِلَيْكَ. عَلِّمْنِي أَنْ أَسْعَى بِأَمَانَةٍ، وَأَرْضَى بِمَا قَسَمْتَ، وَأُحْسِنَ إِلَى مَنْ أَحْسَنَتْ إِلَيْهِ الدُّنْيَا وَمَنْ ضَاقَتْ عَلَيْهِ. إِلَهِي، إِذَا فَتَحْتَ لِي بَابًا مِنَ الْخَيْرِ فَاجْعَلْنِي شَاكِرًا، وَإِذَا أَغْلَقْتَ عَنِّي بَابًا فَاجْعَلْنِي صَابِرًا وَمُحْسِنَ الظَّنِّ بِكَ. اصْرِفْ عَنِّي الْحَسَدَ وَالطَّمَعَ وَسُوءَ الظَّنِّ، وَازْرَعْ فِي قَلْبِي الْقَنَاعَةَ وَالرِّفْقَ وَالْكَرَمَ. وَاجْعَلْ مَا تَرْزُقُنِي عَوْنًا عَلَى ذِكْرِكَ وَخِدْمَةِ خَلْقِكَ، لَا سَبَبًا لِلْغَفْلَةِ وَالْكِبْرِ. يَا وَاسِعَ الْفَضْلِ، اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَبِطَاعَتِكَ عَنْ مَعْصِيَتِكَ، وَبِرَحْمَتِكَ عَمَّنْ سِوَاكَ.",
    "explanationEs": "¡Oh Dios mío! Tú conoces lo que esconden los pechos y escuchas la súplica del afligido cuando Te llama; no me devuelvas decepcionado mientras permanezco ante Tu puerta. Si mi sustento se estrecha, ábreme una salida de Tu favor; si mi deuda pesa, ayúdame a saldarla; y si mi alma se debilita, fortalécela mediante Tu obediencia. No permitas que mi necesidad de la gente me humille ni que la riqueza que me concedas me haga olvidar que dependo de Ti. Enséñame a esforzarme con honradez, aceptar lo que has repartido y tratar con bondad tanto a quien prospera como a quien atraviesa dificultades. Cuando me abras una puerta del bien, hazme agradecido; y cuando cierres una puerta, concédeme paciencia y buena opinión de Ti. Aparta de mí la envidia, la codicia y los malos pensamientos; siembra en mi corazón la conformidad, la delicadeza y la generosidad. Haz que lo que me concedas me ayude a recordarte y servir a Tus criaturas, y no sea motivo de negligencia ni arrogancia. ¡Dueño del favor inmenso!, hazme suficiente lo lícito frente a lo ilícito, Tu obediencia frente a la desobediencia y Tu misericordia frente a todo lo demás.",
    "latin": "Ilāhī, Anta taʿlamu mā tukhfīhi al-ṣudūr, wa tasmaʿu duʿāʾa al-muḍṭarri idhā nādāk, fa-lā taruddanī khāʾiban wa anā aqifu bibābik. Yā Rabbi, in ḍāqa rizqī faftaḥ lī min faḍlik, wa in thaqula daynī fa-aʿinnī ʿalā qaḍāʾih, wa in ḍaʿufat nafsī fa-qawwihā bi-ṭāʿatik. Lā tajʿal ḥājatī ilā al-nāsi tudhillunī, wa lā tajʿal ghināya bimā razaqtanī yunsīnī faqrī ilayk. ʿAllimnī an asʿā bi-amānah, wa arḍā bimā qasamt, wa uḥsina ilā man aḥsanat ilayhi al-dunyā wa man ḍāqat ʿalayh. Ilāhī, idhā fataḥta lī bāban mina al-khayri fajʿalnī shākirā, wa idhā aghlaqta ʿannī bāban fajʿalnī ṣābirā wa muḥsina al-ẓanni bik. Iṣrif ʿannī al-ḥasada wa al-ṭamaʿa wa sūʾa al-ẓann, wazraʿ fī qalbī al-qanāʿata wa al-rifqa wa al-karam. Wajʿal mā tarzuqunī ʿawnan ʿalā dhikrika wa khidmati khalqik, lā sababan lil-ghaflati wa al-kibr. Yā wāsiʿa al-faḍl, ikfinī bi-ḥalālika ʿan ḥarāmik, wa bi-ṭāʿatika ʿan maʿṣiyatik, wa bi-raḥmatika ʿamman siwāk.",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ اكْفِنِي مَا أَهَمَّنِي، وَمَا لَا أَهْتَمُّ لَهُ. اللَّهُمَّ زَوِّدْنِي بِالتَّقْوَى، وَاغْفِرْ لِي ذَنْبِي، وَوَجِّهْنِي لِلْخَيْرِ أَيْنَمَا تَوَجَّهْتُ. اللَّهُمَّ يَسِّرْنِي لِلْيُسْرَى، وَجَنِّبْنِي الْعُسْرَى. اللَّهُمَّ اجْعَلْ لِي مِنْ كُلِّ مَا أَهَمَّنِي وَكَرَبَنِي فِي أُمُورِ دُنْيَايَ وَآخِرَتِي فَرَجًا وَمَخْرَجًا، وَارْزُقْنِي مِنْ حَيْثُ لَا أَحْتَسِبُ، وَاغْفِرْ لِي ذُنُوبِي، وَثَبِّتْ رَجَائِي فِيكَ فِي قَلْبِي، وَاجْعَلْ رَجَائِي فِيكَ وَحْدَكَ، حَتَّى لَا أَرْجُوَ أَحَدًا غَيْرَكَ. يَا مَنْ يَسْتَغْنِي عَنْ جَمِيعِ خَلْقِهِ، وَلَا يَسْتَغْنِي عَنْهُ أَحَدٌ مِنْ خَلْقِهِ. يَا أَحَدُ، يَا صَمَدُ، إِلَيْكَ يَنْتَهِي الرَّجَاءُ، وَلَا يُرْجَى سِوَاكَ.",
    "explanationEs": "¡Oh Allah! Protégeme de aquello que me preocupa y también de aquello a lo que no presto atención. ¡Oh Allah! Provéeme de temor reverencial hacia Ti, perdona mis pecados y guíame hacia el bien allí donde me dirija.\n\n¡Oh Allah! Facilítame el camino de la facilidad y apártame del camino de la dificultad.\n\n¡Oh Allah! Concédeme, ante todo aquello que me preocupa y me angustia, tanto en los asuntos de mi vida terrenal como en los de mi vida futura, un alivio y una salida. Provéeme de donde no espero, perdona mis pecados, fortalece en mi corazón mi esperanza en Ti y haz que mi esperanza esté depositada únicamente en Ti, para que no espere de nadie más que de Ti.\n\n¡Oh Tú, que no necesitas a ninguna de Tus criaturas, mientras que ninguna de Tus criaturas puede prescindir de Ti! ¡Oh Único! ¡Oh Absoluto! A Ti llega toda esperanza y nadie más que Tú merece ser esperado.",
    "latin": "Allāhumma-kfinī mā ahammanī, wa-mā lā ahtammu lahu. Allāhumma zawwidnī bit-taqwā, waghfir lī dhanbī, wa-wajjihnī lil-khayri aynamā tawajjahtu. Allāhumma yassirnī lil-yusrā, wa-jannibnī al-ʿusrā. Allāhumma-jʿal lī min kulli mā ahammanī wa-karabanī fī umūri dunyāya wa-ākhiratī farajan wa-makhrajan, warzuqnī min ḥaythu lā aḥtasib, waghfir lī dhunūbī, wa-thabbit rajāʾī fīka fī qalbī, wajʿal rajāʾī fīka waḥdaka, ḥattā lā arjū aḥadan ghayraka. Yā man yastaghnī ʿan jamīʿi khalqihi, wa-lā yastaghnī ʿanhu aḥadun min khalqihi. Yā Aḥadu, yā Ṣamadu, ilayka yantahī ar-rajāʾu, wa-lā yurjā siwāka.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "يَا كَاشِفَ ضُرِّ أَيُّوبَ، يَا مُجِيبَ دَعْوَةِ المُضْطَرِّينَ، وَكَاشِفَ غَمِّ المَغْمُومِينَ، أَسْأَلُكَ أَنْ تُفَرِّجَ هَمِّي، يَا فَارِجَ الغَمِّ، اجْعَلْ لِي مِنْ أَمْرِي فَرَجًا وَمَخْرَجًا، يَا سَامِعَ كُلِّ شَكْوَى، وَكَاشِفَ كُلِّ كَرْبٍ.",
    "explanationEs": "¡Oh Allah, Tú que apartaste la aflicción de Ayyub! ¡Oh Tú, que respondes a la súplica de quienes se encuentran en apuros y disipas la angustia de los afligidos! Te pido que alivies mi preocupación. ¡Oh Quien disipa la angustia, concédeme en mis asuntos alivio y una salida! ¡Oh Tú, que escuchas toda queja y apartas toda aflicción!",
    "latin": "Yā kāshifa ḍurri Ayyūb, yā Mujība daʿwatil-muḍṭarrīn, wa kāshifa ghammil-maghmūmīn, asʾaluka an tufarrija hammī, yā Fārijal-ghamm, ajʿal lī min amrī farajan wa makhrajā, yā Sāmiʿa kulli shakwā, wa kāshifa kulli karb.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ إِنَّ ضَرُورَتَنَا قَدْ حَفَّتْ، وَلَيْسَ لَهَا إِلَّا أَنْتَ، فَاكْشِفْهَا، يَا مُفَرِّجَ الهُمُومِ، لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ، إِنِّي كُنْتُ مِنَ الظَّالِمِينَ، اللَّهُمَّ اكْفِنِي مَا أَهَمَّنِي، اللَّهُمَّ يَا حَابِسَ يَدِ إِبْرَاهِيمَ عَنْ ذَبْحِ ابْنِهِ، يَا رَافِعَ شَأْنِ يُوسُفَ عَلَى إِخْوَتِهِ وَأَهْلِهِ.",
    "explanationEs": "¡Oh Allah! Nuestra necesidad nos ha acuciado y nadie salvo Tú puede remediarla; ¡alíviala, oh Quien disipa las preocupaciones! No hay divinidad digna de adoración excepto Tú. ¡Glorificado seas! En verdad, he sido de los injustos. ¡Oh Allah, sé suficiente para mí en aquello que me preocupa! ¡Oh Allah, que detuviste la mano de Ibrahim para que no sacrificara a su hijo y elevaste la posición de Yusuf por encima de sus hermanos y de su familia!",
    "latin": "Allāhumma inna ḍarūratanā qad ḥaffat, wa laysa lahā illā Anta, fakshifhā, yā Mufarrijal-humūm. Lā ilāha illā Anta, subḥānaka, innī kuntu minaẓ-ẓālimīn. Allāhummakfinī mā ahammanī. Allāhumma yā ḥābisa yada Ibrāhīma ʿan dhabḥi ibnih, yā rāfiʿa shaʾni Yūsufa ʿalā ikhwatihi wa ahlih.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_anxious_afraid",
  "titleAr": "أنا قلق وخائف (ومن المستقبل)",
  "titleEs": "Estoy ansioso y con miedo (también al futuro)",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدۡ جَمَعُواْ لَكُمۡ فَٱخۡشَوۡهُمۡ فَزَادَهُمۡ إِيمَٰنٗا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ ١٧٣﴾",
    "explanationEs": "A ellos les fue dicho: “Los enemigos se han agrupado contra ustedes, no podrán con ellos”. Pero esto solo les aumentó la fe y dijeron: “Dios es suficiente para nosotros, porque Él es el mejor protector”,",
    "note": "آل عمران ١٧٣",
    "noteEs": "Corán 3:173",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِنَّ ٱلَّذِينَ قَالُواْ رَبُّنَا ٱللَّهُ ثُمَّ ٱسۡتَقَٰمُواْ تَتَنَزَّلُ عَلَيۡهِمُ ٱلۡمَلَٰٓئِكَةُ أَلَّا تَخَافُواْ وَلَا تَحۡزَنُواْ وَأَبۡشِرُواْ بِٱلۡجَنَّةِ ٱلَّتِي كُنتُمۡ تُوعَدُونَ ٣٠﴾",
    "explanationEs": "Quienes digan: “Nuestro Señor es Dios” y obren correctamente, los ángeles descenderán sobre ellos [y les dirán:] “No teman ni estén tristes. Bienaventurados sean porque tendrán el Paraíso que les fue prometido.",
    "note": "فصلت ٣٠",
    "noteEs": "Corán 41:30",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    "explanationEs": "«Nos basta Dios; ¡qué excelente Protector!».",
    "note": "البخاري ٤٥٦٣",
    "noteEs": "Bujari 4563",
    "noCounter": true,
    "latin": "Ḥasbunā llāhu wa niʿma l-wakīl."
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ وَدَرَكِ الشَّقَاءِ وَسُوءِ الْقَضَاءِ وَشَمَاتَةِ الْأَعْدَاءِ.",
    "explanationEs": "¡Oh Allah! Me refugio en Ti de las pruebas severas, de caer en la miseria, de un mal decreto y de la maliciosa alegría de los enemigos.",
    "latin": "Allāhumma innī aʿūdhu bika min jahdil-balāʾi wa darakish-shaqāʾi wa sūʾil-qaḍāʾi wa shamātatil-aʿdāʾ.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ومسلم",
    "noteEs": "Bujari y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ وَإِلَيْكَ أَنَبْتُ وَبِكَ خَاصَمْتُ، اللَّهُمَّ إِنِّي أَعُوذُ بِعِزَّتِكَ لَا إِلَهَ إِلَّا أَنْتَ أَنْ تُضِلَّنِي، أَنْتَ الْحَيُّ الَّذِي لَا يَمُوتُ وَالْجِنُّ وَالْإِنْسُ يَمُوتُونَ.",
    "explanationEs": "¡Oh, Allah! A Ti me someto, en Ti creo, en Ti deposito mi confianza, hacia Ti me vuelvo arrepentido y por Ti contiendo.\n\n¡Oh, Allah! Me refugio en Tu poder y majestad para que no me desvíes del camino recto. No hay divinidad digna de adoración excepto Tú. Tú eres el Viviente que nunca muere, mientras que los genios y los seres humanos sí mueren.",
    "latin": "Allāhumma laka aslamtu wa bika āmantu, wa ʿalayka tawakkaltu wa ilayka anabtu wa bika khāṣamtu. Allāhumma innī aʿūdhu bi-ʿizzatika lā ilāha illā Anta an tuḍillanī, Antal-Ḥayyulladhī lā yamūtu wal-jinnu wal-insu yamūtūn.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ومسلم",
    "noteEs": "Bujari y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
    "explanationEs": "«¡Oh Dios! Nadie puede impedir lo que Tú das, nadie puede dar lo que Tú impides, y al poderoso no le beneficia su poder frente a Ti».",
    "note": "البخاري ٨٤٤",
    "noteEs": "Bujari 844",
    "latin": "Allāhumma lā māniʿa limā aʿṭayt, wa lā muʿṭiya limā manaʿt, wa lā yanfaʿu dhā l-jaddi minkal-jadd.",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَبْدِلْ قَلَقِي سَكِينَةً، وَحَيْرَتِي هِدَايَةً، وَضَعْفِي قُوَّةً فِي طَاعَتِكَ، وَشَتَاتِي اجْتِمَاعًا عَلَى الْخَيْرِ. وَارْزُقْنِي مِنَ الصَّبْرِ مَا يُعِينُنِي عَلَى مَا لَا أَسْتَطِيعُ تَغْيِيرَهُ، وَمِنَ الْحِكْمَةِ مَا يُرْشِدُنِي إِلَى مَا يَنْبَغِي أَنْ أَفْعَلَهُ، وَمِنَ الشَّجَاعَةِ مَا يَحْمِلُنِي عَلَى اتِّخَاذِ الْقَرَارِ الصَّالِحِ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ تَشَتُّتِ الْقَلْبِ، وَمِنْ ضِيقِ الصَّدْرِ، وَمِنْ وَسَاوِسِ النَّفْسِ. رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي. وَاجْعَلْ سَكِينَتَكَ فِي قَلْبِي، وَنُورَ الْهُدَى فِي بَصِيرَتِي، وَتَوْفِيقَكَ رَفِيقِي فِي كُلِّ أَمْرٍ. وَأَلْهِمْنِي رُشْدِي فِي كُلِّ قَرَارٍ أَتَّخِذُهُ، وَبَارِكْ لِي فِيهِ. وَاجْعَلْ عَاقِبَةَ أَمْرِي رَشَدًا، وَأَلْهِمْنِي ذِكْرَكَ فِي كُلِّ حِينٍ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh Allah! Cambia mi ansiedad por serenidad, mi perplejidad por guía, mi debilidad por fortaleza en Tu obediencia, y mi dispersión por unión en el bien. Concédeme la paciencia que me ayude sobre lo que no puedo cambiar, la sabiduría que me guíe a lo que debo hacer y el valor que me lleve a tomar la decisión correcta. Oh Allah, me refugio en Ti de la dispersión del corazón, de la estrechez del pecho y de los susurros del alma. «¡Señor! Ensancha mi pecho, facilítame mi asunto y desata el nudo de mi lengua para que entiendan mis palabras». Pon Tu sosiego en mi corazón, la luz de la guía en mi entendimiento y haz que Tu ayuda me acompañe en todo asunto. Inspírame la rectitud en cada decisión que tome y bendícela para mí. Haz que el desenlace de mi asunto sea la rectitud e inspírame Tu recuerdo en todo momento, oh el más Misericordioso de los misericordiosos.",
    "latin": "Allāhumma abdil qalaqī sakīnah, wa ḥayratī hidāyah, wa ḍaʿfī quwwatan fī ṭāʿatik, wa shatātī ijtimāʿan ʿalāl-khayr. Warzuqnī minaṣ-ṣabri mā yuʿīnunī ʿalā mā lā astaṭīʿu taghyīrah, wa minal-ḥikmati mā yurshidunī ilā mā yanbaghī an afʿalah, wa minaṣ-ṣajāʿati mā yaḥmilunī ʿalāt-tikhādhil-qarāriṣ-ṣāliḥ. Allāhumma innī aʿūdhu bika min tashattuti al-qalb, wa min ḍīqi aṣ-ṣadr, wa min wasāwisi an-nafs. Rabbi ishraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ʿuqdatan min lisānī, yafqahū qawlī. Wajʿal sakīnataka fī qalbī, wa nūra al-hudā fī baṣīratī, wa tawfīqaka rafīqī fī kulli amr. Wa alhimnī rushdī fī kulli qarārin attakhidhuh, wa bārik lī fīh. Wajʿal ʿāqibata amrī rashadā, wa alhimnī dhikraka fī kulli ḥīn, yā Arḥama ar-rāḥimīn.",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ إِنِّي لَا أَعْلَمُ مَا يَحْمِلُهُ لِي الْمُسْتَقْبَلُ، وَأَنْتَ تَعْلَمُ مَا كَانَ وَمَا يَكُونُ. فَاجْعَلْ مَا يَأْتِي مِنْ أَيَّامِي خَيْرًا لِي فِي دِينِي وَدُنْيَايَ. اللَّهُمَّ وَفِّقْنِي لِلتَّخْطِيطِ وَالْعَمَلِ، وَاحْفَظْنِي مِنَ التَّعَلُّقِ بِالْأَمَانِيِّ بِدُونِ سَعْيٍ. وَإِذَا تَغَيَّرَتْ خُطَطِي فَأَعِنِّي عَلَى تَقَبُّلِ ذَلِكَ، وَارْزُقْنِي حُسْنَ الظَّنِّ بِكَ وَصِدْقَ التَّوَكُّلِ عَلَيْكَ. اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. فَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ، وَلَا تَجْعَلْنِي أَقُولُ لِشَيْءٍ إِنِّي فَاعِلٌ ذَلِكَ غَدًا إِلَّا أَنْ يَشَاءَ اللَّهُ. وَمَا زَوَيْتَ عَنِّي مِمَّا أُحِبُّ فَاجْعَلْهُ فَرَاغًا لِي فِيمَا تُحِبُّ، يَا عَلِيمُ يَا حَكِيمُ.",
    "explanationEs": "¡Oh Allah! Desconozco lo que me depara el futuro, mientras que Tú conoces lo que ha ocurrido y lo que ocurrirá. Haz que los días que vienen sean buenos para mi religión y mi vida. Ayúdame a planificar y esforzarme, y protégeme de aferrarme a deseos sin trabajar para alcanzarlos. Si mis planes cambian, ayúdame a aceptar esa situación y concédeme una buena opinión de Ti y una confianza sincera en Ti. Oh Allah, Te pido que elijas por mí mediante Tu conocimiento, Te pido capacidad mediante Tu poder y Te pido de Tu inmenso favor, pues Tú puedes y yo no puedo, Tú sabes y yo no sé, y Tú eres el Conocedor de lo oculto. Decreta para mí el bien dondequiera que esté y luego hazme estar satisfecho con él; y no permitas que diga de algo «lo haré mañana» sin añadir «si Allah quiere». Y lo que me hayas retenido de aquello que amo, conviértelo en tiempo libre para mí en lo que Tú amas, oh Omnisciente, oh Sabio.",
    "latin": "Allāhumma innī lā aʿlamu mā yaḥmiluhu lī al-mustaqbal, wa-Anta taʿlamu mā kāna wa-mā yakūn. Fajʿal mā yaʾtī min ayyāmī khayran lī fī dīnī wa-dunyāya. Allāhumma waffiqnī lit-takhṭīṭi wal-ʿamal, wa-iḥfaẓnī mina at-taʿalluqi bil-amānī bidūni saʿy. Wa-idhā taghayyarat khuṭaṭī fa-aʿinnī ʿalā taqabbuli dhālik, warzuqnī ḥusna aẓ-ẓanni bika wa-ṣidqa at-tawakkuli ʿalayk. Allāhumma innī astakhīruka bi-ʿilmik, wa astaqdiruka bi-qudratik, wa asʾaluka min faḍlika al-ʿaẓīm, fa-innaka taqdiru wa lā aqdir, wa taʿlamu wa lā aʿlam, wa Anta ʿallāmu al-ghuyūb. Fa-qdur liya al-khayra ḥaythu kāna thumma arḍinī bih, wa lā tajʿalnī aqūlu li-shayʾin innī fāʿilun dhālika ghadan illā an yashāʾa Allāh. Wa mā zawayta ʿannī mimmā uḥibbu fa-jʿalhu farāghan lī fīmā tuḥibb, yā ʿAlīmu yā Ḥakīm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ إِنْ كَانَ فِي قَلْبِي خَوْفٌ فَبَدِّلْهُ طُمَأْنِينَةً، وَإِنْ كَانَ فِيهِ حُزْنٌ فَارْزُقْنِي الصَّبْرَ وَالْفَرَجَ، وَإِنْ كَانَ فِيهِ تَرَدُّدٌ فَاهْدِنِي إِلَى الصَّوَابِ، وَإِنْ كَانَ فِيهِ تَقْصِيرٌ فَأَعِنِّي عَلَى الْإِصْلَاحِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ قَلْبًا خَاشِعًا، وَيَقِينًا صَادِقًا، وَصَبْرًا جَمِيلًا، وَفَرَجًا قَرِيبًا. اللَّهُمَّ أَنْزِلْ عَلَى قَلْبِي السَّكِينَةَ كَمَا أَنْزَلْتَهَا فِي قُلُوبِ الْمُؤْمِنِينَ لِيَزْدَادُوا إِيمَانًا مَعَ إِيمَانِهِمْ. وَإِذَا اشْتَدَّتْ عَلَيَّ الْأُمُورُ فَذَكِّرْنِي أَنَّ أَمْرَ الْمُؤْمِنِ كُلَّهُ لَهُ خَيْرٌ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ. وَاجْعَلْنِي مِنَ الشَّاكِرِينَ الصَّابِرِينَ الرَّاضِينَ. وَأَبْدِلْنِي بِكُلِّ ضِيقٍ فَرَجًا، وَبِكُلِّ هَمٍّ رَاحَةً، وَبِكُلِّ خَوْفٍ أَمْنًا.",
    "explanationEs": "¡Oh Allah! Si en mi corazón hay temor, cámbialo por tranquilidad; si hay tristeza, concédeme paciencia y alivio; si hay duda, guíame hacia lo correcto; y si hay negligencia, ayúdame a enmendarla. Oh Allah, Te pido un corazón humilde, una certeza verdadera, una paciencia hermosa y un alivio cercano. Oh Allah, haz descender el sosiego sobre mi corazón como lo hiciste descender en los corazones de los creyentes para que aumentaran en fe junto a su fe. Y cuando los asuntos se me hagan duros, recuérdame que todo lo del creyente es un bien para él: si le alcanza algo agradable, agradece, y eso es un bien para él; y si le alcanza una adversidad, tiene paciencia, y eso es un bien para él. Hazme de los agradecidos, de los pacientes y de los que aceptan Tu decreto. Y cambia para mí toda estrechez por alivio, toda preocupación por descanso y todo temor por seguridad.",
    "latin": "Allāhumma in kāna fī qalbī khawfun fa-baddilhu ṭumaʾnīnah, wa in kāna fīhi ḥuznun farzuqniyaṣ-ṣabra wal-faraj, wa in kāna fīhi taraddudun fahdinī ilāṣ-ṣawāb, wa in kāna fīhi taqṣīrun fa-aʿinnī ʿalāl-iṣlāḥ. Allāhumma innī asʾaluka qalban khāshiʿā, wa yaqīnan ṣādiqā, wa ṣabran jamīlā, wa farajan qarībā. Allāhumma anzil ʿalā qalbī as-sakīnata kamā anzaltahā fī qulūbi al-muʾminīna li-yazdādū īmānan maʿa īmānihim. Wa idhā ishtaddat ʿalayya al-umūru fa-dhakkirnī anna amra al-muʾmini kullahu lahu khayr: in aṣābathu sarrāʾu shakara fa-kāna khayran lah, wa in aṣābathu ḍarrāʾu ṣabara fa-kāna khayran lah. Wajʿalnī mina ash-shākirīna aṣ-ṣābirīna ar-rāḍīn. Wa abdilnī bi-kulli ḍīqin farajā, wa bi-kulli hammin rāḥah, wa bi-kulli khawfin amnā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "يَا رَبِّ، إِنِّي أَسْتَوْدِعُكَ مُسْتَقْبَلِي وَأَيَّامِي وَأَحْلَامِي، فَلَا تَجْعَلْ خَوْفِي أَكْبَرَ مِنْ يَقِينِي بِكَ، وَاكْتُبْ لِي الْخَيْرَ حَيْثُ كَانَ.",
    "explanationEs": "¡Señor mío! Te encomiendo mi futuro, mis días y mis sueños. No permitas que mi miedo sea más grande que mi certeza en Ti, y decrétame el bien dondequiera que se encuentre.",
    "latin": "Yā Rabbī, innī astawdiʿuka mustaqbalī wa ayyāmī wa aḥlāmī, falā tajʿal khawfī akbara min yaqīnī bik, waktub lī al-khayra ḥaythu kān.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_lonely",
  "titleAr": "أشعر بالوحدة",
  "titleEs": "Me siento solo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِلَّا تَنصُرُوهُ فَقَدۡ نَصَرَهُ ٱللَّهُ إِذۡ أَخۡرَجَهُ ٱلَّذِينَ كَفَرُواْ ثَانِيَ ٱثۡنَيۡنِ إِذۡ هُمَا فِي ٱلۡغَارِ إِذۡ يَقُولُ لِصَٰحِبِهِۦ لَا تَحۡزَنۡ إِنَّ ٱللَّهَ مَعَنَاۖ فَأَنزَلَ ٱللَّهُ سَكِينَتَهُۥ عَلَيۡهِ وَأَيَّدَهُۥ بِجُنُودٖ لَّمۡ تَرَوۡهَا وَجَعَلَ كَلِمَةَ ٱلَّذِينَ كَفَرُواْ ٱلسُّفۡلَىٰۗ وَكَلِمَةُ ٱللَّهِ هِيَ ٱلۡعُلۡيَاۗ وَٱللَّهُ عَزِيزٌ حَكِيمٌ ٤٠﴾",
    "explanationEs": "Si no lo socorren [al Mensajero], sepan que Dios [no necesita de ustedes, pues ya] lo auxilió aquella vez que los incrédulos lo expulsaron [de La Meca], cuando, estando en la caverna con su compañero [Abu Báker], le dijo: “No te entristezcas, pues Dios está con nosotros”. Entonces, Dios hizo descender Su sosiego sobre él [Abu Báker], los socorrió con un ejército [de ángeles] que ellos no veían, y dispuso que la palabra de los incrédulos se desvaneciera, y que la palabra de Dios sea la que prevalezca. Dios es Poderoso, Sabio.",
    "note": "التوبة ٤٠",
    "noteEs": "Corán 9:40",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌۖ أُجِيبُ دَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِۖ فَلۡيَسۡتَجِيبُواْ لِي وَلۡيُؤۡمِنُواْ بِي لَعَلَّهُمۡ يَرۡشُدُونَ ١٨٦﴾",
    "explanationEs": "Y cuando Mis siervos te pregunten por Mí [¡Oh, Mujámmad!, diles] que estoy cerca de ellos. Respondo la súplica de quien Me invoca. [Entonces] que me obedezcan y crean en Mí, que así se encaminarán.",
    "note": "البقرة ١٨٦",
    "noteEs": "Corán 2:186",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي",
    "explanationEs": "«Yo estoy según la opinión que Mi siervo tiene de Mí, y estoy con él cuando me recuerda».",
    "note": "البخاري ٧٤٠٥ · حديث قدسي",
    "noteEs": "Bujari 7405 · hadiz qudsi",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "رَبِّ أَعِنِّي وَلَا تُعِنْ عَلَيَّ، وَانْصُرْنِي وَلَا تَنْصُرْ عَلَيَّ، وَامْكُرْ لِي وَلَا تَمْكُرْ عَلَيَّ، وَاهْدِنِي وَيَسِّرِ الْهُدَى لِي، وَانْصُرْنِي عَلَى مَنْ بَغَى عَلَيَّ، رَبِّ اجْعَلْنِي لَكَ شَكَّارًا، لَكَ ذَكَّارًا، لَكَ رَهَّابًا، لَكَ مِطْوَاعًا، لَكَ مُخْبِتًا، إِلَيْكَ أَوَّاهًا مُنِيبًا، رَبِّ تَقَبَّلْ تَوْبَتِي، وَاغْسِلْ حَوْبَتِي، وَأَجِبْ دَعْوَتِي، وَثَبِّتْ حُجَّتِي، وَاهْدِ قَلْبِي، وَسَدِّدْ لِسَانِي، وَاسْلُلْ سَخِيمَةَ قَلْبِي",
    "explanationEs": "«Señor mío, ayúdame y no ayudes contra mí; dame la victoria y no la des contra mí; urde a mi favor y no urdas contra mí; guíame y facilítame la guía; ayúdame contra quien me agravie. Señor mío, hazme muy agradecido hacia Ti, muy recordador de Ti, muy temeroso de Ti, muy obediente a Ti, humilde ante Ti, suplicante y arrepentido hacia Ti. Señor mío, acepta mi arrepentimiento, lava mi pecado, responde a mi súplica, afirma mi argumento, guía mi corazón, endereza mi lengua y arranca el rencor de mi corazón».",
    "latin": "Rabbi aʿinnī wa lā tuʿin ʿalayya, wanṣurnī wa lā tanṣur ʿalayya, wamkur lī wa lā tamkur ʿalayya, wahdinī wa yassiril-hudā lī, wanṣurnī ʿalā man baghā ʿalayya. Rabbi ajʿalnī laka shakkāran, laka dhakkāran, laka rahhāban, laka miṭwāʿan, laka mukhbitan, ilayka awwāhan munībā. Rabbi taqabbal tawbatī, waghsil ḥawbatī, wa ajib daʿwatī, wa thabbit ḥujjatī, wahdi qalbī, wa saddid lisānī, waslul sakhīmata qalbī.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود والترمذي",
    "noteEs": "Abu Dawud y Tirmidhi",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ",
    "explanationEs": "«¡Oh Dios! Tú eres el Compañero en el viaje y el Sucesor [que cuida] de la familia».",
    "note": "مسلم ١٣٤٢",
    "noteEs": "Muslim 1342",
    "latin": "Allāhumma anta ṣ-ṣāḥibu fis-safar, wal-khalīfatu fil-ahl.",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    "explanationEs": "«¡Oh Dios! Ayúdame a recordarte, a agradecerte y a adorarte de la mejor manera».",
    "note": "أبو داود ١٥٢٢ · صحيح",
    "noteEs": "Abu Dawud 1522 · auténtico",
    "latin": "Allāhumma aʿinnī ʿalā dhikrika wa shukrika wa ḥusni ʿibādatik.",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ، يَا مَنْ هُوَ فَوْقَ عِبَادِهِ قَاهِرٌ، يَا مَنْ هُوَ مُطَّلِعٌ عَلَيْهِمْ وَنَاظِرٌ، يَا مَنْ هُوَ قَرِيبٌ مُجِيبٌ، يَا مَنْ هُوَ الْأَوَّلُ وَالْآخِرُ، وَالظَّاهِرُ وَالْبَاطِنُ، يَا إِلَهَ الْعِبَادِ، يَا كَرِيمُ يَا جَوَادُ، يَا صَاحِبَ الْجُودِ وَالْكَرَمِ وَالْإِحْسَانِ، يَا ذَا الْفَضْلِ وَالنِّعَمِ وَالْغُفْرَانِ، يَا مَنْ عَلَيْهِ يَتَوَكَّلُ الْمُتَوَكِّلُونَ، يَا مَنْ إِلَيْهِ يَلْجَأُ الْخَائِفُونَ، يَا مَنْ بِكَرَمِهِ وَجَمِيلِ عَوَائِدِهِ يَتَعَلَّقُ الرَّاجُونَ، يَا مَنْ بِسُلْطَانِ قَهْرِهِ وَعَظِيمِ قُدْرَتِهِ يَسْتَغِيثُ الْمُضْطَرُّونَ، يَا مَنْ بِوَاسِعِ عَطَائِهِ وَسَعَةِ رَحْمَتِهِ وَجَزِيلِ فَضْلِهِ وَجَمِيلِ مِنَّتِهِ تُبْسَطُ الْأَيْدِي وَيَسْأَلُ السَّائِلُونَ، يَا مَنْ عَلَيْهِ الْمُتَّكَلُ، يَا مَنْ إِذَا شَاءَ فَعَلَ، وَلَا يُسْأَلُ عَمَّا يَفْعَلُ، يَا مَنْ لَا يُبْرِمُهُ سُؤَالُ مَنْ سَأَلَ: هَا أَنَا عَبْدُكَ الضَّعِيفُ بِبَابِكَ، قَدْ ضَاقَتْ بِيَ الْأَسْبَابُ، وَانْقَطَعَتْ دُونِي الْأَبْوَابُ إِلَّا بَابَكَ، فَلَا تَرُدَّنِي خَائِبًا، وَفَرِّجْ هَمِّي، وَاكْشِفْ كَرْبِي، وَاقْضِ حَاجَتِي، وَاجْعَلْ لِي مِنْ أَمْرِي فَرَجًا وَمَخْرَجًا، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Señor! Oh Aquel que domina por encima de Sus siervos, oh Aquel que los observa y los ve, oh Aquel que está cerca y responde, oh Aquel que es el Primero y el Último, el Manifiesto y el Oculto, oh Dios de los siervos, oh Generoso, oh Magnánimo, oh Poseedor de la generosidad, la nobleza y la beneficencia, oh Poseedor del favor, las bendiciones y el perdón; oh Aquel en Quien confían los que se encomiendan, oh Aquel en Quien se refugian los temerosos, oh Aquel a cuya generosidad y hermosos favores se aferran los esperanzados, oh Aquel a cuyo poder supremo y gran omnipotencia imploran los angustiados, oh Aquel ante cuya amplia dádiva, inmensa misericordia, abundante favor y hermosa gracia se extienden las manos y piden los que piden; oh Aquel en Quien recae toda confianza, oh Aquel que, cuando quiere algo, lo hace, y no se Le pregunta por lo que hace; oh Aquel a Quien no cansa la petición de quien pide: aquí estoy, Tu siervo débil, ante Tu puerta. Se me han agotado los medios y se me han cerrado todas las puertas salvo la Tuya; no me rechaces decepcionado, alivia mi preocupación, disipa mi angustia, satisface mi necesidad y dame alivio y salida en mi asunto, oh el más Misericordioso de los misericordiosos.",
    "latin": "Rabbi, yā man huwa fawqa ʿibādihi qāhir, yā man huwa muṭṭaliʿun ʿalayhim wa nāẓir, yā man huwa qarībun mujīb, yā man huwa al-Awwalu wal-Ākhiru waẓ-Ẓāhiru wal-Bāṭin, yā Ilāha al-ʿibād, yā Karīmu yā Jawād, yā Ṣāḥiba al-jūdi wal-karami wal-iḥsān, yā Dhal-faḍli wan-niʿami wal-ghufrān, yā man ʿalayhi yatawakkalu al-mutawakkilūn, yā man ilayhi yaljaʾu al-khāʾifūn, yā man bi-karamihi wa jamīli ʿawāʾidihi yataʿallaqu ar-rājūn, yā man bi-sulṭāni qahrihi wa ʿaẓīmi qudratihi yastaghīthu al-muḍṭarrūn, yā man bi-wāsiʿi ʿaṭāʾihi wa saʿati raḥmatihi wa jazīli faḍlihi wa jamīli minnatihi tubsaṭu al-aydī wa yasʾalu as-sāʾilūn, yā man ʿalayhi al-muttakal, yā man idhā shāʾa faʿal, wa lā yusʾalu ʿammā yafʿal, yā man lā yubrimuhu suʾālu man saʾal: hā ana ʿabduka aḍ-ḍaʿīfu bi-bābik, qad ḍāqat biya al-asbāb, wanqaṭaʿat dūniya al-abwābu illā bābak, fa-lā taruddanī khāʾibā, wa farrij hammī, wakshif karbī, waqḍi ḥājatī, wajʿal lī min amrī farajan wa makhrajā, yā Arḥama ar-rāḥimīn.",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "رَبِّ: إِلَى مَنْ أَشْتَكِي وَأَنْتَ الْعَلِيمُ الْقَادِرُ؟ أَمْ بِمَنْ نَسْتَنْصِرُ وَأَنْتَ الْوَلِيُّ النَّاصِرُ؟ أَمْ بِمَنْ أَسْتَعِينُ وَأَنْتَ الْقَوِيُّ الْقَاهِرُ؟ أَمْ إِلَى مَنْ أَتَوَجَّهُ وَأَنْتَ الْكَرِيمُ السَّاتِرُ؟ يَا مَنْ هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ، يَا مُفَرِّجَ الْكُرُبَاتِ، يَا مُزِيلَ الْعَظِيمَاتِ، يَا مُجِيبَ الدَّعَوَاتِ، يَا غَافِرَ الزَّلَّاتِ، يَا سَاتِرَ الْعَوْرَاتِ، يَا رَفِيعَ الدَّرَجَاتِ، يَا رَبَّ الْأَرَضِينَ وَالسَّمَاوَاتِ، يَا مَنْ هُوَ عَوْنِي وَمَلْجَئِي وَمَوْلَايَ وَسَنَدِي، يَا مَنْ لَا يَشْغَلُهُ سَمْعٌ عَنْ سَمْعٍ، وَلَا تَشْتَبِهُ عَلَيْهِ الْأَصْوَاتُ، وَلَا يُعْجِزُهُ كَثْرَةُ السَّائِلِينَ، فَرِّجْ عَنِّي مَا أَهَمَّنِي، وَاكْشِفْ عَنِّي مَا أَغَمَّنِي، وَاقْضِ حَاجَتِي، فَإِنَّهُ لَا يَقْضِي الْحَاجَاتِ إِلَّا أَنْتَ، وَلَا يَكْشِفُ الْكُرُبَاتِ سِوَاكَ.",
    "explanationEs": "¡Señor! ¿A quién me quejo mientras Tú eres el Conocedor, el Todopoderoso? ¿En quién buscamos auxilio mientras Tú eres el Protector, el Socorredor? ¿A quién pido ayuda mientras Tú eres el Fuerte, el Dominador Supremo? ¿O hacia quién me dirijo mientras Tú eres el Generoso, el Encubridor? Oh Aquel que es el Primero y el Último, el Manifiesto y el Oculto, oh Disipador de las aflicciones, oh Removedor de las grandes calamidades, oh Respondedor de las súplicas, oh Perdonador de los tropiezos, oh Encubridor de las faltas, oh Elevador de los grados, oh Señor de las tierras y los cielos, oh Aquel que es mi ayuda, mi refugio, mi protector y mi sostén: oh Aquel a quien oír a uno no impide oír a otro, a quien no se Le confunden las voces y a quien no agota la multitud de los que piden: alivia lo que me preocupa, disipa lo que me aflige y satisface mi necesidad, pues nadie satisface las necesidades sino Tú, ni nadie disipa las angustias fuera de Ti.",
    "latin": "Rabbi: ilā man ashtakī wa Antal-ʿAlīmul-Qādir? Am bi-man nastanṣiru wa Antal-Waliyyun-Nāṣir? Am bi-man astaghīthu wa Antal-Qawiyyul-Qāhir? Am ilā man atawajjahu wa Antal-Karīmus-Sātir? Yā man huwal-Awwalu wal-Ākhiru waẓ-Ẓāhiru wal-Bāṭin, yā Mufarrijal-kurubāt, yā Muzīlal-ʿaẓīmāt, yā Mujībad-daʿawāt, yā Ghāfiraz-zallāt, yā Sātiral-ʿawrāt, yā Rafīʿad-darajāt, yā Rabbal-araḍīna was-samāwāt, yā man huwa ʿawnī wa maljaʾī wa mawlāya wa sanadī, yā man lā yashghaluhu samʿun ʿan samʿ, wa lā tashtabihu ʿalayhi al-aṣwāt, wa lā yuʿjizuhu kathratu as-sāʾilīn, farrij ʿannī mā ahammanī, wakshif ʿannī mā aghammanī, waqḍi ḥājatī, fa-innahu lā yaqḍī al-ḥājāti illā Ant, wa lā yakshifu al-kurubāti siwāk.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "يَا رَبِّ، كَمْ مِنْ أَمْرٍ ضَاقَتْ بِهِ نَفْسِي وَأَنْتَ تَعْلَمُهُ، وَكَمْ مِنْ حَاجَةٍ أَخْفَيْتُهَا عَنِ النَّاسِ وَأَنْتَ تَرَاهَا، وَكَمْ مِنْ دَمْعَةٍ حَبَسْتُهَا فِي عَيْنِي وَأَنْتَ تَعْلَمُ سَبَبَهَا، وَكَمْ مِنْ خَوْفٍ سَكَنَ قَلْبِي وَأَنْتَ الْقَادِرُ عَلَى أَنْ تُبَدِّلَهُ أَمْنًا وَطُمَأْنِينَةً. فَيَا مَنْ يَعْلَمُ السِّرَّ وَأَخْفَى، وَيَسْمَعُ الشَّكْوَى، وَيَكْشِفُ الْبَلْوَى، أَشْكُو إِلَيْكَ ضَعْفَ قُوَّتِي، وَقِلَّةَ حِيلَتِي، وَهَوَانِي عَلَى النَّاسِ، يَا أَرْحَمَ الرَّاحِمِينَ، أَنْتَ رَبُّ الْمُسْتَضْعَفِينَ وَأَنْتَ رَبِّي. إِنْ لَمْ يَكُنْ بِكَ غَضَبٌ عَلَيَّ فَلَا أُبَالِي، وَلَكِنَّ عَافِيَتَكَ هِيَ أَوْسَعُ لِي. فَبَدِّلْ ضِيقِي سَعَةً، وَعُسْرِي يُسْرًا، وَدُمُوعِي فَرَحًا، وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَصِيرًا. وَأَنْزِلْ عَلَى قَلْبِي سَكِينَةً مِنْ عِنْدِكَ، وَأَبْدِلْنِي بِالْخَوْفِ أَمْنًا، فَإِنَّكَ أَنْتَ الْمُؤْمِنُ الْمُهَيْمِنُ.",
    "explanationEs": "¡Señor! Cuántas cosas han angustiado mi alma y Tú las conoces, cuántas necesidades he ocultado a la gente y Tú las ves, cuántas lágrimas he retenido en mis ojos y Tú conoces su causa, y cuánto temor ha habitado en mi corazón siendo Tú el Poderoso para cambiarlo en seguridad y tranquilidad. Oh Tú que conoces lo secreto y lo aún más oculto, que escuchas la queja y apartas la prueba: me quejo ante Ti de la debilidad de mis fuerzas, de la escasez de mis recursos y de lo poco que valgo ante la gente. Oh el más Misericordioso de los misericordiosos, Tú eres el Señor de los débiles y Tú eres mi Señor. Si no estás enojado conmigo, no me importa lo demás, aunque Tu bienestar es para mí más amplio. Cambia mi estrechez por holgura, mi dificultad por facilidad y mis lágrimas por alegría, y concédeme de Tu parte un apoyo que me auxilie. Haz descender sobre mi corazón un sosiego de Tu parte y cámbiame el temor por seguridad, pues Tú eres el Dador de seguridad, el Custodio.",
    "latin": "Yā Rabbi, kam min amrin ḍāqat bihi nafsī wa Anta taʿlamuh, wa kam min ḥājatin akhfaytuhā ʿanin-nāsi wa Anta tarāhā, wa kam min damʿatin ḥabastuhā fī ʿaynī wa Anta taʿlamu sababahā, wa kam min khawfin sakana qalbī wa Antal-qādiru ʿalā an tubaddilahu amnan wa ṭumaʾnīnah. Fa-yā man yaʿlamu as-sirra wa akhfā, wa yasmaʿu ash-shakwā, wa yakshifu al-balwā, ashkū ilayka ḍaʿfa quwwatī, wa qillata ḥīlatī, wa hawānī ʿalā an-nās, yā Arḥama ar-rāḥimīn, Anta Rabbu al-mustaḍʿafīna wa Anta Rabbī. In lam yakun bika ghaḍabun ʿalayya fa-lā ubālī, wa lākinna ʿāfiyataka hiya awsaʿu lī. Fa-baddil ḍīqī saʿah, wa ʿusrī yusrā, wa dumūʿī faraḥā, wajʿal lī min ladunka sulṭānan naṣīrā. Wa anzil ʿalā qalbī sakīnatan min ʿindik, wa abdilnī bil-khawfi amnā, fa-innaka Anta al-Muʾminu al-Muhaymin.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَا رَاحِمَ عَبْرَتِي، يَا مُقِيلَ عَثْرَتِي، يَا رُكْنِي الْوَثِيقَ، وَيَا مَوْلَايَ الْمُشْفِقَ، وَيَا رَبَّ الْبَيْتِ الْعَتِيقِ، يَا فَارِجَ الْهَمِّ، وَكَاشِفَ الْغَمِّ، وَيَا مُنْزِلَ الْقَطْرِ، وَيَا مُجِيبَ دَعْوَةِ الْمُضْطَرِّينَ، يَا رَحْمَنَ الدُّنْيَا وَالْآخِرَةِ وَرَحِيمَهُمَا، يَا كَاشِفَ كُلِّ ضُرٍّ وَبَلِيَّةٍ، وَيَا عَالِمَ كُلِّ خَفِيَّةٍ، يَا أَرْحَمَ الرَّاحِمِينَ. اللَّهُمَّ إِنَّكَ تَعْلَمُ سِرِّي وَعَلَانِيَتِي، فَاقْبَلْ مَعْذِرَتِي، وَتَعْلَمُ حَاجَتِي فَأَعْطِنِي سُؤْلِي، وَتَعْلَمُ مَا فِي نَفْسِي فَاغْفِرْ لِي ذُنُوبِي. وَارْزُقْنِي قَلْبًا سَلِيمًا وَنِيَّةً خَالِصَةً، وَأَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَطَاعَتِكَ. وَاجْعَلْنِي رَحِيمًا بِعِبَادِكَ، صَابِرًا عِنْدَ الْبَلَاءِ، شَاكِرًا عِنْدَ النِّعْمَاءِ، وَاغْفِرْ لِي وَلِوَالِدَيَّ، وَأَصْلِحْ دِينِي وَدُنْيَايَ وَآخِرَتِي. يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.",
    "explanationEs": "¡Oh Allah! Oh Aquel que tiene misericordia de mis lágrimas, oh Aquel que perdona mi tropiezo, oh mi pilar firme, oh mi Protector compasivo, oh Señor de la Antigua Casa (la Kaaba), oh Eliminador de la preocupación, oh Aliviador de la angustia, oh Emisor de la lluvia, oh Aquel que responde a la súplica de los necesitados, oh Clemente y Misericordioso de este mundo y del Más Allá, oh Quitador de todo mal y aflicción, oh Conocedor de todo secreto, oh el Más Misericordioso de los misericordiosos. ¡Oh Allah! Tú conoces mi secreto y mi manifestación, así que acepta mi disculpa; conoces mi necesidad, así que concédeme mi petición; y conoces lo que alojo en mi alma, así que perdona mis pecados. Concédeme un corazón sano y una intención sincera, y ayúdame a recordarte, agradecerte y obedecerte. Hazme misericordioso con Tus siervos, paciente ante las pruebas y agradecido por Tus favores. Perdóname, perdona a mis padres y corrige mi religión, mi vida y mi otra vida. ¡Oh Poseedor de la Majestad y la Generosidad!",
    "latin": "Allāhumma yā rāḥima ʿabratī, yā muqīla ʿathratī, yā rukniyal-wathīq, wa yā mawlāyal-mushfiq, wa yā Rabbal-baytil-ʿatīq, yā fārijal-hamm, wa kāshifal-ghamm, wa yā munzilal-qaṭr, wa yā mujība daʿwatil-muḍṭarrīn, yā Raḥmānad-dunyā wal-ākhirati wa Raḥīmahumā, yā kāshifa kulli ḍurrin wa baliyyah, wa yā ʿālima kulli khafiyyah, yā Arḥamar-rāḥimīn. Allāhumma innaka taʿlamu sirrī wa ʿalāniyatī, faqbal maʿdhiratī, wa taʿlamu ḥājatī fa-aʿṭinī suʾlī, wa taʿlamu mā fī nafsī faghfir lī dhunūbī. Warzuqnī qalban salīman wa niyyatan khāliṣah, wa aʿinnī ʿalā dhikrika wa shukrika wa ṭāʿatik. Wajʿalnī raḥīman bi-ʿibādik, ṣābiran ʿinda al-balāʾ, shākiran ʿinda an-niʿmāʾ, waghfir lī wa li-wālidayya, wa aṣliḥ dīnī wa dunyāya wa ākhiratī. Yā Dhal-Jalāli wal-Ikrām.",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_frustrated",
  "titleAr": "أشعر بالإحباط",
  "titleEs": "Me siento frustrado",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿يَٰبَنِيَّ ٱذۡهَبُواْ فَتَحَسَّسُواْ مِن يُوسُفَ وَأَخِيهِ وَلَا تَاْيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِۖ إِنَّهُۥ لَا يَاْيۡـَٔسُ مِن رَّوۡحِ ٱللَّهِ إِلَّا ٱلۡقَوۡمُ ٱلۡكَٰفِرُونَ ٨٧﴾",
    "explanationEs": "¡Hijos míos! Vuelvan [a Egipto], averigüen sobre José y su hermano, y no desesperen de la bondad de Dios, pues no desesperan de la bondad de Dios sino los incrédulos”.",
    "note": "يوسف ٨٧",
    "noteEs": "Corán 12:87",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ إِنَّهُۥ هُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ ٥٣﴾",
    "explanationEs": "Di: “¡Oh, siervos míos que están sumidos en el pecado [perjudicándose a sí mismos]! No desesperen de la misericordia de Dios. Dios tiene poder para perdonar todos los pecados. Él es el Perdonador, el Misericordioso”.",
    "note": "الزمر ٥٣",
    "noteEs": "Corán 39:53",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "يُسْتَجَابُ لِأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي",
    "explanationEs": "«A cualquiera de vosotros se le responde mientras no se impaciente diciendo: “He suplicado y no se me ha respondido”».",
    "note": "البخاري ٦٣٤٠",
    "noteEs": "Bujari 6340",
    "noteBefore": "لَا تَيْأَسْ مِنَ الدُّعَاءِ:",
    "noteBeforeEs": "No te desesperes de suplicar:",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ",
    "explanationEs": "«Esfuérzate en lo que te beneficia, pide ayuda a Dios y no te rindas. Si algo te sucede, no digas “si hubiera hecho tal cosa…”, sino di: “Es el decreto de Dios y Él hace lo que quiere”».",
    "note": "مسلم ٢٦٦٤",
    "noteEs": "Muslim 2664",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    "explanationEs": "«No hay fuerza ni poder sino en Dios».",
    "note": "البخاري ٦٣٨٤",
    "noteEs": "Bujari 6384",
    "noCounter": true,
    "latin": "Lā ḥawla wa lā quwwata illā billāh."
   },
   {
    "itemNumber": 6,
    "text": "اللَّهُمَّ لَكَ الْحَمْدُ كُلُّهُ، اللَّهُمَّ لَا قَابِضَ لِمَا بَسَطْتَ، وَلَا بَاسِطَ لِمَا قَبَضْتَ، وَلَا هَادِيَ لِمَا أَضْلَلْتَ، وَلَا مُضِلَّ لِمَنْ هَدَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُقَرِّبَ لِمَا بَاعَدْتَ، وَلَا مُبَاعِدَ لِمَا قَرَّبْتَ.\nاللَّهُمَّ ابْسُطْ عَلَيْنَا مِنْ بَرَكَاتِكَ وَرَحْمَتِكَ وَفَضْلِكَ وَرِزْقِكَ.\nاللَّهُمَّ إِنِّي أَسْأَلُكَ النَّعِيمَ الْمُقِيمَ الَّذِي لَا يَحُولُ وَلَا يَزُولُ.\nاللَّهُمَّ إِنِّي أَسْأَلُكَ النَّعِيمَ يَوْمَ الْعَيْلَةِ، وَالْأَمْنَ يَوْمَ الْخَوْفِ.\nاللَّهُمَّ إِنِّي عَائِذٌ بِكَ مِنْ شَرِّ مَا أَعْطَيْتَنَا، وَشَرِّ مَا مَنَعْتَ.\nاللَّهُمَّ حَبِّبْ إِلَيْنَا الْإِيمَانَ، وَزَيِّنْهُ فِي قُلُوبِنَا، وَكَرِّهْ إِلَيْنَا الْكُفْرَ وَالْفُسُوقَ وَالْعِصْيَانَ، وَاجْعَلْنَا مِنَ الرَّاشِدِينَ.\nاللَّهُمَّ تَوَفَّنَا مُسْلِمِينَ، وَأَحْيِنَا مُسْلِمِينَ، وَأَلْحِقْنَا بِالصَّالِحِينَ، غَيْرَ خَزَايَا وَلَا مَفْتُونِينَ.\nاللَّهُمَّ قَاتِلِ الْكَفَرَةَ الَّذِينَ يُكَذِّبُونَ رُسُلَكَ، وَيَصُدُّونَ عَنْ سَبِيلِكَ، وَاجْعَلْ عَلَيْهِمْ رِجْزَكَ وَعَذَابَكَ.\nاللَّهُمَّ قَاتِلِ الْكَفَرَةَ الَّذِينَ أُوتُوا الْكِتَابَ، إِلَهَ الْحَقِّ.",
    "explanationEs": "¡Oh, Allah! Tuya es toda alabanza.\n\n¡Oh, Allah! Nadie puede retener aquello que Tú has concedido, ni conceder aquello que Tú has retenido. Nadie puede guiar a quien Tú has extraviado, ni extraviar a quien Tú has guiado. Nadie puede dar aquello que Tú has negado, ni impedir aquello que Tú has concedido. Nadie puede acercar aquello que Tú has alejado, ni alejar aquello que Tú has acercado.\n\n¡Oh, Allah! Derrama sobre nosotros Tus bendiciones, Tu misericordia, Tu favor y Tu provisión.\n\n¡Oh, Allah! Te pido la dicha permanente, que nunca cambia ni desaparece.\n\n¡Oh, Allah! Te pido bienestar en tiempos de necesidad y seguridad en tiempos de temor.\n\n¡Oh, Allah! Me refugio en Ti del mal de aquello que nos has concedido y del mal de aquello que nos has negado.\n\n¡Oh, Allah! Haz que amemos la fe y embellece nuestros corazones con ella. Haz que detestemos la incredulidad, la perversidad y la desobediencia, y cuéntanos entre los bien encaminados.\n\n¡Oh, Allah! Haz que muramos siendo musulmanes, concédenos vivir como musulmanes y reúnenos con los justos, sin deshonra ni tribulación.\n\n¡Oh, Allah! Combate a los incrédulos que desmienten a Tus mensajeros y apartan a la gente de Tu camino. Haz que caigan sobre ellos Tu castigo y Tu tormento.\n\n¡Oh, Allah! Combate a los incrédulos de entre quienes recibieron el Libro. ¡Oh, Allah, Dios de la Verdad!",
    "latin": "Allāhumma laka-l-ḥamdu kulluhū. Allāhumma lā qābiḍa limā basaṭta, wa-lā bāsiṭa limā qabaḍta, wa-lā hādiya limā aḍlalta, wa-lā muḍilla liman hadayta, wa-lā muʿṭiya limā manaʿta, wa-lā māniʿa limā aʿṭayta, wa-lā muqarriba limā bāʿadta, wa-lā mubāʿida limā qarrabta.\n\nAllāhumma-bsuṭ ʿalaynā min barakātika wa-raḥmatika wa-faḍlika wa-rizqika.\n\nAllāhumma innī asʾaluka-n-naʿīma-l-muqīma alladhī lā yaḥūlu wa-lā yazūl.\n\nAllāhumma innī asʾaluka-n-naʿīma yawma-l-ʿaylati, wa-l-amna yawma-l-khawfi.\n\nAllāhumma innī ʿāʾidhu bika min sharri mā aʿṭaytanā, wa-sharri mā manaʿta.\n\nAllāhumma ḥabbib ilaynā-l-īmāna, wa-zayyinhu fī qulūbinā, wa-karrih ilaynā-l-kufra wa-l-fusūqa wa-l-ʿiṣyāna, wa-jʿalnā mina-r-rāshidīn.\n\nAllāhumma tawaffanā muslimīn, wa-aḥyinā muslimīn, wa-alḥiqnā biṣ-ṣāliḥīn, ghayra khazāyā wa-lā maftūnīn.\n\nAllāhumma qātili-l-kafarata alladhīna yukadhdhibūna rusulaka, wa-yaṣuddūna ʿan sabīlika, wa-jʿal ʿalayhim rijzaka wa-ʿadhābaka.\n\nAllāhumma qātili-l-kafarata alladhīna ūtū-l-kitāba, ilāha-l-ḥaqq.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أحمد · صحيح",
    "noteEs": "Ahmad · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "يَا رَبِّ، إِذَا انْسَدَّتْ كُلُّ الْأَبْوَابِ فِي وَجْهِي، افْتَحْ لِي بَابَ رَحْمَتِكَ، وَإِذَا عَجَزْتُ عَنْ إِيجَادِ الْحَلِّ، فَدَبِّرْ لِي أَمْرِي فَأَنْتَ خَيْرُ الْمُدَبِّرِينَ.",
    "explanationEs": "¡Señor mío! Cuando todas las puertas se cierren ante mí, ábreme la puerta de Tu misericordia. Y cuando sea incapaz de encontrar una solución, ocúpate de mis asuntos, pues Tú eres el mejor de los que disponen y organizan.",
    "latin": "Yā Rabbī, idhā insaddat kullul-abwābi fī wajhī, iftaḥ lī bāba raḥmatik, wa idhā ʿajaztu ʿan ījādil-ḥall, fadabbir lī amrī fa-anta khayrul-mudabbirīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "يَا رَبِّ، لَا أُرِيدُ إِلَّا فَرَجًا يُطَمْئِنُ قَلْبِي، وَخَيْرًا يُنْسِينِي مَرَارَةَ مَا مَضَى، وَعِوَضًا جَمِيلًا مِنْكَ.",
    "explanationEs": "¡Señor mío! No deseo más que un alivio que tranquilice mi corazón, un bien que me haga olvidar la amargura del pasado y una hermosa compensación procedente de Ti.",
    "latin": "Yā Rabbī, lā urīdu illā farajan yuṭamʾinu qalbī, wa khayran yunsīnī marārata mā maḍā, wa ʿiwaḍan jamīlan mink.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "يَا رَبِّ، إِنْ لَمْ يَتَغَيَّرْ حَالِي الْيَوْمَ، فَلَا تَدَعْ قَلْبِي يَيْأَسُ مِنْ فَضْلِكَ، وَإِنْ تَأَخَّرَ مَا أَرْجُوهُ، فَلَا تَجْعَلْنِي أُسِيءُ الظَّنَّ بِكَ. ارْزُقْنِي يَقِينًا بِأَنَّكَ تَسْمَعُنِي، وَتَعْلَمُ حَالِي، وَأَنَّ رَحْمَتَكَ وَاسِعَةٌ. يَا رَبِّ، إِنَّ نَبِيَّكَ ﷺ أَخْبَرَنَا أَنَّكَ تَسْتَجِيبُ لِلْعَبْدِ مَا لَمْ يَسْتَعْجِلْ، فَلَا تَجْعَلْنِي مِنَ الْمُسْتَعْجِلِينَ الَّذِينَ يَقُولُونَ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي. وَاجْعَلْ قَلْبِي مُوقِنًا أَنَّ دُعَائِي لَا يَضِيعُ عِنْدَكَ، فَإِمَّا أَنْ تُعَجِّلَهُ لِي، وَإِمَّا أَنْ تَدَّخِرَهُ لِي فِي الْآخِرَةِ، وَإِمَّا أَنْ تَصْرِفَ عَنِّي مِنَ السُّوءِ مِثْلَهُ. فَارْزُقْنِي الصَّبْرَ عَلَى انْتِظَارِ فَرَجِكَ، وَالْإِلْحَاحَ فِي سُؤَالِكَ، وَالطُّمَأْنِينَةَ إِلَى وَعْدِكَ. يَا سَمِيعَ الدُّعَاءِ. وَلَا تَرُدَّنِي خَائِبًا، وَلَا تَجْعَلْنِي مِنْ رَحْمَتِكَ مَحْرُومًا، فَإِنَّكَ قَرِيبٌ مُجِيبٌ.",
    "explanationEs": "¡Oh Señor! Si mi situación no cambia hoy, no dejes que mi corazón desespere de Tu gracia; y si lo que espero se retrasa, no hagas que piense mal de Ti. Concédeme la certeza de que me escuchas, conoces mi estado y de que Tu misericordia es inmensa. Señor, Tu Profeta ﷺ nos informó de que respondes al siervo mientras no se impaciente; no me hagas, pues, de los impacientes que dicen: «He suplicado y no se me ha respondido». Haz que mi corazón tenga la certeza de que mi súplica no se pierde ante Ti: o me la concedes pronto, o me la guardas para la Otra Vida, o apartas de mí un mal equivalente. Concédeme paciencia mientras espero Tu alivio, insistencia al pedirte y serenidad ante Tu promesa. ¡Oh Tú que oyes la súplica! No me rechaces decepcionado ni me prives de Tu misericordia, pues Tú estás cerca y respondes.",
    "latin": "Yā Rabbi, in lam yataghayyar ḥāliyal-yawm, fa-lā tadaʿ qalbī yayʾasu min faḍlik, wa in taʾakhkhara mā arjūh, fa-lā tajʿalnī usīʾuẓ-ẓanna bik. Arzuqnī yaqīnan bi-annaka tasmaʿunī, wa taʿlamu ḥālī, wa anna raḥmataka wāsiʿah. Yā Rabb, inna nabiyyaka ṣallā Allāhu ʿalayhi wa sallam akhbaranā annaka tastajību lil-ʿabdi mā lam yastaʿjil, fa-lā tajʿalnī mina al-mustaʿjilīna alladhīna yaqūlūn: daʿawtu fa-lam yustajab lī. Wajʿal qalbī mūqinan anna duʿāʾī lā yaḍīʿu ʿindak: fa-immā an tuʿajjilahu lī, wa immā an taddakhirahu lī fī al-ākhirah, wa immā an taṣrifa ʿannī mina as-sūʾi mithlah. Fa-rzuqnī aṣ-ṣabra ʿalā intiẓāri farajik, wal-ilḥāḥa fī suʾālik, waṭ-ṭumaʾnīnata ilā waʿdik. Yā Samīʿa ad-duʿāʾ. Wa lā taruddanī khāʾibā, wa lā tajʿalnī min raḥmatika maḥrūmā, fa-innaka Qarībun Mujīb.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "إِلَهِي، إِذَا دَعَوْتُكَ فَلَا تَحْجُبْ عَنِّي إِجَابَتَكَ، وَإِذَا رَجَوْتُكَ فَلَا تَقْطَعْ عَنِّي رَحْمَتَكَ، فَإِنِّي عَبْدٌ ضَعِيفٌ لَا يَسْتَغْنِي عَنْ لُطْفِكَ طَرْفَةَ عَيْنٍ. يَا رَبِّ، لَا تَجْعَلْ مُصِيبَتِي فِي دِينِي، وَلَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّي، وَاجْعَلِ الْآخِرَةَ نُورَ قَلْبِي وَغَايَةَ رَجَائِي. إِنْ أَخْطَأْتُ فَافْتَحْ لِي بَابَ التَّوْبَةِ، وَإِنْ أَحْسَنْتُ فَاحْفَظْ عَلَيَّ نِعْمَةَ الْإِخْلَاصِ، وَإِنِ ابْتُلِيتُ فَارْزُقْنِي صَبْرًا لَا يُفْسِدُهُ الْجَزَعُ. اللَّهُمَّ أَصْلِحْ مَا بَيْنِي وَبَيْنَ أَهْلِي، وَاجْعَلْ بَيْتَنَا مَوْطِنًا لِلْمَوَدَّةِ وَالسَّكِينَةِ، وَاحْفَظْ مَنْ أُحِبُّ مِنَ الْفِتَنِ وَالْأَذَى. اغْفِرْ لِوَالِدَيَّ وَلِمَنْ عَلَّمَنِي خَيْرًا، وَارْحَمْ مَنْ سَبَقَنَا إِلَيْكَ، وَاشْفِ مَرْضَانَا، وَفَرِّجْ هَمَّ الْمَكْرُوبِينَ. لَا تَجْعَلْنِي أَحْقِرُ أَحَدًا مِنْ خَلْقِكَ، وَذَكِّرْنِي بِعُيُوبِي قَبْلَ أَنْ أَنْشَغِلَ بِعُيُوبِ النَّاسِ. وَاجْعَلْنِي مِفْتَاحًا لِلْخَيْرِ، مُغْلَاقًا لِلشَّرِّ، أُحِبُّ لِلنَّاسِ مَا أُحِبُّ لِنَفْسِي. يَا رَبِّ، تَقَبَّلْ دُعَائِي، وَاغْفِرْ تَقْصِيرِي، وَاجْعَلْ خَاتِمَتِي عَلَى الْإِيمَانِ وَالرِّضَا.",
    "explanationEs": "¡Oh Dios mío! Cuando Te invoque, no me prives de Tu respuesta; cuando deposite en Ti mi esperanza, no apartes de mí Tu misericordia. Soy un siervo débil que no puede prescindir de Tu cuidado ni por un instante. Señor, no permitas que mi desgracia afecte a mi fe ni que este mundo sea mi preocupación más grande; haz que la otra vida sea la luz de mi corazón y el horizonte de mi esperanza. Si me equivoco, ábreme la puerta del arrepentimiento; si obro bien, conserva en mí la sinceridad; y si soy probado, concédeme una paciencia que la desesperación no destruya. ¡Oh Allah! Mejora la relación entre mi familia y yo, haz de nuestro hogar un lugar de afecto y tranquilidad y protege a mis seres queridos de las tentaciones y del daño. Perdona a mis padres y a quienes me enseñaron el bien; ten misericordia de quienes nos precedieron, cura a nuestros enfermos y alivia a quienes sufren. No permitas que desprecie a ninguna de Tus criaturas y recuérdame mis propios defectos antes de ocuparme de los ajenos. Hazme una llave para el bien y un cerrojo para el mal, y ayúdame a desear para los demás lo que deseo para mí. Acepta mi súplica, perdona mis faltas y concede que mi final sea con fe y satisfacción.",
    "latin": "Ilāhī, idhā daʿawtuka fa-lā taḥjub ʿannī ijābatak, wa idhā rajawtuka fa-lā taqṭaʿ ʿannī raḥmatak, fa-innī ʿabdun ḍaʿīfun lā yastaghnī ʿan luṭfika ṭarfata ʿayn. Yā Rabbi, lā tajʿal muṣībatī fī dīnī, wa lā tajʿal al-dunyā akbara hammī, wajʿal al-ākhirata nūra qalbī wa ghāyata rajāʾī. In akhṭaʾtu faftaḥ lī bāba al-tawbah, wa in aḥsantu faḥfaẓ ʿalayya niʿmata al-ikhlāṣ, wa in ubtulītu farzuqnī ṣabran lā yufsiduhu al-jazaʿ. Allāhumma aṣliḥ mā baynī wa bayna ahlī, wajʿal baytanā mawṭinan lil-mawaddati wa al-sakīnah, waḥfaẓ man uḥibbu mina al-fitani wa al-adhā. Ighfir li-wālidayya wa liman ʿallamanī khayrā, warḥam man sabaqanā ilayk, washfi marḍānā, wa farrij hamma al-makrūbīn. Lā tajʿalnī aḥqiru aḥadan min khalqik, wa dhakkirnī bi-ʿuyūbī qabla an anshaghila bi-ʿuyūbi al-nās. Wajʿalnī miftāḥan lil-khayr, mughlāqan lil-sharr, uḥibbu lil-nāsi mā uḥibbu li-nafsī. Yā Rabbi, taqabbal duʿāʾī, waghfir taqṣīrī, wajʿal khātimatī ʿalā al-īmāni wa al-riḍā.",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_patience",
  "titleAr": "أحتاج إلى الصبر والقوة",
  "titleEs": "Necesito paciencia y fortaleza",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱسۡتَعِينُواْ بِٱلصَّبۡرِ وَٱلصَّلَوٰةِۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ ١٥٣﴾",
    "explanationEs": "¡Oh, creyentes! Busquen ayuda en la paciencia y la oración; que Dios está con los pacientes.",
    "note": "البقرة ١٥٣",
    "noteEs": "Corán 2:153",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ يَٰعِبَادِ ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ رَبَّكُمۡۚ لِلَّذِينَ أَحۡسَنُواْ فِي هَٰذِهِ ٱلدُّنۡيَا حَسَنَةٞۗ وَأَرۡضُ ٱللَّهِ وَٰسِعَةٌۗ إِنَّمَا يُوَفَّى ٱلصَّٰبِرُونَ أَجۡرَهُم بِغَيۡرِ حِسَابٖ ١٠﴾",
    "explanationEs": "Diles: “¡Oh, siervos creyentes! Tengan temor de su Señor, y sepan que quienes obren bien en este mundo recibirán una bella recompensa, y que la Tierra de Dios es amplia. La recompensa para quienes sean pacientes y perseverantes no tendrá límite”.",
    "note": "الزمر ١٠",
    "noteEs": "Corán 39:10",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ",
    "explanationEs": "«¡Qué admirable es el asunto del creyente! Todo es bien para él, y eso solo es para el creyente: si le llega algo agradable agradece y es bien para él; si le llega algo dañino tiene paciencia y es bien para él».",
    "note": "مسلم ٢٩٩٩",
    "noteEs": "Muslim 2999",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "وَمَنْ يَتَصَبَّرْ يُصَبِّرْهُ اللَّهُ، وَمَا أُعْطِيَ أَحَدٌ عَطَاءً خَيْرًا وَأَوْسَعَ مِنَ الصَّبْرِ",
    "explanationEs": "«Quien se esfuerce en ser paciente, Dios lo hará paciente; y a nadie se le ha dado un don mejor ni más amplio que la paciencia».",
    "note": "البخاري ١٤٦٩",
    "noteEs": "Bujari 1469",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ",
    "explanationEs": "«No le alcanza al musulmán fatiga, enfermedad, preocupación, tristeza, daño ni aflicción, ni siquiera una espina que le pinche, sin que Dios le borre con ello parte de sus faltas».",
    "note": "البخاري ٥٦٤١",
    "noteEs": "Bujari 5641",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الْأُولَى",
    "explanationEs": "«La verdadera paciencia es la del primer golpe».",
    "note": "البخاري ١٢٨٣",
    "noteEs": "Bujari 1283",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ ارْزُقْنِي الرِّضَا بِقَدَرِكَ، وَالصَّبْرَ عَلَى مَا تَقْضِيهِ، وَحُسْنَ الظَّنِّ بِكَ. اللَّهُمَّ إِذَا فَاتَنِي مَا أُحِبُّ فَلَا تَجْعَلْنِي أَسْخَطُ، وَإِذَا أَصَابَنِي مَا أَكْرَهُ فَأَعِنِّي عَلَى الصَّبْرِ وَالِاحْتِسَابِ. عَلِّمْنِي أَنْ أَعْمَلَ بِمَا أَسْتَطِيعُ، وَأَنْ أُسَلِّمَ لَكَ مَا لَا أَمْلِكُ تَغْيِيرَهُ. وَاجْعَلْنِي شَاكِرًا فِي الرَّخَاءِ وَصَابِرًا فِي الْبَلَاءِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ الرِّضَا بَعْدَ الْقَضَاءِ، وَبَرْدَ الْعَيْشِ بَعْدَ الْمَوْتِ، وَلَذَّةَ النَّظَرِ إِلَى وَجْهِكَ، وَالشَّوْقَ إِلَى لِقَائِكَ، فِي غَيْرِ ضَرَّاءَ مُضِرَّةٍ وَلَا فِتْنَةٍ مُضِلَّةٍ. وَإِذَا أَصَابَتْنِي مُصِيبَةٌ فَأَلْهِمْنِي أَنْ أَقُولَ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا. فَإِنَّكَ لَا تَقْضِي لِعَبْدِكَ الْمُؤْمِنِ قَضَاءً إِلَّا كَانَ خَيْرًا لَهُ.",
    "explanationEs": "¡Oh Allah! Concédeme aceptar Tu decreto, tener paciencia ante lo que dispones y mantener una buena opinión de Ti. Cuando pierda aquello que amo, no permitas que me rebele contra Tu decreto; y cuando me alcance algo que me desagrada, ayúdame a tener paciencia y buscar Tu recompensa. Enséñame a actuar según mis posibilidades y a encomendarte aquello que no puedo cambiar. Hazme agradecido en la prosperidad y paciente en las pruebas. Oh Allah, Te pido la aceptación después del decreto, la frescura de la vida después de la muerte, el deleite de contemplar Tu Rostro y el anhelo de encontrarte, sin una adversidad dañina ni una prueba que extravíe. Y cuando me alcance una desgracia, inspírame a decir: «Ciertamente somos de Allah y a Él hemos de volver. Oh Allah, recompénsame en mi desgracia y dame a cambio algo mejor que lo perdido». Pues no decretas nada para Tu siervo creyente sin que sea un bien para él.",
    "latin": "Allāhumma urzuqnī ar-riḍā bi-qadarika, waṣ-ṣabra ʿalā mā taqḍīhi, wa-ḥusna aẓ-ẓanni bik. Allāhumma idhā fātanī mā uḥibbu fa-lā tajʿalnī askhaṭ, wa-idhā aṣābanī mā akrahu fa-aʿinnī ʿalā aṣ-ṣabri wal-iḥtisāb. ʿAllimnī an aʿmala bimā astaṭīʿu, wa-an usallima laka mā lā amliku taghyīrah. Wajʿalnī shākiran fī ar-rakhāʾi wa-ṣābiran fī al-balāʾ. Allāhumma innī asʾaluka ar-riḍā baʿda al-qaḍāʾ, wa barda al-ʿayshi baʿda al-mawt, wa ladhdhata an-naẓari ilā wajhik, wash-shawqa ilā liqāʾik, fī ghayri ḍarrāʾa muḍirrah wa lā fitnatin muḍillah. Wa idhā aṣābatnī muṣībatun fa-alhimnī an aqūl: innā lillāhi wa innā ilayhi rājiʿūn, Allāhumma ʾjurnī fī muṣībatī, wa akhlif lī khayran minhā. Fa-innaka lā taqḍī li-ʿabdika al-muʾmini qaḍāʾan illā kāna khayran lah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي قُوَّةً دُونَ غُرُورٍ، وَصَبْرًا دُونَ يَأْسٍ، وَرَجَاءً دُونَ غَفْلَةٍ، وَطُمَأْنِينَةً تُعِينُنِي عَلَى مُوَاجَهَةِ الْخَوْفِ. أَعِنِّي عَلَى الْأَخْذِ بِأَسْبَابِ الْعَافِيَةِ، وَعَلَى طَلَبِ الْمَشُورَةِ النَّافِعَةِ، وَعَلَى الْتِزَامِ مَا يَنْفَعُنِي بِإِذْنِكَ. وَاجْعَلْنِي أُحْسِنُ الظَّنَّ بِكَ وَأُحْسِنُ التَّدْبِيرَ لِنَفْسِي، فَلَا أُهْمِلُ الْعِلَاجَ وَلَا أَتَّكِلُ عَلَيْهِ وَحْدَهُ، وَأَتَوَكَّلُ عَلَيْكَ وَأَنَا آخِذٌ بِالْأَسْبَابِ. وَارْزُقْنِي الِانْضِبَاطَ فِي مَوَاعِيدِي وَدَوَائِي وَغِذَائِي وَنَوْمِي، وَالِاعْتِدَالَ فِيمَا آكُلُ وَأَشْرَبُ، وَالْبُعْدَ عَمَّا يَضُرُّنِي مِنَ الْعَادَاتِ. وَلَا تَجْعَلْ خَوْفِي مِنَ الْمَرَضِ يَسْرِقُ مِنِّي طُمَأْنِينَةَ الْقَلْبِ، وَلَا تَجْعَلْ شُغْلِي بِجَسَدِي يُنْسِينِي رُوحِي وَدِينِي وَصَلَاتِي. وَاجْعَلْ لِي مِنْ كُلِّ ضَعْفٍ قُوَّةً بِكَ، فَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِكَ. اللَّهُمَّ لَا تَجْعَلْنِي أُقَارِنُ مَرَضِي بِصِحَّةِ غَيْرِي فَأَسْخَطَ عَلَى قَضَائِكَ، بَلِ اجْعَلْنِي أَنْظُرُ إِلَى مَنْ هُوَ أَشَدُّ بَلَاءً مِنِّي فَأَشْكُرَ نِعَمَكَ الَّتِي لَا تُحْصَى. وَاجْعَلْ لِي مِنَ الْأَهْلِ وَالْأَصْدِقَاءِ مَنْ يُعِينُنِي وَيُخَفِّفُ عَنِّي، وَارْزُقْنِي أَنْ أَطْلُبَ الْعَوْنَ دُونَ حَرَجٍ، وَأَنْ أَقْبَلَهُ دُونَ مِنَّةٍ.",
    "explanationEs": "¡Oh Allah! Concédeme fuerza sin orgullo, paciencia sin desesperación, esperanza sin negligencia y una tranquilidad que me ayude a enfrentar el temor. Ayúdame a adoptar los medios para el bienestar, a buscar consejos útiles y a apegarme a lo que me beneficia con Tu permiso. Haz que piense bien de Ti y administre bien mi cuidado: que no descuide el tratamiento ni me apoye solo en él, sino que confíe en Ti mientras uso los medios. Concédeme disciplina en mis citas, mi medicación, mi alimentación y mi sueño, moderación en lo que como y bebo, y alejamiento de los hábitos que me dañan. Que mi miedo a la enfermedad no me robe la tranquilidad del corazón, y que la atención a mi cuerpo no me haga olvidar mi espíritu, mi religión y mi oración. Haz que de toda debilidad nazca en mí una fuerza que viene de Ti; no hay poder ni fuerza sino en Ti. ¡Oh Allah! No me hagas comparar mi enfermedad con la salud de otros hasta disgustarme con Tu decreto; haz más bien que mire a quien sufre una prueba mayor que la mía y así agradezca Tus bendiciones innumerables. Pon a mi lado familiares y amigos que me ayuden y me alivien, y concédeme pedir ayuda sin vergüenza y aceptarla sin sentirme en deuda.",
    "latin": "Allāhumma arzuqnī quwwatan dūna ghurūr, wa ṣabran dūna yaʾs, wa rajāʾan dūna ghaflah, wa ṭumaʾnīnatan tuʿīnunī ʿalā muwājahatil-khawf. Aʿinnī ʿalāl-akhdhi bi-asbābil-ʿāfiyah, wa ʿalā ṭalabil-mashūratin-nāfiʿah, wa ʿalā ltizāmi mā yanfaʿunī bi-idhnik. Wajʿalnī uḥsinuẓ-ẓanna bika wa uḥsinut-tadbīra li-nafsī, fa-lā uhmilul-ʿilāja wa lā attakilu ʿalayhi waḥdah, wa atawakkalu ʿalayka wa ana ākhidhun bil-asbāb. Warzuqniyal-inḍibāṭa fī mawāʿīdī wa dawāʾī wa ghidhāʾī wa nawmī, wal-iʿtidāla fīmā akulu wa ashrab, wal-buʿda ʿammā yaḍurrunī minal-ʿādāt. Wa lā tajʿal khawfī minal-maraḍi yasriqu minnī ṭumaʾnīnatal-qalb, wa lā tajʿal shughlī bi-jasadī yunsīnī rūḥī wa dīnī wa ṣalātī. Wajʿal lī min kulli ḍaʿfin quwwatan bik, fa-lā ḥawla wa lā quwwata illā bik. Allāhumma lā tajʿalnī uqārinu maraḍī bi-ṣiḥḥati ghayrī fa-askhaṭa ʿalā qaḍāʾik, balijʿalnī anẓuru ilā man huwa ashaddu balāʾan minnī fa-ashkura niʿamakal-latī lā tuḥṣā. Wajʿal lī minal-ahli wal-aṣdiqāʾi man yuʿīnunī wa yukhaffifu ʿannī, warzuqnī an aṭlubal-ʿawna dūna ḥaraj, wa an aqbalahu dūna minnah.",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ إِذَا نَزَلَتْ بِي شِدَّةٌ فَأَعِنِّي عَلَى مُوَاجَهَتِهَا بِالصَّبْرِ وَالْحِكْمَةِ. اللَّهُمَّ لَا تَجْعَلِ الْمِحَنَ تُضْعِفُ إِيمَانِي، وَلَا تَجْعَلِ الْخَوْفَ يَمْنَعُنِي مِنَ الْعَمَلِ الصَّالِحِ. افْتَحْ لِي أَبْوَابَ الْفَرَجِ، وَدُلَّنِي عَلَى الْأَسْبَابِ النَّافِعَةِ، وَأَعِنِّي عَلَى اسْتِعْمَالِهَا. وَاجْعَلْنِي أَذْكُرُكَ فِي الشِّدَّةِ وَالرَّخَاءِ، وَأَسْأَلُكَ الْعَوْنَ فِي كُلِّ حَالٍ. لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ. اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا، فَسَهِّلْ عَلَيَّ كُلَّ عَسِيرٍ، فَإِنَّ تَيْسِيرَ الْعَسِيرِ عَلَيْكَ يَسِيرٌ. وَفَرِّجْ عَنِّي كُلَّ كَرْبٍ، يَا قَرِيبُ يَا مُجِيبُ.",
    "explanationEs": "¡Oh Allah! Cuando me sobrevenga una dificultad, ayúdame a afrontarla con paciencia y sabiduría. No permitas que las pruebas debiliten mi fe ni que el miedo me impida realizar buenas obras. Ábreme las puertas del alivio, guíame hacia los medios beneficiosos y ayúdame a utilizarlos. Haz que Te recuerde tanto en la dificultad como en la prosperidad, y que busque Tu ayuda en toda circunstancia. No hay más dios que Allah, el Grandioso, el Clemente; no hay más dios que Allah, el Señor del Trono grandioso; no hay más dios que Allah, el Señor de los cielos, el Señor de la tierra y el Señor del Trono noble. Oh Allah, nada es fácil salvo lo que Tú haces fácil, y Tú conviertes lo difícil en fácil si así lo quieres; facilítame, pues, toda dificultad, porque facilitar lo difícil es fácil para Ti. Y alivia toda angustia que me aflija, oh Cercano, oh Quien responde.",
    "latin": "Allāhumma idhā nazalat bī shiddatun fa-aʿinnī ʿalā muwājahatihā biṣ-ṣabri wal-ḥikmah. Allāhumma lā tajʿali al-miḥana tuḍʿifu īmānī, wa-lā tajʿali al-khawfa yamnaʿunī mina al-ʿamali aṣ-ṣāliḥ. Iftaḥ lī abwāba al-faraj, wa-dullnī ʿalā al-asbābi an-nāfiʿah, wa-aʿinnī ʿalā istiʿmālihā. Wajʿalnī adhkuruka fī ash-shiddati war-rakhāʾ, wa-asʾaluka al-ʿawna fī kulli ḥāl. Lā ilāha illā Allāhu al-ʿAẓīmu al-Ḥalīm, lā ilāha illā Allāhu Rabbu al-ʿarshi al-ʿaẓīm, lā ilāha illā Allāhu Rabbu as-samāwāti wa Rabbu al-arḍi wa Rabbu al-ʿarshi al-karīm. Allāhumma lā sahla illā mā jaʿaltahu sahlā, wa Anta tajʿalu al-ḥazna idhā shiʾta sahlā; fa-sahhil ʿalayya kulla ʿasīr, fa-inna taysīra al-ʿasīri ʿalayka yasīr. Wa farrij ʿannī kulla karb, yā Qarību yā Mujīb.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "يَا رَبِّ، قَوِّنِي حِينَ أَضْعَفُ، وَطَمْئِنْ قَلْبِي حِينَ أَخَافُ، وَلَا تُحَمِّلْنِي مَا لَا طَاقَةَ لِي بِهِ، وَكُنْ مَعِي فِي كُلِّ لَحْظَةٍ.",
    "explanationEs": "¡Señor mío! Dame fuerzas cuando me debilite, tranquiliza mi corazón cuando tenga miedo, no me impongas aquello que no puedo soportar y acompáñame en cada instante.",
    "latin": "Yā Rabbī, qawwinī ḥīna aḍʿafu, wa ṭamʾin qalbī ḥīna akhāfu, wa lā tuḥammilnī mā lā ṭāqata lī bih, wa kun maʿī fī kulli laḥẓah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_seek_rizq",
  "titleAr": "أطلب الرزق وأخرج من الفقر",
  "titleEs": "Busco sustento y salir de la pobreza",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِنَّمَا تَعۡبُدُونَ مِن دُونِ ٱللَّهِ أَوۡثَٰنٗا وَتَخۡلُقُونَ إِفۡكًاۚ إِنَّ ٱلَّذِينَ تَعۡبُدُونَ مِن دُونِ ٱللَّهِ لَا يَمۡلِكُونَ لَكُمۡ رِزۡقٗا فَٱبۡتَغُواْ عِندَ ٱللَّهِ ٱلرِّزۡقَ وَٱعۡبُدُوهُ وَٱشۡكُرُواْ لَهُۥٓۖ إِلَيۡهِ تُرۡجَعُونَ ١٧﴾",
    "explanationEs": "Lo que adoran en lugar de Dios son solo ídolos que ustedes mismos crean falsamente. Lo que adoran en lugar de Dios no puede proveerles ningún sustento. Así que supliquen a Dios el sustento, adórenle solo a Él y agradézcanle. Porque es ante Él que comparecerán.",
    "note": "العنكبوت ١٧",
    "noteEs": "Corán 29:17",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَمَا مِن دَآبَّةٖ فِي ٱلۡأَرۡضِ إِلَّا عَلَى ٱللَّهِ رِزۡقُهَا وَيَعۡلَمُ مُسۡتَقَرَّهَا وَمُسۡتَوۡدَعَهَاۚ كُلّٞ فِي كِتَٰبٖ مُّبِينٖ ٦﴾",
    "explanationEs": "No existe criatura en la Tierra sin que sea Dios Quien la sustenta, Él conoce su morada y por donde transita; todo está registrado en un Libro evidente.",
    "note": "هود ٦",
    "noteEs": "Corán 11:6",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.",
    "explanationEs": "¡Oh, Allah! Te pido la guía, la piedad, la castidad y la autosuficiencia que me permita prescindir de los demás.",
    "latin": "Allāhumma innī asʾalukal-hudā wat-tuqā wal-ʿafāfa wal-ghinā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم",
    "noteEs": "Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي.",
    "explanationEs": "Oh Allah, perdóname, ten misericordia de mí, guíame, dame salud y concédeme sustento.",
    "latin": "Allāhummagh-fir lī, war-ḥamnī, wah-dinī, wa ʿāfinī, war-zuqnī.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم",
    "noteEs": "Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    "explanationEs": "«¡Oh Dios! Te pido conocimiento beneficioso, sustento bueno y obras aceptadas».",
    "note": "ابن ماجه ٩٢٥ · صحيح",
    "noteEs": "Ibn Mayah 925 · auténtico",
    "latin": "Allāhumma innī asʾaluka ʿilman nāfiʿā, wa rizqan ṭayyibā, wa ʿamalan mutaqabbalā.",
    "noteBefore": "بَعْدَ السَّلَامِ مِنْ صَلَاةِ الصُّبْحِ:",
    "noteBeforeEs": "Tras terminar la oración del alba:",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ رِزْقُهُ أَوْ يُنْسَأَ لَهُ فِي أَثَرِهِ فَلْيَصِلْ رَحِمَهُ",
    "explanationEs": "«A quien le alegre que se le ensanche el sustento y se le prolongue la vida, que mantenga los lazos de parentesco».",
    "note": "البخاري ٢٠٦٧",
    "noteEs": "Bujari 2067",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ إِنْ كَانَ رِزْقِي فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ، وَإِنْ كَانَ قَرِيبًا فَيَسِّرْهُ، وَإِنْ كَانَ قَلِيلًا فَكَثِّرْهُ، وَإِنْ كَانَ كَثِيرًا فَبَارِكْ لِي فِيهِ.",
    "explanationEs": "Oh Allah, si mi sustento está en el cielo, hazlo bajar; si está en la tierra, hazlo salir; si está lejos, acércalo; si está cerca, facilítalo; si es poco, multiplícalo; y si es mucho, bendícelo para mí.",
    "latin": "Allāhumma in kāna rizqī fis-samāʾi fa-anzilhu, wa in kāna fil-arḍi fa-akhrijhu, wa in kāna baʿīdan fa-qarribhu, wa in kāna qarīban fa-yassirhu, wa in kāna qalīlan fa-kaththirhu, wa in kāna kathīran fa-bārik lī fīh.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ ارْزُقْنَا رِزْقًا حَلَالًا طَيِّبًا مُبَارَكًا فِيهِ كَمَا تُحِبُّ وَتَرْضَى يَا رَبَّ العَالَمِينَ. حَسْبُنَا اللَّهُ سَيُؤْتِينَا اللَّهُ مِنْ فَضْلِهِ إِنَّا إِلَى اللَّهِ رَاغِبُونَ.",
    "explanationEs": "«Oh Allah, concédenos un sustento lícito, puro y bendito, tal como Amas y Te agrada, ¡Oh Señor de los mundos! Allah nos basta; Allah nos dará de Su favor, y ciertamente hacia Allah dirigimos nuestros deseos».",
    "latin": "Allāhummar-zuqnā rizqan ḥalālan ṭayyiban mubārakan fīhi kamā tuḥibbu wa tarḍā yā Rabbal-ʿālamīn. Ḥasbunallāhu sayuʾtīnallāhu min faḍlih, innā ilallāhi rāghibūn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "يَا رَزَّاقُ، يَا كَرِيمُ، يَا وَهَّابُ، يَا وَاسِعَ الْفَضْلِ وَالْعَطَاءِ، لَكَ الْحَمْدُ كُلُّهُ، وَلَكَ الْمُلْكُ كُلُّهُ، وَإِلَيْكَ يُرْجَعُ الْأَمْرُ كُلُّهُ. أَنْتَ الَّذِي خَلَقْتَنِي وَقَسَمْتَ لِي رِزْقِي بِحِكْمَتِكَ، وَأَمَرْتَنِي بِالسَّعْيِ وَالْأَخْذِ بِالْأَسْبَابِ، وَأَنَا أَعْلَمُ أَنَّ الْأَسْبَابَ لَا تَنْفَعُ وَلَا تَضُرُّ إِلَّا بِإِذْنِكَ، وَأَنَّ مَا كَتَبْتَهُ لِي سَيَأْتِينِي، وَمَا لَمْ تَكْتُبْهُ لِي لَنْ يَبْلُغَنِي. أَسْأَلُكَ يَا رَبِّ رِزْقًا حَلَالًا طَيِّبًا مُبَارَكًا، تُغْنِينِي بِهِ عَنِ الْحَرَامِ، وَتَكْفِينِي بِهِ عَنْ سُؤَالِ النَّاسِ، وَتُعِينُنِي بِهِ عَلَى طَاعَتِكَ وَالْإِحْسَانِ إِلَى خَلْقِكَ. اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ. وَاجْعَلْ قَلْبِي مُتَعَلِّقًا بِكَ وَحْدَكَ، لَا بِوَظِيفَةٍ وَلَا بِمَالٍ وَلَا بِأَحَدٍ مِنْ خَلْقِكَ، فَالْعَطَاءُ وَالْمَنْعُ كِلَاهُمَا بِإِذْنِكَ وَحِكْمَتِكَ، لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ. وَاجْعَلْنِي شَاكِرًا إِذَا أَعْطَيْتَ، صَابِرًا إِذَا ابْتَلَيْتَ، رَاضِيًا بِقَضَائِكَ فِي الْحَالَيْنِ. وَارْزُقْنِي الْعَافِيَةَ فِي بَدَنِي وَالسَّكِينَةَ فِي بَيْتِي، فَهُمَا مِنْ تَمَامِ النِّعْمَةِ. وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِكَ، وَلَكَ الشُّكْرُ عَلَى كُلِّ حَالٍ.",
    "explanationEs": "¡Oh Proveedor, oh Generoso, oh Donador, oh de amplia gracia y concesión! Tuya es toda la alabanza, Tuyo es todo el dominio y a Ti retorna todo el asunto. Tú me creaste y repartiste mi sustento con Tu sabiduría; me ordenaste esforzarme y tomar los medios, y yo sé que los medios no benefician ni perjudican sino con Tu permiso, que lo que has escrito para mí llegará a mí y lo que no has escrito para mí jamás me alcanzará. Te pido, Señor mío, un sustento lícito, puro y bendecido, con el que me libres de lo prohibido, me baste para no pedir a la gente y me ayude en Tu obediencia y en la benevolencia hacia Tus criaturas. ¡Oh Allah! Que me baste lo que Tú has hecho lícito frente a lo que has prohibido, y enriquéceme con Tu favor para prescindir de todo fuera de Ti. Haz que mi corazón dependa solo de Ti, y no de un empleo, de un bien ni de ninguna de Tus criaturas, pues tanto la concesión como la privación son con Tu permiso y Tu sabiduría: nadie impide lo que Tú concedes y nadie concede lo que Tú impides. Hazme agradecido cuando das, paciente cuando pruebas y complacido con Tu decreto en ambos casos. Concédeme bienestar en mi cuerpo y serenidad en mi hogar, que son parte del cumplimiento de la bendición. No hay fuerza ni poder sino en Ti, y Tuyo es el agradecimiento en toda circunstancia.",
    "latin": "Yā Razzāqu, yā Karīmu, yā Wahhābu, yā wāsiʿal-faḍli wal-ʿaṭāʾ, lakal-ḥamdu kulluh, wa lakal-mulku kulluh, wa ilayka yurjaʿul-amru kulluh. Anta alladhī khalaqtanī wa qasamta lī rizqī bi-ḥikmatik, wa amartanī bis-saʿyi wal-akhdhi bil-asbāb, wa ana aʿlamu annal-asbāba lā tanfaʿu wa lā taḍurru illā bi-idhnik, wa anna mā katabtahu lī sa-yaʾtīnī, wa mā lam taktubhu lī lan yablughanī. Asʾaluka yā Rabbi rizqan ḥalālan ṭayyiban mubārakā, tughnīnī bihi ʿanil-ḥarām, wa takfīnī bihi ʿan suʾālin-nās, wa tuʿīnunī bihi ʿalā ṭāʿatika wal-iḥsāni ilā khalqik. Allāhumma-kfinī bi-ḥalālika ʿan ḥarāmik, wa aghninī bi-faḍlika ʿamman siwāk. Wajʿal qalbī mutaʿalliqan bika waḥdak, lā bi-waẓīfatin wa lā bi-mālin wa lā bi-aḥadin min khalqik, fal-ʿaṭāʾu wal-manʿu kilāhumā bi-idhnika wa ḥikmatik, lā māniʿa limā aʿṭayta wa lā muʿṭiya limā manaʿta. Wajʿalnī shākiran idhā aʿṭayta, ṣābiran idhā ibtalayta, rāḍiyan bi-qaḍāʾika fīl-ḥālayn. Warzuqnīl-ʿāfiyata fī badanī was-sakīnata fī baytī, fa-humā min tamāmin-niʿmah. Wa lā ḥawla wa lā quwwata illā bik, wa lakash-shukru ʿalā kulli ḥāl.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "يَا رَبِّ، يَا فَتَّاحُ يَا عَلِيمُ، افْتَحْ لِي أَبْوَابَ الْخَيْرِ مِنْ حَيْثُ أَحْتَسِبُ وَمِنْ حَيْثُ لَا أَحْتَسِبُ، فَإِنَّكَ إِذَا فَتَحْتَ بَابًا فَلَا مُغْلِقَ لَهُ، وَإِذَا أَغْلَقْتَ بَابًا فَلَا فَاتِحَ لَهُ. وَبَارِكْ لِي فِيمَا رَزَقْتَنِي مِنْ مَالٍ وَوَقْتٍ وَصِحَّةٍ وَعِلْمٍ، وَعَلِّمْنِي حُسْنَ التَّدْبِيرِ، فَلَا أُنْفِقُ إِلَّا فِيمَا يُرْضِيكَ، وَلَا أَدَّخِرُ إِلَّا مَا تَحْتَاجُ إِلَيْهِ أُسْرَتِي. وَأَبْعِدْنِي عَنِ الْإِسْرَافِ وَالتَّبْذِيرِ، وَعَنِ الْبُخْلِ وَالتَّقْتِيرِ، وَاجْعَلْنِي مِنَ الَّذِينَ إِذَا أَنْفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَلِكَ قَوَامًا. وَارْزُقْنِي قَنَاعَةً تَحْفَظُ قَلْبِي مِنَ الطَّمَعِ وَالْحَسَدِ، وَهِمَّةً تَدْفَعُنِي إِلَى الْعَمَلِ وَتُبْعِدُنِي عَنِ الْكَسَلِ وَالْعَجْزِ، وَحِكْمَةً تُرْشِدُنِي إِلَى الْقَرَارِ الصَّالِحِ. وَارْزُقْنِي أَنْ أَسْأَلَكَ مِنْ فَضْلِكَ وَحْدَكَ، فَأَنْتَ الْغَنِيُّ الْكَرِيمُ الَّذِي لَا يَخِيبُ مَنْ رَجَاكَ. وَاجْعَلْ فِي كُلِّ مَا أَتَعَلَّمُهُ وَأَعْمَلُهُ نَفْعًا لِعِبَادِكَ، وَاجْعَلْنِي مِمَّنْ يَنْفَعُ النَّاسَ وَلَا يَضُرُّهُمْ. وَاغْفِرْ لِي ذُنُوبِي كُلَّهَا، دِقَّهَا وَجِلَّهَا، وَأَتْمِمْ عَلَيَّ نِعْمَتَكَ، وَلَا تَجْعَلْنِي مِنَ الْغَافِلِينَ عَنْ شُكْرِكَ، إِنَّكَ أَنْتَ الْوَهَّابُ الْكَرِيمُ.",
    "explanationEs": "¡Oh Señor, oh Abridor, oh Conocedor! Ábreme las puertas del bien de donde calculo y de donde no calculo, pues cuando Tú abres una puerta nadie la cierra, y cuando Tú cierras una puerta nadie la abre. Bendice para mí lo que me has proveído en bienes, tiempo, salud y conocimiento, y enséñame la buena administración, para que no gaste sino en lo que Te complace y no ahorre sino lo que mi familia necesita. Aléjame del exceso y del derroche, y también de la avaricia y la mezquindad, y hazme de quienes, cuando gastan, no derrochan ni escatiman, sino que mantienen un término medio. Concédeme una conformidad que proteja mi corazón de la codicia y la envidia, una determinación que me impulse al trabajo y me aleje de la pereza y la incapacidad, y una sabiduría que me guíe a la decisión correcta. Concédeme pedirte solo de Tu favor, pues Tú eres el Rico y Generoso que no defrauda a quien Te espera con esperanza. Haz que en todo lo que aprenda y haga haya beneficio para Tus siervos, y hazme de quienes benefician a la gente y no la perjudican. Perdóname todos mis pecados, los pequeños y los grandes, completa Tu bendición sobre mí y no me hagas de los descuidados en agradecerte; ciertamente, Tú eres el Donador, el Generoso.",
    "latin": "Yā Rabbi, yā Fattāḥu yā ʿAlīm, iftaḥ lī abwābal-khayri min ḥaythu aḥtasibu wa min ḥaythu lā aḥtasib, fa-innaka idhā fataḥta bāban fa-lā mughliqa lah, wa idhā aghlaqta bāban fa-lā fātiḥa lah. Wa bārik lī fīmā razaqtanī min mālin wa waqtin wa ṣiḥḥatin wa ʿilm, wa ʿallimnī ḥusnat-tadbīr, fa-lā unfiqu illā fīmā yurḍīk, wa lā addakhiru illā mā taḥtāju ilayhi usratī. Wa abʿidnī ʿanil-isrāfi wat-tabdhīr, wa ʿanil-bukhli wat-taqtīr, wajʿalnī minal-ladhīna idhā anfaqū lam yusrifū wa lam yaqturū wa kāna bayna dhālika qawāmā. Warzuqnī qanāʿatan taḥfaẓu qalbī minaṭ-ṭamaʿi wal-ḥasad, wa himmatan tadfaʿunī ilāl-ʿamal wa tubʿidunī ʿanil-kasali wal-ʿajz, wa ḥikmatan turshidunī ilāl-qarāriṣ-ṣāliḥ. Warzuqnī an asʾalaka min faḍlika waḥdak, fa-antal-Ghaniyyul-Karīmul-ladhī lā yakhību man rajāk. Wajʿal fī kulli mā ataʿallamuhu wa aʿmaluhu nafʿan li-ʿibādik, wajʿalnī mimman yanfaʿun-nāsa wa lā yaḍurruhum. Wagh-fir lī dhunūbī kullahā, diqqahā wa jillahā, wa atmim ʿalayya niʿmataka, wa lā tajʿalnī minal-ghāfilīna ʿan shukrik, innaka antal-Wahhābul-Karīm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_job",
  "titleAr": "أبحث عن عمل",
  "titleEs": "Busco trabajo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلۡأَرۡضِ وَٱبۡتَغُواْ مِن فَضۡلِ ٱللَّهِ وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ ١٠﴾",
    "explanationEs": "Cuando haya terminado la oración dispérsense por la tierra procurando el sustento de Dios, y recuerden mucho a Dios, que así alcanzarán el éxito.",
    "note": "الجمعة ١٠",
    "noteEs": "Corán 62:10",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿هُوَ ٱلَّذِي جَعَلَ لَكُمُ ٱلۡأَرۡضَ ذَلُولٗا فَٱمۡشُواْ فِي مَنَاكِبِهَا وَكُلُواْ مِن رِّزۡقِهِۦۖ وَإِلَيۡهِ ٱلنُّشُورُ ١٥﴾",
    "explanationEs": "Él es Quien les ha facilitado la vida sobre la Tierra. Recorran sus caminos y coman del sustento de Dios, que ante Él comparecerán.",
    "note": "الملك ١٥",
    "noteEs": "Corán 67:15",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    "explanationEs": "«¡Oh Dios! Te pido de Tu favor».",
    "note": "مسلم ٧١٣",
    "noteEs": "Muslim 713",
    "latin": "Allāhumma innī asʾaluka min faḍlik.",
    "noteBefore": "عِنْدَ الْخُرُوجِ مِنَ الْمَسْجِدِ لِطَلَبِ الرِّزْقِ:",
    "noteBeforeEs": "Al salir de la mezquita para ir en busca del sustento:",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا",
    "explanationEs": "«¡Oh Dios! Bendice a mi comunidad en sus madrugones».",
    "note": "الترمذي ١٢١٢ · حسن",
    "noteEs": "Tirmidhi 1212 · hasan",
    "latin": "Allāhumma bārik li-ummatī fī bukūrihā.",
    "noteBefore": "الْبُكُورُ إِلَى الْعَمَلِ مِنْ أَسْبَابِ الْبَرَكَةِ:",
    "noteBeforeEs": "Madrugar al trabajo es causa de bendición:",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ",
    "explanationEs": "«Nadie ha comido jamás un alimento mejor que el que come del trabajo de sus manos».",
    "note": "البخاري ٢٠٧٢",
    "noteEs": "Bujari 2072",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَأَنْ يَأْخُذَ أَحَدُكُمْ حَبْلَهُ فَيَحْتَطِبَ عَلَى ظَهْرِهِ خَيْرٌ لَهُ مِنْ أَنْ يَسْأَلَ أَحَدًا فَيُعْطِيَهُ أَوْ يَمْنَعَهُ",
    "explanationEs": "«Que uno tome su cuerda, cargue leña a su espalda y la venda es mejor para él que pedir a alguien, que le dé o se lo niegue».",
    "note": "البخاري ١٤٧٠",
    "noteEs": "Bujari 1470",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "يَا مُقِيلَ العَثَرَاتِ، يَا قَاضِيَ الحَاجَاتِ، اقْضِ حَاجَتِي، وَفَرِّجْ كُرْبَتِي، وَارْزُقْنِي مِنْ حَيْثُ لَا أَحْتَسِبُ.",
    "explanationEs": "Oh Quien pasa por alto los tropiezos, Oh Quien satisface las necesidades, satisface mi necesidad, alivia mi angustia y susténtame de donde no lo espero.",
    "latin": "Yā Muqīlal-ʿatharāt, yā Qāḍiyal-ḥājāt, iqḍi ḥājatī, wa farrij kurbatī, war-zuqnī min ḥaythu lā aḥtasib.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ يَا رَازِقَ السَّائِلِينَ، يَا رَاحِمَ المَسَاكِينِ، وَيَا ذَا القُوَّةِ المَتِينِ، وَيَا خَيْرَ النَّاصِرِينَ، يَا وَلِيَّ المُؤْمِنِينَ، يَا غِيَاثَ المُسْتَغِيثِينَ، إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ، اللَّهُمَّ إِنِّي أَسْأَلُكَ رِزْقًا وَاسِعًا طَيِّبًا مِنْ رِزْقِكَ.",
    "explanationEs": "«Oh Allah, Oh Proveedor de quienes Le piden, Oh Misericordioso con los necesitados, Oh Poseedor de la fuerza inquebrantable, Oh el Mejor de los socorredores, Oh Protector de los creyentes, Oh Auxiliador de quienes buscan auxilio, Solo a Ti adoramos y solo a Ti pedimos ayuda. Oh Allah, Te pido un sustento amplio y puro de Tu provisión».",
    "latin": "Allāhumma yā Rāziqas-sāʾilīn, yā Rāḥimal-masākīn, wa yā Dhal-quwwatil-matīn, wa yā Khayran-nāṣirīn, yā Waliyyal-muʾminīn, yā Ghiyāthal-mustaghīthīn, iyyāka naʿbudu wa iyyāka nastaʿīn, Allāhumma innī asʾaluka rizqan wāsiʿan ṭayyiban min rizqik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ إِنَّكَ تَعْلَمُ حَاجَتِي وَمَا أَخْفَيْتُهُ وَمَا أَعْلَنْتُهُ، وَتَعْلَمُ مَا أَثْقَلَ كَاهِلِي مِنْ مَسْؤُولِيَّاتٍ، وَمَا فِي صَدْرِي مِنْ آمَالٍ وَمَخَاوِفَ، وَمَا أَخْشَاهُ مِنْ ضِيقِ الْحَالِ وَتَقَلُّبِ الْأَيَّامِ، وَلَا يَخْفَى عَلَيْكَ مِنْ أَمْرِي شَيْءٌ. فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَلَا إِلَى أَحَدٍ مِنْ خَلْقِكَ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ. اللَّهُمَّ إِنِّي أَبْذُلُ جُهْدِي وَأَنْتَ وَلِيُّ التَّوْفِيقِ، فَلَا تَجْعَلْ سَعْيِي خَالِيًا مِنَ الْبَرَكَةِ، وَلَا عَمَلِي مَحْجُوبًا عَنِ الْقَبُولِ. وَلَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّي وَلَا مَبْلَغَ عِلْمِي، وَلَا تَجْعَلِ الْمَالَ غَايَتِي الَّتِي تُنْسِينِي حَقَّكَ وَحُقُوقَ عِبَادِكَ، وَلَا تُشْغِلْنِي بِالْكَسْبِ عَنِ الصَّلَاةِ وَذِكْرِكَ وَبِرِّ وَالِدَيَّ وَرِعَايَةِ أَهْلِي. اللَّهُمَّ ارْزُقْنِي حُسْنَ التَّوَكُّلِ عَلَيْكَ مَعَ الْأَخْذِ بِالْأَسْبَابِ، فَلَا أَتَّكِلُ عَلَى جُهْدِي وَلَا أَتْرُكُ الْعَمَلَ، وَارْزُقْنِي الصَّبْرَ عَلَى مَشَقَّةِ الطَّلَبِ وَطُولِ الِانْتِظَارِ. وَذَكِّرْنِي أَنَّ مَعَ الْعُسْرِ يُسْرًا، وَأَنَّ الْفَرَجَ مَعَ الْكَرْبِ. وَاغْفِرْ لِي مَا قَصَّرْتُ فِيهِ مِنْ حَقِّكَ، وَاقْبَلْ دُعَائِي، وَأَصْلِحْ لِي مَا بَيْنِي وَبَيْنَكَ وَمَا بَيْنِي وَبَيْنَ النَّاسِ، إِنَّكَ سَمِيعُ الدُّعَاءِ.",
    "explanationEs": "¡Oh Allah! Tú conoces mi necesidad, lo que he ocultado y lo que he manifestado; conoces lo que pesa sobre mis hombros de responsabilidades, lo que hay en mi pecho de esperanzas y temores, y lo que me inquieta de la estrechez de mi situación y los vaivenes de los días; y nada de mi asunto Te queda oculto. No me dejes a merced de mi propio ser ni el tiempo de un parpadeo, ni a merced de ninguna de Tus criaturas, y arregla para mí todos mis asuntos. ¡Oh Allah! Yo pongo todo mi esfuerzo y Tú eres el Dueño del auxilio (tawfīq); no hagas que mi esfuerzo carezca de bendición ni que mi obra quede privada de aceptación. No hagas de este mundo mi mayor preocupación ni el límite de mi conocimiento, no hagas del dinero mi meta final que me haga olvidar Tu derecho y los derechos de Tus siervos, y no me distraigas con el afán de ganar de la oración, de Tu recuerdo, del buen trato a mis padres y del cuidado de mi familia. ¡Oh Allah! Concédeme la buena confianza en Ti (tawakkul) junto con el uso de los medios, de modo que no me apoye en mi esfuerzo ni abandone el trabajo, y concédeme paciencia ante la dureza de la búsqueda y lo largo de la espera. Recuérdame que con la dificultad viene la facilidad y que el alivio acompaña a la aflicción. Perdóname lo que descuidé de Tu derecho, acepta mi súplica y arregla lo que hay entre Tú y yo y lo que hay entre la gente y yo; ciertamente, Tú escuchas la súplica.",
    "latin": "Allāhumma innaka taʿlamu ḥājatī wa mā akhfaytuhu wa mā aʿlantuh, wa taʿlamu mā athqala kāhilī min masʾūliyyāt, wa mā fī ṣadrī min āmālin wa makhāwif, wa mā akhshāhu min ḍīqil-ḥāli wa taqallubil-ayyām, wa lā yakhfā ʿalayka min amrī shayʾ. Fa-lā takilnī ilā nafsī ṭarfata ʿayn, wa lā ilā aḥadin min khalqik, wa aṣliḥ lī shaʾnī kullah. Allāhumma innī abdhulu juhdī wa anta waliyyut-tawfīq, fa-lā tajʿal saʿyī khāliyan minal-barakah, wa lā ʿamalī maḥjūban ʿanil-qabūl. Wa lā tajʿalid-dunyā akbara hammī wa lā mablagha ʿilmī, wa lā tajʿalil-māla ghāyatiyal-latī tunsīnī ḥaqqaka wa ḥuqūqa ʿibādik, wa lā tushghilnī bil-kasbi ʿanaṣ-ṣalāti wa dhikrika wa birri wālidayya wa riʿāyati ahlī. Allāhumma arzuqnī ḥusnat-tawakkuli ʿalayka maʿal-akhdhi bil-asbāb, fa-lā attakilu ʿalā juhdī wa lā atrukul-ʿamal, warzuqniṣ-ṣabra ʿalā mashaqqatiṭ-ṭalabi wa ṭūlil-intiẓār. Wa dhakkirnī anna maʿal-ʿusri yusrā, wa annal-faraja maʿal-karb. Wagh-fir lī mā qaṣṣartu fīhi min ḥaqqik, waqbal duʿāʾī, wa aṣliḥ lī mā baynī wa baynak wa mā baynī wa baynan-nās, innaka samīʿud-duʿāʾ.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ وَنَصْرَهُ، وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ. اللَّهُمَّ إِنِّي خَرَجْتُ أَطْلُبُ رِزْقِي كَمَا أَمَرْتَنِي، فَاجْعَلْ سَعْيِي مَشْكُورًا، وَكَسْبِي حَلَالًا، وَعَمَلِي مُتْقَنًا، وَيَدِي أَمِينَةً عَلَى مَا اسْتُؤْمِنْتُ عَلَيْهِ. وَلَا تَجْعَلْنِي أَتَوَكَّلُ عَلَى شَهَادَتِي أَوْ خِبْرَتِي أَوْ مَعَارِفِي، فَإِنَّ الرِّزْقَ بِيَدِكَ وَحْدَكَ، تَبْسُطُهُ لِمَنْ تَشَاءُ وَتَقْدِرُ. وَإِذَا رَجَعْتُ إِلَى أَهْلِي فَأَرْجِعْنِي بِخَيْرٍ وَسَكِينَةٍ، وَبَارِكْ لَنَا فِي الْقَلِيلِ وَالْكَثِيرِ، وَاجْعَلْ مَا نُنْفِقُهُ عَلَى أَنْفُسِنَا وَأَهْلِينَا صَدَقَةً نَجِدُهَا عِنْدَكَ يَوْمَ نَلْقَاكَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَكْسِبَ مَالًا مِنْ حَرَامٍ، أَوْ أُنْفِقَهُ فِي حَرَامٍ، أَوْ أَظْلِمَ فِيهِ أَحَدًا، وَأَسْأَلُكَ أَنْ تَجْعَلَ عَمَلِي عِبَادَةً أَتَقَرَّبُ بِهَا إِلَيْكَ، وَنِيَّتِي فِيهِ إِعْفَافَ نَفْسِي وَأَهْلِي عَنْ سُؤَالِ النَّاسِ.",
    "explanationEs": "Oh Allah, Te pido el bien de este día: su apertura y su victoria, su luz, su bendición y su guía; y me refugio en Ti del mal que contiene y del mal que viene después. Oh Allah, he salido a buscar mi sustento como Tú me has ordenado: haz que mi esfuerzo sea aceptado, mi ganancia lícita, mi trabajo bien hecho y mis manos fieles a lo que se me ha confiado. No dejes que me apoye en mis títulos, mi experiencia o mis contactos, pues el sustento está solo en Tu mano: lo amplías para quien quieres y lo restringes. Cuando vuelva con mi familia, hazme volver con bien y sosiego; bendícenos en lo poco y en lo mucho, y haz que lo que gastamos en nosotros y en los nuestros sea una caridad que encontremos junto a Ti el día en que Te encontremos. Oh Allah, me refugio en Ti de ganar dinero de forma ilícita, de gastarlo en lo ilícito o de perjudicar a alguien con él; y Te pido que hagas de mi trabajo una adoración con la que me acerque a Ti, con la intención de preservarme a mí y a mi familia de tener que pedir a la gente.",
    "latin": "Allāhumma innī asʾaluka khayra hādhā al-yawm: fatḥahu wa naṣrah, wa nūrahu wa barakatahu wa hudāh, wa aʿūdhu bika min sharri mā fīhi wa sharri mā baʿdah. Allāhumma innī kharajtu aṭlubu rizqī kamā amartanī, fa-jʿal saʿyī mashkūrā, wa kasbī ḥalālā, wa ʿamalī mutqanā, wa yadī amīnatan ʿalā mā istuʾmintu ʿalayh. Wa lā tajʿalnī atawakkalu ʿalā shahādatī aw khibratī aw maʿārifī, fa-inna ar-rizqa bi-yadika waḥdak, tabsuṭuhu li-man tashāʾu wa taqdir. Wa idhā rajaʿtu ilā ahlī fa-arjiʿnī bi-khayrin wa sakīnah, wa bārik lanā fī al-qalīli wal-kathīr, wajʿal mā nunfiquhu ʿalā anfusinā wa ahlīnā ṣadaqatan najiduhā ʿindaka yawma nalqāk. Allāhumma innī aʿūdhu bika an aksiba mālan min ḥarām, aw unfiqahu fī ḥarām, aw aẓlima fīhi aḥadā, wa asʾaluka an tajʿala ʿamalī ʿibādatan ataqarrabu bihā ilayk, wa niyyatī fīhi iʿfāfa nafsī wa ahlī ʿan suʾāli an-nās.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_lose_job",
  "titleAr": "أخاف من فقدان عملي",
  "titleEs": "Temo perder mi trabajo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿كُتِبَ عَلَيۡكُمُ ٱلۡقِتَالُ وَهُوَ كُرۡهٞ لَّكُمۡۖ وَعَسَىٰٓ أَن تَكۡرَهُواْ شَيۡـٔٗا وَهُوَ خَيۡرٞ لَّكُمۡۖ وَعَسَىٰٓ أَن تُحِبُّواْ شَيۡـٔٗا وَهُوَ شَرّٞ لَّكُمۡۚ وَٱللَّهُ يَعۡلَمُ وَأَنتُمۡ لَا تَعۡلَمُونَ ٢١٦﴾",
    "explanationEs": "Se les ha prescrito combatir aunque les desagrade. Es posible que les disguste algo y sea un bien para ustedes, y es posible que amen algo y sea un mal para ustedes. Dios conoce [todo], pero ustedes no.",
    "note": "البقرة ٢١٦",
    "noteEs": "Corán 2:216",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلِلَّهِ غَيۡبُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَإِلَيۡهِ يُرۡجَعُ ٱلۡأَمۡرُ كُلُّهُۥ فَٱعۡبُدۡهُ وَتَوَكَّلۡ عَلَيۡهِۚ وَمَا رَبُّكَ بِغَٰفِلٍ عَمَّا تَعۡمَلُونَ ١٢٣﴾",
    "explanationEs": "Dios conoce lo oculto de los cielos y de la Tierra, y a Él retornan todos los asuntos. Adórenlo, pues, y encomiéndense a Él, y sepan que su Señor está bien atento a lo que hacen.",
    "note": "هود ١٢٣",
    "noteEs": "Corán 11:123",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ، وَالْقِلَّةِ، وَالذِّلَّةِ، وَأَعُوذُ بِكَ مِنْ أَنْ أَظْلِمَ أَوْ أُظْلَمَ",
    "explanationEs": "¡Oh Allah! Me refugio en Ti de la pobreza, de la escasez y de la humillación, y me refugio en Ti de oprimir o de ser oprimido.",
    "latin": "Allāhumma innī aʿūdhu bika minal-faqri wal-qillati wadh-dhillah, wa aʿūdhu bika min an aẓlima aw uẓlam.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود والنسائي",
    "noteEs": "Abu Dawud y Nasai",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "ارْضَ بِمَا قَسَمَ اللَّهُ لَكَ تَكُنْ أَغْنَى النَّاسِ",
    "explanationEs": "«Conténtate con lo que Dios te ha repartido y serás la persona más rica».",
    "note": "الترمذي ٢٣٠٥ · حسن",
    "noteEs": "Tirmidhi 2305 · hasan",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اجْعَلْ رِزْقَ آلِ مُحَمَّدٍ قُوتًا",
    "explanationEs": "«¡Oh Dios! Haz que el sustento de la familia de Muhámmad sea lo suficiente».",
    "note": "البخاري ٦٤٦٠ ومسلم",
    "noteEs": "Bujari 6460 y Muslim",
    "latin": "Allāhumma ʾjʿal rizqa āli Muḥammadin qūtā.",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَوْ أَنَّكُمْ تَوَكَّلْتُمْ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا",
    "explanationEs": "«Si confiarais en Dios como se debe, os daría sustento como se lo da a las aves: salen por la mañana con el buche vacío y regresan por la tarde llenas».",
    "note": "الترمذي ٢٣٤٤ وابن ماجه ٤١٦٤ · صحيح",
    "noteEs": "Tirmidhi 2344 e Ibn Mayah 4164 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "إِلَهِي أَدْعُوكَ دُعَاءَ مَنِ اشْتَدَّتْ فَاقَتُهُ، وَضَعُفَتْ قُوَّتُهُ، وَقَلَّتْ حِيلَتُهُ.\nدُعَاءَ الغَرِيقِ، المُضْطَرِّ، البَائِسِ، الفَقِيرِ، الَّذِي لَا يَجِدُ لِكَشْفِ مَا هُوَ فِيهِ مِنَ الذُّنُوبِ إِلَّا أَنْتَ.\nيَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
    "explanationEs": "¡Dios mío! Te suplico con la súplica de quien se encuentra en una necesidad extrema, cuya fuerza se ha debilitado y cuyos recursos son escasos; con la súplica de quien se ahoga, desesperado, afligido y pobre, y no encuentra a nadie salvo a Ti que lo libre de la situación en la que se encuentra.\n\n¡Oh Viviente, oh Sustentador! En Tu misericordia busco auxilio: arregla todos mis asuntos y no me dejes a merced de mí mismo ni un abrir y cerrar de ojos.",
    "latin": "Ilāhī adʿūka duʿāʾa mani ishtaddat fāqatuh, wa ḍaʿufat quwwatuh, wa qallat ḥīlatuh, duʿāʾal-gharīqi al-muḍṭarri al-bāʾisi al-faqīri alladhī lā yajidu li-kashfi mā huwa fīhi minadh-dhunūbi illā Ant. Yā Ḥayyu yā Qayyūm, bi-raḥmatika astaghīth, aṣliḥ lī shaʾnī kullah, wa lā takilnī ilā nafsī ṭarfata ʿayn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ أَغْنِنَا بِحَلَالِكَ عَنْ حَرَامِكَ، وَتَوَلَّنَا فَأَنْتَ أَرْحَمُ الرَّاحِمِينَ.",
    "explanationEs": "Oh Allah, haz que nos baste lo lícito que Tú nos concedes para no recurrir a lo prohibido, y cuida de nosotros, pues Tú eres el más misericordioso de los misericordiosos.",
    "latin": "Allāhumma aghninā bi-ḥalālika ʿan ḥarāmik, wa tawallanā fa-Anta Arḥamar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ يَا ذَا الرَّحْمَةِ الْوَاسِعَةِ، يَا مُطَّلِعاً عَلَى السَّرَائِرِ وَالضَّمَائِرِ وَالْهَوَاجِسِ وَالْخَوَاطِرِ، لَا يَعْزُبُ عَنْكَ شَيْءٌ، نَسْأَلُكَ مِنْ وَاسِعِ فَضْلِكَ وَرَحْمَتِكَ، وَأُنْساً وَفَرَجاً مِنْ بَحْرِ كَرَمِكَ، أَنْتَ بِيَدِكَ الْأَمْرُ كُلُّهُ وَمَقَالِيدُ كُلِّ شَيْءٍ، فَهَبْ لَنَا مَا تَقَرُّ بِهِ أَعْيُنُنَا وَتُغْنِينَا عَنْ سُؤَالِ غَيْرِكَ، فَإِنَّكَ وَاسِعُ الْكَرَمِ، كَثِيرُ الْجُودِ، فَبِبَابِكَ وَاقِفُونَ وَلِجُودِكَ الْوَاسِعِ الْمَعْرُوفِ مُنْتَظِرُونَ يَا كَرِيمُ يَا رَحِيمُ.",
    "explanationEs": "¡Oh, Allah! ¡Oh, Dueño de la inmensa misericordia! ¡Oh, Quien conoce todos los secretos, las intenciones ocultas, los pensamientos y las inquietudes del corazón! Nada se oculta a Ti.\nTe pedimos de Tu inmenso favor y de Tu misericordia, y consuelo y alivio procedentes del océano de Tu bondad.\nTú tienes en Tus manos todos los asuntos y las llaves de todas las cosas. Concédenos aquello que alegre nuestros ojos y nos haga innecesario pedir a nadie más que a Ti.\nCiertamente, Tú eres inmenso en generosidad y abundante en dádivas.\nEstamos de pie ante Tu puerta, esperando Tu inmensa y conocida generosidad.\n¡Oh Generoso! ¡Oh Misericordioso!",
    "latin": "Allāhumma yā dhar-raḥmati al-wāsiʿati, yā muṭṭaliʿan ʿalā al-sarāʾiri waḍ-ḍamāʾiri wal-hawājisi wal-khawāṭiri, lā yaʿzubu ʿanka shayʾun, nasʾaluka min wāsiʿi faḍlika wa raḥmatika, wa unsan wa farajan min baḥri karamika, anta biyadika al-amru kulluhu wa maqālīdu kulli shayʾin, fahab lanā mā taqarru bihi aʿyununā wa tughnīnā ʿan suʾāli ghayrika, fa-innaka wāsiʿu al-karami, kathīru al-jūdi, fa-bibābika wāqifūna wa lijūdika al-wāsiʿi al-maʿrūfi muntaẓirūna, yā Karīmu yā Raḥīm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "الحَمْدُ للَّهِ الَّذِي لَا يَنْسَى مَنْ ذَكَرَهُ.\n الحَمْدُ للَّهِ الَّذِي لَا يَخِيبُ مَنْ رَجَاهُ.\n الحَمْدُ للَّهِ الَّذِي مَنْ تَوَكَّلَ عَلَيْهِ كَفَاهُ\n الحَمْدُ للَّهِ الَّذِي مَنْ وَثِقَ بِهِ لَمْ يَكِلْهُ إِلَى غَيْرِهِ.\n الحَمْدُ للَّهِ الَّذِي هُوَ ثِقَتُنَا حِينَ تَسُوءُ ظُنُونُنَا بِأَعْمَالِنَا.\n الحَمْدُ للَّهِ الَّذِي هُوَ رَجَاؤُنَا حِينَ يَنْقَطِعُ الحِيَلُ وَالحَبْلُ مِنَّا.",
    "explanationEs": "Alabado sea Allah, Quien no olvida a quien Le recuerda. Alabado sea Allah, Quien no decepciona a quien deposita en Él su esperanza. Alabado sea Allah, Quien basta a quien confía en Él. Alabado sea Allah, Quien no abandona a quien confía en Él en manos de nadie más.\n\nAlabado sea Allah, Quien es nuestro apoyo cuando tenemos una mala opinión de nuestras propias obras. Alabado sea Allah, Quien es nuestra esperanza cuando se agotan nuestros recursos y se rompen todos nuestros vínculos.",
    "latin": "Al-ḥamdu lillāhil-ladhī lā yansā man dhakarah, al-ḥamdu lillāhil-ladhī lā yakhību man rajāh, al-ḥamdu lillāhil-ladhī man tawakkala ʿalayhi kafāh, al-ḥamdu lillāhil-ladhī man wathiqa bihī lam yakilhu ilā ghayrih. Al-ḥamdu lillāhil-ladhī huwa thiqatunā ḥīna tasūʾu ẓunūnunā bi-aʿmālinā, al-ḥamdu lillāhil-ladhī huwa rajāʾunā ḥīna yanqaṭiʿul-ḥiyalu wal-ḥablu minnā.",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_business",
  "titleAr": "أريد النجاح في تجارتي",
  "titleEs": "Quiero éxito en mi negocio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِنَّ ٱلَّذِينَ يَتۡلُونَ كِتَٰبَ ٱللَّهِ وَأَقَامُواْ ٱلصَّلَوٰةَ وَأَنفَقُواْ مِمَّا رَزَقۡنَٰهُمۡ سِرّٗا وَعَلَانِيَةٗ يَرۡجُونَ تِجَٰرَةٗ لَّن تَبُورَ لِيُوَفِّيَهُمۡ أُجُورَهُمۡ وَيَزِيدَهُم مِّن فَضۡلِهِۦٓۚ إِنَّهُۥ غَفُورٞ شَكُورٞ ٣٠﴾",
    "explanationEs": "Quienes recitan el Libro de Dios, practican la oración y hacen caridades de aquello que les proveí, tanto en público como en secreto, tienen la esperanza de recibir una recompensa que jamás desaparecerá. Dios les retribuirá por sus obras y les concederá aún más de Su bendición, porque Él es Absolvedor, Recompensador.",
    "note": "فاطر ٢٩-٣٠",
    "noteEs": "Corán 35:29-30",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رِجَالٞ لَّا تُلۡهِيهِمۡ تِجَٰرَةٞ وَلَا بَيۡعٌ عَن ذِكۡرِ ٱللَّهِ وَإِقَامِ ٱلصَّلَوٰةِ وَإِيتَآءِ ٱلزَّكَوٰةِ يَخَافُونَ يَوۡمٗا تَتَقَلَّبُ فِيهِ ٱلۡقُلُوبُ وَٱلۡأَبۡصَٰرُ ٣٧﴾",
    "explanationEs": "[En las mezquitas hay] hombres a los que ni los negocios ni las ventas los distraen del recuerdo de Dios, la práctica de la oración prescrita y el pago del zakat, porque temen el día en que los corazones y las miradas se estremezcan.",
    "note": "النور ٣٧",
    "noteEs": "Corán 24:37",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى",
    "explanationEs": "«Que Dios tenga misericordia del hombre generoso cuando vende, cuando compra y cuando reclama».",
    "note": "البخاري ٢٠٧٦",
    "noteEs": "Bujari 2076",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا",
    "explanationEs": "«Si ambos son sinceros y aclaran [los defectos], su venta será bendecida; si ocultan y mienten, se les borra la bendición de su venta».",
    "note": "البخاري ٢٠٧٩ ومسلم",
    "noteEs": "Bujari 2079 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "explanationEs": "«No hay más dios que Dios, único, sin asociado. Suyo es el reino y Suya la alabanza; da la vida y da la muerte, y Él es el Viviente que no muere. En Su mano está el bien y Él tiene poder sobre todas las cosas».",
    "note": "الترمذي ٣٤٢٨ · حسن",
    "noteEs": "Tirmidhi 3428 · hasan",
    "noteBefore": "عِنْدَ دُخُولِ السُّوقِ:",
    "noteBeforeEs": "Al entrar en el mercado:",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "الْحَلِفُ مُنَفِّقَةٌ لِلسِّلْعَةِ مُمْحِقَةٌ لِلْبَرَكَةِ",
    "explanationEs": "«El juramento [en la venta] da salida a la mercancía pero borra la bendición».",
    "note": "البخاري ٢٠٨٧ ومسلم",
    "noteEs": "Bujari 2087 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ ارْزُقْنِي مِنْ فَضْلِكَ رِزْقًا طَيِّبًا وَاسِعًا، وَافْتَحْ لِي أَبْوَابَ الْحَلَالِ، وَبَارِكْ لِي فِي وَقْتِي وَجُهْدِي وَعَمَلِي، وَاكْتُبْ لِي وَلِأَهْلِي حَيَاةً كَرِيمَةً مُطْمَئِنَّةً. أَسْتَغْفِرُكَ يَا رَبِّ مِنْ كُلِّ ذَنْبٍ حَالَ بَيْنِي وَبَيْنَ بَرَكَةِ رِزْقِي، فَقَدْ وَعَدْتَ مَنِ اسْتَغْفَرَكَ بِالْمَغْفِرَةِ وَالْخَيْرِ، وَأَنْتَ لَا تُخْلِفُ الْمِيعَادَ. وَأَتُوبُ إِلَيْكَ مِنْ تَقْصِيرِي فِي شُكْرِ نِعَمِكَ وَفِي أَدَاءِ حَقِّكَ. وَاجْعَلْنِي مِنَ الْمُتَّقِينَ الَّذِينَ وَعَدْتَهُمْ بِالْمَخْرَجِ وَالرِّزْقِ مِنْ حَيْثُ لَا يَحْتَسِبُونَ. اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، وَاجْعَلْنَا مِنَ الشَّاكِرِينَ لِنِعَمِكَ، مُثْنِينَ بِهَا عَلَيْكَ، قَابِلِينَ لَهَا، وَأَتِمَّهَا عَلَيْنَا. وَاجْعَلْ خَاتِمَةَ أَمْرِي خَيْرًا، وَارْزُقْنِي حُسْنَ الْعَمَلِ قَبْلَ الْأَجَلِ، وَلَا تَجْعَلْ عُمْرِي فِي مَا لَا يُرْضِيكَ. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ، وَاجْعَلْ آخِرَ كَلَامِي مِنَ الدُّنْيَا شَهَادَةَ أَنْ لَا إِلَهَ إِلَّا اللَّهُ. وَصَلِّ اللَّهُمَّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.",
    "explanationEs": "¡Oh Allah! Agráciame con Tu favor con un sustento puro y amplio, ábreme las puertas de lo lícito, bendice mi tiempo, mi esfuerzo y mi trabajo, y decreta para mí y para mi familia una vida honorable y tranquila. Te pido perdón, Señor mío, por todo pecado que se interpuso entre mí y la bendición de mi sustento, pues Tú has prometido el perdón y el bien a quien Te pide perdón, y Tú no faltas a la promesa. Me arrepiento ante Ti de mi negligencia en agradecer Tus bendiciones y en cumplir Tu derecho. Hazme de los piadosos a quienes prometiste una salida y un sustento de donde no calculan. ¡Oh Allah! Perdóname a mí, a mis padres y a los creyentes y las creyentes; haznos de los agradecidos por Tus bendiciones, que las proclamamos alabándote, las aceptamos, y complétalas para nosotros. Haz que el final de mi asunto sea bueno, concédeme las buenas obras antes de mi término y no hagas que mi vida se gaste en lo que no Te complace. Señor nuestro, danos en este mundo algo bueno y en el Más Allá algo bueno, y protégenos del castigo del Fuego. Hazme de Tus siervos justos y haz que mis últimas palabras de este mundo sean el testimonio de que no hay más dios que Allah. Y bendice, oh Allah, y concede la paz a nuestro señor Muhammad, a su familia y a todos sus compañeros. Y la alabanza es para Allah, Señor de los mundos.",
    "latin": "Allāhumma arzuqnī min faḍlika rizqan ṭayyiban wāsiʿā, waftaḥ lī abwābal-ḥalāl, wa bārik lī fī waqtī wa juhdī wa ʿamalī, waktub lī wa li-ahlī ḥayātan karīmatan muṭmaʾinnah. Astaghfiruka yā Rabbi min kulli dhanbin ḥāla baynī wa bayna barakati rizqī, fa-qad waʿadta manistaghfaraka bil-maghfirati wal-khayr, wa anta lā tukhlifu-l-mīʿād. Wa atūbu ilayka min taqṣīrī fī shukri niʿamika wa fī adāʾi ḥaqqik. Wajʿalnī minal-muttaqīnal-ladhīna waʿadtahum bil-makhraji war-rizqi min ḥaythu lā yaḥtasibūn. Allāhummaghfir lī wa li-wālidayya wa lil-muʾminīna wal-muʾmināt, wajʿalnā minash-shākirīna li-niʿamik, muthnīna bihā ʿalayka, qābilīna lahā, wa atimmahā ʿalaynā. Wajʿal khātimata amrī khayrā, warzuqnī ḥusnal-ʿamali qablal-ajal, wa lā tajʿal ʿumrī fī mā lā yurḍīk. Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār. Wajʿalnī min ʿibādikaṣ-ṣāliḥīn, wajʿal ākhira kalāmī minad-dunyā shahādata an lā ilāha illal-Lāh. Wa ṣalli Allāhumma wa sallim ʿalā sayyidinā Muḥammadin wa ʿalā ālihi wa ṣaḥbihi ajmaʿīn, wal-ḥamdu lillāhi Rabbil-ʿālamīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ إِنْ تَأَخَّرَ عَنِّي رِزْقٌ أَرْجُوهُ فَلَا تَجْعَلْنِي أَطْلُبُهُ بِمَعْصِيَتِكَ، فَإِنَّ مَا عِنْدَكَ لَا يُنَالُ إِلَّا بِطَاعَتِكَ. وَلَا تَجْعَلْنِي أَلْجَأُ إِلَى غِشٍّ أَوْ كَذِبٍ أَوْ رِشْوَةٍ أَوْ مُعَامَلَةٍ مُحَرَّمَةٍ لِأَسْتَعْجِلَ مَا قَسَمْتَهُ لِي، فَإِنَّ رِزْقِي لَنْ يَفُوتَنِي وَلَوْ طَالَ انْتِظَارِي. وَإِنْ عَلِمْتَ أَنِّي أَسْعَى فِي طَرِيقٍ لَا خَيْرَ لِي فِيهِ فِي دِينِي وَلَا فِي دُنْيَايَ فَاصْرِفْنِي عَنْهُ بِلُطْفِكَ، وَاهْدِنِي إِلَى الطَّرِيقِ الَّذِي فِيهِ صَلَاحُ دِينِي وَدُنْيَايَ وَآخِرَتِي. وَاجْعَلْ تَأَخُّرَ الرِّزْقِ تَهْذِيبًا لِنَفْسِي لَا قَسْوَةً فِي قَلْبِي، وَسَبَبًا لِقُرْبِي مِنْكَ لَا لِبُعْدِي عَنْكَ. وَلَا تَجْعَلْنِي مِمَّنْ يُقَارِنُ نَفْسَهُ بِغَيْرِهِ فَيَنْسَى نِعَمَكَ عَلَيْهِ، وَاجْعَلْنِي أَنْظُرُ إِلَى مَنْ هُوَ دُونِي فِي الدُّنْيَا، وَإِلَى مَنْ هُوَ فَوْقِي فِي الدِّينِ. وَثَبِّتْ قَلْبِي عَلَى الْإِيمَانِ بِأَنَّكَ الْحَكِيمُ الْخَبِيرُ، تُعْطِي لِحِكْمَةٍ وَتَمْنَعُ لِحِكْمَةٍ، وَأَنَّ عَطَاءَكَ فَضْلٌ وَمَنْعَكَ حِكْمَةٌ. وَاجْعَلْنِي أَدْعُوكَ مُوقِنًا بِالْإِجَابَةِ، وَلَا تَجْعَلْنِي مِمَّنْ يَسْتَعْجِلُ فَيَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي. وَارْزُقْنِي الرِّضَا بِمَا قَسَمْتَ لِي حَتَّى أَكُونَ مِنْ أَغْنَى النَّاسِ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh Allah! Si se retrasa de mí un sustento que espero, no hagas que lo busque mediante Tu desobediencia, pues lo que está junto a Ti no se alcanza sino con Tu obediencia. No me lleves a recurrir al engaño, la mentira, el soborno ni a una transacción prohibida para apresurar lo que has repartido para mí, pues mi sustento no se me escapará aunque se prolongue mi espera. Si sabes que me esfuerzo en un camino en el que no hay bien para mí, ni en mi religión ni en mi vida terrenal, apártame de él con Tu sutileza y guíame al camino en el que está el bien de mi religión, de mi vida terrenal y de mi Más Allá. Haz que el retraso del sustento sea una educación para mi alma y no una dureza en mi corazón, y una causa de mi cercanía a Ti y no de mi alejamiento. No me hagas de quienes se comparan con otros y olvidan Tus bendiciones sobre ellos; haz que mire a quien tiene menos que yo en lo mundano y a quien está por encima de mí en la religión. Afirma mi corazón en la fe de que Tú eres el Sabio, el Bien Informado, que concedes con sabiduría y niegas con sabiduría; que Tu concesión es favor y Tu privación, sabiduría. Hazme invocarte con certeza de la respuesta, y no me hagas de quienes se impacientan y dicen: «Invoqué y no se me respondió». Concédeme la complacencia con lo que has repartido para mí, hasta ser de los más ricos de la gente, ¡oh Más Misericordioso de los misericordiosos!",
    "latin": "Allāhumma in taʾakhkhara ʿannī rizqun arjūhu fa-lā tajʿalnī aṭlubuhu bi-maʿṣiyatik, fa-inna mā ʿindaka lā yunālu illā bi-ṭāʿatik. Wa lā tajʿalnī aljaʾu ilā ghishshin aw kadhibin aw rishwatin aw muʿāmalatin muḥarramatin li-astaʿjila mā qasamtahu lī, fa-inna rizqī lan yafūtanī wa law ṭāla intiẓārī. Wa in ʿalimta annī asʿā fī ṭarīqin lā khayra lī fīhi fī dīnī wa lā fī dunyāya fa-ṣrifnī ʿanhu bi-luṭfik, wahdinī ilāṭ-ṭarīqil-ladhī fīhi ṣalāḥu dīnī wa dunyāya wa ākhiratī. Wajʿal taʾakhkhurar-rizqi tahdhīban li-nafsī lā qaswatan fī qalbī, wa sababan li-qurbī minka lā li-buʿdī ʿank. Wa lā tajʿalnī mimman yuqārinu nafsahu bi-ghayrihi fa-yansā niʿamaka ʿalayh, wajʿalnī anẓuru ilā man huwa dūnī fīd-dunyā, wa ilā man huwa fawqī fīd-dīn. Wa thabbit qalbī ʿalal-īmāni bi-annakal-Ḥakīmul-Khabīr, tuʿṭī li-ḥikmatin wa tamnaʿu li-ḥikmah, wa anna ʿaṭāʾaka faḍlun wa manʿaka ḥikmah. Wajʿalnī adʿūka mūqinan bil-ijābah, wa lā tajʿalnī mimman yastaʿjilu fa-yaqūl: daʿawtu fa-lam yustajab lī. Warzuqnīr-riḍā bimā qasamta lī ḥattā akūna min aghnan-nās, yā Arḥamar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ، فَإِنَّهُ لَا يَمْلِكُهَا إِلَّا أَنْتَ.",
    "explanationEs": "¡Oh Allah! Te pido de Tu favor y de Tu misericordia, pues nadie los posee salvo Tú.",
    "latin": "Allāhumma innī asʾaluka min faḍlika wa raḥmatik, fa-innahu lā yamlikuhā illā Ant.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ ارْزُقْنِي رِزْقًا وَاسِعًا حَلَالًا طَيِّبًا مِنْ غَيْرِ كَدٍّ، وَاسْتَجِبْ دُعَائِي مِنْ غَيْرِ رَدٍّ، وَأَعُوذُ بِكَ مِنَ الفَقْرِ وَالدَّيْنِ.",
    "explanationEs": "Oh Allah, concédeme un sustento amplio, lícito y puro sin fatiga, acepta mi súplica sin rechazo, y me refugio en Ti de la pobreza y de la deuda.",
    "latin": "Allāhummar-zuqnī rizqan wāsiʿan ḥalālan ṭayyiban min ghayri kadd, was-tajib duʿāʾī min ghayri radd, wa aʿūdhu bika minal-faqri wad-dayn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_barakah_money",
  "titleAr": "أريد البركة في مالي",
  "titleEs": "Quiero bendición en mi dinero",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلَوۡ أَنَّ أَهۡلَ ٱلۡقُرَىٰٓ ءَامَنُواْ وَٱتَّقَوۡاْ لَفَتَحۡنَا عَلَيۡهِم بَرَكَٰتٖ مِّنَ ٱلسَّمَآءِ وَٱلۡأَرۡضِ وَلَٰكِن كَذَّبُواْ فَأَخَذۡنَٰهُم بِمَا كَانُواْ يَكۡسِبُونَ ٩٦﴾",
    "explanationEs": "Pero si la gente de esas ciudades hubiera creído y tenido temor [de Dios], les habría abierto las bendiciones del cielo y de la Tierra. Pero desmintieron [a Mis Profetas] y los castigué por lo que habían cometido.",
    "note": "الأعراف ٩٦",
    "noteEs": "Corán 7:96",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ إِنَّ رَبِّي يَبۡسُطُ ٱلرِّزۡقَ لِمَن يَشَآءُ مِنۡ عِبَادِهِۦ وَيَقۡدِرُ لَهُۥۚ وَمَآ أَنفَقۡتُم مِّن شَيۡءٖ فَهُوَ يُخۡلِفُهُۥۖ وَهُوَ خَيۡرُ ٱلرَّٰزِقِينَ ٣٩﴾",
    "explanationEs": "Diles: “Mi Señor aumenta el sustento a quien Él quiere de Sus siervos y se lo restringe [a quien quiere], y todo lo que gasten en caridad, Él se los compensará. Él es el mejor proveedor”.",
    "note": "سبأ ٣٩",
    "noteEs": "Corán 34:39",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ",
    "explanationEs": "«¡Oh Dios! Bendícelos en lo que les has proveído, perdónalos y ten misericordia de ellos».",
    "note": "مسلم ٢٠٤٢",
    "noteEs": "Muslim 2042",
    "latin": "Allāhumma bārik lahum fīmā razaqtahum, waghfir lahum warḥamhum.",
    "noteBefore": "يُدْعَى بِهِ لِمَنْ أَضَافَكَ، وَتَنَالُ مِثْلَهُ:",
    "noteBeforeEs": "Se dice por quien te invita a comer:",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ",
    "explanationEs": "«La limosna no disminuye la riqueza».",
    "note": "مسلم ٢٥٨٨",
    "noteEs": "Muslim 2588",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ أَعْطِ مُنْفِقًا خَلَفًا، وَأَعْطِ مُمْسِكًا تَلَفًا",
    "explanationEs": "«¡Oh Dios! Da a quien gasta [en el bien] una compensación, y a quien retiene, pérdida».",
    "note": "البخاري ١٤٤٢ ومسلم",
    "noteEs": "Bujari 1442 y Muslim",
    "latin": "Allāhumma aʿṭi munfiqan khalafā, wa aʿṭi mumsikan talafā.",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ بَارِكْ لَهُمْ فِي مِكْيَالِهِمْ، وَبَارِكْ لَهُمْ فِي صَاعِهِمْ وَمُدِّهِمْ",
    "explanationEs": "«¡Oh Dios! Bendícelos en su medida, en su sa‘ y en su mudd».",
    "note": "البخاري ٢١٣٠ ومسلم",
    "noteEs": "Bujari 2130 y Muslim",
    "latin": "Allāhumma bārik lahum fī mikyālihim, wa bārik lahum fī ṣāʿihim wa muddihim.",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَكَ الْحَمْدُ عَلَى نِعَمِكَ الظَّاهِرَةِ وَالْبَاطِنَةِ، وَأَسْأَلُكَ أَنْ تُعِينَنِي عَلَى شُكْرِهَا وَحُسْنِ اسْتِعْمَالِهَا. اللَّهُمَّ لَا تَجْعَلِ النِّعْمَةَ تُنْسِينِي الْمُنْعِمَ، وَلَا تَجْعَلِ الْيُسْرَ يُبْعِدُنِي عَنْ طَاعَتِكَ. بَارِكْ لِي فِيمَا رَزَقْتَنِي، وَوَفِّقْنِي لِإِعَانَةِ الْمُحْتَاجِينَ، وَاحْفَظْنِي مِنَ الْبَطَرِ وَالْغُرُورِ. وَاجْعَلْنِي مِنَ الشَّاكِرِينَ بِقَلْبِي وَلِسَانِي وَعَمَلِي. اللَّهُمَّ اجْعَلْ نِعَمَكَ عَلَيَّ مَوْصُولَةً بِشُكْرِكَ، وَلَا تَسْلُبْنِيهَا بِذَنْبٍ أَوْ غَفْلَةٍ، وَاحْفَظْهَا عَلَيَّ مِنَ الزَّوَالِ وَالتَّحَوُّلِ. رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ. وَاجْعَلْ نِعَمَكَ عَلَيَّ عَوْنًا عَلَى طَاعَتِكَ، وَلَا تَجْعَلْهَا اسْتِدْرَاجًا، يَا ذَا الْفَضْلِ الْعَظِيمِ.",
    "explanationEs": "¡Oh Allah! Tuya es toda alabanza por Tus favores manifiestos y ocultos. Te pido que me ayudes a agradecerlos y utilizarlos correctamente. No permitas que Tus bendiciones me hagan olvidar a Quien me las concede, ni que la facilidad me aleje de Tu obediencia. Bendice aquello que me has otorgado, ayúdame a socorrer a quienes lo necesitan y protégeme de la arrogancia y la vanidad. Hazme de quienes agradecen con el corazón, la lengua y las obras. Oh Allah, haz que Tus favores sobre mí vayan siempre unidos a mi agradecimiento, no me los quites por un pecado o un descuido, y protégelos de desaparecer o de cambiar. «¡Señor! Inspírame a agradecer el favor con que me has agraciado a mí y a mis padres, y a obrar con rectitud de un modo que Te complazca; e introdúceme, por Tu misericordia, entre Tus siervos justos». Haz que Tus favores sobre mí me ayuden a obedecerte, y no permitas que sean una forma de llevarme poco a poco a la perdición, oh Poseedor del favor inmenso.",
    "latin": "Allāhumma laka al-ḥamdu ʿalā niʿamika aẓ-ẓāhirati wal-bāṭinah, wa-asʾaluka an tuʿīnanī ʿalā shukrihā wa-ḥusni istiʿmālihā. Allāhumma lā tajʿali an-niʿmata tunsīnī al-munʿim, wa-lā tajʿali al-yusra yubʿidunī ʿan ṭāʿatik. Bārik lī fīmā razaqtanī, wa-waffiqnī li-iʿānati al-muḥtājīn, wa-iḥfaẓnī mina al-baṭari wal-ghurūr. Wajʿalnī mina ash-shākirīna bi-qalbī wa-lisānī wa-ʿamalī. Allāhumma ijʿal niʿamaka ʿalayya mawṣūlatan bi-shukrik, wa lā taslubnīhā bi-dhanbin aw ghaflah, waḥfaẓhā ʿalayya mina az-zawāli wat-taḥawwul. Rabbi awziʿnī an ashkura niʿmataka allatī anʿamta ʿalayya wa ʿalā wālidayya wa an aʿmala ṣāliḥan tarḍāhu wa adkhilnī bi-raḥmatika fī ʿibādika aṣ-ṣāliḥīn. Wajʿal niʿamaka ʿalayya ʿawnan ʿalā ṭāʿatik, wa lā tajʿalhā istidrājā, yā Dhal-faḍli al-ʿaẓīm.",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "الْحَمْدُ لِلَّهِ الَّذِي أَغْدَقَ عَلَيْنَا مِنْ نِعَمِهِ، وَأَسْبَغَ عَلَيْنَا مِنْ فَضْلِهِ، وَغَمَرَنَا بِرَحْمَتِهِ وَإِحْسَانِهِ.\nيَا رَبِّ، لَكَ الْحَمْدُ عَلَى نِعَمٍ لَا نُحْصِيهَا، وَأَفْضَالٍ لَا نُحْصِيهَا، وَأَلْطَافٍ تَتَوَالَى عَلَيْنَا لَيْلًا وَنَهَارًا.\nاللَّهُمَّ مَا أَصْبَحَ بِنَا مِنْ نِعْمَةٍ فَمِنْكَ وَحْدَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ، وَلَكَ الْفَضْلُ وَالْمِنَّةُ.\nاللَّهُمَّ إِنَّا نَحْمَدُكَ عَلَى الْإِيمَانِ وَالْإِسْلَامِ، وَنَشْكُرُكَ عَلَى الْعَافِيَةِ وَالْأَمَانِ، وَنَسْأَلُكَ دَوَامَ فَضْلِكَ وَالْإِحْسَانِ.\nيَا رَبِّ، إِنْ قَصُرَتْ أَلْسِنَتُنَا عَنْ شُكْرِكَ، فَأَنْتَ تَعْلَمُ مَا فِي قُلُوبِنَا مِنْ مَحَبَّةٍ وَتَعْظِيمٍ وَامْتِنَانٍ.\nاللَّهُمَّ اجْعَلْنَا مِنْ عِبَادِكَ الشَّاكِرِينَ، وَمِنْ أَوْلِيَائِكَ الْمُخْلِصِينَ، وَمِنَ الْحَامِدِينَ لَكَ فِي السَّرَّاءِ وَالضَّرَّاءِ.\nاللَّهُمَّ لَا تَجْعَلْنَا نَغْفُلُ عَنْ نِعَمِكَ، وَلَا نَيْأَسُ مِنْ رَحْمَتِكَ، وَاجْعَلْ ذِكْرَكَ وَحَمْدَكَ نُورًا لِقُلُوبِنَا.\nاللَّهُمَّ لَكَ الْحَمْدُ عَلَى عَظِيمِ إِحْسَانِكَ وَجَزِيلِ امْتِنَانِكَ، وَصَلَّى اللَّهُ وَسَلَّمَ عَلَى نَبِيِّنَا مُحَمَّدٍ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.",
    "explanationEs": "Alabado sea Allah, que nos ha colmado de Sus bendiciones, nos ha concedido Su favor y nos ha envuelto con Su misericordia y generosidad.\n\n¡Señor mío! Tuya es la alabanza por unas bendiciones que no podemos contar, por unos favores innumerables y por las bondades con las que nos colmas noche y día.\n\n¡Oh Allah! Toda bendición con la que amanecemos proviene únicamente de Ti. Tuya es la alabanza, Tuyo es el agradecimiento, y Tuyos son el favor y la generosidad.\n\n¡Oh Allah! Te alabamos por la fe y el Islam, Te agradecemos la salud y la seguridad, y Te pedimos que Tus favores y Tu generosidad perduren sobre nosotros.\n\n¡Señor mío! Si nuestras lenguas no alcanzan a agradecerte como mereces, Tú conoces el amor, la veneración y la gratitud que albergan nuestros corazones.\n\n¡Oh Allah! Haz que seamos de Tus siervos agradecidos y de Tus allegados sinceros y de quienes Te alaban tanto en la prosperidad como en la adversidad.\n\n¡Oh Allah! No permitas que olvidemos Tus bendiciones ni que desesperemos de Tu misericordia. Haz que Tu recuerdo y Tu alabanza sean una luz para nuestros corazones.\n\n¡Oh Allah! Tuya es toda alabanza por Tu inmensa bondad y Tu abundante generosidad. Que Allah bendiga y conceda la paz a nuestro profeta Muhammad. Alabado sea Allah, Señor de los mundos.",
    "latin": "Al-ḥamdu lillāhi alladhī aghdaqa ʿalaynā min niʿamihi, wa-asbagha ʿalaynā min faḍlihi, wa-ghamaranā biraḥmatihi wa-iḥsānihi.\n\nYā Rabbi, laka al-ḥamdu ʿalā niʿamin lā nuḥṣīhā, wa-afḍālin lā nuḥṣīhā, wa-alṭāfin tatawālā ʿalaynā laylan wa-nahārā.\n\nAllāhumma mā aṣbaḥa binā min niʿmatin fa-minka waḥdaka, fa-laka al-ḥamdu wa-laka ash-shukru, wa-laka al-faḍlu wa-al-minnah.\n\nAllāhumma innā naḥmaduka ʿalā al-īmāni wa-al-islām, wa-nashkuruka ʿalā al-ʿāfiyati wa-al-amān, wa-nasʾaluka dawāma faḍlika wa-al-iḥsān.\n\nYā Rabbi, in qaṣurat alsinatunā ʿan shukrika, fa-anta taʿlamu mā fī qulūbinā min maḥabbatin wa-taʿẓīmin wa-imtinān.\n\nAllāhumma ijʿalnā min ʿibādika ash-shākirīn, wa-min awliyāʾika al-mukhliṣīn, wa-min al-ḥāmidīna laka fī as-sarrāʾi wa-aḍ-ḍarrāʾ.\n\nAllāhumma lā tajʿalnā naghfulu ʿan niʿamika, wa-lā nayʾasu min raḥmatika, wa-ijʿal dhikraka wa-ḥamdaka nūran li-qulūbinā.\n\nAllāhumma laka al-ḥamdu ʿalā ʿaẓīmi iḥsānika wa-jazīli imtinānika, wa-ṣallā Allāhu wa-sallama ʿalā nabiyyinā Muḥammad, wa-al-ḥamdu lillāhi Rabbi al-ʿālamīn.",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ ارْزُقْنِي عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ وَسَقَمٍ، يَا مَنْ تَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ. رَحْمَنَ الدُّنْيَا وَالآخِرَةِ وَرَحِيمَهُمَا، اللَّهُمَّ ارْحَمْنِي رَحْمَةً تُغْنِينِي بِهَا عَمَّنْ سِوَاكَ.",
    "explanationEs": "«Oh Allah, concédeme un conocimiento beneficioso, un sustento abundante y la curación de toda enfermedad y dolencia, ¡Oh Quien sustentas a quien quieres sin medida! Oh Compasivo de este mundo y del Más Allá, y Misericordioso de ambos, Oh Allah, ten misericordia de mí con una misericordia que me dispense de la de cualquier otro que no seas Tú».",
    "latin": "Allāhummar-zuqnī ʿilman nāfiʿan, wa rizqan wāsiʿan, wa shifāʾan min kulli dāʾin wa saqam, yā man tarzuqu man tashāʾu bi-ghayri ḥisāb. Raḥmānad-dunyā wal-ākhirati wa raḥīmahumā, Allāhumma irḥamnī raḥmatan tughnīnī bihā ʿamman siwāk.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ شُكْرَكَ نِعْمَةٌ تَسْتَحِقُّ الشُّكْرَ، فَأَعِنِّي عَلَى شُكْرِكَ، يَا مَنْ لَهُ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِهِ وَعَظِيمِ سُلْطَانِهِ",
    "explanationEs": "«Oh Allah, agradecerte es en sí un favor que merece agradecimiento; ayúdame a agradecerte, Tú, a Quien pertenece la alabanza como conviene a la majestad de su Rostro y a la grandeza de su soberanía».",
    "latin": "Allāhumma inna shukraka niʿmatun tastaḥiqqush-shukr, fa-aʿinnī ʿalā shukrik, yā man lahul-ḥamdu kamā yanbaghī lijalāli wajhihī wa ʿaẓīmi sulṭānih.",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_debt",
  "titleAr": "أنا مديون ولا أستطيع السداد",
  "titleEs": "Tengo deudas y no puedo pagarlas",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِن كَانَ ذُو عُسۡرَةٖ فَنَظِرَةٌ إِلَىٰ مَيۡسَرَةٖۚ وَأَن تَصَدَّقُواْ خَيۡرٞ لَّكُمۡ إِن كُنتُمۡ تَعۡلَمُونَ ٢٨٠﴾",
    "explanationEs": "Si [quien les debe un préstamo] atraviesa una situación difícil, concédanle un nuevo plazo de pago hasta que esté en condición de saldar la deuda. Aunque si supieran la recompensa que tiene, harían algo mejor aún para ustedes: que es condonarle la deuda.",
    "note": "البقرة ٢٨٠",
    "noteEs": "Corán 2:280",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلِ ٱللَّهُمَّ مَٰلِكَ ٱلۡمُلۡكِ تُؤۡتِي ٱلۡمُلۡكَ مَن تَشَآءُ وَتَنزِعُ ٱلۡمُلۡكَ مِمَّن تَشَآءُ وَتُعِزُّ مَن تَشَآءُ وَتُذِلُّ مَن تَشَآءُۖ بِيَدِكَ ٱلۡخَيۡرُۖ إِنَّكَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ تُولِجُ ٱلَّيۡلَ فِي ٱلنَّهَارِ وَتُولِجُ ٱلنَّهَارَ فِي ٱلَّيۡلِۖ وَتُخۡرِجُ ٱلۡحَيَّ مِنَ ٱلۡمَيِّتِ وَتُخۡرِجُ ٱلۡمَيِّتَ مِنَ ٱلۡحَيِّۖ وَتَرۡزُقُ مَن تَشَآءُ بِغَيۡرِ حِسَابٖ ٢٧﴾",
    "explanationEs": "Di: “¡Oh, Dios, [te imploro porque Tú eres] el Soberano Absoluto! Tú concedes el poder a quien quieres y se lo quitas a quien quieres, fortaleces a quien quieres y humillas a quien quieres. Todo el bien descansa en Tus manos. Tú tienes poder sobre todas las cosas. Tú haces que la noche entre en el día y el día en la noche. Tú haces surgir lo vivo de lo muerto y lo muerto de lo vivo. Tú sustentas sin medida a quien quieres”.",
    "note": "آل عمران ٢٦-٢٧",
    "noteEs": "Corán 3:26-27",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ رَبَّ السَّمَوَاتِ السَّبْعِ وَرَبَّ الأَرْضِ، وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ، وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ. اللَّهُمَّ أَنْتَ الأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ.",
    "explanationEs": "¡Oh Allah! Señor de los siete cielos, Señor de la Tierra y Señor del Grandioso Trono, Señor nuestro y Señor de todas las cosas, que haces germinar el grano y el hueso, revelador de la Torá, del Evangelio y del Criterio (el Corán). Me refugio en Ti del mal de toda cosa que esté bajo Tu dominio. ¡Oh Allah! Tú eres el Primero y no hay nada antes de Ti; Tú eres el Último y no hay nada después de Ti; Tú eres el Manifiesto y no hay nada por encima de Ti; Tú eres el Oculto y no hay nada más allá de Ti. Salda nuestras deudas y líbranos de la pobreza.",
    "latin": "Allāhumma rabba as-samāwāti as-sabʿi wa-rabbal-arḍi wa-rabba al-ʿarshi al-ʿaẓīm, rabbanā wa-rabba kulli shayʾ, fāliqal-ḥabbi wan-nawā, wa-munzila at-tawrāti wal-injīli wal-furqān, aʿūdhu bika min sharri kulli shayʾin anta ākhidhun bi-nāṣiyatih. Allāhumma anta al-awwalu fa-laysa qablaka shayʾ, wa-anta al-ākhiru fa-laysa baʿdaka shayʾ, wa-anta aẓ-ẓāhiru fa-laysa fawqaka shayʾ, wa-anta al-bāṭinu fa-laysa dūnaka shayʾ, iqḍi ʿannā ad-dayna wa-aghninā minal-faqr.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم",
    "noteEs": "Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ وَالْهَرَمِ، وَالْمَأْثَمِ وَالْمَغْرَمِ، وَمِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ النَّارِ وَعَذَابِ النَّارِ، وَمِنْ شَرِّ فِتْنَةِ الْغِنَى، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْفَقْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، اللَّهُمَّ اغْسِلْ عَنِّي خَطَايَايَ بِمَاءِ الثَّلْجِ وَالْبَرَدِ، وَنَقِّ قَلْبِي مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَبَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ.",
    "explanationEs": "¡Oh, Allah! Me refugio en Ti de la pereza, de la decrepitud de la vejez, de los pecados y de las deudas; me refugio en Ti de las pruebas de la tumba y de su castigo, de las pruebas del Fuego y de su castigo, del mal de las tentaciones de la riqueza y de las pruebas de la pobreza, y me refugio en Ti de la prueba del Falso Mesías (Al-Masih Ad-Dajjal).\n\n¡Oh, Allah! Lava mis pecados con agua de nieve y granizo, purifica mi corazón de las faltas como se purifica la ropa blanca de la suciedad, y aleja entre mí y mis pecados tanto como has alejado el Oriente del Occidente.",
    "latin": "Allāhumma innī aʿūdhu bika minal-kasali wal-harami wal-maʾthami wal-maghram, wa min fitnatil-qabri wa ʿadhābil-qabr, wa min fitnatin-nāri wa ʿadhābin-nār, wa min sharri fitnatil-ghinā, wa aʿūdhu bika min fitnatil-faqr, wa aʿūdhu bika min fitnatil-masīḥid-dajjāl. Allāhummag-sil ʿannī khaṭāyāya bi-māʾith-thalji wal-barad, wa naqqi qalbī minal-khaṭāyā kamā naqqaytat-thawbal-abyaḍa minad-danas, wa bāʿid baynī wa bayna khaṭāyāya kamā bāʿadta baynal-mashriqi wal-maghrib.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ومسلم",
    "noteEs": "Bujari y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.",
    "explanationEs": "¡Oh Allah! Haz que Tu sustento lícito me sea suficiente frente a lo ilícito, y enriquéceme con Tu favor prescindiendo de cualquier otro fuera de Ti.",
    "latin": "Allāhummak-finī bi-ḥalālika ʿan ḥarāmika wa aghninī bi-faḍlika ʿamman siwāk.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي · حسن",
    "noteEs": "Tirmidhi · hasan",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَنْ أَخَذَ أَمْوَالَ النَّاسِ يُرِيدُ أَدَاءَهَا أَدَّى اللَّهُ عَنْهُ، وَمَنْ أَخَذَ يُرِيدُ إِتْلَافَهَا أَتْلَفَهُ اللَّهُ",
    "explanationEs": "«Quien toma dinero de la gente con intención de devolverlo, Dios lo devuelve por él; y quien lo toma con intención de arruinarlo, Dios lo arruinará».",
    "note": "البخاري ٢٣٨٧",
    "noteEs": "Bujari 2387",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ إِنْ كَانَ عَلَيَّ دَيْنٌ أَوْ حَقٌّ لِأَحَدٍ مِنْ عِبَادِكَ فَاقْضِهِ عَنِّي، وَيَسِّرْ لِي أَدَاءَ الْحُقُوقِ إِلَى أَهْلِهَا كَامِلَةً غَيْرَ مَنْقُوصَةٍ، وَأَعِنِّي عَلَى الْوَفَاءِ بِعُهُودِي وَوُعُودِي. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ، وَمِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ. وَلَا تَجْعَلْنِي سَبَبًا فِي ظُلْمِ أَحَدٍ، وَلَا فِي أَكْلِ حَقِّهِ بِالْبَاطِلِ، وَلَا فِي مَطْلٍ وَتَسْوِيفٍ لِمَنْ لَهُ عِنْدِي حَقٌّ وَأَنَا قَادِرٌ. وَبَاعِدْ بَيْنِي وَبَيْنَ الرِّبَا وَكُلِّ مُعَامَلَةٍ تُسْخِطُكَ، وَاكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ. وَمَنْ كَانَ لِي عِنْدَهُ حَقٌّ فَيَسِّرْ لَهُ الْأَدَاءَ، وَأَلْهِمْنِي الرِّفْقَ بِهِ وَالصَّبْرَ عَلَيْهِ، وَاجْعَلْنِي مِمَّنْ يَتَجَاوَزُ عَنِ الْمُعْسِرِ ابْتِغَاءَ مَرْضَاتِكَ. وَاجْعَلْ رِزْقِي عَوْنًا لِي عَلَى صِلَةِ رَحِمِي، وَإِكْرَامِ أَهْلِي، وَمُسَاعَدَةِ الْمُحْتَاجِينَ، وَفِعْلِ الْخَيْرِ. وَلَا تَجْعَلْنِي أَسْتَدِينُ إِلَّا لِحَاجَةٍ مَشْرُوعَةٍ مَعَ عَزْمٍ صَادِقٍ عَلَى السَّدَادِ، وَيَسِّرْ لِي أَنْ أَكْتُبَ مَا عَلَيَّ وَمَا لِي حِفْظًا لِلْحُقُوقِ وَدَفْعًا لِلنِّزَاعِ. يَا فَارِجَ الْهَمِّ، يَا كَاشِفَ الْغَمِّ، فَرِّجْ هَمِّي وَاكْشِفْ غَمِّي، وَاجْعَلْ لِي مِنْ كُلِّ ضِيقٍ مَخْرَجًا، وَمِنْ كُلِّ هَمٍّ فَرَجًا، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    "explanationEs": "¡Oh Allah! Si recae sobre mí alguna deuda o algún derecho de uno de Tus siervos, salda eso por mí; facilítame devolver los derechos a sus dueños completos y sin merma, y ayúdame a cumplir mis compromisos y mis promesas. ¡Oh Allah! Me refugio en Ti del pecado y de la deuda, de la opresión de la deuda y del dominio de los hombres. No hagas que sea causa de opresión hacia nadie, ni de despojar a nadie de su derecho con falsedad, ni de demorar y dilatar el pago a quien tiene un derecho sobre mí cuando yo puedo cumplirlo. Aléjame de la usura y de toda transacción que Te disguste, y que me baste lo que Tú has hecho lícito frente a lo que has prohibido. A quien me deba algún derecho, facilítale el pago; inspírame la amabilidad con él y la paciencia hacia él, y hazme de quienes perdonan al deudor en apuros buscando Tu complacencia. Haz que mi sustento sea una ayuda para fortalecer mis lazos familiares, honrar a mi familia, socorrer a los necesitados y hacer el bien. No hagas que me endeude sino por una necesidad lícita y con firme intención de saldar, y facilítame anotar lo que debo y lo que me deben, para preservar los derechos y evitar disputas. ¡Oh Aquel que alivia la preocupación, oh Aquel que disipa la angustia! Alivia mi preocupación, disipa mi angustia, y haz para mí de toda estrechez una salida y de toda preocupación un alivio; ciertamente, Tú tienes poder sobre todas las cosas.",
    "latin": "Allāhumma in kāna ʿalayya daynun aw ḥaqqun li-aḥadin min ʿibādika faqḍihi ʿannī, wa yassir lī adāʾal-ḥuqūqi ilā ahlihā kāmilatan ghayra manqūṣah, wa aʿinnī ʿalal-wafāʾi bi-ʿuhūdī wa wuʿūdī. Allāhumma innī aʿūdhu bika minal-maʾthami wal-maghram, wa min ghalabatid-dayni wa qahrir-rijāl. Wa lā tajʿalnī sababan fī ẓulmi aḥad, wa lā fī akli ḥaqqihi bil-bāṭil, wa lā fī maṭlin wa taswīfin li-man lahu ʿindī ḥaqqun wa ana qādir. Wa bāʿid baynī wa baynar-ribā wa kulli muʿāmalatin tuskhiṭuk, wak-finī bi-ḥalālika ʿan ḥarāmik. Wa man kāna lī ʿindahu ḥaqqun fa-yassir lahul-adāʾ, wa alhimnīr-rifqa bihi waṣ-ṣabra ʿalayh, wajʿalnī mimman yatajāwazu ʿanil-muʿsiri ibtighāʾa marḍātik. Wajʿal rizqī ʿawnan lī ʿalā ṣilati raḥimī, wa ikrāmi ahlī, wa musāʿadatil-muḥtājīn, wa fiʿlil-khayr. Wa lā tajʿalnī astadīnu illā li-ḥājatin mashrūʿatin maʿa ʿazmin ṣādiqin ʿalas-sadād, wa yassir lī an aktuba mā ʿalayya wa mā lī ḥifẓan lil-ḥuqūqi wa dafʿan lin-nizāʿ. Yā Fārijal-hamm, yā Kāshifal-ghamm, farrij hammī wak-shif ghammī, wajʿal lī min kulli ḍīqin makhrajā, wa min kulli hammin farajā, innaka ʿalā kulli shayʾin qadīr.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ مَالِكَ المُلْكِ تُؤْتِي المُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ المُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ بِيَدِكَ الخَيْرُ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَحْمَنَ الدُّنْيَا وَالآخِرَةِ تُعْطِيهِمَا مَنْ تَشَاءُ وَتَمْنَعُ مِنْهُمَا مَنْ تَشَاءُ، ارْحَمْنِي رَحْمَةً تُغْنِينِي بِهَا عَنْ رَحْمَةِ مَنْ سِوَاكَ.",
    "explanationEs": "¡Oh Allah, Soberano del dominio! Concedes el dominio a quien quieres y se lo quitas a quien quieres; honras a quien quieres y humillas a quien quieres. En Tu mano está todo bien. Ciertamente, Tú tienes poder sobre todas las cosas. ¡Misericordioso de esta vida y de la otra! Concedes ambas a quien quieres y se las niegas a quien quieres. Ten misericordia de mí con una misericordia que me haga prescindir de la misericordia de cualquiera fuera de Ti.",
    "latin": "Allāhumma Mālikal-mulki tuʾtil-mulka man tashāʾu wa tanziʿul-mulka mimman tashāʾu wa tuʿizzu man tashāʾu wa tudhillu man tashāʾu biyadikal-khayru innaka ʿalā kulli shayʾin qadīr. Raḥmānad-dunyā wal-ākhirati tuʿṭīhimā man tashāʾu wa tamnaʿu minhumā man tashāʾu, irḥamnī raḥmatan tughnīnī bihā ʿan raḥmati man siwāk.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "يَا ذَا الجَلَالِ وَالإِكْرَامِ، يَا قَاضِيَ الحَاجَاتِ، يَا أَرْحَمَ الرَّاحِمِينَ، يَا حَيُّ يَا قَيُّومُ، لَا إِلَهَ إِلَّا أَنْتَ المَلِكُ الحَقُّ المُبِينُ. اللَّهُمَّ إِنِّي أَحْمَدُكَ حَمْدًا كَثِيرًا وَأَشْكُرُكَ شُكْرًا كَثِيرًا يَلِيقُ بِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ. اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ. يَا اللَّهُ، يَا رَبُّ، يَا حَيُّ يَا قَيُّومُ، يَا ذَا الجَلَالِ وَالإِكْرَامِ، أَسْأَلُكَ بِاسْمِكَ العَظِيمِ الأَعْظَمِ أَنْ تَرْزُقَنِي رِزْقًا وَاسِعًا حَلَالًا طَيِّبًا، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "«¡Oh Poseedor de la Majestad y la Generosidad!, ¡Oh Cumplidor de las necesidades!, ¡Oh el más Misericordioso de los misericordiosos!, ¡Oh Viviente, Oh Sustentador!, no hay divinidad excepto Tú, el Rey, la Verdad Evidente. \n\nOh Allah, Te alabo con abundante alabanza y Te agradezco con abundante agradecimiento, como corresponde a la majestad de Tu Rostro y a la grandeza de Tu soberanía. \n\nOh Allah, haz que me baste lo lícito que Tú me concedes para no recurrir a lo ilícito, y enriquéceme con Tu favor para no necesitar de nadie más que de Ti. \n\n¡Oh Allah, Oh Señor, Oh Viviente, Oh Sustentador!, ¡Oh Poseedor de la Majestad y la Generosidad!, Te pido por Tu Nombre Grandioso, el más Grande, que me concedas un sustento amplio, lícito y puro, por Tu misericordia, ¡Oh el más Misericordioso de los misericordiosos!».",
    "latin": "Yā Dhal-Jalāli wal-Ikrām, yā Qāḍiyal-ḥājāt, yā Arḥamar-rāḥimīn, yā Ḥayyu yā Qayyūm, lā ilāha illā Antal-Malikul-Ḥaqqul-Mubīn. Allāhumma innī aḥmaduka ḥamdan kathīrā, wa ashkuruka shukran kathīrā, yalīqu bi-jalāli wajhika wa ʿaẓīmi sulṭānik. Allāhummak-finī bi-ḥalālika ʿan ḥarāmika wa aghninī bi-faḍlika ʿamman siwāk. Yā Allāh, yā Rabb, yā Ḥayyu yā Qayyūm, yā Dhal-Jalāli wal-Ikrām, asʾaluka bis-mikal-ʿaẓīmil-aʿẓam an tarzuqanī rizqan wāsiʿan ḥalālan ṭayyiban, bi-raḥmatika yā Arḥamar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "يَا رَبِّ، أَنَا تَعِبْتُ وَمَا لِي غَيْرُكَ، فَرِّجْ هَمِّي، وَيَسِّرْ أَمْرِي، وَافْتَحْ لِي بَابًا مِنْ عِنْدِكَ مَا كُنْتُ أَتَوَقَّعُهُ.",
    "explanationEs": "¡Señor mío! Estoy cansado y no tengo a nadie más que a Ti. Alivia mis preocupaciones, facilita mis asuntos y ábreme una puerta de Tu parte que jamás habría imaginado.",
    "latin": "Yā Rabbī, anā taʿibtu wa mā lī ghayruk, farrij hammī, wa yassir amrī, waftaḥ lī bāban min ʿindika mā kuntu atawaqqaʿuh.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_house",
  "titleAr": "أطلب منزلاً مناسباً",
  "titleEs": "Busco una vivienda adecuada",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَٱللَّهُ جَعَلَ لَكُم مِّنۢ بُيُوتِكُمۡ سَكَنٗا وَجَعَلَ لَكُم مِّن جُلُودِ ٱلۡأَنۡعَٰمِ بُيُوتٗا تَسۡتَخِفُّونَهَا يَوۡمَ ظَعۡنِكُمۡ وَيَوۡمَ إِقَامَتِكُمۡ وَمِنۡ أَصۡوَافِهَا وَأَوۡبَارِهَا وَأَشۡعَارِهَآ أَثَٰثٗا وَمَتَٰعًا إِلَىٰ حِينٖ ٨٠﴾",
    "explanationEs": "Dios hizo que sus viviendas sean para ustedes un lugar de sosiego. Puso a su disposición el cuero de los rebaños para que hagan con él sus tiendas, las cuales son fáciles de transportar los días que viajan o acampan. También de su lana, pelo y crin hacen utensilios y alfombras con las que hacen confortable esta vida.",
    "note": "النحل ٨٠",
    "noteEs": "Corán 16:80",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَقُل رَّبِّ أَنزِلۡنِي مُنزَلٗا مُّبَارَكٗا وَأَنتَ خَيۡرُ ٱلۡمُنزِلِينَ ٢٩﴾",
    "explanationEs": "Y di: “¡Señor mío! Hazme llegar a un destino bendito, pues Tú eres Quien mejor hace llegar a destino”.",
    "note": "المؤمنون ٢٩",
    "noteEs": "Corán 23:29",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ عَبْدُكَ وَنَبِيُّكَ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا عَاذَ بِهِ عَبْدُكَ وَنَبِيُّكَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ وَأَسْأَلُكَ أَنْ تَجْعَلَ كُلَّ قَضَاءٍ قَضَيْتَهُ لِي خَيْرًا.",
    "explanationEs": "¡Oh Allah! Te pido todo el bien, el presente y el futuro, lo que conozco y lo que ignoro. Me refugio en Ti de todo el mal, el presente y el futuro, lo que conozco y lo que ignoro. Te pido lo mejor de lo que Te pidió Tu siervo y Profeta, y me refugio en Ti del mal del que se refugió Tu siervo y Profeta. Te pido el Paraíso y lo que acerque a él de palabras o acciones, y me refugio en Ti del Fuego y lo que acerque a él. Y Te pido que hagas que cada decreto que hayas decretado para mí sea un bien.",
    "latin": "Allāhumma innī asʾaluka minal-khayri kullih ʿājilihī wa ājilih, mā ʿalimtu minhu wa mā lam aʿlam, wa aʿūdhu bika minash-sharri kullih ʿājilihī wa ājilih, mā ʿalimtu minhu wa mā lam aʿlam. Allāhumma innī asʾaluka min khayri mā saʾalaka ʿabduka wa nabiyyuk, wa aʿūdhu bika min sharri mā ʿādha bihī ʿabduka wa nabiyyuk. Allāhumma innī asʾalukal-jannata wa mā qarraba ilayhā min qawlin aw ʿamal, wa aʿūdhu bika minan-nāri wa mā qarraba ilayhā min qawlin aw ʿamal, wa asʾaluka an tajʿala kulla qaḍāʾin qaḍaytahū lī khayrā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "ابن ماجه ٣٨٤٦ · صحيح",
    "noteEs": "Ibn Mayah 3846 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي",
    "explanationEs": "¡Oh Allah! Guíame y dame acierto.",
    "latin": "Allāhumma-hdinī wa saddidnī.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم",
    "noteEs": "Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
    "explanationEs": "En el nombre de Allah, me encomiendo a Allah; no hay fuerza ni poder sino en Allah.",
    "latin": "Bismillāhi, tawakkaltu ʿalā Allāh, wa lā ḥawla wa lā quwwata illā billāh.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود ٥٠٩٥ · صحيح",
    "noteEs": "Abu Dawud 5095 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ، أَوْ أُضَلَّ، أَوْ أَزِلَّ، أَوْ أُزَلَّ، أَوْ أَظْلِمَ، أَوْ أُظْلَمَ، أَوْ أَجْهَلَ، أَوْ يُجْهَلَ عَلَيَّ.",
    "explanationEs": "¡Oh Allah! Me refugio en Ti para no extraviarme ni ser extraviado, no resbalar (cometer falta) ni ser hecho resbalar, no oprimir ni ser oprimido, y no actuar con ignorancia ni ser tratado con ignorancia.",
    "latin": "Allāhumma innī aʿūdhu bika an aḍilla, aw uḍalla, aw azilla, aw uzalla, aw aẓlima, aw uẓlama, aw ajhala, aw yujhala ʿalayy.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود ٥٠٩٤ · صحيح",
    "noteEs": "Abu Dawud 5094 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَرْضِنَا بِقَضَائِكَ وَبِمَا قَسَمْتَهُ لَنَا، وَاجْعَلْنَا مِنَ الْحَامِدِينَ لَكَ فِي السَّرَّاءِ وَالضَّرَّاءِ، اللَّهُمَّ يَا مَنْ لُطْفُهُ بِخَلْقِهِ شَامِلٌ، وَخَيْرُهُ لِعَبْدِهِ وَاصِلٌ، لَا تُخْرِجْنِي وَذُرِّيَّتِي وَأَهْلِي وَأَحِبَّائِي مِنْ دَائِرَةِ أَلْطَافِكَ، وَآمِنَّا مِنْ كُلِّ مَا نَخَافُ، وَكُنْ لَنَا بِلُطْفِكَ الْخَفِيِّ",
    "explanationEs": "«Oh Allah, haznos conformes con tu decreto y con lo que nos has repartido, y haznos de quienes te alaban en la prosperidad y en la adversidad. Oh Allah, Aquel cuya bondad abarca a su creación y cuyo bien llega a su siervo: no me excluyas, ni a mi descendencia, mi familia y mis seres queridos, del círculo de tus favores; protégenos de todo lo que tememos y está con nosotros con tu bondad sutil».",
    "latin": "Allāhumma arḍinā biqaḍāʾik wa bimā qasamtahū lanā, wajʿalnā minal-ḥāmidīna laka fis-sarrāʾi waḍ-ḍarrāʾ. Allāhumma yā man luṭfuhū bikhalqihī shāmil, wa khayruhū liʿabdihī wāṣil, lā tukhrijnī wa dhurriyyatī wa ahlī wa aḥibbāʾī min dāʾirati alṭāfik, wa āminnā min kulli mā nakhāf, wa kun lanā biluṭfikal-khafiyy.",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ أَلْهِمْنَا فِي أَمْرِنَا الصَّوَابَ، وَيَسِّرْ لَنَا فِي كُلِّ مَسْأَلَةٍ جَوَابًا، وَنَجِّنَا مِنْ كُلِّ أَلْوَانِ العَذَابِ، وَبَيِّضْ وُجُوهَنَا يَوْمَ يَشْتَدُّ الحِسَابُ، وَزَيِّنْ مَجْلِسَنَا بِخَيْرِ الأَصْحَابِ، وَاجْعَلْ دُعَاءَنَا دُعَاءً مُسْتَجَابًا.",
    "explanationEs": "¡Oh Allah! Inspíranos lo correcto en nuestros asuntos, facilítanos encontrar una respuesta en cada cuestión, sálvanos de todas las formas de castigo, ilumina nuestros rostros el día en que el Juicio sea difícil, adorna nuestras reuniones con los mejores compañeros y haz que nuestras súplicas sean respondidas.",
    "latin": "Allāhumma alhimnā fī amrināṣ-ṣawāb, wa yassir lanā fī kulli masʾalatin jawābā, wa najjinā min kulli alwānil-ʿadhāb, wa bayyiḍ wujūhanā yawma yashtaddul-ḥisāb, wa zayyin majlisanā bi-khayril-aṣḥāb, waj-ʿal duʿāʾanā duʿāʾan mustajābā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَتَوَكَّلُ عَلَيْكَ فِي أُمُورِي كُلِّهَا، وَأُفَوِّضُ إِلَيْكَ شَأْنِي، فَأَنْتَ رَبِّي وَمَالِكُ أَمْرِي. اللَّهُمَّ لَا تَكِلْنِي إِلَى نَفْسِي، وَأَعِنِّي عَلَى الْأَخْذِ بِالْأَسْبَابِ الْمَشْرُوعَةِ، مَعَ صِدْقِ الِاعْتِمَادِ عَلَيْكَ. إِنْ تَيَسَّرَ لِي أَمْرٌ فَلَكَ الْحَمْدُ، وَإِنْ تَعَسَّرَ فَارْزُقْنِي الصَّبْرَ وَحُسْنَ التَّصَرُّفِ. وَاجْعَلْ قَلْبِي مُطْمَئِنًّا بِقَضَائِكَ، وَاثِقًا بِحِكْمَتِكَ وَرَحْمَتِكَ. حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ. اللَّهُمَّ إِنِّي بَرِئْتُ مِنْ حَوْلِي وَقُوَّتِي إِلَى حَوْلِكَ وَقُوَّتِكَ، وَاعْتَصَمْتُ بِكَ فِي أَمْرِي كُلِّهِ، فَأَنْتَ ثِقَتِي إِذَا انْقَطَعَتِ الْأَسْبَابُ، وَرَجَائِي إِذَا ضَاقَتِ الْأَبْوَابُ، فَكُنْ لِي وَكِيلًا وَنَصِيرًا، فَإِنَّكَ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ. وَأَنْتَ حَسْبِي، وَكَفَى بِكَ وَكِيلًا.",
    "explanationEs": "¡Oh Allah! Confío en Ti en todos mis asuntos y Te encomiendo mi situación, pues Tú eres mi Señor y Quien tiene el dominio de mis asuntos. No me abandones a mí mismo y ayúdame a utilizar los medios lícitos, manteniendo una confianza sincera en Ti. Si algo se facilita para mí, a Ti pertenece toda alabanza; y si se dificulta, concédeme paciencia y buen juicio. Haz que mi corazón encuentre tranquilidad en Tu decreto y confíe en Tu sabiduría y misericordia. «Allah me basta; no hay más dios que Él. En Él confío, y Él es el Señor del Trono grandioso». Oh Allah, me desentiendo de mi propia fuerza y capacidad y me acojo a Tu fuerza y Tu capacidad; me aferro a Ti en todos mis asuntos, pues Tú eres mi confianza cuando se agotan los medios y mi esperanza cuando se cierran las puertas. Sé, pues, mi Guardián y mi Auxiliador, porque Tú eres el mejor Protector y el mejor Auxiliador. Tú me bastas, y Tú eres suficiente como Guardián.",
    "latin": "Allāhumma innī atawakkalu ʿalayka fī umūrī kullihā, wa-ufawwiḍu ilayka shaʾnī, fa-Anta rabbī wa-māliku amrī. Allāhumma lā takilnī ilā nafsī, wa-aʿinnī ʿalā al-akhdhi bil-asbābi al-mashrūʿah, maʿa ṣidqi al-iʿtimādi ʿalayk. In tayassara lī amrun fa-laka al-ḥamd, wa-in taʿassara farzuqnī aṣ-ṣabra wa-ḥusna at-taṣarruf. Wajʿal qalbī muṭmaʾinnan bi-qaḍāʾika, wāthiqan bi-ḥikmatika wa-raḥmatik. Ḥasbiya Allāhu lā ilāha illā huwa, ʿalayhi tawakkaltu wa huwa Rabbu al-ʿarshi al-ʿaẓīm. Allāhumma innī bariʾtu min ḥawlī wa quwwatī ilā ḥawlika wa quwwatik, waʿtaṣamtu bika fī amrī kullih, fa-Anta thiqatī idhā inqaṭaʿat al-asbāb, wa rajāʾī idhā ḍāqat al-abwāb; fa-kun lī wakīlan wa naṣīrā, fa-innaka niʿma al-Mawlā wa niʿma an-Naṣīr. Wa Anta ḥasbī, wa kafā bika wakīlā.",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ إِنِّي أَحْتَاجُ إِلَى هِدَايَتِكَ فِي كُلِّ وَقْتٍ، فَلَا تَحْرِمْنِي نُورَ الْعِلْمِ وَصَوَابَ الْعَمَلِ. اللَّهُمَّ عَلِّمْنِي مَا يَنْفَعُنِي، وَانْفَعْنِي بِمَا عَلَّمْتَنِي، وَزِدْنِي عِلْمًا نَافِعًا. لَا تَجْعَلْنِي أَغْتَرُّ بِمَعْرِفَتِي، وَذَكِّرْنِي بِحُدُودِ عِلْمِي وَضَعْفِ فَهْمِي. وَارْزُقْنِي التَّوَاضُعَ لِلْحَقِّ، وَالْعَمَلَ بِمَا أَعْلَمُ، وَالْإِخْلَاصَ فِي طَلَبِ رِضَاكَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا. اللَّهُمَّ فَقِّهْنِي فِي الدِّينِ، وَاجْعَلْ عِلْمِي حُجَّةً لِي لَا عَلَيَّ، وَاجْعَلْهُ سَبَبًا لِخَشْيَتِكَ وَالْقُرْبِ مِنْكَ، فَإِنَّمَا يَخْشَاكَ مِنْ عِبَادِكَ الْعُلَمَاءُ. وَاجْعَلْنِي مِمَّنْ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ، وَعَلِّمْنِي مَا جَهِلْتُ، وَذَكِّرْنِي مِنْهُ مَا نَسِيتُ.",
    "explanationEs": "¡Oh Allah! Necesito Tu guía en todo momento; no me prives de la luz del conocimiento ni de la rectitud en mis obras. Enséñame aquello que me beneficia, hazme beneficiarme de lo que me has enseñado y aumenta mi conocimiento beneficioso. No permitas que me envanezca por lo que sé; hazme consciente de los límites de mi conocimiento y de las limitaciones de mi comprensión. Concédeme humildad ante la verdad, capacidad para actuar según lo que conozco y sinceridad al buscar Tu complacencia. Oh Allah, me refugio en Ti de un conocimiento que no beneficia, de un corazón que no se humilla, de un alma que no se sacia y de una súplica que no es respondida. Oh Allah, dame comprensión profunda de la religión, haz que mi conocimiento sea un argumento a mi favor y no en mi contra, y que sea causa de temerte y acercarme a Ti, pues de entre Tus siervos solo Te temen de verdad los que tienen conocimiento. Hazme de quienes escuchan la palabra y siguen lo mejor de ella, y enséñame lo que ignoro y recuérdame lo que he olvidado.",
    "latin": "Allāhumma innī aḥtāju ilā hidāyatika fī kulli waqt, fa-lā taḥrimnī nūra al-ʿilmi wa-ṣawāba al-ʿamal. Allāhumma ʿallimnī mā yanfaʿunī, wanfaʿnī bimā ʿallamtanī, wa-zidnī ʿilman nāfiʿan. Lā tajʿalnī aghtarru bi-maʿrifatī, wa-dhakkirnī bi-ḥudūdi ʿilmī wa-ḍaʿfi fahmī. Warzuqnī at-tawāḍuʿa lil-ḥaqq, wal-ʿamala bimā aʿlam, wal-ikhlāṣa fī ṭalabi riḍāk. Allāhumma innī aʿūdhu bika min ʿilmin lā yanfaʿ, wa min qalbin lā yakhshaʿ, wa min nafsin lā tashbaʿ, wa min daʿwatin lā yustajābu lahā. Allāhumma faqqihnī fī ad-dīn, wajʿal ʿilmī ḥujjatan lī lā ʿalayya, wajʿalhu sababan li-khashyatika wal-qurbi mink, fa-innamā yakhshāka min ʿibādika al-ʿulamāʾ. Wajʿalnī mimman yastamiʿūna al-qawla fa-yattabiʿūna aḥsanah, wa ʿallimnī mā jahilt, wa dhakkirnī minhu mā nasīt.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_new_country",
  "titleAr": "أريد الاستقرار في بلد جديد",
  "titleEs": "Quiero establecerme en un país nuevo",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِذۡ قَالَ إِبۡرَٰهِـۧمُ رَبِّ ٱجۡعَلۡ هَٰذَا بَلَدًا ءَامِنٗا وَٱرۡزُقۡ أَهۡلَهُۥ مِنَ ٱلثَّمَرَٰتِ مَنۡ ءَامَنَ مِنۡهُم بِٱللَّهِ وَٱلۡيَوۡمِ ٱلۡأٓخِرِۚ قَالَ وَمَن كَفَرَ فَأُمَتِّعُهُۥ قَلِيلٗا ثُمَّ أَضۡطَرُّهُۥٓ إِلَىٰ عَذَابِ ٱلنَّارِۖ وَبِئۡسَ ٱلۡمَصِيرُ ١٢٦﴾",
    "explanationEs": "Y [recuerden] cuando Abraham dijo: “¡Señor mío! Haz de esta ciudad [La Meca] un lugar seguro, y beneficia con frutos a los pobladores que creen en Dios y en el Día del Juicio Final”. Dijo [Dios]: “[Pero] al que rechace la verdad lo dejaré disfrutar por un tiempo, y después lo conduciré al castigo del Fuego. ¡Qué pésimo destino!”",
    "note": "البقرة ١٢٦",
    "noteEs": "Corán 2:126",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَقُل رَّبِّ أَدۡخِلۡنِي مُدۡخَلَ صِدۡقٖ وَأَخۡرِجۡنِي مُخۡرَجَ صِدۡقٖ وَٱجۡعَل لِّي مِن لَّدُنكَ سُلۡطَٰنٗا نَّصِيرٗا ٨٠﴾",
    "explanationEs": "Di: “¡Señor mío! Concédeme una entrada y una salida dignas [en todos los asuntos de mi vida], y concédeme los medios para lograr el éxito”.",
    "note": "الإسراء ٨٠",
    "noteEs": "Corán 17:80",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ.",
    "explanationEs": "Encomiendo a Allah tu religión, tu fidelidad y las últimas de tus obras.",
    "latin": "Astawdiʿu Allāha dīnaka, wa amānataka, wa khawātīma ʿamalik.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود ٢٦٠٠ · صحيح",
    "noteEs": "Abu Dawud 2600 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "زَوَّدَكَ اللَّهُ التَّقْوَى، وَغَفَرَ ذَنْبَكَ، وَيَسَّرَ لَكَ الخَيْرَ حَيْثُ مَا كُنْتَ.",
    "explanationEs": "Que Allah te provea de piedad, perdone tu pecado y te facilite el bien dondequiera que estés.",
    "latin": "Zawwadaka Allāhu at-taqwā, wa ghafara dhanbaka, wa yassara laka al-khayra ḥaythu mā kunt.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي ٣٤٤٤ · حسن صحيح",
    "noteEs": "Tirmidhi 3444 · hasan sahih",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ.",
    "explanationEs": "Os encomiendo a Allah, Aquel ante Quien los depósitos encomendados nunca se pierden.",
    "latin": "Astawdiʿukumu Allāha alladhī lā taḍīʿu wadāʾiʿuh.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "ابن ماجه ٢٨٢٥ · صحيح",
    "noteEs": "Ibn Mayah 2825 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "اللَّهُمَّ اجْعَلْ لِي فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا، وَمِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ شِمَالِي نُورًا، وَمِنْ بَيْنِ يَدَيَّ نُورًا، وَمِنْ خَلْفِي نُورًا، وَاجْعَلْ فِي نَفْسِي نُورًا، وَأَعْظِمْ لِي نُورًا.",
    "explanationEs": "«Oh Allah, pon en mi corazón luz, en mi lengua luz, en mi oído luz, en mi vista luz, por encima de mí luz, por debajo de mí luz, a mi derecha luz, a mi izquierda luz, delante de mí luz, detrás de mí luz, pon en mi alma luz, y aumenta mi luz».",
    "latin": "Allāhummaj-ʿal fī qalbī nūran, wa fī lisānī nūran, wa fī samʿī nūran, wa fī baṣarī nūran, wa min fawqī nūran, wa min taḥtī nūran, wa ʿan yamīnī nūran, wa ʿan shimālī nūran, wa min bayni yadayya nūran, wa min khalfī nūran, waj-ʿal fī nafsī nūran, wa aʿẓim lī nūran.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ومسلم",
    "noteEs": "Bujari y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِذَا نَزَلَتْ بِي الشَّدَائِدُ فَاجْعَلْ قَلْبِي ثَابِتًا عَلَى الْإِيمَانِ، وَاجْعَلْنِي أَرْجُو رَحْمَتَكَ وَأَحْسِنُ الظَّنَّ بِكَ. اللَّهُمَّ لَا تَجْعَلِ الْبَلَاءَ سَبَبًا لِبُعْدِي عَنْ طَاعَتِكَ، بَلِ اجْعَلْهُ سَبَبًا لِرُجُوعِي إِلَيْكَ وَتَجْدِيدِ تَوْبَتِي. إِذَا ضَاقَ صَدْرِي فَذَكِّرْنِي بِذِكْرِكَ، وَإِذَا أَحْزَنَنِي أَمْرٌ فَأَلْهِمْنِي الصَّبْرَ وَحُسْنَ الِاحْتِسَابِ، وَإِذَا عَجَزْتُ عَنْ فَهْمِ مَا يَحْدُثُ فَارْزُقْنِي التَّسْلِيمَ لِحُكْمِكَ. اللَّهُمَّ إِنِّي أُحِبُّ رِضَاكَ، فَلَا تَجْعَلْنِي أَعْتَرِضُ عَلَى قَدَرِكَ، وَأَعِنِّي عَلَى الصَّبْرِ وَالدُّعَاءِ وَالْعَمَلِ بِالْأَسْبَابِ. وَاجْعَلْ عَاقِبَةَ أَمْرِي خَيْرًا، وَارْزُقْنِي فَرَجًا وَعَافِيَةً وَقَلْبًا مُطْمَئِنًّا. وَأَسْأَلُكَ أَنْ تَجْعَلَ بَلَائِي كَفَّارَةً لِذُنُوبِي، وَرِفْعَةً لِدَرَجَتِي، وَتَطْهِيرًا لِقَلْبِي.",
    "explanationEs": "¡Oh, Allah! Cuando me sobrevengan las dificultades, haz que mi corazón permanezca firme en la fe, que espere Tu misericordia y tenga una buena opinión de Ti. No permitas que las pruebas me alejen de Tu obediencia; haz que sean una ocasión para regresar a Ti y renovar mi arrepentimiento. Cuando mi pecho se estreche, recuérdame Tu recuerdo; cuando algo me entristezca, inspírame paciencia y la esperanza de recibir recompensa; y cuando no comprenda lo que sucede, concédeme aceptar Tu decreto. Amo aquello que Te complace, así que no permitas que me oponga a Tu decreto. Ayúdame a ser paciente, a suplicarte y a tomar los medios necesarios. Haz que el desenlace de mis asuntos sea bueno y concédeme alivio, bienestar y un corazón sereno. Y Te pido que hagas de mi prueba una expiación de mis pecados, una elevación de mi rango y una purificación de mi corazón.",
    "latin": "Allāhumma idhā nazalat bī ash-shadāʾidu fajʿal qalbī thābitan ʿalā al-īmān, wajʿalnī arjū raḥmataka wa-uḥsinu aẓ-ẓanna bik. Allāhumma lā tajʿali al-balāʾa sababan li-buʿdī ʿan ṭāʿatik, bal ijʿalhu sababan li-rujūʿī ilayka wa-tajdīdi tawbatī. Idhā ḍāqa ṣadrī fa-dhakkirnī bi-dhikrik, wa-idhā aḥzananī amrun fa-alhimnī aṣ-ṣabra wa-ḥusna al-iḥtisāb, wa-idhā ʿajaztu ʿan fahmi mā yaḥduthu farzuqnī at-taslīma li-ḥukmik. Allāhumma innī uḥibbu riḍāk, fa-lā tajʿalnī aʿtariḍu ʿalā qadarik, wa-aʿinnī ʿalā aṣ-ṣabri wad-duʿāʾi wal-ʿamali bil-asbāb. Wajʿal ʿāqibata amrī khayran, warzuqnī farajan wa-ʿāfiyatan wa-qalban muṭmaʾinnan. Wa asʾaluka an tajʿala balāʾī kaffāratan li-dhunūbī, wa rifʿatan li-darajatī, wa taṭhīran li-qalbī.",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ إِنَّكَ تَعْلَمُ وَلَا أَعْلَمُ، وَتَقْدِرُ وَلَا أَقْدِرُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، فَاخْتَرْ لِي مَا فِيهِ صَلَاحُ دِينِي وَدُنْيَايَ وَعَاقِبَةُ أَمْرِي، وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَاصْرِفْنِي عَمَّا فِيهِ شَرٌّ لِي وَاصْرِفْهُ عَنِّي، وَأَرْضِنِي بِمَا قَدَّرْتَ. اللَّهُمَّ إِنِّي أَعْتَصِمُ بِكَ وَأَتَوَكَّلُ عَلَيْكَ وَأُفَوِّضُ أَمْرِي إِلَيْكَ، فَلَا تَكِلْنِي إِلَى نَفْسِي وَلَا إِلَى أَحَدٍ مِنْ خَلْقِكَ. وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، وَاشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَافْتَحْ لِي أَبْوَابَ رَحْمَتِكَ، وَارْزُقْنِي الْفَهْمَ وَالسَّدَادَ وَالتَّوْفِيقَ، وَاهْدِنِي إِلَى مَا تُحِبُّ وَتَرْضَى مِنَ الْأَقْوَالِ وَالْأَعْمَالِ، وَاجْعَلْ عَاقِبَةَ أَمْرِي إِلَى خَيْرٍ. اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا. وَلَا تَجْعَلْ عَجْزِي أَوْ كَسَلِي سَبَبًا لِحِرْمَانِي مِنْ فَضْلِكَ، وَأَعِنِّي عَلَى اسْتِشَارَةِ أَهْلِ الْعِلْمِ وَالنُّصْحِ، وَاحْفَظْنِي مِنَ الْعُجْبِ بِرَأْيِي، وَقِنِي النَّدَمَ عَلَى مَا فَاتَ. وَاجْعَلْ قَضَاءَكَ فِيَّ خَيْرًا، وَارْزُقْنِي بَعْدَ الْقَضَاءِ بَرْدَ الْعَيْشِ، وَلَذَّةَ النَّظَرِ إِلَى وَجْهِكَ الْكَرِيمِ، وَشَوْقًا إِلَى لِقَائِكَ فِي غَيْرِ ضَرَّاءَ مُضِرَّةٍ وَلَا فِتْنَةٍ مُضِلَّةٍ.",
    "explanationEs": "¡Oh Allah! Tú sabes y yo no sé, Tú puedes y yo no puedo, y Tú eres el Conocedor de lo oculto. Elige para mí lo que contenga el bien de mi religión, de mi mundo y el desenlace de mi asunto; facilítamelo y bendícemelo; aparta de mí lo que sea un mal para mí y aparta ese mal de mí, y hazme quedar complacido con lo que has decretado. ¡Oh Allah! Me aferro a Ti, confío en Ti y Te encomiendo mi asunto; no me encomiendes a mí mismo ni a ninguna de Tus criaturas. Rectifica toda mi condición, expande mi pecho, facilita mi asunto, ábreme las puertas de Tu misericordia, concédeme comprensión, acierto y éxito, y guíame hacia lo que amas y Te complace en palabras y obras; haz que el desenlace de mi asunto sea bueno. ¡Oh Allah! Nada es fácil salvo lo que Tú haces fácil, y Tú, si quieres, haces llano lo áspero. No hagas que mi incapacidad o mi pereza sean causa de que me prives de Tu favor; ayúdame a consultar a la gente de ciencia y buen consejo, presérvame de la vanidad de mi propia opinión y del pesar por lo que ya pasó. Haz que Tu decreto sobre mí sea un bien, concédeme tras el decreto una vida serena, el deleite de contemplar Tu noble Rostro y el anhelo de encontrarte, sin un daño que dañe ni una tentación que extravíe.",
    "latin": "Allāhumma innaka taʿlamu wa lā aʿlamu, wa taqdiru wa lā aqdiru, wa Anta ʿAllāmul-ghuyūb, fakhtar lī mā fīhi ṣalāḥu dīnī wa dunyāya wa ʿāqibatu amrī, wa yassirhu lī thumma bārik lī fīh, waṣrifnī ʿammā fīhi sharrun lī waṣrifhu ʿannī, wa arḍinī bi-mā qaddart. Allāhumma innī aʿtaṣimu bika wa atawakkalu ʿalayka wa ufawwiḍu amrī ilayk, fa-lā takilnī ilā nafsī wa lā ilā aḥadin min khalqik. Wa aṣliḥ lī shaʾnī kullah, washraḥ lī ṣadrī, wa yassir lī amrī, waftaḥ lī abwāba raḥmatik, warzuqnil-fahma was-sadāda wat-tawfīq, wahdinī ilā mā tuḥibbu wa tarḍā minal-aqwāli wal-aʿmāl, wajʿal ʿāqibata amrī ilā khayr. Allāhumma lā sahla illā mā jaʿaltahū sahlan, wa Anta tajʿalul-ḥazna idhā shiʾta sahlan. Wa lā tajʿal ʿajzī aw kasalī sababan li-ḥirmānī min faḍlik, wa aʿinnī ʿalā istishārati ahlil-ʿilmi wan-nuṣḥ, waḥfaẓnī minal-ʿujbi bi-raʾyī, wa qinin-nadama ʿalā mā fāt. Wajʿal qaḍāʾaka fiyya khayran, warzuqnī baʿdal-qaḍāʾi bardal-ʿaysh, wa ladhdhatan-naẓari ilā wajhikal-karīm, wa shawqan ilā liqāʾika fī ghayri ḍarrāʾa muḍirrah wa lā fitnatin muḍillah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "إِلَهِي، إِلَيْكَ أَلْجَأُ إِذَا ضَاقَتْ بِيَ الْأَرْضُ بِمَا رَحُبَتْ، وَبِكَ أَعْتَصِمُ إِذَا اشْتَدَّتْ عَلَيَّ الْفِتَنُ، فَإِنَّهُ لَا مَلْجَأَ وَلَا مَنْجَى مِنْكَ إِلَّا إِلَيْكَ. أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِيَ الْأَمَّارَةِ بِالسُّوءِ، وَمِنْ شَرِّ الشَّيْطَانِ وَهَمَزَاتِهِ، وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ أَنْتَ آخِذٌ بِنَاصِيَتِهِ. وَأَعُوذُ بِكَ مِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ عَيْنٍ لَا تَدْمَعُ، وَمِنْ دُعَاءٍ لَا يُسْمَعُ، وَمِنْ عِلْمٍ لَا يَنْفَعُ. اللَّهُمَّ احْفَظْنِي بِالْإِسْلَامِ قَائِمًا، وَاحْفَظْنِي بِالْإِسْلَامِ قَاعِدًا، وَاحْفَظْنِي بِالْإِسْلَامِ رَاقِدًا، وَلَا تُشْمِتْ بِي عَدُوًّا وَلَا حَاسِدًا، وَكُنْ لِي حَافِظًا وَنَاصِرًا وَمُعِينًا، فَإِنَّكَ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ، يَا رَبَّ الْعَالَمِينَ.",
    "explanationEs": "¡Dios mío! A Ti me acojo cuando la tierra, con toda su amplitud, se me hace estrecha, y a Ti me aferro cuando las pruebas se vuelven duras, pues no hay refugio ni salvación frente a Ti sino en Ti. Me refugio en Ti del mal de mi alma, que incita al mal; del mal del Shaytán y de sus incitaciones, y del mal de todo ser dañino al que Tú tienes asido por el copete. Me refugio en Ti de un corazón que no se humilla, de un ojo que no llora, de una súplica que no es escuchada y de un conocimiento que no beneficia. ¡Oh Allah! Protégeme con el Islam de pie, protégeme con el Islam sentado y protégeme con el Islam acostado; no permitas que enemigo ni envidioso se alegren de mi desgracia, y sé para mí Protector, Auxiliador y Ayuda, pues Tú eres el mejor Protector y el mejor Auxiliador. ¡Oh Allah! Me refugio en Ti de las pruebas agotadoras, de caer en la desdicha, del mal decreto y de la alegría de los enemigos ante mi desgracia, ¡oh Señor de los mundos!",
    "latin": "Ilāhī, ilayka aljaʾu idhā ḍāqat biyal-arḍu bimā raḥubat, wa bika aʿtaṣimu idhash-taddat ʿalayyal-fitan, fa-innahu lā maljaʾa wa lā manjā minka illā ilayk. Aʿūdhu bika min sharri nafsiyal-ammārati bis-sūʾ, wa min sharrish-shayṭāni wa hamazātih, wa min sharri kulli dhī sharrin anta ākhidhun bi-nāṣiyatih. Wa aʿūdhu bika min qalbin lā yakhshaʿ, wa min ʿaynin lā tadmaʿ, wa min duʿāʾin lā yusmaʿ, wa min ʿilmin lā yanfaʿ. Allāhumma-ḥfaẓnī bil-islāmi qāʾimā, waḥfaẓnī bil-islāmi qāʿidā, waḥfaẓnī bil-islāmi rāqidā, wa lā tushmit bī ʿaduwwan wa lā ḥāsidā, wa kun lī ḥāfiẓan wa nāṣiran wa muʿīnā, fa-innaka niʿmal-mawlā wa niʿman-naṣīr. Allāhumma innī aʿūdhu bika min jahdil-balāʾ, wa darakish-shaqāʾ, wa sūʾil-qaḍāʾ, wa shamātatil-aʿdāʾ, yā Rabbal-ʿālamīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ اجْعَلْنَا مِمَّنْ تَوَكَّلَ عَلَيْكَ فَكَفَيْتَهُ، وَاسْتَهْدَاكَ فَهَدَيْتَهُ، وَاسْتَغْفَرَكَ فَغَفَرْتَ لَهُ، وَاسْتَنْصَرَكَ فَنَصَرْتَهُ، وَدَعَاكَ فَأَجَبْتَهُ.",
    "explanationEs": "Oh Allah, haznos de quienes confían en Ti y les eres suficiente, Te piden guía y los guías, Te piden perdón y los perdonas, Te piden auxilio y los auxilias, y Te invocan y les respondes.",
    "latin": "Allāhumma-jʿalnā mimman tawakkala ʿalayka fa-kafaytahu, wa-stahdāka fa-hadaytahu, wa-staghfaraka fa-ghafarta lahu, wa-stanṣaraka fa-naṣartahu, wa daʿāka fa-ajabtahu.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_blessed_home",
  "titleAr": "أريد بيتاً مباركاً محفوظاً",
  "titleEs": "Quiero un hogar bendecido y protegido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فِي بُيُوتٍ أَذِنَ ٱللَّهُ أَن تُرۡفَعَ وَيُذۡكَرَ فِيهَا ٱسۡمُهُۥ يُسَبِّحُ لَهُۥ فِيهَا بِٱلۡغُدُوِّ وَٱلۡأٓصَالِ ٣٦﴾",
    "explanationEs": "[Esas hornacinas están] en las casas [de oración] que Dios permitió que fueran erigidas y honradas para que se invoque Su nombre. En ellas Lo glorifican por la mañana y por la tarde.",
    "note": "النور ٣٦",
    "noteEs": "Corán 24:36",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَأَوۡحَيۡنَآ إِلَىٰ مُوسَىٰ وَأَخِيهِ أَن تَبَوَّءَا لِقَوۡمِكُمَا بِمِصۡرَ بُيُوتٗا وَٱجۡعَلُواْ بُيُوتَكُمۡ قِبۡلَةٗ وَأَقِيمُواْ ٱلصَّلَوٰةَۗ وَبَشِّرِ ٱلۡمُؤۡمِنِينَ ٨٧﴾",
    "explanationEs": "Le inspiré a Moisés y a su hermano: “Reserven algunas casas en la ciudad para su pueblo. Conviertan sus casas en lugares de culto, y sean constantes en la oración. [Oh, Moisés]: Albricia [con el auxilio de Dios] a todos los creyentes”.",
    "note": "يونس ٨٧",
    "noteEs": "Corán 10:87",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِنَّ الشَّيْطَانَ يَنْفِرُ مِنَ الْبَيْتِ الَّذِي تُقْرَأُ فِيهِ سُورَةُ الْبَقَرَةِ",
    "explanationEs": "«Shaitán huye de la casa donde se recita la sura de La Vaca».",
    "note": "مسلم ٧٨٠",
    "noteEs": "Muslim 780",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اجْعَلُوا مِنْ صَلَاتِكُمْ فِي بُيُوتِكُمْ، وَلَا تَتَّخِذُوهَا قُبُورًا",
    "explanationEs": "«Haced parte de vuestras oraciones en vuestras casas y no las convirtáis en tumbas».",
    "note": "البخاري ٤٣٢ ومسلم",
    "noteEs": "Bujari 432 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِذَا دَخَلَ الرَّجُلُ بَيْتَهُ فَذَكَرَ اللَّهَ عِنْدَ دُخُولِهِ وَعِنْدَ طَعَامِهِ قَالَ الشَّيْطَانُ: لَا مَبِيتَ لَكُمْ وَلَا عَشَاءَ",
    "explanationEs": "«Cuando alguien entra en su casa y menciona a Dios al entrar y al comer, Shaitán dice: “No tenéis aquí dónde pasar la noche ni cenar”».",
    "note": "مسلم ٢٠١٨",
    "noteEs": "Muslim 2018",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِذَا أَوَيْتَ إِلَى فِرَاشِكَ فَاقْرَأْ آيَةَ الْكُرْسِيِّ، فَإِنَّهُ لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ، وَلَا يَقْرَبَنَّكَ شَيْطَانٌ حَتَّى تُصْبِحَ",
    "explanationEs": "«Cuando te acuestes, recita Ayat al-Kursi: tendrás un protector de Dios hasta la mañana y ningún demonio se te acercará».",
    "note": "البخاري ٢٣١١",
    "noteEs": "Bujari 2311",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ يَا رَحْمَنُ يَا رَحِيمُ، يَا حَفِيظُ يَا وَكِيلُ، أَسْتَوْدِعُكَ أَهْلِي وَأَبْنَائِي وَمَنْ أُحِبُّ، وَأَسْتَوْدِعُكَ دِينَهُمْ وَأَمَانَتَهُمْ وَخَوَاتِيمَ أَعْمَالِهِمْ، فَأَنْتَ خَيْرُ الْحَافِظِينَ وَأَرْحَمُ الرَّاحِمِينَ. أَنْتَ أَرْحَمُ بِهِمْ مِنِّي، وَأَعْلَمُ بِمَا يُصْلِحُ قُلُوبَهُمْ وَأَحْوَالَهُمْ وَمُسْتَقْبَلَهُمْ، وَلَا تَضِيعُ وَدِيعَةٌ اسْتُودِعَتْ عِنْدَكَ. وَإِنِّي أَعْلَمُ أَنَّ حِرْصِي عَلَيْهِمْ لَا يَنْفَعُهُمْ إِلَّا بِتَوْفِيقِكَ، وَأَنَّ حِفْظِي لَهُمْ لَا يُغْنِي عَنْ حِفْظِكَ، فَأَعِنِّي عَلَى أَدَاءِ مَا حَمَّلْتَنِي مِنْ حُقُوقِهِمْ، وَلَا تَكِلْهُمْ إِلَى أَنْفُسِهِمْ وَلَا إِلَى أَحَدٍ مِنْ خَلْقِكَ. اللَّهُمَّ احْفَظْهُمْ بِحِفْظِكَ، وَاكْلَأْهُمْ بِرِعَايَتِكَ، وَاجْعَلْ لَهُمْ مِنْ لَدُنْكَ وَلِيًّا وَنَصِيرًا. اللَّهُمَّ اسْتُرْ عُيُوبَهُمْ وَعُيُوبِي، وَأَصْلِحْ نِيَّاتِنَا وَأَعْمَالَنَا، وَاجْعَلْنَا جَمِيعًا مِمَّنْ يَخَافُكَ وَيَرْجُوكَ، وَيَتَوَكَّلُ عَلَيْكَ وَيُحْسِنُ الظَّنَّ بِكَ، وَلَا تُفَرِّقْ بَيْنَنَا إِلَّا عَلَى خَيْرٍ. اللَّهُمَّ إِنِّي أَسْتَوْدِعُكَ سَلَامَتَهُمْ وَصِحَّتَهُمْ، وَأَسْتَوْدِعُكَ غَيْبَتِي عَنْهُمْ وَغَيْبَتَهُمْ عَنِّي، وَمَا لَا تَبْلُغُهُ عَيْنِي وَلَا يَدِي مِنْ شَأْنِهِمْ. وَاجْعَلْنِي أَمِينًا عَلَى مَا اسْتَوْدَعْتَنِي مِنْهُمْ، لَا أُفَرِّطُ وَلَا أَتَعَدَّى.",
    "explanationEs": "¡Oh Allah! Oh Clemente, oh Misericordioso, oh Guardián, oh Garante: encomiendo a Tu custodia a mi familia, a mis hijos y a quienes amo; encomiendo a Ti su religión, su integridad y el final de sus obras, pues Tú eres el Mejor de los guardianes y el Más Misericordioso de los misericordiosos. Tú eres más misericordioso con ellos que yo y conoces mejor lo que rectifica sus corazones, sus estados y su futuro, y no se pierde un depósito confiado a Ti. Sé que mi empeño por ellos no los beneficia sino con Tu éxito y que mi protección no sustituye a la Tuya; ayúdame a cumplir los derechos que me has encomendado hacia ellos, y no los dejes a merced de sí mismos ni de ninguna de Tus criaturas. ¡Oh Allah! Protégelos con Tu custodia, ampáralos con Tu cuidado y pon para ellos, de Tu parte, un protector y un auxiliador. ¡Oh Allah! Cubre sus faltas y las mías, rectifica nuestras intenciones y nuestras obras, y haznos a todos de quienes Te temen y esperan en Ti, confían en Ti y piensan bien de Ti; y no nos separes sino para un bien. ¡Oh Allah! Encomiendo a Ti su seguridad y su salud, encomiendo a Ti mi ausencia de ellos y la suya de mí, y todo aquello de su asunto que mis ojos y mis manos no alcanzan. Hazme digno de confianza respecto a lo que me has confiado de ellos, sin descuidar ni excederme.",
    "latin": "Allāhumma yā Raḥmānu yā Raḥīm, yā Ḥafīẓu yā Wakīl, astawdiʿuka ahlī wa abnāʾī wa man uḥibb, wa astawdiʿuka dīnahum wa amānatahum wa khawātīma aʿmālihim, fa-anta khayrul-ḥāfiẓīna wa arḥamur-rāḥimīn. Anta arḥamu bihim minnī, wa aʿlamu bimā yuṣliḥu qulūbahum wa aḥwālahum wa mustaqbalahum, wa lā taḍīʿu wadīʿatun ustūdiʿat ʿindak. Wa innī aʿlamu anna ḥirṣī ʿalayhim lā yanfaʿuhum illā bi-tawfīqik, wa anna ḥifẓī lahum lā yughnī ʿan ḥifẓik, fa-aʿinnī ʿalā adāʾi mā ḥammaltanī min ḥuqūqihim, wa lā takilhum ilā anfusihim wa lā ilā aḥadin min khalqik. Allāhummaḥfaẓhum bi-ḥifẓik, wak-laʾhum bi-riʿāyatik, wajʿal lahum min ladunka waliyyan wa naṣīrā. Allāhummastur ʿuyūbahum wa ʿuyūbī, wa aṣliḥ niyyātinā wa aʿmālanā, wajʿalnā jamīʿan mimman yakhāfuka wa yarjūk, wa yatawakkalu ʿalayka wa yuḥsinuẓ-ẓanna bik, wa lā tufarriq baynanā illā ʿalā khayr. Allāhumma innī astawdiʿuka salāmatahum wa ṣiḥḥatahum, wa astawdiʿuka ghaybatī ʿanhum wa ghaybatahum ʿannī, wa mā lā tablughuhu ʿaynī wa lā yadī min shaʾnihim. Wajʿalnī amīnan ʿalā mā istawdaʿtanī minhum, lā ufarriṭu wa lā ataʿaddā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ احْفَظْهُمْ مِنْ كُلِّ سُوءٍ وَمَكْرُوهٍ، وَمِنْ شَرِّ مَا خَلَقْتَ، وَمِنْ شَرِّ شَيَاطِينِ الْإِنْسِ وَالْجِنِّ، وَاصْرِفْ عَنْهُمْ رُفَقَاءَ السُّوءِ وَمَنْ يُزَيِّنُ لَهُمُ الْبَاطِلَ، وَيَسِّرْ لَهُمْ صُحْبَةَ الصَّالِحِينَ. وَاهْدِهِمْ إِلَى الصِّرَاطِ الْمُسْتَقِيمِ، فَإِنَّ الْهِدَايَةَ هِدَايَتُكَ، وَالتَّوْفِيقَ تَوْفِيقُكَ، وَمَا أَنَا إِلَّا سَبَبٌ ضَعِيفٌ لَا يَمْلِكُ لَهُمْ هُدًى وَلَا ضَلَالًا. وَحَبِّبْ إِلَيْهِمُ الْإِيمَانَ وَزَيِّنْهُ فِي قُلُوبِهِمْ، وَكَرِّهْ إِلَيْهِمُ الْكُفْرَ وَالْفُسُوقَ وَالْعِصْيَانَ، وَاجْعَلْهُمْ مِنَ الرَّاشِدِينَ. وَزَيِّنْ نُفُوسَهُمْ بِالصِّدْقِ وَالْأَمَانَةِ وَالْحَيَاءِ وَالرَّحْمَةِ وَالْعِفَّةِ وَالشَّجَاعَةِ فِي قَوْلِ الْحَقِّ. وَعَلِّمْهُمْ كِتَابَكَ وَسُنَّةَ نَبِيِّكَ، وَحَبِّبْ إِلَيْهِمُ الصَّلَاةَ وَالذِّكْرَ، وَاجْعَلْهُمْ مِمَّنْ يُقِيمُ الصَّلَاةَ وَيُؤْتِي الزَّكَاةَ. وَأَعِذْهُمْ مِنْ فِتْنَةِ الشَّهَوَاتِ وَفِتْنَةِ الشُّبُهَاتِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ. وَاجْعَلْهُمْ دُعَاةَ خَيْرٍ بِحِكْمَتِهِمْ وَأَخْلَاقِهِمْ، يُقَرِّبُونَ النَّاسَ مِنْكَ وَيَدُلُّونَهُمْ عَلَيْكَ، وَلَا يَكُونُونَ سَبَبًا فِي نُفُورِ أَحَدٍ عَنْ دِينِكَ.",
    "explanationEs": "¡Oh Allah! Protégelos de todo mal y de todo lo detestable, del daño de lo que has creado y de los demonios de los humanos y de los genios; aparta de ellos a las malas compañías y a quien les embellece la falsedad, y facilítales la compañía de los justos. Guíalos al Camino Recto, pues la guía es Tu guía y el éxito es Tu éxito; yo no soy sino un medio débil que no posee para ellos ni guía ni extravío. Haz que amen la fe y embellécela en sus corazones, hazles aborrecer la incredulidad, la perversión y la desobediencia, y hazlos de los bien encaminados. Embellece sus almas con la veracidad, la honestidad, el pudor, la misericordia, la castidad y el valor de decir la verdad. Enséñales Tu Libro y la Sunna de Tu Profeta, haz que amen la oración y el recuerdo de Ti, y hazlos de quienes establecen la oración y pagan el zakat. Y presérvalos de la prueba de los deseos y de la prueba de las dudas, y de la prueba de la vida y de la muerte. Haz que sean invitadores al bien con su sabiduría y su conducta, que acerquen a la gente a Ti y la guíen hacia Ti, y que no sean causa de que nadie se aleje de Tu religión.",
    "latin": "Allāhummaḥfaẓhum min kulli sūʾin wa makrūh, wa min sharri mā khalaqta, wa min sharri shayāṭīnil-insi wal-jinn, waṣrif ʿanhum rufaqāʾas-sūʾi wa man yuzayyinu lahumul-bāṭil, wa yassir lahum ṣuḥbataṣ-ṣāliḥīn. Wahdihim ilāṣ-ṣirāṭil-mustaqīm, fa-innal-hidāyata hidāyatuk, wat-tawfīqa tawfīquk, wa mā ana illā sababun ḍaʿīfun lā yamliku lahum hudan wa lā ḍalāl. Wa ḥabbib ilayhimul-īmāna wa zayyinhu fī qulūbihim, wa karrih ilayhimul-kufra wal-fusūqa wal-ʿiṣyān, wajʿalhum minar-rāshidīn. Wa zayyin nufūsahum biṣ-ṣidqi wal-amānati wal-ḥayāʾi war-raḥmati wal-ʿiffati wash-shajāʿati fī qawlil-ḥaqq. Wa ʿallimhum kitābaka wa sunnata nabiyyik, wa ḥabbib ilayhimuṣ-ṣalāta wadh-dhikr, wajʿalhum mimman yuqīmuṣ-ṣalāta wa yuʾtiz-zakāh. Wa aʿidhhum min fitnatish-shahawāti wa fitnatish-shubuhāt, wa min fitnatil-maḥyā wal-mamāt. Wajʿalhum duʿāta khayrin bi-ḥikmatihim wa akhlāqihim, yuqarribūnan-nāsa minka wa yadullūnahum ʿalayk, wa lā yakūnūna sababan fī nufūri aḥadin ʿan dīnik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ يَا مَنْ لَا يُرَدُّ أَمْرُهُ، وَلَا يُهْزَمُ جُنْدُهُ، أَسْتَجِيرُ بِكَ مِنْ كُلِّ مَا أَخَافُ وَأَحْذَرُ، فِي دِينِي وَنَفْسِي وَأَهْلِي وَمَالِي. أَعُوذُ بِكَلِمَاتِكَ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقْتَ، وَمِنْ شَرِّ مَا يَنْزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا، وَمِنْ شَرِّ مَا ذَرَأْتَ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا، وَمِنْ شَرِّ فِتَنِ اللَّيْلِ وَالنَّهَارِ. إِلَهِي، أَنْتَ الْحَفِيظُ فَلَا يَضِيعُ مَنْ حَفِظْتَ، وَأَنْتَ الْعَزِيزُ فَلَا يَذِلُّ مَنْ أَعْزَزْتَ، وَأَنْتَ الْقَوِيُّ فَلَا يُغْلَبُ مَنْ نَصَرْتَ. فَاجْعَلْنِي فِي حِفْظِكَ وَكَنَفِكَ وَجِوَارِكَ، وَاكْفِنِي مَا أَهَمَّنِي وَمَا لَا أَهْتَمُّ بِهِ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَلَا إِلَى أَحَدٍ مِنْ خَلْقِكَ، فَإِنَّكَ حَسْبِي وَنِعْمَ الْوَكِيلُ. وَصَلِّ اللَّهُمَّ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ تَسْلِيمًا كَثِيرًا.",
    "explanationEs": "¡Oh Allah, Aquel cuya orden no puede ser rechazada y cuyo ejército no puede ser derrotado! Busco Tu amparo frente a todo lo que temo y de lo que me guardo, en mi religión, en mi persona, en mi familia y en mis bienes. Me refugio en Tus palabras perfectas del mal de lo que has creado, del mal de lo que desciende del cielo y de lo que asciende a él, del mal de lo que has esparcido en la tierra y de lo que sale de ella, y del mal de las pruebas de la noche y del día. ¡Dios mío! Tú eres el Custodio: no se pierde aquel a quien Tú proteges; Tú eres el Poderoso: no es humillado aquel a quien Tú honras; Tú eres el Fuerte: no es vencido aquel a quien Tú auxilias. Ponme bajo Tu custodia, Tu amparo y Tu protección; bástame en lo que me preocupa y en lo que no me preocupa, y no me abandones a mí mismo ni un abrir y cerrar de ojos, ni a ninguna de Tus criaturas, pues Tú me bastas y eres el mejor Garante. ¡Oh Allah! Exalta la mención de nuestro Profeta Muhammad, de su familia y de sus compañeros, y concédeles abundante paz.",
    "latin": "Allāhumma yā man lā yuraddu amruh, wa lā yuhzamu junduh, astajīru bika min kulli mā akhāfu wa aḥdhar, fī dīnī wa nafsī wa ahlī wa mālī. Aʿūdhu bi-kalimātikat-tāmmāti min sharri mā khalaqt, wa min sharri mā yanzilu minas-samāʾi wa mā yaʿruju fīhā, wa min sharri mā dharaʾta fil-arḍi wa mā yakhruju minhā, wa min sharri fitanil-layli wan-nahār. Ilāhī, antal-Ḥafīẓu fa-lā yaḍīʿu man ḥafiẓt, wa antal-ʿAzīzu fa-lā yadhillu man aʿzazt, wa antal-Qawiyyu fa-lā yughlabu man naṣart. Fa-jʿalnī fī ḥifẓika wa kanafika wa jiwārik, wakfinī mā ahammanī wa mā lā ahtammu bih, wa lā takilnī ilā nafsī ṭarfata ʿayn, wa lā ilā aḥadin min khalqik, fa-innaka ḥasbī wa niʿmal-wakīl. Wa ṣalli-llāhumma ʿalā nabiyyinā Muḥammadin wa ʿalā ālihi wa ṣaḥbihi wa sallim taslīman kathīrā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ، أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ. أَنْتَ الْحَقُّ، وَوَعْدُكَ الْحَقُّ، وَلِقَاؤُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالسَّاعَةُ حَقٌّ. اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ. فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، أَنْتَ إِلَهِي لَا إِلَهَ إِلَّا أَنْتَ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. اللَّهُمَّ رَبَّ جِبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ. اللَّهُمَّ اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ. الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.",
    "explanationEs": "¡Oh Allah! Tuya es la alabanza: Tú eres Quien sostiene los cielos y la tierra y cuanto hay en ellos; y Tuya es la alabanza: Tú eres la Luz de los cielos y de la tierra y de cuanto hay en ellos. Tú eres la Verdad, Tu promesa es verdad, el encuentro Contigo es verdad, el Paraíso es verdad, el Fuego es verdad y la Hora es verdad. ¡Oh Allah! A Ti me he sometido, en Ti he creído, en Ti he puesto mi confianza y hacia Ti me he vuelto arrepentido. Perdóname lo que hice antes y lo que hice después, lo que he ocultado y lo que he manifestado, y lo que Tú conoces mejor que yo. Tú eres Quien adelanta y Quien retrasa; Tú eres mi Dios, no hay dios sino Tú, y no hay fuerza ni poder sino en Allah. ¡Oh Allah, Señor de Yibril, Mikail e Israfil, Creador de los cielos y de la tierra, Conocedor de lo oculto y de lo manifiesto! Tú juzgas entre Tus siervos sobre aquello en lo que discrepaban. Guíame, con Tu permiso, hacia la verdad en aquello en lo que se ha discrepado; ciertamente Tú guías a quien quieres hacia un camino recto. Alabado sea Allah, Quien nos devolvió la vida tras habernos hecho morir, y a Él será la resurrección.",
    "latin": "Allāhumma lakal-ḥamd, Anta Qayyimus-samāwāti wal-arḍi wa man fīhinn, wa lakal-ḥamd, Anta Nūrus-samāwāti wal-arḍi wa man fīhinn. Antal-Ḥaqq, wa waʿdukal-ḥaqq, wa liqāʾuka ḥaqq, wal-jannatu ḥaqq, wan-nāru ḥaqq, was-sāʿatu ḥaqq. Allāhumma laka aslamt, wa bika āmant, wa ʿalayka tawakkalt, wa ilayka anabt. Faghfir lī mā qaddamtu wa mā akhkhart, wa mā asrartu wa mā aʿlant, wa mā Anta aʿlamu bihī minnī, Antal-Muqaddimu wa Antal-Muʾakhkhir, Anta Ilāhī lā ilāha illā Ant, wa lā ḥawla wa lā quwwata illā billāh. Allāhumma Rabba Jibrāʾīla wa Mīkāʾīla wa Isrāfīl, Fāṭiras-samāwāti wal-arḍ, ʿĀlimal-ghaybi wash-shahādah, Anta taḥkumu bayna ʿibādika fīmā kānū fīhi yakhtalifūn. Allāhumma-hdinī limā-khtulifa fīhi minal-ḥaqqi bi-idhnik, innaka tahdī man tashāʾu ilā ṣirāṭin mustaqīm. Alḥamdu lillāhil-ladhī aḥyānā baʿda mā amātanā wa ilayhin-nushūr.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_righteous_offspring",
  "titleAr": "أطلب الذرية الصالحة",
  "titleEs": "Pido descendencia piadosa",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿هُنَالِكَ دَعَا زَكَرِيَّا رَبَّهُۥۖ قَالَ رَبِّ هَبۡ لِي مِن لَّدُنكَ ذُرِّيَّةٗ طَيِّبَةًۖ إِنَّكَ سَمِيعُ ٱلدُّعَآءِ ٣٨﴾",
    "explanationEs": "En el templo, Zacarías invocó a su Señor diciendo: “¡Señor mío! Concédeme una descendencia piadosa, Tú escuchas los ruegos”.",
    "note": "آل عمران ٣٨",
    "noteEs": "Corán 3:38",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبۡ لَنَا مِنۡ أَزۡوَٰجِنَا وَذُرِّيَّٰتِنَا قُرَّةَ أَعۡيُنٖ وَٱجۡعَلۡنَا لِلۡمُتَّقِينَ إِمَامًا ٧٤﴾",
    "explanationEs": "Aquellos que piden: “¡Señor nuestro! Agrácianos con cónyuges y descendientes que sean un motivo de alegría y tranquilidad para nosotros, y haz que seamos un ejemplo para los que tienen temor [de Dios]”.",
    "note": "الفرقان ٧٤",
    "noteEs": "Corán 25:74",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا.",
    "explanationEs": "En el nombre de Allah. ¡Oh Allah! Aleja de nosotros a Shaitán y aleja a Shaitán de la descendencia que nos concedas.",
    "latin": "Bismillāh, Allāhumma jannibnā ash-shayṭān, wa jannibi ash-shayṭāna mā razaqtanā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ١٤١ ومسلم",
    "noteEs": "Bujari 141 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    "explanationEs": "«Cuando muere el ser humano se corta su obra salvo en tres casos: una limosna continua, un conocimiento del que se beneficien o un hijo piadoso que suplique por él».",
    "note": "مسلم ١٦٣١",
    "noteEs": "Muslim 1631",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "كُلُّ مَوْلُودٍ يُولَدُ عَلَى الْفِطْرَةِ، فَأَبَوَاهُ يُهَوِّدَانِهِ أَوْ يُنَصِّرَانِهِ أَوْ يُمَجِّسَانِهِ",
    "explanationEs": "«Todo recién nacido nace en la fitra [la naturaleza original]; son sus padres quienes lo hacen judío, cristiano o mago».",
    "note": "البخاري ١٣٥٨",
    "noteEs": "Bujari 1358",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيَعْرِفْ حَقَّ كَبِيرِنَا",
    "explanationEs": "«No es de los nuestros quien no tiene compasión de nuestros pequeños ni conoce el derecho de nuestros mayores».",
    "note": "الترمذي ١٩١٩ · صحيح",
    "noteEs": "Tirmidhi 1919 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ إِنِّي أَدْعُوكَ بِاسْمِكَ الوَاحِدِ الأَحَدِ الفَرْدِ الصَّمَدِ، وَأَدْعُوكَ بِاسْمِكَ الأَعْظَمِ الَّذِي إِذَا دُعِيتَ بِهِ أَجَبْتَ، وَإِذَا سُئِلْتَ بِهِ أَعْطَيْتَ، أَنْ تَمُنَّ عَلَيَّ بِصَلَاحِ أَحْوَالِ أَهْلِي وَذُرِّيَّتِي.",
    "explanationEs": "¡Oh Allah! Te invoco por Tu nombre, el Uno, el Único, el Singular, el Autosuficiente, y Te invoco por Tu Nombre Supremo, por el cual, cuando se Te invoca, respondes y, cuando se Te pide, concedes. Te pido que me favorezcas concediendo rectitud y bienestar a mi familia y a mi descendencia.",
    "latin": "Allāhumma innī adʿūka bis-mikal-Wāḥidil-Aḥadil-Fardis-Ṣamad, wa adʿūka bis-mikal-Aʿẓamil-ladhī idhā duʿīta bihī ajabt, wa idhā suʾilta bihī aʿṭayt, an tamunna ʿalayya bi-ṣalāḥi aḥwāli ahlī wa dhurriyyatī.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ اجْعَلْهُمْ مِنَ السُّعَدَاءِ الأَتْقِيَاءِ الأَنْقِيَاءِ الأَغْنِيَاءِ الأَسْخِيَاءِ الحُلَمَاءِ الرُّحَمَاءِ العُلَمَاءِ الأَصِحَّاءِ، اللَّهُمَّ اجْعَلْ مَخَافَتَكَ فِي قُلُوبِهِمْ، وَاجْعَلْ مُرَاقَبَةَ سَمْعِكَ وَبَصَرِكَ أَمَامَ أَعْيُنِهِمْ وَفِي أَقْوَالِهِمْ وَأَفْعَالِهِمْ وَحَرَكَاتِهِمْ وَسَكَنَاتِهِمْ، رَبِّ آتِ كُلًّا مِنْهُمْ مَا يَتَمَنَّاهُ وَمَا يَشْتَهِيهِ مِمَّا تُحِبُّهُ وَتَرْضَاهُ.",
    "explanationEs": "¡Oh Allah! Haz que sean felices, piadosos, puros, ricos, generosos, indulgentes, misericordiosos, sabios y sanos. Pon el temor de Ti en sus corazones y haz que tengan siempre presente que Tú los oyes y los ves, en sus palabras, acciones, movimientos y reposo. Señor mío, concede a cada uno de ellos aquello que desea y anhela, siempre que sea de lo que amas y Te complace.",
    "latin": "Allāhumma-jʿalhum mina as-suʿadāʾil-atqiyāʾil-anqiyāʾil-aghniyāʾil-askhiyāʾil-ḥulamāʾir-ruḥamāʾil-ʿulamāʾil-aṣiḥḥāʾ. Allāhumma-jʿal makhāfataka fī qulūbihim, wajʿal murāqabata samʿika wa baṣarika amāma aʿyunihim wa fī aqwālihim wa afʿālihim wa ḥarakātihim wa sakanātihim. Rabbi āti kullan minhum mā yatamannāhu wa mā yashtahīhi mimmā tuḥibbuhu wa tarḍāh.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ حَبِّبْ إِلَيْهِمُ الإِيمَانَ وَزَيِّنْهُ فِي قُلُوبِهِمْ، وَكَرِّهْ إِلَيْهِمُ الكُفْرَ وَالفُسُوقَ وَالعِصْيَانَ، وَاجْعَلْهُمْ مِنَ الرَّاشِدِينَ، فَضْلًا مِنْكَ وَنِعْمَةً وَأَنْتَ خَيْرُ الرَّازِقِينَ.",
    "explanationEs": "¡Oh Allah! Haz que amen la fe y embellécela en sus corazones; haz que detesten la incredulidad, la inmoralidad y la desobediencia, y haz que se encuentren entre los bien guiados. Todo ello como favor y bendición de Tu parte, pues Tú eres el mejor de los proveedores.",
    "latin": "Allāhumma ḥabbib ilayhimul-īmāna wa zayyinhu fī qulūbihim, wa karrih ilayhimul-kufra wal-fusūqa wal-ʿiṣyān, waj-ʿalhum minar-rāshidīn, faḍlan minka wa niʿmatan wa Anta Khayrur-rāziqīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ اجْعَلْهُمْ قُرَّةَ عَيْنٍ لَنَا فِي الدُّنْيَا، وَسَبَبًا فِي الْخَيْرِ بَعْدَ مَوْتِنَا، وَاجْعَلْهُمْ مِنَ الَّذِينَ يَدْعُونَ لَنَا وَيَتَصَدَّقُونَ عَنَّا، وَارْزُقْنَا وَإِيَّاهُمْ عِلْمًا يُنْتَفَعُ بِهِ وَصَدَقَةً جَارِيَةً. رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا. وَوَفِّقْنَا جَمِيعًا لِمَا تُحِبُّ وَتَرْضَى، وَثَبِّتْنَا عَلَى الْإِيمَانِ فِي الْحَيَاةِ وَعِنْدَ الْمَوْتِ وَيَوْمَ الْقِيَامَةِ، وَاجْعَلْ خَيْرَ أَيَّامِنَا يَوْمَ نَلْقَاكَ. وَاجْعَلْنَا مِنَ الَّذِينَ يُؤْتَوْنَ كُتُبَهُمْ بِأَيْمَانِهِمْ، وَيَمُرُّونَ عَلَى الصِّرَاطِ بِسَلَامٍ، وَيَدْخُلُونَ الْجَنَّةَ بِلَا حِسَابٍ وَلَا عَذَابٍ. اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَ هَذَا الدُّعَاءِ، وَلَا تَفْتِنَّا بَعْدَ إِذْ هَدَيْتَنَا، وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ. وَاجْعَلْ فِي أُسَرِنَا مَنْ يَأْخُذُ بِأَيْدِينَا إِلَيْكَ إِذَا غَفَلْنَا، وَاجْعَلْنَا لَهُمْ كَذَلِكَ. اللَّهُمَّ اغْفِرْ لَنَا وَلِآبَائِنَا وَأُمَّهَاتِنَا وَأَزْوَاجِنَا وَذُرِّيَّاتِنَا وَلِجَمِيعِ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، وَصَلِّ اللَّهُمَّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَآلِهِ وَصَحْبِهِ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.",
    "explanationEs": "¡Oh Allah! Haz que sean el consuelo de nuestros ojos en este mundo y una causa de bien después de nuestra muerte; hazlos de quienes ruegan por nosotros y dan limosna en nuestro nombre, y concédenos, a nosotros y a ellos, un conocimiento del que se saque provecho y una limosna continua. Señor nuestro, concédenos en nuestros cónyuges y descendientes el consuelo de los ojos y haznos guía de los piadosos. Guíanos a todos hacia lo que amas y Te complace, afiánzanos en la fe en la vida, a la hora de la muerte y el Día de la Resurrección, y haz que el mejor de nuestros días sea el día en que Te encontremos. Haznos de quienes reciben su registro en la mano derecha, cruzan el Sirat en paz y entran en el Paraíso sin cuenta ni castigo. ¡Oh Allah! No nos prives del premio de esta súplica, no nos pruebes después de habernos guiado y concédenos, de Tu parte, una misericordia; Tú eres el Donador. Pon en nuestras familias a quien nos tome de la mano hacia Ti cuando nos descuidemos, y haznos así para ellos. ¡Oh Allah! Perdónanos a nosotros, a nuestros padres y madres, a nuestros cónyuges y descendientes y a todos los creyentes y las creyentes; bendice, oh Allah, y concede la paz a nuestro Profeta Muhammad, a su familia y a sus compañeros. Y la alabanza es para Allah, Señor de los mundos.",
    "latin": "Allāhumma ijʿalhum qurrata ʿaynin lanā fīd-dunyā, wa sababan fīl-khayri baʿda mawtinā, wajʿalhum minal-ladhīna yadʿūna lanā wa yataṣaddaqūna ʿannā, warzuqnā wa iyyāhum ʿilman yuntafaʿu bihi wa ṣadaqatan jāriyah. Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyunin wajʿalnā lil-muttaqīna imāmā. Wa waffiqnā jamīʿan limā tuḥibbu wa tarḍā, wa thabbitnā ʿalal-īmāni fīl-ḥayāti wa ʿindal-mawti wa yawmal-qiyāmah, wajʿal khayra ayyāminā yawma nalqāk. Wajʿalnā minal-ladhīna yuʾtawna kutubahum bi-aymānihim, wa yamurrūna ʿalaṣ-ṣirāṭi bi-salām, wa yadkhulūnal-jannata bilā ḥisābin wa lā ʿadhāb. Allāhumma lā taḥrimnā ajra hādhad-duʿāʾ, wa lā taftinnā baʿda idh hadaytanā, wa hab lanā min ladunka raḥmatan innaka antal-Wahhāb. Wajʿal fī usarinā man yaʾkhudhu bi-aydīnā ilayka idhā ghafalnā, wajʿalnā lahum kadhālik. Allāhummagh-fir lanā wa li-ābāʾinā wa ummahātinā wa azwājinā wa dhurriyyātinā wa li-jamīʿil-muʾminīna wal-muʾmināt, wa ṣalli Allāhumma wa sallim ʿalā nabiyyinā Muḥammadin wa ālihi wa ṣaḥbih, wal-ḥamdu lillāhi Rabbil-ʿālamīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_guide_children",
  "titleAr": "أريد هداية أبنائي وأخاف عليهم",
  "titleEs": "Quiero la guía de mis hijos y temo por ellos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبِّ ٱجۡعَلۡنِي مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِيۚ رَبَّنَا وَتَقَبَّلۡ دُعَآءِ ٤٠﴾",
    "explanationEs": "¡Señor mío! Haz que tanto mis descendientes como yo seamos fervientes practicantes de la oración. ¡Señor nuestro! Concédeme esta súplica.",
    "note": "إبراهيم ٤٠",
    "noteEs": "Corán 14:40",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَوَصَّيۡنَا ٱلۡإِنسَٰنَ بِوَٰلِدَيۡهِ إِحۡسَٰنًاۖ حَمَلَتۡهُ أُمُّهُۥ كُرۡهٗا وَوَضَعَتۡهُ كُرۡهٗاۖ وَحَمۡلُهُۥ وَفِصَٰلُهُۥ ثَلَٰثُونَ شَهۡرًاۚ حَتَّىٰٓ إِذَا بَلَغَ أَشُدَّهُۥ وَبَلَغَ أَرۡبَعِينَ سَنَةٗ قَالَ رَبِّ أَوۡزِعۡنِيٓ أَنۡ أَشۡكُرَ نِعۡمَتَكَ ٱلَّتِيٓ أَنۡعَمۡتَ عَلَيَّ وَعَلَىٰ وَٰلِدَيَّ وَأَنۡ أَعۡمَلَ صَٰلِحٗا تَرۡضَىٰهُ وَأَصۡلِحۡ لِي فِي ذُرِّيَّتِيٓۖ إِنِّي تُبۡتُ إِلَيۡكَ وَإِنِّي مِنَ ٱلۡمُسۡلِمِينَ ١٥﴾",
    "explanationEs": "Le he ordenado al ser humano hacer el bien a sus padres. Su madre lo ha llevado [en el vientre] con esfuerzo, y con dolor lo dio a luz. El período del embarazo y la lactancia dura treinta meses. Cuando alcance la madurez, al llegar a los cuarenta años, debe decir [en súplica]: “¡Señor mío! Haz que sepa agradecerte los favores que nos has concedido, tanto a mí como a mis padres, y que pueda realizar obras buenas que Te complazcan. Concédeme una descendencia piadosa. Me arrepiento a Ti [de mis pecados] y soy de los musulmanes”.",
    "note": "الأحقاف ١٥",
    "noteEs": "Corán 46:15",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "كُلُّكُمْ رَاعٍ، وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ… وَالرَّجُلُ رَاعٍ فِي أَهْلِهِ وَهُوَ مَسْؤُولٌ عَنْ رَعِيَّتِهِ",
    "explanationEs": "«Todos sois pastores y todos seréis preguntados por vuestro rebaño… El hombre es pastor en su familia y responsable de ella».",
    "note": "البخاري ٨٩٣ ومسلم",
    "noteEs": "Bujari 893 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مُرُوا أَوْلَادَكُمْ بِالصَّلَاةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ، وَاضْرِبُوهُمْ عَلَيْهَا وَهُمْ أَبْنَاءُ عَشْرٍ، وَفَرِّقُوا بَيْنَهُمْ فِي الْمَضَاجِعِ",
    "explanationEs": "«Ordenad a vuestros hijos la oración a los siete años y corregidlos por ella a los diez, y separadlos en las camas».",
    "note": "أبو داود ٤٩٥ · حسن صحيح",
    "noteEs": "Abu Dawud 495 · hasan sahih",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "ثَلَاثُ دَعَوَاتٍ مُسْتَجَابَاتٌ لَا شَكَّ فِيهِنَّ: دَعْوَةُ الْوَالِدِ، وَدَعْوَةُ الْمُسَافِرِ، وَدَعْوَةُ الْمَظْلُومِ",
    "explanationEs": "«Tres súplicas son respondidas sin duda: la del padre, la del viajero y la del oprimido».",
    "note": "الترمذي ١٩٠٥ · حسن",
    "noteEs": "Tirmidhi 1905 · hasan",
    "noteAfter": "فَاحْرِصْ أَنْ تَدْعُوَ لِأَبْنَائِكَ وَلَا تَدْعُ عَلَيْهِمْ.",
    "noteAfterEs": "Procura suplicar por tus hijos y nunca contra ellos.",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "فَاتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ",
    "explanationEs": "«Temed a Dios y sed justos con vuestros hijos».",
    "note": "البخاري ٢٥٨٧ ومسلم",
    "noteEs": "Bujari 2587 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "رَبِّ اصْرِفْ عَنْهُمُ السُّوءَ وَالفَحْشَاءَ، وَاجْعَلْهُمْ مِنْ عِبَادِكَ المُخْلَصِينَ.",
    "explanationEs": "Señor mío, aleja de ellos el mal y la inmoralidad, y hazlos de Tus siervos sinceros.",
    "latin": "Rabbiṣ-rif ʿanhumus-sūʾa wal-faḥshāʾ, waj-ʿalhum min ʿibādikal-mukhlaṣīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ إِنِّي أَسْتَوْدِعُكَ ذُرِّيَّتِي وَأَهْلِي يَا مَنْ لَا تَضِيعُ عِنْدَهُ الوَدَائِعُ، فَاحْفَظْهُمْ وَعَافِهِمْ مِنْ كُلِّ آفَةٍ وَعَاهَةٍ، وَمِنْ سُوءِ الأَسْقَامِ وَالأَمْرَاضِ، وَمِنْ شَرِّ طَوَارِقِ اللَّيْلِ وَالنَّهَارِ، وَمِنْ شَرِّ عَيْنِ كُلِّ حَاسِدٍ وَغِلِّ كُلِّ حَاقِدٍ وَمِنْ أَصْدِقَاءِ السُّوءِ، اللَّهُمَّ احْفَظْهُمْ مِنْ بَيْنِ أَيْدِيهِمْ وَمِنْ خَلْفِهِمْ وَعَنْ أَيْمَانِهِمْ وَعَنْ شَمَائِلِهِمْ وَمِنْ فَوْقِهِمْ وَمِنْ تَحْتِهِمْ.",
    "explanationEs": "¡Oh Allah! Te encomiendo a mi descendencia y a mi familia, ¡oh Aquel junto a Quien nunca se pierden los depósitos confiados! Protégelos y concédeles bienestar frente a toda calamidad y dolencia, frente a las enfermedades y sus males, frente a los peligros que sobrevienen durante la noche y el día, frente al mal de ojo de todo envidioso, al rencor de todo resentido y a las malas compañías. ¡Oh Allah! Protégelos por delante y por detrás, por la derecha y por la izquierda, por encima y por debajo.",
    "latin": "Allāhumma innī astawdiʿuka dhurriyyatī wa ahlī, yā man lā taḍīʿu ʿindahul-wadāʾiʿ. Faḥfaẓhum wa ʿāfihim min kulli āfatin wa ʿāhah, wa min sūʾil-asqāmi wal-amrāḍ, wa min sharri ṭawāriqil-layli wan-nahār, wa min sharri ʿayni kulli ḥāsidin wa ghilli kulli ḥāqid, wa min aṣdiqāʾis-sūʾ. Allāhummaḥfaẓhum min bayni aydīhim wa min khalfihim wa ʿan aymānihim wa ʿan shamāʾilihim wa min fawqihim wa min taḥtihim.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ ارْزُقْنِي الْحِكْمَةَ فِي تَرْبِيَتِهِمْ، وَالرِّفْقَ فِي مُعَامَلَتِهِمْ، وَالْعَدْلَ بَيْنَهُمْ فِي الْعَطَاءِ وَالْمَحَبَّةِ وَالْكَلَامِ، وَالْقُدْرَةَ عَلَى فَهْمِ حَاجَاتِهِمْ. وَلَا تَجْعَلْنِي أَقْسُو عَلَيْهِمْ حَيْثُ يَحْتَاجُونَ إِلَى الرَّحْمَةِ، وَلَا أَتَهَاوَنُ فِيمَا يَحْتَاجُونَ فِيهِ إِلَى التَّوْجِيهِ وَالنُّصْحِ. اللَّهُمَّ اجْعَلْنِي قُدْوَةً صَالِحَةً لَهُمْ بِأَفْعَالِي قَبْلَ أَقْوَالِي، وَلَا تَجْعَلْنِي أَنْهَاهُمْ عَنْ شَيْءٍ وَأَنَا آتِيهِ، وَلَا أَدْعُوَهُمْ إِلَى خَيْرٍ وَأَنَا غَافِلٌ عَنْهُ. وَارْزُقْنِي الصَّبْرَ إِذَا أَخْطَؤُوا، وَالْحِلْمَ إِذَا غَضِبْتُ، وَالْإِنْصَافَ إِذَا اخْتَلَفُوا، وَأَعِنِّي عَلَى أَنْ أَسْتَمِعَ إِلَيْهِمْ كَمَا أُحِبُّ أَنْ يَسْتَمِعُوا إِلَيَّ. اللَّهُمَّ أَلْهِمْنِي أَنْ أَدْعُوَ لَهُمْ فِي سُجُودِي وَخَلَوَاتِي، وَأَنْ أَذْكُرَهُمْ بِالْخَيْرِ وَأَشْكُرَ لَهُمْ صَغِيرَ إِحْسَانِهِمْ قَبْلَ كَبِيرِهِ. وَاجْعَلْ بَيْتَنَا مَوْضِعَ أَمَانٍ لَا يُخْشَى فِيهِ ظُلْمٌ وَلَا إِهَانَةٌ. وَلَا تَجْعَلْ تَقْصِيرِي أَوْ شِدَّتِي سَبَبًا فِي عُقُوقِهِمْ أَوْ بُعْدِهِمْ عَنْكَ، وَاغْفِرْ لِي مَا فَرَّطْتُ فِيهِ مِنْ حُقُوقِهِمْ، وَأَعِنْهُمْ عَلَى بِرِّي وَأَعِنِّي عَلَى بِرِّهِمْ، وَأَصْلِحْ لِي فِي ذُرِّيَّتِي، إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ.",
    "explanationEs": "¡Oh Allah! Concédeme sabiduría en su educación, amabilidad en mi trato con ellos, justicia entre ellos en el dar, en el afecto y en la palabra, y capacidad para comprender sus necesidades. No dejes que sea duro con ellos cuando necesitan misericordia, ni negligente en lo que requieren orientación y consejo. ¡Oh Allah! Haz que sea para ellos un buen ejemplo con mis actos antes que con mis palabras; no me hagas de quien les prohíbe algo y lo hace él mismo, ni de quien los invita a un bien del que él está descuidado. Concédeme paciencia cuando se equivoquen, mansedumbre cuando me enfade, equidad cuando discrepen, y ayúdame a escucharlos como quiero que me escuchen a mí. ¡Oh Allah! Inspírame a rogar por ellos en mis postraciones y en mi intimidad, a mencionarlos con bien y a agradecer su pequeño favor antes que el grande. Haz de nuestra casa un lugar de seguridad donde no se tema la injusticia ni la humillación. Que mi negligencia o mi dureza no sean causa de su desobediencia hacia mí ni de su alejamiento de Ti; perdóname lo que descuidé de sus derechos, ayúdalos a ser buenos conmigo y ayúdame a ser bueno con ellos, y arregla para mí mi descendencia; me arrepiento ante Ti y soy de los que se someten.",
    "latin": "Allāhumma arzuqniyal-ḥikmata fī tarbiyatihim, war-rifqa fī muʿāmalatihim, wal-ʿadla baynahum fīl-ʿaṭāʾi wal-maḥabbati wal-kalām, wal-qudrata ʿalā fahmi ḥājātihim. Wa lā tajʿalnī aqsū ʿalayhim ḥaythu yaḥtājūna ilār-raḥmah, wa lā atahāwanu fīmā yaḥtājūna fīhi ilāt-tawjīhi wan-nuṣḥ. Allāhumma ijʿalnī qudwatan ṣāliḥatan lahum bi-afʿālī qabla aqwālī, wa lā tajʿalnī anhāhum ʿan shayʾin wa ana ātīh, wa lā adʿuwahum ilā khayrin wa ana ghāfilun ʿanh. Warzuqniṣ-ṣabra idhā akhṭaʾū, wal-ḥilma idhā ghaḍibtu, wal-inṣāfa idhākh-talafū, wa aʿinnī ʿalā an astamiʿa ilayhim kamā uḥibbu an yastamiʿū ilayy. Allāhumma alhimnī an adʿuwa lahum fī sujūdī wa khalawātī, wa an adhkurahum bil-khayri wa ashkura lahum ṣaghīra iḥsānihim qabla kabīrih. Wajʿal baytanā mawḍiʿa amānin lā yukhshā fīhi ẓulmun wa lā ihānah. Wa lā tajʿal taqṣīrī aw shiddatī sababan fī ʿuqūqihim aw buʿdihim ʿank, wagh-fir lī mā farraṭtu fīhi min ḥuqūqihim, wa aʿinhum ʿalā birrī wa aʿinnī ʿalā birrihim, wa aṣliḥ lī fī dhurriyyatī, innī tubtu ilayka wa innī minal-muslimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ لَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّهِمْ وَلَا مَبْلَغَ عِلْمِهِمْ، وَلَا تَجْعَلِ النَّجَاحَ الْمَادِّيَّ غَايَتَهُمُ الْوَحِيدَةَ، بَلِ ارْزُقْهُمْ صَلَاحَ الدِّينِ وَالدُّنْيَا، وَحُسْنَ الْخُلُقِ، وَنَفْعَ النَّاسِ، وَبِرَّ الْوَالِدَيْنِ، وَالرَّحْمَةَ بِالضُّعَفَاءِ. وَاجْعَلْهُمْ يَرَوْنَ الْقِيمَةَ فِي التَّقْوَى وَالْعِلْمِ وَالْأَمَانَةِ لَا فِي الْمَظَاهِرِ وَالْأَرْقَامِ، وَلَا يَقِيسُونَ أَنْفُسَهُمْ بِمَا يَمْلِكُونَ، وَلَا يَقِيسُونَ غَيْرَهُمْ بِمَا يَمْلِكُ غَيْرُهُمْ. وَإِنْ فَتَحْتَ عَلَيْهِمْ بَابَ الرِّزْقِ فَاجْعَلْهُمْ شَاكِرِينَ مُنْفِقِينَ مُتَوَاضِعِينَ، وَإِنْ ضَيَّقْتَ عَلَيْهِمْ فَاجْعَلْهُمْ صَابِرِينَ قَانِعِينَ لَا يُذِلُّونَ أَنْفُسَهُمْ لِمَخْلُوقٍ. وَأَعِذْهُمْ مِنَ الْكِبْرِ وَالْعُجْبِ وَالْحَسَدِ وَحُبِّ الشُّهْرَةِ وَالرِّيَاءِ، وَاجْعَلْ نِيَّاتِهِمْ خَالِصَةً لَكَ وَحْدَكَ. وَاجْعَلْهُمْ أَعْوَانًا عَلَى الْخَيْرِ، رُحَمَاءَ بِالْمُؤْمِنِينَ، ثَابِتِينَ عَلَى الْحَقِّ، يَنْفَعُونَ مُجْتَمَعَهُمْ وَأُمَّتَهُمْ وَالْإِنْسَانِيَّةَ. وَاجْعَلْ فِيهِمْ مِنَ الْعِزَّةِ مَا يَمْنَعُهُمْ مِنَ التَّبَعِيَّةِ الْعَمْيَاءِ، وَمِنَ التَّوَاضُعِ مَا يَحْمِيهِمْ مِنَ الْغُرُورِ، وَاجْعَلْهُمْ لَا تَأْخُذُهُمْ فِيكَ لَوْمَةُ لَائِمٍ.",
    "explanationEs": "¡Oh Allah! No hagas que este mundo sea su mayor preocupación ni el límite de su conocimiento, ni que el éxito material sea su único objetivo; por el contrario, concédeles la rectitud en la religión y en la vida terrenal, el buen carácter, el beneficio para la gente, la piedad hacia los padres y la compasión con los débiles. Haz que vean el valor en la piedad, el conocimiento y la honestidad, y no en las apariencias ni en las cifras; que no se midan a sí mismos por lo que poseen ni midan a los demás por lo que poseen. Si les abres la puerta del sustento, hazlos agradecidos, generosos y humildes; y si se la estrechas, hazlos pacientes y conformes, sin humillarse ante criatura alguna. Presérvalos de la soberbia, la vanagloria, la envidia, el afán de fama y la ostentación, y haz que sus intenciones sean sinceras solo para Ti. Haz que sean ayuda en el bien, compasivos con los creyentes, firmes en la verdad, y que beneficien a su sociedad, a su comunidad y a la humanidad. Pon en ellos la dignidad que les impida el seguidismo ciego y la humildad que los proteja de la vanidad, y haz que en Tu camino no los intimide el reproche de ningún reprochador.",
    "latin": "Allāhumma lā tajʿalid-dunyā akbara hammihim wa lā mablagha ʿilmihim, wa lā tajʿalin-najāḥal-māddiyya ghāyatahumul-waḥīdah, balir-zuqhum ṣalāḥad-dīni wad-dunyā, wa ḥusnal-khuluq, wa nafʿan-nās, wa birral-wālidayn, war-raḥmata biḍ-ḍuʿafāʾ. Wajʿalhum yarawnal-qīmata fīt-taqwā wal-ʿilmi wal-amānati lā fīl-maẓāhiri wal-arqām, wa lā yaqīsūna anfusahum bimā yamlikūn, wa lā yaqīsūna ghayrahum bimā yamliku ghayruhum. Wa in fataḥta ʿalayhim bābar-rizq, fajʿalhum shākirīna munfiqīna mutawāḍiʿīn, wa in ḍayyaqta ʿalayhim fajʿalhum ṣābirīna qāniʿīna lā yudhillūna anfusahum li-makhlūq. Wa aʿidhhum minal-kibri wal-ʿujbi wal-ḥasadi wa ḥubbish-shuhrati war-riyāʾ, wajʿal niyyātihim khāliṣatan laka waḥdak. Wajʿalhum aʿwānan ʿalal-khayr, ruḥamāʾa bil-muʾminīn, thābitīna ʿalal-ḥaqq, yanfaʿūna mujtamaʿahum wa ummatahum wal-insāniyyah. Wajʿal fīhim minal-ʿizzati mā yamnaʿuhum minat-tabaʿiyyatil-ʿamyāʾ, wa minat-tawāḍuʿi mā yaḥmīhim minal-ghurūr, wajʿalhum lā taʾkhudhuhum fīka lawmatu lāʾim.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_marriage",
  "titleAr": "أريد إصلاح علاقتي الزوجية",
  "titleEs": "Quiero arreglar mi matrimonio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَمِنۡ ءَايَٰتِهِۦٓ أَنۡ خَلَقَ لَكُم مِّنۡ أَنفُسِكُمۡ أَزۡوَٰجٗا لِّتَسۡكُنُوٓاْ إِلَيۡهَا وَجَعَلَ بَيۡنَكُم مَّوَدَّةٗ وَرَحۡمَةًۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَتَفَكَّرُونَ ٢١﴾",
    "explanationEs": "Entre Sus signos está haber creado cónyuges de entre ustedes para que encuentren sosiego, y dispuso entre ustedes amor y misericordia. En ello hay signos para quienes reflexionan.",
    "note": "الروم ٢١",
    "noteEs": "Corán 30:21",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ لَا يَحِلُّ لَكُمۡ أَن تَرِثُواْ ٱلنِّسَآءَ كَرۡهٗاۖ وَلَا تَعۡضُلُوهُنَّ لِتَذۡهَبُواْ بِبَعۡضِ مَآ ءَاتَيۡتُمُوهُنَّ إِلَّآ أَن يَأۡتِينَ بِفَٰحِشَةٖ مُّبَيِّنَةٖۚ وَعَاشِرُوهُنَّ بِٱلۡمَعۡرُوفِۚ فَإِن كَرِهۡتُمُوهُنَّ فَعَسَىٰٓ أَن تَكۡرَهُواْ شَيۡـٔٗا وَيَجۡعَلَ ٱللَّهُ فِيهِ خَيۡرٗا كَثِيرٗا ١٩﴾",
    "explanationEs": "¡Oh, creyentes! Quedan abolidas las costumbres [paganas preislámicas] de heredar a las mujeres como un objeto y de obligarlas a casarse y retenerlas por la fuerza para recuperar parte de lo que les habían dado, a menos que ellas cometan un acto de inmoralidad. En lugar de eso, traten amablemente a las mujeres en la convivencia. Y si algo de ellas les llegara a disgustar [sean tolerantes], puede ser que les desagrade algo en lo que Dios ha puesto un bien para ustedes.",
    "note": "النساء ١٩",
    "noteEs": "Corán 4:19",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    "explanationEs": "«El mejor de vosotros es el mejor con su familia, y yo soy el mejor de vosotros con la mía».",
    "note": "الترمذي ٣٨٩٥ · صحيح",
    "noteEs": "Tirmidhi 3895 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اسْتَوْصُوا بِالنِّسَاءِ خَيْرًا",
    "explanationEs": "«Recomendaos mutuamente buen trato hacia las mujeres».",
    "note": "البخاري ٥١٨٥ ومسلم",
    "noteEs": "Bujari 5185 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا، وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ",
    "explanationEs": "«Los creyentes de fe más completa son los de mejor carácter, y los mejores de vosotros son los mejores con sus esposas».",
    "note": "الترمذي ١١٦٢ · حسن صحيح",
    "noteEs": "Tirmidhi 1162 · hasan sahih",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً، إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ",
    "explanationEs": "«Que un creyente no aborrezca a una creyente: si le disgusta un rasgo suyo, estará satisfecho con otro».",
    "note": "مسلم ١٤٦٩",
    "noteEs": "Muslim 1469",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ بَارِكْ لِي فِي زَوْجِي، وَبَارِكْ لَهُ فِيَّ، وَاجْمَعْ بَيْنَنَا فِي خَيْرٍ، وَاجْعَلْ بَيْنَنَا مَوَدَّةً وَرَحْمَةً كَمَا وَعَدْتَ فِي كِتَابِكَ. اللَّهُمَّ اجْعَلْ كُلًّا مِنَّا سَكَنًا لِصَاحِبِهِ، يَسْتُرُ عَيْبَهُ، وَيَحْفَظُ غَيْبَهُ، وَيُعِينُهُ عَلَى طَاعَتِكَ، وَيَصْبِرُ عَلَى تَقْصِيرِهِ. وَإِذَا وَقَعَ بَيْنَنَا خِلَافٌ فَأَلْهِمْنَا الْحِلْمَ وَالْإِنْصَافَ، وَالْكَلِمَةَ الطَّيِّبَةَ، وَلَا تَجْعَلْ لِلشَّيْطَانِ بَيْنَنَا سَبِيلًا. اللَّهُمَّ ارْزُقْنَا الْقَنَاعَةَ بِمَا قَسَمْتَ، وَالشُّكْرَ عَلَى مَا أَعْطَيْتَ، وَاجْعَلْ بَيْتَنَا بَيْتَ ذِكْرٍ وَصَلَاةٍ، وَاجْعَلْنَا قُدْوَةً صَالِحَةً لِأَوْلَادِنَا، وَاجْمَعْنَا فِي الْجَنَّةِ كَمَا جَمَعْتَنَا فِي الدُّنْيَا عَلَى طَاعَتِكَ. اللَّهُمَّ ارْزُقْنَا ذُرِّيَّةً صَالِحَةً تَعْبُدُكَ، وَتَبَرُّنَا، وَتَدْعُو لَنَا بَعْدَ مَوْتِنَا، وَاجْعَلْ كُلَّ مَا نَتَعَاوَنُ عَلَيْهِ فِي بَيْتِنَا خَالِصًا لِوَجْهِكَ، مَقْبُولًا عِنْدَكَ.",
    "explanationEs": "Oh Allah, bendíceme en mi cónyuge y bendice a mi cónyuge en mí; reúnenos en el bien y pon entre nosotros afecto y misericordia, como prometiste en Tu Libro. Oh Allah, haz que cada uno de nosotros sea un sosiego para el otro: que cubra sus defectos, guarde su honra en su ausencia, le ayude a obedecerte y tenga paciencia con sus faltas. Cuando surja un desacuerdo entre nosotros, inspíranos la mansedumbre, la equidad y la palabra buena, y no des a Satanás camino alguno entre nosotros. Oh Allah, concédenos conformidad con lo que has repartido y gratitud por lo que has dado; haz de nuestra casa una casa de recuerdo y de oración, haznos un buen ejemplo para nuestros hijos y reúnenos en el Paraíso como nos reuniste en este mundo en Tu obediencia. Oh Allah, concédenos una descendencia recta que Te adore, nos trate con bondad y suplique por nosotros tras nuestra muerte, y haz que todo aquello en lo que nos ayudamos en nuestro hogar sea sincero por Tu Rostro y aceptado por Ti.",
    "latin": "Allāhumma bārik lī fī zawjī, wa bārik lahu fiyya, wajmaʿ baynanā fī khayr, wajʿal baynanā mawaddatan wa raḥmatan kamā waʿadta fī kitābik. Allāhumma ijʿal kullan minnā sakanan li-ṣāḥibih, yasturu ʿaybah, wa yaḥfaẓu ghaybah, wa yuʿīnuhu ʿalā ṭāʿatik, wa yaṣbiru ʿalā taqṣīrih. Wa idhā waqaʿa baynanā khilāfun fa-alhimnā al-ḥilma wal-inṣāf, wal-kalimata aṭ-ṭayyibah, wa lā tajʿal lish-shayṭāni baynanā sabīlā. Allāhumma urzuqnā al-qanāʿata bimā qasamt, wash-shukra ʿalā mā aʿṭayt, wajʿal baytanā bayta dhikrin wa ṣalāh, wajʿalnā qudwatan ṣāliḥatan li-awlādinā, wajmaʿnā fī al-jannati kamā jamaʿtanā fī ad-dunyā ʿalā ṭāʿatik. Allāhumma urzuqnā dhurriyyatan ṣāliḥatan taʿbuduk, wa tabarrunā, wa tadʿū lanā baʿda mawtinā, wajʿal kulla mā nataʿāwanu ʿalayhi fī baytinā khāliṣan li-wajhik, maqbūlan ʿindak.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَلِّفْ بَيْنَ قَلْبِي وَقَلْبِ زَوْجِي، وَأَصْلِحْ مَا بَيْنَنَا، وَاجْعَلْ بَيْنَنَا مَوَدَّةً وَرَحْمَةً، وَأَذْهِبْ عَنَّا الْجَفَاءَ وَالْخِصَامَ، وَارْزُقْنَا حُسْنَ الْإِصْغَاءِ وَلِينَ الْكَلَامِ، وَاجْعَلْ بَيْتَنَا سَكَنًا يَسُرُّنَا وَيُرْضِيكَ عَنَّا.",
    "explanationEs": "«¡Oh Dios! Une mi corazón y el de mi pareja, arregla lo que hay entre nosotros, pon entre nosotros cariño y misericordia, aparta de nosotros la frialdad y la disputa, concédenos saber escucharnos y suavidad al hablar, y haz de nuestro hogar un lugar de sosiego que nos alegre y que Te complazca».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنَّ بَيْنَنَا مَا لَا يَعْلَمُهُ إِلَّا أَنْتَ، فَأَعِنِّي عَلَى الصَّبْرِ وَالْعَفْوِ وَالتَّغَافُلِ، وَافْتَحْ لِي بَابَ الْحِوَارِ الْهَادِئِ مَعَ شَرِيكِ حَيَاتِي، وَاحْفَظْ بَيْتَنَا مِنْ كَيْدِ الشَّيْطَانِ الَّذِي يَسْعَى لِلتَّفْرِيقِ بَيْنَ الْمَرْءِ وَزَوْجِهِ.",
    "explanationEs": "«Señor mío, entre nosotros hay cosas que solo Tú conoces: ayúdame a tener paciencia, a perdonar y a pasar por alto, ábreme la puerta de un diálogo sereno con mi pareja y protege nuestro hogar de la artimaña de Shaitán, que procura separar al hombre de su esposa».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَصْلِحْنِي لِزَوْجِي وَأَصْلِحْهُ لِي، وَأَلْهِمْنَا أَدَاءَ حُقُوقِ بَعْضِنَا بِإِحْسَانٍ، وَارْزُقْنَا الرِّضَا بِمَا قَسَمْتَ، وَاجْعَلْنَا لِبَعْضِنَا سَنَدًا فِي الشِّدَّةِ وَأُنْسًا فِي الرَّخَاءِ، وَاجْمَعْنَا عَلَى الْخَيْرِ فِي الدُّنْيَا وَالْآخِرَةِ.",
    "explanationEs": "«¡Oh Dios! Hazme apto para mi pareja y hazla apta para mí, inspíranos a cumplir con excelencia nuestros derechos mutuos, concédenos conformidad con lo que has repartido, haznos apoyo el uno del otro en la dificultad y compañía en la bonanza, y reúnenos en el bien en esta vida y en la otra».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_family_problems",
  "titleAr": "أعاني من مشاكل عائلية",
  "titleEs": "Tengo problemas familiares",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِنَّمَا ٱلۡمُؤۡمِنُونَ إِخۡوَةٞ فَأَصۡلِحُواْ بَيۡنَ أَخَوَيۡكُمۡۚ وَٱتَّقُواْ ٱللَّهَ لَعَلَّكُمۡ تُرۡحَمُونَ ١٠﴾",
    "explanationEs": "Los creyentes son hermanos entre sí; reconcilien a sus hermanos y tengan temor de Dios para que Él les tenga misericordia.",
    "note": "الحجرات ١٠",
    "noteEs": "Corán 49:10",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِنِ ٱمۡرَأَةٌ خَافَتۡ مِنۢ بَعۡلِهَا نُشُوزًا أَوۡ إِعۡرَاضٗا فَلَا جُنَاحَ عَلَيۡهِمَآ أَن يُصۡلِحَا بَيۡنَهُمَا صُلۡحٗاۚ وَٱلصُّلۡحُ خَيۡرٞۗ وَأُحۡضِرَتِ ٱلۡأَنفُسُ ٱلشُّحَّۚ وَإِن تُحۡسِنُواْ وَتَتَّقُواْ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعۡمَلُونَ خَبِيرٗا ١٢٨﴾",
    "explanationEs": "Si una mujer teme de su marido maltrato o rechazo, no incurrirán en falta si ambos llegan a un acuerdo, pues un acuerdo [justo] es lo mejor. El alma es propensa a la avaricia, pero si hacen el bien y tienen temor de Dios, sepan que Dios sabe bien cuanto hacen.",
    "note": "النساء ١٢٨",
    "noteEs": "Corán 4:128",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَلَا أُخْبِرُكُمْ بِأَفْضَلَ مِنْ دَرَجَةِ الصِّيَامِ وَالصَّلَاةِ وَالصَّدَقَةِ؟ قَالُوا: بَلَى. قَالَ: إِصْلَاحُ ذَاتِ الْبَيْنِ",
    "explanationEs": "«¿Os informo de algo mejor que el ayuno, la oración y la limosna? —Sí. —Reconciliar a la gente».",
    "note": "أبو داود ٤٩١٩ · صحيح",
    "noteEs": "Abu Dawud 4919 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ، وَلَكِنَّ الْوَاصِلَ الَّذِي إِذَا قُطِعَتْ رَحِمُهُ وَصَلَهَا",
    "explanationEs": "«No es quien mantiene los lazos aquel que corresponde, sino quien, cuando le cortan los suyos, los une».",
    "note": "البخاري ٥٩٩١",
    "noteEs": "Bujari 5991",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا يَدْخُلُ الْجَنَّةَ قَاطِعٌ",
    "explanationEs": "«No entrará en el Paraíso quien corta los lazos de parentesco».",
    "note": "البخاري ٥٩٨٤ ومسلم",
    "noteEs": "Bujari 5984 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "وَلَا تَحَاسَدُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا",
    "explanationEs": "«No os envidiéis, no os odiéis, no os deis la espalda y sed siervos de Dios, hermanos».",
    "note": "مسلم ٢٥٦٣",
    "noteEs": "Muslim 2563",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ اجْمَعْ قُلُوبَنَا عَلَى الْمَحَبَّةِ وَالْخَيْرِ، وَأَلِّفْ بَيْنَنَا كَمَا أَلَّفْتَ بَيْنَ قُلُوبِ عِبَادِكَ الصَّالِحِينَ، وَأَصْلِحْ مَا بَيْنَنَا إِذَا اخْتَلَفْنَا، وَأَزِلْ مِنْ بُيُوتِنَا أَسْبَابَ النِّزَاعِ وَالْخِصَامِ، وَأَلْهِمْنَا كَلِمَةً طَيِّبَةً تُطْفِئُ الْغَضَبَ، وَقَلْبًا يَعْفُو وَيَصْفَحُ. وَارْزُقْنِي مَوَدَّةً وَرَحْمَةً مَعَ رَفِيقِ دَرْبِي، وَأَعِنَّا عَلَى أَنْ نَكُونَ سَكَنًا لِبَعْضِنَا، نَسْتُرُ عُيُوبَ بَعْضِنَا وَنُعِينُ عَلَى طَاعَتِكَ. رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي، رَبَّنَا وَتَقَبَّلْ دُعَاءِ. وَاجْعَلْ مَجَالِسَنَا مَجَالِسَ خَيْرٍ وَذِكْرٍ، وَنَقِّ أَلْسِنَتَنَا مِنَ الْغِيبَةِ وَالنَّمِيمَةِ، وَطَهِّرْ صُدُورَنَا مِنَ الشَّحْنَاءِ. وَاجْعَلْنَا أَهْلَ بَيْتٍ يَجْتَمِعُونَ عَلَى الصَّلَاةِ وَعَلَى الطَّعَامِ وَعَلَى الْحَدِيثِ الطَّيِّبِ. وَاجْعَلْ فِي بُيُوتِنَا سُنَنًا مُبَارَكَةً: سَلَامًا إِذَا دَخَلْنَا، وَبَسْمَلَةً عِنْدَ الطَّعَامِ، وَشُكْرًا عَلَى النِّعْمَةِ، وَصَلَاةً فِي جَمَاعَةٍ، وَذِكْرًا عِنْدَ الصَّبَاحِ وَالْمَسَاءِ. اللَّهُمَّ ارْحَمْ وَالِدَيَّ كَمَا رَبَّيَانِي صَغِيرًا، وَاغْفِرْ لَهُمَا وَأَكْرِمْ نُزُلَهُمَا، وَأَعِنِّي عَلَى بِرِّهِمَا وَهُمَا حَيَّانِ وَبَعْدَ الْمَمَاتِ، وَاجْعَلْ بِرِّي بِهِمَا سَبَبًا لِرِضَاكَ عَنِّي.",
    "explanationEs": "¡Oh Allah! Reúne nuestros corazones en el amor y el bien, une nuestros afectos como uniste los de Tus siervos justos, reconcilia lo que hay entre nosotros cuando discrepemos y elimina de nuestros hogares las causas de disputa y de conflicto; inspíranos una palabra buena que apague la ira y un corazón que perdone y pase por alto. Concédeme afecto y misericordia con quien comparte mi vida, y ayúdanos a ser un sosiego el uno para el otro, cubriendo las faltas mutuas y ayudándonos en Tu obediencia. Señor mío, haz que yo establezca la oración, y también mi descendencia; Señor nuestro, acepta mi súplica. Haz que nuestras reuniones sean reuniones de bien y de recuerdo, limpia nuestras lenguas de la maledicencia y la calumnia, y purifica nuestros pechos del rencor. Haznos gente de casa que se reúne para la oración, para la comida y para la buena conversación. Haz que haya en nuestros hogares costumbres bendecidas: saludar al entrar, decir «en el nombre de Allah» antes de comer, agradecer la bendición, rezar en comunidad y recordar a Allah por la mañana y por la tarde. ¡Oh Allah! Ten misericordia de mis padres como me criaron de pequeño, perdónalos, honra su morada, ayúdame a ser bueno con ellos en vida y tras su muerte, y haz que mi buen trato hacia ellos sea causa de Tu complacencia conmigo.",
    "latin": "Allāhummaj-maʿ qulūbanā ʿalal-maḥabbati wal-khayr, wa allif baynanā kamā allafta bayna qulūbi ʿibādikaṣ-ṣāliḥīn, wa aṣliḥ mā baynanā idhākh-talafnā, wa azil min buyūtinā asbāban-nizāʿi wal-khiṣām, wa alhimnā kalimatan ṭayyibatan tuṭfiʾul-ghaḍab, wa qalban yaʿfū wa yaṣfaḥ. Warzuqnī mawaddatan wa raḥmatan maʿa rafīqi darbī, wa aʿinnā ʿalā an nakūna sakanan li-baʿḍinā, nasturu ʿuyūba baʿḍinā wa nuʿīnu ʿalā ṭāʿatik. Rabbij-ʿalnī muqīmaṣ-ṣalāti wa min dhurriyyatī, Rabbanā wa taqabbal duʿāʾ. Wajʿal majālisanā majālisa khayrin wa dhikr, wa naqqi alsinatanā minal-ghībati wan-namīmah, wa ṭahhir ṣudūranā minash-shaḥnāʾ. Wajʿalnā ahla baytin yajtamiʿūna ʿalaṣ-ṣalāti wa ʿalaṭ-ṭaʿāmi wa ʿalal-ḥadīthiṭ-ṭayyib. Wajʿal fī buyūtinā sunanan mubārakah: salāman idhā dakhalnā, wa basmalatan ʿindaṭ-ṭaʿām, wa shukran ʿalan-niʿmah, wa ṣalātan fī jamāʿah, wa dhikran ʿindaṣ-ṣabāḥi wal-masāʾ. Allāhummarḥam wālidayya kamā rabbayānī ṣaghīrā, wagh-fir lahumā wa akrim nuzulahumā, wa aʿinnī ʿalā birrihimā wa humā ḥayyāni wa baʿdal-mamāt, wajʿal birrī bihimā sababan li-riḍāka ʿannī.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَا مُصْلِحَ الْقُلُوبِ، أَصْلِحْ ذَاتَ بَيْنِنَا فِي أُسْرَتِنَا، وَاجْمَعْ شَمْلَنَا بَعْدَ الْفُرْقَةِ، وَانْزِعْ مِنْ صُدُورِنَا كُلَّ غِلٍّ وَحِقْدٍ، وَاجْعَلْنَا إِخْوَةً مُتَحَابِّينَ نَتَسَامَحُ وَنَتَعَاوَنُ وَلَا يَنْقَطِعُ بَيْنَنَا الْوُدُّ.",
    "explanationEs": "«¡Oh Dios, que reconcilias los corazones! Arregla lo que hay entre nosotros en nuestra familia, reúne lo que se dispersó, arranca de nuestros pechos todo rencor y resentimiento y haznos hermanos que se quieren, se perdonan, se ayudan y no pierden nunca el afecto».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ هَوِّنْ عَلَيَّ مَا أَلْقَاهُ مِنْ أَهْلِي، وَأَعِنِّي عَلَى أَنْ أَصِلَ مَنْ قَطَعَنِي وَأُعْطِيَ مَنْ حَرَمَنِي وَأَعْفُوَ عَمَّنْ ظَلَمَنِي، وَلَا تَجْعَلْ خِلَافَاتِنَا تَهْدِمُ مَا بَنَيْنَاهُ، وَاحْفَظْ لِسَانِي مِنْ كَلِمَةٍ تُؤْذِي وَقَلْبِي مِنْ قَسْوَةٍ.",
    "explanationEs": "«Señor mío, alivia lo que me toca vivir con mi familia; ayúdame a unir a quien me corta, a dar a quien me priva y a perdonar a quien me perjudica; que nuestras diferencias no destruyan lo que hemos construido, y guarda mi lengua de la palabra que hiere y mi corazón de la dureza».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْحِكْمَةَ فِي التَّعَامُلِ مَعَ أَهْلِي، وَالصَّبْرَ عَلَى طِبَاعِهِمْ، وَالْعَدْلَ فِيمَا بَيْنَنَا، فَاهْدِهِمْ إِلَى الْحَقِّ وَاهْدِنِي، وَاجْعَلْ مَا بَيْنَنَا مُصَالَحَةً تُرْضِيكَ، وَاحْفَظْ أُسْرَتَنَا مِنْ نَزَغَاتِ الشَّيْطَانِ وَوَسَاوِسِهِ.",
    "explanationEs": "«¡Oh Dios! Te pido sabiduría para tratar con mi familia, paciencia con sus temperamentos y justicia entre nosotros; guíalos hacia la verdad y guíame a mí, haz que lo que hay entre nosotros sea una reconciliación que Te complazca y protege a nuestra familia de los incitamientos y susurros de Shaitán».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_tawba",
  "titleAr": "أريد التوبة وترك المعاصي",
  "titleEs": "Quiero arrepentirme y dejar los pecados",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_prayer_steadfast",
  "titleAr": "أريد الثبات والخشوع في الصلاة",
  "titleEs": "Quiero constancia y recogimiento en la oración",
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
  "id": "ah_strong_iman",
  "titleAr": "أريد تقوية إيماني وحسن ظني بالله",
  "titleEs": "Quiero fortalecer mi fe y mi buena opinión de Allah",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_good_ending",
  "titleAr": "أطلب حسن الخاتمة وأخاف عذاب القبر",
  "titleEs": "Pido un buen final y temo el castigo de la tumba",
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
  "id": "ah_gratitude",
  "titleAr": "أريد شكر الله على نعمه",
  "titleEs": "Quiero agradecer a Allah sus bendiciones",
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
  "id": "ah_hard_trial",
  "titleAr": "أمر بابتلاء صعب وأريد الخروج منه",
  "titleEs": "Atravieso una prueba difícil y quiero salir de ella",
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
  "titleAr": "أطلب النجاح والفهم وسرعة الحفظ",
  "titleEs": "Pido éxito, comprensión y rapidez al memorizar",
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
  "titleAr": "أطلب التوفيق في مشروع أو فرصة جديدة",
  "titleEs": "Pido acierto en un proyecto o una nueva oportunidad",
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
  "titleAr": "أريد الزواج وأبحث عن شريك صالح",
  "titleEs": "Quiero casarme y busco una pareja piadosa",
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
 }
];

(function (global) {
  const groups = ahwalData;
  const sectionModule = {
    id: 'ahwal',
    folders: [{"id":"ahcat_health","titleAr":"الصحة والشفاء","titleEs":"Salud","children":["ah_sick","ah_insomnia","ah_waswas","ah_fear_illness","ah_evil_eye"]},{"id":"ahcat_emotional","titleAr":"الحالة النفسية","titleEs":"Estado emocional","children":["ah_sad","ah_worried","ah_anxious_afraid","ah_lonely","ah_frustrated","ah_patience"]},{"id":"ahcat_rizq","titleAr":"الرزق والمال والعمل","titleEs":"Sustento y trabajo","children":["ah_seek_rizq","ah_job","ah_lose_job","ah_business","ah_barakah_money","ah_debt"]},{"id":"ahcat_home","titleAr":"السكن والاستقرار","titleEs":"Vivienda y estabilidad","children":["ah_house","ah_new_country","ah_blessed_home"]},{"id":"ahcat_family","titleAr":"الأسرة والأبناء","titleEs":"Familia","children":["ah_righteous_offspring","ah_guide_children","ah_marriage","ah_family_problems"]},{"id":"ahcat_faith","titleAr":"الدين والإيمان","titleEs":"Fe y espiritualidad","children":["ah_tawba","ah_prayer_steadfast","ah_guidance","ah_strong_iman","ah_good_ending","ah_memorize_quran","ah_gratitude"]},{"id":"ahcat_trials","titleAr":"المشاكل والابتلاءات","titleEs":"Problemas y dificultades","children":["ah_oppressed","ah_hard_trial","ah_no_solution","ah_need_fulfilled","ah_awaiting_news","ah_relief","ah_protect_people"]},{"id":"ahcat_study","titleAr":"الدراسة والمستقبل","titleEs":"Estudios y futuro","children":["ah_exam","ah_success","ah_right_decision","ah_project","ah_travel","ah_ease_affairs"]},{"id":"ahcat_other","titleAr":"الزواج وحالات أخرى","titleEs":"Matrimonio y otras situaciones","children":["ah_marry","ah_miss_deceased"]}],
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
