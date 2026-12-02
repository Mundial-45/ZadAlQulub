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
    "text": "اللَّهُمَّ فَرِّجْ هَمِّي، وَاشْرَحْ صَدْرِي، وَيَسِّرْ أَمْرِي، وَاغْفِرْ ذَنْبِي، وَأَصْلِحْ قَلْبِي، وَاكْتُبْ لِي الْخَيْرَ حَيْثُ كَانَ، ثُمَّ اجْعَلْنِي رَاضِيًا بِهِ مُطْمَئِنًّا إِلَيْهِ. لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ، فَنَجِّنِي مِنَ الْغَمِّ كَمَا نَجَّيْتَ يُونُسَ عَلَيْهِ السَّلَامُ، فَإِنَّكَ قُلْتَ: ﴿وَكَذَٰلِكَ نُـۨجِي ٱلۡمُؤۡمِنِينَ ٨٨﴾. اللَّهُمَّ اجْعَلْ لِي مِنْ أَمْرِي يُسْرًا، وَمِنْ هَمِّي فَرَجًا، وَارْزُقْنِي مِنْ حَيْثُ لَا أَحْتَسِبُ، وَبَارِكْ لِي فِي يَوْمِي وَلَيْلَتِي، وَاجْعَلْ قَلْبِي مُطْمَئِنًّا بِذِكْرِكَ، فَإِنَّكَ قُلْتَ: ﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ۝﴾. اللَّهُمَّ اجْعَلِ الْقُرْآنَ الْعَظِيمَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي وَغَمِّي، يَا رَبَّ الْعَالَمِينَ. وَاجْعَلْنِي لَكَ ذَاكِرًا شَاكِرًا فِي كُلِّ حَالٍ، رَاضِيًا بِمَا قَسَمْتَ لِي.",
    "explanationEs": "¡Oh Allah! Alivia mi preocupación, dilata mi pecho, facilita mi asunto, perdona mi pecado, rectifica mi corazón y decreta para mí el bien dondequiera que esté, y luego hazme sentir complacido y tranquilo con ello. «No hay más dios que Tú. ¡Gloria a Ti! Ciertamente he sido de los injustos». Sálvame de la angustia como salvaste a Yunus, la paz sea con él, pues Tú dijiste: «Así es como salvamos a los creyentes». Oh Allah, dame facilidad en mi asunto y alivio en mi preocupación, provéeme desde donde no lo espero, bendíceme en mi día y en mi noche, y haz que mi corazón encuentre sosiego en Tu recuerdo, pues Tú dijiste: «¿Acaso no es con el recuerdo de Allah con lo que se sosiegan los corazones?». Oh Allah, haz del Corán grandioso la primavera de mi corazón, la luz de mi pecho, lo que disipe mi tristeza y lo que aleje mi preocupación y mi angustia, oh Señor de los mundos. Hazme de los que Te recuerdan y Te agradecen en toda circunstancia, conforme con lo que me has repartido.",
    "latin": "Allāhumma farrij hammī, washraḥ ṣadrī, wa yassir amrī, waghfir dhanbī, wa aṣliḥ qalbī, waktub liyal-khayra ḥaythu kān, thummajʿalnī rāḍiyan bihi muṭmaʾinnan ilayh. Lā ilāha illā Anta subḥānaka innī kuntu mina aẓ-ẓālimīn; fa-najjinī mina al-ghammi kamā najjayta Yūnusa ʿalayhi as-salām, fa-innaka qult: wa kadhālika nunjī al-muʾminīn. Allāhumma ijʿal lī min amrī yusrā, wa min hammī farajā, warzuqnī min ḥaythu lā aḥtasib, wa bārik lī fī yawmī wa laylatī, wajʿal qalbī muṭmaʾinnan bi-dhikrik, fa-innaka qult: alā bi-dhikri Allāhi taṭmaʾinnu al-qulūb. Allāhumma ijʿali al-Qurʾāna al-ʿaẓīma rabīʿa qalbī, wa nūra ṣadrī, wa jalāʾa ḥuznī, wa dhahāba hammī wa ghammī, yā Rabba al-ʿālamīn. Wajʿalnī laka dhākiran shākiran fī kulli ḥāl, rāḍiyan bimā qasamta lī.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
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
    "text": "اللَّهُمَّ إِذَا مَلَأَ الْخَوْفُ قَلْبِي فَذَكِّرْنِي بِأَنَّكَ رَبُّ كُلِّ شَيْءٍ وَأَنَّ أَمْرِي كُلَّهُ بِيَدِكَ. اللَّهُمَّ أَعِنِّي عَلَى مُوَاجَهَةِ مَا أَخَافُ بِالْحِكْمَةِ وَالشَّجَاعَةِ، وَاصْرِفْ عَنِّي الْوَهْمَ وَالْقَلَقَ. لَا تَجْعَلْ خَوْفِي يُعَطِّلُ وَاجِبَاتِي، وَارْزُقْنِي طُمَأْنِينَةً تُعِينُنِي عَلَى الْعَمَلِ وَحُسْنِ الِاخْتِيَارِ. وَاجْعَلِ اعْتِمَادِي عَلَيْكَ صَادِقًا فِي كُلِّ حَالٍ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ خَوْفٍ يُقْعِدُنِي عَنْ وَاجِبِي، وَمِنْ قَلَقٍ يُفْسِدُ عَلَيَّ يَوْمِي، وَمِنْ وَسْوَاسٍ يُضْعِفُ يَقِينِي، وَمِنْ سُوءِ الظَّنِّ بِكَ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا أَخَافُ وَأَحْذَرُ. وَاجْعَلْنِي مُوقِنًا بِقَوْلِكَ: ﴿قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا ۚ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ ۝﴾. فَأَنْتَ حَسْبِي، وَإِلَيْكَ أَمْرِي، وَبِكَ أَمْنِي وَطُمَأْنِينَتِي.",
    "explanationEs": "¡Oh Allah! Cuando el temor llene mi corazón, hazme recordar que Tú eres el Señor de todas las cosas y que todos mis asuntos están bajo Tu dominio. Ayúdame a afrontar aquello que temo con sabiduría y valentía, y aparta de mí las preocupaciones infundadas y la ansiedad. No permitas que el miedo me impida cumplir mis responsabilidades. Concédeme tranquilidad para actuar y elegir correctamente, y haz que mi confianza en Ti sea sincera en toda circunstancia. Oh Allah, me refugio en Ti de un miedo que me impida cumplir con mi deber, de una inquietud que me arruine el día, de un susurro que debilite mi certeza y de pensar mal de Ti; y me refugio en Ti del mal de lo que temo y de lo que me inquieta. Hazme tener certeza en Tu palabra: «Di: Nada nos sucederá excepto lo que Allah ha escrito para nosotros; Él es nuestro Protector, y en Allah deben confiar los creyentes». Tú me bastas, a Ti pertenece mi asunto, y en Ti están mi seguridad y mi sosiego.",
    "latin": "Allāhumma idhā malaʾa al-khawfu qalbī fa-dhakkirnī bi-annaka rabbu kulli shayʾin wa-anna amrī kullahu bi-yadik. Allāhumma aʿinnī ʿalā muwājahati mā akhāfu bil-ḥikmati wash-shajāʿah, waṣrif ʿannī al-wahma wal-qalaq. Lā tajʿal khawfī yuʿaṭṭilu wājibātī, warzuqnī ṭumaʾnīnatan tuʿīnunī ʿalā al-ʿamali wa-ḥusni al-ikhtiyār. Wajʿal iʿtimādī ʿalayka ṣādiqan fī kulli ḥāl. Allāhumma innī aʿūdhu bika min khawfin yuqʿidunī ʿan wājibī, wa min qalaqin yufsidu ʿalayya yawmī, wa min waswāsin yuḍʿifu yaqīnī, wa min sūʾi aẓ-ẓanni bik, wa aʿūdhu bika min sharri mā akhāfu wa aḥdhar. Wajʿalnī mūqinan bi-qawlik: Qul lan yuṣībanā illā mā kataba Allāhu lanā huwa mawlānā, wa ʿalā Allāhi fal-yatawakkali al-muʾminūn. Fa-Anta ḥasbī, wa ilayka amrī, wa bika amnī wa ṭumaʾnīnatī.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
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
    "text": "﴿رَبِّ لَا تَذَرۡنِي فَرۡدٗا وَأَنتَ خَيۡرُ ٱلۡوَٰرِثِينَ ٨٩﴾",
    "explanationEs": "«¡Señor mío! No me dejes solo [sin descendencia], aunque Tú eres el mejor de los herederos». — Isa García",
    "latin": "Rabbi lā tadharnī fardan wa Anta khayrul-wārithīn.",
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "note": "سورة الأنبياء 89",
    "noteEs": "Corán 21:89",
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
    "text": "يَا رَبِّ، هَا أَنَا أَقِفُ بِبَابِكَ، وَلَيْسَ لِي بَعْدَكَ بَابٌ أَرْجُوهُ، وَلَا مَلْجَأَ أَلُوذُ بِهِ إِلَّا رَحْمَتُكَ. جِئْتُكَ بِهُمُومِي الَّتِي أَثْقَلَتْ صَدْرِي، وَبِأَفْكَارِي الَّتِي أَتْعَبَتْ عَقْلِي، وَبِأَحْزَانِي الَّتِي لَا يَعْلَمُ حَقِيقَتَهَا إِلَّا أَنْتَ. يَا رَبِّ، أَنْتَ الَّذِي تَسْمَعُ أَنِينَ الْمَكْرُوبِ، وَتَرَى دَمْعَةَ الْمَهْمُومِ، وَتَعْلَمُ مَا تُخْفِي الصُّدُورُ، فَلَا يَضِيعُ عِنْدَكَ نِدَاءُ مَنْ دَعَاكَ. وَقَدْ قُلْتَ وَقَوْلُكَ الْحَقُّ: ﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ﴾، فَهَا أَنَا أَدْعُوكَ دُعَاءَ الْغَرِيقِ، وَأَسْأَلُكَ سُؤَالَ الْمِسْكِينِ، فَاشْرَحْ صَدْرِي، وَخَفِّفْ حِمْلِي، وَاجْعَلْ لِي بَعْدَ الضِّيقِ سَعَةً، وَبَعْدَ الْحُزْنِ سُرُورًا. فَارْحَمْنِي بِرَحْمَتِكَ، وَأَغِثْنِي بِلُطْفِكَ، وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ.",
    "explanationEs": "¡Oh Señor! Heme aquí ante Tu puerta, y no tengo otra puerta tras de Ti que pueda esperar, ni refugio al que acogerme excepto Tu misericordia. He venido a Ti con mis preocupaciones que han apesadumbrado mi pecho, con mis pensamientos que han fatigado mi mente y con mis tristezas cuya verdadera realidad solo Tú conoces. Señor, Tú escuchas el gemido del afligido, ves la lágrima del preocupado y conoces lo que ocultan los pechos; ante Ti no se pierde la llamada de quien Te invoca. Y Tú has dicho, y Tu palabra es la verdad: «Y cuando Mis siervos te pregunten por Mí, ciertamente estoy cerca: respondo a la súplica de quien Me invoca cuando Me invoca». Aquí estoy, invocándote como el que se ahoga y pidiéndote como el necesitado: ensancha mi pecho, aligera mi carga y dame holgura después de la estrechez y alegría después de la tristeza. Ten misericordia de mí por Tu misericordia, auxíliame con Tu sutileza y hazme de Tus siervos virtuosos.",
    "latin": "Yā Rabbi, hā ana aqifu bi-bābika, wa laysa lī baʿdaka bābun arjūh, wa lā maljaʾa alūdhu bihi illā raḥmatuk. Jiʾtuka bi-humūmī allatī athqalat ṣadrī, wa bi-afkārī allatī atʿabat ʿaqlī, wa bi-aḥzānī allatī lā yaʿlamu ḥaqīqatahā illā Ant. Yā Rabb, Anta alladhī tasmaʿu anīna al-makrūb, wa tarā damʿata al-mahmūm, wa taʿlamu mā tukhfī aṣ-ṣudūr, fa-lā yaḍīʿu ʿindaka nidāʾu man daʿāk. Wa qad qulta wa qawluka al-ḥaqq: wa idhā saʾalaka ʿibādī ʿannī fa-innī qarīb, ujību daʿwata ad-dāʿi idhā daʿān; fa-hā ana adʿūka duʿāʾa al-gharīq, wa asʾaluka suʾāla al-miskīn, fa-shraḥ ṣadrī, wa khaffif ḥimlī, wajʿal lī baʿda aḍ-ḍīqi saʿah, wa baʿda al-ḥuzni surūrā. Farḥamnī bi-raḥmatik, wa aghithnī bi-luṭfik, wajʿalnī min ʿibādika al-ṣāliḥīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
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
    "text": "يَا رَبِّ، إِنْ ضَاقَتْ عَلَيَّ الْأَرْضُ بِمَا رَحُبَتْ، فَذَكِّرْنِي بِأَنَّ رَحْمَتَكَ وَاسِعَةٌ، وَإِنْ وَجَدْتُ الْأَبْوَابَ مُغْلَقَةً، فَافْتَحْ لِي مِنْ فَضْلِكَ بَابًا لَمْ أَكُنْ أَحْتَسِبُهُ، وَإِنْ تَعَسَّرَ أَمْرِي، فَيَسِّرْهُ إِنْ كَانَ فِيهِ خَيْرٌ لِدِينِي وَدُنْيَايَ وَآخِرَتِي. يَا رَبِّ، أَنْتَ الَّذِي قُلْتَ: ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا ۝﴾، فَلَنْ يَغْلِبَ عُسْرٌ يُسْرَيْنِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ، فَإِنَّهُ لَا يَمْلِكُهَا إِلَّا أَنْتَ. وَإِذَا تَأَخَّرَ الْفَرَجُ فَارْزُقْنِي الصَّبْرَ الْجَمِيلَ، وَإِذَا جَاءَ فَارْزُقْنِي الشُّكْرَ الْجَزِيلَ، وَلَا تَجْعَلْ قَلْبِي يَتَعَلَّقُ بِالْأَسْبَابِ وَيَنْسَى مُسَبِّبَهَا. فَإِنَّ خَزَائِنَ السَّمَاوَاتِ وَالْأَرْضِ بِيَدِكَ، وَأَنْتَ خَيْرُ الرَّازِقِينَ. وَاهْدِنِي إِلَى مَا تُحِبُّ وَتَرْضَى، وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ.",
    "explanationEs": "¡Oh Señor! Si la tierra se estrecha para mí a pesar de su vastedad, recuérdame que Tu misericordia es amplia; si hallo las puertas cerradas, ábreme por Tu gracia una puerta que no tenía calculada; y si mi asunto se dificulta, facilítalo si en él hay un bien para mi religión, mi vida terrenal y mi Vida Futura. Señor, Tú eres Quien dijo: «Ciertamente, junto a la dificultad hay facilidad. Ciertamente, junto a la dificultad hay facilidad»; y una dificultad no vencerá a dos facilidades. Oh Allah, Te pido de Tu favor y de Tu misericordia, pues nadie los posee sino Tú. Si el alivio se retrasa, concédeme una paciencia hermosa; y cuando llegue, concédeme un agradecimiento abundante. No permitas que mi corazón se aferre a los medios y olvide a Quien los dispone. Pues los tesoros de los cielos y de la tierra están en Tu mano, y Tú eres el mejor de los proveedores. Guíame hacia lo que amas y Te complace, y hazme de Tus siervos virtuosos.",
    "latin": "Yā Rabbi, in ḍāqat ʿalayyal-arḍu bi-mā raḥubat, fa-dhakkirnī bi-anna raḥmataka wāsiʿah, wa in wajadtul-abwāba mughlaqatan, faftaḥ lī min faḍlika bāban lam akun aḥtasibuh, wa in taʿassara amrī, fa-yassirhu in kāna fīhi khayrun li-dīnī wa dunyāya wa ākhiratī. Yā Rabb, Anta alladhī qult: fa-inna maʿa al-ʿusri yusrā, inna maʿa al-ʿusri yusrā; fa-lan yaghliba ʿusrun yusrayn. Allāhumma innī asʾaluka min faḍlika wa raḥmatik, fa-innahu lā yamlikuhā illā Ant. Wa idhā taʾakhkhara al-faraju fa-rzuqnī aṣ-ṣabra al-jamīl, wa idhā jāʾa fa-rzuqnī ash-shukra al-jazīl, wa lā tajʿal qalbī yataʿallaqu bil-asbābi wa yansā musabbibahā. Fa-inna khazāʾina as-samāwāti wal-arḍi bi-yadik, wa Anta khayru ar-rāziqīn. Wahdinī ilā mā tuḥibbu wa tarḍā, wajʿalnī min ʿibādika al-ṣāliḥīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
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
    "text": "اللَّهُمَّ ارْزُقْنِي قُوَّةً عَلَى طَاعَتِكَ، وَصَبْرًا عَلَى مَا أُوَاجِهُ مِنَ الصُّعُوبَاتِ. اللَّهُمَّ إِذَا ضَعُفَتْ نَفْسِي فَذَكِّرْنِي بِغَايَتِي، وَإِذَا طَالَ الِابْتِلَاءُ فَأَعِنِّي عَلَى الثَّبَاتِ. لَا تَجْعَلْنِي أَسْتَسْلِمُ لِلْيَأْسِ، وَوَفِّقْنِي لِبَذْلِ الْجُهْدِ فِي الْخَيْرِ. وَاجْعَلْ صَبْرِي مَقْرُونًا بِالْعَمَلِ وَالدُّعَاءِ، وَارْزُقْنِي حُسْنَ الْعَاقِبَةِ. اللَّهُمَّ أَفْرِغْ عَلَيَّ صَبْرًا، وَثَبِّتْ قَدَمِي، وَانْصُرْنِي عَلَى نَفْسِي وَهَوَايَ، فَإِنَّكَ قُلْتَ لِنَبِيِّكَ ﷺ: ﴿وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ﴾، فَلَا صَبْرَ لِي إِلَّا بِكَ، وَلَا قُوَّةَ لِي إِلَّا مِنْكَ. اللَّهُمَّ اجْعَلْنِي مِنَ الصَّابِرِينَ الَّذِينَ تُوَفِّيهِمْ أُجُورَهُمْ بِغَيْرِ حِسَابٍ، وَأَبْدِلْنِي بَعْدَ الْعُسْرِ يُسْرًا. وَاجْعَلْ لِي مِنْ كُلِّ هَمٍّ فَرَجًا، وَمِنْ كُلِّ ضِيقٍ مَخْرَجًا، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh Allah! Concédeme fuerza para obedecerte y paciencia ante las dificultades que afronto. Cuando mi alma se debilite, hazme recordar mi propósito; y cuando la prueba se prolongue, ayúdame a mantenerme firme. No permitas que me entregue a la desesperación y ayúdame a esforzarme por el bien. Haz que mi paciencia vaya acompañada de acciones y súplicas, y concédeme un buen desenlace. Oh Allah, derrama sobre mí paciencia, afianza mis pasos y dame la victoria sobre mi alma y mis pasiones, pues dijiste a Tu Profeta ﷺ: «Ten paciencia, y tu paciencia no es sino por Allah»; no tengo, pues, paciencia sino por Ti, ni fuerza sino la que viene de Ti. Oh Allah, hazme de los pacientes a quienes das su recompensa sin medida, y cámbiame la dificultad por facilidad. Dame alivio de toda preocupación y una salida de toda estrechez, oh el más Misericordioso de los misericordiosos.",
    "latin": "Allāhumma urzuqnī quwwatan ʿalā ṭāʿatika, wa-ṣabran ʿalā mā uwājihuhu mina aṣ-ṣuʿūbāt. Allāhumma idhā ḍaʿufat nafsī fa-dhakkirnī bi-ghāyatī, wa-idhā ṭāla al-ibtilāʾu fa-aʿinnī ʿalā ath-thabāt. Lā tajʿalnī astaslimu lil-yaʾs, wa-waffiqnī li-badhli al-juhdi fī al-khayr. Wajʿal ṣabrī maqrūnan bil-ʿamali wad-duʿāʾ, warzuqnī ḥusna al-ʿāqibah. Allāhumma afrigh ʿalayya ṣabrā, wa thabbit qadamī, wanṣurnī ʿalā nafsī wa hawāya, fa-innaka qulta li-nabiyyika ṣallā Allāhu ʿalayhi wa sallam: waṣbir wa mā ṣabruka illā billāh; fa-lā ṣabra lī illā bik, wa lā quwwata lī illā mink. Allāhumma ijʿalnī mina aṣ-ṣābirīna alladhīna tuwaffīhim ujūrahum bi-ghayri ḥisāb, wa abdilnī baʿda al-ʿusri yusrā. Wajʿal lī min kulli hammin farajā, wa min kulli ḍīqin makhrajā, yā Arḥama ar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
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
  "id": "ah_peace",
  "titleAr": "أريد راحة البال والطمأنينة",
  "titleEs": "Quiero paz interior y sosiego",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿يَٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةٗ مَّرۡضِيَّةٗ فَٱدۡخُلِي فِي عِبَٰدِي وَٱدۡخُلِي جَنَّتِي ٣٠﴾",
    "explanationEs": "[Le será dicho al creyente:] “¡Oh, alma que estás en paz con tu Señor! Vuelve a la vera de tu Señor complacida, porque Dios está complacido contigo, y únete a Mis siervos piadosos entrando a Mi Paraíso”.",
    "note": "الفجر ٢٧-٣٠",
    "noteEs": "Corán 89:27-30",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿هُوَ ٱلَّذِيٓ أَنزَلَ ٱلسَّكِينَةَ فِي قُلُوبِ ٱلۡمُؤۡمِنِينَ لِيَزۡدَادُوٓاْ إِيمَٰنٗا مَّعَ إِيمَٰنِهِمۡۗ وَلِلَّهِ جُنُودُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۚ وَكَانَ ٱللَّهُ عَلِيمًا حَكِيمٗا ٤﴾",
    "explanationEs": "Él es Quien hizo descender el sosiego en los corazones de los creyentes para aumentarles fe a la fe que ya tenían. A Dios pertenecen los ejércitos de los cielos y de la Tierra; y Dios lo sabe todo, es Sabio.",
    "note": "الفتح ٤",
    "noteEs": "Corán 48:4",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ رَسُولًا",
    "explanationEs": "«Me conformo con Dios como Señor, con el Islam como religión y con Muhámmad como Mensajero».",
    "note": "أبو داود ١٥٢٩ · صحيح",
    "noteEs": "Abu Dawud 1529 · auténtico",
    "latin": "Raḍītu billāhi rabbā, wa bil-islāmi dīnā, wa bi-Muḥammadin rasūlā.",
    "noteBefore": "مَنْ قَالَهَا وَجَبَتْ لَهُ الْجَنَّةُ، وَكَانَ يَقُولُهَا صَبَاحًا وَمَسَاءً:",
    "noteBeforeEs": "Quien la diga obtiene el Paraíso; se dice por la mañana y por la tarde:",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    "explanationEs": "«¡Oh Dios! Tú eres la Paz y de Ti proviene la paz. Bendito seas, oh Dueño de la Majestad y la Generosidad».",
    "note": "مسلم ٥٩١",
    "noteEs": "Muslim 591",
    "latin": "Allāhumma anta s-salām, wa minka s-salām, tabārakta yā dhā l-jalāli wal-ikrām.",
    "noteBefore": "بَعْدَ السَّلَامِ مِنَ الصَّلَاةِ:",
    "noteBeforeEs": "Tras terminar la oración:",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "وَأَسْأَلُكَ الرِّضَا بَعْدَ الْقَضَاءِ، وَبَرْدَ الْعَيْشِ بَعْدَ الْمَوْتِ",
    "explanationEs": "«Te pido la conformidad tras el decreto y la frescura de la vida tras la muerte».",
    "note": "النسائي ١٣٠٥ · صحيح",
    "noteEs": "Nasai 1305 · auténtico",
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
    "text": "إِلَهِي، أَسْأَلُكَ قَلْبًا يَسْكُنُ إِلَى ذِكْرِكَ، وَلِسَانًا يَصْدُقُ فِي شُكْرِكَ، وَعَمَلًا تَقْبَلُهُ بِفَضْلِكَ. إِلَهِي، إِذَا تَزَاحَمَتْ فِي صَدْرِي الْهُمُومُ فَافْتَحْ لِي بَابَ الرَّجَاءِ، وَإِذَا أَثْقَلَتْنِي الذُّنُوبُ فَذَكِّرْنِي بِسَعَةِ عَفْوِكَ. لَا تَجْعَلْنِي أَنْظُرُ إِلَى قِلَّةِ عَمَلِي فَأَيْأَسَ، وَلَا إِلَى سَعَةِ رَحْمَتِكَ فَأَغْتَرَّ، بَلِ اجْمَعْ لِي بَيْنَ خَوْفٍ يُصْلِحُنِي وَرَجَاءٍ يُقَرِّبُنِي مِنْكَ. يَا رَبِّ، بَارِكْ لِي فِي وَقْتِي، وَأَصْلِحْ لِي نِيَّتِي، وَأَعِنِّي عَلَى أَدَاءِ الْحُقُوقِ وَتَرْكِ مَا لَا يُرْضِيكَ. إِنْ مَرِضْتُ فَكُنْ لِي شَافِيًا، وَإِنْ حَزِنْتُ فَكُنْ لِي مُؤْنِسًا، وَإِنْ تَحَيَّرْتُ فَاهْدِنِي إِلَى أَرْشَدِ أَمْرِي. وَاجْعَلْنِي رَحِيمًا بِعِبَادِكَ، صَادِقًا فِي وَعْدِي، مُتَوَاضِعًا عِنْدَ الْخَيْرِ، صَابِرًا عِنْدَ الْبَلَاءِ. اللَّهُمَّ لَا تَحْرِمْنِي لَذَّةَ مُنَاجَاتِكَ، وَلَا تَقْطَعْ عَنِّي أُنْسَ قُرْبِكَ، وَاخْتِمْ لِي بِرِضَاكَ وَحُسْنِ لِقَائِكَ.",
    "explanationEs": "¡Oh Dios mío! Te pido un corazón que encuentre sosiego en Tu recuerdo, una lengua sincera en Tu agradecimiento y obras que aceptes por Tu generosidad. Cuando las preocupaciones se agolpen en mi pecho, ábreme la puerta de la esperanza; y cuando los pecados me pesen, recuérdame la inmensidad de Tu perdón. No permitas que la escasez de mis obras me lleve a la desesperación ni que la amplitud de Tu misericordia me haga presumir. Reúne en mí un temor que me corrija y una esperanza que me acerque a Ti. Bendice mi tiempo, rectifica mi intención y ayúdame a cumplir los derechos y abandonar lo que no Te complace. Si enfermo, sé mi sanador; si me entristezco, sé mi compañía; y si me confundo, guíame hacia lo más recto. Hazme misericordioso con Tus siervos, fiel a mi palabra, humilde en el bien y paciente ante las pruebas. No me prives del deleite de invocarte ni de la cercanía que da consuelo. Concluye mi vida con Tu complacencia y un buen encuentro Contigo.",
    "latin": "Ilāhī, asʾaluka qalban yaskunu ilā dhikrik, wa lisānan yaṣduqu fī shukrik, wa ʿamalan taqbaluhu bi-faḍlik. Ilāhī, idhā tazāḥamat fī ṣadrī al-humūmu faftaḥ lī bāba al-rajāʾ, wa idhā athqalatnī al-dhunūbu fa-dhakkirnī bi-saʿati ʿafwik. Lā tajʿalnī anẓuru ilā qillati ʿamalī fa-ayʾas, wa lā ilā saʿati raḥmatika fa-aghtar, bal ijmaʿ lī bayna khawfin yuṣliḥunī wa rajāʾin yuqarribunī mink. Yā Rabbi, bārik lī fī waqtī, wa aṣliḥ lī niyyatī, wa aʿinnī ʿalā adāʾi al-ḥuqūqi wa tarki mā lā yurḍīk. In mariḍtu fa-kun lī shāfiyā, wa in ḥazintu fa-kun lī muʾnisā, wa in taḥayyartu fahdinī ilā arshadi amrī. Wajʿalnī raḥīman bi-ʿibādik, ṣādiqan fī waʿdī, mutawāḍiʿan ʿinda al-khayr, ṣābiran ʿinda al-balāʾ. Allāhumma lā taḥrimnī ladhdhata munājātik, wa lā taqṭaʿ ʿannī unsa qurbik, wa-khtim lī bi-riḍāka wa ḥusni liqāʾik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ سَلَامًا لَا كَدَرَ بَعْدَهُ، وَرِضًى لَا سَخَطَ بَعْدَهُ، وَفَرَحًا لَا حُزْنَ بَعْدَهُ. اللَّهُمَّ امْلَأْ قَلْبِي بِكُلِّ مَا فِيهِ الْخَيْرُ لِي. اللَّهُمَّ اجْعَلْ طَرِيقِي مُيَسَّرًا، وَأَيَّامِي الْقَادِمَةَ أَفْضَلَ مِنْ سَابِقَاتِهَا.",
    "explanationEs": "¡Oh Allah! Te pido una paz sin turbación después de ella, una satisfacción sin descontento después de ella y una alegría sin tristeza después de ella.\n\n¡Oh Allah! Llena mi corazón de todo aquello que sea bueno para mí.\n\n¡Oh Allah! Haz que mi camino sea fácil y que mis próximos días sean mejores que los anteriores.",
    "latin": "Allāhumma innī asʾaluka salāman lā kadar baʿdahu, wa-riḍan lā sakhaṭa baʿdahu, wa-faraḥan lā ḥuzna baʿdahu. Allāhumma-imlaʾ qalbī bi-kulli mā fīhi al-khayru lī. Allāhumma-jʿal ṭarīqī muyassaran, wa-ayyāmī al-qādimata afḍala min sābiqātihā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ أَنْتَ رَبِّي، لَا يَخْفَى عَلَيْكَ مَا فِي قَلْبِي، فَاللَّهُمَّ ارْزُقْنِي طُمَأْنِينَةً مِنْكَ، وَغِنًى بِكَ. يَا رَبِّ، أَعُوذُ بِكَ مِنْ ضِيقِ الصَّدْرِ، وَمِنْ شُعُورٍ لَا أَسْتَطِيعُ الشَّكْوَى مِنْهُ، وَلَا يَفْهَمُهُ أَحَدٌ إِلَّا أَنْتَ. اللَّهُمَّ أَرِحْ قَلْبِي بِمَا أَنْتَ بِهِ أَعْلَمُ، وَلَا تَجْعَلْنِي أَشْكُو لِمَنْ لَا يَخْشَى عَلَيَّ مِنْ حُزْنِي. اللَّهُمَّ إِنِّي أُفَوِّضُ دُنْيَايَ كُلَّهَا إِلَيْكَ.",
    "explanationEs": "¡Oh Allah! Tú eres mi Señor; nada de lo que hay en mi corazón está oculto para Ti. ¡Oh Allah! Concédeme tranquilidad procedente de Ti y haz que encuentre en Ti toda suficiencia.\n\nSeñor mío, me refugio en Ti del estrechamiento del pecho y de ese sentimiento del que no consigo hablar y que nadie comprende, excepto Tú.\n\n¡Oh Allah! Da descanso a mi corazón de una manera que solo Tú conoces. No permitas que tenga que expresar mi tristeza ante quien no se preocupa por mí ni siente temor por mi dolor.\n\n¡Oh Allah! Te confío todos los asuntos de mi vida terrenal.",
    "latin": "Allāhumma anta rabbī, lā yakhfā ʿalayka mā fī qalbī, fa-Allāhumma-rzuqnī ṭumaʾnīnatan minka, wa-ghinan bika. Yā Rabbi, aʿūdhu bika min ḍīqi aṣ-ṣadri, wa-min shuʿūrin lā astaṭīʿu ash-shakwā minhu, wa-lā yafhamuhu aḥadun illā anta. Allāhumma ariḥ qalbī bimā anta bihi aʿlam, wa-lā tajʿalnī ashkū liman lā yakhshā ʿalayya min ḥuznī. Allāhumma innī ufawwiḍu dunyāya kullahā ilayka.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ أَبْدِلْ قَلَقِي سَكِينَةً، وَحَيْرَتِي هِدَايَةً، وَضَعْفِي قُوَّةً فِي طَاعَتِكَ، وَشَتَاتِي اجْتِمَاعًا عَلَى الْخَيْرِ. وَارْزُقْنِي مِنَ الصَّبْرِ مَا يُعِينُنِي عَلَى مَا لَا أَسْتَطِيعُ تَغْيِيرَهُ، وَمِنَ الْحِكْمَةِ مَا يُرْشِدُنِي إِلَى مَا يَنْبَغِي أَنْ أَفْعَلَهُ، وَمِنَ الشَّجَاعَةِ مَا يَحْمِلُنِي عَلَى اتِّخَاذِ الْقَرَارِ الصَّالِحِ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ تَشَتُّتِ الْقَلْبِ، وَمِنْ ضِيقِ الصَّدْرِ، وَمِنْ وَسَاوِسِ النَّفْسِ. رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي. وَاجْعَلْ سَكِينَتَكَ فِي قَلْبِي، وَنُورَ الْهُدَى فِي بَصِيرَتِي، وَتَوْفِيقَكَ رَفِيقِي فِي كُلِّ أَمْرٍ. وَأَلْهِمْنِي رُشْدِي فِي كُلِّ قَرَارٍ أَتَّخِذُهُ، وَبَارِكْ لِي فِيهِ. وَاجْعَلْ عَاقِبَةَ أَمْرِي رَشَدًا، وَأَلْهِمْنِي ذِكْرَكَ فِي كُلِّ حِينٍ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh Allah! Cambia mi ansiedad por serenidad, mi perplejidad por guía, mi debilidad por fortaleza en Tu obediencia, y mi dispersión por unión en el bien. Concédeme la paciencia que me ayude sobre lo que no puedo cambiar, la sabiduría que me guíe a lo que debo hacer y el valor que me lleve a tomar la decisión correcta. Oh Allah, me refugio en Ti de la dispersión del corazón, de la estrechez del pecho y de los susurros del alma. «¡Señor! Ensancha mi pecho, facilítame mi asunto y desata el nudo de mi lengua para que entiendan mis palabras». Pon Tu sosiego en mi corazón, la luz de la guía en mi entendimiento y haz que Tu ayuda me acompañe en todo asunto. Inspírame la rectitud en cada decisión que tome y bendícela para mí. Haz que el desenlace de mi asunto sea la rectitud e inspírame Tu recuerdo en todo momento, oh el más Misericordioso de los misericordiosos.",
    "latin": "Allāhumma abdil qalaqī sakīnah, wa ḥayratī hidāyah, wa ḍaʿfī quwwatan fī ṭāʿatik, wa shatātī ijtimāʿan ʿalāl-khayr. Warzuqnī minaṣ-ṣabri mā yuʿīnunī ʿalā mā lā astaṭīʿu taghyīrah, wa minal-ḥikmati mā yurshidunī ilā mā yanbaghī an afʿalah, wa minaṣ-ṣajāʿati mā yaḥmilunī ʿalāt-tikhādhil-qarāriṣ-ṣāliḥ. Allāhumma innī aʿūdhu bika min tashattuti al-qalb, wa min ḍīqi aṣ-ṣadr, wa min wasāwisi an-nafs. Rabbi ishraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ʿuqdatan min lisānī, yafqahū qawlī. Wajʿal sakīnataka fī qalbī, wa nūra al-hudā fī baṣīratī, wa tawfīqaka rafīqī fī kulli amr. Wa alhimnī rushdī fī kulli qarārin attakhidhuh, wa bārik lī fīh. Wajʿal ʿāqibata amrī rashadā, wa alhimnī dhikraka fī kulli ḥīn, yā Arḥama ar-rāḥimīn.",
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
    "text": "﴿رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ ۝﴾. يَا رَبِّ، قَالَهَا كَلِيمُكَ مُوسَى وَهُوَ غَرِيبٌ طَرِيدٌ، فَآوَيْتَهُ وَأَغْنَيْتَهُ وَرَزَقْتَهُ مِنْ حَيْثُ لَمْ يَحْتَسِبْ، وَأَنَا عَبْدُكَ الْفَقِيرُ إِلَى خَيْرِكَ، قَدْ ضَاقَتْ بِيَ الْحَالُ، وَأَنْتَ الَّذِي لَا يُعْجِزُهُ شَيْءٌ. اللَّهُمَّ لَا تَجْعَلْ فَقْرِي إِلَّا إِلَيْكَ، وَلَا حَاجَتِي إِلَّا عِنْدَكَ، وَلَا تُذِلَّنِي لِمَخْلُوقٍ يَمُنُّ عَلَيَّ، وَاقْضِ عَنِّي دَيْنِي، وَأَغْنِنِي مِنَ الْفَقْرِ. اللَّهُمَّ ارْزُقْنِي رِزْقًا يَكْفِينِي، وَلَا يُطْغِينِي، وَلَا يَشْغَلُنِي عَنْكَ، وَافْتَحْ لِي بَابًا مِنَ الْحَلَالِ أَسْتَغْنِي بِهِ عَنْ سُؤَالِ النَّاسِ، فَإِنَّكَ خَيْرُ الرَّازِقِينَ. يَا رَبِّ، إِنْ ضَاقَتْ عَلَيَّ الْأَرْزَاقُ فَلَا تُضَيِّقْ عَلَيَّ صَدْرِي، وَإِنْ قَلَّ مَا فِي يَدِي فَلَا تُقَلِّلْ يَقِينِي بِكَ، وَاجْعَلْنِي أَرْضَى بِمَا قَسَمْتَ، وَأَسْعَى بِمَا أَمَرْتَ، وَأَنْتَظِرُ الْفَرَجَ مِنْكَ، فَإِنَّكَ لَا تُخْلِفُ وَعْدَكَ، وَإِنَّ مَعَ الْعُسْرِ يُسْرًا.",
    "explanationEs": "«¡Señor! Estoy necesitado de cualquier bien que hagas descender sobre mí». Señor, esto lo dijo Musa, a quien hablaste, cuando era un extranjero perseguido; Tú lo acogiste, lo enriqueciste y lo proveíste desde donde no esperaba. Y yo soy Tu siervo, necesitado de Tu bien; mi situación se ha estrechado, y Tú eres Aquel a quien nada le resulta imposible. Oh Allah, que mi necesidad no sea sino de Ti y que no busque lo que necesito sino junto a Ti; no me humilles ante una criatura que me eche en cara su favor, salda mi deuda y líbrame de la pobreza. Oh Allah, concédeme un sustento que me baste, que no me haga transgredir ni me distraiga de Ti, y ábreme una puerta de lo lícito con la que no necesite pedir a la gente, pues Tú eres el mejor de los proveedores. Señor, si el sustento se me estrecha, no me estreches el pecho; y si es poco lo que tengo en la mano, no disminuyas mi certeza en Ti. Haz que me conforme con lo que has repartido, que me esfuerce como has ordenado y que espere de Ti el alivio, pues Tú no faltas a Tu promesa, y ciertamente junto a la dificultad hay facilidad.",
    "latin": "Rabbi innī limā anzalta ilayya min khayrin faqīr. Yā Rabb, qālahā kalīmuka Mūsā wa huwa gharībun ṭarīd, fa-āwaytahu wa aghnaytahu wa razaqtahu min ḥaythu lam yaḥtasib, wa ana ʿabduka al-faqīru ilā khayrik, qad ḍāqat biya al-ḥāl, wa Anta alladhī lā yuʿjizuhu shayʾ. Allāhumma lā tajʿal faqrī illā ilayk, wa lā ḥājatī illā ʿindak, wa lā tudhillanī li-makhlūqin yamunnu ʿalayy, waqḍi ʿannī daynī, wa aghninī mina al-faqr. Allāhumma urzuqnī rizqan yakfīnī, wa lā yuṭghīnī, wa lā yashghalunī ʿank, waftaḥ lī bāban mina al-ḥalāli astaghnī bihi ʿan suʾāli an-nās, fa-innaka khayru ar-rāziqīn. Yā Rabb, in ḍāqat ʿalayya al-arzāqu fa-lā tuḍayyiq ʿalayya ṣadrī, wa in qalla mā fī yadī fa-lā tuqallil yaqīnī bik, wajʿalnī arḍā bimā qasamt, wa asʿā bimā amart, wa antaẓiru al-faraja mink, fa-innaka lā tukhlifu waʿdak, wa inna maʿa al-ʿusri yusrā.",
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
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
    "text": "يَا رَبِّ، يَا غَنِيُّ يَا حَمِيدُ، اجْعَلِ الْبَرَكَةَ فِي الْقَلِيلِ حَتَّى يَكْفِيَنِي، وَاجْعَلِ الْخَيْرَ فِي الْكَثِيرِ حَتَّى لَا يُطْغِيَنِي، فَإِنَّ الْإِنْسَانَ لَيَطْغَى أَنْ رَآهُ اسْتَغْنَى. وَاجْعَلِ الْغِنَى فِي قَلْبِي قَبْلَ يَدِي، وَالرِّضَا فِي نَفْسِي قَبْلَ أَنْ تَتَحَقَّقَ أُمْنِيَتِي. اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَيَّ كُلَّ غَائِبَةٍ لِي بِخَيْرٍ. لَا أَعْتَمِدُ عَلَى كَثْرَةِ مَالِي إِنْ كَثُرَ، وَلَا أَجْزَعُ مِنْ قِلَّتِهِ إِنْ قَلَّ، فَالْقَلِيلُ مَعَ بَرَكَتِكَ كَثِيرٌ، وَالْكَثِيرُ مَعَ نَزْعِ بَرَكَتِكَ قَلِيلٌ. وَلَا تَجْعَلْنِي مِمَّنْ يَرَى النِّعْمَةَ مِنْ نَفْسِهِ أَوْ مِنْ مَهَارَتِهِ، بَلْ أَعْتَرِفُ بِأَنَّهَا مِنْكَ وَحْدَكَ، فَلَكَ الْحَمْدُ وَالشُّكْرُ. وَارْزُقْنِي أَنْ أُخْرِجَ مِنْ مَالِي حَقَّكَ مِنْ زَكَاةٍ وَصَدَقَةٍ، وَأَنْ أَنْفَعَ بِهِ غَيْرِي، وَأَنْ لَا تَشْغَلَنِي النِّعْمَةُ عَنِ الْمُنْعِمِ. وَإِنْ ضَاقَ رِزْقِي فَلَا تَجْعَلْ ضِيقَهُ ضِيقًا فِي صَدْرِي وَلَا فِي دِينِي، وَاجْعَلْ فَقْرِي إِلَيْكَ غِنًى عَنْ كُلِّ مَنْ سِوَاكَ. وَاجْعَلْ رِزْقِي حَلَالًا خَالِصًا مِنَ الشُّبُهَاتِ، وَاجْعَلْهُ عَوْنًا لِي عَلَى طَاعَتِكَ، وَأَدْخِلْنِي بِهِ فِي رِضَاكَ، إِنَّكَ سَمِيعٌ قَرِيبٌ مُجِيبٌ.",
    "explanationEs": "¡Oh Señor, oh Rico por Sí mismo, oh Digno de alabanza! Pon la bendición en lo poco hasta que me sea suficiente, y el bien en lo mucho para que no me haga rebelde, pues el ser humano se rebela cuando se ve a sí mismo autosuficiente. Pon la riqueza en mi corazón antes que en mi mano, y la complacencia en mi alma antes de que se cumpla mi deseo. ¡Oh Allah! Hazme conformarme con lo que me has proveído, bendícelo para mí y reemplaza para mí todo lo ausente con algo bueno. No me apoyaré en la abundancia de mis bienes si abundan, ni me impacientaré por su escasez si escasean: lo poco con Tu bendición es mucho, y lo mucho sin Tu bendición es poco. No me hagas de quienes ven la bendición como procedente de sí mismos o de su destreza; antes bien, reconozco que viene de Ti solo, y para Ti son la alabanza y el agradecimiento. Concédeme sacar de mis bienes Tu derecho, en zakat y limosna, beneficiar con ellos a otros, y que la bendición no me distraiga del Bienhechor. Si mi sustento se estrecha, no hagas que su estrechez sea estrechez en mi pecho ni en mi religión, y haz que mi necesidad de Ti sea suficiencia frente a todo lo que no eres Tú. Haz que mi sustento sea lícito y limpio de dudas, que me ayude en Tu obediencia y me introduzca en Tu complacencia; ciertamente, Tú eres Oyente, Cercano y Quien responde.",
    "latin": "Yā Rabbi, yā Ghaniyyu yā Ḥamīd, ijʿalil-barakata fīl-qalīli ḥattā yakfiyanī, wajʿalil-khayra fīl-kathīri ḥattā lā yuṭghiyanī, fa-innal-insāna layaṭghā an raʾāhus-taghnā. Wajʿalil-ghinā fī qalbī qabla yadī, war-riḍā fī nafsī qabla an tataḥaqqaqa umniyyatī. Allāhumma qanniʿnī bimā razaqtanī, wa bārik lī fīh, wakhluf ʿalayya kulla ghāʾibatin lī bi-khayr. Lā aʿtamidu ʿalā kathrati mālī in kathura, wa lā ajzaʿu min qillatihi in qalla, fal-qalīlu maʿa barakatika kathīr, wal-kathīru maʿa nazʿi barakatika qalīl. Wa lā tajʿalnī mimman yaran-niʿmata min nafsihi aw min mahāratih, bal aʿtarifu annahā minka waḥdak, fa-lakal-ḥamdu wash-shukr. Warzuqnī an ukhrija min mālī ḥaqqaka min zakātin wa ṣadaqah, wa an anfaʿa bihi ghayrī, wa an lā tashghalani-n-niʿmatu ʿanil-munʿim. Wa in ḍāqa rizqī fa-lā tajʿal ḍīqahu ḍīqan fī ṣadrī wa lā fī dīnī, wajʿal faqrī ilayka ghinan ʿan kulli man siwāk. Wajʿal rizqī ḥalālan khāliṣan minash-shubuhāt, wajʿalhu ʿawnan lī ʿalā ṭāʿatik, wa adkhilnī bihi fī riḍāk, innaka samīʿun qarībun mujīb.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "﴿فَقُلۡتُ ٱسۡتَغۡفِرُواْ رَبَّكُمۡ إِنَّهُۥ كَانَ غَفَّارٗا ١٠ يُرۡسِلِ ٱلسَّمَآءَ عَلَيۡكُم مِّدۡرَارٗا ١١ وَيُمۡدِدۡكُم بِأَمۡوَٰلٖ وَبَنِينَ وَيَجۡعَل لَّكُمۡ جَنَّٰتٖ وَيَجۡعَل لَّكُمۡ أَنۡهَٰرٗا ١٢﴾",
    "explanationEs": "Entonces dije: «Pedid perdón a vuestro Señor, pues Él es sumamente Perdonador. Enviará sobre vosotros lluvias abundantes del cielo, os proveerá de bienes e hijos, y os concederá jardines y ríos». — Isa García",
    "latin": "Fa-qultus-taghfirū Rabbakum innahū kāna ghaffārā. Yursilis-samāʾa ʿalaykum midrārā. Wa yumdidkum bi-amwālin wa banīna wa yajʿal lakum jannātin wa yajʿal lakum anhārā.",
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "note": "سورة نوح الآيات 10-12",
    "noteEs": "Corán 71:10-12",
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
    "text": "يَا رَبِّ، أَنْتَ الْكَرِيمُ الَّذِي لَا تَنْفَدُ خَزَائِنُهُ، وَالْجَوَادُ الَّذِي يُخْلِفُ عَلَى الْمُنْفِقِينَ، فَاجْعَلْنِي مِنَ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ بِاللَّيْلِ وَالنَّهَارِ سِرًّا وَعَلَانِيَةً، لَا يُتْبِعُونَ مَا أَنْفَقُوا مَنًّا وَلَا أَذًى. اللَّهُمَّ قِنِي شُحَّ نَفْسِي، فَإِنَّكَ قُلْتَ: ﴿وَمَنْ يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ ۝﴾، وَاجْعَلِ الصَّدَقَةَ أَحَبَّ إِلَيَّ مِنَ الْإِمْسَاكِ، وَالْعَطَاءَ أَحَبَّ إِلَيَّ مِنَ الْأَخْذِ. اللَّهُمَّ بَارِكْ لِي فِي مَالِي بِقَدْرِ مَا أُخْرِجُ مِنْهُ لِوَجْهِكَ، وَلَا تَجْعَلْنِي أَخْشَى الْفَقْرَ إِذَا أَنْفَقْتُ، فَإِنَّ مَا عِنْدَكَ خَيْرٌ وَأَبْقَى، وَاجْعَلْ صَدَقَتِي خَالِصَةً لَكَ، وَظِلًّا لِي يَوْمَ الْقِيَامَةِ. اللَّهُمَّ أَعْطِ مُنْفِقًا خَلَفًا، وَاجْعَلْنِي مِمَّنْ يُطْعِمُ الطَّعَامَ عَلَى حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا، لَا يُرِيدُ مِنْهُمْ جَزَاءً وَلَا شُكُورًا، إِنَّمَا يَبْتَغِي وَجْهَكَ الْأَعْلَى.",
    "explanationEs": "Señor, Tú eres el Generoso cuyos tesoros no se agotan y el Dadivoso que compensa a quienes gastan; hazme de los que gastan sus bienes de noche y de día, en secreto y en público, sin echar en cara lo que dieron ni causar daño. Oh Allah, protégeme de la avaricia de mi alma, pues Tú has dicho: «Y quienes son preservados de la avaricia de su alma, esos son los triunfadores»; haz que la caridad me sea más amada que retener, y el dar más amado que el recibir. Oh Allah, bendice mis bienes en la medida de lo que saco de ellos por Tu Rostro; no dejes que tema la pobreza cuando gaste, pues lo que hay junto a Ti es mejor y más duradero, y haz que mi caridad sea sincera para Ti y una sombra para mí el Día de la Resurrección. Oh Allah, da compensación a quien gasta, y hazme de quienes, a pesar de su apego a ella, dan comida al pobre, al huérfano y al cautivo, sin querer de ellos recompensa ni agradecimiento, buscando solo Tu Rostro, el Altísimo.",
    "latin": "Yā Rabb, Anta al-Karīmu alladhī lā tanfadu khazāʾinuh, wal-Jawādu alladhī yukhlifu ʿalā al-munfiqīn, fa-jʿalnī mina alladhīna yunfiqūna amwālahum bil-layli wan-nahāri sirran wa ʿalāniyah, lā yutbiʿūna mā anfaqū mannan wa lā adhā. Allāhumma qinī shuḥḥa nafsī, fa-innaka qult: wa man yūqa shuḥḥa nafsihi fa-ulāʾika humu al-mufliḥūn; wajʿali aṣ-ṣadaqata aḥabba ilayya mina al-imsāk, wal-ʿaṭāʾa aḥabba ilayya mina al-akhdh. Allāhumma bārik lī fī mālī bi-qadri mā ukhriju minhu li-wajhik, wa lā tajʿalnī akhshā al-faqra idhā anfaqt, fa-inna mā ʿindaka khayrun wa abqā, wajʿal ṣadaqatī khāliṣatan lak, wa ẓillan lī yawma al-qiyāmah. Allāhumma aʿṭi munfiqan khalafā, wajʿalnī mimman yuṭʿimu aṭ-ṭaʿāma ʿalā ḥubbihi miskīnan wa yatīman wa asīrā, lā yurīdu minhum jazāʾan wa lā shukūrā, innamā yabtaghī wajhaka al-aʿlā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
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
  "id": "ah_blessed_home",
  "titleAr": "أريد بيتاً مباركاً محفوظاً",
  "titleEs": "Quiero un hogar bendecido y protegido",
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
  "titleAr": "أريد هداية أبنائي وأخاف عليهم",
  "titleEs": "Quiero la guía de mis hijos y temo por ellos",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_marriage",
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
    folders: [{"id":"ahcat_health","titleAr":"الصحة والشفاء","titleEs":"Salud","children":["ah_sick","ah_insomnia","ah_waswas","ah_fear_illness","ah_evil_eye"]},{"id":"ahcat_emotional","titleAr":"الحالة النفسية","titleEs":"Estado emocional","children":["ah_sad","ah_worried","ah_anxious_afraid","ah_lonely","ah_frustrated","ah_patience","ah_peace"]},{"id":"ahcat_rizq","titleAr":"الرزق والمال والعمل","titleEs":"Sustento y trabajo","children":["ah_seek_rizq","ah_job","ah_lose_job","ah_business","ah_barakah_money","ah_debt"]},{"id":"ahcat_home","titleAr":"السكن والاستقرار","titleEs":"Vivienda y estabilidad","children":["ah_house","ah_new_country","ah_blessed_home"]},{"id":"ahcat_family","titleAr":"الأسرة والأبناء","titleEs":"Familia","children":["ah_righteous_offspring","ah_guide_children","ah_marriage","ah_family_problems"]},{"id":"ahcat_faith","titleAr":"الدين والإيمان","titleEs":"Fe y espiritualidad","children":["ah_tawba","ah_prayer_steadfast","ah_guidance","ah_strong_iman","ah_good_ending","ah_memorize_quran","ah_gratitude"]},{"id":"ahcat_trials","titleAr":"المشاكل والابتلاءات","titleEs":"Problemas y dificultades","children":["ah_oppressed","ah_hard_trial","ah_no_solution","ah_need_fulfilled","ah_awaiting_news","ah_relief","ah_protect_people"]},{"id":"ahcat_study","titleAr":"الدراسة والمستقبل","titleEs":"Estudios y futuro","children":["ah_exam","ah_success","ah_right_decision","ah_project","ah_travel","ah_ease_affairs"]},{"id":"ahcat_other","titleAr":"الزواج وحالات أخرى","titleEs":"Matrimonio y otras situaciones","children":["ah_marry","ah_miss_deceased"]}],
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
