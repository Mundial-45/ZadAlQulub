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
      "text": "﴿وَنُنَزِّلُ مِنَ ٱلۡقُرۡءَانِ مَا هُوَ شِفَآءٞ وَرَحۡمَةٞ لِّلۡمُؤۡمِنِينَ وَلَا يَزِيدُ ٱلظَّٰلِمِينَ إِلَّا خَسَارٗا ٨٢﴾",
      "explanationEs": "Revelo en el Corán lo que es sanación y misericordia para los creyentes, pero al mismo tiempo no hace sino aumentar la perdición de los idólatras.",
      "note": "الإسراء ٨٢",
      "noteEs": "Corán 17:82",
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
      "text": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
      "explanationEs": "«No hay más dios que Tú, glorificado seas. En verdad, he sido de los injustos».",
      "note": "الترمذي ٣٥٠٥ · صحيح",
      "noteEs": "Tirmidhi 3505 · auténtico",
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
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "سَلُوا اللَّهَ الْعَفْوَ وَالْعَافِيَةَ، فَإِنَّ أَحَدًا لَمْ يُعْطَ بَعْدَ الْيَقِينِ خَيْرًا مِنَ الْعَافِيَةِ",
      "explanationEs": "«Pedid a Dios el perdón y el bienestar, pues a nadie se le ha dado, después de la certeza, nada mejor que el bienestar».",
      "note": "الترمذي ٣٥٥٨",
      "noteEs": "Tirmidhi 3558",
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
      "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَسْمَائِكَ الْحُسْنَى وَصِفَاتِكَ الْعُلَى أَنْ تُعَافِيَ جَسَدِي وَتَشْفِيَ صَدْرِي، وَتَرُدَّ إِلَيَّ قُوَّتِي وَنَشَاطِي، وَلَا تَحْرِمْنِي أَجْرَ الصَّابِرِينَ، وَاجْعَلْ ضَعْفِي سَبَبًا لِقُرْبِي مِنْكَ وَلِجُوئِي إِلَيْكَ وَحْدَكَ، فَلَا شَافِيَ إِلَّا أَنْتَ.",
      "explanationEs": "«¡Oh Dios! Te pido por Tus nombres más bellos y Tus atributos sublimes que sanes mi cuerpo y cures mi pecho, me devuelvas la fuerza y el ánimo y no me prives de la recompensa de los pacientes. Haz de mi debilidad un motivo para acercarme a Ti y refugiarme solo en Ti: no hay sanador sino Tú».",
      "noCounter": true
    },
    {
      "itemNumber": 9,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "رَبِّ إِنِّي مَرِيضٌ بَيْنَ يَدَيْكَ وَلَيْسَ لِي بَابٌ غَيْرُ بَابِكَ، فَيَسِّرْ لِي طَبِيبًا نَاصِحًا وَدَوَاءً نَافِعًا، وَبَارِكْ فِي الْعِلَاجِ، وَاجْعَلْ شِفَائِي عَلَى يَدَيْهِ بِإِذْنِكَ، وَلَا تَكِلْنِي إِلَى حَوْلِي وَلَا إِلَى قُوَّتِي، وَثَبِّتْ قَلْبِي عَلَى الرِّضَا بِقَضَائِكَ.",
      "explanationEs": "«Señor mío, estoy enfermo ante Ti y no tengo otra puerta que la Tuya. Facilítame un médico sincero y un remedio útil, bendice el tratamiento, haz que mi curación llegue por sus manos con Tu permiso, no me dejes a mi propia fuerza y afianza mi corazón en la conformidad con Tu decreto».",
      "noCounter": true
    },
    {
      "itemNumber": 10,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ اجْعَلْ مَرَضِي طَهُورًا وَسَقَمِي مَغْفِرَةً، وَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَامْلَأْ قَلْبِي يَقِينًا بِأَنَّ مَا أَصَابَنِي لَمْ يَكُنْ لِيُخْطِئَنِي، ثُمَّ اشْفِنِي وَعَافِنِي فِي بَدَنِي وَدِينِي وَأَهْلِي، يَا رَحْمَنُ يَا رَحِيمُ.",
      "explanationEs": "«¡Oh Dios! Haz de mi enfermedad una purificación y de mi dolencia un perdón, perdona lo que hice y lo que dejé de hacer, llena mi corazón de certeza de que lo que me alcanzó no podía errarme, y luego cúrame y dame bienestar en mi cuerpo, mi religión y mi familia, oh Clemente, oh Misericordioso».",
      "noCounter": true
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
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿وَأَيُّوبَ إِذۡ نَادَىٰ رَبَّهُۥٓ أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّٰحِمِينَ ٨٣﴾",
      "explanationEs": "[El Profeta] Job invocó a su Señor: “[¡Oh, Dios! Tú bien sabes que] he sido probado con enfermedades, pero Tú eres el más Misericordioso”.",
      "note": "الأنبياء ٨٣",
      "noteEs": "Corán 21:83",
      "noCounter": true
    },
    {
      "itemNumber": 2,
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾",
      "explanationEs": "Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”.",
      "note": "البقرة ٢٨٦",
      "noteEs": "Corán 2:286",
      "noCounter": true
    },
    {
      "itemNumber": 3,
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
      "itemNumber": 4,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "explanationEs": "«No hay fuerza ni poder sino en Dios».",
      "note": "البخاري ٦٣٨٤",
      "noteEs": "Bujari 6384",
      "noCounter": true
    },
    {
      "itemNumber": 5,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
      "explanationEs": "«Nos basta Dios; ¡qué excelente Protector!».",
      "note": "البخاري ٤٥٦٣",
      "noteEs": "Bujari 4563",
      "noCounter": true
    },
    {
      "itemNumber": 6,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
      "explanationEs": "«¡Oh Dios! Te pido el perdón y el bienestar en esta vida y en la otra».",
      "note": "ابن ماجه ٣٨٧١ · صحيح",
      "noteEs": "Ibn Mayah 3871 · auténtico",
      "noCounter": true
    },
    {
      "itemNumber": 7,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ إِنَّ الْأَلَمَ قَدِ اشْتَدَّ وَالْقَلْبَ قَدْ ضَاقَ، وَأَنْتَ الَّذِي لَا يُعْجِزُكَ شَيْءٌ، فَاكْشِفْ عَنِّي هَذَا الْوَجَعَ، وَهَوِّنْ عَلَيَّ لَحَظَاتِهِ، وَأَلْهِمْنِي صَبْرًا يَحْمِلُنِي حَتَّى يَزُولَ، وَلَا تَجْعَلْ شِدَّتَهُ سَبَبًا لِسَخَطٍ أَوْ جَزَعٍ.",
      "explanationEs": "«¡Oh Dios! El dolor se ha intensificado y el corazón se ha estrechado; Tú eres Aquel a quien nada se le resiste. Aparta de mí este dolor, hazme más llevaderos sus momentos, inspírame una paciencia que me sostenga hasta que desaparezca y no permitas que su dureza me lleve al enojo o a la desesperación».",
      "noCounter": true
    },
    {
      "itemNumber": 8,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "يَا رَبِّ، أَنْتَ أَعْلَمُ بِمَوْضِعِ وَجَعِي وَمِقْدَارِ تَعَبِي، فَارْحَمْ ضَعْفِي وَخَفِّفْ عَنِّي، وَاجْعَلْ مَا أَجِدُهُ مِنَ الْأَلَمِ كَفَّارَةً لِذُنُوبِي وَرِفْعَةً لِي عِنْدَكَ، وَأَبْدِلْنِي بِهِ رَاحَةً وَعَافِيَةً تَامَّةً تُنْسِينِي مَا مَرَّ بِي.",
      "explanationEs": "«Señor mío, Tú sabes mejor que nadie dónde me duele y cuánto me agota. Ten misericordia de mi debilidad y alívianos; haz del dolor que siento una expiación de mis faltas y una elevación junto a Ti, y cámbialo por un descanso y un bienestar completos que me hagan olvidar lo que pasé».",
      "noCounter": true
    },
    {
      "itemNumber": 9,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ أَنْزِلْ عَلَى جَسَدِي دَوَاءً مِنْ دَوَائِكَ وَعَلَى قَلْبِي سَكِينَةً مِنْ عِنْدِكَ، وَسَلِّطْ عَلَى أَلَمِي رَحْمَتَكَ، وَاجْعَلْنِي مِنَ الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، رَاضِينَ بِقَدَرِكَ، مُوقِنِينَ بِحِكْمَتِكَ.",
      "explanationEs": "«¡Oh Dios! Haz descender sobre mi cuerpo un remedio de Tus remedios y sobre mi corazón una serenidad de Tu parte; deja que Tu misericordia domine mi dolor y hazme de quienes, cuando les alcanza una desgracia, dicen “somos de Dios y a Él regresamos”, conformes con Tu decreto y seguros de Tu sabiduría».",
      "noCounter": true
    },
    {
      "itemNumber": 10,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ لَا تَجْعَلْ هَذَا الْأَلَمَ يَشْغَلُنِي عَنْ ذِكْرِكَ، وَاجْعَلْ لِسَانِي رَطْبًا بِحَمْدِكَ وَهُوَ يَتَوَجَّعُ، وَارْزُقْنِي نَوْمًا يُرِيحُ جَسَدِي، وَيَوْمًا يُخَفِّفُ مَا بِي، وَاشْفِنِي شِفَاءً لَا يُبْقِي وَجَعًا وَلَا يُخَلِّفُ أَثَرًا.",
      "explanationEs": "«¡Oh Dios! Que este dolor no me distraiga de Tu recuerdo; mantén mi lengua húmeda de alabarte aun cuando sufra, concédeme un sueño que descanse mi cuerpo y un día que alivie lo que tengo, y cúrame con una curación que no deje dolor ni huella».",
      "noCounter": true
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
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰٓ إِلَى ٱلظِّلِّ فَقَالَ رَبِّ إِنِّي لِمَآ أَنزَلۡتَ إِلَيَّ مِنۡ خَيۡرٖ فَقِيرٞ ٢٤﴾",
      "explanationEs": "Entonces [Moisés] abrevó al rebaño por ellas, y al terminar se retiró a la sombra y exclamó: “¡Señor mío! Realmente necesito cualquier gracia que me concedas”.",
      "note": "القصص ٢٤",
      "noteEs": "Corán 28:24",
      "noCounter": true
    },
    {
      "itemNumber": 2,
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿قَالَ رَبِّ ٱشۡرَحۡ لِي صَدۡرِي وَيَسِّرۡ لِيٓ أَمۡرِي وَٱحۡلُلۡ عُقۡدَةٗ مِّن لِّسَانِي يَفۡقَهُواْ قَوۡلِي ٢٨﴾",
      "explanationEs": "Dijo [Moisés]: “¡Señor mío! Abre mi corazón [y dame valor], facilita mi misión, suelta el nudo que hay en mi lengua para que comprendan mis palabras,",
      "note": "طه ٢٥-٢٨",
      "noteEs": "Corán 20:25-28",
      "noCounter": true
    },
    {
      "itemNumber": 3,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
      "explanationEs": "«¡Oh Dios! Me refugio en Ti de la preocupación y la tristeza, de la incapacidad y la desgana, de la avaricia y la cobardía, de la carga de las deudas y del dominio de los hombres».",
      "note": "البخاري ٦٣٦٩",
      "noteEs": "Bujari 6369",
      "noCounter": true
    },
    {
      "itemNumber": 4,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ",
      "explanationEs": "«Glorificado sea Dios (33), alabado sea Dios (33), Dios es el más grande (34)».",
      "note": "البخاري ٣١١٣",
      "noteEs": "Bujari 3113",
      "noteBefore": "عِنْدَ النَّوْمِ: سُبْحَانَ اللَّهِ ٣٣، الْحَمْدُ لِلَّهِ ٣٣، اللَّهُ أَكْبَرُ ٣٤.",
      "noteBeforeEs": "Al dormir: «Subhanal·lah» 33, «Alhamdulil·lah» 33, «Allahu akbar» 34.",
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
      "noCounter": true
    },
    {
      "itemNumber": 7,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ إِنِّي أُصْبِحُ مُتْعَبًا وَأُمْسِي مُثْقَلًا، وَلَا قُوَّةَ لِي إِلَّا بِكَ، فَجَدِّدْ نَشَاطِي وَاشْرَحْ صَدْرِي، وَبَارِكْ لِي فِي قَلِيلِ جُهْدِي حَتَّى يَكْفِيَنِي، وَاجْعَلْ تَعَبِي فِي الْخَيْرِ مَرْفُوعًا عِنْدَكَ وَمَأْجُورًا، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
      "explanationEs": "«¡Oh Dios! Amanezco cansado y anochezco agobiado y no tengo fuerza sino en Ti. Renueva mi ánimo, abre mi pecho, bendice mi poco esfuerzo hasta que me baste, haz que mi fatiga en el bien sea elevada y recompensada junto a Ti y no me dejes a mi suerte ni un instante».",
      "noCounter": true
    },
    {
      "itemNumber": 8,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "رَبِّ إِنَّ جَسَدِي يَشْكُو الْإِرْهَاقَ وَقَلْبِي يَشْكُو الثِّقَلَ، فَامْنُنْ عَلَيَّ بِرَاحَةٍ تُعِيدُ إِلَيَّ نَفْسِي، وَقُوَّةٍ تُعِينُنِي عَلَى أَدَاءِ وَاجِبَاتِي، وَاجْعَلْ رَاحَتِي بَعْدَ التَّعَبِ مِنْ فَضْلِكَ، وَاصْرِفْ عَنِّي الْكَسَلَ وَالْفُتُورَ.",
      "explanationEs": "«Señor mío, mi cuerpo se queja de agotamiento y mi corazón de pesadez. Concédeme un descanso que me devuelva a mí mismo, una fuerza que me ayude a cumplir mis obligaciones, haz que mi reposo tras el cansancio sea un favor Tuyo y aparta de mí la pereza y el desánimo».",
      "noCounter": true
    },
    {
      "itemNumber": 9,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ يَسِّرْ لِي أَمْرِي وَخَفِّفْ عَنِّي حِمْلِي، وَلَا تُحَمِّلْنِي مِنَ الْأَعْمَالِ وَالْهُمُومِ مَا لَا أُطِيقُ، وَاجْعَلْ لِي فِي كُلِّ جُهْدٍ بَرَكَةً وَفِي كُلِّ يَوْمٍ سَعَةً، وَأَعِدْ إِلَى جَسَدِي عَافِيَتَهُ وَإِلَى رُوحِي صَفَاءَهَا، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
      "explanationEs": "«¡Oh Dios! Facilita mi asunto y alivia mi carga; no me impongas de trabajos y preocupaciones lo que no pueda soportar, pon bendición en cada esfuerzo y holgura en cada día, y devuelve a mi cuerpo su bienestar y a mi espíritu su claridad; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
      "noCounter": true
    },
    {
      "itemNumber": 10,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ رَبَّ الرَّاحَةِ وَالسَّكِينَةِ، ارْزُقْنِي نَوْمًا عَمِيقًا وَاسْتِيقَاظًا نَشِيطًا، وَاجْعَلْ تَعَبِي سَبَبًا لِحُسْنِ الشُّكْرِ لَا لِلشَّكْوَى، وَاكْتُبْ لِي بِكُلِّ خُطْوَةٍ أَجْرًا وَبِكُلِّ كَدٍّ بَرَكَةً وَرِضًا مِنْكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
      "explanationEs": "«¡Oh Dios, Señor del descanso y la serenidad! Concédeme un sueño profundo y un despertar lleno de energía, haz que mi cansancio me lleve a agradecer mejor y no a quejarme, y escríbeme recompensa por cada paso, bendición por cada esfuerzo y Tu complacencia; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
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
  "id": "ah_heal_dear",
  "titleAr": "أطلب الشفاء لشخص عزيز",
  "titleEs": "Pido la curación de un ser querido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
    {
      "itemNumber": 1,
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ مَٰلِكِ يَوۡمِ ٱلدِّينِ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾",
      "explanationEs": "En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron.",
      "note": "الفاتحة ١-٧",
      "noteEs": "Corán 1:1-7",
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
      "text": "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ",
      "explanationEs": "«No pasa nada: será una purificación, si Dios quiere».",
      "note": "البخاري ٣٦١٦",
      "noteEs": "Bujari 3616",
      "noteBefore": "عِنْدَ دُخُولِكَ عَلَى الْمَرِيضِ:",
      "noteBeforeEs": "Al entrar a ver al enfermo:",
      "noCounter": true
    },
    {
      "itemNumber": 4,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
      "explanationEs": "«Pido a Dios, el Grandioso, Señor del Trono Majestuoso, que te cure».",
      "note": "أبو داود ٣١٠٦ · صحيح",
      "noteEs": "Abu Dawud 3106 · auténtico",
      "noteBefore": "عِنْدَ عِيَادَةِ مَرِيضٍ لَمْ يَحْضُرْ أَجَلُهُ، سَبْعَ مَرَّاتٍ:",
      "noteBeforeEs": "Al visitar a un enfermo cuyo plazo no ha llegado, siete veces:",
      "count": 7,
      "maxCount": 7
    },
    {
      "itemNumber": 5,
      "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
      "subtitleEs": "De la Sunna del Profeta ﷺ",
      "text": "اللَّهُمَّ اشْفِ عَبْدَكَ، يَنْكَأُ لَكَ عَدُوًّا، أَوْ يَمْشِي لَكَ إِلَى صَلَاةٍ",
      "explanationEs": "«¡Oh Dios! Cura a Tu siervo, para que sea útil a Tu causa o camine hacia la oración».",
      "note": "أبو داود ٣١٠٧ · صحيح",
      "noteEs": "Abu Dawud 3107 · auténtico",
      "noteBefore": "يَقُولُهَا عَائِدُ الْمَرِيضِ:",
      "noteBeforeEs": "Lo dice quien visita al enfermo:",
      "noCounter": true
    },
    {
      "itemNumber": 6,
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
      "itemNumber": 7,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ إِنَّ مَنْ أُحِبُّ مَرِيضٌ وَأَنْتَ الشَّافِي، فَاكْتُبْ لَهُ شِفَاءً عَاجِلًا كَامِلًا، وَخَفِّفْ عَنْهُ أَلَمَهُ، وَاجْعَلْ مَا أَصَابَهُ تَكْفِيرًا وَرِفْعَةً، وَأَنْزِلْ عَلَى قَلْبِهِ السَّكِينَةَ وَعَلَى قَلْبِي الصَّبْرَ، وَلَا تُرِنِي فِيهِ مَا يُحْزِنُنِي.",
      "explanationEs": "«¡Oh Dios! Quien amo está enfermo y Tú eres el Sanador: escríbele una curación pronta y completa, alivia su dolor, haz de lo que le alcanzó una expiación y una elevación, haz descender serenidad sobre su corazón y paciencia sobre el mío, y no me hagas ver en él nada que me entristezca».",
      "noCounter": true
    },
    {
      "itemNumber": 8,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "رَبِّ إِنِّي أَرْفَعُ إِلَيْكَ دُعَائِي لِعَزِيزِي، فَبِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ عَافِهِ، وَيَسِّرْ لَهُ الْأَطِبَّاءَ النَّاصِحِينَ وَالدَّوَاءَ النَّافِعَ، وَبَارِكْ فِي عِلَاجِهِ، وَرُدَّهُ إِلَيْنَا سَالِمًا مُعَافًى، وَاجْعَلْنَا نَشْكُرُ نِعْمَتَكَ عَلَيْنَا وَعَلَيْهِ.",
      "explanationEs": "«Señor mío, elevo hacia Ti mi súplica por mi ser querido: por Tu misericordia, que abarca todas las cosas, dale bienestar, facilítale médicos sinceros y un remedio útil, bendice su tratamiento, devuélvenoslo sano y restablecido y haz que agradezcamos Tu favor sobre nosotros y sobre él».",
      "noCounter": true
    },
    {
      "itemNumber": 9,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ أَلْبِسْهُ ثَوْبَ الصِّحَّةِ وَالْعَافِيَةِ، وَاصْرِفْ عَنْهُ كُلَّ سُوءٍ، وَارْزُقْهُ رِضًا بِقَضَائِكَ وَيَقِينًا بِرَحْمَتِكَ، وَاغْفِرْ لَهُ ذُنُوبَهُ وَارْفَعْ دَرَجَاتِهِ، وَاجْعَلْ لَهُ مِنْ كُلِّ ضِيقٍ مَخْرَجًا وَمِنْ كُلِّ بَلَاءٍ عَافِيَةً.",
      "explanationEs": "«¡Oh Dios! Vístelo con el manto de la salud y el bienestar, aparta de él todo mal, concédele conformidad con Tu decreto y certeza en Tu misericordia, perdona sus pecados, eleva sus grados y dale una salida de toda estrechez y un bienestar tras toda prueba».",
      "noCounter": true
    },
    {
      "itemNumber": 10,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ لَا تَجْعَلْ مَرَضَهُ يَفُتُّ فِي عَضُدِي، وَقَوِّ قَلْبِي لِأَقِفَ إِلَى جَانِبِهِ بِصَبْرٍ وَرِفْقٍ، وَأَعِنِّي عَلَى خِدْمَتِهِ وَالدُّعَاءِ لَهُ فِي كُلِّ حِينٍ، وَاجْمَعْنَا بِهِ فِي عَافِيَةٍ وَسَلَامَةٍ وَدِينٍ، وَلَا تُفَرِّقْ بَيْنَنَا إِلَّا عَلَى خَيْرٍ.",
      "explanationEs": "«¡Oh Dios! Que su enfermedad no me quebrante; fortalece mi corazón para estar a su lado con paciencia y delicadeza, ayúdame a cuidarlo y a suplicar por él en todo momento, reúnenos con él en bienestar, salud y fe, y no nos separes sino para un bien».",
      "noCounter": true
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
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ مَٰلِكِ يَوۡمِ ٱلدِّينِ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾",
      "explanationEs": "En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron.",
      "note": "الفاتحة ١-٧",
      "noteEs": "Corán 1:1-7",
      "noCounter": true
    },
    {
      "itemNumber": 2,
      "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
      "subtitleEs": "Del Corán",
      "text": "﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ ٢٥٥﴾",
      "explanationEs": "¡Dios! No existe nada ni nadie con derecho a ser adorado excepto Él, el Viviente [Eterno], el Sustentador [y Gobernador de toda la creación]. No Lo afectan somnolencia ni sueño. Suyo es cuanto hay en los cielos y la Tierra. ¿Quién podrá interceder ante Él si no es con Su permiso? Conoce el pasado y el futuro [lo manifiesto y lo oculto] y nadie abarca de Su conocimiento salvo lo que Él quiere. El escabel de Su Trono abarca los cielos y la Tierra, y la custodia [y mantenimiento] de ambos no Lo agobia. Y Él es el Sublime, el Grandioso.",
      "note": "البقرة ٢٥٥",
      "noteEs": "Corán 2:255",
      "noCounter": true
    },
    {
      "itemNumber": 3,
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
      "itemNumber": 7,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ إِنِّي أَسْتَشْفِي بِكِتَابِكَ وَأَتَحَصَّنُ بِذِكْرِكَ، فَاجْعَلِ الْقُرْآنَ شِفَاءً لِمَا فِي صَدْرِي وَجَسَدِي، وَاحْفَظْنِي مِنْ شَرِّ كُلِّ مَا يُؤْذِينِي مِنْ إِنْسٍ وَجِنٍّ، وَاجْعَلْ رُقْيَتِي خَالِصَةً لِوَجْهِكَ مُوَافِقَةً لِلسُّنَّةِ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
      "explanationEs": "«¡Oh Dios! Busco la curación en Tu Libro y me protejo con Tu recuerdo. Haz del Corán una curación para lo que hay en mi pecho y en mi cuerpo, protégeme del mal de todo cuanto me dañe, de humanos y genios, y haz que mi ruqya sea sincera por Ti y conforme a la Sunna; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
      "noCounter": true
    },
    {
      "itemNumber": 8,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ إِنِّي أَبْرَأُ مِنْ كُلِّ حَوْلٍ وَقُوَّةٍ إِلَّا بِكَ، وَأَعْلَمُ أَنَّ الرُّقْيَةَ سَبَبٌ وَأَنَّ الشِّفَاءَ مِنْكَ، فَاشْفِنِي بِفَضْلِكَ، وَاصْرِفْ عَنِّي كُلَّ ضُرٍّ وَسِحْرٍ وَعَيْنٍ وَحَسَدٍ، وَاجْعَلْ قَلْبِي مُعَلَّقًا بِكَ وَحْدَكَ لَا بِرَاقٍ وَلَا بِرُقْيَةٍ.",
      "explanationEs": "«¡Oh Dios! Renuncio a toda fuerza y poder salvo los Tuyos; sé que la ruqya es un medio y que la curación viene de Ti. Cúrame por Tu favor, aparta de mí todo daño, magia, mal de ojo y envidia, y haz que mi corazón dependa solo de Ti y no de quien recita ni de la recitación».",
      "noCounter": true
    },
    {
      "itemNumber": 9,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "رَبِّ أَعُوذُ بِكَ مِنْ شَرِّ مَا خَلَقْتَ وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ، وَأَسْأَلُكَ أَنْ تَكُونَ فِي حِفْظِكَ وَأَمَانِكَ نَفْسِي وَأَهْلِي وَبَيْتِي، وَأَنْ تُبْطِلَ كَيْدَ مَنْ كَادَ لِي، وَتَرُدَّ كَيْدَهُ فِي نَحْرِهِ، وَتُعَافِيَنِي مِنْهُ بِقُدْرَتِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
      "explanationEs": "«Señor mío, me refugio en Ti del mal de lo que has creado y del mal de todo malhechor. Te pido que mi persona, mi familia y mi casa estén bajo Tu protección y seguridad, que anules la maquinación de quien trame contra mí, hagas volver su trampa contra él y me des bienestar frente a ello con Tu poder; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
      "noCounter": true
    },
    {
      "itemNumber": 10,
      "subtitleAr": "دُعَاءٌ عَامٌّ",
      "subtitleEs": "Súplica general",
      "text": "اللَّهُمَّ ثَبِّتْنِي عَلَى الْمُحَافَظَةِ عَلَى أَذْكَارِ الصَّبَاحِ وَالْمَسَاءِ وَالْقِرَاءَةِ وَالصَّلَاةِ، فَهِيَ حِصْنِي بَعْدَ حِفْظِكَ، وَاغْفِرْ لِي ذُنُوبِي الَّتِي قَدْ تَكُونُ سَبَبًا لِمَا أَنَا فِيهِ، وَاكْتُبْ لِي الْعَافِيَةَ وَالطُّمَأْنِينَةَ وَسَلَامَةَ الصَّدْرِ.",
      "explanationEs": "«¡Oh Dios! Hazme constante en los dhikr de la mañana y la tarde, en la lectura y en la oración, que son mi fortaleza tras Tu protección; perdona mis pecados, que quizá sean causa de lo que vivo, y escríbeme el bienestar, la calma y un pecho sano».",
      "noCounter": true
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
      "text": "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
      "explanationEs": "«Os pongo bajo la protección de las palabras perfectas de Dios, contra todo demonio, todo animal dañino y todo mal de ojo».",
      "note": "البخاري ٣٣٧١",
      "noteEs": "Bujari 3371",
      "noteAfter": "لِوَاحِدٍ: «أُعِيذُكَ…». كَانَ النَّبِيُّ ﷺ يُعَوِّذُ بِهَا الْحَسَنَ وَالْحُسَيْنَ.",
      "noteAfterEs": "Para una persona: «Uidhuka…». El Profeta ﷺ protegía con ella a Hasan y Husain.",
      "noCounter": true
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
      "text": "اللَّهُمَّ احْفَظْ أَوْلَادِي مِنَ الْعَيْنِ وَالْحَسَدِ وَالسُّوءِ، وَأَعِذْهُمْ بِكَلِمَاتِكَ التَّامَّاتِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَعَيْنٍ لَامَّةٍ، وَبَارِكْ فِيهِمْ وَفِي صِحَّتِهِمْ وَأَخْلَاقِهِمْ، وَاجْعَلْهُمْ مِنْ عِبَادِكَ الصَّالِحِينَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
      "explanationEs": "«¡Oh Dios! Protege a mis hijos del mal de ojo, de la envidia y del mal; ponlos bajo la protección de Tus palabras perfectas contra todo demonio, animal dañino y mal de ojo, bendícelos en su salud y su carácter y hazlos de Tus siervos justos; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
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
