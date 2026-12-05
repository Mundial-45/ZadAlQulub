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
    "text": "﴿وَإِذَا مَرِضۡتُ فَهُوَ يَشۡفِينِ ٨٠﴾",
    "latin": "❝Wa-idhā mariḍtu fahuwa yashfīn.❞",
    "explanationEs": "Cuando enfermo, Él es Quien me cura. (26:80) — Traducción de Isa García",
    "note": "الشعراء ٨٠",
    "noteEs": "Corán 26:80",
    "noCounter": true,
    "explanationEn": "\"And when I am ill, it is He who cures me. (26:80) — Translation by Hilali-Khan",
    "explanationFr": "qui, lorsque je tombe malade, me guérit, (26:80) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّٰحِمِينَ ٨٣﴾",
    "latin": "❝Annī massaniyaḍ-ḍurru wa-anta arḥamur-rāḥimīn.❞",
    "explanationEs": "“[¡Oh, Dios! Tú bien sabes que] he sido probado con enfermedades, pero Tú eres el más Misericordioso”. (21:83) — Traducción de Isa García",
    "note": "الأنبياء ٨٣",
    "noteEs": "Corán 21:83",
    "noCounter": true,
    "noteBefore": "دَعَا أَيُّوبُ عَلَيْهِ السَّلَامُ رَبَّهُ:",
    "noteBeforeEs": "El Profeta Job invocó a su Señor:",
    "noteBeforeFr": "Le prophète Job (Ayyoub) invoqua son Seigneur :",
    "noteBeforeEn": "The Prophet Job (Ayyub) called upon his Lord:"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبۡحَٰنَكَ إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ ٨٧﴾",
    "latin": "❝Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn.❞",
    "explanationEs": "“No hay otra divinidad más que Tú. ¡Glorificado seas! En verdad he sido de los injustos”. (21:87) — Traducción de Isa García",
    "noteEs": "Corán 21:87 · Tirmidhi 3505 · auténtico",
    "noCounter": true,
    "note": "الأنبياء ٨٧ · الترمذي ٣٥٠٥ · صحيح",
    "noteBefore": "دُعَاءُ يُونُسَ عَلَيْهِ السَّلَامُ فِي بَطْنِ الْحُوتِ:",
    "noteBeforeEs": "Súplica del Profeta Jonás en el vientre de la ballena:",
    "noteBeforeFr": "Invocation du prophète Jonas (Yunus) dans le ventre de la baleine :",
    "noteBeforeEn": "The supplication of the Prophet Jonah (Yunus) in the belly of the whale:"
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
    "latin": "Adhhibil-baʾsa rabban-nās, ishfi wa-antash-shāfī, lā shifāʾa illā shifāʾuk, shifāʾan lā yughādiru saqamā",
    "explanationEs": "«¡Quita el mal, Señor de los hombres! Cura, pues Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad».",
    "note": "البخاري ٥٦٧٥",
    "noteEs": "Bujari 5675",
    "noteAfter": "يَقُولُهَا الْمَرْءُ لِلْمَرِيضِ وَيَمْسَحُ بِيَدِهِ الْيُمْنَى.",
    "noteAfterEs": "Se dice sobre el enfermo pasando la mano derecha.",
    "noCounter": true,
    "noteAfterFr": "On la dit sur le malade en passant la main droite sur lui.",
    "noteAfterEn": "It is said over the sick person while passing the right hand over them."
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
    "latin": "Aʿūdhu biʿizzatil-lāhi waqudratihi min sharri mā ajidu wa-uḥādhir",
    "explanationEs": "«Me refugio en la fuerza de Dios y en Su poder del mal que siento y del que temo».",
    "note": "مسلم ٢٢٠٢",
    "noteEs": "Muslim 2202",
    "noteBefore": "ضَعْ يَدَكَ عَلَى مَوْضِعِ الْأَلَمِ وَقُلْ «بِسْمِ اللَّهِ» ثَلَاثًا، ثُمَّ قُلْ سَبْعَ مَرَّاتٍ:",
    "noteBeforeEs": "Pon la mano sobre el lugar del dolor, di «Bismil·lah» tres veces y luego esto siete veces:",
    "count": 7,
    "maxCount": 7,
    "noteBeforeFr": "Pose la main sur l’endroit douloureux, dis trois fois « Bismillah », puis dis ceci sept fois :",
    "noteBeforeEn": "Place your hand on the place of pain, say “Bismillah” three times, then say this seven times:"
   },
   {
    "itemNumber": 6,
    "subtitleAr": "الرُّقْيَةُ",
    "subtitleEs": "Ruqya, de la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ، مِنْ هَمْزِهِ وَنَفْخِهِ وَنَفْثِهِ\n\nتُقْرَأُ سَبْعَ مَرَّاتٍ:\n﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ١ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٢ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٣ مَٰلِكِ يَوۡمِ ٱلدِّينِ ٤ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٥ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ ٦ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾\n\nمَرَّةً وَاحِدَةً:\n﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ ٢٥٥﴾\n\nمَرَّةً وَاحِدَةً:\n﴿ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيۡهِ مِن رَّبِّهِۦ وَٱلۡمُؤۡمِنُونَۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيۡنَ أَحَدٖ مِّن رُّسُلِهِۦۚ وَقَالُواْ سَمِعۡنَا وَأَطَعۡنَاۖ غُفۡرَانَكَ رَبَّنَا وَإِلَيۡكَ ٱلۡمَصِيرُ ٢٨٥ لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ١ ٱللَّهُ ٱلصَّمَدُ ٢ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ ٣ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ ١ مِن شَرِّ مَا خَلَقَ ٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ٣ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ ٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ ١ مَلِكِ ٱلنَّاسِ ٢ إِلَٰهِ ٱلنَّاسِ ٣ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٤ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ ٥ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
    "latin": "Aʿūdhu bil-lāhis-samīʿil-ʿalīmi minash-shayṭānir-rajīm, min hamzihi wanafkhihi wanafthih\n\nSe recita 7 veces:\n❝Bismil-lāhir-raḥmānir-raḥīmil-ḥamdu lillāhi rabbil-ʿālamīnar-raḥmānir-raḥīmi māliki yawmid-dīni iyyāka naʿbudu wa-iyyāka nastaʿīnuhdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn❞.\n\nUna vez:\n❝Allāhu lā ilāha illā huwal-ḥayyul-qayyūm lā taʾkhudhuhū sinatun walā nawm lahū mā fis-samāwāti wamā fil-arḍ man dhā alladhī yashfaʿu ʿindahū illā bi-idhnihī yaʿlamu mā bayna aydīhim wamā khalfahum walā yuḥīṭūna bishayʾin min ʿilmihī illā bimā shā wasiʿa kursiyyuhus-samāwāti wal-arḍ walā yaʾūduhū ḥifẓuhumā wahuwal-ʿaliyyul-ʿaẓīm❞.\n\nUna vez:\n❝Āmanar-rasūlu bimā unzila ilayhi min rabbihī wal-muʾminūn kullun āmana bil-lāhi wamalāʾikatihī wakutubihī warusulihī lā nufarriqu bayna aḥadin min rusulihī waqālū samiʿnā wa-aṭaʿnā ghufrānaka rabbanā wa-ilaykal-maṣīru lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn❞.\n\n3 veces:\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 veces:\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 veces:\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "explanationEs": "«Me refugio en Dios, el que todo lo oye y todo lo sabe, de Shaitán el apedreado: de sus incitaciones, su soplo y su susurro».\n\nSe recita 7 veces:\n«En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron.»\n\nUna vez:\n«¡Dios! No existe nada ni nadie con derecho a ser adorado excepto Él, el Viviente [Eterno], el Sustentador [y Gobernador de toda la creación]. No Lo afectan somnolencia ni sueño. Suyo es cuanto hay en los cielos y la Tierra. ¿Quién podrá interceder ante Él si no es con Su permiso? Conoce el pasado y el futuro [lo manifiesto y lo oculto] y nadie abarca de Su conocimiento salvo lo que Él quiere. El escabel de Su Trono abarca los cielos y la Tierra, y la custodia [y mantenimiento] de ambos no Lo agobia. Y Él es el Sublime, el Grandioso.»\n\nUna vez:\n«El Mensajero y sus seguidores creen en lo que le fue revelado por su Señor [al Mensajero]. Todos creen en Dios, en Sus ángeles, en Sus Libros y en Sus Mensajeros [diciendo:] “No hacemos diferencia entre ninguno de Sus Mensajeros”. Y dicen: “Oímos y obedecemos. Perdónanos Señor nuestro, que ante Ti retornaremos [para ser juzgados]”. Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”.»\n\n3 veces:\n«Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”.»\n\n3 veces:\n«Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”.»\n\n3 veces:\n«Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”.»",
    "noteEs": "Bujari 5016 y 5017",
    "noCounter": true,
    "noteBefore": "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ فِيهِمَا:",
    "noteAfter": "ثُمَّ يَمْسَحُ بِهِمَا مَوْضِعَ الْأَلَمِ أَوْ مَا اسْتَطَاعَ مِنْ جَسَدِهِ",
    "note": "البخاري ٥٠١٦ و٥٠١٧",
    "noteBeforeEs": "El Profeta ﷺ juntaba las palmas, soplaba suavemente en ellas y recitaba:",
    "noteAfterEs": "Luego se pasa las manos por la zona dolorida o por cuanto alcance del cuerpo.",
    "noteBeforeFr": "Le Prophète ﷺ joignait les paumes, soufflait doucement dedans et récitait :",
    "noteBeforeEn": "The Prophet ﷺ would join his palms, blow gently into them and recite:",
    "noteAfterFr": "Ensuite on passe les mains sur la zone douloureuse ou sur tout ce que l’on peut atteindre du corps.",
    "noteAfterEn": "Then one passes the hands over the painful area or over as much of the body as one can reach.",
    "latinFr": "Aʿūdhu bil-lāhis-samīʿil-ʿalīmi minash-shayṭānir-rajīm, min hamzihi wanafkhihi wanafthih\n\nSe récite 7 fois :\n❝Bismil-lāhir-raḥmānir-raḥīmil-ḥamdu lillāhi rabbil-ʿālamīnar-raḥmānir-raḥīmi māliki yawmid-dīni iyyāka naʿbudu wa-iyyāka nastaʿīnuhdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn❞.\n\nUne fois :\n❝Allāhu lā ilāha illā huwal-ḥayyul-qayyūm lā taʾkhudhuhū sinatun walā nawm lahū mā fis-samāwāti wamā fil-arḍ man dhā alladhī yashfaʿu ʿindahū illā bi-idhnihī yaʿlamu mā bayna aydīhim wamā khalfahum walā yuḥīṭūna bishayʾin min ʿilmihī illā bimā shā wasiʿa kursiyyuhus-samāwāti wal-arḍ walā yaʾūduhū ḥifẓuhumā wahuwal-ʿaliyyul-ʿaẓīm❞.\n\nUne fois :\n❝Āmanar-rasūlu bimā unzila ilayhi min rabbihī wal-muʾminūn kullun āmana bil-lāhi wamalāʾikatihī wakutubihī warusulihī lā nufarriqu bayna aḥadin min rusulihī waqālū samiʿnā wa-aṭaʿnā ghufrānaka rabbanā wa-ilaykal-maṣīru lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn❞.\n\n3 fois :\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 fois :\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 fois :\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "latinEn": "Aʿūdhu bil-lāhis-samīʿil-ʿalīmi minash-shayṭānir-rajīm, min hamzihi wanafkhihi wanafthih\n\nRecited 7 times:\n❝Bismil-lāhir-raḥmānir-raḥīmil-ḥamdu lillāhi rabbil-ʿālamīnar-raḥmānir-raḥīmi māliki yawmid-dīni iyyāka naʿbudu wa-iyyāka nastaʿīnuhdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn❞.\n\nOnce:\n❝Allāhu lā ilāha illā huwal-ḥayyul-qayyūm lā taʾkhudhuhū sinatun walā nawm lahū mā fis-samāwāti wamā fil-arḍ man dhā alladhī yashfaʿu ʿindahū illā bi-idhnihī yaʿlamu mā bayna aydīhim wamā khalfahum walā yuḥīṭūna bishayʾin min ʿilmihī illā bimā shā wasiʿa kursiyyuhus-samāwāti wal-arḍ walā yaʾūduhū ḥifẓuhumā wahuwal-ʿaliyyul-ʿaẓīm❞.\n\nOnce:\n❝Āmanar-rasūlu bimā unzila ilayhi min rabbihī wal-muʾminūn kullun āmana bil-lāhi wamalāʾikatihī wakutubihī warusulihī lā nufarriqu bayna aḥadin min rusulihī waqālū samiʿnā wa-aṭaʿnā ghufrānaka rabbanā wa-ilaykal-maṣīru lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn❞.\n\n3 times:\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 times:\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 times:\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "explanationFr": "« Je cherche refuge auprès de Dieu, l’Audient, l’Omniscient, contre Satan le lapidé : contre ses insinuations, son souffle et son crachement. »\n\nSe récite 7 fois :\nAu nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur de la Création, le Tout Miséricordieux, le Très Miséricordieux, Maître souverain du Jour de la rétribution. C’est Toi seul que nous adorons et de Toi seul que nous implorons aide. Guide-nous dans le droit chemin, chemin de ceux que Tu as comblés de Tes grâces, non celui des réprouvés, ni celui des égarés.\n\nUne fois :\nAllah ! Il n’est de divinité digne d’être adorée que Lui, le Dieu Vivant et Eternel. Il n’est gagné ni par le sommeil, ni même par la somnolence. Tout ce qui se trouve dans les cieux et sur la terre Lui appartient. Qui donc pourrait intercéder auprès de Lui sans Sa permission ? Il connaît leur avenir comme leur passé, tandis que les hommes n’embrassent de Sa science et de Ses mystères que ce qu’Il veut bien leur dévoiler. Son Koursi embrasse les cieux et la terre dont Il assure la pérennité sans aucune difficulté. Il est le Très Haut, le Très Glorieux.\n\nUne fois :\nLe Messager a cru en ce qui lui a été révélé de la part de son Seigneur, de même que les croyants, tous ont cru en Allah, en Ses anges, Ses Ecritures et Ses Messagers, affirmant : « Nous ne faisons aucune différence entre Ses Messagers. » Disant encore : « Nous avons entendu Tes paroles et nous obéissons à Tes ordres. Nous implorons, Seigneur, Ton pardon. C’est à Toi que nous retournerons. » Allah n’impose à une âme que ce qu’elle peut supporter. Elle sera récompensée pour ses bonnes œuvres, châtiée pour ses péchés. « Seigneur ! Ne nous tiens pas rigueur de nos oublis ou de nos erreurs ! Ne nous accable pas, Seigneur, d’un fardeau semblable à celui imposé aux nations qui nous ont précédés. Ne nous impose pas, Seigneur, ce que nous ne pouvons supporter. Veuille effacer nos fautes, pardonner nos péchés et nous faire miséricorde. Tu es notre Maître et Protecteur, accorde-nous donc la victoire sur les mécréants. »\n\n3 fois :\nDis : « Allah est la seule et unique divinité. Allah est le Maître dont nul ne peut se passer. Il n’a pas engendré, ni été Lui-même engendré. Et nul dans Sa création n’est à même de L’égaler. »\n\n3 fois :\nDis : « J’implore la protection du Seigneur de l’aube, contre le mal qui se trouve dans ce qu’Il a créé, contre le mal de la nuit qui étend son obscurité, contre le charme maléfique de tous les sorciers, contre l’envieux qui donne libre cours à sa méchanceté. »\n\n3 fois :\nDis : « J’implore la protection du Seigneur des hommes, Maître des hommes, Dieu des hommes, contre le mal du démon qui se dérobe ou s’insinue chez l’homme, soufflant d’insidieuses pensées dans le cœur des hommes, qu’il soit du nombre des djinns ou du nombre des hommes. »",
    "explanationEn": "“I seek refuge in God, the All-Hearing, the All-Knowing, from Satan the accursed: from his insinuations, his blowing and his spitting.”\n\nRecited 7 times:\nIn the Name of Allâh, the Most Gracious, the Most Merciful All the praises and thanks be to Allâh, the Lord of the ‘Âlamîn (mankind, jinn and all that exists). The Most Gracious, the Most Merciful. The Only Owner (and the Only Ruling Judge) of the Day of Recompense (i.e. the Day of Resurrection) You (Alone) we worship, and You (Alone) we ask for help (for each and everything). Guide us to the Straight Way. The Way of those on whom You have bestowed Your Grace, not (the way) of those who earned Your Anger (i.e. those who knew the Truth, but did not follow it) nor of those who went astray (i.e. those who did not follow the Truth out of ignorance and error).,\n\nOnce:\nAllâh! Lâ ilâha illa Huwa (none has the right to be worshipped but He), Al-Hayyul-Qayyum (the Ever Living, the One Who sustains and protects all that exists). Neither slumber nor sleep overtakes Him. To Him belongs whatever is in the heavens and whatever is on the earth. Who is he that can intercede with Him except with His Permission? He knows what happens to them (His creatures) in this world, and what will happen to them in the Hereafter. And they will never compass anything of His Knowledge except that which He wills. His Kursî extends over the heavens and the earth, and He feels no fatigue in guarding and preserving them. And He is the Most High, the Most Great. [This Verse 2:255 is called Ayat-ul-Kursî ]\n\nOnce:\nThe Messenger (Muhammad صلى الله عليه وسلم) believes in what has been sent down to him from his Lord, and (so do) the believers. Each one believes in Allâh, His Angels, His Books, and His Messengers. (They say), \"We make no distinction between one another of His Messengers\" - and they say, \"We hear, and we obey. (We seek) Your Forgiveness, our Lord, and to You is the return (of all).\" Allâh burdens not a person beyond his scope. He gets reward for that (good) which he has earned, and he is punished for that (evil) which he has earned. \"Our Lord! Punish us not if we forget or fall into error, our Lord! Lay not on us a burden like that which You did lay on those before us (Jews and Christians); our Lord! Put not on us a burden greater than we have strength to bear. Pardon us and grant us Forgiveness. Have mercy on us. You are our Maulâ (Patron, Supporter and Protector, etc.) and give us victory over the disbelieving people.\"\n\n3 times:\nSay (O Muhammad صلى الله عليه وسلم): \"He is Allâh, (the) One. \"Allâh-us-Samad (السيد الذي يصمد إليه في الحاجات) [Allâh the Self-Sufficient Master, Whom all creatures need, (He neither eats nor drinks)]. \"He begets not, nor was He begotten. \"And there is none co-equal or comparable unto Him.\"\n\n3 times:\nSay: \"I seek refuge with (Allâh), the Lord of the daybreak, \"From the evil of what He has created, \"And from the evil of the darkening (night) as it comes with its darkness; (or the moon as it sets or goes away), \"And from the evil of those who practise witchcraft when they blow in the knots, \"And from the evil of the envier when he envies.\"\n\n3 times:\nSay: \"I seek refuge with (Allâh) the Lord of mankind, \"The King of mankind - \"The Ilâh (God) of mankind, \"From the evil of the whisperer (devil who whispers evil in the hearts of men) who withdraws (from his whispering in one’s heart after one remembers Allâh). \"Who whispers in the breasts of mankind. \"Of jinn and men.\""
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَا شَافِيَ الْمَرْضَى وَمُعَافِيَ الْمُبْتَلَيْنَ، قَدْ نَزَلَ بِي الْمَرَضُ وَأَنْتَ أَرْحَمُ بِي مِنْ نَفْسِي، فَاكْتُبْ لِي شِفَاءً عَاجِلًا لَا يُغَادِرُ سَقَمًا، وَاجْعَلْ فِي مَرَضِي تَكْفِيرًا لِسَيِّئَاتِي وَرِفْعَةً لِدَرَجَاتِي، وَأَعِنِّي عَلَى الصَّبْرِ وَالشُّكْرِ.",
    "latin": "Allāhumma yā shāfiyal-marḍā wamuʿāfiyal-mubtalayn, qad nazala bil-maraḍu wa-anta arḥamu bī min nafsī, faktub lī shifāʾan ʿājilan lā yughādiru saqamā, wajʿal fī maraḍī takfīran lisayyiʾātī warifʿatan lidarajātī, wa-aʿinnī ʿalaṣ-ṣabri wash-shukr.",
    "explanationEs": "«¡Oh Dios, Sanador de los enfermos y Quien da bienestar a los probados! La enfermedad ha caído sobre mí y Tú eres más compasivo conmigo que yo mismo: escríbeme una curación pronta que no deje rastro de enfermedad, haz de mi enfermedad una expiación de mis faltas y una elevación de mis grados, y ayúdame a ser paciente y agradecido».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ الْأَلَمَ قَدِ اشْتَدَّ وَالْقَلْبَ قَدْ ضَاقَ، وَأَنْتَ الَّذِي لَا يُعْجِزُكَ شَيْءٌ، فَاكْشِفْ عَنِّي هَذَا الْوَجَعَ، وَهَوِّنْ عَلَيَّ لَحَظَاتِهِ، وَأَلْهِمْنِي صَبْرًا يَحْمِلُنِي حَتَّى يَزُولَ، وَلَا تَجْعَلْ شِدَّتَهُ سَبَبًا لِسَخَطٍ أَوْ جَزَعٍ.",
    "latin": "Allāhumma innal-alama qadishtadda wal-qalba qad ḍāq, wa-anta alladhī lā yuʿjizuka shayʾ, fakshif ʿannī hādhal-wajaʿ, wahawwin ʿalayya laḥaẓātih, wa-alhimnī ṣabran yaḥmilunī ḥattā yazūl, walā tajʿal shiddatahu sababan lisakhaṭin aw jazaʿ.",
    "explanationEs": "«¡Oh Dios! El dolor se ha intensificado y el corazón se ha estrechado; Tú eres Aquel a quien nada se le resiste. Aparta de mí este dolor, hazme más llevaderos sus momentos, inspírame una paciencia que me sostenga hasta que desaparezca y no permitas que su dureza me lleve al enojo o a la desesperación».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أُصْبِحُ مُتْعَبًا وَأُمْسِي مُثْقَلًا، وَلَا قُوَّةَ لِي إِلَّا بِكَ، فَجَدِّدْ نَشَاطِي وَاشْرَحْ صَدْرِي، وَبَارِكْ لِي فِي قَلِيلِ جُهْدِي حَتَّى يَكْفِيَنِي، وَاجْعَلْ تَعَبِي فِي الْخَيْرِ مَرْفُوعًا عِنْدَكَ وَمَأْجُورًا، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
    "latin": "Allāhumma innī uṣbiḥu mutʿaban wa-umsī muthqalā, walā quwwata lī illā bik, fajaddid nashāṭī washraḥ ṣadrī, wabārik lī fī qalīli juhdī ḥattā yakfiyanī, wajʿal taʿabī fil-khayri marfūʿan ʿindaka wamaʾjūrā, walā takilnī ilā nafsī ṭarfata ʿayn.",
    "explanationEs": "«¡Oh Dios! Amanezco cansado y anochezco agobiado y no tengo fuerza sino en Ti. Renueva mi ánimo, abre mi pecho, bendice mi poco esfuerzo hasta que me baste, haz que mi fatiga en el bien sea elevada y recompensada junto a Ti y no me dejes a mi suerte ni un instante».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنَّ جَسَدِي يَشْكُو الْإِرْهَاقَ وَقَلْبِي يَشْكُو الثِّقَلَ، فَامْنُنْ عَلَيَّ بِرَاحَةٍ تُعِيدُ إِلَيَّ نَفْسِي، وَقُوَّةٍ تُعِينُنِي عَلَى أَدَاءِ وَاجِبَاتِي، وَاجْعَلْ رَاحَتِي بَعْدَ التَّعَبِ مِنْ فَضْلِكَ، وَاصْرِفْ عَنِّي الْكَسَلَ وَالْفُتُورَ.",
    "latin": "Rabbi inna jasadī yashkul-irhāqa waqalbī yashkuth-thiqal, famnun ʿalayya birāḥatin tuʿīdu ilayya nafsī, waquwwatin tuʿīnunī ʿalā adāʾi wājibātī, wajʿal rāḥatī baʿdat-taʿabi min faḍlik, waṣrif ʿannil-kasala wal-futūr.",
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
    "text": "قِرَاءَةُ سُورَةِ الْمُلْكِ كَامِلَةً\n\nقِرَاءَةُ سُورَةِ السَّجْدَةِ كَامِلَةً",
    "latin": "Lectura completa de la sura Al-Mulk.\n\nLectura completa de la sura As-Sajdah.",
    "explanationEs": "Lectura completa de la sura Al-Mulk.\n\nLectura completa de la sura As-Sajdah.",
    "noteEs": "Tirmidhi 3404 · auténtico",
    "noCounter": true,
    "note": "الترمذي ٣٤٠٤ · صحيح",
    "noteBefore": "كَانَ النَّبِيُّ ﷺ لَا يَنَامُ حَتَّى يَقْرَأَ:",
    "noteBeforeEs": "El Profeta ﷺ no se dormía sin antes recitar:",
    "links": [
     {
      "section": "quran",
      "sura": 67,
      "ar": "سُورَةُ الْمُلْكِ",
      "es": "Sura Al-Mulk"
     },
     {
      "section": "quran",
      "sura": 32,
      "ar": "سُورَةُ السَّجْدَةِ",
      "es": "Sura As-Sajdah"
     }
    ],
    "noteBeforeFr": "Le Prophète ﷺ ne dormait pas sans avoir d’abord récité :",
    "noteBeforeEn": "The Prophet ﷺ would not sleep without first reciting:",
    "latinFr": "Lecture complète de la sourate Al-Mulk.\n\nLecture complète de la sourate As-Sajda.",
    "latinEn": "Reading Surah Al-Mulk in full.\n\nReading Surah As-Sajdah in full.",
    "explanationFr": "Lecture complète de la sourate Al-Mulk.\n\nLecture complète de la sourate As-Sajda.",
    "explanationEn": "Reading Surah Al-Mulk in full.\n\nReading Surah As-Sajdah in full."
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنْ أَذْكَارِ النَّوْمِ",
    "subtitleEs": "De los adhkar del sueño",
    "text": "ثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ١ ٱللَّهُ ٱلصَّمَدُ ٢ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ ٣ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ ١ مِن شَرِّ مَا خَلَقَ ٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ٣ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ ٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ ١ مَلِكِ ٱلنَّاسِ ٢ إِلَٰهِ ٱلنَّاسِ ٣ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٤ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ ٥ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
    "latin": "3 veces:\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 veces:\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 veces:\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "explanationEs": "3 veces:\n«Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”.»\n\n3 veces:\n«Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”.»\n\n3 veces:\n«Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”.»",
    "noteEs": "Bujari 5017",
    "noCounter": true,
    "noteBefore": "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ فِيهِمَا:",
    "noteAfter": "ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ، يَبْدَأُ بِهِمَا عَلَى رَأْسِهِ وَوَجْهِهِ وَمَا أَقْبَلَ مِنْ جَسَدِهِ، يَفْعَلُ ذَلِكَ ثَلَاثَ مَرَّاتٍ.",
    "note": "البخاري ٥٠١٧",
    "noteBeforeEs": "El Profeta ﷺ juntaba las palmas, soplaba suavemente en ellas y recitaba:",
    "noteAfterEs": "Luego se pasaba las manos por cuanto alcanzaba de su cuerpo, empezando por la cabeza, el rostro y la parte delantera del cuerpo. Lo hacía tres veces.",
    "noteBeforeFr": "Le Prophète ﷺ joignait les paumes, soufflait doucement dedans et récitait :",
    "noteBeforeEn": "The Prophet ﷺ would join his palms, blow gently into them and recite:",
    "noteAfterFr": "Ensuite il passait les mains sur tout ce qu’il pouvait atteindre de son corps, en commençant par la tête, le visage et l’avant du corps. Il le faisait trois fois.",
    "noteAfterEn": "Then he would pass his hands over as much of his body as he could reach, starting with the head, the face and the front of the body. He did this three times.",
    "latinFr": "3 fois :\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 fois :\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 fois :\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "latinEn": "3 times:\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 times:\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 times:\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "explanationFr": "3 fois :\nDis : « Allah est la seule et unique divinité. Allah est le Maître dont nul ne peut se passer. Il n’a pas engendré, ni été Lui-même engendré. Et nul dans Sa création n’est à même de L’égaler. »\n\n3 fois :\nDis : « J’implore la protection du Seigneur de l’aube, contre le mal qui se trouve dans ce qu’Il a créé, contre le mal de la nuit qui étend son obscurité, contre le charme maléfique de tous les sorciers, contre l’envieux qui donne libre cours à sa méchanceté. »\n\n3 fois :\nDis : « J’implore la protection du Seigneur des hommes, Maître des hommes, Dieu des hommes, contre le mal du démon qui se dérobe ou s’insinue chez l’homme, soufflant d’insidieuses pensées dans le cœur des hommes, qu’il soit du nombre des djinns ou du nombre des hommes. »",
    "explanationEn": "3 times:\nSay (O Muhammad صلى الله عليه وسلم): \"He is Allâh, (the) One. \"Allâh-us-Samad (السيد الذي يصمد إليه في الحاجات) [Allâh the Self-Sufficient Master, Whom all creatures need, (He neither eats nor drinks)]. \"He begets not, nor was He begotten. \"And there is none co-equal or comparable unto Him.\"\n\n3 times:\nSay: \"I seek refuge with (Allâh), the Lord of the daybreak, \"From the evil of what He has created, \"And from the evil of the darkening (night) as it comes with its darkness; (or the moon as it sets or goes away), \"And from the evil of those who practise witchcraft when they blow in the knots, \"And from the evil of the envier when he envies.\"\n\n3 times:\nSay: \"I seek refuge with (Allâh) the Lord of mankind, \"The King of mankind - \"The Ilâh (God) of mankind, \"From the evil of the whisperer (devil who whispers evil in the hearts of men) who withdraws (from his whispering in one’s heart after one remembers Allâh). \"Who whispers in the breasts of mankind. \"Of jinn and men.\""
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    "latin": "Bismikal-lāhumma amūtu wa-aḥyā",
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
    "latin": "Bismika rabbī waḍaʿtu janbī, wabika arfaʿuh, fa-in amsakta nafsī farḥamhā, wa-in arsaltahā faḥfaẓhā bimā taḥfaẓu bihi ʿibādakaṣ-ṣāliḥīn",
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
    "latin": "Allāhumma qinī ʿadhābaka yawma tabʿathu ʿibādak",
    "explanationEs": "«¡Oh Dios! Presérvame de Tu castigo el día en que resucites a Tus siervos».",
    "note": "أبو داود ٥٠٤٥",
    "noteEs": "Abu Dawud 5045",
    "noteBefore": "ضَعْ يَدَكَ الْيُمْنَى تَحْتَ خَدِّكَ عِنْدَ النَّوْمِ وَقُلْ ثَلَاثًا:",
    "noteBeforeEs": "Al acostarte, pon la mano derecha bajo la mejilla y di tres veces:",
    "count": 3,
    "maxCount": 3,
    "noteBeforeFr": "En te couchant, place la main droite sous la joue et dis trois fois :",
    "noteBeforeEn": "When you lie down, place your right hand under your cheek and say three times:"
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    "latin": "Lā ilāha illal-lāhu waḥdahu lā sharīka lah, lahul-mulku walahul-ḥamdu wahuwa ʿalā kulli shayʾin qadīr, al-ḥamdu lillāh, wasubḥānal-lāh, walā ilāha illal-lāh, wal-lāhu akbar, walā ḥawla walā quwwata illā bil-lāh",
    "explanationEs": "«No hay más dios que Dios, único, sin asociado. Suyo es el reino y Suya la alabanza, y Él tiene poder sobre todas las cosas. Alabado sea Dios, glorificado sea Dios, no hay más dios que Dios, Dios es el más grande y no hay fuerza ni poder sino en Dios».",
    "note": "البخاري ١١٥٤",
    "noteEs": "Bujari 1154",
    "noteBefore": "لِمَنِ اسْتَيْقَظَ مِنَ اللَّيْلِ:",
    "noteBeforeEs": "Para quien se despierta de noche:",
    "noteAfter": "ثُمَّ يَدْعُو، فَيُسْتَجَابُ لَهُ بِإِذْنِ اللَّهِ.",
    "noteAfterEs": "Luego puede suplicar y se le responderá, si Dios quiere.",
    "noCounter": true,
    "noteBeforeFr": "Pour celui qui se réveille la nuit :",
    "noteBeforeEn": "For whoever wakes up during the night:",
    "noteAfterFr": "Ensuite il peut invoquer et il sera exaucé, si Dieu le veut.",
    "noteAfterEn": "Then he may supplicate and he will be answered, God willing."
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ عَيْنَيَّ تَسْهَرَانِ وَقَلْبِي مُتَعَلِّقٌ بِمَا يُقْلِقُهُ، فَأَنْزِلْ عَلَيَّ سَكِينَتَكَ وَأَلْقِ عَلَيَّ نُعَاسًا أَمَنَةً مِنْكَ، وَاصْرِفْ عَنْ فِكْرِي كُلَّ هَمٍّ وَظَنٍّ، وَاجْعَلْ نَوْمِي رَاحَةً لِجَسَدِي وَعَوْنًا لِي عَلَى طَاعَتِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Allāhumma inna ʿaynayya tasharāni waqalbī mutaʿalliqun bimā yuqliquh, fa-anzil ʿalayya sakīnataka wa-alqi ʿalayya nuʿāsan amanatan mink, waṣrif ʿan fikrī kulla hammin waẓann, wajʿal nawmī rāḥatan lijasadī waʿawnan lī ʿalā ṭāʿatik, wajʿal dhālika kullahu biraḥmatika yā arḥamar-rāḥimīn.",
    "explanationEs": "«¡Oh Dios! Mis ojos se desvelan y mi corazón está pendiente de lo que lo inquieta. Haz descender sobre mí Tu serenidad, envíame un sopor tranquilizador de Tu parte, aparta de mi mente toda preocupación y conjetura y haz de mi sueño un descanso para mi cuerpo y una ayuda para obedecerte; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا مَنْ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، أَنْتَ تَرَى سَهَرِي وَتَسْمَعُ أَنِينِي، فَاكْفِنِي مَا أَهَمَّنِي مِنْ أَمْرِ الدُّنْيَا وَالْآخِرَةِ، وَأُسْلِمُ لَكَ أَمْرِي فَلَا تَكِلْنِي لِغَيْرِكَ، وَارْزُقْنِي نَوْمًا هَنِيئًا يُجَدِّدُ قُوَّتِي وَيُصْلِحُ حَالِي.",
    "latin": "Yā man lā taʾkhudhuhu sinatun walā nawm, anta tarā saharī watasmaʿu anīnī, fakfinī mā ahammanī min amrid-dunyā wal-ākhirat, wa-uslimu laka amrī falā takilnī lighayrik, warzuqnī nawman hanīʾan yujaddidu quwwatī wayuṣliḥu ḥālī.",
    "explanationEs": "«Oh Tú, a quien no vence ni el sopor ni el sueño: Tú ves mi desvelo y oyes mi lamento. Líbrame de lo que me preocupa de esta vida y de la otra; te encomiendo mi asunto, no me dejes en manos de otro y concédeme un sueño placentero que renueve mis fuerzas y arregle mi estado».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أُسْلِمُ إِلَيْكَ كُلَّ مَا مَضَى مِنْ يَوْمِي، وَأُفَوِّضُ إِلَيْكَ كُلَّ مَا يَأْتِي فِي غَدِي، فَاغْفِرْ لِي زَلَّاتِي، وَأَذْهِبْ عَنِّي وَسَاوِسَ اللَّيْلِ وَأَفْكَارَهُ، وَاحْفَظْنِي بِحِفْظِكَ مِنْ كُلِّ شَيْطَانٍ وَكَابُوسٍ وَفَزَعٍ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Allāhumma innī uslimu ilayka kulla mā maḍā min yawmī, wa-ufawwiḍu ilayka kulla mā yaʾtī fī ghadī, faghfir lī zallātī, wa-adhhib ʿannī wasāwisal-layli wa-afkārah, waḥfaẓnī biḥifẓika min kulli shayṭānin wakābūsin wafazaʿ, wajʿal dhālika kullahu biraḥmatika yā arḥamar-rāḥimīn.",
    "explanationEs": "«¡Oh Dios! Te entrego todo lo que pasó de mi día y Te encomiendo todo lo que traiga mi mañana. Perdona mis tropiezos, aparta de mí los susurros y pensamientos de la noche y protégeme con Tu protección de todo demonio, pesadilla y sobresalto; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ لَيْلِي سَكَنًا وَنَوْمِي سُبَاتًا وَرَاحَةً، وَاجْعَلْ آخِرَ مَا أَقُولُهُ ذِكْرَكَ وَحَمْدَكَ، وَإِنْ قُمْتُ فِي جَوْفِ اللَّيْلِ فَاجْعَلْهُ قِيَامًا خَاشِعًا وَدُعَاءً مُجَابًا، ثُمَّ رُدَّ إِلَيَّ نُعَاسِي بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Allāhummajʿal laylī sakanan wanawmī subātan warāḥatā, wajʿal ākhira mā aqūluhu dhikraka waḥamdak, wa-in qumtu fī jawfil-layli fajʿalhu qiyāman khāshiʿan waduʿāʾan mujābā, thumma rudda ilayya nuʿāsī biraḥmatika yā arḥamar-rāḥimīn.",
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
    "text": "﴿وَقُل رَّبِّ أَعُوذُ بِكَ مِنۡ هَمَزَٰتِ ٱلشَّيَٰطِينِ ٩٧ وَأَعُوذُ بِكَ رَبِّ أَن يَحۡضُرُونِ ٩٨﴾",
    "latin": "❝Waqul rabbi aʿūdhu bika min hamazātish-shayāṭīni wa-aʿūdhu bika rabbi an yaḥḍurūn.❞",
    "explanationEs": "Di: “¡Señor mío! Me refugio en Ti de los susurros de los demonios, y me refugio en Ti, oh, Señor, de su presencia maligna”. (23:97-98) — Traducción de Isa García",
    "note": "المؤمنون ٩٧-٩٨",
    "noteEs": "Corán 23:97-98",
    "noCounter": true,
    "explanationEn": "And say: \"My Lord! I seek refuge with You from the whisperings (suggestions) of the Shayâtîn (devils). \"And I seek refuge with You, My Lord! lest they should come near me.\" (23:97-98) — Translation by Hilali-Khan",
    "explanationFr": "Et dis :  J’implore, Seigneur, Ta protection contre les tentations des démons, et me mets sous Ta protection, Seigneur, contre leurs infâmes suggestions ! (23:97-98) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ ١ مَلِكِ ٱلنَّاسِ ٢ إِلَٰهِ ٱلنَّاسِ ٣ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٤ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ ٥ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
    "latin": "❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās.❞",
    "explanationEs": "Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”. (114:1-6) — Traducción de Isa García",
    "note": "الناس ١-٦",
    "noteEs": "Corán 114:1-6",
    "noCounter": true,
    "explanationEn": "Say: \"I seek refuge with (Allâh) the Lord of mankind, \"The King of mankind - \"The Ilâh (God) of mankind, \"From the evil of the whisperer (devil who whispers evil in the hearts of men) who withdraws (from his whispering in one’s heart after one remembers Allâh). \"Who whispers in the breasts of mankind. \"Of jinn and men.\" (114:1-6) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  J’implore la protection du Seigneur des hommes, Maître des hommes, Dieu des hommes, contre le mal du démon qui se dérobe ou s’insinue chez l’homme, soufflant d’insidieuses pensées dans le cœur des hommes, qu’il soit du nombre des djinns ou du nombre des hommes. (114:1-6) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "الْحَمْدُ لِلَّهِ الَّذِي رَدَّ كَيْدَهُ إِلَى الْوَسْوَسَةِ",
    "latin": "Al-ḥamdu lillāhi alladhī radda kaydahu ilal-waswasat",
    "explanationEs": "«Alabado sea Dios, que ha devuelto la artimaña de Shaitán a un simple susurro».",
    "note": "أبو داود ٥١١٢ · صحيح",
    "noteEs": "Abu Dawud 5112 · auténtico",
    "noteAfter": "قَالَهُ النَّبِيُّ ﷺ لِمَنْ شَكَا الْوَسْوَسَةَ.",
    "noteAfterEs": "Se lo dijo el Profeta ﷺ a quien se quejó de susurros.",
    "noCounter": true,
    "noteAfterFr": "Le Prophète ﷺ l’a dit à celui qui se plaignait des insinuations.",
    "noteAfterEn": "The Prophet ﷺ said this to someone who complained of whispers."
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "آمَنْتُ بِاللَّهِ وَرُسُلِهِ",
    "latin": "Āmantu bil-lāhi warusulih",
    "explanationEs": "«Creo en Dios y en Sus mensajeros».",
    "note": "مسلم ١٣٤",
    "noteEs": "Muslim 134",
    "noteBefore": "إِذَا جَاءَتْكَ الْوَسْوَسَةُ، قُلْ ذَلِكَ وَاسْتَعِذْ بِاللَّهِ وَانْتَهِ.",
    "noteBeforeEs": "Cuando llegue el susurro, di esto, busca refugio en Dios y déjalo.",
    "noCounter": true,
    "noteBeforeFr": "Quand vient l’insinuation, dis ceci, cherche refuge auprès de Dieu et laisse-la.",
    "noteBeforeEn": "When the whisper comes, say this, seek refuge in God and let it go."
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    "latin": "Bismil-lāhi alladhī lā yaḍurru maʿasmihi shayʾun fil-arḍi walā fis-samāʾi wahuwas-samīʿul-ʿalīm",
    "explanationEs": "«En el nombre de Dios, con cuyo nombre nada daña en la tierra ni en el cielo; Él es el que todo lo oye, el que todo lo sabe».",
    "note": "أبو داود ٥٠٨٨ · صحيح",
    "noteEs": "Abu Dawud 5088 · auténtico",
    "noteBefore": "ثَلَاثَ مَرَّاتٍ صَبَاحًا وَمَسَاءً:",
    "noteBeforeEs": "Tres veces por la mañana y por la tarde:",
    "count": 3,
    "maxCount": 3,
    "noteBeforeFr": "Trois fois le matin et le soir :",
    "noteBeforeEn": "Three times in the morning and in the evening:"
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
    "latin": "Allāhumma innī aʿūdhu bika min hamazātish-shayāṭīni wawasāwisiṣ-ṣudūr, fa-aghliq dūnī abwābash-shakki wal-wahm, wamla qalbī īmānan wayaqīnā, wajʿalnī idhā khaṭara lī khāṭirus-sūʾi aʿraḍtu ʿanhu wastaʿadhtu bik.",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de los incitamientos de los demonios y de los susurros de los pechos. Cierra ante mí las puertas de la duda y la ilusión, llena mi corazón de fe y certeza y haz que, cuando me venga un mal pensamiento, me aparte de él y me refugie en Ti».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ ثَبِّتْ قَلْبِي عَلَى دِينِكَ، وَطَهِّرْ فِكْرِي مِنْ كُلِّ خَاطِرٍ يُؤْذِينِي، وَلَا تَجْعَلْ لِلشَّيْطَانِ عَلَيَّ سَبِيلًا، وَأَبْدِلْ خَوْفِي طُمَأْنِينَةً وَشَكِّي يَقِينًا، وَأَعِنِّي عَلَى أَنْ أَتْرُكَ مُجَادَلَةَ الْوَسْوَاسِ فَلَا أُطِيلَ النَّظَرَ فِيمَا يُلْقِيهِ.",
    "latin": "Rabbi thabbit qalbī ʿalā dīnik, waṭahhir fikrī min kulli khāṭirin yuʾdhīnī, walā tajʿal lil-shayṭāni ʿalayya sabīlā, wa-abdil khawfī ṭumaʾnīnatan washakkī yaqīnā, wa-aʿinnī ʿalā an atruka mujādalatal-waswāsi falā uṭīlan-naẓara fīmā yulqīh.",
    "explanationEs": "«Señor mío, afianza mi corazón en Tu religión, purifica mi mente de todo pensamiento que me dañe, no des a Shaitán camino alguno sobre mí, cambia mi miedo por calma y mi duda por certeza, y ayúdame a no discutir con el susurro ni a detenerme en lo que me arroja».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اشْرَحْ لِي صَدْرِي، وَاجْعَلْ طُمَأْنِينَتِي بِذِكْرِكَ، وَاعْصِمْنِي مِنْ كَيْدِ الشَّيْطَانِ وَمَكْرِهِ، وَارْزُقْنِي سَلَامَةَ الْقَلْبِ وَصِحَّةَ الْفَهْمِ وَحُسْنَ الظَّنِّ بِكَ، وَلَا تَجْعَلْ شَيْئًا مِنْ هَذِهِ الْخَوَاطِرِ حُجَّةً عَلَيَّ وَلَا سَبَبًا لِعَذَابِي.",
    "latin": "Allāhummashraḥ lī ṣadrī, wajʿal ṭumaʾnīnatī bidhikrik, waʿṣimnī min kaydish-shayṭāni wamakrih, warzuqnī salāmatal-qalbi waṣiḥḥatal-fahmi waḥusnaẓ-ẓanni bik, walā tajʿal shayʾan min hādhihil-khawāṭiri ḥujjatan ʿalayya walā sababan liʿadhābī.",
    "explanationEs": "«¡Oh Dios! Abre mi pecho, haz que mi calma esté en Tu recuerdo y presérvame de la artimaña y el engaño de Shaitán. Concédeme un corazón sano, buen entendimiento y buena opinión de Ti, y que ninguno de estos pensamientos sea una prueba contra mí ni causa de mi castigo».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّكَ تَعْلَمُ أَنَّ هَذِهِ الْأَفْكَارَ تُؤْلِمُنِي وَأَنَّنِي أَكْرَهُهَا، فَاجْعَلْ كَرَاهِيَتِي لَهَا صَرِيحَ الْإِيمَانِ، وَاكْفِنِي شَرَّهَا، وَأَرِحْ قَلْبِي مِنْهَا، وَأَعِنِّي عَلَى الِانْشِغَالِ بِمَا يَنْفَعُنِي مِنْ ذِكْرِكَ وَطَاعَتِكَ وَعَمَلِي.",
    "latin": "Allāhumma innaka taʿlamu anna hādhihil-afkāra tuʾlimunī wa-annanī akrahuhā, fajʿal karāhiyatī lahā ṣarīḥal-īmān, wakfinī sharrahā, wa-ariḥ qalbī minhā, wa-aʿinnī ʿalā linshighāli bimā yanfaʿunī min dhikrika waṭāʿatika waʿamalī.",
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
    "text": "﴿قُل لَّن يُصِيبَنَآ إِلَّا مَا كَتَبَ ٱللَّهُ لَنَا هُوَ مَوۡلَىٰنَاۚ وَعَلَى ٱللَّهِ فَلۡيَتَوَكَّلِ ٱلۡمُؤۡمِنُونَ ٥١﴾",
    "latin": "❝Qul lan yuṣībanā illā mā katabal-lāhu lanā huwa mawlānā waʿalal-lāhi falyatawakkalil-muʾminūn.❞",
    "explanationEs": "Diles [¡Oh, Mujámmad!]: “Solo nos sucede lo que Dios decretó para nosotros. Él es nuestro Guardián, y a Dios se encomiendan los creyentes”. (9:51) — Traducción de Isa García",
    "note": "التوبة ٥١",
    "noteEs": "Corán 9:51",
    "noCounter": true,
    "explanationEn": "Say: \"Nothing shall ever happen to us except what Allâh has ordained for us. He is our Maulâ (Lord, Helper and Protector).\" And in Allâh let the believers put their trust. (9:51) — Translation by Hilali-Khan",
    "explanationFr": "Dis-leur :  Rien ne nous arrivera qui n’ait été décrété par Allah. Il est notre Protecteur. C’est à Allah seul que doivent s’en remettre les croyants. (9:51) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِن يَمۡسَسۡكَ ٱللَّهُ بِضُرّٖ فَلَا كَاشِفَ لَهُۥٓ إِلَّا هُوَۖ وَإِن يُرِدۡكَ بِخَيۡرٖ فَلَا رَآدَّ لِفَضۡلِهِۦۚ يُصِيبُ بِهِۦ مَن يَشَآءُ مِنۡ عِبَادِهِۦۚ وَهُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ ١٠٧﴾",
    "latin": "❝Wa-in yamsaskal-lāhu biḍurrin falā kāshifa lahū illā huw wa-in yuridka bikhayrin falā rādda lifaḍlihī yuṣību bihī man yashāʾu min ʿibādihī wahuwal-ghafūrur-raḥīm.❞",
    "explanationEs": "Si Dios te azota con una desgracia, nadie excepto Él podrá librarte de ella. Y si te concede un bien, nadie podrá impedir que te alcance. Dios concede Su gracia a quien quiere de Sus siervos. Él es el Absolvedor, el Misericordioso. (10:107) — Traducción de Isa García",
    "note": "يونس ١٠٧",
    "noteEs": "Corán 10:107",
    "noCounter": true,
    "explanationEn": "And if Allâh touches you with harm, there is none who can remove it but He, and if He intends any good for you, there is none who can repel His Favour which He causes it to reach whomsoever of His slaves He wills. And He is the Oft-Forgiving, the Most Merciful. (10:107) — Translation by Hilali-Khan",
    "explanationFr": "Si Allah t’afflige d’un mal, nul autre que Lui ne saurait t’en délivrer et s’Il te veut quelque bien, nul ne saurait te priver de Ses faveurs qu’Il accorde à qui Il veut parmi Ses serviteurs, Lui le Très Clément, le Très Miséricordieux. (10:107) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ",
    "latin": "Allāhumma innī aʿūdhu bika minal-baraṣi wal-junūni wal-judhāmi wamin sayyiʾil-asqām",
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
    "latin": "Allāhumma innī aʿūdhu bika min zawāli niʿmatik, wataḥawwuli ʿāfiyatik, wafujāʾati niqmatik, wajamīʿi sakhaṭik",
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
    "latin": "Allāhumma innī asʾalukal-ʿafwa wal-ʿāfiyata fid-dunyā wal-ākhirat",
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
    "latin": "Allāhumma innī akhāful-maraḍa wa-antal-ḥāfiẓul-muʿāfī, faḥfaẓ lī ṣiḥḥatī waʿāfiyatī, walā turinī fī nafsī walā fīman uḥibbu makrūhā, wajʿal khawfī dāfiʿan lil-akhdhi bil-asbābi lā bāban lil-qalaqi wal-waswās.",
    "explanationEs": "«¡Oh Dios! Temo la enfermedad y Tú eres el Protector que da bienestar: guarda mi salud y mi bienestar, no me hagas ver nada desagradable en mí ni en quienes amo, y haz que mi miedo me empuje a tomar las medidas necesarias y no sea una puerta a la inquietud y al susurro».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنِّي أَتَوَكَّلُ عَلَيْكَ فِي صِحَّتِي وَأَهْلِي، فَاكْتُبْ لَنَا السَّلَامَةَ وَالْعَافِيَةَ، وَإِنْ قَدَّرْتَ ابْتِلَاءً فَأَلْهِمْنَا الصَّبْرَ وَالرِّضَا، وَاجْعَلْ قَلْبِي مُطْمَئِنًّا بِأَنَّ مَا كَتَبْتَهُ لِي هُوَ الْخَيْرُ، وَأَنَّ الْأَمْرَ كُلَّهُ بِيَدِكَ.",
    "latin": "Rabbi innī atawakkalu ʿalayka fī ṣiḥḥatī wa-ahlī, faktub lanas-salāmata wal-ʿāfiyat, wa-in qaddartabtilāʾan fa-alhimnaṣ-ṣabra war-riḍā, wajʿal qalbī muṭmaʾinnan bi-anna mā katabtahu lī huwal-khayr, wa-annal-amra kullahu biyadik.",
    "explanationEs": "«Señor mío, confío en Ti por mi salud y mi familia: escríbenos la salvación y el bienestar. Si decretas una prueba, inspíranos paciencia y conformidad, y haz que mi corazón se tranquilice sabiendo que lo que has escrito para mí es lo mejor y que todo el asunto está en Tu mano».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَذْهِبْ عَنِّي الْأَوْهَامَ الَّتِي تُخَوِّفُنِي مِنْ كُلِّ عَارِضٍ فِي جَسَدِي، وَاشْرَحْ صَدْرِي بِالتَّوَكُّلِ عَلَيْكَ، وَاجْعَلْنِي أَطْلُبُ الْعِلَاجَ إِنْ لَزِمَ بِلَا ذُعْرٍ، وَأُسَلِّمُ لَكَ بَعْدَ ذَلِكَ، فَأَنْتَ الْحَكِيمُ الْخَبِيرُ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Allāhumma adhhib ʿannil-awhāma allatī tukhawwifunī min kulli ʿāriḍin fī jasadī, washraḥ ṣadrī bit-tawakkuli ʿalayk, wajʿalnī aṭlubul-ʿilāja in lazima bilā dhuʿr, wa-usallimu laka baʿda dhālik, fa-antal-ḥakīmul-khabīr, wajʿal dhālika kullahu biraḥmatika yā arḥamar-rāḥimīn.",
    "explanationEs": "«¡Oh Dios! Aparta de mí las ilusiones que me asustan ante cada molestia de mi cuerpo, abre mi pecho a la confianza en Ti y haz que busque tratamiento, si hace falta, sin pánico, y que después me abandone a Ti: Tú eres el Sabio, el Bien Informado; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُسْنَ الْخَاتِمَةِ وَتَمَامَ الصِّحَّةِ، وَأَعُوذُ بِكَ مِنْ أَوْجَاعِ الْجَسَدِ وَأَسْقَامِهِ وَمِنْ قَلَقِ النَّفْسِ وَاضْطِرَابِهَا، وَاجْعَلْ عَافِيَتِي عَوْنًا لِي عَلَى طَاعَتِكَ، وَاجْعَلْ أَيَّامِي كُلَّهَا فِي حِفْظِكَ وَسَتْرِكَ.",
    "latin": "Allāhumma innī asʾaluka ḥusnal-khātimati watamāmaṣ-ṣiḥḥat, wa-aʿūdhu bika min awjāʿil-jasadi wa-asqāmihi wamin qalaqin-nafsi waḍṭirābihā, wajʿal ʿāfiyatī ʿawnan lī ʿalā ṭāʿatik, wajʿal ayyāmī kullahā fī ḥifẓika wasatrik.",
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
    "text": "﴿وَلَوۡلَآ إِذۡ دَخَلۡتَ جَنَّتَكَ قُلۡتَ مَا شَآءَ ٱللَّهُ لَا قُوَّةَ إِلَّا بِٱللَّهِۚ إِن تَرَنِ أَنَا۠ أَقَلَّ مِنكَ مَالٗا وَوَلَدٗا ٣٩﴾",
    "latin": "❝Walawlā idh dakhalta jannataka qulta mā shāʾal-lāhu lā quwwata illā bil-lāh in tarani ana aqalla minka mālan wawaladā.❞",
    "explanationEs": "Deberías haber dicho cuando ingresaste a tus viñedos: ‘Esto es lo que Dios ha querido, todo el poder proviene de Dios’. Ya ves que poseo menos riqueza e hijos que tú. (18:39) — Traducción de Isa García",
    "note": "الكهف ٣٩",
    "noteEs": "Corán 18:39",
    "noCounter": true,
    "explanationEn": "\"It was better for you to say, when you entered your garden: ‘That which Allâh wills (will come to pass)! There is no power but with Allâh!’ If you see me less than you in wealth, and children, (18:39) — Translation by Hilali-Khan",
    "explanationFr": "Si seulement, en entrant dans ton jardin, tu disais : “Telle est la volonté d’Allah, il n’est de force que par Allah”. Si tu me vois moins pourvu que toi en biens et en enfants, (18:39) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ ١ مِن شَرِّ مَا خَلَقَ ٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ٣ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ ٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾",
    "latin": "❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad.❞",
    "explanationEs": "Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”. (113:1-5) — Traducción de Isa García",
    "note": "الفلق ١-٥",
    "noteEs": "Corán 113:1-5",
    "noCounter": true,
    "explanationEn": "Say: \"I seek refuge with (Allâh), the Lord of the daybreak, \"From the evil of what He has created, \"And from the evil of the darkening (night) as it comes with its darkness; (or the moon as it sets or goes away), \"And from the evil of those who practise witchcraft when they blow in the knots, \"And from the evil of the envier when he envies.\" (113:1-5) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  J’implore la protection du Seigneur de l’aube, contre le mal qui se trouve dans ce qu’Il a créé, contre le mal de la nuit qui étend son obscurité, contre le charme maléfique de tous les sorciers, contre l’envieux qui donne libre cours à sa méchanceté. (113:1-5) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "الرُّقْيَةُ",
    "subtitleEs": "Ruqya, de la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ، مِنْ هَمْزِهِ وَنَفْخِهِ وَنَفْثِهِ\n\nتُقْرَأُ سَبْعَ مَرَّاتٍ:\n﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ١ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٢ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٣ مَٰلِكِ يَوۡمِ ٱلدِّينِ ٤ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٥ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ ٦ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾\n\nمَرَّةً وَاحِدَةً:\n﴿وَٱتَّبَعُواْ مَا تَتۡلُواْ ٱلشَّيَٰطِينُ عَلَىٰ مُلۡكِ سُلَيۡمَٰنَۖ وَمَا كَفَرَ سُلَيۡمَٰنُ وَلَٰكِنَّ ٱلشَّيَٰطِينَ كَفَرُواْ يُعَلِّمُونَ ٱلنَّاسَ ٱلسِّحۡرَ وَمَآ أُنزِلَ عَلَى ٱلۡمَلَكَيۡنِ بِبَابِلَ هَٰرُوتَ وَمَٰرُوتَۚ وَمَا يُعَلِّمَانِ مِنۡ أَحَدٍ حَتَّىٰ يَقُولَآ إِنَّمَا نَحۡنُ فِتۡنَةٞ فَلَا تَكۡفُرۡۖ فَيَتَعَلَّمُونَ مِنۡهُمَا مَا يُفَرِّقُونَ بِهِۦ بَيۡنَ ٱلۡمَرۡءِ وَزَوۡجِهِۦۚ وَمَا هُم بِضَآرِّينَ بِهِۦ مِنۡ أَحَدٍ إِلَّا بِإِذۡنِ ٱللَّهِۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمۡ وَلَا يَنفَعُهُمۡۚ وَلَقَدۡ عَلِمُواْ لَمَنِ ٱشۡتَرَىٰهُ مَا لَهُۥ فِي ٱلۡأٓخِرَةِ مِنۡ خَلَٰقٖۚ وَلَبِئۡسَ مَا شَرَوۡاْ بِهِۦٓ أَنفُسَهُمۡۚ لَوۡ كَانُواْ يَعۡلَمُونَ ١٠٢﴾\n\nمَرَّةً وَاحِدَةً:\n﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا يَـُٔودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ ٢٥٥﴾\n\nمَرَّةً وَاحِدَةً:\n﴿ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيۡهِ مِن رَّبِّهِۦ وَٱلۡمُؤۡمِنُونَۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيۡنَ أَحَدٖ مِّن رُّسُلِهِۦۚ وَقَالُواْ سَمِعۡنَا وَأَطَعۡنَاۖ غُفۡرَانَكَ رَبَّنَا وَإِلَيۡكَ ٱلۡمَصِيرُ ٢٨٥ لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾\n\nمَرَّةً وَاحِدَةً:\n﴿فَوَقَعَ ٱلۡحَقُّ وَبَطَلَ مَا كَانُواْ يَعۡمَلُونَ ١١٨ فَغُلِبُواْ هُنَالِكَ وَٱنقَلَبُواْ صَٰغِرِينَ ١١٩ وَأُلۡقِيَ ٱلسَّحَرَةُ سَٰجِدِينَ ١٢٠ قَالُوٓاْ ءَامَنَّا بِرَبِّ ٱلۡعَٰلَمِينَ ١٢١ رَبِّ مُوسَىٰ وَهَٰرُونَ ١٢٢﴾\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ١ ٱللَّهُ ٱلصَّمَدُ ٢ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ ٣ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ ٤﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ ١ مِن شَرِّ مَا خَلَقَ ٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ٣ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ ٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ٥﴾\n\nثَلَاثَ مَرَّاتٍ:\n﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ ١ مَلِكِ ٱلنَّاسِ ٢ إِلَٰهِ ٱلنَّاسِ ٣ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٤ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ ٥ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ٦﴾",
    "latin": "Aʿūdhu bil-lāhis-samīʿil-ʿalīmi minash-shayṭānir-rajīm, min hamzihi wanafkhihi wanafthih\n\nSe recita 7 veces:\n❝Bismil-lāhir-raḥmānir-raḥīmil-ḥamdu lillāhi rabbil-ʿālamīnar-raḥmānir-raḥīmi māliki yawmid-dīni iyyāka naʿbudu wa-iyyāka nastaʿīnuhdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn❞.\n\nUna vez:\n❝Wattabaʿū mā tatlush-shayāṭīnu ʿalā mulki sulaymān wamā kafara sulaymānu walākinnash-shayāṭīna kafarū yuʿallimūnan-nāsas-siḥra wamā unzila ʿalal-malakayni bibābila hārūta wamārūt wamā yuʿallimāni min aḥadin ḥattā yaqūlā innamā naḥnu fitnatun falā takfur fayataʿallamūna minhumā mā yufarriqūna bihī baynal-marʾi wazawjihī wamā hum biḍārrīna bihī min aḥadin illā bi-idhnil-lāh wayataʿallamūna mā yaḍurruhum walā yanfaʿuhum walaqad ʿalimū lamanishtarāhu mā lahū fil-ākhirati min khalāq walabiʾsa mā sharaw bihī anfusahum law kānū yaʿlamūn❞.\n\nUna vez:\n❝Allāhu lā ilāha illā huwal-ḥayyul-qayyūm lā taʾkhudhuhū sinatun walā nawm lahū mā fis-samāwāti wamā fil-arḍ man dhā alladhī yashfaʿu ʿindahū illā bi-idhnihī yaʿlamu mā bayna aydīhim wamā khalfahum walā yuḥīṭūna bishayʾin min ʿilmihī illā bimā shā wasiʿa kursiyyuhus-samāwāti wal-arḍ walā yaʾūduhū ḥifẓuhumā wahuwal-ʿaliyyul-ʿaẓīm❞.\n\nUna vez:\n❝Āmanar-rasūlu bimā unzila ilayhi min rabbihī wal-muʾminūn kullun āmana bil-lāhi wamalāʾikatihī wakutubihī warusulihī lā nufarriqu bayna aḥadin min rusulihī waqālū samiʿnā wa-aṭaʿnā ghufrānaka rabbanā wa-ilaykal-maṣīru lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn❞.\n\nUna vez:\n❝Fawaqaʿal-ḥaqqu wabaṭala mā kānū yaʿmalūna faghulibū hunālika wanqalabū ṣāghirīna wa-ulqiyas-saḥaratu sājidīna qālū āmannā birabbil-ʿālamīna rabbi mūsā wahārūn❞.\n3 veces:\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 veces:\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 veces:\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "explanationEs": "«Me refugio en Dios, el que todo lo oye y todo lo sabe, de Shaitán el apedreado: de sus incitaciones, su soplo y su susurro».\n\nSe recita 7 veces:\n«En el nombre de Dios, el Compasivo con toda la creación, el Misericordioso con los creyentes. Todas las alabanzas son para Dios, Señor de todo cuanto existe, el Compasivo, el Misericordioso. Soberano absoluto del Día del Juicio Final, solo a Ti te adoramos y solo de Ti imploramos ayuda. ¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron.»\n\nUna vez:\n«Pero sí seguían lo que recitaban los demonios durante el reinado de Salomón. Sepan que Salomón no cayó en la incredulidad, sino que fueron los demonios quienes enseñaron a la gente la hechicería y la magia que transmitieron los ángeles Harút y Marút en Babilonia. Ellos no le enseñaban a nadie sin antes advertirle: “Nosotros somos una prueba, no caigan en la incredulidad”. A pesar de la advertencia, aprendieron de ellos cómo separar a una persona de su pareja, aunque no podían perjudicar a nadie sin el permiso de Dios. Lo que aprendían los perjudicaba y no los beneficiaba. Pero los hijos de Israel sabían que quien practicara la hechicería no tendría éxito en la otra vida. ¡Qué mal vendieron sus almas! Si supieran.»\n\nUna vez:\n«¡Dios! No existe nada ni nadie con derecho a ser adorado excepto Él, el Viviente [Eterno], el Sustentador [y Gobernador de toda la creación]. No Lo afectan somnolencia ni sueño. Suyo es cuanto hay en los cielos y la Tierra. ¿Quién podrá interceder ante Él si no es con Su permiso? Conoce el pasado y el futuro [lo manifiesto y lo oculto] y nadie abarca de Su conocimiento salvo lo que Él quiere. El escabel de Su Trono abarca los cielos y la Tierra, y la custodia [y mantenimiento] de ambos no Lo agobia. Y Él es el Sublime, el Grandioso.»\n\nUna vez:\n«El Mensajero y sus seguidores creen en lo que le fue revelado por su Señor [al Mensajero]. Todos creen en Dios, en Sus ángeles, en Sus Libros y en Sus Mensajeros [diciendo:] “No hacemos diferencia entre ninguno de Sus Mensajeros”. Y dicen: “Oímos y obedecemos. Perdónanos Señor nuestro, que ante Ti retornaremos [para ser juzgados]”. Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”.»\n\nUna vez:\n«Entonces quedó en evidencia la verdad y la falsedad de lo que [los hechiceros] habían hecho. Y fueron vencidos [los hechiceros] quedando humillados. Pero los hechiceros se prosternaron. Dijeron: “Creemos en el Señor del universo, el Señor de Moisés y de Aarón”.»\n3 veces:\n«Di: “Él es Al-lah, Uno. Al-lah es el Absoluto. No engendró ni fue engendrado. Y no hay nada ni nadie que sea semejante a Él”.»\n\n3 veces:\n«Di: “Me refugio en el Señor del amanecer, de todo el mal que existe en lo que Él creó, del mal de la oscuridad de la noche cuando se extiende, del mal de las [hechiceras] sopladoras de nudos, y del mal del envidioso cuando envidia”.»\n\n3 veces:\n«Di: “Me refugio en el Señor de los seres humanos, en el Rey Soberano de los seres humanos, en el [único] Dios de los seres humanos, de la maldad del [demonio] susurrador que huye [cuando el nombre de Dios es mencionado], que susurra en los corazones de los seres humanos, y existe entre los yinn y entre los seres humanos”.»",
    "note": "البخاري ٥٧٣٦ و٥٠١٦",
    "noteEs": "Bujari 5736 y 5016",
    "noCounter": true,
    "noteBefore": "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ:",
    "noteBeforeEs": "Se juntan las palmas, se sopla suavemente en ellas y se recita:",
    "noteAfter": "ثُمَّ يَمْسَحُ بِهِمَا مَوْضِعَ الْأَلَمِ أَوْ مَا اسْتَطَاعَ مِنْ جَسَدِهِ",
    "noteAfterEs": "Luego se pasa las manos por la zona afectada o por cuanto alcance del cuerpo.",
    "noteBeforeFr": "On joint les paumes, on souffle doucement dedans et on récite :",
    "noteBeforeEn": "One joins the palms, blows gently into them and recites:",
    "noteAfterFr": "Ensuite on passe les mains sur la zone touchée ou sur tout ce que l’on peut atteindre du corps.",
    "noteAfterEn": "Then one passes the hands over the affected area or over as much of the body as one can reach.",
    "latinFr": "Aʿūdhu bil-lāhis-samīʿil-ʿalīmi minash-shayṭānir-rajīm, min hamzihi wanafkhihi wanafthih\n\nSe récite 7 fois :\n❝Bismil-lāhir-raḥmānir-raḥīmil-ḥamdu lillāhi rabbil-ʿālamīnar-raḥmānir-raḥīmi māliki yawmid-dīni iyyāka naʿbudu wa-iyyāka nastaʿīnuhdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn❞.\n\nUne fois :\n❝Wattabaʿū mā tatlush-shayāṭīnu ʿalā mulki sulaymān wamā kafara sulaymānu walākinnash-shayāṭīna kafarū yuʿallimūnan-nāsas-siḥra wamā unzila ʿalal-malakayni bibābila hārūta wamārūt wamā yuʿallimāni min aḥadin ḥattā yaqūlā innamā naḥnu fitnatun falā takfur fayataʿallamūna minhumā mā yufarriqūna bihī baynal-marʾi wazawjihī wamā hum biḍārrīna bihī min aḥadin illā bi-idhnil-lāh wayataʿallamūna mā yaḍurruhum walā yanfaʿuhum walaqad ʿalimū lamanishtarāhu mā lahū fil-ākhirati min khalāq walabiʾsa mā sharaw bihī anfusahum law kānū yaʿlamūn❞.\n\nUne fois :\n❝Allāhu lā ilāha illā huwal-ḥayyul-qayyūm lā taʾkhudhuhū sinatun walā nawm lahū mā fis-samāwāti wamā fil-arḍ man dhā alladhī yashfaʿu ʿindahū illā bi-idhnihī yaʿlamu mā bayna aydīhim wamā khalfahum walā yuḥīṭūna bishayʾin min ʿilmihī illā bimā shā wasiʿa kursiyyuhus-samāwāti wal-arḍ walā yaʾūduhū ḥifẓuhumā wahuwal-ʿaliyyul-ʿaẓīm❞.\n\nUne fois :\n❝Āmanar-rasūlu bimā unzila ilayhi min rabbihī wal-muʾminūn kullun āmana bil-lāhi wamalāʾikatihī wakutubihī warusulihī lā nufarriqu bayna aḥadin min rusulihī waqālū samiʿnā wa-aṭaʿnā ghufrānaka rabbanā wa-ilaykal-maṣīru lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn❞.\n\nUne fois :\n❝Fawaqaʿal-ḥaqqu wabaṭala mā kānū yaʿmalūna faghulibū hunālika wanqalabū ṣāghirīna wa-ulqiyas-saḥaratu sājidīna qālū āmannā birabbil-ʿālamīna rabbi mūsā wahārūn❞.\n3 fois :\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 fois :\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 fois :\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "latinEn": "Aʿūdhu bil-lāhis-samīʿil-ʿalīmi minash-shayṭānir-rajīm, min hamzihi wanafkhihi wanafthih\n\nRecited 7 times:\n❝Bismil-lāhir-raḥmānir-raḥīmil-ḥamdu lillāhi rabbil-ʿālamīnar-raḥmānir-raḥīmi māliki yawmid-dīni iyyāka naʿbudu wa-iyyāka nastaʿīnuhdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn❞.\n\nOnce:\n❝Wattabaʿū mā tatlush-shayāṭīnu ʿalā mulki sulaymān wamā kafara sulaymānu walākinnash-shayāṭīna kafarū yuʿallimūnan-nāsas-siḥra wamā unzila ʿalal-malakayni bibābila hārūta wamārūt wamā yuʿallimāni min aḥadin ḥattā yaqūlā innamā naḥnu fitnatun falā takfur fayataʿallamūna minhumā mā yufarriqūna bihī baynal-marʾi wazawjihī wamā hum biḍārrīna bihī min aḥadin illā bi-idhnil-lāh wayataʿallamūna mā yaḍurruhum walā yanfaʿuhum walaqad ʿalimū lamanishtarāhu mā lahū fil-ākhirati min khalāq walabiʾsa mā sharaw bihī anfusahum law kānū yaʿlamūn❞.\n\nOnce:\n❝Allāhu lā ilāha illā huwal-ḥayyul-qayyūm lā taʾkhudhuhū sinatun walā nawm lahū mā fis-samāwāti wamā fil-arḍ man dhā alladhī yashfaʿu ʿindahū illā bi-idhnihī yaʿlamu mā bayna aydīhim wamā khalfahum walā yuḥīṭūna bishayʾin min ʿilmihī illā bimā shā wasiʿa kursiyyuhus-samāwāti wal-arḍ walā yaʾūduhū ḥifẓuhumā wahuwal-ʿaliyyul-ʿaẓīm❞.\n\nOnce:\n❝Āmanar-rasūlu bimā unzila ilayhi min rabbihī wal-muʾminūn kullun āmana bil-lāhi wamalāʾikatihī wakutubihī warusulihī lā nufarriqu bayna aḥadin min rusulihī waqālū samiʿnā wa-aṭaʿnā ghufrānaka rabbanā wa-ilaykal-maṣīru lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn❞.\n\nOnce:\n❝Fawaqaʿal-ḥaqqu wabaṭala mā kānū yaʿmalūna faghulibū hunālika wanqalabū ṣāghirīna wa-ulqiyas-saḥaratu sājidīna qālū āmannā birabbil-ʿālamīna rabbi mūsā wahārūn❞.\n3 times:\n❝Qul huwal-lāhu aḥadunil-lāhuṣ-ṣamadu lam yalid walam yūlad walam yakun lahū kufuwan aḥad❞.\n\n3 times:\n❝Qul aʿūdhu birabbil-falaqi min sharri mā khalaqa wamin sharri ghāsiqin idhā waqaba wamin sharrin-naffāthāti fil-ʿuqadi wamin sharri ḥāsidin idhā ḥasad❞.\n\n3 times:\n❝Qul aʿūdhu birabbin-nāsi malikin-nāsi ilāhin-nāsi min sharril-waswāsil-khannāsi alladhī yuwaswisu fī ṣudūrin-nāsi minal-jinnati wan-nās❞.",
    "explanationFr": "« Je cherche refuge auprès de Dieu, l’Audient, l’Omniscient, contre Satan le lapidé : contre ses insinuations, son souffle et son crachement. »\n\nSe récite 7 fois :\nAu nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur de la Création, le Tout Miséricordieux, le Très Miséricordieux, Maître souverain du Jour de la rétribution. C’est Toi seul que nous adorons et de Toi seul que nous implorons aide. Guide-nous dans le droit chemin, chemin de ceux que Tu as comblés de Tes grâces, non celui des réprouvés, ni celui des égarés.\n\nUne fois :\nIls préfèrent suivre les allégations des démons sur le règne de Salomon, qui pourtant n’a pas renié la foi, contrairement aux démons qui enseignent aux hommes la sorcellerie, et ce qui a été révélé aux deux anges Hârout et Mârout à Babel. Mais ceux-ci n’initiaient personne à la sorcellerie avant de le mettre en garde ainsi : « Nous n’agissons que pour tenter les hommes, prends donc garde de renier la foi en apprenant la sorcellerie ! » Auprès de ces deux anges, les initiés apprenaient comment séparer l’homme de sa femme. Mais leur magie ne saurait nuire aux hommes que par la volonté d’Allah. Ce qu’ils apprennent ainsi ne leur est d’aucune utilité, leur portant seulement préjudice. Ils savent d’ailleurs pertinemment que celui qui choisit la sorcellerie sera privé de toute félicité dans l’au-delà. Bien mauvais choix que celui de ces hommes qui ont ainsi vendu leurs âmes à vil prix. Si seulement ils en étaient conscients !\n\nUne fois :\nAllah ! Il n’est de divinité digne d’être adorée que Lui, le Dieu Vivant et Eternel. Il n’est gagné ni par le sommeil, ni même par la somnolence. Tout ce qui se trouve dans les cieux et sur la terre Lui appartient. Qui donc pourrait intercéder auprès de Lui sans Sa permission ? Il connaît leur avenir comme leur passé, tandis que les hommes n’embrassent de Sa science et de Ses mystères que ce qu’Il veut bien leur dévoiler. Son Koursi embrasse les cieux et la terre dont Il assure la pérennité sans aucune difficulté. Il est le Très Haut, le Très Glorieux.\n\nUne fois :\nLe Messager a cru en ce qui lui a été révélé de la part de son Seigneur, de même que les croyants, tous ont cru en Allah, en Ses anges, Ses Ecritures et Ses Messagers, affirmant : « Nous ne faisons aucune différence entre Ses Messagers. » Disant encore : « Nous avons entendu Tes paroles et nous obéissons à Tes ordres. Nous implorons, Seigneur, Ton pardon. C’est à Toi que nous retournerons. » Allah n’impose à une âme que ce qu’elle peut supporter. Elle sera récompensée pour ses bonnes œuvres, châtiée pour ses péchés. « Seigneur ! Ne nous tiens pas rigueur de nos oublis ou de nos erreurs ! Ne nous accable pas, Seigneur, d’un fardeau semblable à celui imposé aux nations qui nous ont précédés. Ne nous impose pas, Seigneur, ce que nous ne pouvons supporter. Veuille effacer nos fautes, pardonner nos péchés et nous faire miséricorde. Tu es notre Maître et Protecteur, accorde-nous donc la victoire sur les mécréants. »\n\nUne fois :\nLa vérité éclata et leurs manœuvres furent démasquées. Ils se retirèrent donc, vaincus et humiliés. Se jetant face contre terre, les magiciens s’exclamèrent : « Nous croyons maintenant au Seigneur de la Création, Seigneur de Moïse et Aaron. »\n3 fois :\nDis : « Allah est la seule et unique divinité. Allah est le Maître dont nul ne peut se passer. Il n’a pas engendré, ni été Lui-même engendré. Et nul dans Sa création n’est à même de L’égaler. »\n\n3 fois :\nDis : « J’implore la protection du Seigneur de l’aube, contre le mal qui se trouve dans ce qu’Il a créé, contre le mal de la nuit qui étend son obscurité, contre le charme maléfique de tous les sorciers, contre l’envieux qui donne libre cours à sa méchanceté. »\n\n3 fois :\nDis : « J’implore la protection du Seigneur des hommes, Maître des hommes, Dieu des hommes, contre le mal du démon qui se dérobe ou s’insinue chez l’homme, soufflant d’insidieuses pensées dans le cœur des hommes, qu’il soit du nombre des djinns ou du nombre des hommes. »",
    "explanationEn": "“I seek refuge in God, the All-Hearing, the All-Knowing, from Satan the accursed: from his insinuations, his blowing and his spitting.”\n\nRecited 7 times:\nIn the Name of Allâh, the Most Gracious, the Most Merciful All the praises and thanks be to Allâh, the Lord of the ‘Âlamîn (mankind, jinn and all that exists). The Most Gracious, the Most Merciful. The Only Owner (and the Only Ruling Judge) of the Day of Recompense (i.e. the Day of Resurrection) You (Alone) we worship, and You (Alone) we ask for help (for each and everything). Guide us to the Straight Way. The Way of those on whom You have bestowed Your Grace, not (the way) of those who earned Your Anger (i.e. those who knew the Truth, but did not follow it) nor of those who went astray (i.e. those who did not follow the Truth out of ignorance and error).,\n\nOnce:\nThey followed what the Shayâtîn (devils) gave out (falsely of the magic) in the lifetime of Sulaimân (Solomon). Sulaimân did not disbelieve, but the Shayâtîn (devils) disbelieved, teaching men magic and such things that came down at Babylon to the two angels, Hârût and Mârût, but neither of these two (angels) taught anyone (such things) till they had said, \"We are only for trial, so disbelieve not (by learning this magic from us).\" And from these (angels) people learn that by which they cause separation between man and his wife, but they could not thus harm anyone except by Allâh’s Leave. And they learn that which harms them and profits them not. And indeed they knew that the buyers of it (magic) would have no share in the Hereafter. And how bad indeed was that for which they sold their ownselves, if they but knew.\n\nOnce:\nAllâh! Lâ ilâha illa Huwa (none has the right to be worshipped but He), Al-Hayyul-Qayyum (the Ever Living, the One Who sustains and protects all that exists). Neither slumber nor sleep overtakes Him. To Him belongs whatever is in the heavens and whatever is on the earth. Who is he that can intercede with Him except with His Permission? He knows what happens to them (His creatures) in this world, and what will happen to them in the Hereafter. And they will never compass anything of His Knowledge except that which He wills. His Kursî extends over the heavens and the earth, and He feels no fatigue in guarding and preserving them. And He is the Most High, the Most Great. [This Verse 2:255 is called Ayat-ul-Kursî ]\n\nOnce:\nThe Messenger (Muhammad صلى الله عليه وسلم) believes in what has been sent down to him from his Lord, and (so do) the believers. Each one believes in Allâh, His Angels, His Books, and His Messengers. (They say), \"We make no distinction between one another of His Messengers\" - and they say, \"We hear, and we obey. (We seek) Your Forgiveness, our Lord, and to You is the return (of all).\" Allâh burdens not a person beyond his scope. He gets reward for that (good) which he has earned, and he is punished for that (evil) which he has earned. \"Our Lord! Punish us not if we forget or fall into error, our Lord! Lay not on us a burden like that which You did lay on those before us (Jews and Christians); our Lord! Put not on us a burden greater than we have strength to bear. Pardon us and grant us Forgiveness. Have mercy on us. You are our Maulâ (Patron, Supporter and Protector, etc.) and give us victory over the disbelieving people.\"\n\nOnce:\nThus truth was confirmed, and all that they did was made of no effect. So they were defeated there and returned disgraced. And the sorcerers fell down prostrate. They said: \"We believe in the Lord of the ‘Âlamîn (mankind, jinn and all that exists). \"The Lord of Mûsâ (Moses) and Hârûn (Aaron).\"\n3 times:\nSay (O Muhammad صلى الله عليه وسلم): \"He is Allâh, (the) One. \"Allâh-us-Samad (السيد الذي يصمد إليه في الحاجات) [Allâh the Self-Sufficient Master, Whom all creatures need, (He neither eats nor drinks)]. \"He begets not, nor was He begotten. \"And there is none co-equal or comparable unto Him.\"\n\n3 times:\nSay: \"I seek refuge with (Allâh), the Lord of the daybreak, \"From the evil of what He has created, \"And from the evil of the darkening (night) as it comes with its darkness; (or the moon as it sets or goes away), \"And from the evil of those who practise witchcraft when they blow in the knots, \"And from the evil of the envier when he envies.\"\n\n3 times:\nSay: \"I seek refuge with (Allâh) the Lord of mankind, \"The King of mankind - \"The Ilâh (God) of mankind, \"From the evil of the whisperer (devil who whispers evil in the hearts of men) who withdraws (from his whispering in one’s heart after one remembers Allâh). \"Who whispers in the breasts of mankind. \"Of jinn and men.\""
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    "latin": "Aʿūdhu bikalimātil-lāhit-tāmmāti min sharri mā khalaq",
    "explanationEs": "«Me refugio en las palabras perfectas de Dios del mal de lo que ha creado».",
    "note": "مسلم ٢٧٠٨",
    "noteEs": "Muslim 2708",
    "noteBefore": "ثَلَاثَ مَرَّاتٍ عِنْدَ الْمَسَاءِ:",
    "noteBeforeEs": "Tres veces al atardecer:",
    "count": 3,
    "maxCount": 3,
    "noteBeforeFr": "Trois fois au crépuscule du soir :",
    "noteBeforeEn": "Three times in the evening:"
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
    "latin": "Bismil-lāhi arqīk, min kulli shayʾin yuʾdhīk, min sharri kulli nafsin aw ʿayni ḥāsid, Allāhu yashfīk, bismil-lāhi arqīk",
    "explanationEs": "«En el nombre de Dios te recito la ruqya, contra todo lo que te dañe, contra el mal de toda alma y de todo ojo envidioso. Que Dios te sane. En el nombre de Dios te recito la ruqya».",
    "note": "مسلم ٢١٨٦",
    "noteEs": "Muslim 2186",
    "noteAfter": "رُقْيَةُ جِبْرِيلَ لِلنَّبِيِّ ﷺ.",
    "noteAfterEs": "La ruqya de Yibril al Profeta ﷺ.",
    "noCounter": true,
    "noteAfterFr": "La roqya de Jibril pour le Prophète ﷺ.",
    "noteAfterEn": "Jibril’s ruqya for the Prophet ﷺ."
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    "latin": "Aʿūdhu bikalimātil-lāhit-tāmmat, min kulli shayṭānin wahāmmat, wamin kulli ʿaynin lāmmat",
    "explanationEs": "«Me refugio en las palabras perfectas de Dios, contra todo demonio, todo animal dañino y todo mal de ojo».",
    "noteEs": "Bujari 3371",
    "noteAfterEs": "El Profeta ﷺ protegía con ella a Hasan y Husain diciendo «Uidhukuma…»; para uno mismo se dice «Audhu…».",
    "noCounter": true,
    "note": "البخاري ٣٣٧١",
    "noteAfter": "كَانَ النَّبِيُّ ﷺ يُعَوِّذُ بِهَا الْحَسَنَ وَالْحُسَيْنَ: «أُعِيذُكُمَا…»، وَيَقُولُهَا الْمَرْءُ لِنَفْسِهِ: «أَعُوذُ…».",
    "noteAfterFr": "Le Prophète ﷺ en protégeait Hasan et Husayn en disant « U‘îdhukumâ… » ; pour soi-même on dit « A‘ûdhu… ».",
    "noteAfterEn": "The Prophet ﷺ would protect Hasan and Husayn with it, saying “U‘īdhukumā…”; for oneself one says “A‘ūdhu…”."
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ احْفَظْنِي وَأَهْلِي وَمَالِي وَوَلَدِي مِنْ كُلِّ عَيْنٍ لَامَّةٍ وَنَفْسٍ حَاسِدَةٍ، وَبَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَاكْفِنَا شَرَّ مَنْ يَحْسُدُ، وَاجْعَلْنَا فِي كَنَفِكَ وَرِعَايَتِكَ لَا يَصِلُ إِلَيْنَا مَكْرُوهٌ إِلَّا بِإِذْنِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Allāhummaḥfaẓnī wa-ahlī wamālī wawaladī min kulli ʿaynin lāmmatin wanafsin ḥāsidat, wabārik lanā fīmā razaqtanā, wakfinā sharra man yaḥsud, wajʿalnā fī kanafika wariʿāyatika lā yaṣilu ilaynā makrūhun illā bi-idhnik, wajʿal dhālika kullahu biraḥmatika yā arḥamar-rāḥimīn.",
    "explanationEs": "«¡Oh Dios! Protégeme a mí, a mi familia, mis bienes y mis hijos de todo mal de ojo y de toda alma envidiosa; bendícenos en lo que nos has dado, líbranos del mal del envidioso y ponnos bajo Tu amparo y cuidado, de modo que nada desagradable nos alcance sino con Tu permiso; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنْ أَصَابَتْنِي عَيْنٌ أَوْ حَسَدٌ فَاشْفِنِي مِنْهُ شِفَاءً عَاجِلًا، وَارْدُدْ عَنِّي أَثَرَهُ، وَأَبْدِلْنِي بِهِ خَيْرًا، وَطَهِّرْ قَلْبِي مِنَ الْحَسَدِ وَالْغِلِّ تُجَاهَ إِخْوَانِي، وَاجْعَلْنِي مِمَّنْ إِذَا رَأَى مَا يُعْجِبُهُ بَارَكَ وَلَمْ يَحْسُدْ.",
    "latin": "Rabbi in aṣābatnī ʿaynun aw ḥasadun fashfinī minhu shifāʾan ʿājilā, wardud ʿannī atharah, wa-abdilnī bihi khayrā, waṭahhir qalbī minal-ḥasadi wal-ghilli tujāha ikhwānī, wajʿalnī mimman idhā raʾā mā yuʿjibuhu bāraka walam yaḥsud.",
    "explanationEs": "«Señor mío, si me alcanzó mal de ojo o envidia, cúrame pronto de ello, aparta su efecto y cámbialo por un bien; purifica mi corazón de envidia y rencor hacia mis hermanos y hazme de quienes, al ver algo que les gusta, piden la bendición y no envidian».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تَجْعَلَ نِعَمَكَ عَلَيَّ مَحْفُوظَةً بِحِفْظِكَ، وَأَنْ تُلْهِمَنِي الْقَوْلَ بِمَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ عِنْدَ كُلِّ نِعْمَةٍ، وَتَصْرِفَ عَنِّي أَعْيُنَ الْحَاسِدِينَ، وَتَسْتُرَنِي بِسِتْرِكَ الْجَمِيلِ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Allāhumma innī asʾaluka an tajʿala niʿamaka ʿalayya maḥfūẓatan biḥifẓik, wa-an tulhimanil-qawla bimā shāʾal-lāhu lā quwwata illā bil-lāhi ʿinda kulli niʿmat, wataṣrifa ʿannī aʿyunal-ḥāsidīn, watasturanī bisitrikal-jamīl, wajʿal dhālika kullahu biraḥmatika yā arḥamar-rāḥimīn.",
    "explanationEs": "«¡Oh Dios! Te pido que mantengas Tus bendiciones sobre mí bajo Tu protección, que me inspires decir “Ma sha Allah, la qüwwata illa bil·lah” ante cada bendición, que apartes de mí los ojos de los envidiosos y que me cubras con Tu hermoso velo; y que todo ello sea por Tu misericordia, oh el más Misericordioso de los misericordiosos».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ أَعُوذُ بِكَ مِنْ شَرِّ مَا خَلَقْتَ وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ، وَأَسْأَلُكَ أَنْ تَكُونَ فِي حِفْظِكَ وَأَمَانِكَ نَفْسِي وَأَهْلِي وَبَيْتِي، وَأَنْ تُبْطِلَ كَيْدَ مَنْ كَادَ لِي، وَتَرُدَّ كَيْدَهُ فِي نَحْرِهِ، وَتُعَافِيَنِي مِنْهُ بِقُدْرَتِكَ، وَاجْعَلْ ذَلِكَ كُلَّهُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ.",
    "latin": "Rabbi aʿūdhu bika min sharri mā khalaqta wamin sharri kulli dhī sharr, wa-asʾaluka an takūna fī ḥifẓika wa-amānika nafsī wa-ahlī wabaytī, wa-an tubṭila kayda man kāda lī, watarudda kaydahu fī naḥrih, watuʿāfiyanī minhu biqudratik, wajʿal dhālika kullahu biraḥmatika yā arḥamar-rāḥimīn.",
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
    "text": "﴿قَالَ إِنَّمَآ أَشۡكُواْ بَثِّي وَحُزۡنِيٓ إِلَى ٱللَّهِ وَأَعۡلَمُ مِنَ ٱللَّهِ مَا لَا تَعۡلَمُونَ ٨٦﴾",
    "latin": "❝Qāla innamā ashkū baththī waḥuznī ilal-lāhi wa-aʿlamu minal-lāhi mā lā taʿlamūn.❞",
    "explanationEs": "Dijo [Jacob]: “Solo me quejo a Dios en mi lamento y mi dolor, y sé de Dios lo que ustedes no saben. (12:86) — Traducción de Isa García",
    "note": "يوسف ٨٦",
    "noteEs": "Corán 12:86",
    "noCounter": true,
    "explanationEn": "He said: \"I only complain of my grief and sorrow to Allâh, and I know from Allâh that which you know not. (12:86) — Translation by Hilali-Khan",
    "explanationFr": "Il répondit :  Je crie ma détresse et ma tristesse à Allah seul qui m’a révélé des choses que vous ignorez. (12:86) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلَا تَهِنُواْ وَلَا تَحۡزَنُواْ وَأَنتُمُ ٱلۡأَعۡلَوۡنَ إِن كُنتُم مُّؤۡمِنِينَ ١٣٩﴾",
    "latin": "❝Walā tahinū walā taḥzanū wa-antumul-aʿlawna in kuntum muʾminīn.❞",
    "explanationEs": "No se desanimen ni entristezcan, porque los que obtendrán el éxito finalmente serán los creyentes. (3:139) — Traducción de Isa García",
    "note": "آل عمران ١٣٩",
    "noteEs": "Corán 3:139",
    "noCounter": true,
    "explanationEn": "So do not become weak (against your enemy), nor be sad, and you will be superior (in victory) if you are indeed (true) believers. (3:139) — Translation by Hilali-Khan",
    "explanationFr": "Ne fléchissez pas et ne vous affligez pas, car la victoire finale vous est acquise si vous restez attachés à la foi. (3:139) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de la preocupación y la tristeza, de la incapacidad y la pereza, de la avaricia y la cobardía, del peso de las deudas y del dominio de los hombres».",
    "noteEs": "Bujari 6369",
    "noCounter": true,
    "latin": "Allāhumma innī aʿūdhu bika mina l-hammi wa l-ḥazan, wa l-ʿajzi wa l-kasal, wa l-bukhli wa l-jubn, wa ḍalaʿi d-dayn, wa ghalabati r-rijāl.",
    "note": "البخاري ٦٣٦٩"
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ الْعَظِيمَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.\n",
    "explanationEs": "¡Oh, Allah! Ciertamente, soy Tu siervo, hijo de Tu siervo y de Tu sierva. Mi frente está en Tu mano; Tu decreto se cumple sobre mí y Tu juicio sobre mí es justo. Te suplico por cada uno de los nombres que Te pertenecen, con los que Te has nombrado a Ti mismo, que has revelado en Tu Libro, que has enseñado a alguna de Tus criaturas o que has reservado en el conocimiento de lo oculto que solo Tú posees, que hagas del Noble Corán la primavera de mi corazón, la luz de mi pecho, el alivio de mi tristeza y la desaparición de mis preocupaciones.\n",
    "latin": "Allāhumma innī ʿabduka, ibnu ʿabdika, ibnu amatika. Nāṣiyatī biyadika, māḍin fiyya ḥukmuka, ʿadlun fiyya qaḍāʾuka. Asʾaluka bikulli ismin huwa laka, sammayta bihi nafsaka, aw anzaltahu fī kitābika, aw ʿallamtahu aḥadan min khalqika, aw istaʾtharta bihi fī ʿilmi al-ghaybi ʿindaka, an tajʿala al-Qurʾāna al-ʿaẓīma rabīʿa qalbī, wa nūra ṣadrī, wa jalāʾa ḥuznī, wa dhahāba hammī.\n",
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
    "text": "﴿فَإِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا ٥ إِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرٗا ٦﴾",
    "latin": "❝Fa-inna maʿal-ʿusri yusran inna maʿal-ʿusri yusrā.❞",
    "explanationEs": "Con toda dificultad viene una facilidad. Realmente, con toda dificultad viene una facilidad. (94:5-6) — Traducción de Isa García",
    "note": "الشرح ٥-٦",
    "noteEs": "Corán 94:5-6",
    "noCounter": true,
    "explanationEn": "Verily, along with every hardship is relief, Verily, along with every hardship is relief (i.e. there is one hardship with two reliefs, so one hardship cannot overcome two reliefs). (94:5-6) — Translation by Hilali-Khan",
    "explanationFr": "Sache qu’il n’est d’épreuve qui ne soit suivie d’une délivrance. Oui, il n’est pas d’épreuve qui ne soit suivie d’une délivrance. (94:5-6) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿ذَٰلِكُمۡ يُوعَظُ بِهِۦ مَن كَانَ يُؤۡمِنُ بِٱللَّهِ وَٱلۡيَوۡمِ ٱلۡأٓخِرِۚ وَمَن يَتَّقِ ٱللَّهَ يَجۡعَل لَّهُۥ مَخۡرَجٗا وَيَرۡزُقۡهُ مِنۡ حَيۡثُ لَا يَحۡتَسِبُۚ وَمَن يَتَوَكَّلۡ عَلَى ٱللَّهِ فَهُوَ حَسۡبُهُۥٓۚ إِنَّ ٱللَّهَ بَٰلِغُ أَمۡرِهِۦۚ قَدۡ جَعَلَ ٱللَّهُ لِكُلِّ شَيۡءٖ قَدۡرٗا ٣﴾",
    "latin": "❝Dhālikum yūʿaẓu bihī man kāna yuʾminu bil-lāhi wal-yawmil-ʾākhiri waman yattaqil-lāha yajʿal lahū makhrajan wayarzuqhu min ḥaythu lā yaḥtasibu waman yatawakkal ʿalal-lāhi fahuwa ḥasbuhū innal-lāha balighu amrihī qad jaʿalal-lāhu likulli shāʾin qadrā.❞",
    "explanationEs": "Con esto se exhorta a quien cree en Dios y en el Día del Juicio. A quien tenga temor de Dios, Él le dará una solución, y le dará sustento de donde no lo esperaba. Quien deposite su confianza en Dios, sepa que Él le será suficiente. Dios hará que el designio se cumpla, y ha establecido para cada cosa un término y una medida. (65:2-3)",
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
    "text": "﴿ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدۡ جَمَعُواْ لَكُمۡ فَٱخۡشَوۡهُمۡ فَزَادَهُمۡ إِيمَٰنٗا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ ١٧٣﴾",
    "latin": "❝Alladhīna qāla lahumun-nāsu innan-nāsa qad jamaʿū lakum fakhshawhum fazādahum īmānan waqālū ḥasbunal-lāhu waniʿmal-wakīl.❞",
    "explanationEs": "A ellos les fue dicho: “Los enemigos se han agrupado contra ustedes, no podrán con ellos”. Pero esto solo les aumentó la fe y dijeron: “Dios es suficiente para nosotros, porque Él es el mejor protector”, (3:173) — Traducción de Isa García",
    "note": "آل عمران ١٧٣",
    "noteEs": "Corán 3:173",
    "noCounter": true,
    "explanationEn": "Those (i.e. believers) unto whom the people (hypocrites) said, \"Verily, the people (pagans) have gathered against you (a great army), therefore, fear them.\" But it (only) increased them in Faith, and they said: \"Allâh (Alone) is Sufficient for us, and He is the Best Disposer of affairs (for us).\" (3:173) — Translation by Hilali-Khan",
    "explanationFr": "Ceux qui, lorsqu’il leur fut dit :  Prenez garde ! Vos ennemis ont rassemblé leurs forces contre vous , n’en furent que plus raffermis dans leur foi, affirmant :  Allah, notre plus sûr appui, nous suffit. (3:173) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِنَّ ٱلَّذِينَ قَالُواْ رَبُّنَا ٱللَّهُ ثُمَّ ٱسۡتَقَٰمُواْ تَتَنَزَّلُ عَلَيۡهِمُ ٱلۡمَلَٰٓئِكَةُ أَلَّا تَخَافُواْ وَلَا تَحۡزَنُواْ وَأَبۡشِرُواْ بِٱلۡجَنَّةِ ٱلَّتِي كُنتُمۡ تُوعَدُونَ ٣٠﴾",
    "latin": "❝Inna alladhīna qālū rabbunal-lāhu thummastaqāmū tatanazzalu ʿalayhimul-malāʾikatu allā takhāfū walā taḥzanū wa-abshirū bil-jannati allatī kuntum tūʿadūn.❞",
    "explanationEs": "Quienes digan: “Nuestro Señor es Dios” y obren correctamente, los ángeles descenderán sobre ellos [y les dirán:] “No teman ni estén tristes. Bienaventurados sean porque tendrán el Paraíso que les fue prometido. (41:30) — Traducción de Isa García",
    "note": "فصلت ٣٠",
    "noteEs": "Corán 41:30",
    "noCounter": true,
    "explanationEn": "Verily, those who say: \"Our Lord is Allâh (Alone),\" and then they stand firm, on them the angels will descend (at the time of their death) (saying): \"Fear not, nor grieve! But receive the glad tidings of Paradise which you have been promised! (41:30) — Translation by Hilali-Khan",
    "explanationFr": "Ceux qui disent :  Notre Seigneur est Allah  et suivent le droit chemin, s’entendent dire par les anges qui descendent sur eux :  Soyez sans crainte ! Ne vous affligez pas ! Réjouissez-vous, au contraire, de l’heureuse annonce du Paradis qui vous était promis. (41:30) — Traduction de Rashid Maash"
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
    "text": "﴿إِلَّا تَنصُرُوهُ فَقَدۡ نَصَرَهُ ٱللَّهُ إِذۡ أَخۡرَجَهُ ٱلَّذِينَ كَفَرُواْ ثَانِيَ ٱثۡنَيۡنِ إِذۡ هُمَا فِي ٱلۡغَارِ إِذۡ يَقُولُ لِصَٰحِبِهِۦ لَا تَحۡزَنۡ إِنَّ ٱللَّهَ مَعَنَاۖ فَأَنزَلَ ٱللَّهُ سَكِينَتَهُۥ عَلَيۡهِ وَأَيَّدَهُۥ بِجُنُودٖ لَّمۡ تَرَوۡهَا وَجَعَلَ كَلِمَةَ ٱلَّذِينَ كَفَرُواْ ٱلسُّفۡلَىٰۗ وَكَلِمَةُ ٱللَّهِ هِيَ ٱلۡعُلۡيَاۗ وَٱللَّهُ عَزِيزٌ حَكِيمٌ ٤٠﴾",
    "latin": "❝Illā tanṣurūhu faqad naṣarahul-lāhu idh akhrajahu alladhīna kafarū thāniyathnayni idh humā fil-ghāri idh yaqūlu liṣāḥibihī lā taḥzan innal-lāha maʿanā fa-anzalal-lāhu sakīnatahū ʿalayhi wa-ayyadahū bijunūdin lam tarawhā wajaʿala kalimata alladhīna kafarus-suflā wakalimatul-lāhi hiyal-ʿulyā wal-lāhu ʿazīzun ḥakīm.❞",
    "explanationEs": "Si no lo socorren [al Mensajero], sepan que Dios [no necesita de ustedes, pues ya] lo auxilió aquella vez que los incrédulos lo expulsaron [de La Meca], cuando, estando en la caverna con su compañero [Abu Báker], le dijo: “No te entristezcas, pues Dios está con nosotros”. Entonces, Dios hizo descender Su sosiego sobre él [Abu Báker], los socorrió con un ejército [de ángeles] que ellos no veían, y dispuso que la palabra de los incrédulos se desvaneciera, y que la palabra de Dios sea la que prevalezca. Dios es Poderoso, Sabio. (9:40) — Traducción de Isa García",
    "note": "التوبة ٤٠",
    "noteEs": "Corán 9:40",
    "noCounter": true,
    "explanationEn": "If you help him (Muhammad صلى الله عليه وسلم) not (it does not matter), for Allâh did indeed help him when the disbelievers drove him out, the second of the two; when they (Muhammad صلى الله عليه وسلم and Abu Bakr رضي الله عنه) were in the cave, he (صلى الله عليه وسلم) said to his companion (Abu Bakr رضي الله عنه): \"Be not sad (or afraid), surely Allâh is with us.\" Then Allâh sent down His Sakînah (calmness, tranquillity, peace) upon him, and strengthened him with forces (angels) which you saw not, and made the word of those who disbelieved the lowermost, while the Word of Allâh that became the uppermost; and Allâh is All-Mighty, All-Wise. (9:40) — Translation by Hilali-Khan",
    "explanationFr": "Si vous refusez votre soutien au Messager, sachez qu’Allah lui a apporté le Sien lorsque, forcé par les impies à l’exil avec son compagnon, il dit à celui-ci dans la grotte où les deux hommes avaient trouvé refuge :  Ne t’afflige pas, Allah est avec nous !  Allah fit alors descendre quiétude et sérénité sur Son Messager et l’assista d’armées invisibles. Puis Il renversa le culte des mécréants et éleva bien haut la religion de l’unicité. Allah est Tout-Puissant et infiniment Sage. (9:40) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌۖ أُجِيبُ دَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِۖ فَلۡيَسۡتَجِيبُواْ لِي وَلۡيُؤۡمِنُواْ بِي لَعَلَّهُمۡ يَرۡشُدُونَ ١٨٦﴾",
    "latin": "❝Wa-idhā saʾalaka ʿibādī ʿannī fa-innī qarīb ujību daʿwatad-dāʿi idhā daʿān falyastajībū lī walyuʾminū bī laʿallāhum yarshudūn.❞",
    "explanationEs": "Y cuando Mis siervos te pregunten por Mí [¡Oh, Mujámmad!, diles] que estoy cerca de ellos. Respondo la súplica de quien Me invoca. [Entonces] que me obedezcan y crean en Mí, que así se encaminarán. (2:186) — Traducción de Isa García",
    "note": "البقرة ١٨٦",
    "noteEs": "Corán 2:186",
    "noCounter": true,
    "explanationEn": "And when My slaves ask you (O Muhammad صلى الله عليه وسلم) concerning Me, then (answer them), I am indeed near (to them by My Knowledge). I respond to the invocations of the supplicant when he calls on Me (without any mediator or intercessor). So let them obey Me and believe in Me, so that they may be led aright. (2:186) — Translation by Hilali-Khan",
    "explanationFr": "Que ceux de Mes serviteurs qui t’interrogent sur Moi sachent que Je suis tout proche et que J’exauce quiconque M’invoque sincèrement. Qu’ils suivent donc la voie du salut en se soumettant à Mes commandements et en croyant en Moi. (2:186) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي",
    "latin": "Anā ʿinda ẓanni ʿabdī bī, wa-anā maʿahu idhā dhakaranī",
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
    "text": "﴿وَلَا تَاْيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِۖ إِنَّهُۥ لَا يَاْيۡـَٔسُ مِن رَّوۡحِ ٱللَّهِ إِلَّا ٱلۡقَوۡمُ ٱلۡكَٰفِرُونَ ٨٧﴾",
    "latin": "❝Walā tayʾasū min rawḥil-lāh innahū lā yayʾasu min rawḥil-lāhi illal-qawmul-kāfirūn.❞",
    "explanationEs": "“No desesperen de la bondad de Dios, pues no desesperan de la bondad de Dios sino los incrédulos”. (12:87) — Traducción de Isa García",
    "note": "يوسف ٨٧",
    "noteEs": "Corán 12:87",
    "noCounter": true,
    "noteBefore": "قَالَ يَعْقُوبُ عَلَيْهِ السَّلَامُ لِبَنِيهِ:",
    "noteBeforeEs": "Jacob dijo a sus hijos:",
    "noteBeforeFr": "Jacob dit à ses fils :",
    "noteBeforeEn": "Jacob said to his sons:"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿۞ قُلۡ يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ إِنَّهُۥ هُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ ٥٣﴾",
    "latin": "❝Qul yā ʿibādiya alladhīna asrafū ʿalā anfusihim lā taqnaṭū min raḥmatil-lāh innal-lāha yaghfirudh-dhunūba jamīʿā innahū huwal-ghafūrur-raḥīm.❞",
    "explanationEs": "Di: “¡Oh, siervos míos que están sumidos en el pecado [perjudicándose a sí mismos]! No desesperen de la misericordia de Dios. Dios tiene poder para perdonar todos los pecados. Él es el Perdonador, el Misericordioso”. (39:53) — Traducción de Isa García",
    "note": "الزمر ٥٣",
    "noteEs": "Corán 39:53",
    "noCounter": true,
    "explanationEn": "Say: \"O ‘Ibâdî (My slaves) who have transgressed against themselves (by committing evil deeds and sins)! Despair not of the Mercy of Allâh: verily, Allâh forgives all sins. Truly He is Oft-Forgiving, Most Merciful. (39:53) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  Vous, mes serviteurs qui avez péché contre vous-mêmes. Ne désespérez pas de la miséricorde d’Allah qui, en vérité, pardonne tous les péchés. C’est Lui en effet le Très Clément, le Très Miséricordieux. (39:53) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "يُسْتَجَابُ لِأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي",
    "latin": "Yustajābu li-aḥadikum mā lam yaʿjal, yaqūl: daʿawtu falam yustajab lī",
    "explanationEs": "«A cualquiera de vosotros se le responde mientras no se impaciente diciendo: “He suplicado y no se me ha respondido”».",
    "note": "البخاري ٦٣٤٠",
    "noteEs": "Bujari 6340",
    "noteBefore": "لَا تَيْأَسْ مِنَ الدُّعَاءِ:",
    "noteBeforeEs": "No te desesperes de suplicar:",
    "noCounter": true,
    "noteBeforeFr": "Ne désespère pas d’invoquer :",
    "noteBeforeEn": "Do not despair of supplicating:"
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ",
    "latin": "Iḥriṣ ʿalā mā yanfaʿuka wastaʿin bil-lāhi walā taʿjiz, wa-in aṣābaka shayʾun no digas: Si hubiera hecho tal cosa, habría sido así y así, sino di: qadarul-lāhi wamā shāʾa faʿal",
    "latinFr": "Iḥriṣ ʿalā mā yanfaʿuka wastaʿin bil-lāhi walā taʿjiz, wa-in aṣābaka shayʾun ne dis pas : Si j'avais fait telle chose, il en aurait été ainsi, mais dis : qadarul-lāhi wamā shāʾa faʿal",
    "latinEn": "Iḥriṣ ʿalā mā yanfaʿuka wastaʿin bil-lāhi walā taʿjiz, wa-in aṣābaka shayʾun do not say: If only I had done such and such, it would have been so and so, but say: qadarul-lāhi wamā shāʾa faʿal",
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
    "explanationEs": "¡Oh, Allah! Tuya es toda alabanza. ¡Oh, Allah! Nadie puede retener aquello que Tú has concedido, ni conceder aquello que Tú has retenido. Nadie puede guiar a quien Tú has extraviado, ni extraviar a quien Tú has guiado. Nadie puede dar aquello que Tú has negado, ni impedir aquello que Tú has concedido. Nadie puede acercar aquello que Tú has alejado, ni alejar aquello que Tú has acercado.\n¡Oh, Allah! Derrama sobre nosotros Tus bendiciones, Tu misericordia, Tu favor y Tu provisión.\n¡Oh, Allah! Te pido la dicha permanente, que nunca cambia ni desaparece.\n¡Oh, Allah! Te pido bienestar en tiempos de necesidad y seguridad en tiempos de temor.\n¡Oh, Allah! Me refugio en Ti del mal de aquello que nos has concedido y del mal de aquello que nos has negado.\n¡Oh, Allah! Haz que amemos la fe y embellece nuestros corazones con ella. Haz que detestemos la incredulidad, la perversidad y la desobediencia, y cuéntanos entre los bien encaminados.\n¡Oh, Allah! Haz que muramos siendo musulmanes, concédenos vivir como musulmanes y reúnenos con los justos, sin deshonra ni tribulación.\n¡Oh, Allah! Combate a los incrédulos que desmienten a Tus mensajeros y apartan a la gente de Tu camino. Haz que caigan sobre ellos Tu castigo y Tu tormento.\n¡Oh, Allah! Combate a los incrédulos de entre quienes recibieron el Libro. ¡Oh, Allah, Dios de la Verdad!",
    "latin": "Allāhumma laka-l-ḥamdu kulluhū. Allāhumma lā qābiḍa limā basaṭta, wa-lā bāsiṭa limā qabaḍta, wa-lā hādiya limā aḍlalta, wa-lā muḍilla liman hadayta, wa-lā muʿṭiya limā manaʿta, wa-lā māniʿa limā aʿṭayta, wa-lā muqarriba limā bāʿadta, wa-lā mubāʿida limā qarrabta.\nAllāhumma-bsuṭ ʿalaynā min barakātika wa-raḥmatika wa-faḍlika wa-rizqika.\nAllāhumma innī asʾaluka-n-naʿīma-l-muqīma alladhī lā yaḥūlu wa-lā yazūl.\nAllāhumma innī asʾaluka-n-naʿīma yawma-l-ʿaylati, wa-l-amna yawma-l-khawfi.\nAllāhumma innī ʿāʾidhu bika min sharri mā aʿṭaytanā, wa-sharri mā manaʿta.\nAllāhumma ḥabbib ilaynā-l-īmāna, wa-zayyinhu fī qulūbinā, wa-karrih ilaynā-l-kufra wa-l-fusūqa wa-l-ʿiṣyāna, wa-jʿalnā mina-r-rāshidīn.\nAllāhumma tawaffanā muslimīn, wa-aḥyinā muslimīn, wa-alḥiqnā biṣ-ṣāliḥīn, ghayra khazāyā wa-lā maftūnīn.\nAllāhumma qātili-l-kafarata alladhīna yukadhdhibūna rusulaka, wa-yaṣuddūna ʿan sabīlika, wa-jʿal ʿalayhim rijzaka wa-ʿadhābaka.\nAllāhumma qātili-l-kafarata alladhīna ūtū-l-kitāba, ilāha-l-ḥaqq.",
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
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱسۡتَعِينُواْ بِٱلصَّبۡرِ وَٱلصَّلَوٰةِۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ ١٥٣﴾",
    "latin": "❝Yā ayyuhā alladhīna āmanustaʿīnū biṣ-ṣabri waṣ-ṣalāt innal-lāha maʿaṣ-ṣābirīn.❞",
    "explanationEs": "¡Oh, creyentes! Busquen ayuda en la paciencia y la oración; que Dios está con los pacientes. (2:153) — Traducción de Isa García",
    "note": "البقرة ١٥٣",
    "noteEs": "Corán 2:153",
    "noCounter": true,
    "explanationEn": "O you who believe! Seek help in patience and As-Salât (the prayer). Truly! Allâh is with As-Sâbirûn (the patient). (2:153) — Translation by Hilali-Khan",
    "explanationFr": "Vous qui croyez ! Armez-vous de patience et aidez-vous de la prière. Allah est avec ceux qui font preuve de constance. (2:153) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ يَٰعِبَادِ ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ رَبَّكُمۡۚ لِلَّذِينَ أَحۡسَنُواْ فِي هَٰذِهِ ٱلدُّنۡيَا حَسَنَةٞۗ وَأَرۡضُ ٱللَّهِ وَٰسِعَةٌۗ إِنَّمَا يُوَفَّى ٱلصَّٰبِرُونَ أَجۡرَهُم بِغَيۡرِ حِسَابٖ ١٠﴾",
    "latin": "❝Qul yā ʿibādi alladhīna āmanū ttaqū rabbakum lilladhīna aḥsanū fī hādhihid-dunyā ḥasanat wa-arḍul-lāhi wāsiʿat innamā yuwaffaṣ-ṣābirūna ajrahum bighayri ḥisāb.❞",
    "explanationEs": "Diles: “¡Oh, siervos creyentes! Tengan temor de su Señor, y sepan que quienes obren bien en este mundo recibirán una bella recompensa, y que la Tierra de Dios es amplia. La recompensa para quienes sean pacientes y perseverantes no tendrá límite”. (39:10) — Traducción de Isa García",
    "note": "الزمر ١٠",
    "noteEs": "Corán 39:10",
    "noCounter": true,
    "explanationEn": "Say (O Muhammad صلى الله عليه وسلم): \"O My slaves who believe (in the Oneness of Allâh - Islâmic Monotheism), be afraid of your Lord (Allâh) and keep your duty to Him. Good is (the reward) for those who do good in this world, and Allâh’s earth is spacious (so if you cannot worship Allâh at a place, then go to another)! Only those who are patient shall receive their reward in full, without reckoning.\" (39:10) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  Mes serviteurs qui avez la foi, craignez votre Seigneur !  A ceux qui font le bien ici-bas est réservée une généreuse récompense. La terre d’Allah est assez vaste. En vérité, ceux qui font preuve de constance seront rétribués sans mesure. (39:10) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ",
    "latin": "ʿajaban li-amril-muʾmin, inna amrahu kullahu khayr, walaysa dhāka li-aḥadin illā lil-muʾmin: in aṣābathu sarrāʾu shakara fakāna khayran lah, wa-in aṣābathu ḍarrāʾu ṣabara fakāna khayran lah",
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
    "latin": "Waman yataṣabbar yuṣabbirhul-lāh, wamā uʿṭiya aḥadun ʿaṭāʾan khayran wa-awsaʿa minaṣ-ṣabr",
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
    "latin": "Mā yuṣībul-muslima min naṣabin walā waṣabin walā hammin walā ḥuznin walā adhan walā ghamm, ḥattash-shawkati yushākuhā, illā kaffaral-lāhu bihā min khaṭāyāh",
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
    "latin": "Innamaṣ-ṣabru ʿindaṣ-ṣadmatil-ūlā",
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
    "text": "﴿فَٱبۡتَغُواْ عِندَ ٱللَّهِ ٱلرِّزۡقَ وَٱعۡبُدُوهُ وَٱشۡكُرُواْ لَهُۥٓۖ إِلَيۡهِ تُرۡجَعُونَ ١٧﴾",
    "latin": "❝Fabtaghū ʿindal-lāhir-rizqa waʿbudūhu washkurū lahū ilayhi turjaʿūn.❞",
    "explanationEs": "“Supliquen a Dios el sustento, adórenle solo a Él y agradézcanle. Porque es ante Él que comparecerán”. (29:17) — Traducción de Isa García",
    "note": "العنكبوت ١٧",
    "noteEs": "Corán 29:17",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿۞ وَمَا مِن دَآبَّةٖ فِي ٱلۡأَرۡضِ إِلَّا عَلَى ٱللَّهِ رِزۡقُهَا وَيَعۡلَمُ مُسۡتَقَرَّهَا وَمُسۡتَوۡدَعَهَاۚ كُلّٞ فِي كِتَٰبٖ مُّبِينٖ ٦﴾",
    "latin": "❝Wamā min dābbatin fil-arḍi illā ʿalal-lāhi rizquhā wayaʿlamu mustaqarrahā wamustawdaʿahā kullun fī kitābin mubīn.❞",
    "explanationEs": "No existe criatura en la Tierra sin que sea Dios Quien la sustenta, Él conoce su morada y por donde transita; todo está registrado en un Libro evidente. (11:6) — Traducción de Isa García",
    "note": "هود ٦",
    "noteEs": "Corán 11:6",
    "noCounter": true,
    "explanationEn": "And no moving (living) creature is there on earth but its provision is due from Allâh. And He knows its dwelling place and its deposit (in the uterus, grave). All is in a Clear Book (Al-Lauh Al-Mahfûz - the Book of Decrees with Allâh). (11:6) — Translation by Hilali-Khan",
    "explanationFr": "Il n’est pas de créature sur terre dont Allah n’assure la nourriture et dont Il ne connaisse le repaire et la dernière demeure. Tout ceci est consigné dans un livre parfaitement clair. (11:6) — Traduction de Rashid Maash"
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
    "noCounter": true,
    "noteBeforeFr": "Après avoir terminé la prière de l’aube :",
    "noteBeforeEn": "After finishing the dawn prayer:"
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ رِزْقُهُ أَوْ يُنْسَأَ لَهُ فِي أَثَرِهِ فَلْيَصِلْ رَحِمَهُ",
    "latin": "Man sarrahu an yubsaṭa lahu rizquhu aw yunsaʾa lahu fī atharihi falyaṣil raḥimah",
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
    "text": "﴿فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلۡأَرۡضِ وَٱبۡتَغُواْ مِن فَضۡلِ ٱللَّهِ وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ ١٠﴾",
    "latin": "❝Fa-idhā quḍiyatiṣ-ṣalātu fantashirū fil-arḍi wabtaghū min faḍlil-lāhi wadhkurul-lāha kathīran laʿallakum tufliḥūn.❞",
    "explanationEs": "Cuando haya terminado la oración dispérsense por la tierra procurando el sustento de Dios, y recuerden mucho a Dios, que así alcanzarán el éxito. (62:10) — Traducción de Isa García",
    "note": "الجمعة ١٠",
    "noteEs": "Corán 62:10",
    "noCounter": true,
    "explanationEn": "Then when the (Jumu‘ah) Salât (prayer) is ended, you may disperse through the land, and seek the Bounty of Allâh (by working, etc.), and remember Allâh much: that you may be successful. (62:10) — Translation by Hilali-Khan",
    "explanationFr": "Une fois la prière terminée, vous pouvez retourner à vos occupations en quête des faveurs d’Allah. Invoquez fréquemment le nom d’Allah dans l’espoir de faire votre bonheur et votre salut. (62:10) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿هُوَ ٱلَّذِي جَعَلَ لَكُمُ ٱلۡأَرۡضَ ذَلُولٗا فَٱمۡشُواْ فِي مَنَاكِبِهَا وَكُلُواْ مِن رِّزۡقِهِۦۖ وَإِلَيۡهِ ٱلنُّشُورُ ١٥﴾",
    "latin": "❝Huwa alladhī jaʿala lakumul-arḍa dhalūlan famshū fī manākibihā wakulū min rizqihī wa-ilayhin-nushūr.❞",
    "explanationEs": "Él es Quien les ha facilitado la vida sobre la Tierra. Recorran sus caminos y coman del sustento de Dios, que ante Él comparecerán. (67:15) — Traducción de Isa García",
    "note": "الملك ١٥",
    "noteEs": "Corán 67:15",
    "noCounter": true,
    "explanationEn": "He it is Who has made the earth subservient to you (i.e. easy for you to walk, to live and to do agriculture on it); so walk in the path thereof and eat of His provision. And to Him will be the Resurrection. (67:15) — Translation by Hilali-Khan",
    "explanationFr": "C’est Lui qui vous a facilité la vie sur terre. Parcourez donc ses contrées et nourrissez-vous des dons du Seigneur. C’est vers Lui que vous serez rassemblés. (67:15) — Traduction de Rashid Maash"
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
    "noCounter": true,
    "noteBeforeFr": "En sortant de la mosquée pour aller chercher sa subsistance :",
    "noteBeforeEn": "When leaving the mosque to go out in search of provision:"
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
    "noCounter": true,
    "noteBeforeFr": "Partir tôt au travail est cause de bénédiction :",
    "noteBeforeEn": "Setting out early for work is a cause of blessing:"
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ",
    "latin": "Mā akala aḥadun ṭaʿāman qaṭṭu khayran min an yaʾkula min ʿamali yadih",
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
    "latin": "La-an yaʾkhudha aḥadukum ḥablahu fayaḥtaṭiba ʿalā ẓahrihi khayrun lahu min an yasʾala aḥadan fayuʿṭiyahu aw yamnaʿah",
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
    "text": "﴿وَعَسَىٰٓ أَن تَكۡرَهُواْ شَيۡـٔٗا وَهُوَ خَيۡرٞ لَّكُمۡۖ وَعَسَىٰٓ أَن تُحِبُّواْ شَيۡـٔٗا وَهُوَ شَرّٞ لَّكُمۡۚ وَٱللَّهُ يَعۡلَمُ وَأَنتُمۡ لَا تَعۡلَمُونَ ٢١٦﴾",
    "latin": "❝Waʿasā an takrahū shayʾan wahuwa khayrun lakum waʿasā an tuḥibbū shayʾan wahuwa sharrun lakum wal-lāhu yaʿlamu wa-antum lā taʿlamūn.❞",
    "explanationEs": "“Es posible que les disguste algo y sea un bien para ustedes, y es posible que amen algo y sea un mal para ustedes. Dios conoce [todo], pero ustedes no”. (2:216) — Traducción de Isa García",
    "note": "البقرة ٢١٦",
    "noteEs": "Corán 2:216",
    "noCounter": true
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلِلَّهِ غَيۡبُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَإِلَيۡهِ يُرۡجَعُ ٱلۡأَمۡرُ كُلُّهُۥ فَٱعۡبُدۡهُ وَتَوَكَّلۡ عَلَيۡهِۚ وَمَا رَبُّكَ بِغَٰفِلٍ عَمَّا تَعۡمَلُونَ ١٢٣﴾",
    "latin": "❝Walillāhi ghaybus-samāwāti wal-arḍi wa-ilayhi yurjaʿul-amru kulluhū faʿbudhu watawakkal ʿalayh wamā rabbuka bighāfilin ʿammā taʿmalūn.❞",
    "explanationEs": "Dios conoce lo oculto de los cielos y de la Tierra, y a Él retornan todos los asuntos. Adórenlo, pues, y encomiéndense a Él, y sepan que su Señor está bien atento a lo que hacen. (11:123) — Traducción de Isa García",
    "note": "هود ١٢٣",
    "noteEs": "Corán 11:123",
    "noCounter": true,
    "explanationEn": "And to Allâh belongs the Ghaib (Unseen) of the heavens and the earth, and to Him return all affairs (for decision). So worship Him (O Muhammad صلى الله عليه و سلم) and put your trust in Him. And your Lord is not unaware of what you (people) do. (11:123) — Translation by Hilali-Khan",
    "explanationFr": "Allah seul connaît les mystères des cieux et de la terre, et c’est à Lui que tout fera retour. Voue-Lui donc un culte exclusif et sincère, et place ta confiance en Lui. Ton Seigneur n’est certainement pas inattentif à ce que vous faites. (11:123) — Traduction de Rashid Maash"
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
    "latin": "Irḍa bimā qasamal-lāhu laka takun aghnan-nās",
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
    "latin": "Law annakum tawakkaltum ʿalal-lāhi ḥaqqa tawakkulihi larazaqakum kamā yarzuquṭ-ṭayr, taghdū khimāṣan watarūḥu biṭānā",
    "explanationEs": "«Si confiarais en Dios como se debe, os daría sustento como se lo da a las aves: salen por la mañana con el buche vacío y regresan por la tarde llenas».",
    "note": "الترمذي ٢٣٤٤ وابن ماجه ٤١٦٤ · صحيح",
    "noteEs": "Tirmidhi 2344 e Ibn Mayah 4164 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "إِلَهِي أَدْعُوكَ دُعَاءَ مَنِ اشْتَدَّتْ فَاقَتُهُ، وَضَعُفَتْ قُوَّتُهُ، وَقَلَّتْ حِيلَتُهُ.\nدُعَاءَ الغَرِيقِ، المُضْطَرِّ، البَائِسِ، الفَقِيرِ، الَّذِي لَا يَجِدُ لِكَشْفِ مَا هُوَ فِيهِ مِنَ الذُّنُوبِ إِلَّا أَنْتَ.\nيَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
    "explanationEs": "¡Dios mío! Te suplico con la súplica de quien se encuentra en una necesidad extrema, cuya fuerza se ha debilitado y cuyos recursos son escasos;\ncon la súplica de quien se ahoga, desesperado, afligido y pobre, y no encuentra a nadie salvo a Ti que lo libre de la situación en la que se encuentra.\n¡Oh Viviente, oh Sustentador! En Tu misericordia busco auxilio: arregla todos mis asuntos y no me dejes a merced de mí mismo ni un abrir y cerrar de ojos.",
    "latin": "Ilāhī adʿūka duʿāʾa manishtaddat fāqatuh, waḍaʿufat quwwatuh, waqallat ḥīlatuh.\nDuʿāʾal-gharīq, al-muḍṭarr, al-bāʾis, al-faqīr, alladhī lā yajidu likashfi mā huwa fīhi minadh-dhunūbi illā ant.\nYā ḥayyu yā qayyūm, biraḥmatika astaghīth, aṣliḥ lī shaʾnī kullah, walā takilnī ilā nafsī ṭarfata ʿayn.",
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
    "explanationEs": "Alabado sea Allah, Quien no olvida a quien Le recuerda.\nAlabado sea Allah, Quien no decepciona a quien deposita en Él su esperanza.\nAlabado sea Allah, Quien basta a quien confía en Él.\nAlabado sea Allah, Quien no abandona a quien confía en Él en manos de nadie más.\nAlabado sea Allah, Quien es nuestro apoyo cuando tenemos una mala opinión de nuestras propias obras.\nAlabado sea Allah, Quien es nuestra esperanza cuando se agotan nuestros recursos y se rompen todos nuestros vínculos.",
    "latin": "Al-ḥamdu llahi alladhī lā yansā man dhakarah.\nAl-ḥamdu llahi alladhī lā yakhību man rajāh.\nAl-ḥamdu llahi alladhī man tawakkala ʿalayhi kafāh\nAl-ḥamdu llahi alladhī man wathiqa bihi lam yakilhu ilā ghayrih.\nAl-ḥamdu llahi alladhī huwa thiqatunā ḥīna tasūʾu ẓunūnunā bi-aʿmālinā.\nAl-ḥamdu llahi alladhī huwa rajāʾunā ḥīna yanqaṭiʿul-ḥiyalu wal-ḥablu minnā.",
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
    "text": "﴿إِنَّ ٱلَّذِينَ يَتۡلُونَ كِتَٰبَ ٱللَّهِ وَأَقَامُواْ ٱلصَّلَوٰةَ وَأَنفَقُواْ مِمَّا رَزَقۡنَٰهُمۡ سِرّٗا وَعَلَانِيَةٗ يَرۡجُونَ تِجَٰرَةٗ لَّن تَبُورَ ٢٩ لِيُوَفِّيَهُمۡ أُجُورَهُمۡ وَيَزِيدَهُم مِّن فَضۡلِهِۦٓۚ إِنَّهُۥ غَفُورٞ شَكُورٞ ٣٠﴾",
    "latin": "❝Inna alladhīna yatlūna kitābal-lāhi wa-aqāmuṣ-ṣalāta wa-anfaqū mimmā razaqnāhum sirran waʿalāniyatan yarjūna tijāratan lan tabūra liyuwaffiyahum ujūrahum wayazīdahum min faḍlihī innahū ghafūrun shakūr.❞",
    "explanationEs": "Quienes recitan el Libro de Dios, practican la oración y hacen caridades de aquello que les proveí, tanto en público como en secreto, tienen la esperanza de recibir una recompensa que jamás desaparecerá. Dios les retribuirá por sus obras y les concederá aún más de Su bendición, porque Él es Absolvedor, Recompensador. (35:29-30) — Traducción de Isa García",
    "note": "فاطر ٢٩-٣٠",
    "noteEs": "Corán 35:29-30",
    "noCounter": true,
    "explanationEn": "Verily, those who recite the Book of Allâh (this Qur’ân), and perform As-Salât (Iqâmat-as-Salât), and spend (in charity) out of what We have provided for them, secretly and openly, they hope for a (sure) trade-gain that will never perish. That He may pay them their wages in full, and give them (even) more, out of His Grace. Verily He is Oft-Forgiving, Most Ready to appreciate (good deeds and to recompense). (35:29-30) — Translation by Hilali-Khan",
    "explanationFr": "Ceux qui récitent le Livre d’Allah, qui accomplissent la prière et qui, discrètement ou publiquement, offrent par charité une partie de ce qu’Il leur a accordé, peuvent espérer des gains impérissables par lesquels Allah les récompensera pleinement pour leurs œuvres tout en leur ajoutant de Ses faveurs. Il est Très Clément et Très Reconnaissant. (35:29-30) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رِجَالٞ لَّا تُلۡهِيهِمۡ تِجَٰرَةٞ وَلَا بَيۡعٌ عَن ذِكۡرِ ٱللَّهِ وَإِقَامِ ٱلصَّلَوٰةِ وَإِيتَآءِ ٱلزَّكَوٰةِ يَخَافُونَ يَوۡمٗا تَتَقَلَّبُ فِيهِ ٱلۡقُلُوبُ وَٱلۡأَبۡصَٰرُ ٣٧﴾",
    "latin": "❝Rijālun lā tulhīhim tijāratun walā bayʿun ʿan dhikril-lāhi wa-iqāmiṣ-ṣalāti wa-ītāʾiz-zakāti yakhāfūna yawman tataqallabu fīhil-qulūbu wal-abṣār.❞",
    "explanationEs": "[En las mezquitas hay] hombres a los que ni los negocios ni las ventas los distraen del recuerdo de Dios, la práctica de la oración prescrita y el pago del zakat, porque temen el día en que los corazones y las miradas se estremezcan. (24:37) — Traducción de Isa García",
    "note": "النور ٣٧",
    "noteEs": "Corán 24:37",
    "noCounter": true,
    "explanationEn": "Men whom neither trade nor sale (business) diverts from the Remembrance of Allâh (with heart and tongue), nor from performing As-Salât (Iqâmat-as-Salât), nor from giving the Zakât. They fear a Day when hearts and eyes will be overturned (out of the horror of the torment of the Day of Resurrection). (24:37) — Translation by Hilali-Khan",
    "explanationFr": "des hommes que ni négoce, ni transaction ne saurait détourner de l’invocation d’Allah, de l’accomplissement de la prière et du versement de l’aumône, et qui redoutent le Jour où les cœurs et les regards seront bouleversés de terreur, (24:37) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى",
    "latin": "Raḥimal-lāhu rajulan samḥan idhā bāʿ, wa-idhashtarā, wa-idhaqtaḍā",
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
    "latin": "Fa-in ṣadaqā wabayyanā būrika lahumā fī bayʿihimā, wa-in katamā wakadhabā muḥiqat barakatu bayʿihimā",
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
    "latin": "Lā ilāha illal-lāhu waḥdahu lā sharīka lah, lahul-mulku walahul-ḥamd, yuḥyī wayumītu wahuwa ḥayyun lā yamūt, biyadihil-khayru wahuwa ʿalā kulli shayʾin qadīr",
    "explanationEs": "«No hay más dios que Dios, único, sin asociado. Suyo es el reino y Suya la alabanza; da la vida y da la muerte, y Él es el Viviente que no muere. En Su mano está el bien y Él tiene poder sobre todas las cosas».",
    "note": "الترمذي ٣٤٢٨ · حسن",
    "noteEs": "Tirmidhi 3428 · hasan",
    "noteBefore": "عِنْدَ دُخُولِ السُّوقِ:",
    "noteBeforeEs": "Al entrar en el mercado:",
    "noCounter": true,
    "noteBeforeFr": "En entrant au marché :",
    "noteBeforeEn": "When entering the market:"
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "الْحَلِفُ مُنَفِّقَةٌ لِلسِّلْعَةِ مُمْحِقَةٌ لِلْبَرَكَةِ",
    "latin": "Al-ḥalifu munaffiqatun lil-silʿati mumḥiqatun lil-barakat",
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
    "text": "﴿وَلَوۡ أَنَّ أَهۡلَ ٱلۡقُرَىٰٓ ءَامَنُواْ وَٱتَّقَوۡاْ لَفَتَحۡنَا عَلَيۡهِم بَرَكَٰتٖ مِّنَ ٱلسَّمَآءِ وَٱلۡأَرۡضِ وَلَٰكِن كَذَّبُواْ فَأَخَذۡنَٰهُم بِمَا كَانُواْ يَكۡسِبُونَ ٩٦﴾",
    "latin": "❝Walaw anna ahlal-qurā āmanū wattaqaw lafataḥnā ʿalayhim barakātin minas-samāʾi wal-arḍi walākin kadhdhabū fa-akhadhnāhum bimā kānū yaksibūn.❞",
    "explanationEs": "Pero si la gente de esas ciudades hubiera creído y tenido temor [de Dios], les habría abierto las bendiciones del cielo y de la Tierra. Pero desmintieron [a Mis Profetas] y los castigué por lo que habían cometido. (7:96) — Traducción de Isa García",
    "note": "الأعراف ٩٦",
    "noteEs": "Corán 7:96",
    "noCounter": true,
    "explanationEn": "And if the people of the towns had believed and had the Taqwâ (piety), certainly, We should have opened for them blessings from the heaven and the earth, but they belied (the Messengers). So We took them (with punishment) for what they used to earn (polytheism and crimes). (7:96) — Translation by Hilali-Khan",
    "explanationFr": "Si les habitants de ces cités avaient cru aux Messagers et craint Allah, Nous leur aurions offert toutes les bénédictions du ciel et de la terre, mais ils ont préféré crier au mensonge. Nous les avons donc saisis pour prix de leurs agissements. (7:96) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلۡ إِنَّ رَبِّي يَبۡسُطُ ٱلرِّزۡقَ لِمَن يَشَآءُ مِنۡ عِبَادِهِۦ وَيَقۡدِرُ لَهُۥۚ وَمَآ أَنفَقۡتُم مِّن شَيۡءٖ فَهُوَ يُخۡلِفُهُۥۖ وَهُوَ خَيۡرُ ٱلرَّٰزِقِينَ ٣٩﴾",
    "latin": "❝Qul inna rabbī yabsuṭur-rizqa liman yashāʾu min ʿibādihī wayaqdiru lahū wamā anfaqtum min shayʾin fahuwa yukhlifuhū wahuwa khayrur-rāziqīn.❞",
    "explanationEs": "Diles: “Mi Señor aumenta el sustento a quien Él quiere de Sus siervos y se lo restringe [a quien quiere], y todo lo que gasten en caridad, Él se los compensará. Él es el mejor proveedor”. (34:39) — Traducción de Isa García",
    "note": "سبأ ٣٩",
    "noteEs": "Corán 34:39",
    "noCounter": true,
    "explanationEn": "Say: \"Truly, my Lord enlarges the provision for whom He wills of His slaves, and (also) restricts (it) for him, and whatsoever you spend of anything (in Allâh’s Cause), He will replace it. And He is the Best of providers.\" (34:39) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  Mon Seigneur dispense Ses faveurs à qui Il veut parmi Ses serviteurs, comblant certaines de Ses créatures, accordant aux autres avec mesure. Tout don que vous ferez par charité vous sera remplacé par votre Seigneur, le plus généreux des pourvoyeurs. (34:39) — Traduction de Rashid Maash"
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
    "noCounter": true,
    "noteBeforeFr": "On le dit pour celui qui t’invite à manger :",
    "noteBeforeEn": "Said for the one who invites you to eat:"
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ",
    "latin": "Mā naqaṣat ṣadaqatun min māl",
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
    "explanationEs": "Alabado sea Allah, que nos ha colmado de Sus bendiciones, nos ha concedido Su favor y nos ha envuelto con Su misericordia y generosidad.\n¡Señor mío! Tuya es la alabanza por unas bendiciones que no podemos contar, por unos favores innumerables y por las bondades con las que nos colmas noche y día.\n¡Oh Allah! Toda bendición con la que amanecemos proviene únicamente de Ti. Tuya es la alabanza, Tuyo es el agradecimiento, y Tuyos son el favor y la generosidad.\n¡Oh Allah! Te alabamos por la fe y el Islam, Te agradecemos la salud y la seguridad, y Te pedimos que Tus favores y Tu generosidad perduren sobre nosotros.\n¡Señor mío! Si nuestras lenguas no alcanzan a agradecerte como mereces, Tú conoces el amor, la veneración y la gratitud que albergan nuestros corazones.\n¡Oh Allah! Haz que seamos de Tus siervos agradecidos y de Tus allegados sinceros y de quienes Te alaban tanto en la prosperidad como en la adversidad.\n¡Oh Allah! No permitas que olvidemos Tus bendiciones ni que desesperemos de Tu misericordia. Haz que Tu recuerdo y Tu alabanza sean una luz para nuestros corazones.\n¡Oh Allah! Tuya es toda alabanza por Tu inmensa bondad y Tu abundante generosidad. Que Allah bendiga y conceda la paz a nuestro profeta Muhammad. Alabado sea Allah, Señor de los mundos.",
    "latin": "Al-ḥamdu lillāhi alladhī aghdaqa ʿalaynā min niʿamihi, wa-asbagha ʿalaynā min faḍlihi, wa-ghamaranā biraḥmatihi wa-iḥsānihi.\nYā Rabbi, laka al-ḥamdu ʿalā niʿamin lā nuḥṣīhā, wa-afḍālin lā nuḥṣīhā, wa-alṭāfin tatawālā ʿalaynā laylan wa-nahārā.\nAllāhumma mā aṣbaḥa binā min niʿmatin fa-minka waḥdaka, fa-laka al-ḥamdu wa-laka ash-shukru, wa-laka al-faḍlu wa-al-minnah.\nAllāhumma innā naḥmaduka ʿalā al-īmāni wa-al-islām, wa-nashkuruka ʿalā al-ʿāfiyati wa-al-amān, wa-nasʾaluka dawāma faḍlika wa-al-iḥsān.\nYā Rabbi, in qaṣurat alsinatunā ʿan shukrika, fa-anta taʿlamu mā fī qulūbinā min maḥabbatin wa-taʿẓīmin wa-imtinān.\nAllāhumma ijʿalnā min ʿibādika ash-shākirīn, wa-min awliyāʾika al-mukhliṣīn, wa-min al-ḥāmidīna laka fī as-sarrāʾi wa-aḍ-ḍarrāʾ.\nAllāhumma lā tajʿalnā naghfulu ʿan niʿamika, wa-lā nayʾasu min raḥmatika, wa-ijʿal dhikraka wa-ḥamdaka nūran li-qulūbinā.\nAllāhumma laka al-ḥamdu ʿalā ʿaẓīmi iḥsānika wa-jazīli imtinānika, wa-ṣallā Allāhu wa-sallama ʿalā nabiyyinā Muḥammad, wa-al-ḥamdu lillāhi Rabbi al-ʿālamīn.",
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
    "text": "﴿وَإِن كَانَ ذُو عُسۡرَةٖ فَنَظِرَةٌ إِلَىٰ مَيۡسَرَةٖۚ وَأَن تَصَدَّقُواْ خَيۡرٞ لَّكُمۡ إِن كُنتُمۡ تَعۡلَمُونَ ٢٨٠﴾",
    "latin": "❝Wa-in kāna dhū ʿusratin fanaẓiratun ilā maysarat wa-an taṣaddaqū khayrun lakum in kuntum taʿlamūn.❞",
    "explanationEs": "Si [quien les debe un préstamo] atraviesa una situación difícil, concédanle un nuevo plazo de pago hasta que esté en condición de saldar la deuda. Aunque si supieran la recompensa que tiene, harían algo mejor aún para ustedes: que es condonarle la deuda. (2:280) — Traducción de Isa García",
    "note": "البقرة ٢٨٠",
    "noteEs": "Corán 2:280",
    "noCounter": true,
    "explanationEn": "And if the debtor is in a hard time (has no money), then grant him time till it is easy for him to repay, but if you remit it by way of charity, that is better for you if you did but know. (2:280) — Translation by Hilali-Khan",
    "explanationFr": "Si le débiteur n’est pas en mesure de rembourser ses dettes, accordez-lui un délai jusqu’à ce qu’il redevienne solvable. Mais il est préférable pour vous de lui consentir une remise de dette, si seulement vous saviez ! (2:280) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قُلِ ٱللَّهُمَّ مَٰلِكَ ٱلۡمُلۡكِ تُؤۡتِي ٱلۡمُلۡكَ مَن تَشَآءُ وَتَنزِعُ ٱلۡمُلۡكَ مِمَّن تَشَآءُ وَتُعِزُّ مَن تَشَآءُ وَتُذِلُّ مَن تَشَآءُۖ بِيَدِكَ ٱلۡخَيۡرُۖ إِنَّكَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ ٢٦ تُولِجُ ٱلَّيۡلَ فِي ٱلنَّهَارِ وَتُولِجُ ٱلنَّهَارَ فِي ٱلَّيۡلِۖ وَتُخۡرِجُ ٱلۡحَيَّ مِنَ ٱلۡمَيِّتِ وَتُخۡرِجُ ٱلۡمَيِّتَ مِنَ ٱلۡحَيِّۖ وَتَرۡزُقُ مَن تَشَآءُ بِغَيۡرِ حِسَابٖ ٢٧﴾",
    "latin": "❝Qulil-lāhumma mālikal-mulki tuʾtil-mulka man tashāʾu watanziʿul-mulka mimman tashāʾu watuʿizzu man tashāʾu watudhillu man tashā biyadikal-khayr innaka ʿalā kulli shayʾin qadīrun tūliju allayla fin-nahāri watūlijun-nahāra fī allayl watukhrijul-ḥayya minal-mayyiti watukhrijul-mayyita minal-ḥayy watarzuqu man tashāʾu bighayri ḥisāb.❞",
    "explanationEs": "Di: “¡Oh, Dios, [te imploro porque Tú eres] el Soberano Absoluto! Tú concedes el poder a quien quieres y se lo quitas a quien quieres, fortaleces a quien quieres y humillas a quien quieres. Todo el bien descansa en Tus manos. Tú tienes poder sobre todas las cosas. Tú haces que la noche entre en el día y el día en la noche. Tú haces surgir lo vivo de lo muerto y lo muerto de lo vivo. Tú sustentas sin medida a quien quieres”. (3:26-27) — Traducción de Isa García",
    "note": "آل عمران ٢٦-٢٧",
    "noteEs": "Corán 3:26-27",
    "noCounter": true,
    "explanationEn": "Say (O Muhammad صلى الله عليه وسلم): \"O Allâh! Possessor of the kingdom, You give the kingdom to whom You will, and You take the kingdom from whom You will, and You endue with honour whom You will, and You humiliate whom You will. In Your Hand is the good. Verily, You are Able to do all things. You make the night to enter into the day, and You make the day to enter into the night (i.e. increase and decrease in the hours of the night and the day during winter and summer), You bring the living out of the dead, and You bring the dead out of the living. And You give wealth and sustenance to whom You will, without limit (measure or account). (3:26-27) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  Ô Allah ! Toi qui règnes en Maître absolu sur la Création ! Tu accordes le pouvoir à qui Tu veux et arraches le pouvoir à qui Tu veux ! Tu honores qui Tu veux et rabaisses qui Tu veux. Le bien dépend entièrement de Toi. Tu as pouvoir sur toute chose. Tu fais pénétrer la nuit dans le jour et le jour dans la nuit. Tu tires le vivant du mort et le mort du vivant. Tu dispenses sans compter Tes bienfaits à qui Tu veux. (3:26-27) — Traduction de Rashid Maash"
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
    "latin": "Man akhadha amwālan-nāsi yurīdu adāʾahā addal-lāhu ʿanh, waman akhadha yurīdu itlāfahā atlafahul-lāh",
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
    "text": "﴿وَٱللَّهُ جَعَلَ لَكُم مِّنۢ بُيُوتِكُمۡ سَكَنٗا وَجَعَلَ لَكُم مِّن جُلُودِ ٱلۡأَنۡعَٰمِ بُيُوتٗا تَسۡتَخِفُّونَهَا يَوۡمَ ظَعۡنِكُمۡ وَيَوۡمَ إِقَامَتِكُمۡ وَمِنۡ أَصۡوَافِهَا وَأَوۡبَارِهَا وَأَشۡعَارِهَآ أَثَٰثٗا وَمَتَٰعًا إِلَىٰ حِينٖ ٨٠﴾",
    "latin": "❝Wal-lāhu jaʿala lakum min buyūtikum sakanan wajaʿala lakum min julūdil-anʿāmi buyūtan tastakhiffūnahā yawma ẓaʿnikum wayawma iqāmatikum wamin aṣwāfihā wa-awbārihā wa-ashʿārihā athāthan wamatāʿan ilā ḥīn.❞",
    "explanationEs": "Dios hizo que sus viviendas sean para ustedes un lugar de sosiego. Puso a su disposición el cuero de los rebaños para que hagan con él sus tiendas, las cuales son fáciles de transportar los días que viajan o acampan. También de su lana, pelo y crin hacen utensilios y alfombras con las que hacen confortable esta vida. (16:80) — Traducción de Isa García",
    "note": "النحل ٨٠",
    "noteEs": "Corán 16:80",
    "noCounter": true,
    "explanationEn": "And Allâh has made for you in your homes an abode, and made for you out of the hides of the cattle (tents for) dwelling, which you find so light (and handy) when you travel and when you stay (in your travels); and of their wool, fur, and hair (sheep wool, camel fur, and goat hair), furnishings and articles of convenience (e.g. carpets, blankets), comfort for a while. (16:80) — Translation by Hilali-Khan",
    "explanationFr": "Allah a fait de vos maisons le lieu de votre séjour habituel et de votre repos, de même qu’Il a fait de vos tentes, confectionnées à partir des peaux de vos bêtes, des habitations légères à transporter et faciles à dresser. A partir de leur laine, de leur crin et de leur poil, vous confectionnez également des objets dont vous faites usage un certain temps. (16:80) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَقُل رَّبِّ أَنزِلۡنِي مُنزَلٗا مُّبَارَكٗا وَأَنتَ خَيۡرُ ٱلۡمُنزِلِينَ ٢٩﴾",
    "latin": "❝Waqul rabbi anzilnī munzalan mubārakan wa-anta khayrul-munzilīn.❞",
    "explanationEs": "Y di: “¡Señor mío! Hazme llegar a un destino bendito, pues Tú eres Quien mejor hace llegar a destino”. (23:29) — Traducción de Isa García",
    "note": "المؤمنون ٢٩",
    "noteEs": "Corán 23:29",
    "noCounter": true,
    "explanationEn": "And say: \"My Lord! Cause me to land at a blessed landing-place, for You are the Best of those who bring to land.\" (23:29) — Translation by Hilali-Khan",
    "explanationFr": "Tu diras aussi :  Seigneur ! Fais-nous débarquer en une terre bénie. Car Toi seul peux nous faire arriver à bon port ! (23:29) — Traduction de Rashid Maash"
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
    "text": "﴿وَإِذۡ قَالَ إِبۡرَٰهِـۧمُ رَبِّ ٱجۡعَلۡ هَٰذَا بَلَدًا ءَامِنٗا وَٱرۡزُقۡ أَهۡلَهُۥ مِنَ ٱلثَّمَرَٰتِ مَنۡ ءَامَنَ مِنۡهُم بِٱللَّهِ وَٱلۡيَوۡمِ ٱلۡأٓخِرِۚ قَالَ وَمَن كَفَرَ فَأُمَتِّعُهُۥ قَلِيلٗا ثُمَّ أَضۡطَرُّهُۥٓ إِلَىٰ عَذَابِ ٱلنَّارِۖ وَبِئۡسَ ٱلۡمَصِيرُ ١٢٦﴾",
    "latin": "❝Wa-idh qāla ibrāhimu rabbijʿal hādhā baladan āminan warzuq ahlahū minath-thamarāti man āmana minhum bil-lāhi wal-yawmil-ākhir qāla waman kafara fa-umattiʿuhū qalīlan thumma aḍṭarruhū ilā ʿadhābin-nār wabiʾsal-maṣīr.❞",
    "explanationEs": "Y [recuerden] cuando Abraham dijo: “¡Señor mío! Haz de esta ciudad [La Meca] un lugar seguro, y beneficia con frutos a los pobladores que creen en Dios y en el Día del Juicio Final”. Dijo [Dios]: “[Pero] al que rechace la verdad lo dejaré disfrutar por un tiempo, y después lo conduciré al castigo del Fuego. ¡Qué pésimo destino!” (2:126) — Traducción de Isa García",
    "note": "البقرة ١٢٦",
    "noteEs": "Corán 2:126",
    "noCounter": true,
    "explanationEn": "And (remember) when Ibrâhîm (Abraham) said, \"My Lord, make this city (Makkah) a place of security and provide its people with fruits, such of them as believe in Allâh and the Last Day.\" He (Allâh) answered: \"As for him who disbelieves, I shall leave him in contentment for a while, then I shall compel him to the torment of the Fire, and worst indeed is that destination!\" (2:126) — Translation by Hilali-Khan",
    "explanationFr": "Abraham implora :  Veuille, Seigneur, faire de ce pays un sanctuaire et accorder des produits de la terre à ceux de ses habitants qui croient en Allah et au Jour dernier !  Allah dit :  Quant à ceux qui rejetteront la foi, Je les laisserai jouir quelque temps de cette vie avant de leur imposer les tourments de l’Enfer. Et quelle horrible demeure ! (2:126) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَقُل رَّبِّ أَدۡخِلۡنِي مُدۡخَلَ صِدۡقٖ وَأَخۡرِجۡنِي مُخۡرَجَ صِدۡقٖ وَٱجۡعَل لِّي مِن لَّدُنكَ سُلۡطَٰنٗا نَّصِيرٗا ٨٠﴾",
    "latin": "❝Waqul rabbi adkhilnī mudkhala ṣidqin wa-akhrijnī mukhraja ṣidqin wajʿal lī min ladunka sulṭānan naṣīrā.❞",
    "explanationEs": "Di: “¡Señor mío! Concédeme una entrada y una salida dignas [en todos los asuntos de mi vida], y concédeme los medios para lograr el éxito”. (17:80) — Traducción de Isa García",
    "note": "الإسراء ٨٠",
    "noteEs": "Corán 17:80",
    "noCounter": true,
    "explanationEn": "And say (O Muhammad صلى الله عليه و سلم): My Lord! Let my entry (to the city of Al-Madinah) be good, and (likewise) my exit (from the city of Makkah) be good. And grant me from You an authority to help me (or a firm sign or a proof). (17:80) — Translation by Hilali-Khan",
    "explanationFr": "Dis :  Assure-moi, Seigneur, une entrée des plus dignes et une sortie tout aussi digne. Et accorde-moi une force et des arguments que je puisse opposer à mes adversaires. (17:80) — Traduction de Rashid Maash"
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
    "text": "﴿فِي بُيُوتٍ أَذِنَ ٱللَّهُ أَن تُرۡفَعَ وَيُذۡكَرَ فِيهَا ٱسۡمُهُۥ يُسَبِّحُ لَهُۥ فِيهَا بِٱلۡغُدُوِّ وَٱلۡأٓصَالِ ٣٦﴾",
    "latin": "❝Fī buyūtin adhinal-lāhu an turfaʿa wayudhkara fīhasmuhū yusabbiḥu lahū fīhā bil-ghuduwwi wal-āṣāl.❞",
    "explanationEs": "[Esas hornacinas están] en las casas [de oración] que Dios permitió que fueran erigidas y honradas para que se invoque Su nombre. En ellas Lo glorifican por la mañana y por la tarde. (24:36) — Traducción de Isa García",
    "note": "النور ٣٦",
    "noteEs": "Corán 24:36",
    "noCounter": true,
    "explanationEn": "In houses (mosques) which Allâh has ordered to be raised (to be cleaned, and to be honoured), in them His Name is remembered [i.e. Adhan, Iqamah, Salât (prayers), invocations, recitation of the Qur’ân etc.]. Therein glorify Him (Allah) in the mornings and in the afternoons or the evenings, (24:36) — Translation by Hilali-Khan",
    "explanationFr": "Dans des temples qu’Allah a permis d’élever afin que Son nom y soit invoqué, Lui rendent gloire matin et soir (24:36) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَأَوۡحَيۡنَآ إِلَىٰ مُوسَىٰ وَأَخِيهِ أَن تَبَوَّءَا لِقَوۡمِكُمَا بِمِصۡرَ بُيُوتٗا وَٱجۡعَلُواْ بُيُوتَكُمۡ قِبۡلَةٗ وَأَقِيمُواْ ٱلصَّلَوٰةَۗ وَبَشِّرِ ٱلۡمُؤۡمِنِينَ ٨٧﴾",
    "latin": "❝Wa-awḥaynā ilā mūsā wa-akhīhi an tabawwaʾā liqawmikumā bimiṣra buyūtan wajʿalū buyūtakum qiblatan wa-aqīmuṣ-ṣalāt wabashshiril-muʾminīn.❞",
    "explanationEs": "Le inspiré a Moisés y a su hermano: “Reserven algunas casas en la ciudad para su pueblo. Conviertan sus casas en lugares de culto, y sean constantes en la oración. [Oh, Moisés]: Albricia [con el auxilio de Dios] a todos los creyentes”. (10:87) — Traducción de Isa García",
    "note": "يونس ٨٧",
    "noteEs": "Corán 10:87",
    "noCounter": true,
    "explanationEn": "And We revealed to Mûsâ (Moses) and his brother (saying): \"Provide dwellings for your people in Egypt, and make your dwellings as places for your worship, and perform As-Salât (Iqâmat-as-Salât ), and give glad tidings to the believers.\" (10:87) — Translation by Hilali-Khan",
    "explanationFr": "Nous avons révélé à Moïse et son frère :  Faites dresser en Egypte, pour votre peuple, des tentes orientées vers la direction de la prière que vous accomplirez assidûment. Et fais heureuse annonce aux croyants ! (10:87) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "إِنَّ الشَّيْطَانَ يَنْفِرُ مِنَ الْبَيْتِ الَّذِي تُقْرَأُ فِيهِ سُورَةُ الْبَقَرَةِ",
    "latin": "Innash-shayṭāna yanfiru minal-bayti alladhī tuqraʾu fīhi sūratul-baqarat",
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
    "latin": "Ijʿalū min ṣalātikum fī buyūtikum, walā tattakhidhūhā qubūrā",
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
    "latin": "Idhā dakhalar-rajulu baytahu fadhakaral-lāha ʿinda dukhūlihi waʿinda ṭaʿāmihi dice el Shaytán: lā mabīta lakum walā ʿashāʾ",
    "latinFr": "Idhā dakhalar-rajulu baytahu fadhakaral-lāha ʿinda dukhūlihi waʿinda ṭaʿāmihi le Shaytân dit : lā mabīta lakum walā ʿashāʾ",
    "latinEn": "Idhā dakhalar-rajulu baytahu fadhakaral-lāha ʿinda dukhūlihi waʿinda ṭaʿāmihi the Shaytan says: lā mabīta lakum walā ʿashāʾ",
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
    "latin": "Idhā awayta ilā firāshika faqra āyatal-kursiyy, fa-innahu lan yazāla ʿalayka minal-lāhi ḥāfiẓ, walā yaqrabannaka shayṭānun ḥattā tuṣbiḥ",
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
    "text": "﴿هُنَالِكَ دَعَا زَكَرِيَّا رَبَّهُۥۖ قَالَ رَبِّ هَبۡ لِي مِن لَّدُنكَ ذُرِّيَّةٗ طَيِّبَةًۖ إِنَّكَ سَمِيعُ ٱلدُّعَآءِ ٣٨﴾",
    "latin": "❝Hunālika daʿā zakariyyā rabbahū qāla rabbi hab lī min ladunka dhurriyyatan ṭayyibatā innaka samīʿud-duʿāʾ.❞",
    "explanationEs": "En el templo, Zacarías invocó a su Señor diciendo: “¡Señor mío! Concédeme una descendencia piadosa, Tú escuchas los ruegos”. (3:38) — Traducción de Isa García",
    "note": "آل عمران ٣٨",
    "noteEs": "Corán 3:38",
    "noCounter": true,
    "explanationEn": "At that time Zakariyâ (Zachariya) invoked his Lord, saying: \"O my Lord! Grant me from You, a good offspring. You are indeed the All-Hearer of invocation.\" (3:38) — Translation by Hilali-Khan",
    "explanationFr": "Zacharie invoqua alors son Seigneur :  Accorde-moi Seigneur, par un effet de Ta grâce, une descendance vertueuse. Tu exauces toujours les prières ! (3:38) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبۡ لَنَا مِنۡ أَزۡوَٰجِنَا وَذُرِّيَّٰتِنَا قُرَّةَ أَعۡيُنٖ وَٱجۡعَلۡنَا لِلۡمُتَّقِينَ إِمَامًا ٧٤﴾",
    "latin": "❝Walladhīna yaqūlūna rabbanā hab lanā min azwājinā wadhurriyyātinā qurrata aʿyunin wajʿalnā lil-muttaqīna imāmā.❞",
    "explanationEs": "Aquellos que piden: “¡Señor nuestro! Agrácianos con cónyuges y descendientes que sean un motivo de alegría y tranquilidad para nosotros, y haz que seamos un ejemplo para los que tienen temor [de Dios]”. (25:74) — Traducción de Isa García",
    "note": "الفرقان ٧٤",
    "noteEs": "Corán 25:74",
    "noCounter": true,
    "explanationEn": "And those who say: \"Our Lord! Bestow on us from our wives and our offspring the comfort of our eyes, and make us leaders of the Muttaqûn(the pious. See [2:2]).\" (25:74) — Translation by Hilali-Khan",
    "explanationFr": "ceux qui disent :  Veuille, Seigneur, faire de nos épouses et de nos enfants une source de joie pour nous et faire de nous des modèles de piété. (25:74) — Traduction de Rashid Maash"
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
    "latin": "Idhā mātal-insānunqaṭaʿa ʿanhu ʿamaluhu illā min thalāthat: illā min ṣadaqatin jāriyat, aw ʿilmin yuntafaʿu bih, aw waladin ṣāliḥin yadʿū lah",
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
    "latin": "Kullu mawlūdin yūladu ʿalal-fiṭrat, fa-abawāhu yuhawwidānihi aw yunaṣṣirānihi aw yumajjisānih",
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
    "latin": "Laysa minnā man lam yarḥam ṣaghīranā wayaʿrif ḥaqqa kabīrinā",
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
    "text": "﴿رَبِّ ٱجۡعَلۡنِي مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِيۚ رَبَّنَا وَتَقَبَّلۡ دُعَآءِ ٤٠﴾",
    "latin": "❝Rabbijʿalnī muqīmaṣ-ṣalāti wamin dhurriyyatī rabbanā wataqabbal duʿāʾ.❞",
    "explanationEs": "¡Señor mío! Haz que tanto mis descendientes como yo seamos fervientes practicantes de la oración. ¡Señor nuestro! Concédeme esta súplica. (14:40) — Traducción de Isa García",
    "note": "إبراهيم ٤٠",
    "noteEs": "Corán 14:40",
    "noCounter": true,
    "explanationEn": "\"O my Lord! Make me one who performs As-Salât (Iqâmat-as-Salât ), and (also) from my offspring, our Lord! And accept my invocation. (14:40) — Translation by Hilali-Khan",
    "explanationFr": "Rends-moi, Seigneur, assidu à la prière, ainsi qu’une partie de ma descendance. Veuille, Seigneur, exaucer mon invocation. (14:40) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَوَصَّيۡنَا ٱلۡإِنسَٰنَ بِوَٰلِدَيۡهِ إِحۡسَٰنًاۖ حَمَلَتۡهُ أُمُّهُۥ كُرۡهٗا وَوَضَعَتۡهُ كُرۡهٗاۖ وَحَمۡلُهُۥ وَفِصَٰلُهُۥ ثَلَٰثُونَ شَهۡرًاۚ حَتَّىٰٓ إِذَا بَلَغَ أَشُدَّهُۥ وَبَلَغَ أَرۡبَعِينَ سَنَةٗ قَالَ رَبِّ أَوۡزِعۡنِيٓ أَنۡ أَشۡكُرَ نِعۡمَتَكَ ٱلَّتِيٓ أَنۡعَمۡتَ عَلَيَّ وَعَلَىٰ وَٰلِدَيَّ وَأَنۡ أَعۡمَلَ صَٰلِحٗا تَرۡضَىٰهُ وَأَصۡلِحۡ لِي فِي ذُرِّيَّتِيٓۖ إِنِّي تُبۡتُ إِلَيۡكَ وَإِنِّي مِنَ ٱلۡمُسۡلِمِينَ ١٥﴾",
    "latin": "❝Wawaṣṣaynal-insāna biwālidayhi iḥsānā ḥamalathu ummuhū kurhan wawaḍaʿathu kurhā waḥamluhū wafiṣāluhū thalāthūna shahrā ḥattā idhā balagha ashuddahū wabalagha arbaʿīna sanatan qāla rabbi awziʿnī an ashkura niʿmataka allatī anʿamta ʿalayya waʿalā wālidayya wa-an aʿmala ṣāliḥan tarḍāhu wa-aṣliḥ lī fī dhurriyyatī innī tubtu ilayka wa-innī minal-muslimīn.❞",
    "explanationEs": "Le he ordenado al ser humano hacer el bien a sus padres. Su madre lo ha llevado [en el vientre] con esfuerzo, y con dolor lo dio a luz. El período del embarazo y la lactancia dura treinta meses. Cuando alcance la madurez, al llegar a los cuarenta años, debe decir [en súplica]: “¡Señor mío! Haz que sepa agradecerte los favores que nos has concedido, tanto a mí como a mis padres, y que pueda realizar obras buenas que Te complazcan. Concédeme una descendencia piadosa. Me arrepiento a Ti [de mis pecados] y soy de los musulmanes”. (46:15) — Traducción de Isa García",
    "note": "الأحقاف ١٥",
    "noteEs": "Corán 46:15",
    "noCounter": true,
    "explanationEn": "And We have enjoined on man to be dutiful and kind to his parents. His mother bears him with hardship. And she brings him forth with hardship, and the bearing of him, and the weaning of him is thirty months, till when he attains full strength and reaches forty years, he says: \"My Lord! Grant me the power and ability that I may be grateful for Your Favour which You have bestowed upon me and upon my parents, and that I may do righteous good deeds, such as please You, and make my offspring good. Truly, I have turned to You in repentance, and truly, I am one of the Muslims (submitting to Your Will).\" (46:15) — Translation by Hilali-Khan",
    "explanationFr": "Nous avons ordonné à l’homme de bien traiter ses père et mère. Sa mère le porte dans la douleur et l’enfante dans la douleur. Sa gestation et son allaitement s’étalent sur une période de trente mois jusqu’à son sevrage. Lorsque, à l’âge de quarante ans, il atteint sa pleine maturité, il dit :  Fais, Seigneur, que je Te rende grâce des bienfaits dont Tu m’as comblé, ainsi que mes père et mère, et que j’accomplisse les œuvres qui Te sont agréables. Accorde-moi une descendance vertueuse. Je reviens à Toi repentant et suis de ceux qui Te sont entièrement soumis. (46:15) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "كُلُّكُمْ رَاعٍ، وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ… وَالرَّجُلُ رَاعٍ فِي أَهْلِهِ وَهُوَ مَسْؤُولٌ عَنْ رَعِيَّتِهِ",
    "latin": "Kullukum rāʿ, wakullukum masʾūlun ʿan raʿiyyatihi war-rajulu rāʿin fī ahlihi wahuwa masʾūlun ʿan raʿiyyatih",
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
    "latin": "Murū awlādakum biṣ-ṣalāti wahum abnāʾu sabʿi sinīn, waḍribūhum ʿalayhā wahum abnāʾu ʿashr, wafarriqū baynahum fil-maḍājiʿ",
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
    "latin": "Thalāthu daʿawātin mustajābātun lā shakka fīhinn: daʿwatul-wālid, wadaʿwatul-musāfir, wadaʿwatul-maẓlūm",
    "explanationEs": "«Tres súplicas son respondidas sin duda: la del padre, la del viajero y la del oprimido».",
    "note": "الترمذي ١٩٠٥ · حسن",
    "noteEs": "Tirmidhi 1905 · hasan",
    "noteAfter": "فَاحْرِصْ أَنْ تَدْعُوَ لِأَبْنَائِكَ وَلَا تَدْعُ عَلَيْهِمْ.",
    "noteAfterEs": "Procura suplicar por tus hijos y nunca contra ellos.",
    "noCounter": true,
    "noteAfterFr": "Efforce-toi d’invoquer en faveur de tes enfants et jamais contre eux.",
    "noteAfterEn": "Make an effort to supplicate for your children and never against them."
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "فَاتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ",
    "latin": "Fāttaqul-lāha waʿdilū bayna awlādikum",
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
    "text": "﴿وَمِنۡ ءَايَٰتِهِۦٓ أَنۡ خَلَقَ لَكُم مِّنۡ أَنفُسِكُمۡ أَزۡوَٰجٗا لِّتَسۡكُنُوٓاْ إِلَيۡهَا وَجَعَلَ بَيۡنَكُم مَّوَدَّةٗ وَرَحۡمَةًۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَتَفَكَّرُونَ ٢١﴾",
    "latin": "❝Wamin āyātihī an khalaqa lakum min anfusikum azwājan litaskunū ilayhā wajaʿala baynakum mawaddatan waraḥmatā inna fī dhālika la-yātin liqawmin yatafakkarūn.❞",
    "explanationEs": "Entre Sus signos está haber creado cónyuges de entre ustedes para que encuentren sosiego, y dispuso entre ustedes amor y misericordia. En ello hay signos para quienes reflexionan. (30:21) — Traducción de Isa García",
    "note": "الروم ٢١",
    "noteEs": "Corán 30:21",
    "noCounter": true,
    "explanationEn": "And among His Signs is this, that He created for you wives from among yourselves, that you may find repose in them, and He has put between you affection and mercy. Verily, in that are indeed signs for a people who reflect. (30:21) — Translation by Hilali-Khan",
    "explanationFr": "Un autre signe de Sa toute-puissance est d’avoir créé pour vous des épouses de votre espèce auprès desquelles vous goûtez au repos et d’avoir fait naître entre vous affection et tendresse. Voilà bien des signes pour des hommes capables de les méditer. (30:21) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ لَا يَحِلُّ لَكُمۡ أَن تَرِثُواْ ٱلنِّسَآءَ كَرۡهٗاۖ وَلَا تَعۡضُلُوهُنَّ لِتَذۡهَبُواْ بِبَعۡضِ مَآ ءَاتَيۡتُمُوهُنَّ إِلَّآ أَن يَأۡتِينَ بِفَٰحِشَةٖ مُّبَيِّنَةٖۚ وَعَاشِرُوهُنَّ بِٱلۡمَعۡرُوفِۚ فَإِن كَرِهۡتُمُوهُنَّ فَعَسَىٰٓ أَن تَكۡرَهُواْ شَيۡـٔٗا وَيَجۡعَلَ ٱللَّهُ فِيهِ خَيۡرٗا كَثِيرٗا ١٩﴾",
    "latin": "❝Yā ayyuhā alladhīna āmanū lā yaḥillu lakum an tarithun-nisāʾa karhā walā taʿḍulūhunna litadhhabū bibaʿḍi mā ātaytumūhunna illā an yaʾtīna bifāḥishatin mubayyinat waʿāshirūhunna bil-maʿrūf fa-in karihtumūhunna faʿasā an takrahū shayʾan wayajʿalal-lāhu fīhi khayran kathīrā.❞",
    "explanationEs": "¡Oh, creyentes! Quedan abolidas las costumbres [paganas preislámicas] de heredar a las mujeres como un objeto y de obligarlas a casarse y retenerlas por la fuerza para recuperar parte de lo que les habían dado, a menos que ellas cometan un acto de inmoralidad. En lugar de eso, traten amablemente a las mujeres en la convivencia. Y si algo de ellas les llegara a disgustar [sean tolerantes], puede ser que les desagrade algo en lo que Dios ha puesto un bien para ustedes. (4:19) — Traducción de Isa García",
    "note": "النساء ١٩",
    "noteEs": "Corán 4:19",
    "noCounter": true,
    "explanationEn": "O you who believe! You are forbidden to inherit women against their will; and you should not treat them with harshness, that you may take away part of the Mahr you have given them, unless they commit open illegal sexual intercourse; and live with them honourably. If you dislike them, it may be that you dislike a thing and Allâh brings through it a great deal of good. (4:19) — Translation by Hilali-Khan",
    "explanationFr": "Vous qui croyez ! Il ne vous est pas permis de recevoir les femmes en héritage contre leur gré, ni de porter préjudice à vos épouses dans le but de récupérer une partie des biens que vous leur avez accordés, à moins qu’elles ne commettent une abomination prouvée. Veillez, au contraire, à vous comporter convenablement envers vos épouses. Et si vous éprouvez de l’aversion pour elles, sachez que vous pouvez avoir en aversion une chose dans laquelle Allah a placé une grande bénédiction. (4:19) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    "latin": "Khayrukum khayrukum li-ahlih, wa-anā khayrukum li-ahlī",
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
    "latin": "Istawṣū bin-nisāʾi khayrā",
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
    "latin": "Akmalul-muʾminīna īmānan aḥsanuhum khuluqā, wakhiyārukum khiyārukum linisāʾihim",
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
    "latin": "Lā yafrak muʾminun muʾminatā, in kariha minhā khuluqan raḍiya minhā ākhar",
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
    "latin": "Allāhumma allif bayna qalbī waqalbi zawjī, wa-aṣliḥ mā baynanā, wajʿal baynanā mawaddatan waraḥmatā, wa-adhhib ʿannal-jafāʾa wal-khiṣām, warzuqnā ḥusnal-iṣghāʾi walīnal-kalām, wajʿal baytanā sakanan yasurrunā wayurḍīka ʿannā.",
    "explanationEs": "«¡Oh Dios! Une mi corazón y el de mi pareja, arregla lo que hay entre nosotros, pon entre nosotros cariño y misericordia, aparta de nosotros la frialdad y la disputa, concédenos saber escucharnos y suavidad al hablar, y haz de nuestro hogar un lugar de sosiego que nos alegre y que Te complazca».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ إِنَّ بَيْنَنَا مَا لَا يَعْلَمُهُ إِلَّا أَنْتَ، فَأَعِنِّي عَلَى الصَّبْرِ وَالْعَفْوِ وَالتَّغَافُلِ، وَافْتَحْ لِي بَابَ الْحِوَارِ الْهَادِئِ مَعَ شَرِيكِ حَيَاتِي، وَاحْفَظْ بَيْتَنَا مِنْ كَيْدِ الشَّيْطَانِ الَّذِي يَسْعَى لِلتَّفْرِيقِ بَيْنَ الْمَرْءِ وَزَوْجِهِ.",
    "latin": "Rabbi inna baynanā mā lā yaʿlamuhu illā ant, fa-aʿinnī ʿalaṣ-ṣabri wal-ʿafwi wat-taghāful, waftaḥ lī bābal-ḥiwāril-hādiʾi maʿa sharīki ḥayātī, waḥfaẓ baytanā min kaydish-shayṭāni alladhī yasʿā lil-tafrīqi baynal-marʾi wazawjih.",
    "explanationEs": "«Señor mío, entre nosotros hay cosas que solo Tú conoces: ayúdame a tener paciencia, a perdonar y a pasar por alto, ábreme la puerta de un diálogo sereno con mi pareja y protege nuestro hogar de la artimaña de Shaitán, que procura separar al hombre de su esposa».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَصْلِحْنِي لِزَوْجِي وَأَصْلِحْهُ لِي، وَأَلْهِمْنَا أَدَاءَ حُقُوقِ بَعْضِنَا بِإِحْسَانٍ، وَارْزُقْنَا الرِّضَا بِمَا قَسَمْتَ، وَاجْعَلْنَا لِبَعْضِنَا سَنَدًا فِي الشِّدَّةِ وَأُنْسًا فِي الرَّخَاءِ، وَاجْمَعْنَا عَلَى الْخَيْرِ فِي الدُّنْيَا وَالْآخِرَةِ.",
    "latin": "Allāhumma aṣliḥnī lizawjī wa-aṣliḥhu lī, wa-alhimnā adāʾa ḥuqūqi baʿḍinā bi-iḥsān, warzuqnar-riḍā bimā qasamt, wajʿalnā libaʿḍinā sanadan fish-shiddati wa-unsan fir-rakhāʾ, wajmaʿnā ʿalal-khayri fid-dunyā wal-ākhirat.",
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
    "text": "﴿إِنَّمَا ٱلۡمُؤۡمِنُونَ إِخۡوَةٞ فَأَصۡلِحُواْ بَيۡنَ أَخَوَيۡكُمۡۚ وَٱتَّقُواْ ٱللَّهَ لَعَلَّكُمۡ تُرۡحَمُونَ ١٠﴾",
    "latin": "❝Innamal-muʾminūna ikhwatun fa-aṣliḥū bayna akhawaykum wattaqul-lāha laʿallakum turḥamūn.❞",
    "explanationEs": "Los creyentes son hermanos entre sí; reconcilien a sus hermanos y tengan temor de Dios para que Él les tenga misericordia. (49:10) — Traducción de Isa García",
    "note": "الحجرات ١٠",
    "noteEs": "Corán 49:10",
    "noCounter": true,
    "explanationEn": "The believers are nothing else than brothers (in Islâmic religion). So make reconciliation between your brothers, and fear Allâh, that you may receive mercy. (49:10) — Translation by Hilali-Khan",
    "explanationFr": "En réalité, les croyants sont des frères. Réconciliez donc vos frères ! Craignez Allah de manière à être touchés par Sa grâce ! (49:10) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِنِ ٱمۡرَأَةٌ خَافَتۡ مِنۢ بَعۡلِهَا نُشُوزًا أَوۡ إِعۡرَاضٗا فَلَا جُنَاحَ عَلَيۡهِمَآ أَن يُصۡلِحَا بَيۡنَهُمَا صُلۡحٗاۚ وَٱلصُّلۡحُ خَيۡرٞۗ وَأُحۡضِرَتِ ٱلۡأَنفُسُ ٱلشُّحَّۚ وَإِن تُحۡسِنُواْ وَتَتَّقُواْ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعۡمَلُونَ خَبِيرٗا ١٢٨﴾",
    "latin": "❝Wa-inimraʾatun khāfat min baʿlihā nushūzan aw iʿrāḍan falā junāḥa ʿalayhimā an yuṣliḥā baynahumā ṣulḥā waṣ-ṣulḥu khayr wa-uḥḍiratil-anfusush-shuḥḥ wa-in tuḥsinū watattaqū fa-innal-lāha kāna bimā taʿmalūna khabīrā.❞",
    "explanationEs": "Si una mujer teme de su marido maltrato o rechazo, no incurrirán en falta si ambos llegan a un acuerdo, pues un acuerdo [justo] es lo mejor. El alma es propensa a la avaricia, pero si hacen el bien y tienen temor de Dios, sepan que Dios sabe bien cuanto hacen. (4:128) — Traducción de Isa García",
    "note": "النساء ١٢٨",
    "noteEs": "Corán 4:128",
    "noCounter": true,
    "explanationEn": "And if a woman fears cruelty or desertion on her husband’s part, there is no sin on them both if they make terms of peace between themselves; and making peace is better. And human inner-selves are swayed by greed. But if you do good and keep away from evil, verily, Allâh is Ever Well-Acquainted with what you do. (4:128) — Translation by Hilali-Khan",
    "explanationFr": "Si une femme se sent dédaignée ou délaissée par son époux, l’un et l’autre ne commettent aucun péché s’ils parviennent à un arrangement. Il est d’ailleurs toujours préférable de trouver un compromis, bien que l’homme soit par nature égoïste. Mais si, redoutant d’être injustes, vous vous montrez bienveillants, sachez qu’Allah est parfaitement informé de votre comportement. (4:128) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "أَلَا أُخْبِرُكُمْ بِأَفْضَلَ مِنْ دَرَجَةِ الصِّيَامِ وَالصَّلَاةِ وَالصَّدَقَةِ؟ قَالُوا: بَلَى. قَالَ: إِصْلَاحُ ذَاتِ الْبَيْنِ",
    "latin": "Alā ukhbirukum bi-afḍala min darajatiṣ-ṣiyāmi waṣ-ṣalāti waṣ-ṣadaqat? Dijeron: Sí. Él dijo: iṣlāḥu dhātil-bayn",
    "latinFr": "Alā ukhbirukum bi-afḍala min darajatiṣ-ṣiyāmi waṣ-ṣalāti waṣ-ṣadaqat? Ils dirent : Oui. Il dit : iṣlāḥu dhātil-bayn",
    "latinEn": "Alā ukhbirukum bi-afḍala min darajatiṣ-ṣiyāmi waṣ-ṣalāti waṣ-ṣadaqat? They said: Yes. He said: iṣlāḥu dhātil-bayn",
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
    "latin": "Laysal-wāṣilu bil-mukāfiʾ, walākinnal-wāṣila alladhī idhā quṭiʿat raḥimuhu waṣalahā",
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
    "latin": "Lā yadkhulul-jannata qāṭiʿ",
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
    "latin": "Walā taḥāsadū, walā tabāghaḍū, walā tadābarū, wakūnū ʿibādal-lāhi ikhwānā",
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
    "latin": "Allāhumma yā muṣliḥal-qulūb, aṣliḥ dhāta bayninā fī usratinā, wajmaʿ shamlanā baʿdal-furqat, wanziʿ min ṣudūrinā kulla ghillin waḥiqd, wajʿalnā ikhwatan mutaḥābbīna natasāmaḥu wanataʿāwanu walā yanqaṭiʿu baynanal-wudd.",
    "explanationEs": "«¡Oh Dios, que reconcilias los corazones! Arregla lo que hay entre nosotros en nuestra familia, reúne lo que se dispersó, arranca de nuestros pechos todo rencor y resentimiento y haznos hermanos que se quieren, se perdonan, se ayudan y no pierden nunca el afecto».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "رَبِّ هَوِّنْ عَلَيَّ مَا أَلْقَاهُ مِنْ أَهْلِي، وَأَعِنِّي عَلَى أَنْ أَصِلَ مَنْ قَطَعَنِي وَأُعْطِيَ مَنْ حَرَمَنِي وَأَعْفُوَ عَمَّنْ ظَلَمَنِي، وَلَا تَجْعَلْ خِلَافَاتِنَا تَهْدِمُ مَا بَنَيْنَاهُ، وَاحْفَظْ لِسَانِي مِنْ كَلِمَةٍ تُؤْذِي وَقَلْبِي مِنْ قَسْوَةٍ.",
    "latin": "Rabbi hawwin ʿalayya mā alqāhu min ahlī, wa-aʿinnī ʿalā an aṣila man qaṭaʿanī wa-uʿṭiya man ḥaramanī wa-aʿfuwa ʿamman ẓalamanī, walā tajʿal khilāfātinā tahdimu mā banaynāh, waḥfaẓ lisānī min kalimatin tuʾdhī waqalbī min qaswat.",
    "explanationEs": "«Señor mío, alivia lo que me toca vivir con mi familia; ayúdame a unir a quien me corta, a dar a quien me priva y a perdonar a quien me perjudica; que nuestras diferencias no destruyan lo que hemos construido, y guarda mi lengua de la palabra que hiere y mi corazón de la dureza».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْحِكْمَةَ فِي التَّعَامُلِ مَعَ أَهْلِي، وَالصَّبْرَ عَلَى طِبَاعِهِمْ، وَالْعَدْلَ فِيمَا بَيْنَنَا، فَاهْدِهِمْ إِلَى الْحَقِّ وَاهْدِنِي، وَاجْعَلْ مَا بَيْنَنَا مُصَالَحَةً تُرْضِيكَ، وَاحْفَظْ أُسْرَتَنَا مِنْ نَزَغَاتِ الشَّيْطَانِ وَوَسَاوِسِهِ.",
    "latin": "Allāhumma innī asʾalukal-ḥikmata fit-taʿāmuli maʿa ahlī, waṣ-ṣabra ʿalā ṭibāʿihim, wal-ʿadla fīmā baynanā, fahdihim ilal-ḥaqqi wahdinī, wajʿal mā baynanā muṣālaḥatan turḍīk, waḥfaẓ usratanā min nazaghātish-shayṭāni wawasāwisih.",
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
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قَالَا رَبَّنَا ظَلَمۡنَآ أَنفُسَنَا وَإِن لَّمۡ تَغۡفِرۡ لَنَا وَتَرۡحَمۡنَا لَنَكُونَنَّ مِنَ ٱلۡخَٰسِرِينَ ٢٣﴾",
    "latin": "❝Qālā rabbanā ẓalamnā anfusanā wa-in lam taghfir lanā watarḥamnā lanakūnanna minal-khāsirīn.❞",
    "explanationEs": "Ellos dijeron [arrepentidos]: “¡Señor nuestro! Hemos sido injustos con nosotros mismos; si no nos perdonas y no nos tienes misericordia, seremos de los perdidos”. (7:23) — Traducción de Isa García",
    "note": "الأعراف ٢٣",
    "noteEs": "Corán 7:23",
    "noCounter": true,
    "explanationEn": "They said: \"Our Lord! We have wronged ourselves. If You forgive us not, and bestow not upon us Your Mercy, we shall certainly be of the losers.\" (7:23) — Translation by Hilali-Khan",
    "explanationFr": "Ils dirent :  Seigneur ! Nous avons été injustes envers nous-mêmes. Si Tu nous refuses Ton pardon et nous prives de Ta miséricorde, nous serons à jamais perdus. (7:23) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَمَا كَانَ قَوۡلَهُمۡ إِلَّآ أَن قَالُواْ رَبَّنَا ٱغۡفِرۡ لَنَا ذُنُوبَنَا وَإِسۡرَافَنَا فِيٓ أَمۡرِنَا وَثَبِّتۡ أَقۡدَامَنَا وَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ١٤٧﴾",
    "latin": "❝Wamā kāna qawlahum illā an qālū rabbanaghfir lanā dhunūbanā wa-isrāfanā fī amrinā wathabbit aqdāmanā wanṣurnā ʿalal-qawmil-kāfirīn.❞",
    "explanationEs": "No pronunciaban otras palabras más que: “¡Señor nuestro! Perdona nuestros pecados y nuestros excesos. Afirma nuestros pasos y concédenos el triunfo sobre los que rechazan la verdad”. (3:147) — Traducción de Isa García",
    "note": "آل عمران ١٤٧",
    "noteEs": "Corán 3:147",
    "noCounter": true,
    "explanationEn": "And they said nothing but: \"Our Lord! Forgive us our sins and our transgressions (in keeping our duties to You), establish our feet firmly, and give us victory over the disbelieving folk.\" (3:147) — Translation by Hilali-Khan",
    "explanationFr": "Ces hommes n’avaient que ces mots à la bouche :  Veuille, Seigneur, nous pardonner nos péchés et nos excès, raffermir nos pas et nous faire triompher des impies ! (3:147) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    "explanationEs": "¡Oh, Allah! Tú eres mi Señor, no hay divinidad digna de adoración excepto Tú. Tú me has creado y yo soy Tu siervo. Me mantengo fiel a Tu pacto y a Tu promesa tanto como puedo.\n\nMe refugio en Ti del mal de lo que he hecho. Reconozco ante Ti Tus bendiciones sobre mí y reconozco mis pecados. Así que perdóname, pues nadie puede perdonar los pecados excepto Tú.",
    "latin": "Allāhumma anta Rabbī lā ilāha illā ant, khalaqtanī wa anā ʿabduk, wa anā ʿalā ʿahdika wa waʿdika mā staṭaʿtu, aʿūdhu bika min sharri mā ṣanaʿtu, abūʾu laka bi-niʿmatika ʿalayya, wa abūʾu laka bi-dhanbī faghfir lī fa-innahū lā yaghfirudh-dhunūba illā ant.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ٦٣٠٦",
    "noteEs": "Bujari 6306",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي، وَخَطَئِي وَعَمْدِي، وَكُلُّ ذَلِكَ عِنْدِي، اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، وَأَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    "explanationEs": "¡Oh, Allah! Perdona mis errores y mi ignorancia, mis excesos en mis asuntos y aquello que Tú sabes mejor que yo.\n¡Oh, Allah! Perdona lo que hago en serio y en broma, mis equivocaciones y mis acciones intencionadas, pues todo ello forma parte de mí.\n¡Oh, Allah! Perdona lo que he hecho anteriormente y lo que haga después, lo que he ocultado y lo que he manifestado, y aquello que Tú sabes mejor que yo.\nTú eres Quien adelanta y Quien retrasa, y Tú tienes poder sobre todas las cosas.",
    "latin": "Allāhumma-ghfir lī khaṭīʾatī wa-jahlī, wa-isrāfī fī amrī, wa-mā anta aʿlamu bihi minnī. Allāhumma-ghfir lī jiddī wa-hazlī, wa-khaṭaʾī wa-ʿamdī, wa-kullu dhālika ʿindī. Allāhumma-ghfir lī mā qaddamtu wa-mā akhkhartu, wa-mā asrartu wa-mā aʿlantu, wa-mā anta aʿlamu bihi minnī. Anta-l-muqaddimu wa-anta-l-muʾakhkhiru, wa-anta ʿalā kulli shayʾin qadīr.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ٦٣٩٩ ومسلم",
    "noteEs": "Bujari 6399 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ",
    "latin": "Allāhummaghfir lī dhanbī kullah, diqqahu wajillah, wa-awwalahu wākhirah, waʿalāniyatahu wasirrah",
    "explanationEs": "«¡Oh Dios! Perdóname todos mis pecados, los pequeños y los grandes, los primeros y los últimos, los públicos y los ocultos».",
    "note": "مسلم ٤٨٣",
    "noteEs": "Muslim 483",
    "noteBefore": "يُقَالُ فِي السُّجُودِ:",
    "noteBeforeEs": "Se dice en la postración:",
    "noCounter": true,
    "noteBeforeFr": "On le dit en prosternation :",
    "noteBeforeEn": "Said in prostration:"
   },
   {
    "itemNumber": 6,
    "text": "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ.",
    "explanationEs": "¡Señor mío! Perdóname y acepta mi arrepentimiento, pues ciertamente Tú eres Quien acepta el arrepentimiento, el Misericordioso.",
    "latin": "Rabbigh-fir lī wa tub ʿalay, innaka Antat-Tawwābur-Raḥīm.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود ١٥١٦ · صحيح",
    "noteEs": "Abu Dawud 1516 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ ارْزُقْنِي تَوْبَةً صَادِقَةً قَبْلَ فَوَاتِ الْأَوَانِ، وَأَصْلِحْ لِي دِينِي وَدُنْيَايَ وَآخِرَتِي. اللَّهُمَّ اغْفِرْ لِي ذُنُوبِي كُلَّهَا، مَا عَلِمْتُ مِنْهَا وَمَا لَمْ أَعْلَمْ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ. وَأَعِنِّي عَلَى أَدَاءِ الْحُقُوقِ وَتَرْكِ الْمَظَالِمِ وَإِصْلَاحِ مَا أَسْتَطِيعُ إِصْلَاحَهُ. اللَّهُمَّ اجْعَلْ خَيْرَ أَيَّامِي آخِرَهَا، وَخَيْرَ أَعْمَالِي خَوَاتِيمَهَا، وَاجْعَلْ لِقَاءَكَ غَايَةَ رَجَائِي، وَارْزُقْنِي حُسْنَ الْخَاتِمَةِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَسْأَلَةِ، وَخَيْرَ الدُّعَاءِ، وَخَيْرَ النَّجَاحِ، وَخَيْرَ الْعَمَلِ، وَخَيْرَ الثَّوَابِ، وَخَيْرَ الْحَيَاةِ، وَخَيْرَ الْمَمَاتِ، وَثَبِّتْنِي، وَثَقِّلْ مَوَازِينِي، وَحَقِّقْ إِيمَانِي، وَارْفَعْ دَرَجَتِي، وَتَقَبَّلْ صَلَاتِي، وَاغْفِرْ خَطِيئَتِي، وَأَسْأَلُكَ الدَّرَجَاتِ الْعُلَى مِنَ الْجَنَّةِ.",
    "explanationEs": "¡Oh Allah! Concédeme un arrepentimiento sincero antes de que sea demasiado tarde, y corrige mi religión, mi vida mundana y mi vida futura. Perdona todos mis pecados, los que conozco y los que desconozco, los que he ocultado y los que he hecho públicos. Ayúdame a cumplir los derechos de los demás, abandonar las injusticias y reparar todo aquello que esté a mi alcance. Haz que mis últimos días sean los mejores de mi vida y que mis últimas obras sean las mejores. Haz que el encuentro Contigo sea la culminación de mi esperanza y concédeme un buen final. Oh Allah, Te pido lo mejor que se puede pedir, la mejor súplica, el mejor logro, la mejor obra, la mejor recompensa, la mejor vida y la mejor muerte. Dame firmeza, haz pesada mi balanza, realiza mi fe, eleva mi rango, acepta mi oración y perdona mi falta; y Te pido los grados más altos del Paraíso.",
    "latin": "Allāhumma urzuqnī tawbatan ṣādiqatan qabla fawāti al-awān, wa-aṣliḥ lī dīnī wa-dunyāya wa-ākhiratī. Allāhumm-aghfir lī dhunūbī kullahā, mā ʿalimtu minhā wa-mā lam aʿlam, wa-mā asrartu wa-mā aʿlantu. Wa-aʿinnī ʿalā adāʾi al-ḥuqūqi wa-tarki al-maẓālimi wa-iṣlāḥi mā astaṭīʿu iṣlāḥah. Allāhumm-ajʿal khayra ayyāmī ākhirahā, wa-khayra aʿmālī khawātīmahā, wajʿal liqāʾaka ghāyata rajāʾī, warzuqnī ḥusna al-khātimah. Allāhumma innī asʾaluka khayra al-masʾalah, wa khayra ad-duʿāʾ, wa khayra an-najāḥ, wa khayra al-ʿamal, wa khayra ath-thawāb, wa khayra al-ḥayāh, wa khayra al-mamāt, wa thabbitnī, wa thaqqil mawāzīnī, wa ḥaqqiq īmānī, wa-rfaʿ darajatī, wa taqabbal ṣalātī, wa-ghfir khaṭīʾatī, wa asʾaluka ad-darajāti al-ʿulā mina al-jannah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "إِلَهِي، إِنْ لَمْ تَغْفِرْ لِي فَمَنْ يَغْفِرُ لِي؟ وَإِنْ لَمْ تَرْحَمْنِي فَمَنْ يَرْحَمُنِي؟ وَإِنْ لَمْ تَقْبَلْ تَوْبَتِي فَبِمَنْ أَعُوذُ وَإِلَى مَنْ أَلْجَأُ؟ أَنْتَ الْغَفُورُ الرَّحِيمُ، وَأَنْتَ التَّوَّابُ الْكَرِيمُ، وَأَنْتَ الَّذِي تَدْعُو عِبَادَكَ إِلَى التَّوْبَةِ وَتَفْتَحُ لَهُمْ أَبْوَابَ الرَّحْمَةِ. جِئْتُكَ بِقَلْبٍ يَعْرِفُ تَقْصِيرَهُ، وَنَفْسٍ تَرْجُو عَفْوَكَ، وَعَيْنٍ تَسْأَلُكَ أَنْ تَغْفِرَ لَهَا مَا نَظَرَتْ إِلَيْهِ مِنْ حَرَامٍ، وَلِسَانٍ يَسْتَغْفِرُكَ مِمَّا قَالَ مِنْ بَاطِلٍ. فَاقْبَلْ إِنَابَتِي، وَأَصْلِحْ مَا فَسَدَ مِنْ أَمْرِي، وَأَعِنِّي عَلَى أَنْ لَا أَعُودَ إِلَى الذَّنْبِ بَعْدَ أَنْ عَرَفْتُ قُبْحَهُ. إِنْ أَخْطَأْتُ فَأَنَا عَبْدٌ ضَعِيفٌ، وَإِنْ أَحْسَنْتُ فَبِفَضْلِكَ وَتَوْفِيقِكَ، فَلَكَ الْحَمْدُ فِي الْحَالَيْنِ. لَا تَجْعَلْنِي أَسْتَخِفُّ بِالْمَعْصِيَةِ، وَلَا أَغْتَرُّ بِالطَّاعَةِ، وَلَا أَقْنَطُ مِنَ الْمَغْفِرَةِ. وَإِذَا دَعَوْتُكَ فَاجْعَلْ دُعَائِي خَالِصًا، وَإِذَا اسْتَغْفَرْتُكَ فَاجْعَلِ اسْتِغْفَارِي صَادِقًا، وَإِذَا وَعَدْتُكَ بِالتَّوْبَةِ فَأَعِنِّي عَلَى الْوَفَاءِ. وَارْزُقْنِي قَلْبًا سَلِيمًا، وَعَمَلًا مُتَقَبَّلًا، وَرِزْقًا طَيِّبًا، وَخَاتِمَةً حَسَنَةً، وَرَحْمَةً تَسَعُنِي يَوْمَ أَلْقَاكَ.",
    "explanationEs": "¡Dios mío! Si no me perdonas, ¿quién podrá perdonarme? Si no tienes misericordia de mí, ¿quién la tendrá? Y si no aceptas mi arrepentimiento, ¿en quién me refugio y a quién acudo? Tú eres el Perdonador, el Misericordioso; Tú eres Quien acepta el arrepentimiento, el Generoso; Tú eres Quien llama a Sus siervos al arrepentimiento y les abre las puertas de la misericordia. He venido a Ti con un corazón que reconoce su falta, un alma que espera Tu perdón, unos ojos que Te piden perdón por lo que miraron de lo ilícito y una lengua que Te pide perdón por lo que dijo de falsedad. Acepta mi retorno, rectifica lo que se ha corrompido de mi asunto y ayúdame a no volver al pecado después de haber conocido su fealdad. Si yerro, soy un siervo débil; y si hago el bien, es por Tu favor y Tu éxito, así que Tuya es la alabanza en ambos casos. No permitas que menosprecie la desobediencia, ni que me envanezca por la obediencia, ni que desespere del perdón. Cuando Te invoque, haz mi súplica sincera; cuando Te pida perdón, haz mi petición veraz; y cuando Te prometa arrepentimiento, ayúdame a cumplirlo. Concédeme un corazón sano, obras aceptadas, sustento puro, un buen final y una misericordia que me abarque el día en que Te encuentre.",
    "latin": "Ilāhī, in lam taghfir lī fa-man yaghfir lī? Wa in lam tarḥamnī fa-man yarḥamunī? Wa in lam taqbal tawbatī fa-biman aʿūdhu wa ilā man aljaʾu? Antal-Ghafūrur-Raḥīm, wa Antat-Tawwābul-Karīm, wa Anta alladhī tadʿū ʿibādaka ilat-tawbati wa taftaḥu lahum abwābar-raḥmah. Jiʾtuka biqalbin yaʿrifu taqṣīrah, wa nafsin tarjū ʿafwak, wa ʿaynin tasʾaluka an taghfira lahā mā naẓarat ilayhi min ḥarām, wa lisānin yastaghfiruka mimmā qāla min bāṭil. Faqbal inābatī, wa aṣliḥ mā fasada min amrī, wa aʿinnī ʿalā an lā aʿūda iladh-dhanbi baʿda an ʿaraftu qubḥah. In akhṭaʾtu fa-anā ʿabdun ḍaʿīf, wa in aḥsantu fa-bifaḍlika wa tawfīqik, fa-lakal-ḥamdu fil-ḥālayn. Lā tajʿalnī astakhiffu bil-maʿṣiyah, wa lā aghtarru biṭ-ṭāʿah, wa lā aqnaṭu minal-maghfirah. Wa idhā daʿawtuka fajʿal duʿāʾī khāliṣā, wa idhā istaghfartuka fajʿal istighfārī ṣādiqā, wa idhā waʿadtuka bit-tawbati fa-aʿinnī ʿalal-wafāʾ. Warzuqnī qalban salīmā, wa ʿamalan mutaqabbalā, wa rizqan ṭayyibā, wa khātimatan ḥasanah, wa raḥmatan tasʿanī yawma alqāk.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "إِلَهِي، عَلِمْتَ ضَعْفَنَا فَفَتَحْتَ لَنَا بَابَ التَّوْبَةِ، وَعَلِمْتَ تَقْصِيرَنَا فَوَعَدْتَ التَّائِبِينَ بِالْمَغْفِرَةِ، وَأَمْهَلْتَنَا لِنَرْجِعَ إِلَيْكَ، وَسَتَرْتَ عَلَيْنَا لِنَسْتَحْيِيَ مِنْكَ، وَدَعَوْتَنَا إِلَى بَابِكَ لِتَغْفِرَ لَنَا، وَقَابَلْتَ إِسَاءَتَنَا بِالْإِحْسَانِ. إِلَهِي، مَا أَمَرْتَنَا بِالِاسْتِغْفَارِ إِلَّا وَأَنْتَ تُرِيدُ الْمَغْفِرَةَ، وَلَوْلَا كَرَمُكَ مَا أَلْهَمْتَنَا الْمَعْذِرَةَ. أَنْتَ الْمُبْتَدِئُ بِالنَّوَالِ قَبْلَ السُّؤَالِ، وَالْمُعْطِي مِنَ الْإِفْضَالِ فَوْقَ الْآمَالِ. إِنَّا لَا نَرْجُو إِلَّا غُفْرَانَكَ، وَلَا نَطْلُبُ إِلَّا إِحْسَانَكَ. إِلَهِي، قَدْ وَعَدْتَ مَنْ تَابَ إِلَيْكَ بِالْقَبُولِ، وَمَنْ دَعَاكَ بِالْإِجَابَةِ، وَمَنِ اسْتَغْفَرَكَ بِالْمَغْفِرَةِ، وَهَا نَحْنُ بِبَابِكَ تَائِبُونَ دَاعُونَ مُسْتَغْفِرُونَ، فَأَنْجِزْ لَنَا مَا وَعَدْتَنَا، فَإِنَّكَ لَا تُخْلِفُ الْمِيعَادَ.",
    "explanationEs": "¡Oh Dios mío! Conociste nuestra debilidad y nos abriste la puerta del arrepentimiento; conociste nuestras faltas y prometiste el perdón a los que se arrepienten; nos diste un plazo para que volviéramos a Ti, nos cubriste para que sintiéramos pudor ante Ti, nos llamaste a Tu puerta para perdonarnos y respondiste a nuestro mal con bondad. ¡Oh Dios mío! No nos ordenaste pedir perdón sino porque deseas perdonar, y si no fuera por Tu generosidad no nos habrías inspirado la disculpa. Tú eres quien inicia la concesión antes de pedirte, y quien da favores por encima de las esperanzas. Nosotros no esperamos sino Tu perdón, ni buscamos sino Tu bondad. Dios mío, has prometido aceptar a quien se arrepiente ante Ti, responder a quien Te suplica y perdonar a quien Te pide perdón; y aquí estamos a Tu puerta, arrepentidos, suplicantes y pidiendo perdón. Cumple, pues, lo que nos prometiste, porque Tú no faltas a la promesa.",
    "latin": "Ilāhī, ʿalimta ḍaʿfanā fa-fataḥta lanā bāba at-tawbah, wa ʿalimta taqṣīranā fa-waʿadta at-tāʾibīna bil-maghfirah, wa amhaltanā li-narjiʿa ilayk, wa satarta ʿalaynā li-nastaḥyiya mink, wa daʿawtanā ilā bābika li-taghfira lanā, wa qābalta isāʾatanā bil-iḥsān. Ilāhī, mā amartanā bil-istighfāri illā wa Anta turīdul-maghfirah, wa lawlā karamuka mā alhamtanāl-maʿdhirah. Antal-mubtadiʾu bin-nawāli qablas-suʾāl, wal-muʿṭī minal-ifḍāli fawqal-āmāl. Innā lā narjū illā ghufrānak, wa lā naṭlubu illā iḥsānak. Ilāhī, qad waʿadta man tāba ilayka bil-qabūl, wa man daʿāka bil-ijābah, wa mani istaghfaraka bil-maghfirah, wa hā naḥnu bi-bābika tāʾibūna dāʿūna mustaghfirūn, fa-anjiz lanā mā waʿadtanā, fa-innaka lā tukhlifu al-mīʿād.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "إِلَهِي، أَنْتَ الْمُحْسِنُ وَأَنَا الْمُسِيءُ، وَمِنْ شَأْنِ الْمُحْسِنِ إِتْمَامُ إِحْسَانِهِ، وَمِنْ شَأْنِ الْمُسِيءِ الِاعْتِرَافُ بِعُدْوَانِهِ. يَا مَنْ أَمْهَلَ وَمَا أَهْمَلَ، وَسَتَرَ حَتَّى كَأَنَّهُ غَفَرَ، أَنْتَ الْغَنِيُّ وَأَنَا الْفَقِيرُ، وَأَنْتَ الْعَزِيزُ وَأَنَا الذَّلِيلُ. إِلَهِي، مَنْ سِوَاكَ أَطْمَعَنَا فِي عَفْوِكَ وَجُودِكَ وَكَرَمِكَ؟ وَأَلْهَمَنَا شُكْرَ نَعْمَائِكَ، وَأَتَى بِنَا إِلَى بَابِكَ، وَرَغَّبَنَا فِيمَا أَعْدَدْتَهُ لِأَحْبَابِكَ؟ هَلْ ذَلِكَ كُلُّهُ إِلَّا مِنْكَ؟ دَلَلْتَنَا عَلَيْكَ، وَجِئْتَ بِنَا إِلَيْكَ. وَاخَيْبَةَ مَنْ طَرَدْتَهُ عَنْ بَابِكَ! وَاحَسْرَةَ مَنْ أَبْعَدْتَهُ عَنْ طَرِيقِ أَحْبَابِكَ! إِلَهِي، فَكَمَا جِئْتَ بِنَا إِلَى بَابِكَ فَلَا تَرُدَّنَا عَنْهُ، وَكَمَا هَدَيْتَنَا إِلَيْكَ فَلَا تَحْجُبْنَا عَنْ رَحْمَتِكَ، وَاجْعَلْنَا مِنْ أَحْبَابِكَ الَّذِينَ قَرَّبْتَهُمْ وَرَضِيتَ عَنْهُمْ وَرَضُوا عَنْكَ.",
    "explanationEs": "¡Oh Dios mío! Tú eres el Bienhechor y yo soy el malhechor; lo propio del bienhechor es completar su favor, y lo propio del malhechor es reconocer su transgresión. Oh Aquel que dio tregua y no desatendió, que cubrió las faltas hasta el punto de parecer perdonar. Tú eres el Rico y yo soy el pobre, Tú eres el Poderoso y yo el humillado. ¡Oh Dios mío! ¿Quién sino Tú nos hizo anhelar Tu perdón, Tu generosidad y Tu nobleza? ¿Quién nos inspiró el agradecimiento por Tus bendiciones, nos trajo a Tu puerta y nos hizo desear lo que has preparado para Tus amados? ¿Acaso no es todo esto gracias a Ti? Nos guiaste hacia Ti y nos trajiste ante Ti. ¡Qué fracaso el de aquel a quien expulsas de Tu puerta, y qué pena la de aquel a quien alejas del camino de Tus amados! Dios mío, así como nos has traído hasta Tu puerta, no nos alejes de ella; y así como nos has guiado hacia Ti, no nos veles Tu misericordia. Haznos de Tus amados, a quienes acercaste, de quienes Te complaciste y que quedaron complacidos Contigo.",
    "latin": "Ilāhī, Antal-Muḥsinu wa anal-musīʾ, wa min shaʾnil-muḥsini itmāmu iḥsānih, wa min shaʾnil-musīʾil-iʿtirāfu bi-ʿudwānih. Yā man amhala wa mā ahmala, wa satara ḥattā ka-annahu ghafara, Antal-Ghaniyyu wa anal-faqīr, wa Antal-ʿAzīzu wa anal-dhalīl. Ilāhī, man siwāka aṭmaʿanā fī ʿafwika wa jūdika wa karamik? Wa alhamanā shukra naʿmāʾik, wa atā binā ilā bābik, wa ragghabanā fīmā aʿdadtahu li-aḥbābik? Hal dhālika kulluhu illā mink? Dalaltanā ʿalayk, wa jiʾta binā ilayk. Wā khaybata man ṭaradtahu ʿan bābik! Wā ḥasrata man abʿadtahu ʿan ṭarīqi aḥbābik! Ilāhī, fa-kamā jiʾta binā ilā bābika fa-lā taruddanā ʿanh, wa kamā hadaytanā ilayka fa-lā taḥjubnā ʿan raḥmatik, wajʿalnā min aḥbābika alladhīna qarrabtahum wa raḍīta ʿanhum wa raḍū ʿank.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_prayer_steadfast",
  "titleAr": "أريد الثبات والخشوع في الصلاة",
  "titleEs": "Quiero constancia y recogimiento en la oración",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبِّ ٱجۡعَلۡنِي مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِيۚ رَبَّنَا وَتَقَبَّلۡ دُعَآءِ ٤٠ رَبَّنَا ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِلۡمُؤۡمِنِينَ يَوۡمَ يَقُومُ ٱلۡحِسَابُ ٤١﴾",
    "latin": "❝Rabbijʿalnī muqīmaṣ-ṣalāti wamin dhurriyyatī rabbanā wataqabbal duʿāʾi rabbanaghfir lī waliwālidayya walilmuʾminīna yawma yaqūmul-ḥisāb.❞",
    "explanationEs": "¡Señor mío! Haz que tanto mis descendientes como yo seamos fervientes practicantes de la oración. ¡Señor nuestro! Concédeme esta súplica. ¡Señor nuestro! Perdóname, así como a mis padres y a todos los creyentes el Día que se celebre el Juicio [Final]”. (14:40-41) — Traducción de Isa García",
    "note": "إبراهيم ٤٠-٤١",
    "noteEs": "Corán 14:40-41",
    "noCounter": true,
    "explanationEn": "\"O my Lord! Make me one who performs As-Salât (Iqâmat-as-Salât ), and (also) from my offspring, our Lord! And accept my invocation. \"Our Lord! Forgive me and my parents, and (all) the believers on the Day when the reckoning will be established.\" (14:40-41) — Translation by Hilali-Khan",
    "explanationFr": "Rends-moi, Seigneur, assidu à la prière, ainsi qu’une partie de ma descendance. Veuille, Seigneur, exaucer mon invocation. Veuille, Seigneur, me pardonner, ainsi qu’à mes père et mère et aux croyants, le Jour du jugement dernier. (14:40-41) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَإِذۡ يَرۡفَعُ إِبۡرَٰهِـۧمُ ٱلۡقَوَاعِدَ مِنَ ٱلۡبَيۡتِ وَإِسۡمَٰعِيلُ رَبَّنَا تَقَبَّلۡ مِنَّآۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلۡعَلِيمُ ١٢٧﴾",
    "latin": "❝Wa-idh yarfaʿu ibrāhimul-qawāʿida minal-bayti wa-ismāʿīlu rabbanā taqabbal minnā innaka antas-samīʿul-ʿalīm.❞",
    "explanationEs": "Y [recuerden] cuando Abraham e Ismael levantaron los cimientos de La Casa, dijeron: “¡Oh, Señor! Acepta nuestra obra. Tú eres el que todo lo oye, todo lo sabe”. (2:127) — Traducción de Isa García",
    "note": "البقرة ١٢٧",
    "noteEs": "Corán 2:127",
    "noCounter": true,
    "explanationEn": "And (remember) when Ibrâhîm (Abraham) and (his son) Ismâ‘îl (Ishmael) were raising the foundations of the House (the Ka‘bah at Makkah), (saying), \"Our Lord! Accept (this service) from us. Verily! You are the All-Hearer, the All-Knower.\" (2:127) — Translation by Hilali-Khan",
    "explanationFr": "Au moment où ils établissaient les fondations du Sanctuaire, Abraham et Ismaël priaient :  Veuille, Seigneur, accepter cette œuvre de notre part ! Tu es, en vérité, Celui qui entends tout et sais tout. (2:127) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
    "latin": "Allāhumma innī aʿūdhu bika min ʿilmin lā yanfaʿ, wamin qalbin lā yakhshaʿ, wamin nafsin lā tashbaʿ, wamin daʿwatin lā yustajābu lahā",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti de un conocimiento que no beneficia, de un corazón que no se humilla, de un alma que nunca se sacia y de una súplica que no es respondida».",
    "note": "مسلم ٢٧٢٢",
    "noteEs": "Muslim 2722",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ",
    "latin": "Allāhumma bāʿid baynī wabayna khaṭāyāya kamā bāʿadta baynal-mashriqi wal-maghrib, Allāhumma naqqinī minal-khaṭāyā kamā yunaqqath-thawbul-abyaḍu minad-danas",
    "explanationEs": "«¡Oh Dios! Aleja entre mí y mis faltas como alejaste el oriente del occidente; ¡oh Dios! Límpiame de las faltas como se limpia de mugre el vestido blanco».",
    "note": "البخاري ٧٤٤ ومسلم ٥٩٨",
    "noteEs": "Bujari 744 y Muslim 598",
    "noteBefore": "دُعَاءُ الِاسْتِفْتَاحِ بَعْدَ تَكْبِيرَةِ الْإِحْرَامِ:",
    "noteBeforeEs": "Súplica de apertura, tras el takbir inicial de la oración:",
    "noCounter": true,
    "noteBeforeFr": "Invocation d’ouverture, après le takbir initial de la prière :",
    "noteBeforeEn": "The opening supplication, after the initial takbir of the prayer:"
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.",
    "explanationEs": "¡Oh Allah! Concede Tus bendiciones a Muhammad y a la familia de Muhammad, como las concediste a Ibrahim y a la familia de Ibrahim. Ciertamente, Tú eres Loable y Glorioso. ¡Oh Allah! Bendice a Muhammad y a la familia de Muhammad, como bendijiste a Ibrahim y a la familia de Ibrahim. Ciertamente, Tú eres Loable y Glorioso.",
    "latin": "Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka Ḥamīdun Majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka Ḥamīdun Majīd.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ٣٣٧٠ ومسلم",
    "noteEs": "Bujari 3370 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا",
    "latin": "Allāhummajʿal fī qalbī nūrā, wafī baṣarī nūrā, wafī samʿī nūrā",
    "explanationEs": "«¡Oh Dios! Pon luz en mi corazón, luz en mi vista y luz en mi oído».",
    "note": "البخاري ٦٣١٦ ومسلم ٧٦٣",
    "noteEs": "Bujari 6316 y Muslim 763",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ حَبِّبْ إِلَيَّ الْإِيمَانَ وَالطَّاعَةَ، وَزَيِّنْهُمَا فِي قَلْبِي، وَكَرِّهْ إِلَيَّ الْكُفْرَ وَالْفُسُوقَ وَالْعِصْيَانَ. اللَّهُمَّ اجْعَلْنِي أَجِدُ رَاحَتِي فِي الصَّلَاةِ، وَأُنْسِي فِي تِلَاوَةِ كِتَابِكَ، وَفَرَحِي فِي ذِكْرِكَ وَشُكْرِكَ. لَا تَجْعَلِ الْعِبَادَةَ عَادَةً خَالِيَةً مِنَ الْخُشُوعِ، بَلِ ارْزُقْنِي حُضُورَ الْقَلْبِ وَصِدْقَ النِّيَّةِ وَحُسْنَ الْمُتَابَعَةِ. اللَّهُمَّ أَعِنِّي عَلَى الْقِيَامِ إِذَا كَسِلْتُ، وَعَلَى الصِّيَامِ إِذَا ضَعُفْتُ، وَعَلَى الصَّدَقَةِ إِذَا أَمْسَكْتُ، وَعَلَى الْعَفْوِ إِذَا غَضِبْتُ. وَاجْعَلْ أَعْمَالِي كُلَّهَا صَالِحَةً، وَلِوَجْهِكَ خَالِصَةً، وَعَلَى هَدْيِ نَبِيِّكَ مُوَافِقَةً. اللَّهُمَّ اجْعَلْ قُرَّةَ عَيْنِي فِي الصَّلَاةِ كَمَا جَعَلْتَهَا قُرَّةَ عَيْنِ نَبِيِّكَ ﷺ، وَاجْعَلْنِي مِمَّنْ يُحَافِظُونَ عَلَيْهَا فِي أَوْقَاتِهَا، وَيُقِيمُونَهَا بِخُشُوعِهَا وَأَرْكَانِهَا.",
    "explanationEs": "¡Oh, Allah! Haz que ame la fe y la obediencia, embellece ambas en mi corazón y haz que deteste la incredulidad, la perversidad y la desobediencia. Permíteme encontrar descanso en la oración, sosiego en la recitación de Tu Libro y alegría en recordarte y agradecerte. No permitas que mi adoración sea una costumbre vacía de humildad y concentración; concédeme presencia de corazón, sinceridad en la intención y fidelidad al ejemplo profético. Ayúdame a levantarme para adorarte cuando sienta pereza, a ayunar cuando me resulte difícil, a dar caridad cuando tienda a retener mis bienes y a perdonar cuando esté enfadado. Haz que todas mis obras sean rectas, sinceras por Ti y conformes con la guía de Tu Profeta. Oh Allah, haz que la alegría de mis ojos esté en la oración, como la hiciste alegría de los ojos de Tu Profeta ﷺ, y hazme de quienes la cuidan en sus horarios y la establecen con su humildad y sus pilares.",
    "latin": "Allāhumma ḥabbib ilayya al-īmāna waṭ-ṭāʿah, wa-zayyin-humā fī qalbī, wa-karrih ilayya al-kufra wal-fusūqa wal-ʿiṣyān. Allāhumm-ajʿalnī ajidu rāḥatī fī aṣ-ṣalāh, wa-unsī fī tilāwati kitābik, wa-faraḥī fī dhikrika wa-shukrik. Lā tajʿali al-ʿibādata ʿādatan khāliyyatan mina al-khushūʿ, bal urzuqnī ḥuḍūra al-qalbi wa-ṣidqa an-niyyati wa-ḥusna al-mutābaʿah. Allāhumma aʿinnī ʿalā al-qiyāmi idhā kasiltu, wa-ʿalā aṣ-ṣiyāmi idhā ḍaʿuftu, wa-ʿalā aṣ-ṣadaqati idhā amsaktu, wa-ʿalā al-ʿafwi idhā ghaḍibtu. Wajʿal aʿmālī kullahā ṣāliḥatan, wa-li-wajhika khāliṣatan, wa-ʿalā hadyi nabiyyika muwāfiqah. Allāhumma ijʿal qurrata ʿaynī fī aṣ-ṣalāti kamā jaʿaltahā qurrata ʿayni nabiyyika ṣallā Allāhu ʿalayhi wa sallam, wajʿalnī mimman yuḥāfiẓūna ʿalayhā fī awqātihā, wa yuqīmūnahā bi-khushūʿihā wa arkānihā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "إِلَهِي، أَسْأَلُكَ قَلْبًا يَسْكُنُ إِلَى ذِكْرِكَ، وَلِسَانًا يَصْدُقُ فِي شُكْرِكَ، وَعَمَلًا تَقْبَلُهُ بِفَضْلِكَ. إِلَهِي، إِذَا تَزَاحَمَتْ فِي صَدْرِي الْهُمُومُ فَافْتَحْ لِي بَابَ الرَّجَاءِ، وَإِذَا أَثْقَلَتْنِي الذُّنُوبُ فَذَكِّرْنِي بِسَعَةِ عَفْوِكَ. لَا تَجْعَلْنِي أَنْظُرُ إِلَى قِلَّةِ عَمَلِي فَأَيْأَسَ، وَلَا إِلَى سَعَةِ رَحْمَتِكَ فَأَغْتَرَّ، بَلِ اجْمَعْ لِي بَيْنَ خَوْفٍ يُصْلِحُنِي وَرَجَاءٍ يُقَرِّبُنِي مِنْكَ. يَا رَبِّ، بَارِكْ لِي فِي وَقْتِي، وَأَصْلِحْ لِي نِيَّتِي، وَأَعِنِّي عَلَى أَدَاءِ الْحُقُوقِ وَتَرْكِ مَا لَا يُرْضِيكَ. إِنْ مَرِضْتُ فَكُنْ لِي شَافِيًا، وَإِنْ حَزِنْتُ فَكُنْ لِي مُؤْنِسًا، وَإِنْ تَحَيَّرْتُ فَاهْدِنِي إِلَى أَرْشَدِ أَمْرِي. وَاجْعَلْنِي رَحِيمًا بِعِبَادِكَ، صَادِقًا فِي وَعْدِي، مُتَوَاضِعًا عِنْدَ الْخَيْرِ، صَابِرًا عِنْدَ الْبَلَاءِ. اللَّهُمَّ لَا تَحْرِمْنِي لَذَّةَ مُنَاجَاتِكَ، وَلَا تَقْطَعْ عَنِّي أُنْسَ قُرْبِكَ، وَاخْتِمْ لِي بِرِضَاكَ وَحُسْنِ لِقَائِكَ.",
    "explanationEs": "¡Oh Dios mío! Te pido un corazón que encuentre sosiego en Tu recuerdo, una lengua sincera en Tu agradecimiento y obras que aceptes por Tu generosidad. Cuando las preocupaciones se agolpen en mi pecho, ábreme la puerta de la esperanza; y cuando los pecados me pesen, recuérdame la inmensidad de Tu perdón. No permitas que la escasez de mis obras me lleve a la desesperación ni que la amplitud de Tu misericordia me haga presumir. Reúne en mí un temor que me corrija y una esperanza que me acerque a Ti. Bendice mi tiempo, rectifica mi intención y ayúdame a cumplir los derechos y abandonar lo que no Te complace. Si enfermo, sé mi sanador; si me entristezco, sé mi compañía; y si me confundo, guíame hacia lo más recto. Hazme misericordioso con Tus siervos, fiel a mi palabra, humilde en el bien y paciente ante las pruebas. No me prives del deleite de invocarte ni de la cercanía que da consuelo. Concluye mi vida con Tu complacencia y un buen encuentro Contigo.",
    "latin": "Ilāhī, asʾaluka qalban yaskunu ilā dhikrik, wa lisānan yaṣduqu fī shukrik, wa ʿamalan taqbaluhu bi-faḍlik. Ilāhī, idhā tazāḥamat fī ṣadrī al-humūmu faftaḥ lī bāba al-rajāʾ, wa idhā athqalatnī al-dhunūbu fa-dhakkirnī bi-saʿati ʿafwik. Lā tajʿalnī anẓuru ilā qillati ʿamalī fa-ayʾas, wa lā ilā saʿati raḥmatika fa-aghtar, bal ijmaʿ lī bayna khawfin yuṣliḥunī wa rajāʾin yuqarribunī mink. Yā Rabbi, bārik lī fī waqtī, wa aṣliḥ lī niyyatī, wa aʿinnī ʿalā adāʾi al-ḥuqūqi wa tarki mā lā yurḍīk. In mariḍtu fa-kun lī shāfiyā, wa in ḥazintu fa-kun lī muʾnisā, wa in taḥayyartu fahdinī ilā arshadi amrī. Wajʿalnī raḥīman bi-ʿibādik, ṣādiqan fī waʿdī, mutawāḍiʿan ʿinda al-khayr, ṣābiran ʿinda al-balāʾ. Allāhumma lā taḥrimnī ladhdhata munājātik, wa lā taqṭaʿ ʿannī unsa qurbik, wa-khtim lī bi-riḍāka wa ḥusni liqāʾik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ اجْعَلْنِي مِمَّنْ يَذْكُرُونَكَ فِي خَلْوَتِهِمْ وَجَلْوَتِهِمْ، وَيَخَافُونَكَ فِي السِّرِّ وَالْعَلَانِيَةِ، وَيَرْجُونَ رَحْمَتَكَ فِي كُلِّ حَالٍ. اللَّهُمَّ إِذَا كُنْتُ وَحِيدًا فَلَا تَجْعَلْ وَحْدَتِي سَبَبًا لِلْمَعْصِيَةِ، بَلْ وَفِّقْنِي لِذِكْرِكَ وَقِرَاءَةِ كِتَابِكَ وَمُحَاسَبَةِ نَفْسِي. وَإِذَا كُنْتُ بَيْنَ النَّاسِ فَاجْعَلْنِي حَسَنَ الْخُلُقِ، صَادِقَ اللِّسَانِ، مُنْصِفًا فِي الْحَقِّ. اللَّهُمَّ لَا تَجْعَلْنِي أُظْهِرُ الصَّلَاحَ وَأُخْفِيَ الْفَسَادَ، بَلْ أَصْلِحْ بَاطِنِي وَظَاهِرِي، وَاجْعَلْنِي مُتَّقِيًا لَكَ فِي كُلِّ مَكَانٍ. وَارْزُقْنِي أُنْسًا بِطَاعَتِكَ، وَسَكِينَةً بِذِكْرِكَ، وَحَيَاءً مِنْكَ يَمْنَعُنِي مِنَ الْمَعَاصِي. اللَّهُمَّ اجْعَلْنِي أَخْشَاكَ كَأَنِّي أَرَاكَ، وَأَسْعِدْنِي بِتَقْوَاكَ، وَلَا تُشْقِنِي بِمَعْصِيَتِكَ، وَاجْعَلْ خَلْوَتِي مَعْمُورَةً بِمُرَاقَبَتِكَ.",
    "explanationEs": "¡Oh, Allah! Hazme de quienes Te recuerdan cuando están solos y cuando están acompañados, Te temen en privado y en público y esperan Tu misericordia en toda circunstancia. Cuando esté solo, no permitas que mi soledad sea una causa de desobediencia; concédeme recordarTe, leer Tu Libro y examinar mis propias acciones. Cuando esté entre las personas, haz que tenga buenas maneras, que hable con sinceridad y que sea justo al defender la verdad. No permitas que muestre rectitud exterior mientras oculto corrupción interior. Corrige mi interior y mi exterior y hazme consciente de Ti en todo lugar. Concédeme sosiego en Tu obediencia, serenidad mediante Tu recuerdo y un pudor reverente ante Ti que me impida cometer pecados. Oh Allah, haz que Te tema como si Te viera, hazme feliz con Tu temor, no me hagas desdichado con la desobediencia a Ti y llena mi soledad con la conciencia de Tu presencia.",
    "latin": "Allāhumm-ajʿalnī mimman yadhkurūnaka fī khalwatihim wa-jalwatihim, wa-yakhāfūnaka fī as-sirri wal-ʿalāniyah, wa-yarjūna raḥmataka fī kulli ḥāl. Allāhumma idhā kuntu waḥīdan fa-lā tajʿal waḥdatī sababan lil-maʿṣiyah, bal waffiqnī li-dhikrika wa-qirāʾati kitābika wa-muḥāsabati nafsī. Wa-idhā kuntu bayna an-nāsi fajʿalnī ḥasana al-khuluq, ṣādiqa al-lisān, munṣifan fī al-ḥaqq. Allāhumma lā tajʿalnī uẓhiru aṣ-ṣalāḥa wa-ukhfī al-fasād, bal aṣliḥ bāṭinī wa-ẓāhirī, wajʿalnī muttaqiyan laka fī kulli makān. Warzuqnī unsan bi-ṭāʿatik, wa-sakīnatan bi-dhikrik, wa-ḥayāʾan minka yamnaʿunī mina al-maʿāṣī. Allāhumma ijʿalnī akhshāka ka-annī arāk, wa asʿidnī bi-taqwāk, wa lā tushqinī bi-maʿṣiyatik, wajʿal khalwatī maʿmūratan bi-murāqabatik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْإِخْلَاصَ فِي قَوْلِي وَعَمَلِي، وَالصِّدْقَ فِي مَحَبَّتِي لَكَ، وَالثَّبَاتَ عَلَى دِينِكَ. اللَّهُمَّ نَقِّ قَلْبِي مِنْ طَلَبِ مَدْحِ النَّاسِ، وَمِنْ حُبِّ الظُّهُورِ وَالْمَنْزِلَةِ، وَاجْعَلْ قَصْدِي فِي عَمَلِي ابْتِغَاءَ مَرْضَاتِكَ. إِذَا عَمِلْتُ صَالِحًا فَلَا تَجْعَلْنِي أُعْجَبُ بِنَفْسِي، وَإِذَا أَخْطَأْتُ فَلَا تَجْعَلْنِي أُصِرُّ عَلَى ذَنْبِي. اللَّهُمَّ عَلِّمْنِي أَنْ أُخْفِيَ مِنْ عَمَلِي مَا كَانَ أَصْلَحَ لِقَلْبِي، وَأَنْ أُحْسِنَ فِي عَمَلِي مَا اسْتَطَعْتُ. وَاجْعَلْنِي أُحِبُّكَ فِي السِّرِّ وَالْعَلَانِيَةِ، وَأَطْلُبُ رِضَاكَ فِي كُلِّ حَالٍ. وَاغْفِرْ لِي مَا دَخَلَ عَلَى نِيَّتِي مِنْ خَلَلٍ، وَارْزُقْنِي قَلْبًا سَلِيمًا وَعَمَلًا مَقْبُولًا. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الشِّرْكِ الْخَفِيِّ، وَمِنْ أَنْ أَتَزَيَّنَ لِلنَّاسِ بِمَا تَعْلَمُ مِنِّي خِلَافَهُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ.",
    "explanationEs": "¡Oh, Allah! Te pido sinceridad en mis palabras y acciones, veracidad en mi amor por Ti y firmeza en Tu religión. Purifica mi corazón del deseo de recibir elogios de las personas, de amar la notoriedad y de buscar una posición elevada. Haz que mi intención al actuar sea alcanzar Tu complacencia. Cuando realice una buena obra, no permitas que me admire a mí mismo; y cuando cometa un error, no permitas que persista en mi pecado. Enséñame a ocultar de mis obras aquello que sea mejor para la sinceridad de mi corazón y a esforzarme por hacer bien todo lo que pueda. Haz que Te ame en privado y en público y que busque Tu complacencia en toda circunstancia. Perdona cualquier defecto que haya afectado a mi intención y concédeme un corazón sano y obras aceptadas. Oh Allah, me refugio en Ti de la idolatría oculta y de aparentar ante la gente lo que Tú sabes que no hay en mí, pues Tú eres el Conocedor de lo oculto.",
    "latin": "Allāhumma innī asʾaluka al-ikhlāṣa fī qawlī wa-ʿamalī, waṣ-ṣidqa fī maḥabbatī lak, wa-th-thabāta ʿalā dīnik. Allāhumma naqqi qalbī min ṭalabi madḥi an-nāsi, wa-min ḥubbi aẓ-ẓuhūri wal-manzilah, wajʿal qaṣdī fī ʿamalī ibtighāʾa marḍātik. Idhā ʿamiltu ṣāliḥan fa-lā tajʿalnī uʿjabu bi-nafsī, wa-idhā akhṭaʾtu fa-lā tajʿalnī uṣirru ʿalā dhanbī. Allāhumma ʿallimnī an ukhfiya min ʿamalī mā kāna aṣlaḥa li-qalbī, wa-an uḥsina fī ʿamalī mā istaṭaʿt. Wajʿalnī uḥibbuka fī as-sirri wal-ʿalāniyah, wa-aṭlubu riḍāka fī kulli ḥāl. Waghfir lī mā dakhala ʿalā niyyatī min khalal, warzuqnī qalban salīman wa-ʿamalan maqbūlā. Allāhumma innī aʿūdhu bika mina ash-shirki al-khafiyy, wa min an atazayyana lin-nāsi bimā taʿlamu minnī khilāfah, wa Anta ʿallāmu al-ghuyūb.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_guidance",
  "titleAr": "أريد الهداية",
  "titleEs": "Quiero la guía",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ ٦ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ ٧﴾",
    "latin": "❝Ihdinaṣ-ṣirāṭal-mustaqīma ṣirāṭa alladhīna anʿamta ʿalayhim ghayril-maghḍūbi ʿalayhim walaḍ-ḍāllīn.❞",
    "explanationEs": "¡Guíanos por el camino recto! El camino de los que has colmado con Tus favores, no el de los que han caído en Tu ira, ni el de los que se extraviaron. (1:6-7) — Traducción de Isa García",
    "note": "الفاتحة ٦-٧",
    "noteEs": "Corán 1:6-7",
    "noCounter": true,
    "explanationEn": "Guide us to the Straight Way. The Way of those on whom You have bestowed Your Grace, not (the way) of those who earned Your Anger (i.e. those who knew the Truth, but did not follow it) nor of those who went astray (i.e. those who did not follow the Truth out of ignorance and error)., (1:6-7) — Translation by Hilali-Khan",
    "explanationFr": "Guide-nous dans le droit chemin, chemin de ceux que Tu as comblés de Tes grâces, non celui des réprouvés, ni celui des égarés. (1:6-7) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبَّنَا لَا تُزِغۡ قُلُوبَنَا بَعۡدَ إِذۡ هَدَيۡتَنَا وَهَبۡ لَنَا مِن لَّدُنكَ رَحۡمَةًۚ إِنَّكَ أَنتَ ٱلۡوَهَّابُ ٨﴾",
    "latin": "❝Rabbanā lā tuzigh qulūbanā baʿda idh hadaytanā wahab lanā min ladunka raḥmatā innaka antal-wahhāb.❞",
    "explanationEs": "¡Señor nuestro! No permitas que nuestros corazones se desvíen después de habernos guiado. Concédenos Tu misericordia, Tú eres el Dadivoso. (3:8) — Traducción de Isa García",
    "note": "آل عمران ٨",
    "noteEs": "Corán 3:8",
    "noCounter": true,
    "explanationEn": "(They say): \"Our Lord! Let not our hearts deviate (from the truth) after You have guided us, and grant us mercy from You. Truly, You are the Bestower.\" (3:8) — Translation by Hilali-Khan",
    "explanationFr": "Ils disent :  Seigneur ! Ne détourne pas nos cœurs de la foi après nous avoir guidés, mais accorde-nous, par un effet de Ta miséricorde, de Tes faveurs en nous maintenant fermement attachés à la foi. C’est Toi le Grand Donateur ! (3:8) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ رَبَّ جَبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، فَاطِرَ السَّمَوَاتِ وَالأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ، اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ.",
    "explanationEs": "¡Oh Allah! Señor de Yibril, Mikail e Israfil. Creador de los cielos y de la tierra, Conocedor de lo oculto y de lo manifiesto. Tú juzgas entre Tus siervos en aquello en lo que diferían. Guíame con Tu permiso hacia la verdad en aquello en lo que se discrepa.",
    "latin": "Allāhumma Rabba Jabrāʾīla wa Mīkāʾīla wa Isrāfīl, Fāṭiras-samāwāti wal-arḍ, ʿĀlimal-ghaybi wash-shahādah, Anta taḥkumu bayna ʿibādika fīmā kānū fīhi yakhtalifūn, ihdinī limākh-tulifa fīhi minal-ḥaqqi bi-idhnik, innaka tahdī man tashāʾu ilā ṣirāṭim-mustaqīm.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم ٧٧٠",
    "noteEs": "Muslim 770",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ اهْدِنِي إِلَى الصِّرَاطِ الْمُسْتَقِيمِ، وَوَفِّقْنِي لِاتِّبَاعِ الْحَقِّ فِي أَقْوَالِي وَأَعْمَالِي. اللَّهُمَّ لَا تَكِلْنِي إِلَى رَأْيِي وَحْدَهُ، وَأَعِنِّي عَلَى طَلَبِ الْعِلْمِ النَّافِعِ وَمَشُورَةِ أَهْلِ الْخَيْرِ. إِذَا اخْتَلَفَتْ عَلَيَّ الْأُمُورُ فَبَصِّرْنِي بِالصَّوَابِ، وَإِذَا ظَهَرَ لِي الْحَقُّ فَأَعِنِّي عَلَى قَبُولِهِ وَالْعَمَلِ بِهِ. وَاصْرِفْ عَنِّي سُبُلَ الضَّلَالِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالسَّدَادَ، وَأَعُوذُ بِكَ مِنَ الْحَيْرَةِ بَعْدَ الْبَيَانِ، وَمِنَ الضَّلَالِ بَعْدَ الْهُدَى، وَمِنَ الزَّيْغِ بَعْدَ الِاسْتِقَامَةِ. اللَّهُمَّ إِذَا اشْتَبَهَتْ عَلَيَّ السُّبُلُ فَاهْدِنِي إِلَى أَقْوَمِهَا، وَإِذَا تَعَارَضَتْ عَلَيَّ الْآرَاءُ فَأَلْهِمْنِي أَصْوَبَهَا، وَإِذَا دَعَتْنِي نَفْسِي إِلَى الْهَوَى فَرُدَّنِي إِلَى كِتَابِكَ وَسُنَّةِ نَبِيِّكَ ﷺ، وَلَا تَجْعَلْ لِلشَّيْطَانِ عَلَى قَلْبِي سَبِيلًا. إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ.",
    "explanationEs": "¡Oh Allah! Guíame por el camino recto y ayúdame a seguir la verdad en mis palabras y mis obras. No me dejes depender únicamente de mi propio criterio; ayúdame a buscar el conocimiento beneficioso y el consejo de las personas rectas. Cuando los asuntos se vuelvan confusos para mí, muéstrame lo correcto; y cuando la verdad se me haga evidente, ayúdame a aceptarla y actuar conforme a ella. Aparta de mí los caminos del extravío. Oh Allah, Te pido la guía y el acierto, y me refugio en Ti de la confusión después de la claridad, del extravío después de la guía y de la desviación después de la rectitud. Oh Allah, cuando los caminos se me confundan, guíame al más recto; cuando las opiniones se me contradigan, inspírame la más acertada; y cuando mi alma me llame a seguir el capricho, hazme volver a Tu Libro y a la Sunna de Tu Profeta ﷺ, y no des a Satanás camino alguno sobre mi corazón. Ciertamente Tú guías a quien quieres hacia un camino recto.",
    "latin": "Allāhumma ihdinī ilā aṣ-ṣirāṭi al-mustaqīm, wa-waffiqnī li-ittibāʿi al-ḥaqqi fī aqwālī wa-aʿmālī. Allāhumma lā takilnī ilā raʾyī waḥdahu, wa-aʿinnī ʿalā ṭalabi al-ʿilmi an-nāfiʿi wa-mashūrati ahli al-khayr. Idhā ikhtalafat ʿalayya al-umūru fa-baṣṣirnī biṣ-ṣawāb, wa-idhā ẓahara lī al-ḥaqqu fa-aʿinnī ʿalā qabūlihi wal-ʿamali bih. Waṣrif ʿannī subula aḍ-ḍalāl. Allāhumma innī asʾaluka al-hudā was-sadād, wa aʿūdhu bika mina al-ḥayrati baʿda al-bayān, wa mina aḍ-ḍalāli baʿda al-hudā, wa mina az-zayghi baʿda al-istiqāmah. Allāhumma idhā ishtabahat ʿalayya as-subulu fa-hdinī ilā aqwamihā, wa idhā taʿāraḍat ʿalayya al-ārāʾu fa-alhimnī aṣwabahā, wa idhā daʿatnī nafsī ilā al-hawā fa-ruddanī ilā kitābika wa sunnati nabiyyika ṣallā Allāhu ʿalayhi wa sallam, wa lā tajʿal lish-shayṭāni ʿalā qalbī sabīlā. Innaka tahdī man tashāʾu ilā ṣirāṭin mustaqīm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ إِنِّي فَقِيرٌ إِلَى رَحْمَتِكَ، مُحْتَاجٌ إِلَى هِدَايَتِكَ، ضَعِيفٌ إِلَّا بِعَوْنِكَ. لَا أَسْتَغْنِي عَنْ فَضْلِكَ، وَلَا أَسْتَطِيعُ الثَّبَاتَ عَلَى طَاعَتِكَ إِلَّا بِتَوْفِيقِكَ. اللَّهُمَّ أَصْلِحْ قَلْبِي حَتَّى يُحِبَّكَ حُبًّا صَادِقًا، وَيَخْشَاكَ خَشْيَةً تَحْمِلُهُ عَلَى تَرْكِ الْمَعَاصِي، وَيَرْجُو رَحْمَتَكَ رَجَاءً يَمْنَعُهُ مِنَ الْقُنُوطِ. اللَّهُمَّ لَا تَجْعَلْنِي أَغْتَرُّ بِعَمَلِي، وَلَا أَعْتَمِدُ عَلَى قُوَّتِي، بَلِ اجْعَلِ اعْتِمَادِي عَلَيْكَ وَحْدَكَ، مَعَ الْأَخْذِ بِالْأَسْبَابِ وَالْعَمَلِ بِمَا أَمَرْتَ. وَارْزُقْنِي قَلْبًا مُتَوَاضِعًا، وَلِسَانًا ذَاكِرًا، وَنَفْسًا تَائِبَةً، وَعَمَلًا مُخْلِصًا لِوَجْهِكَ. إِلَهِي، كَيْفَ أَعْتَمِدُ عَلَى نَفْسِي وَهِيَ أَضْعَفُ مَا أَمْلِكُ، أَمْ كَيْفَ أَرْكَنُ إِلَى عَمَلِي وَهُوَ أَقَلُّ مَا أُقَدِّمُ؟ فَأَغْنِنِي بِكَ عَنْ كُلِّ أَحَدٍ، وَعَلِّمْنِي مِنْ لَدُنْكَ عِلْمًا نَافِعًا.",
    "explanationEs": "¡Oh, Allah! Soy pobre y necesitado de Tu misericordia, necesito Tu guía y soy débil sin Tu ayuda. No puedo prescindir de Tu favor ni mantenerme firme en Tu obediencia sin Tu auxilio. Corrige mi corazón para que Te ame sinceramente, Te tema con un temor reverente que me aparte de los pecados y espere Tu misericordia con una esperanza que me proteja de la desesperación. No permitas que me envanezca por mis obras ni que dependa de mi propia fuerza. Haz que mi confianza esté puesta únicamente en Ti, sin dejar de tomar los medios lícitos y cumplir lo que has ordenado. Concédeme un corazón humilde, una lengua que Te recuerde, un alma arrepentida y obras realizadas con sinceridad por Tu causa. Dios mío, ¿cómo voy a apoyarme en mí mismo, si soy lo más débil que poseo? ¿O cómo voy a confiar en mis obras, si son lo menos que puedo ofrecer? Hazme, pues, suficiente Contigo frente a todos y enséñame de Tu parte un conocimiento beneficioso.",
    "latin": "Allāhumma innī faqīrun ilā raḥmatika, muḥtājun ilā hidāyatika, ḍaʿīfun illā bi-ʿawnik. Lā astaghnī ʿan faḍlik, wa-lā astaṭīʿu ath-thabāta ʿalā ṭāʿatika illā bi-tawfīqik. Allāhumma aṣliḥ qalbī ḥattā yuḥibbaka ḥubban ṣādiqan, wa-yakhshāka khashyatan taḥmiluhu ʿalā tarki al-maʿāṣī, wa-yarjū raḥmataka rajāʾan yamnaʿuhu mina al-qunūṭ. Allāhumma lā tajʿalnī aghtarru bi-ʿamalī, wa-lā aʿtamidu ʿalā quwwatī, bal ijʿali iʿtimādī ʿalayka waḥdak, maʿa al-akhdhi bil-asbābi wal-ʿamali bimā amart. Warzuqnī qalban mutawāḍiʿan, wa-lisānan dhākiran, wa-nafsan tāʾibatan, wa-ʿamalan mukhliṣan li-wajhik. Ilāhī, kayfa aʿtamidu ʿalā nafsī wa hiya aḍʿafu mā amlik, am kayfa arkanu ilā ʿamalī wa huwa aqallu mā uqaddim? Fa-aghninī bika ʿan kulli aḥad, wa ʿallimnī min ladunka ʿilman nāfiʿā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "اللَّهُمَّ ارْزُقْنِي حُبَّكَ وَحُبَّ أَنْبِيَائِكَ وَرُسُلِكَ وَعِبَادِكَ الصَّالِحِينَ، وَاجْعَلْنِي أَتَّبِعُ الْحَقَّ وَأُحِبُّ أَهْلَهُ. اللَّهُمَّ طَهِّرْ قَلْبِي مِنَ الْحَسَدِ وَالْحِقْدِ وَسُوءِ الظَّنِّ، وَلَا تَجْعَلْنِي أَفْرَحُ بِزَلَّاتِ النَّاسِ أَوْ أَتَمَنَّى زَوَالَ نِعَمِهِمْ. عَلِّمْنِي أَنْ أُحِبَّ الْخَيْرَ لِإِخْوَانِي، وَأَنْ أَنْصَحَهُمْ بِرِفْقٍ، وَأَنْ أَتَجَاوَزَ عَنْ زَلَّاتِهِمْ مَا اسْتَطَعْتُ. اللَّهُمَّ اجْعَلْ مَحَبَّتِي لَكَ تَدْفَعُنِي إِلَى الْعَدْلِ وَالرَّحْمَةِ وَالْإِحْسَانِ، وَلَا تَجْعَلْهَا سَبَبًا لِلْكِبْرِ أَوِ الِاحْتِقَارِ لِغَيْرِي. وَاجْمَعْنِي بِعِبَادِكَ الصَّالِحِينَ عَلَى الْإِيمَانِ وَالْخَيْرِ، وَارْزُقْنَا صِدْقَ الْمَحَبَّةِ وَحُسْنَ الْأَخْلَاقِ. فَإِنَّ أَوْثَقَ عُرَى الْإِيمَانِ الْحُبُّ فِيكَ وَالْبُغْضُ فِيكَ، فَاجْعَلْ حُبِّي وَبُغْضِي لَكَ وَحْدَكَ، لَا لِهَوًى وَلَا لِدُنْيَا.",
    "explanationEs": "¡Oh, Allah! Concédeme Tu amor, el amor de Tus profetas y mensajeros y el amor de Tus siervos rectos. Hazme seguir la verdad y amar a quienes la siguen. Purifica mi corazón de la envidia, el rencor y las malas sospechas. No permitas que me alegre de los errores de las personas ni que desee que pierdan las bendiciones que poseen. Enséñame a desear el bien para mis hermanos, aconsejarlos con amabilidad y pasar por alto sus errores tanto como pueda. Haz que mi amor por Ti me impulse a la justicia, la misericordia y la excelencia en el trato, y no permitas que se convierta en una causa de arrogancia o desprecio hacia los demás. Reúne mi camino con el de Tus siervos rectos en la fe y el bien, y concédenos sinceridad en el amor y buenas maneras. Pues el lazo más firme de la fe es amar por Ti y detestar por Ti; haz, pues, que mi amor y mi rechazo sean solo por Ti, y no por capricho ni por intereses mundanos.",
    "latin": "Allāhumm-arzuqnī ḥubbaka wa-ḥubba anbiyāʾika wa-rusulika wa-ʿibādika aṣ-ṣāliḥīn, wajʿalnī attabiʿu al-ḥaqqa wa-uḥibbu ahlah. Allāhumma ṭahhir qalbī mina al-ḥasadi wal-ḥiqdi wa-sūʾi aẓ-ẓann, wa-lā tajʿalnī afraḥu bi-zallāti an-nāsi aw atamannā zawāla niʿamihim. ʿAllimnī an uḥibba al-khayra li-ikhwānī, wa-an anṣaḥahum bi-rifqin, wa-an atajāwaza ʿan zallātihim mā istaṭaʿt. Allāhumm-ajʿal maḥabbatī laka tadfaʿunī ilā al-ʿadli war-raḥmati wal-iḥsān, wa-lā tajʿalhā sababan lil-kibri awi al-iḥtiqāri li-ghayrī. Wajmaʿnī bi-ʿibādika aṣ-ṣāliḥīna ʿalā al-īmāni wal-khayr, warzuqnā ṣidqa al-maḥabbati wa-ḥusna al-akhlāq. Fa-inna awthaqa ʿurā al-īmāni al-ḥubbu fīka wal-bughḍu fīk, fa-jʿal ḥubbī wa bughḍī laka waḥdak, lā li-hawan wa lā li-dunyā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ كَمَا أَحْسَنْتَ خَلْقِي فَأَحْسِنْ خُلُقِي، وَاهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ، لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ، وَاصْرِفْ عَنِّي سَيِّئَهَا، لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ. اللَّهُمَّ اجْعَلْنِي لَيِّنًا هَيِّنًا مَعَ عِبَادِكَ، رَحِيمًا بِالضُّعَفَاءِ، صَبُورًا عَلَى الْأَذَى، عَفُوًّا عِنْدَ الْمَقْدِرَةِ، صَادِقًا فِي الْحَدِيثِ، أَمِينًا إِذَا اؤْتُمِنْتُ، وَفِيًّا إِذَا عَاهَدْتُ. وَنَقِّ قَلْبِي مِنَ الْكِبْرِ وَالْعُجْبِ وَالْحِقْدِ وَالْحَسَدِ، وَلِسَانِي مِنَ الْغِيبَةِ وَالنَّمِيمَةِ وَفُحْشِ الْقَوْلِ. وَأَلِّفْ بَيْنَ قَلْبِي وَقُلُوبِ إِخْوَانِي، وَاجْعَلْ فِي صَدْرِي سَلَامَةً لِكُلِّ مُسْلِمٍ، وَارْزُقْنِي بِرَّ وَالِدَيَّ وَصِلَةَ رَحِمِي وَحُسْنَ الْجِوَارِ. اللَّهُمَّ إِنَّكَ وَصَفْتَ نَبِيَّكَ بِأَنَّهُ عَلَى خُلُقٍ عَظِيمٍ، فَارْزُقْنِي حُسْنَ الِاقْتِدَاءِ بِهِ فِي أَخْلَاقِهِ وَسُنَّتِهِ. وَاحْفَظْنِي مِنَ الْغَضَبِ، وَاجْعَلْنِي حَلِيمًا عِنْدَ الْغَضَبِ، شَاكِرًا عِنْدَ النِّعْمَةِ، صَابِرًا عِنْدَ الْمُصِيبَةِ، وَاجْعَلْنِي مِنْ أَحَبِّ عِبَادِكَ إِلَيْكَ وَأَقْرَبِهِمْ مَنْزِلَةً يَوْمَ الْقِيَامَةِ. وَارْزُقْنِيَ الْحَيَاءَ، فَإِنَّ الْحَيَاءَ مِنَ الْإِيمَانِ، وَالرِّفْقَ فِي الْأَمْرِ كُلِّهِ، وَالْكَلِمَةَ الطَّيِّبَةَ، وَاجْعَلْ تَبَسُّمِي فِي وَجْهِ أَخِي صَدَقَةً.",
    "explanationEs": "¡Oh Allah! Así como has embellecido mi creación, embellece mi carácter. Guíame hacia los mejores modales, nadie guía hacia los mejores sino Tú, y aparta de mí los malos, nadie aparta de mí los malos sino Tú. ¡Oh Allah! Hazme suave y llano con Tus siervos, compasivo con los débiles, paciente ante el agravio, indulgente cuando tenga poder, veraz en el hablar, digno de confianza cuando se me confíe algo y fiel cuando pacte. Limpia mi corazón de soberbia, vanidad, rencor y envidia, y mi lengua de maledicencia, calumnia y palabras obscenas. Reconcilia mi corazón con los corazones de mis hermanos, pon en mi pecho paz hacia todo musulmán y concédeme el buen trato a mis padres, el cuidado de mis parientes y el buen vecindario. ¡Oh Allah! Tú has descrito a Tu Profeta como alguien de un carácter sublime; concédeme seguirlo bien en su carácter y en su Sunna. Presérvame de la ira, hazme clemente cuando me enoje, agradecido ante la bendición, paciente ante la desgracia, y hazme de los siervos más amados por Ti y más cercanos en rango el Día de la Resurrección. Concédeme el pudor, pues el pudor es parte de la fe, la amabilidad en todo asunto y la palabra buena, y haz que mi sonrisa a mi hermano sea una caridad.",
    "latin": "Allāhumma kamā aḥsanta khalqī fa-aḥsin khuluqī, wahdinī li-aḥsanil-akhlāq, lā yahdī li-aḥsanihā illā Ant, waṣrif ʿannī sayyiʾahā, lā yaṣrifu ʿannī sayyiʾahā illā Ant. Allāhumma-jʿalnī layyinan hayyinan maʿa ʿibādik, raḥīman biḍ-ḍuʿafāʾ, ṣabūran ʿalal-adhā, ʿafuwwan ʿindal-maqdirah, ṣādiqan fil-ḥadīth, amīnan idhāʾtumintu, wafiyyan idhā ʿāhadt. Wa naqqi qalbī minal-kibri wal-ʿujbi wal-ḥiqdi wal-ḥasad, wa lisānī minal-ghībati wan-namīmati wa fuḥshil-qawl. Wa allif bayna qalbī wa qulūbi ikhwānī, wajʿal fī ṣadrī salāmatan li-kulli muslim, warzuqnī birra wālidayya wa ṣilata raḥimī wa ḥusnal-jiwār. Allāhumma innaka waṣafta nabiyyaka bi-annahū ʿalā khuluqin ʿaẓīm, farzuqnī ḥusnal-iqtidāʾi bihī fī akhlāqihī wa sunnatih. Waḥfaẓnī minal-ghaḍab, wajʿalnī ḥalīman ʿindal-ghaḍab, shākiran ʿindan-niʿmah, ṣābiran ʿindal-muṣībah, wajʿalnī min aḥabbi ʿibādika ilayka wa aqrabihim manzilatan yawmal-qiyāmah. Warzuqnīl-ḥayāʾ, fa-innal-ḥayāʾa minal-īmān, war-rifqa fil-amri kullih, wal-kalimataṭ-ṭayyibah, wajʿal tabassumī fī wajhi akhī ṣadaqah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "يَا رَبِّ، يَا لَطِيفُ يَا رَحِيمُ، يَا شَافِي يَا كَافِي، لَا تَخْفَى عَلَيْكَ أَوْجَاعُ الْعِبَادِ وَلَا دُمُوعُهُمْ، وَلَا شِفَاءَ إِلَّا شِفَاؤُكَ، وَلَا عَافِيَةَ إِلَّا عَافِيَتُكَ. أَسْأَلُكَ الْعَافِيَةَ فِي بَدَنِي، وَالسَّكِينَةَ فِي نَفْسِي، وَالرَّاحَةَ فِي قَلْبِي، وَالْبَرَكَةَ فِي عُمْرِي. اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي. اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي. وَمَتِّعْنِي بِصِحَّتِي مَا أَحْيَيْتَنِي، وَاجْعَلْهَا عَوْنًا لِي عَلَى طَاعَتِكَ لَا سَبَبًا لِغَفْلَتِي، وَلَا تَجْعَلْنِي مِمَّنْ لَا يَعْرِفُ قَدْرَ الْعَافِيَةِ إِلَّا إِذَا فَقَدَهَا. وَاحْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي، وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي. اللَّهُمَّ ارْزُقْنِي نَوْمًا هَانِئًا وَطَعَامًا طَيِّبًا وَقُوَّةً فِي جَسَدِي أَسْتَعِينُ بِهَا عَلَى عِبَادَتِكَ وَعَلَى خِدْمَةِ أَهْلِي وَالنَّاسِ، وَاجْعَلْ لِي مِنْ كُلِّ سَقَمٍ أَمَانًا وَمِنْ كُلِّ ضَعْفٍ سَنَدًا، وَأَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَسَيِّئِ الْأَسْقَامِ. وَمَتِّعْنِي بِسَمْعِي وَبَصَرِي وَاجْعَلْهُمَا الْوَارِثَ مِنِّي، وَقِنِي شَرَّ مَا أَخْشَى.",
    "explanationEs": "¡Oh Señor, oh Sutil, oh Misericordioso, oh Sanador, oh Suficiente! No se Te ocultan los dolores de los siervos ni sus lágrimas; no hay curación sino Tu curación ni bienestar sino Tu bienestar. Te pido bienestar en mi cuerpo, serenidad en mi alma, descanso en mi corazón y bendición en mi vida. ¡Oh Allah! Dame bienestar en mi cuerpo, en mi oído y en mi vista. ¡Oh Allah! Te pido el perdón y el bienestar en mi religión, mi vida terrenal, mi familia y mis bienes. Hazme disfrutar de mi salud mientras me des vida, haz que sea ayuda en Tu obediencia y no causa de mi descuido, y no me hagas de quienes no conocen el valor del bienestar hasta que lo pierden. Protégeme por delante y por detrás, por mi derecha y por mi izquierda y por encima de mí, y me refugio en Tu grandeza de ser sorprendido desde debajo de mí. ¡Oh Allah! Concédeme un sueño tranquilo, un alimento puro y una fuerza en mi cuerpo con la que me ayude en Tu adoración y en el servicio a mi familia y a la gente; haz que toda enfermedad tenga para mí seguridad y toda debilidad un sostén, y me refugio en Ti de la lepra blanca, de la locura, de la lepra y de las malas enfermedades. Hazme disfrutar de mi oído y de mi vista, haz que perduren en mí hasta el final y presérvame del mal que temo.",
    "latin": "Yā Rabbi, yā Laṭīfu yā Raḥīm, yā Shāfī yā Kāfī, lā takhfā ʿalayka awjāʿul-ʿibādi wa lā dumūʿuhum, wa lā shifāʾa illā shifāʾuk, wa lā ʿāfiyata illā ʿāfiyatuk. Asʾalukal-ʿāfiyata fī badanī, was-sakīnata fī nafsī, war-rāḥata fī qalbī, wal-barakata fī ʿumrī. Allāhumma ʿāfinī fī badanī, Allāhumma ʿāfinī fī samʿī, Allāhumma ʿāfinī fī baṣarī. Allāhumma innī asʾalukal-ʿafwa wal-ʿāfiyata fī dīnī wa dunyāya wa ahlī wa mālī. Wa mattiʿnī bi-ṣiḥḥatī mā aḥyaytanī, wajʿalhā ʿawnan lī ʿalā ṭāʿatika lā sababan li-ghaflatī, wa lā tajʿalnī mimman lā yaʿrifu qadral-ʿāfiyati illā idhā faqadahā. Waḥfaẓnī min bayni yadayya wa min khalfī, wa ʿan yamīnī wa ʿan shimālī wa min fawqī, wa aʿūdhu bi-ʿaẓamatika an ughtāla min taḥtī. Allāhumma arzuqnī nawman hāniʾan wa ṭaʿāman ṭayyiban wa quwwatan fī jasadī astaʿīnu bihā ʿalā ʿibādatika wa ʿalā khidmati ahlī wan-nās, wajʿal lī min kulli saqamin amānan wa min kulli ḍaʿfin sanadā, wa aʿūdhu bika minal-barasi wal-junūni wal-judhāmi wa sayyiʾil-asqām. Wa mattiʿnī bi-samʿī wa baṣarī wajʿalhumal-wārith minnī, wa qinī sharra mā akhshā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "text": "اللَّهُمَّ إِنْ مَسَّنِي تَعَبٌ فَأَنْتَ تَعْلَمُهُ، وَإِنْ أَصَابَنِي أَلَمٌ فَلَا يَخْفَى عَلَيْكَ، وَإِنْ عَجَزْتُ عَنْ وَصْفِ مَا أَشْعُرُ بِهِ فَأَنْتَ أَعْلَمُ بِحَالِي مِنْ نَفْسِي. أَسْأَلُكَ أَنْ تُخَفِّفَ عَنِّي مَا أَجِدُ، وَأَنْ تَرْزُقَنِي الصَّبْرَ وَحُسْنَ التَّعَامُلِ مَعَ الْبَلَاءِ، وَأَنْ تَفْتَحَ لِي أَبْوَابَ الْعِلَاجِ النَّافِعِ وَالْأَسْبَابِ الْمَشْرُوعَةِ لِلشِّفَاءِ. أَعُوذُ بِعِزَّتِكَ وَقُدْرَتِكَ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ. اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا. وَاجْعَلْ لِي فِيمَا أُعَالِجُهُ بَرَكَةً وَنَفْعًا، وَوَفِّقْنِي إِلَى طَبِيبٍ أَمِينٍ حَاذِقٍ، وَاجْعَلْ مَا آخُذُهُ مِنْ دَوَاءٍ سَبَبًا لِلشِّفَاءِ بِإِذْنِكَ، فَإِنَّ الدَّوَاءَ لَا يَنْفَعُ إِلَّا بِأَمْرِكَ، وَالْأَسْبَابَ كُلَّهَا خَلْقُكَ وَتَحْتَ تَقْدِيرِكَ. وَارْزُقْنِي أَنْ أَضَعَ يَدِي عَلَى مَوْضِعِ الْأَلَمِ فَأَقُولَ: بِسْمِ اللَّهِ ثَلَاثًا، وَأُعِيدَ التَّعَوُّذَ سَبْعًا. وَلَا تَجْعَلْنِي أَشْكُو إِلَى النَّاسِ شَكْوَى تُورِثُ التَّسَخُّطَ، وَلَكِنْ أَشْكُو بَثِّي وَحُزْنِي إِلَيْكَ. وَاكْتُبْ لِي بِهَذَا الْأَلَمِ أَجْرَ الصَّابِرِينَ، وَلَا تَجْعَلْهُ حِجَابًا بَيْنِي وَبَيْنَ ذِكْرِكَ.",
    "explanationEs": "¡Oh Allah! Si el cansancio me toca, Tú lo sabes; si el dolor me aqueja, no se Te oculta; y si soy incapaz de describir lo que siento, Tú conoces mi estado mejor que yo mismo. Te pido que alivies lo que padezco, que me concedas paciencia y buen manejo ante la aflicción, y que me abras las puertas del tratamiento beneficioso y de los medios legítimos para la curación. Me refugio en Tu poderío y Tu potestad del mal de lo que siento y temo. ¡Oh Allah, Señor de la gente! Aparta el mal, y cura, que Tú eres el Sanador; no hay curación sino Tu curación, una curación que no deje rastro de enfermedad. Pon bendición y beneficio en el tratamiento que sigo, facilítame un médico fiel y competente, y haz que la medicina que tome sea causa de curación con Tu permiso, pues la medicina no beneficia sino por Tu orden, y todas las causas son creación Tuya y están bajo Tu decreto. Concédeme poner la mano sobre el lugar del dolor y decir «en el nombre de Allah» tres veces, y repetir el refugio siete veces. No hagas que me queje a la gente con una queja que lleve al descontento, sino que exponga mi angustia y mi tristeza solo a Ti. Escribe para mí, por este dolor, el premio de los pacientes, y no hagas que sea un velo entre mí y Tu recuerdo.",
    "latin": "Allāhumma in massanī taʿabun fa-anta taʿlamuh, wa in aṣābanī alamun fa-lā yakhfā ʿalayk, wa in ʿajaztu ʿan waṣfi mā ashʿuru bihi fa-anta aʿlamu bi-ḥālī min nafsī. Asʾaluka an tukhaffifa ʿannī mā ajid, wa an tarzuqaniṣ-ṣabra wa ḥusnat-taʿāmuli maʿal-balāʾ, wa an taftaḥa lī abwābal-ʿilājin-nāfiʿi wal-asbābil-mashrūʿati lish-shifāʾ. Aʿūdhu bi-ʿizzatika wa qudratika min sharri mā ajidu wa uḥādhir. Allāhumma Rabban-nās, adhhibil-baʾs, washfi antash-Shāfī, lā shifāʾa illā shifāʾuk, shifāʾan lā yughādiru saqamā. Wajʿal lī fīmā uʿālijuhu barakatan wa nafʿā, wa waffiqnī ilā ṭabībin amīnin ḥādhiq, wajʿal mā ākhudhuhu min dawāʾin sababan lish-shifāʾi bi-idhnik, fa-innad-dawāʾa lā yanfaʿu illā bi-amrik, wal-asbāba kullahā khalquka wa taḥta taqdīrik. Warzuqnī an aḍaʿa yadī ʿalā mawḍiʿil-alami fa-aqūla: bismillāhi thalāthā, wa uʿīdat-taʿawwudha sabʿā. Wa lā tajʿalnī ashkū ilan-nāsi shakwā tūrithut-tasakhkhuṭ, wa lākin ashkū baththī wa ḥuznī ilayk. Waktub lī bi-hādhal-alami ajraṣ-ṣābirīn, wa lā tajʿalhu ḥijāban baynī wa bayna dhikrik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "text": "يَا رَبِّ، اشْفِ مَرْضَانَا وَمَرْضَى الْمُسْلِمِينَ، وَارْحَمِ الضُّعَفَاءَ، وَخَفِّفْ آلَامَ الْمُتَأَلِّمِينَ، وَأَلْهِمْ أَهْلَ الْبَلَاءِ الصَّبْرَ وَالسَّكِينَةَ، وَارْزُقْ كُلَّ مُحْتَاجٍ مَنْ يُعِينُهُ وَيَرْفُقُ بِهِ. اللَّهُمَّ اشْفِهِمْ شِفَاءً لَا يُغَادِرُ سَقَمًا، وَاكْتُبْ لَهُمْ بِكُلِّ أَلَمٍ أَجْرًا، وَبِكُلِّ صَبْرٍ رِفْعَةً، وَاجْعَلْ مَرَضَهُمْ طُهْرًا لَهُمْ. وَوَفِّقِ الْأَطِبَّاءَ وَالْمُمَرِّضِينَ وَكُلَّ مَنْ يَرْعَى الْمَرْضَى لِلْإِتْقَانِ وَالرَّحْمَةِ، وَأَعِنِ الْأَهْلَ وَالْمُرَافِقِينَ عَلَى الصَّبْرِ وَطُولِ النَّفَسِ، وَلَا تَحْرِمْهُمْ أَجْرَ الْإِحْسَانِ. وَاغْفِرْ لِمَنْ مَاتَ مِنْ مَرْضَانَا، وَاجْعَلْ مَا قَاسَوْهُ كَفَّارَةً لِخَطَايَاهُمْ، وَلَقِّنْهُمْ حُجَّتَهُمْ، وَأَكْرِمْ نُزُلَهُمْ، وَوَسِّعْ مُدْخَلَهُمْ، وَعَوِّضْ أَهْلَهُمْ خَيْرًا. وَمَنْ لَمْ يَجِدْ فِي هَذَا الْوَقْتِ يَدًا تَمْتَدُّ إِلَيْهِ فَاجْعَلْ لَهُ مِنْ لَدُنْكَ وَلِيًّا وَنَصِيرًا. وَاحْفَظْ مَنْ كَانَ بِالْخَطَرِ مِنْ حَوَادِثَ وَأَوْبِئَةٍ وَحُرُوبٍ، وَاجْعَلْ لِلْمَكْرُوبِينَ فَرَجًا قَرِيبًا، وَلِلْمَظْلُومِينَ مِنَ الْمَرْضَى نَصْرًا مَبِينًا، وَلِلْأَيْتَامِ وَالْأَرَامِلِ وَالْمُسِنِّينَ لُطْفًا وَرِعَايَةً.",
    "explanationEs": "¡Oh Señor! Sana a nuestros enfermos y a los enfermos de los musulmanes, ten misericordia de los débiles, alivia los dolores de los que sufren, inspira paciencia y serenidad a los afligidos, y concede a cada necesitado a alguien que lo ayude y sea amable con él. ¡Oh Allah! Cúralos con una curación que no deje rastro de enfermedad, escribe para ellos un premio por cada dolor y una elevación por cada paciencia, y haz de su enfermedad una purificación. Concede el acierto a los médicos, a los enfermeros y a todo el que cuida a los enfermos para la excelencia y la compasión; ayuda a las familias y a los acompañantes con la paciencia y el aguante, y no les prives del premio de hacer el bien. Perdona a quien haya muerto de nuestros enfermos, haz de lo que padecieron una expiación de sus faltas, ayúdalos a responder, honra su morada, ensancha su entrada y compensa a su familia con algo mejor. Y a quien en este momento no encuentre una mano tendida hacia él, ponle de Tu parte un protector y un auxiliador. Protege a quienes están en peligro por accidentes, epidemias y guerras; da a los angustiados un alivio cercano, a los oprimidos entre los enfermos una victoria evidente, y a los huérfanos, las viudas y los ancianos, amabilidad y cuidado.",
    "latin": "Yā Rabbi, ishfi marḍānā wa marḍal-muslimīn, warḥamiḍ-ḍuʿafāʾ, wa khaffif ālāmal-mutaʾallimīn, wa alhim ahlal-balāʾiṣ-ṣabra was-sakīnah, warzuq kulla muḥtājin man yuʿīnuhu wa yarfuqu bih. Allāhummashfihim shifāʾan lā yughādiru saqamā, waktub lahum bi-kulli alamin ajrā, wa bi-kulli ṣabrin rifʿah, wajʿal maraḍahum ṭuhran lahum. Wa waffiqil-aṭibbāʾa wal-mumarriḍīna wa kulla man yarʿal-marḍā lil-itqāni war-raḥmah, wa aʿinil-ahla wal-murāfiqīna ʿalaṣ-ṣabri wa ṭūlin-nafas, wa lā taḥrimhum ajral-iḥsān. Wagh-fir li-man māta min marḍānā, wajʿal mā qāsawhu kaffāratan li-khaṭāyāhum, wa laqqinhum ḥujjatahum, wa akrim nuzulahum, wa wassiʿ mudkhalahum, wa ʿawwiḍ ahlahum khayrā. Wa man lam yajid fī hādhal-waqti yadan tamtaddu ilayhi fa-jʿal lahu min ladunka waliyyan wa naṣīrā. Waḥfaẓ man kāna bil-khaṭari min ḥawādithin wa awbiʾatin wa ḥurūb, wajʿal lil-makrūbīna farajan qarībā, wa lil-maẓlūmīna minal-marḍā naṣran mubīnā, wa lil-aytāmi wal-arāmili wal-musinnīna luṭfan wa riʿāyah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_strong_iman",
  "titleAr": "أريد تقوية إيماني وحسن ظني بالله",
  "titleEs": "Quiero fortalecer mi fe y mi buena opinión de Allah",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبَّنَآ ءَامَنَّا بِمَآ أَنزَلۡتَ وَٱتَّبَعۡنَا ٱلرَّسُولَ فَٱكۡتُبۡنَا مَعَ ٱلشَّٰهِدِينَ ٥٣﴾",
    "latin": "❝Rabbanā āmannā bimā anzalta wattabaʿnar-rasūla faktubnā maʿash-shāhidīn.❞",
    "explanationEs": "¡Señor nuestro! Creemos en lo que has revelado y seguimos a Tu Profeta. Cuéntanos entre los que dan testimonio de fe”. (3:53) — Traducción de Isa García",
    "note": "آل عمران ٥٣",
    "noteEs": "Corán 3:53",
    "noCounter": true,
    "explanationEn": "Our Lord! We believe in what You have sent down, and we follow the Messenger [‘Îsâ (Jesus)]; so write us down among those who bear witness (to the truth i.e. Lâ ilâha illallâh - none has the right to be worshipped but Allâh). (3:53) — Translation by Hilali-Khan",
    "explanationFr": "Seigneur ! Nous avons foi en Ta révélation et suivons la voie de Ton Messager. Place-nous donc au nombre de ceux qui témoignent de la vérité. (3:53) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿ٱلَّذِينَ يَقُولُونَ رَبَّنَآ إِنَّنَآ ءَامَنَّا فَٱغۡفِرۡ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ ٱلنَّارِ ١٦﴾",
    "latin": "❝Alladhīna yaqūlūna rabbanā innanā āmannā faghfir lanā dhunūbanā waqinā ʿadhāban-nār.❞",
    "explanationEs": "quienes dicen: “¡Señor nuestro! Creemos en Ti. Perdónanos nuestros pecados y líbranos del castigo del Fuego”. (3:16) — Traducción de Isa García",
    "note": "آل عمران ١٦",
    "noteEs": "Corán 3:16",
    "noCounter": true,
    "explanationEn": "Those who say: \"Our Lord! We have indeed believed, so forgive us our sins and save us from the punishment of the Fire.\" (3:16) — Translation by Hilali-Khan",
    "explanationFr": "qui disent :  Nous croyons en Toi, Seigneur ! Veuille effacer nos péchés et nous préserver du châtiment de l’Enfer , (3:16) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ.",
    "explanationEs": "¡Oh Allah! Orientador de los corazones, orienta nuestros corazones hacia Tu obediencia.",
    "latin": "Allāhumma Muṣarrifal-qulūbi ṣarrif qulūbanā ʿalā ṭāʿatik.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم ٢٦٥٤",
    "noteEs": "Muslim 2654",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ فِعْلَ الْخَيْرَاتِ، وَتَرْكَ الْمُنْكَرَاتِ، وَحُبَّ الْمَسَاكِينِ، وَأَنْ تَغْفِرَ لِي وَتَرْحَمَنِي، وَإِذَا أَرَدْتَ فِتْنَةَ قَوْمٍ فَتَوَفَّنِي غَيْرَ مَفْتُونٍ، أَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ، وَحُبَّ عَمَلٍ يُقَرِّبُ إِلَى حُبِّكَ",
    "explanationEs": "¡Oh Allah! Te pido hacer el bien, abandonar lo reprobable y amar a los pobres; que me perdones y tengas misericordia de mí; y si quieres someter a una gente a una prueba, llévame contigo sin haber caído en ella. Te pido Tu amor, el amor de quien Te ama y el amor de toda obra que acerque a Tu amor.",
    "latin": "Allāhumma innī asʾaluka fiʿlal-khayrāt, wa tarkal-munkarāt, wa ḥubbal-masākīn, wa an taghfira lī wa tarḥamanī, wa idhā aradta fitnata qawmin fa-tawaffanī ghayra maftūn, asʾaluka ḥubbaka wa ḥubba man yuḥibbuk, wa ḥubba ʿamalin yuqarribu ilā ḥubbik.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي ٣٢٣٥ · صحيح",
    "noteEs": "Tirmidhi 3235 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تَمْلَأَ قَلْبِي شَوْقًا إِلَى رِضَاكَ، وَرَغْبَةً فِي مَا يُقَرِّبُنِي مِنْ رَحْمَتِكَ وَجَنَّتِكَ. اللَّهُمَّ لَا تَجْعَلْ شَوْقِي مُجَرَّدَ كَلِمَاتٍ أَقُولُهَا، بَلِ اجْعَلْهُ دَافِعًا لِي إِلَى الْعَمَلِ الصَّالِحِ وَالتَّوْبَةِ وَالطَّاعَةِ. إِذَا ضَعُفَتْ هِمَّتِي فَقَوِّهَا، وَإِذَا غَفَلَ قَلْبِي فَنَبِّهْهُ بِذِكْرِكَ، وَإِذَا مِلْتُ إِلَى مَا لَا يُرْضِيكَ فَرُدَّنِي إِلَى طَرِيقِكَ. اللَّهُمَّ اجْعَلْ أَمَلِي فِي فَضْلِكَ، وَرَجَائِي فِي رَحْمَتِكَ، وَسَعْيِي فِي مَرْضَاتِكَ. وَلَا تَجْعَلْنِي أَنْشَغِلُ بِزِينَةِ الدُّنْيَا عَنْ ذِكْرِكَ وَالْعَمَلِ لِلْآخِرَةِ. ارْزُقْنِي قَلْبًا يَشْتَاقُ إِلَى طَاعَتِكَ، وَنَفْسًا تَسْتَبْشِرُ بِرَحْمَتِكَ، وَعَمَلًا صَالِحًا أَرْجُو بِهِ رِضَاكَ. اللَّهُمَّ اجْعَلْ حُبَّكَ أَحَبَّ إِلَيَّ مِنْ نَفْسِي وَأَهْلِي وَمِنَ الْمَاءِ الْبَارِدِ، وَاجْعَلْ لِقَاءَكَ أَحَبَّ غَائِبٍ إِلَيَّ.",
    "explanationEs": "¡Oh, Allah! Te pido que llenes mi corazón de anhelo por Tu complacencia y de deseo por aquello que me acerque a Tu misericordia y a Tu Paraíso. No permitas que mi anhelo se limite a palabras, sino haz que me impulse a realizar buenas obras, arrepentirme y obedecerte. Cuando mi determinación se debilite, fortalécela; cuando mi corazón caiga en la negligencia, despiértalo mediante Tu recuerdo; y cuando me incline hacia aquello que no Te complace, devuélveme a Tu camino. Haz que mi esperanza esté puesta en Tu favor, mi confianza en Tu misericordia y mis esfuerzos en aquello que Te complace. No permitas que los adornos de esta vida me distraigan de recordarte y trabajar para la otra vida. Concédeme un corazón que anhele obedecerte, un alma que se alegre con la esperanza de Tu misericordia y obras rectas mediante las cuales espere alcanzar Tu complacencia. Oh Allah, haz que Tu amor me sea más querido que mi propia alma, que mi familia y que el agua fresca, y haz que el encuentro Contigo sea lo más amado de cuanto espero.",
    "latin": "Allāhumma innī asʾaluka an tamlaʾa qalbī shawqan ilā riḍāk, wa-raghbatan fīmā yuqarribunī min raḥmatika wa-jannatik. Allāhumma lā tajʿal shawqī mujarrada kalimātin aqūluhā, bal ijʿalhu dāfiʿan lī ilā al-ʿamali aṣ-ṣāliḥi wat-tawbati waṭ-ṭāʿah. Idhā ḍaʿufat himmatī fa-qawwihā, wa-idhā ghafila qalbī fa-nabbihhu bi-dhikrik, wa-idhā miltu ilā mā lā yurḍīka fa-ruddnī ilā ṭarīqik. Allāhumm-ajʿal amalī fī faḍlik, wa-rajāʾī fī raḥmatik, wa-saʿyī fī marḍātik. Wa-lā tajʿalnī anshaghilu bi-zīnati ad-dunyā ʿan dhikrika wal-ʿamali lil-ākhirah. Urzuqnī qalban yashtāqu ilā ṭāʿatik, wa-nafsan tastabshiru bi-raḥmatik, wa-ʿamalan ṣāliḥan arjū bihi riḍāk. Allāhumma ijʿal ḥubbaka aḥabba ilayya min nafsī wa ahlī wa mina al-māʾi al-bārid, wajʿal liqāʾaka aḥabba ghāʾibin ilayy.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مَحَبَّةً تَسْكُنُ فِي قَلْبِي وَتَظْهَرُ فِي أَعْمَالِي، مَحَبَّةً تَحْمِلُنِي عَلَى طَاعَتِكَ وَتُبْعِدُنِي عَنْ مَعْصِيَتِكَ. اللَّهُمَّ لَا تَجْعَلْنِي مِمَّنْ يَدَّعُونَ الْمَحَبَّةَ وَتُخَالِفُ أَعْمَالُهُمْ أَقْوَالَهُمْ، بَلْ أَصْلِحْ سَرِيرَتِي وَعَلَانِيَتِي، وَاجْعَلْ عَمَلِي مُوَافِقًا لِمَا تُحِبُّهُ وَتَرْضَاهُ. اللَّهُمَّ إِنِّي أُحِبُّ أَنْ أَكُونَ مِنْ عِبَادِكَ الصَّالِحِينَ، فَأَعِنِّي عَلَى تَرْكِ الْكِبْرِ وَالْعُجْبِ وَالرِّيَاءِ، وَعَلِّمْنِي التَّوَاضُعَ وَالْإِخْلَاصَ وَحُسْنَ الْخُلُقِ. وَاجْعَلْ مَحَبَّتِي لَكَ سَبَبًا لِرَحْمَتِي بِخَلْقِكَ، وَصِلَةِ رَحِمِي، وَالْإِحْسَانِ إِلَى عِبَادِكَ. وَاغْفِرْ لِي مَا مَضَى، وَأَصْلِحْ لِي مَا بَقِيَ مِنْ عُمُرِي. فَإِنَّ نَبِيَّكَ ﷺ قَالَ: «الْمَرْءُ مَعَ مَنْ أَحَبَّ»، فَاجْعَلْنِي مِمَّنْ يُحِبُّكَ وَيُحِبُّ رَسُولَكَ وَعِبَادَكَ الصَّالِحِينَ، وَاحْشُرْنِي مَعَهُمْ.",
    "explanationEs": "¡Oh, Allah! Te pido un amor que habite en mi corazón y se manifieste en mis obras; un amor que me impulse a obedecerte y me aleje de desobedecerte. No permitas que sea de quienes afirman amarte mientras sus acciones contradicen sus palabras. Corrige mi interior y mi exterior, y haz que mis obras estén de acuerdo con aquello que amas y Te complace. Deseo ser de Tus siervos rectos; ayúdame a abandonar la arrogancia, la vanidad y la ostentación, y enséñame la humildad, la sinceridad y las buenas maneras. Haz que mi amor por Ti me impulse a tratar con misericordia a Tus criaturas, mantener los lazos familiares y hacer el bien a Tus siervos. Perdona mis faltas pasadas y mejora el resto de mi vida. Pues Tu Profeta ﷺ dijo: «Cada cual estará con quien ama»; hazme, pues, de los que Te aman a Ti, a Tu Mensajero y a Tus siervos justos, y resucítame junto a ellos.",
    "latin": "Allāhumma innī asʾaluka maḥabbatan taskunu fī qalbī wa-taẓharu fī aʿmālī, maḥabbatan taḥmilunī ʿalā ṭāʿatika wa-tubʿidunī ʿan maʿṣiyatik. Allāhumma lā tajʿalnī mimman yaddaʿūna al-maḥabbata wa-tukhālifu aʿmāluhum aqwālahum, bal aṣliḥ sarīratī wa-ʿalāniyatī, wajʿal ʿamalī muwāfiqan limā tuḥibbuhu wa-tarḍāh. Allāhumma innī uḥibbu an akūna min ʿibādika aṣ-ṣāliḥīn, fa-aʿinnī ʿalā tarki al-kibri wal-ʿujbi war-riyāʾ, wa-ʿallimnī at-tawāḍuʿa wal-ikhlāṣa wa-ḥusna al-khuluq. Wajʿal maḥabbatī laka sababan li-raḥmatī bi-khalqik, wa-ṣilati raḥimī, wal-iḥsāni ilā ʿibādik. Waghfir lī mā maḍā, wa-aṣliḥ lī mā baqiya min ʿumrī. Pues Tu Profeta ﷺ dijo: al-marʾu maʿa man aḥabb; fa-jʿalnī mimman yuḥibbuka wa yuḥibbu rasūlaka wa ʿibādaka aṣ-ṣāliḥīn, waḥshurnī maʿahum.",
    "latinFr": "Allāhumma innī asʾaluka maḥabbatan taskunu fī qalbī wa-taẓharu fī aʿmālī, maḥabbatan taḥmilunī ʿalā ṭāʿatika wa-tubʿidunī ʿan maʿṣiyatik. Allāhumma lā tajʿalnī mimman yaddaʿūna al-maḥabbata wa-tukhālifu aʿmāluhum aqwālahum, bal aṣliḥ sarīratī wa-ʿalāniyatī, wajʿal ʿamalī muwāfiqan limā tuḥibbuhu wa-tarḍāh. Allāhumma innī uḥibbu an akūna min ʿibādika aṣ-ṣāliḥīn, fa-aʿinnī ʿalā tarki al-kibri wal-ʿujbi war-riyāʾ, wa-ʿallimnī at-tawāḍuʿa wal-ikhlāṣa wa-ḥusna al-khuluq. Wajʿal maḥabbatī laka sababan li-raḥmatī bi-khalqik, wa-ṣilati raḥimī, wal-iḥsāni ilā ʿibādik. Waghfir lī mā maḍā, wa-aṣliḥ lī mā baqiya min ʿumrī. Car Ton Prophète ﷺ a dit : al-marʾu maʿa man aḥabb; fa-jʿalnī mimman yuḥibbuka wa yuḥibbu rasūlaka wa ʿibādaka aṣ-ṣāliḥīn, waḥshurnī maʿahum.",
    "latinEn": "Allāhumma innī asʾaluka maḥabbatan taskunu fī qalbī wa-taẓharu fī aʿmālī, maḥabbatan taḥmilunī ʿalā ṭāʿatika wa-tubʿidunī ʿan maʿṣiyatik. Allāhumma lā tajʿalnī mimman yaddaʿūna al-maḥabbata wa-tukhālifu aʿmāluhum aqwālahum, bal aṣliḥ sarīratī wa-ʿalāniyatī, wajʿal ʿamalī muwāfiqan limā tuḥibbuhu wa-tarḍāh. Allāhumma innī uḥibbu an akūna min ʿibādika aṣ-ṣāliḥīn, fa-aʿinnī ʿalā tarki al-kibri wal-ʿujbi war-riyāʾ, wa-ʿallimnī at-tawāḍuʿa wal-ikhlāṣa wa-ḥusna al-khuluq. Wajʿal maḥabbatī laka sababan li-raḥmatī bi-khalqik, wa-ṣilati raḥimī, wal-iḥsāni ilā ʿibādik. Waghfir lī mā maḍā, wa-aṣliḥ lī mā baqiya min ʿumrī. For Your Prophet ﷺ said: al-marʾu maʿa man aḥabb; fa-jʿalnī mimman yuḥibbuka wa yuḥibbu rasūlaka wa ʿibādaka aṣ-ṣāliḥīn, waḥshurnī maʿahum.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "اللَّهُمَّ يَا مُقَلِّبَ الْقُلُوبِ، ثَبِّتْ قَلْبِي عَلَى دِينِكَ، وَاجْعَلْ مَحَبَّتَكَ وَطَاعَتَكَ أَحَبَّ إِلَيَّ مِنْ كُلِّ مَا يَشْغَلُنِي عَنْكَ. اللَّهُمَّ لَا تَجْعَلْ إِيمَانِي يَضْعُفُ مَعَ تَقَلُّبِ الْأَيَّامِ، وَلَا تَجْعَلْ مَحَبَّتِي لَكَ تَنْقُصُ بِسَبَبِ غَفْلَتِي وَتَقْصِيرِي. جَدِّدْ فِي قَلْبِي التَّوْبَةَ وَالْإِنَابَةَ، وَارْزُقْنِي صِدْقَ الِافْتِقَارِ إِلَيْكَ وَحُسْنَ التَّوَكُّلِ عَلَيْكَ. اللَّهُمَّ اجْعَلْ أَيَّامِي مَمْلُوءَةً بِذِكْرِكَ، وَأَعْمَالِي مَبْنِيَّةً عَلَى الْإِخْلَاصِ، وَقَلْبِي مُتَعَلِّقًا بِمَا يُرْضِيكَ. وَإِذَا اقْتَرَبَ أَجَلِي فَاخْتِمْ لِي بِالْإِيمَانِ وَالتَّوْبَةِ وَالْعَمَلِ الصَّالِحِ، وَاغْفِرْ لِي ذُنُوبِي، وَارْحَمْ ضَعْفِي، وَاجْعَلْ لِي نَصِيبًا مِنْ جَنَّتِكَ بِفَضْلِكَ وَرَحْمَتِكَ. وَأَدْخِلْنِي فِي عِبَادِكَ الَّذِينَ تُحِبُّهُمْ وَيُحِبُّونَكَ، يَا وَدُودُ، يَا ذَا الْعَرْشِ الْمَجِيدِ.",
    "explanationEs": "¡Oh, Allah, Quien hace que los corazones se mantengan firmes o cambien! Afirma mi corazón en Tu religión y haz que Tu amor y Tu obediencia sean más queridos para mí que cualquier cosa que me distraiga de Ti. No permitas que mi fe se debilite con el paso de los días ni que mi amor por Ti disminuya a causa de mi negligencia y mis faltas. Renueva en mi corazón el arrepentimiento y el retorno sincero hacia Ti. Concédeme reconocer profundamente mi necesidad de Ti y confiar correctamente en Ti. Haz que mis días estén llenos de Tu recuerdo, que mis obras se fundamenten en la sinceridad y que mi corazón esté unido a aquello que Te complace. Cuando se acerque mi hora, concédeme un buen final con fe, arrepentimiento y buenas obras. Perdona mis pecados, ten misericordia de mi debilidad y concédeme una parte de Tu Paraíso por Tu favor y Tu misericordia. E inclúyeme entre Tus siervos a quienes Tú amas y que Te aman, oh Amoroso, oh Dueño del Trono glorioso.",
    "latin": "Allāhumma yā Muqalliba al-qulūb, thabbit qalbī ʿalā dīnik, wajʿal maḥabbatika wa-ṭāʿataka aḥabba ilayya min kulli mā yashghalunī ʿank. Allāhumma lā tajʿal īmānī yaḍʿufu maʿa taqallubi al-ayyām, wa-lā tajʿal maḥabbatī laka tanquṣu bi-sababi ghaflatī wa-taqṣīrī. Jaddid fī qalbī at-tawbata wal-inābah, warzuqnī ṣidqa al-iftiqāri ilayka wa-ḥusna at-tawakkuli ʿalayk. Allāhumm-ajʿal ayyāmī mamluʾatan bi-dhikrik, wa-aʿmālī mabniyyatan ʿalā al-ikhlāṣ, wa-qalbī mutaʿalliqan bimā yurḍīk. Wa-idhā iqtaraba ajalī fakhtim lī bil-īmāni wat-tawbati wal-ʿamali aṣ-ṣāliḥ, waghfir lī dhunūbī, warḥam ḍaʿfī, wajʿal lī naṣīban min jannatika bi-faḍlika wa-raḥmatik. Wa adkhilnī fī ʿibādika alladhīna tuḥibbuhum wa yuḥibbūnak, yā Wadūd, yā Dhal-ʿarshi al-majīd.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مَحَبَّةً تَحْمِلُنِي عَلَى تَرْكِ مَا يُغْضِبُكَ، وَتُشَجِّعُنِي عَلَى فِعْلِ مَا يُرْضِيكَ. اللَّهُمَّ إِذَا دَعَتْنِي نَفْسِي إِلَى الْمَعْصِيَةِ فَذَكِّرْنِي بِعَظَمَةِ حَقِّكَ، وَإِذَا زَيَّنَ لِي الشَّيْطَانُ الْخَطَأَ فَبَصِّرْنِي بِعَاقِبَتِهِ. وَإِذَا وَقَعْتُ فِي الذَّنْبِ فَلَا تَتْرُكْنِي لِلْقُنُوطِ، بَلْ وَفِّقْنِي لِلتَّوْبَةِ النَّصُوحِ وَالْعَوْدَةِ إِلَى طَاعَتِكَ. اللَّهُمَّ لَا تَجْعَلْ حُبَّ الدُّنْيَا يُسَيْطِرُ عَلَى قَلْبِي، وَلَا تَجْعَلْ شَهَوَاتِي تَقُودُنِي إِلَى مَا لَا تُحِبُّهُ. اجْعَلْنِي أُقَدِّمُ مَرْضَاتَكَ عَلَى هَوَايَ، وَأَخْتَارُ الْحَلَالَ عَلَى الْحَرَامِ، وَأَسْتَعِينُ بِكَ عَلَى مُجَاهَدَةِ نَفْسِي. وَارْزُقْنِي ثَبَاتًا وَإِخْلَاصًا وَحُسْنَ خَاتِمَةٍ. وَاجْعَلْ حُبِّي لَكَ حِصْنًا لِي مِنَ الذُّنُوبِ، فَإِنَّ الْمُحِبَّ لِمَنْ يُحِبُّ مُطِيعٌ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh, Allah! Te pido un amor que me impulse a abandonar aquello que Te desagrada y a realizar lo que Te complace. Cuando mi alma me invite a desobedecerte, haz que recuerde la grandeza de Tus derechos; y cuando Satanás embellezca ante mí el error, permíteme reconocer sus consecuencias. Si caigo en un pecado, no me abandones a la desesperación, sino concédeme un arrepentimiento sincero y la posibilidad de regresar a Tu obediencia. No permitas que el amor por esta vida domine mi corazón ni que mis deseos me conduzcan a aquello que no amas. Haz que anteponga Tu complacencia a mis inclinaciones, que elija lo lícito en lugar de lo ilícito y que busque Tu ayuda para luchar contra mi propia alma. Concédeme firmeza, sinceridad y un buen final. Haz que mi amor por Ti sea una fortaleza que me proteja de los pecados, pues quien ama obedece a quien ama, oh el más Misericordioso de los misericordiosos.",
    "latin": "Allāhumma innī asʾaluka maḥabbatan taḥmilunī ʿalā tarki mā yughḍibuk, wa-tushajjiʿunī ʿalā fiʿli mā yurḍīk. Allāhumma idhā daʿatnī nafsī ilā al-maʿṣiyati fa-dhakkirnī bi-ʿaẓamati ḥaqqik, wa-idhā zayyana lī ash-shayṭānu al-khaṭaʾa fa-baṣṣirnī bi-ʿāqibatih. Wa-idhā waqaʿtu fī adh-dhanbi fa-lā tatruknī lil-qunūṭ, bal waffiqnī lit-tawbati an-naṣūḥi wal-ʿawdati ilā ṭāʿatik. Allāhumma lā tajʿal ḥubba ad-dunyā yusayṭiru ʿalā qalbī, wa-lā tajʿal shahawātī taqūdunī ilā mā lā tuḥibbuh. Ijʿalnī uqaddimu marḍātaka ʿalā hawāya, wa-akhtāru al-ḥalāla ʿalā al-ḥarāmi, wa-astaʿīnu bika ʿalā mujāhadati nafsī. Warzuqnī thabātan wa-ikhlāṣan wa-ḥusna khātimah. Wajʿal ḥubbī laka ḥiṣnan lī mina adh-dhunūb, fa-inna al-muḥibba li-man yuḥibbu muṭīʿ, yā Arḥama ar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ زِدْنِي إِيمَانًا وَيَقِينًا، وَاجْعَلْ حُسْنَ ظَنِّي بِكَ أَقْوَى مِنْ كُلِّ خَوْفٍ.",
    "latin": "Allāhumma zidnī īmānan wayaqīnā, wajʿal ḥusna ẓannī bika aqwā min kulli khawf.",
    "explanationEs": "«¡Oh Dios! Aumenta mi fe y mi certeza, y haz que mi buena opinión de Ti sea más fuerte que cualquier miedo».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، ارْزُقْنِي قَلْبًا مُطْمَئِنًّا بِوَعْدِكَ، وَنَفْسًا رَاضِيَةً بِقَضَائِكَ، وَيَقِينًا لَا يَتَزَعْزَعُ.",
    "latin": "Yā rabb, urzuqnī qalban muṭmaʾinnan biwaʿdik, wanafsan rāḍiyatan biqaḍāʾik, wayaqīnan lā yatazaʿzaʿ.",
    "explanationEs": "«Señor mío, concédeme un corazón sereno con Tu promesa, un alma conforme con Tu decreto y una certeza que no vacile».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_good_ending",
  "titleAr": "أطلب حسن الخاتمة وأخاف عذاب القبر",
  "titleEs": "Pido un buen final y temo el castigo de la tumba",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿۞ رَبِّ قَدۡ ءَاتَيۡتَنِي مِنَ ٱلۡمُلۡكِ وَعَلَّمۡتَنِي مِن تَأۡوِيلِ ٱلۡأَحَادِيثِۚ فَاطِرَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ أَنتَ وَلِيِّۦ فِي ٱلدُّنۡيَا وَٱلۡأٓخِرَةِۖ تَوَفَّنِي مُسۡلِمٗا وَأَلۡحِقۡنِي بِٱلصَّٰلِحِينَ ١٠١﴾",
    "latin": "❝Rabbi qad ātaytanī minal-mulki waʿallamtanī min taʾwīlil-aḥādīth fāṭiras-samāwāti wal-arḍi anta waliyyi fid-dunyā wal-ākhirat tawaffanī musliman wa-alḥiqnī biṣ-ṣāliḥīn.❞",
    "explanationEs": "¡Señor mío! Me has concedido autoridad y me has enseñado la interpretación de los sueños. ¡Creador de los cielos y la Tierra! Tú eres mi Protector en esta vida y en la otra, hazme morir sometido a Ti, y reúneme con los virtuosos”. (12:101) — Traducción de Isa García",
    "note": "يوسف ١٠١",
    "noteEs": "Corán 12:101",
    "noCounter": true,
    "explanationEn": "\"My Lord! You have indeed bestowed on me of the sovereignty, and taught me something of the interpretation of dreams - the (Only) Creator of the heavens and the earth! You are my Walî (Protector, Helper, Supporter, Guardian, God, Lord.) in this world and in the Hereafter. Cause me to die as a Muslim (the one submitting to Your Will), and join me with the righteous.\" (12:101) — Translation by Hilali-Khan",
    "explanationFr": "Seigneur ! Tu m’as investi d’une part d’autorité et m’as appris à interpréter les rêves. Toi, Créateur des cieux et de la terre, Tu es mon Maître ici-bas et dans l’au-delà. Fais-moi rejoindre, à ma mort, les croyants vertueux en homme entièrement soumis à Ta volonté ! (12:101) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَّبَّنَآ إِنَّنَا سَمِعۡنَا مُنَادِيٗا يُنَادِي لِلۡإِيمَٰنِ أَنۡ ءَامِنُواْ بِرَبِّكُمۡ فَـَٔامَنَّاۚ رَبَّنَا فَٱغۡفِرۡ لَنَا ذُنُوبَنَا وَكَفِّرۡ عَنَّا سَيِّـَٔاتِنَا وَتَوَفَّنَا مَعَ ٱلۡأَبۡرَارِ ١٩٣﴾",
    "latin": "❝Rabbanā innanā samiʿnā munādiyan yunādī lil-īmāni an āminū birabbikum faʾāmannā rabbanā faghfir lanā dhunūbanā wakaffir ʿannā sayyiʾātinā watawaffanā maʿal-abrār.❞",
    "explanationEs": "¡Señor nuestro! Hemos oído a quien convocaba a la fe, diciendo: ‘Crean en su Señor’, y creímos. ¡Señor nuestro! Perdona nuestros pecados, borra nuestras malas acciones y, al morir, reúnenos con los piadosos. (3:193) — Traducción de Isa García",
    "note": "آل عمران ١٩٣",
    "noteEs": "Corán 3:193",
    "noCounter": true,
    "explanationEn": "\"Our Lord! Verily, we have heard the call of one (Muhammad صلى الله عليه وسلم) calling to Faith: ‘Believe in your Lord,’ and we have believed. Our Lord! Forgive us our sins and expiate from us our evil deeds, and make us die (in the state of righteousness) along with Al-Abrâr (the pious believers of Islamic Monotheism). (3:193) — Translation by Hilali-Khan",
    "explanationFr": "Nous avons, Seigneur, entendu un homme appeler à la foi et à croire en Toi, et avons répondu à son appel. Veuille, Seigneur, pardonner nos péchés, effacer nos fautes et nous faire rejoindre, à notre mort, les pieux croyants. (3:193) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
    "latin": "Allāhumma innī aʿūdhu bika min ʿadhābi jahannam, wamin ʿadhābil-qabr, wamin fitnatil-maḥyā wal-mamāt, wamin sharri fitnatil-masīḥid-dajjāl",
    "explanationEs": "«¡Oh Dios! Me refugio en Ti del castigo del Infierno, del castigo de la tumba, de la prueba de la vida y de la muerte y del mal de la prueba del Falso Mesías».",
    "note": "مسلم ٥٨٨",
    "noteEs": "Muslim 588",
    "noteBefore": "يُقَالُ فِي التَّشَهُّدِ الْأَخِيرِ قَبْلَ السَّلَامِ:",
    "noteBeforeEs": "Se dice en el último tashahhud, antes del saludo final:",
    "noCounter": true,
    "noteBeforeFr": "On le dit dans le dernier tachahhoud, avant le salut final :",
    "noteBeforeEn": "Said in the final tashahhud, before the closing salam:"
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَأَلْحِقْنِي بِالرَّفِيقِ الْأَعْلَى.",
    "explanationEs": "¡Oh Allah! Perdóname, ten misericordia de mí y reúneme con la compañía más elevada. Lo dijo el Profeta ﷺ al final de su vida, apoyado en Aisha. La compañía más elevada son los profetas, los veraces, los mártires y los justos (Corán 4:69). Se dice cuando se sabe que es la enfermedad final, no por desear la muerte.",
    "latin": "Allāhumma-ghfir lī war-ḥamnī wa-alḥiqnī bir-rafīqil-aʿlā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ٥٦٧٤ ومسلم",
    "noteEs": "Bujari 5674 y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الثَّبَاتَ عَلَى الْإِيمَانِ، وَالِاسْتِقَامَةَ عَلَى طَاعَتِكَ، وَحُسْنَ الْخَاتِمَةِ. اللَّهُمَّ اجْعَلْ تَوَكُّلِي عَلَيْكَ صَادِقًا، وَعَمَلِي لَكَ خَالِصًا، وَقَلْبِي مُتَعَلِّقًا بِرَحْمَتِكَ. أَعِنِّي عَلَى إِصْلَاحِ مَا بَقِيَ مِنْ عُمْرِي، وَتَدَارُكِ مَا فَاتَنِي مِنَ الْخَيْرِ بِمَا أَسْتَطِيعُ. وَاغْفِرْ لِي وَارْحَمْنِي، وَتَوَفَّنِي عَلَى الْإِيمَانِ وَالْعَمَلِ الصَّالِحِ. اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا، وَأَجِرْنَا مِنْ خِزْيِ الدُّنْيَا وَعَذَابِ الْآخِرَةِ. يَا وَلِيَّ الْإِسْلَامِ وَأَهْلِهِ، ثَبِّتْنِي بِهِ حَتَّى أَلْقَاكَ. اللَّهُمَّ اجْعَلْ آخِرَ عُمُرِي خَيْرَهُ، وَاجْعَلْ آخِرَ كَلَامِي شَهَادَةَ التَّوْحِيدِ، وَاجْعَلْ قَبْرِي رَوْضَةً، وَلِقَاءَكَ أَحَبَّ إِلَيَّ مِنْ كُلِّ شَيْءٍ. وَتَوَفَّنِي وَأَنْتَ رَاضٍ عَنِّي غَيْرُ غَضْبَانَ، يَا رَبَّ الْعَالَمِينَ.",
    "explanationEs": "¡Oh Allah! Te pido firmeza en la fe, constancia en Tu obediencia y un buen final. Haz que mi confianza en Ti sea sincera, que mis obras sean exclusivamente para Ti y que mi corazón espere Tu misericordia. Ayúdame a corregir lo que queda de mi vida y a recuperar, en la medida de mis posibilidades, las oportunidades de hacer el bien que he perdido. Perdóname, ten misericordia de mí y concédeme morir con fe y buenas obras. Oh Allah, haz bueno el desenlace de todos nuestros asuntos y protégenos de la humillación en este mundo y del castigo en la Otra Vida. Oh Protector del Islam y de su gente, mantenme firme en él hasta que Te encuentre. Oh Allah, haz que la última etapa de mi vida sea la mejor, que mis últimas palabras sean el testimonio de Tu unicidad, que mi tumba sea un jardín, y que encontrarte sea para mí más amado que cualquier otra cosa. Y hazme morir estando Tú complacido conmigo y no enojado, oh Señor de los mundos.",
    "latin": "Allāhumma innī asʾaluka ath-thabāta ʿalā al-īmān, wal-istiqāmata ʿalā ṭāʿatika, wa-ḥusna al-khātimah. Allāhumm-ajʿal tawakkulī ʿalayka ṣādiqan, wa-ʿamalī laka khāliṣan, wa-qalbī mutaʿalliqan bi-raḥmatik. Aʿinnī ʿalā iṣlāḥi mā baqiya min ʿumrī, wa-tadāruki mā fātanī mina al-khayri bimā astaṭīʿu. Waghfir lī warḥamnī, wa-tawaffanī ʿalā al-īmāni wal-ʿamali aṣ-ṣāliḥ. Allāhumma aḥsin ʿāqibatanā fī al-umūri kullihā, wa ajirnā min khizyi ad-dunyā wa ʿadhābi al-ākhirah. Yā Waliyya al-islāmi wa ahlih, thabbitnī bihi ḥattā alqāk. Allāhumma ijʿal ākhira ʿumurī khayrah, wajʿal ākhira kalāmī shahādata at-tawḥīd, wajʿal qabrī rawḍah, wa liqāʾaka aḥabba ilayya min kulli shayʾ. Wa tawaffanī wa Anta rāḍin ʿannī ghayru ghaḍbān, yā Rabba al-ʿālamīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "إِلَهِي، نَأْتِيكَ وَقُلُوبُنَا مُثْقَلَةٌ بِمَا حَمَلَتْ مِنْ خَطَايَا، وَأَنْفُسُنَا تَعْلَمُ تَقْصِيرَهَا وَتَعْتَرِفُ بِضَعْفِهَا، وَلَكِنَّهَا لَا تَعْرِفُ بَابًا تَقْصِدُهُ غَيْرَ بَابِكَ، وَلَا رَحْمَةً تَرْجُوهَا غَيْرَ رَحْمَتِكَ. كَيْفَ نَسْتَغْنِي عَنْ سُؤَالِكَ وَنَحْنُ الْفُقَرَاءُ إِلَيْكَ فِي كُلِّ نَفَسٍ، وَكَيْفَ نَقْنَطُ مِنْ فَضْلِكَ وَأَنْتَ الَّذِي فَتَحْتَ لَنَا بَابَ الدُّعَاءِ وَدَلَلْتَنَا عَلَى طَرِيقِ الرَّجَاءِ؟ يَا مَنْ تَطْمَئِنُّ بِذِكْرِهِ الْقُلُوبُ، إِذَا ضَاقَتْ بِنَا الْأَرْضُ وَاتَّسَعَتْ عَلَيْنَا الْهُمُومُ، فَإِلَيْكَ نَفِرُّ، وَبِذِكْرِكَ تَطْمَئِنُّ أَرْوَاحُنَا، وَبِلُطْفِكَ تَسْكُنُ أَوْجَاعُنَا. وَإِذَا أَظْلَمَتْ طُرُقُنَا فَنُورُ هِدَايَتِكَ دَلِيلُنَا، وَإِذَا تَفَرَّقَتْ عَنَّا الْأَسْبَابُ فَحَبْلُكَ الْمَتِينُ مَلْجَؤُنَا. رَبَّنَا، لَا تَكِلْنَا إِلَى أَنْفُسِنَا طَرْفَةَ عَيْنٍ، وَلَا تَحْرِمْنَا حَلَاوَةَ الْقُرْبِ مِنْكَ، وَاجْعَلْ أَعْمَالَنَا خَالِصَةً لِوَجْهِكَ، وَأَلْسِنَتَنَا رَطْبَةً بِذِكْرِكَ، وَقُلُوبَنَا مُنِيبَةً إِلَيْكَ. لَا قُوَّةَ لَنَا عَلَى طَاعَتِكَ إِلَّا بِإِعَانَتِكَ، وَلَا نَجَاةَ لَنَا مِنْ زَلَلِنَا إِلَّا بِمَغْفِرَتِكَ، فَخُذْ بِأَيْدِينَا إِلَى مَا تُحِبُّ وَتَرْضَى، وَاخْتِمْ لَنَا بِالْقَبُولِ وَالرِّضْوَانِ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh Dios mío! Venimos a Ti con corazones cargados por los pecados que han soportado; nuestras almas conocen su falta, reconocen su debilidad, pero no conocen otra puerta a la que acudir que la Tuya ni otra misericordia que esperar que la Tuya. ¿Cómo vamos a prescindir de pedirte si somos pobres ante Ti en cada aliento? ¿Cómo vamos a desesperar de Tu favor si Tú nos abriste la puerta de la súplica y nos mostraste el camino de la esperanza? ¡Oh Aquel con cuyo recuerdo se sosiegan los corazones! Cuando la tierra se nos estrecha y las preocupaciones se ensanchan sobre nosotros, a Ti huimos; con Tu recuerdo se tranquilizan nuestras almas y con Tu sutileza se calman nuestros dolores. Cuando nuestros caminos se oscurecen, la luz de Tu guía es nuestro guía; y cuando las causas se dispersan de nosotros, Tu cuerda firme es nuestro refugio. Señor nuestro, no nos dejes a nosotros mismos ni por un parpadeo, no nos prives de la dulzura de estar cerca de Ti; haz nuestras obras sinceras por Tu rostro, nuestras lenguas húmedas con Tu recuerdo y nuestros corazones arrepentidos ante Ti. No tenemos fuerza para Tu obediencia sino con Tu ayuda, ni salvación de nuestros tropiezos sino con Tu perdón. Toma nuestras manos hacia lo que amas y Te complace, y sella para nosotros con la aceptación y la complacencia, ¡oh el Más Misericordioso de los misericordiosos!",
    "latin": "Ilāhī, naʾtīka wa qulūbunā muthqalatun bimā ḥamalat min khaṭāyā, wa anfusunā taʿlamu taqṣīrahā wa taʿtarifu biḍaʿfihā, wa lākinnahā lā taʿrifu bāban taqṣiduhu ghayra bābik, wa lā raḥmatan tarjūhā ghayra raḥmatik. Kayfa nastaghnī ʿan suʾālika wa naḥnu al-fuqarāʾu ilayka fī kulli nafas, wa kayfa naqnaṭu min faḍlika wa Anta alladhī fataḥta lanā bāba ad-duʿāʾi wa dalaltanā ʿalā ṭarīqi ar-rajāʾ? Yā man taṭmaʾinnu bi-dhikrihi al-qulūb, idhā ḍāqat binā al-arḍu wattasaʿat ʿalaynā al-humūm, fa-ilayka nafirru, wa bi-dhikrika taṭmaʾinnu arwāḥunā, wa bi-luṭfika taskunu awjāʿunā. Wa idhā aẓlamat ṭuruqunā fa-nūru hidāyatika dalīlunā, wa idhā tafarraqat ʿannā al-asbābu fa-ḥabluka al-matīnu maljaʾunā. Rabbanā, lā takilnā ilā anfusinā ṭarfata ʿayn, wa lā taḥrimnā ḥalāwata al-qurbi mink, wajʿal aʿmālanā khāliṣatan li-wajhik, wa alsinatanā raṭbatan bi-dhikrik, wa qulūbanā munībatan ilayk. Lā quwwata lanā ʿalā ṭāʿatika illā bi-iʿānatik, wa lā najāta lanā min zalalinā illā bi-maghfiratik, fa-khudh bi-aydīnā ilā mā tuḥibbu wa tarḍā, wa-khtim lanā bil-qabūli war-riḍwān, yā Arḥama al-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "إِلَهِي: كَيْفَ نَتَجَاسَرُ عَلَى السُّؤَالِ مَعَ الْخَطَايَا وَالزَّلَّاتِ؟ أَمْ كَيْفَ نَسْتَغْنِي عَنِ السُّؤَالِ مَعَ الْفَقْرِ وَالْفَاقَاتِ؟ يَا مَنْ تُحِبُّهُ قُلُوبُ أَوْلِيَائِهِ، أَيْنَ أَحْبَابُكَ؟ يَا مَنْ يَأْنَسُ بِذِكْرِهِ الْمُنْفَرِدُونَ، أَيْنَ طُلَّابُكَ؟ مَنِ الَّذِي عَامَلَكَ فَلَمْ يَرْبَحْ؟ مَنِ الَّذِي الْتَجَأَ إِلَيْكَ فَلَمْ يَفْرَحْ؟ وَمَنْ ذَاقَ حَلَاوَةَ الْقُرْبِ مِنْكَ وَاشْتَهَى أَنْ يَبْرَحَ؟ لَا قُوَّةَ عَلَى طَاعَتِكَ إِلَّا بِإِعَانَتِكَ، وَلَا حَوْلَ عَنْ مَعْصِيَتِكَ إِلَّا بِعِصْمَتِكَ، وَلَا مَلْجَأَ مِنْكَ إِلَّا إِلَيْكَ، وَلَا خَيْرَ يُرْجَى إِلَّا فِي يَدَيْكَ. إِلَهِي: إِنْ لَمْ نَكُنْ أَهْلًا لِلْعَطَاءِ فَأَنْتَ أَهْلُ الْجُودِ وَالْكَرَمِ، وَإِنْ لَمْ نَسْتَحِقَّ الْإِجَابَةَ فَقَدْ أَمَرْتَنَا بِالدُّعَاءِ وَوَعَدْتَنَا بِالْإِجَابَةِ، وَأَنْتَ أَكْرَمُ مَنْ سُئِلَ وَأَوْفَى مَنْ وَعَدَ. فَلَا تَجْعَلْنَا مِنْ رَحْمَتِكَ مَحْرُومِينَ، وَلَا عَنْ بَابِكَ مَطْرُودِينَ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "¡Oh Dios mío! ¿Cómo nos atrevemos a pedir con nuestros pecados y tropiezos? ¿O cómo prescindiremos de pedir con nuestra pobreza y necesidades? ¡Oh Aquel a quien aman los corazones de Sus allegados! ¿Dónde están Tus amados? ¡Oh Aquel con cuyo recuerdo encuentran compañía los solitarios! ¿Dónde están quienes Te buscan? ¿Quién ha tratado Contigo y no ha ganado? ¿Quién se ha refugiado en Ti y no se ha alegrado? ¿Y quién ha saboreado la dulzura de estar cerca de Ti y ha deseado apartarse? No hay fuerza para obedecerte sino con Tu ayuda, ni capacidad para apartarse de Tu desobediencia sino con Tu protección, ni hay refugio contra Ti sino en Ti, ni bien que se espere excepto en Tus manos. Dios mío: si no somos dignos de recibir, Tú eres digno de la generosidad y la nobleza; y si no merecemos ser respondidos, Tú nos ordenaste suplicar y nos prometiste responder, y eres el más generoso de aquellos a quienes se pide y el más fiel de quienes prometen. No nos hagas, pues, de los privados de Tu misericordia ni de los expulsados de Tu puerta, oh el más Misericordioso de los misericordiosos.",
    "latin": "Ilāhī: kayfa natajāsaru ʿalās-suʾāli maʿal-khaṭāyā waz-zallāt? Am kayfa nastaghnī ʿanis-suʾāli maʿal-faqri wal-fāqāt? Yā man tuḥibbuhu qulūbu awliyāʾih, ayna aḥbābuk? Yā man yaʾnasu bi-dhikrihi al-munfaridūn, ayna ṭullābuk? Manil-ladhī ʿāmalaka fa-lam yarbaḥ? Manil-ladhī-ltajaʾa ilayka fa-lam yafraḥ? Wa man dhāqa ḥalāwata al-qurbi minka washtahā an yabraḥ? Lā quwwata ʿalā ṭāʿatika illā bi-iʿānatik, wa lā ḥawla ʿan maʿṣiyatika illā bi-ʿiṣmatik, wa lā maljaʾa minka illā ilayk, wa lā khayra yurjā illā fī yadayk. Ilāhī: in lam nakun ahlan lil-ʿaṭāʾ fa-Anta ahlu al-jūdi wal-karam, wa in lam nastaḥiqqa al-ijābata fa-qad amartanā bid-duʿāʾi wa waʿadtanā bil-ijābah, wa Anta akramu man suʾila wa awfā man waʿad. Fa-lā tajʿalnā min raḥmatika maḥrūmīn, wa lā ʿan bābika maṭrūdīn, yā Arḥama ar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ خَيْرَ عُمُرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَوَاتِمَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ.",
    "latin": "Allāhummajʿal khayra ʿumurī ākhirah, wakhayra ʿamalī khawātimah, wakhayra ayyāmī yawma alqāk.",
    "explanationEs": "«¡Oh Dios! Haz que lo mejor de mi vida sea su final, lo mejor de mis obras sus últimas y el mejor de mis días el que Te encuentre».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ثَبِّتْنِي عِنْدَ سُؤَالِ الْقَبْرِ، وَآنِسْ وَحْشَتِي، وَاجْعَلْ قَبْرِي رَوْضَةً مِنْ رِيَاضِ الْجَنَّةِ.",
    "latin": "Allāhumma thabbitnī ʿinda suʾālil-qabr, wānis waḥshatī, wajʿal qabrī rawḍatan min riyāḍil-jannat.",
    "explanationEs": "«¡Oh Dios! Afírmame en el interrogatorio de la tumba, consuela mi soledad y haz de mi tumba un jardín del Paraíso».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَقْبِضْنِي وَأَنَا فِي غَفْلَةٍ، وَارْزُقْنِي تَوْبَةً قَبْلَ الْمَوْتِ وَنُطْقًا بِالشَّهَادَةِ عِنْدَهُ.",
    "latin": "Yā rabb, lā taqbiḍnī wa-anā fī ghaflat, warzuqnī tawbatan qablal-mawti wanuṭqan bish-shahādati ʿindah.",
    "explanationEs": "«Señor mío, no me recojas estando distraído; concédeme el arrepentimiento antes de morir y pronunciar el testimonio de fe en ese momento».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_memorize_quran",
  "titleAr": "أريد حفظ القرآن",
  "titleEs": "Quiero memorizar el Corán",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَتَعَٰلَى ٱللَّهُ ٱلۡمَلِكُ ٱلۡحَقُّۗ وَلَا تَعۡجَلۡ بِٱلۡقُرۡءَانِ مِن قَبۡلِ أَن يُقۡضَىٰٓ إِلَيۡكَ وَحۡيُهُۥۖ وَقُل رَّبِّ زِدۡنِي عِلۡمٗا ١١٤﴾",
    "latin": "❝Fataʿālal-lāhul-malikul-ḥaqq walā taʿjal bil-qurʾāni min qabli an yuqḍā ilayka waḥyuhū waqul rabbi zidnī ʿilmā.❞",
    "explanationEs": "¡Exaltado sea Dios! El único Soberano real. No te adelantes [¡Oh, Mujámmad!] a repetir lo que te es revelado del Corán hasta que [el ángel Gabriel] concluya [de recitarlo], y di: “¡Señor mío! Acrecienta mi conocimiento”. (20:114) — Traducción de Isa García",
    "note": "طه ١١٤",
    "noteEs": "Corán 20:114",
    "noCounter": true,
    "explanationEn": "Then High above all be Allâh, the True King. And be not in haste (O Muhammad صلى الله عليه وسلم) with the Qur’ân before its revelation is completed to you, and say: \"My Lord! Increase me in knowledge.\" (20:114) — Translation by Hilali-Khan",
    "explanationFr": "Exalté soit Allah, le seul et véritable Souverain. Ne répète pas avec empressement le Coran qui t’est révélé avant que sa récitation ne soit achevée. Et dis :  Veuille, Seigneur, accroître mon savoir ! (20:114) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "text": "اللَّهُمَّ اجْعَلِ الْقُرْآنَ حَبِيبَ قَلْبِي، وَنُورَ صَدْرِي، وَهُدًى لِطَرِيقِي، وَسَبَبًا لِقُرْبِي مِنْ طَاعَتِكَ. اللَّهُمَّ ارْزُقْنِي تِلَاوَتَهُ بِتَدَبُّرٍ، وَحِفْظَهُ بِإِخْلَاصٍ، وَالْعَمَلَ بِمَا فِيهِ مِنَ الْهُدَى وَالْحِكْمَةِ. لَا تَجْعَلْ قِرَاءَتِي مُجَرَّدَ حَرَكَةٍ لِلِّسَانِ، بَلِ اجْعَلْهَا سَبَبًا لِإِصْلَاحِ قَلْبِي وَتَزْكِيَةِ نَفْسِي وَتَهْذِيبِ أَخْلَاقِي. اللَّهُمَّ إِذَا سَمِعْتُ آيَاتِ رَحْمَتِكَ فَارْزُقْنِي رَجَاءً صَادِقًا، وَإِذَا سَمِعْتُ آيَاتِ وَعِيدِكَ فَارْزُقْنِي خَوْفًا يَرُدُّنِي إِلَى التَّوْبَةِ. وَإِذَا تَلَوْتُ آيَاتِكَ فَافْتَحْ لِي أَبْوَابَ الْفَهْمِ وَالِاتِّعَاظِ. وَاجْعَلْنِي مِمَّنْ يَتَّبِعُونَ الْحَقَّ وَيَعْمَلُونَ بِهِ. وَاجْعَلْهُ حُجَّةً لِي لَا عَلَيَّ، وَشَفِيعًا لِي يَوْمَ أَلْقَاكَ، وَارْزُقْنِي تِلَاوَتَهُ عَلَى الْوَجْهِ الَّذِي يُرْضِيكَ عَنِّي، يَا كَرِيمُ.",
    "explanationEs": "¡Oh, Allah! Haz que el Corán sea amado por mi corazón, luz para mi pecho, guía para mi camino y un medio para acercarme a Tu obediencia. Concédeme recitarlo reflexionando sobre sus significados, memorizarlo con sinceridad y actuar conforme a la guía y la sabiduría que contiene. No permitas que mi recitación sea un simple movimiento de la lengua; haz que contribuya a corregir mi corazón, purificar mi alma y mejorar mi carácter. Cuando escuche Tus versículos sobre la misericordia, concédeme una esperanza sincera; y cuando escuche los versículos de advertencia, concédeme un temor reverente que me haga volver al arrepentimiento. Cuando recite Tus aleyas, ábreme las puertas de la comprensión y la reflexión. Hazme de quienes siguen la verdad y actúan conforme a ella. Haz que sea un argumento a mi favor y no en mi contra, un intercesor para mí el día en que Te encuentre, y concédeme recitarlo de la manera que Te haga estar complacido conmigo, oh Generoso.",
    "latin": "Allāhumm-ajʿali al-Qurʾāna ḥabība qalbī, wa-nūra ṣadrī, wa-hudan li-ṭarīqī, wa-sababan li-qurbī min ṭāʿatik. Allāhumm-arzuqnī tilāwatahu bi-tadabburin, wa-ḥifẓahu bi-ikhlāṣin, wal-ʿamala bimā fīhi mina al-hudā wal-ḥikmah. Lā tajʿal qirāʾatī mujarrada ḥarakatin lil-lisān, bal ijʿalhā sababan li-iṣlāḥi qalbī wa-tazkiyati nafsī wa-tahdhībi akhlāqī. Allāhumma idhā samiʿtu āyāti raḥmatika farzuqnī rajāʾan ṣādiqan, wa-idhā samiʿtu āyāti waʿīdika farzuqnī khawfan yaruddunī ilā at-tawbah. Wa-idhā talawtu āyātika faftaḥ lī abwāba al-fahmi wal-ittiʿāẓ. Wajʿalnī mimman yattabiʿūna al-ḥaqqa wa-yaʿmalūna bih. Wajʿalhu ḥujjatan lī lā ʿalayy, wa shafīʿan lī yawma alqāk, warzuqnī tilāwatahu ʿalā al-wajhi alladhī yurḍīka ʿannī, yā Karīm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "يَا رَبِّ، لَا تَجْعَلْ ذُنُوبِي حِجَابًا بَيْنِي وَبَيْنَ رَحْمَتِكَ، وَلَا تَجْعَلْ خَوْفِي مِنْهَا يُفْقِدُنِي حُسْنَ الرَّجَاءِ فِيكَ. أَعْرِفُ تَقْصِيرِي وَأَعْلَمُ أَنَّنِي لَا أُحْسِنُ الْوَفَاءَ بِحَقِّ نِعَمِكَ، وَلَكِنِّي أَعْلَمُ أَيْضًا أَنَّ بَابَ عَفْوِكَ أَوْسَعُ مِنْ خَطَئِي، وَأَنَّ كَرَمَكَ أَكْبَرُ مِنْ ضَعْفِي، وَأَنَّ رَحْمَتَكَ تَسَعُ مَنْ أَقْبَلَ عَلَيْكَ صَادِقًا نَادِمًا. فَاجْعَلْنِي بَيْنَ الْخَوْفِ وَالرَّجَاءِ، لَا أَغْتَرُّ بِعَمَلِي وَلَا أَيْأَسُ مِنْ رَحْمَتِكَ، وَلَا أَرَى لِنَفْسِي فَضْلًا وَلَا أَظُنُّ بِكَ إِلَّا الْخَيْرَ. اللَّهُمَّ إِذَا ذَكَرْتُ ذَنْبِي فَافْتَحْ لِي بَابَ التَّوْبَةِ، وَإِذَا تَذَكَّرْتُ نِعْمَتَكَ فَافْتَحْ لِي بَابَ الشُّكْرِ، وَإِذَا رَأَيْتُ ضَعْفِي فَافْتَحْ لِي بَابَ الِاسْتِعَانَةِ بِكَ. لَا تَدَعْنِي أُصِرُّ عَلَى خَطَإٍ وَأَنَا أَعْلَمُ، وَلَا تَحْرِمْنِي لَذَّةَ الِاسْتِغْفَارِ وَصِدْقَ الْإِنَابَةِ. طَهِّرْ قَلْبِي مِنَ الرِّيَاءِ وَالْكِبْرِ وَالْحَسَدِ، وَزَيِّنْهُ بِالْإِخْلَاصِ وَالتَّوَاضُعِ وَالرَّحْمَةِ، وَاجْعَلْ لِسَانِي صَادِقًا، وَعَمَلِي صَالِحًا، وَسَرِيرَتِي أَطْهَرَ مِنْ عَلَانِيَتِي. وَاخْتِمْ يَا رَبِّ أَيَّامِي بِعَمَلٍ تُحِبُّهُ، وَاجْعَلْ آخِرَ عَهْدِي بِالدُّنْيَا قَلْبًا مُقْبِلًا عَلَيْكَ، رَاجِيًا لِعَفْوِكَ، مُطْمَئِنًّا بِوَعْدِكَ.",
    "explanationEs": "¡Señor! No hagas que mis pecados sean un velo entre mí y Tu misericordia, ni que mi miedo a ellos me haga perder la buena esperanza en Ti. Reconozco mi negligencia y sé que no cumplo debidamente el derecho de Tus bendiciones; pero también sé que la puerta de Tu perdón es más amplia que mi error, que Tu generosidad es mayor que mi debilidad y que Tu misericordia abarca a quien se acerca a Ti sinceramente arrepentido. Ponme entre el temor y la esperanza: que no me envanezca por mis obras ni desespere de Tu misericordia, que no vea en mí mismo mérito alguno y que no piense de Ti sino el bien. ¡Oh Allah! Cuando recuerde mi pecado, ábreme la puerta del arrepentimiento; cuando recuerde Tu bendición, ábreme la puerta del agradecimiento; y cuando vea mi debilidad, ábreme la puerta de la ayuda en Ti. No dejes que persista en un error a sabiendas, ni me prives de la dulzura del perdón y de la sinceridad del retorno. Purifica mi corazón de la ostentación, la soberbia y la envidia; embellécelo con la sinceridad, la humildad y la misericordia; haz que mi lengua sea veraz, mi obra recta y mi interior más puro que mi exterior. Sella mis días con una obra que ames, y haz que mi última relación con este mundo sea un corazón que se vuelve hacia Ti, esperando Tu perdón y confiando en Tu promesa.",
    "latin": "Yā Rabbi, lā tajʿal dhunūbī ḥijāban baynī wa bayna raḥmatik, wa lā tajʿal khawfī minhā yufqidunī ḥusna al-rajāʾi fīk. Aʿrifu taqṣīrī wa aʿlamu annanī lā uḥsinu al-wafāʾa bi-ḥaqqi niʿamik, wa lākinnī aʿlamu aydan anna bāba ʿafwika awsaʿu min khaṭaʾī, wa anna karamaka akbaru min ḍaʿfī, wa anna raḥmataka tasiʿu man aqbala ʿalayka ṣādiqan nādimā. Fajʿalnī bayna al-khawfi wal-rajāʾ, lā aghtarru bi-ʿamalī wa lā ayʾasu min raḥmatik, wa lā arā li-nafsī faḍlan wa lā aẓunnu bika illā al-khayr. Allāhumma idhā dhakartu dhanbī faftaḥ lī bāba al-tawbah, wa idhā tadhakkartu niʿmataka faftaḥ lī bāba al-shukr, wa idhā raʾaytu ḍaʿfī faftaḥ lī bāba al-istiʿānati bik. Lā tadaʿnī uṣirru ʿalā khaṭaʾin wa anā aʿlam, wa lā taḥrimnī ladhdhata al-istighfāri wa ṣidqa al-inābah. Ṭahhir qalbī mina al-riyāʾi wal-kibri wal-ḥasad, wa zayyinhu bil-ikhlāṣi wat-tawāḍuʿi war-raḥmah, wajʿal lisānī ṣādiqā, wa ʿamalī ṣāliḥā, wa sarīratī aṭhara min ʿalāniyatī. Wa-khtim yā Rabbi ayyāmī bi-ʿamalin tuḥibbuh, wajʿal ākhira ʿahdī bil-dunyā qalban muqbilan ʿalayk, rājiyan li-ʿafwik, muṭmaʾinnan biwaʿdik.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "إِلَهِي: تَعَرَّضَ لَكَ الْمُتَعَرِّضُونَ، وَقَصَدَكَ الْقَاصِدُونَ، وَأَمَّلَ فَضْلَكَ وَمَعْرُوفَكَ الطَّالِبُونَ، وَلَكَ نَفَحَاتٌ وَجَوَائِزُ، وَعَطَايَا وَمَوَاهِبُ، تَمُنُّ بِهَا عَلَى مَنْ تَشَاءُ مِنْ عِبَادِكَ، وَتَمْنَعُهَا مِمَّنْ لَمْ تَسْبِقْ لَهُ الْعِنَايَةُ مِنْكَ، وَهَا أَنَذَا عَبْدُكَ الْفَقِيرُ إِلَيْكَ، الْمُؤَمِّلُ فَضْلَكَ وَمَعْرُوفَكَ، لَا أَسْتَنِدُ إِلَى عَمَلِي، فَإِنَّهُ قَلِيلٌ، وَلَا إِلَى قُوَّتِي، فَإِنَّهَا ضَعِيفَةٌ، وَلَكِنِّي أَسْتَنِدُ إِلَى فَضْلِكَ الَّذِي لَا يَحُدُّهُ حَدٌّ. فَأَصْلِحْ قَلْبِي، وَنَقِّ نِيَّتِي، وَاجْعَلْ سَعْيِي فِيمَا يُرْضِيكَ، وَارْزُقْنِي شُكْرَ نِعَمِكَ وَحُسْنَ عِبَادَتِكَ. إِلَهِي، إِنْ كَانَتْ لِي زَلَّاتٌ فَاغْسِلْهَا بِمَغْفِرَتِكَ، وَإِنْ كَانَ فِي صَدْرِي ضِيقٌ فَوَسِّعْهُ بِنُورِ ذِكْرِكَ، وَإِنْ ضَلَلْتُ عَنِ الطَّرِيقِ فَرُدَّنِي إِلَيْكَ رَدًّا جَمِيلًا. وَاجْعَلْنِي مِمَّنْ يَذْكُرُونَكَ فِي السَّرَّاءِ وَالضَّرَّاءِ، وَيَرْجِعُونَ إِلَيْكَ فِي كُلِّ حَالٍ.",
    "explanationEs": "¡Oh Dios mío! Se expusieron a Tu gracia los que la buscan, Te encaminaron sus pasos los que Te buscan, y anhelaron Tu favor y Tu bondad los peticionarios. Posees brisas de gracia, recompensas, dones y favores que concedes a quien quieres de Tus siervos y privas de ellos a quien no le ha precedido Tu cuidado. Aquí estoy yo, Tu siervo necesitado de Ti, que anhela Tu favor y Tu bondad. No me apoyo en mis obras, pues son pocas, ni en mi fuerza, pues es débil; me apoyo en Tu favor, que no tiene límite. Rectifica mi corazón, purifica mi intención, haz que mi esfuerzo sea en lo que Te complace y concédeme agradecer Tus bendiciones y adorarte de la mejor manera. ¡Dios mío! Si tengo faltas, lávalas con Tu perdón; si hay estrechez en mi pecho, amplíalo con la luz de Tu recuerdo; y si me extravío del camino, devuélveme a Ti con un hermoso retorno. Hazme de quienes Te recuerdan en la facilidad y en la dificultad, y regresan a Ti en toda circunstancia.",
    "latin": "Ilāhī: taʿarraḍa laka al-mutaʿarriḍūn, wa qaṣadakal-qāṣidūn, wa ammala faḍlaka wa maʿrūfakaṭ-ṭālibūn, wa laka nafaḥātun wa jawāʾiz, wa ʿaṭāyā wa mawāhib, tamunnu bihā ʿalā man tashāʾu min ʿibādik, wa tamnaʿuhā mimman lam tasbiq lahul-ʿināyatu mink, wa hā anadhā ʿabdukal-faqīru ilayk, al-muʾammilu faḍlaka wa maʿrūfak, lā astanidu ilā ʿamalī, fa-innahu qalīl, wa lā ilā quwwatī, fa-innahā ḍaʿīfah, wa lākinnī astanidu ilā faḍlika alladhī lā yaḥudduhu ḥadd. Fa-aṣliḥ qalbī, wa naqqi niyyatī, wajʿal saʿyī fīmā yurḍīk, warzuqnī shukra niʿamika wa ḥusna ʿibādatik. Ilāhī, in kānat lī zallātun faghsilhā bimaghfiratik, wa in kāna fī ṣadrī ḍīqun fa-wassiʿhu binūri dhikrik, wa in ḍalaltu ʿani al-ṭarīqi fa-ruddanī ilayka raddan jamīlā. Wajʿalnī mimman yadhkurūnaka fī al-sarrāʾi wal-ḍarrāʾ, wa yarjiʿūna ilayka fī kulli ḥāl.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "إِلَهِي، مَا أَلْطَفَكَ بِي مَعَ عَظِيمِ جَهْلِي! وَمَا أَرْحَمَكَ بِي مَعَ قَبِيحِ فِعْلِي! إِلَهِي، كُلَّمَا أَخْرَسَنِي لُؤْمِي وَظُلْمِي، أَنْطَقَنِي كَرَمُكَ، وَكُلَّمَا أَيْأَسَتْنِي أَوْصَافِي، أَطْمَعَتْنِي مِنَنُكَ. إِلَهِي، مَاذَا وَجَدَ مَنْ فَقَدَكَ؟ وَمَاذَا فَقَدَ مَنْ وَجَدَكَ؟ إِلَهِي، كَيْفَ يُرْجَى سِوَاكَ، وَأَنْتَ مَا قَطَعْتَ الْإِحْسَانَ؟ وَكَيْفَ يُطْلَبُ مِنْ غَيْرِكَ، وَأَنْتَ مَا بَدَّلْتَ عَادَةَ الِامْتِنَانِ؟ إِلَهِي، كَيْفَ أَخِيبُ وَأَنْتَ أَمَلِي؟ أَمْ كَيْفَ أُهَانُ وَعَلَيْكَ مُتَّكَلِي؟ فَلَا تَصْرِفْنِي عَنْ بَابِكَ، وَلَا تَحْرِمْنِي حُسْنَ الظَّنِّ بِكَ. إِلَهِي، إِنْ ضَعُفَتْ قُوَّتِي فَأَنْتَ سَنَدِي، وَإِنْ قَلَّ زَادِي فَفَضْلُكَ مَوْرِدِي، وَإِنْ طَالَ طَرِيقِي فَهُدَاكَ دَلِيلِي. أَصْلِحْ لِي دِينِي وَدُنْيَايَ، وَاغْفِرْ لِي مَا عَلِمْتُ وَمَا لَمْ أَعْلَمْ، وَاجْعَلْنِي أَرَى نِعْمَتَكَ فِي كُلِّ يَوْمٍ، فَأَشْكُرُهَا بِقَلْبِي وَلِسَانِي وَعَمَلِي.",
    "explanationEs": "¡Oh Dios mío! ¡Qué benévolo eres conmigo a pesar de mi gran ignorancia! ¡Y qué misericordioso eres conmigo a pesar de mis ruines acciones! ¡Oh Dios mío!, cada vez que mi vileza e injusticia me dejan en silencio, Tu generosidad me devuelve la palabra; y cada vez que mis propios defectos me llenan de desesperanza, Tus favores avivan mi anhelo. ¡Oh Dios mío!, ¿qué ha encontrado quien Te ha perdido a Ti? ¿Y qué ha perdido quien Te ha encontrado a Ti? ¡Oh Dios mío!, ¿cómo se va a esperar en otro que no seas Tú cuando nunca has interrumpido Tu benevolencia? ¿O cómo se va a pedir a otro cuando no has cambiado Tu costumbre de otorgar favores? ¡Oh Dios mío!, ¿cómo voy a fracasar si Tú eres mi esperanza? ¿O cómo voy a ser humillado si en Ti está depositada mi confianza? No me apartes de Tu puerta ni me prives de la buena opinión de Ti. ¡Dios mío! Si mi fuerza se debilita, Tú eres mi sostén; si mi provisión es poca, Tu favor es mi recurso; y si mi camino se alarga, Tu guía es mi guía. Rectifica mi religión y mi vida, perdóname lo que sé y lo que no sé, y hazme ver Tu bendición cada día para agradecerla con mi corazón, mi lengua y mis obras.",
    "latin": "Ilāhī, mā alṭafaka bī maʿa ʿaẓīmi jahlī! Wa mā arḥamaka bī maʿa qabīḥi fiʿlī! Ilāhī, kullamā akhrasanī luʾmī wa ẓulmī, anṭaqanī karamuk, wa kullamā ayʾasatnī awṣāfī, aṭmaʿatnī minanuk. Ilāhī, mādhā wajada man faqadak? Wa mādhā faqada man wajadak? Ilāhī, kayfa yurjā siwāka wa Anta mā qaṭaʿtal-iḥsān? Wa kayfa yuṭlabu min ghayrika wa Anta mā baddalta ʿādatal-imtinān? Ilāhī, kayfa akhību wa Anta amalī? Am kayfa uhānu wa ʿalayka muttakalī? Fa-lā taṣrifnī ʿan bābik, wa lā taḥrimnī ḥusna aẓ-ẓanni bik. Ilāhī, in ḍaʿufat quwwatī fa-Anta sanadī, wa in qalla zādī fa-faḍluka mawridī, wa in ṭāla ṭarīqī fa-hudāka dalīlī. Aṣliḥ lī dīnī wa dunyāya, waghfir lī mā ʿalimtu wa mā lam aʿlam, wajʿalnī arā niʿmataka fī kulli yawm, fa-ashkuruhā biqalbī wa lisānī wa ʿamalī.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَسِّرْ لِي حِفْظَ كِتَابِكَ، وَثَبِّتْهُ فِي صَدْرِي حَتَّى لَا يَتَفَلَّتَ مِنِّي.",
    "latin": "Allāhumma yassir lī ḥifẓa kitābik, wathabbithu fī ṣadrī ḥattā lā yatafallata minnī.",
    "explanationEs": "«¡Oh Dios! Facilítame memorizar Tu Libro y afírmalo en mi pecho para que no se me escape».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، قَوِّ حِفْظِي، وَافْتَحْ عَلَيَّ فَهْمَ مَعَانِيهِ، وَارْزُقْنِي صَبْرًا عَلَى الْمُرَاجَعَةِ.",
    "latin": "Yā rabb, qawwi ḥifẓī, waftaḥ ʿalayya fahma maʿānīh, warzuqnī ṣabran ʿalal-murājaʿat.",
    "explanationEs": "«Señor mío, fortalece mi memoria, ábreme la comprensión de sus significados y dame paciencia para repasar».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلِ الْقُرْآنَ شَفِيعًا لِي لَا خَصْمًا عَلَيَّ، وَنُورًا فِي قَبْرِي وَيَوْمَ أَلْقَاكَ.",
    "latin": "Allāhummajʿalil-qurāna shafīʿan lī lā khaṣman ʿalayy, wanūran fī qabrī wayawma alqāk.",
    "explanationEs": "«¡Oh Dios! Haz del Corán un intercesor a mi favor y no un adversario en mi contra, y una luz en mi tumba y el día que Te encuentre».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ حِفْظِي لِكِتَابِكَ خَالِصًا لِوَجْهِكَ، وَاحْفَظْنِي مِنَ الْكَسَلِ وَالتَّسْوِيفِ.",
    "latin": "Allāhummajʿal ḥifẓī likitābika khāliṣan liwajhik, waḥfaẓnī minal-kasali wat-taswīf.",
    "explanationEs": "«¡Oh Dios! Haz que memorizar Tu Libro sea sincero para Ti, y presérvame de la pereza y de dejarlo para después».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، بَارِكْ لِي فِي وَقْتِي، وَاجْعَلْنِي مِنْ أَهْلِ الْقُرْآنِ الْعَامِلِينَ بِهِ لَا الْحَافِظِينَ فَقَطْ.",
    "latin": "Yā rabb, bārik lī fī waqtī, wajʿalnī min ahlil-qurānil-ʿāmilīna bihi lal-ḥāfiẓīna faqaṭ.",
    "explanationEs": "«Señor mío, bendice mi tiempo y hazme de la gente del Corán que obra según él, no solo que lo memoriza».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_gratitude",
  "titleAr": "أريد شكر الله على نعمه",
  "titleEs": "Quiero agradecer a Allah sus bendiciones",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَتَبَسَّمَ ضَاحِكٗا مِّن قَوۡلِهَا وَقَالَ رَبِّ أَوۡزِعۡنِيٓ أَنۡ أَشۡكُرَ نِعۡمَتَكَ ٱلَّتِيٓ أَنۡعَمۡتَ عَلَيَّ وَعَلَىٰ وَٰلِدَيَّ وَأَنۡ أَعۡمَلَ صَٰلِحٗا تَرۡضَىٰهُ وَأَدۡخِلۡنِي بِرَحۡمَتِكَ فِي عِبَادِكَ ٱلصَّٰلِحِينَ ١٩﴾",
    "latin": "❝Fatabassama ḍāḥikan min qawlihā waqāla rabbi awziʿnī an ashkura niʿmataka allatī anʿamta ʿalayya waʿalā wālidayya wa-an aʿmala ṣāliḥan tarḍāhu wa-adkhilnī biraḥmatika fī ʿibādikaṣ-ṣāliḥīn.❞",
    "explanationEs": "[Salomón] al oír lo que ella decía, sonrió y exclamó: “¡Señor mío! Haz que te agradezca los favores que nos has concedido, tanto a mí como a mis padres, que haga obras de bien que Te complazcan, y cuéntame, por Tu misericordia, entre Tus siervos justos”. (27:19) — Traducción de Isa García",
    "note": "النمل ١٩",
    "noteEs": "Corán 27:19",
    "noCounter": true,
    "explanationEn": "So he [Sulaimân (Solomon)] smiled, amused at her speech and said: \"My Lord! Grant me the power and ability that I may be grateful for Your Favours which You have bestowed on me and on my parents, and that I may do righteous good deeds that will please You, and admit me by Your Mercy among Your righteous slaves.\" (27:19) — Translation by Hilali-Khan",
    "explanationFr": "Ces mots firent sourire Salomon qui dit :  Fais, Seigneur, que je Te rende grâce des bienfaits dont Tu m’as comblé, ainsi que mes père et mère, et que j’accomplisse les œuvres qui Te sont agréables. Et veuille m’admettre, par un effet de Ta miséricorde, parmi Tes vertueux serviteurs ! (27:19) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "text": "اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ، أَنْتَ الْحَقُّ، وَوَعْدُكَ حَقٌّ، وَقَوْلُكَ حَقٌّ، وَلِقَاؤُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالسَّاعَةُ حَقٌّ، وَالنَّبِيُّونَ حَقٌّ، وَمُحَمَّدٌ ﷺ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَبِكَ آمَنْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَهَ إِلَّا أَنْتَ",
    "explanationEs": "«Oh Allah, para Ti es la alabanza: Tú eres la luz de los cielos y de la tierra y de cuantos hay en ellos. Para Ti es la alabanza: Tú eres quien sostiene los cielos y la tierra y a cuantos hay en ellos. Para Ti es la alabanza: Tú eres la Verdad; tu promesa es verdad, tu palabra es verdad, el encuentro contigo es verdad, el Paraíso es verdad, el Fuego es verdad, la Hora es verdad, los Profetas son verdad y Muhammad ﷺ es verdad. Oh Allah, a Ti me he sometido, en Ti he puesto mi confianza, en Ti he creído, a Ti me he vuelto arrepentido, por Ti he discutido y a Ti he recurrido para que juzgues. Perdóname lo que he hecho antes y lo que haré después, lo que he ocultado y lo que he manifestado. Tú eres Quien adelanta y Quien atrasa; no hay más dios que Tú».",
    "latin": "Allāhumma laka l-ḥamd, anta nūrus-samāwāti wal-arḍi wa man fīhinn, wa laka l-ḥamd, anta qayyimus-samāwāti wal-arḍi wa man fīhinn, wa laka l-ḥamd, antal-ḥaqq, wa waʿduka ḥaqq, wa qawluka ḥaqq, wa liqāʾuka ḥaqq, wal-jannatu ḥaqq, wan-nāru ḥaqq, was-sāʿatu ḥaqq, wan-nabiyyūna ḥaqq, wa Muḥammadun ṣallallāhu ʿalayhi wa sallama ḥaqq. Allāhumma laka aslamtu, wa ʿalayka tawakkaltu, wa bika āmantu, wa ilayka anabtu, wa bika khāṣamtu, wa ilayka ḥākamtu, faghfir lī mā qaddamtu wa mā akhkhartu, wa mā asrartu wa mā aʿlantu, antal-muqaddimu wa antal-muʾakhkhiru, lā ilāha illā ant.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ومسلم",
    "noteEs": "Bujari y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "الْحَمْدُ لِلَّهِ عَدَدَ مَا خَلَقَ، وَالْحَمْدُ لِلَّهِ مِلْءَ مَا خَلَقَ، وَالْحَمْدُ لِلَّهِ عَدَدَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، وَالْحَمْدُ لِلَّهِ مِلْءَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، وَالْحَمْدُ لِلَّهِ عَدَدَ مَا أَحْصَى كِتَابُهُ، وَالْحَمْدُ لِلَّهِ مِلْءَ مَا أَحْصَى كِتَابُهُ، وَالْحَمْدُ لِلَّهِ عَدَدَ كُلِّ شَيْءٍ، وَالْحَمْدُ لِلَّهِ مِلْءَ كُلِّ شَيْءٍ",
    "explanationEs": "«Alabado sea Allah en número de lo que ha creado; alabado sea Allah en plenitud de lo que ha creado; alabado sea Allah en número de lo que hay en la tierra y en el cielo; alabado sea Allah en plenitud de lo que hay en la tierra y en el cielo; alabado sea Allah en número de lo que ha registrado su Libro; alabado sea Allah en plenitud de lo que ha registrado su Libro; alabado sea Allah en número de todas las cosas; alabado sea Allah en plenitud de todas las cosas».",
    "latin": "Al-ḥamdu lillāhi ʿadada mā khalaq, wal-ḥamdu lillāhi milʾa mā khalaq, wal-ḥamdu lillāhi ʿadada mā fil-arḍi was-samāʾ, wal-ḥamdu lillāhi milʾa mā fil-arḍi was-samāʾ, wal-ḥamdu lillāhi ʿadada mā aḥṣā kitābuh, wal-ḥamdu lillāhi milʾa mā aḥṣā kitābuh, wal-ḥamdu lillāhi ʿadada kulli shayʾ, wal-ḥamdu lillāhi milʾa kulli shayʾ.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "النسائي وابن حبان",
    "noteEs": "Nasai e Ibn Hibban",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "إِلَهِي، مَهْمَا حَمِدْتُكَ فَحَمْدِي قَلِيلٌ فِي جَنْبِ نِعَمِكَ، وَمَهْمَا شَكَرْتُكَ فَشُكْرِي نِعْمَةٌ أُخْرَى مِنْكَ تَسْتَوْجِبُ مِنِّي شُكْرًا جَدِيدًا. أَنْتَ الَّذِي أَعْطَيْتَ قَبْلَ أَنْ أَسْأَلَ، وَسَتَرْتَ قَبْلَ أَنْ أَعْتَذِرَ، وَحَفِظْتَنِي وَأَنَا غَافِلٌ، وَرَزَقْتَنِي وَأَنَا مُقَصِّرٌ. فَلَكَ الْحَمْدُ يَا رَبِّ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ، عَدَدَ خَلْقِكَ، وَرِضَا نَفْسِكَ، وَزِنَةَ عَرْشِكَ، وَمِدَادَ كَلِمَاتِكَ. اللَّهُمَّ لَا تُؤَاخِذْنِي بِتَقْصِيرِي فِي شُكْرِكَ، وَاجْعَلْ نِعَمَكَ عَوْنًا لِي عَلَى طَاعَتِكَ، وَلَا تَجْعَلْهَا اسْتِدْرَاجًا، وَأَتْمِمْ عَلَيَّ فَضْلَكَ فِي الدُّنْيَا وَالْآخِرَةِ. وَأَعِذْنِي مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ، وَاجْعَلْنِي مِنْ عِبَادِكَ الشَّاكِرِينَ. يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ.",
    "explanationEs": "¡Dios mío! Por mucho que Te alabe, mi alabanza es poca frente a Tus bendiciones; y por mucho que Te agradezca, mi gratitud es otra bendición Tuya que exige de mí un nuevo agradecimiento. Tú me diste antes de que Te pidiera, me cubriste antes de que me disculpara, me protegiste mientras estaba distraído y me sustentaste a pesar de mis faltas. Tuya es, Señor, la alabanza, como corresponde a la majestad de Tu Rostro y a la grandeza de Tu soberanía: tanta como el número de Tus criaturas, en la medida de Tu complacencia, el peso de Tu Trono y la tinta de Tus palabras. ¡Oh Allah! No me tomes en cuenta lo poco que Te agradezco; haz que Tus bendiciones me ayuden a obedecerte, no hagas de ellas un engaño gradual, y completa Tu favor sobre mí en esta vida y en la otra. Protégeme de que desaparezcan Tus bendiciones, de que cambie el bienestar que me das, de Tu castigo repentino y de todo lo que provoque Tu ira, y hazme de Tus siervos agradecidos. ¡Oh Dueño de la Majestad y la Generosidad! ¡Oh Viviente, oh Sustentador!",
    "latin": "Ilāhī, mahmā ḥamidtuka fa-ḥamdī qalīlun fī janbi niʿamik, wa mahmā shakartuka fa-shukrī niʿmatun ukhrā minka tastawjibu minnī shukran jadīdā. Antal-ladhī aʿṭayta qabla an asʾal, wa satarta qabla an aʿtadhir, wa ḥafiẓtanī wa anā ghāfil, wa razaqtanī wa anā muqaṣṣir. Fa-lakal-ḥamdu yā Rabbi kamā yanbaghī li-jalāli wajhika wa ʿaẓīmi sulṭānik, ʿadada khalqik, wa riḍā nafsik, wa zinata ʿarshik, wa midāda kalimātik. Allāhumma lā tuʾākhidhnī bi-taqṣīrī fī shukrik, wajʿal niʿamaka ʿawnan lī ʿalā ṭāʿatik, wa lā tajʿalhā-stidrājā, wa atmim ʿalayya faḍlaka fid-dunyā wal-ākhirah. Wa aʿidhnī min zawāli niʿmatik, wa taḥawwuli ʿāfiyatik, wa fujāʾati niqmatik, wa jamīʿi sakhaṭik, wajʿalnī min ʿibādikash-shākirīn. Yā Dhal-jalāli wal-ikrām, yā Ḥayyu yā Qayyūm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "إِلَهِي، فَأَيَّ نِعَمِكَ أُحْصِي عَدَدَهُ، وَأَيَّ عَطَائِكَ أَقُومُ بِشُكْرِهِ؟ أَهُوَ مَا أَسْبَغْتَ عَلَيَّ مِنَ النَّعْمَاءِ، أَمْ مَا صَرَفْتَ عَنِّي مِنَ الضَّرَّاءِ؟ أَمْ مَا سَتَرْتَ عَلَيَّ مِنَ الْعُيُوبِ، أَمْ مَا غَفَرْتَ لِي مِنَ الذُّنُوبِ؟ أَمْ مَا هَدَيْتَنِي إِلَيْهِ مِنَ الْإِيمَانِ، وَحَبَّبْتَ إِلَيَّ مِنَ الْقُرْآنِ؟ أَمْ مَا عَافَيْتَنِي بِهِ فِي بَدَنِي، وَآمَنْتَنِي بِهِ فِي سِرْبِي، وَرَزَقْتَنِي مِنْ قُوتِ يَوْمِي؟ إِلَهِي، لَوْ أَنَّ لِي بِكُلِّ شَعْرَةٍ لِسَانًا يَحْمَدُكَ، مَا وَفَّيْتُ شُكْرَ نِعْمَةٍ وَاحِدَةٍ مِنْ نِعَمِكَ، فَكَيْفَ وَقَدْ تَوَالَتْ عَلَيَّ آلَاؤُكَ لَيْلًا وَنَهَارًا، وَسِرًّا وَجَهْرًا؟ فَلَكَ الْحَمْدُ عَلَى مَا أَعْلَمُ مِنْهَا وَمَا لَا أَعْلَمُ، وَلَكَ الشُّكْرُ عَلَى مَا أَذْكُرُ مِنْهَا وَمَا أَنْسَى، حَمْدًا يَلِيقُ بِجَلَالِكَ، وَشُكْرًا يُوَافِي مَزِيدَ إِحْسَانِكَ. اللَّهُمَّ أَعِنِّي عَلَى شُكْرِكَ، وَاجْعَلْنِي أَسْتَعْمِلُ نِعَمَكَ فِي طَاعَتِكَ، وَلَا تَجْعَلْنِي مِمَّنْ يَتَقَلَّبُ فِي فَضْلِكَ وَهُوَ غَافِلٌ عَنْكَ.",
    "explanationEs": "¡Oh Dios mío! ¿Cuál de Tus favores contaré en número, y por cuál de Tus dones podré dar pleno agradecimiento? ¿Acaso los bienes que me has concedido en abundancia, o la adversidad que has apartado de mí? ¿O los defectos que me has cubierto, o los pecados que me has perdonado? ¿O la fe hacia la que me has guiado y el Corán que me has hecho amar? ¿O la salud que me has dado en el cuerpo, la seguridad en mi hogar y el sustento de cada día? Dios mío, aunque tuviera por cada cabello una lengua que Te alabara, no llegaría a agradecer debidamente uno solo de Tus favores; ¿cómo hacerlo, entonces, si Tus mercedes se suceden sobre mí de noche y de día, en secreto y en público? Tuya es la alabanza por los que conozco y por los que ignoro, y Tuyo el agradecimiento por los que recuerdo y por los que olvido: una alabanza digna de Tu majestad y un agradecimiento a la medida de Tu creciente bondad. Oh Allah, ayúdame a agradecerte, haz que use Tus favores para obedecerte, y no me hagas de quienes viven inmersos en Tu favor mientras se olvidan de Ti.",
    "latin": "Ilāhī, fa-ayya niʿamika uḥṣī ʿadadah, wa ayya ʿaṭāʾika uqūmu bi-shukrih? A-huwa mā asbaghta ʿalayya minan-naʿmāʾ, am mā ṣarafta ʿannī minaḍ-ḍarrāʾ? Am mā satarta ʿalayya mina al-ʿuyūb, am mā ghafarta lī mina adh-dhunūb? Am mā hadaytanī ilayhi mina al-īmān, wa ḥabbabta ilayya mina al-Qurʾān? Am mā ʿāfaytanī bihi fī badanī, wa āmantanī bihi fī sirbī, wa razaqtanī min qūti yawmī? Ilāhī, law anna lī bi-kulli shaʿratin lisānan yaḥmaduk, mā waffaytu shukra niʿmatin wāḥidatin min niʿamik, fa-kayfa wa qad tawālat ʿalayya ālāʾuka laylan wa nahārā, wa sirran wa jahrā? Fa-laka al-ḥamdu ʿalā mā aʿlamu minhā wa mā lā aʿlam, wa laka ash-shukru ʿalā mā adhkuru minhā wa mā ansā, ḥamdan yalīqu bi-jalālik, wa shukran yuwāfī mazīda iḥsānik. Allāhumma aʿinnī ʿalā shukrik, wajʿalnī astaʿmilu niʿamaka fī ṭāʿatik, wa lā tajʿalnī mimman yataqallabu fī faḍlika wa huwa ghāfilun ʿank.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "text": "إِلَهِي، لَكَ الْحَمْدُ عَلَى لُطْفِكَ الَّذِي لَا يَنْقَطِعُ، وَلَكَ الشُّكْرُ عَلَى فَضْلِكَ الَّذِي لَا يُحَدُّ. يَا رَبِّ، أَنْتَ تَعْلَمُ مَا فِي قَلْبِي مِنَ الْحَاجَةِ، وَتَرَى مَا فِي نَفْسِي مِنَ الضَّعْفِ، وَمَعَ ذَلِكَ تَغْمُرُنِي بِرَحْمَتِكَ وَتَفْتَحُ لِي أَبْوَابَ عَطَائِكَ. فَكَمْ مِنْ خَيْرٍ أَرْسَلْتَهُ إِلَيَّ دُونَ أَنْ أَطْلُبَهُ، وَكَمْ مِنْ هَمٍّ أَزَلْتَهُ عَنِّي دُونَ أَنْ أَشْعُرَ. عَلِّمْنِي أَنْ أَشْكُرَكَ بِقَلْبِي قَبْلَ لِسَانِي، وَبِعَمَلِي قَبْلَ كَلَامِي. لَا تَجْعَلْنِي أَنْظُرُ إِلَى مَا فَاتَنِي فَأَنْسَى مَا أَعْطَيْتَنِي، وَلَا أَنْشَغِلُ بِمَا أَتَمَنَّى فَأَغْفُلُ عَمَّا أَمْلِكُ مِنْ نِعَمِكَ. اجْعَلْنِي رَاضِيًا بِقَضَائِكَ، مُطْمَئِنًّا بِذِكْرِكَ، مُقْبِلًا عَلَيْكَ فِي كُلِّ حَالٍ. وَبَارِكْ لِي فِي صِحَّتِي وَوَقْتِي وَأَهْلِي، وَاجْعَلْ كُلَّ نِعْمَةٍ تَمْنَحُنِي إِيَّاهَا سَبَبًا لِقُرْبِي مِنْكَ، وَزِيَادَةً فِي حَمْدِي وَشُكْرِي لَكَ.",
    "explanationEs": "Dios mío, Tuya es la alabanza por Tu bondad inagotable y Tuyo es mi agradecimiento por Tu generosidad infinita. Señor, conoces mis necesidades y ves mis debilidades, y aun así me rodeas de misericordia y abres ante mí las puertas de Tus bendiciones. ¡Cuántos bienes me has enviado sin que los pidiera y cuántas preocupaciones has apartado de mí sin que siquiera lo supiera! Enséñame a agradecerte con el corazón antes que con la lengua, y con mis acciones antes que con mis palabras. No permitas que mire aquello que me falta y olvide todo lo que me has concedido. No dejes que mis deseos me hagan ignorar las bendiciones que ya poseo. Hazme aceptar Tus decisiones con serenidad, encontrar tranquilidad en Tu recuerdo y acercarme a Ti en cualquier circunstancia. Bendice mi salud, mi tiempo y mi familia. Que cada bendición que recibo sea un motivo para acercarme más a Ti y aumentar mi alabanza y mi gratitud.",
    "latin": "Ilāhī, laka al-ḥamdu ʿalā luṭfika alladhī lā yanqaṭiʿ, wa laka ash-shukru ʿalā faḍlika alladhī lā yuḥadd. Yā Rabb, anta taʿlamu mā fī qalbī mina al-ḥājah, wa tarā mā fī nafsī mina aḍ-ḍaʿf, wa maʿa dhālika taghmurunī biraḥmatika wa taftaḥu lī abwāba ʿaṭāʾika. Fakam min khayrin arsaltahu ilayya dūna an aṭlubahu, wa kam min hammin azaltahu ʿannī dūna an ashʿur. ʿAllimnī an ashkuraka biqalbī qabla lisānī, wa biʿamalī qabla kalāmī. Lā tajʿalnī anẓuru ilā mā fātanī fa-ansā mā aʿṭaytanī, wa lā anshaghilu bimā atamannā fa-aghfulu ʿammā amliku min niʿamika. Ijʿalnī rāḍiyan biqaḍāʾika, muṭmaʾinnan bidhikrika, muqbilan ʿalayka fī kulli ḥāl. Wa bārik lī fī ṣiḥḥatī wa waqtī wa ahlī, wajʿal kulla niʿmatin tamnaḥunī iyyāhā sababan liqurbī minka, wa ziyādatan fī ḥamdī wa shukrī laka.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "text": "يَا رَبِّ، لَكَ الْحَمْدُ عَلَى مَا عَلَّمْتَ وَهَدَيْتَ، وَلَكَ الشُّكْرُ عَلَى مَا سَتَرْتَ وَعَافَيْتَ، وَلَكَ الثَّنَاءُ عَلَى مَا أَكْرَمْتَ.\nاللَّهُمَّ مَا أَعْظَمَ فَضْلَكَ، وَمَا أَوْسَعَ رَحْمَتَكَ، وَمَا أَكْثَرَ نِعَمَكَ الَّتِي لَا نُحْسِنُ عَدَّهَا وَلَا نُحْصِي شُكْرَهَا.\nاللَّهُمَّ أَنْتَ الَّذِي أَطْعَمْتَنَا مِنْ جُوعٍ، وَآمَنْتَنَا مِنْ خَوْفٍ، وَكَفَيْتَنَا مَا أَهَمَّنَا، وَفَتَحْتَ لَنَا أَبْوَابَ رَحْمَتِكَ وَإِحْسَانِكَ.\nيَا رَبِّ، لَوْ أَفْنَيْنَا أَعْمَارَنَا فِي حَمْدِكَ، مَا وَفَّيْنَا نِعْمَةً وَاحِدَةً مِنْ نِعَمِكَ، فَلَكَ الْحَمْدُ عَلَى مَا نَعْلَمُ وَمَا لَا نَعْلَمُ.\nاللَّهُمَّ اجْعَلْ قُلُوبَنَا تَفِيضُ بِمَحَبَّتِكَ، وَأَلْسِنَتَنَا تَلْهَجُ بِحَمْدِكَ، وَجَوَارِحَنَا تَشْكُرُكَ بِطَاعَتِكَ.\nاللَّهُمَّ أَدِمْ عَلَيْنَا نِعَمَكَ، وَبَارِكْ لَنَا فِيمَا أَعْطَيْتَنَا، وَلَا تَحْرِمْنَا فَضْلَكَ، وَاجْعَلْنَا مِنَ الْحَامِدِينَ الشَّاكِرِينَ إِلَى يَوْمِ نَلْقَاكَ.",
    "explanationEs": "¡Señor mío! Tuya es la alabanza por lo que nos has enseñado y por habernos guiado, el agradecimiento por habernos cubierto y concedido salud y el elogio por todo el honor con el que nos has favorecido.\n¡Oh Allah! ¡Qué inmenso es Tu favor, qué amplia es Tu misericordia y cuántas son Tus bendiciones, que no sabemos contar ni agradecer como merecen!\n¡Oh Allah! Tú eres Quien nos alimentó cuando teníamos hambre, nos dio seguridad frente al temor, nos bastó ante nuestras preocupaciones y nos abrió las puertas de Su misericordia y generosidad.\n¡Señor mío! Aunque dedicáramos toda nuestra vida a alabarte, jamás podríamos agradecerte plenamente ni siquiera una de Tus bendiciones. Tuya es la alabanza por lo que conocemos y por lo que desconocemos.\n¡Oh Allah! Haz que nuestros corazones rebosen de amor por Ti, que nuestras lenguas permanezcan pronunciando Tu alabanza y que nuestros miembros Te agradezcan mediante la obediencia.\n¡Oh Allah! Haz que Tus bendiciones permanezcan sobre nosotros, bendice lo que nos has concedido, no nos prives de Tu favor y haz que seamos de quienes Te alaban y Te agradecen hasta el día en que nos encontremos Contigo.",
    "latin": "Yā Rabbi, laka al-ḥamdu ʿalā mā ʿallamta wa hadayta, wa-laka ash-shukru ʿalā mā satarta wa ʿāfayta, wa-laka ath-thanāʾu ʿalā mā akramta.\nAllāhumma mā aʿẓama faḍlaka, wa-mā awsaʿa raḥmataka, wa-mā akthara niʿamaka allatī lā nuḥsinu ʿaddahā wa-lā nuḥṣī shukrahā.\nAllāhumma anta alladhī aṭʿamtanā min jūʿ, wa-āmantanā min khawf, wa-kafaytanā mā ahammanā, wa-fataḥta lanā abwāba raḥmatika wa-iḥsānika.\nYā Rabbi, law afnaynā aʿmāranā fī ḥamdika, mā waffaynā niʿmatan wāḥidatan min niʿamika, fa-laka al-ḥamdu ʿalā mā naʿlamu wa-mā lā naʿlam.\nAllāhumma ijʿal qulūbanā tafīḍu bi-maḥabbatika, wa-alsinatanā talhaju bi-ḥamdika, wa-jawāriḥanā tashkuruka bi-ṭāʿatika.\nAllāhumma adim ʿalaynā niʿamaka, wa-bārik lanā fīmā aʿṭaytanā, wa-lā taḥrimnā faḍlaka, wa-ijʿalnā mina al-ḥāmidīna ash-shākirīn ilā yawmi nalqāka.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْنِي لَكَ شَكُورًا، وَأَعِنِّي عَلَى شُكْرِ نِعَمِكَ بِقَلْبِي وَلِسَانِي وَعَمَلِي.",
    "latin": "Allāhummajʿalnī laka shakūrā, wa-aʿinnī ʿalā shukri niʿamika biqalbī walisānī waʿamalī.",
    "explanationEs": "«¡Oh Dios! Hazme muy agradecido contigo y ayúdame a agradecer Tus bendiciones con mi corazón, mi lengua y mis obras».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَجْعَلْ نِعَمَكَ عَلَيَّ سَبَبًا لِلْغَفْلَةِ، وَاجْعَلْهَا عَوْنًا لِي عَلَى طَاعَتِكَ.",
    "latin": "Yā rabb, lā tajʿal niʿamaka ʿalayya sababan lil-ghaflat, wajʿalhā ʿawnan lī ʿalā ṭāʿatik.",
    "explanationEs": "«Señor mío, no hagas de Tus bendiciones sobre mí una causa de distracción; haz que me ayuden a obedecerte».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَكَ الْحَمْدُ عَلَى مَا أَعْطَيْتَ وَمَا مَنَعْتَ، وَعَلَى مَا سَتَرْتَ وَمَا عَافَيْتَ.",
    "latin": "Allāhumma lakal-ḥamdu ʿalā mā aʿṭayta wamā manaʿt, waʿalā mā satarta wamā ʿāfayt.",
    "explanationEs": "«¡Oh Dios! Tuya es la alabanza por lo que diste y por lo que negaste, por lo que cubriste y por la salud que concediste».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_oppressed",
  "titleAr": "أتعرض للظلم",
  "titleEs": "Sufro una injusticia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَدَعَا رَبَّهُۥٓ أَنِّي مَغۡلُوبٞ فَٱنتَصِرۡ ١٠﴾",
    "latin": "❝Fadaʿā rabbahū annī maghlūbun fantaṣir.❞",
    "explanationEs": "Entonces [Noé] invocó a su Señor: “¡Me han vencido, Te pido ayuda!” (54:10) — Traducción de Isa García",
    "note": "القمر ١٠",
    "noteEs": "Corán 54:10",
    "noCounter": true,
    "explanationEn": "Then he invoked his Lord (saying): \"I have been overcome, so help (me)!\" (54:10) — Translation by Hilali-Khan",
    "explanationFr": "Invoquant son Seigneur, il dit :  Venge-moi de ce peuple qui me laisse impuissant ! (54:10) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَخَرَجَ مِنۡهَا خَآئِفٗا يَتَرَقَّبُۖ قَالَ رَبِّ نَجِّنِي مِنَ ٱلۡقَوۡمِ ٱلظَّٰلِمِينَ ٢١﴾",
    "latin": "❝Fakharaja minhā khāʾifan yataraqqab qāla rabbi najjinī minal-qawmiẓ-ẓālimīn.❞",
    "explanationEs": "Presuroso, Moisés se alejó de la ciudad con temor y cautela, diciendo: “¡Señor mío! Protégeme de los opresores”. (28:21) — Traducción de Isa García",
    "note": "القصص ٢١",
    "noteEs": "Corán 28:21",
    "noCounter": true,
    "explanationEn": "So he escaped from there, looking about in a state of fear. He said: \"My Lord! Save me from the people who are Zâlimûn (polytheists and wrong-doers)!\" (28:21) — Translation by Hilali-Khan",
    "explanationFr": "Avec la même appréhension et toujours sur ses gardes, Moïse quitta la ville en implorant :  Sauve-moi, Seigneur, de ce peuple injuste. (28:21) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ",
    "latin": "Allāhummakfinīhim bimā shiʾt",
    "explanationEs": "«¡Oh Dios! Líbrame de ellos como Tú quieras».",
    "note": "مسلم ٣٠٠٥",
    "noteEs": "Muslim 3005",
    "noteBefore": "قَالَهَا الْغُلَامُ الْمُؤْمِنُ فِي قِصَّةِ أَصْحَابِ الْأُخْدُودِ:",
    "noteBeforeEs": "Lo dijo el joven creyente en la historia de la gente del foso:",
    "noCounter": true,
    "noteBeforeFr": "Le jeune croyant l’a dit dans l’histoire des gens de la fosse :",
    "noteBeforeEn": "The believing youth said this in the story of the People of the Trench:"
   },
   {
    "itemNumber": 4,
    "text": "إِلَهِي: لَوْلَا أَنَّكَ بِالْفَضْلِ تَجُودُ مَا كَانَ عَبْدُكَ إِلَى الذَّنْبِ يَعُودُ. وَلَوْلَا مَحَبَّتُكَ لِلْغُفْرَانِ مَا أَمْهَلْتَ مَنْ يُبَارِزُكَ بِالْعِصْيَانِ، وَأَسْبَلْتَ سِتْرَكَ عَلَى مَنْ أَسْبَلَ ذَيْلَ النِّسْيَانِ، وَقَابَلْتَ إِسَاءَتَنَا مِنْكَ بِالْإِحْسَانِ. يَا رَبِّ، لَا تَجْعَلْ إِمْهَالَكَ لَنَا سَبَبًا لِزِيَادَةِ غَفْلَتِنَا، بَلِ اجْعَلْهُ فُرْصَةً لِنَرْجِعَ وَنُصْلِحَ مَا فَسَدَ مِنْ أَعْمَالِنَا. عَلِّمْنَا أَنْ نَسْتَحْيِيَ مِنْكَ حَقَّ الْحَيَاءِ، وَأَنْ نَحْفَظَ أَلْسِنَتَنَا مِنَ الْكَذِبِ وَالْغِيبَةِ، وَأَيْدِيَنَا مِنَ الظُّلْمِ، وَقُلُوبَنَا مِنَ الْحِقْدِ وَالْكِبْرِ. إِلَهِي، اجْعَلْ تَوْبَتَنَا صَادِقَةً، وَعَزْمَنَا عَلَى الْخَيْرِ ثَابِتًا، وَاجْعَلْ مَا بَقِيَ مِنْ أَعْمَارِنَا أَفْضَلَ مِمَّا مَضَى، وَاخْتِمْ لَنَا بِرِضَاكَ وَمَغْفِرَتِكَ. وَارْزُقْنَا قُلُوبًا لَيِّنَةً تَرْحَمُ الضَّعِيفَ، وَتَعْفُو عَمَّنْ أَسَاءَ، وَتَسْعَى فِي الْخَيْرِ دُونَ انْتِظَارِ مَدْحٍ أَوْ جَزَاءٍ.",
    "explanationEs": "¡Oh Dios mío! Si no fuera porque Te prodigas con gracia, Tu siervo no habría vuelto al pecado. Y si no fuera por Tu amor al perdón, no habrías dado tregua a quien Te desafía con la desobediencia, ni habrías extendido Tu velo sobre quien desplegó el manto del olvido, ni habrías respondido a nuestra mala acción con Tu beneficencia. Señor, no hagas de Tu paciencia con nosotros una causa de aumento de nuestra negligencia, sino una oportunidad para volver y reparar lo que se ha corrompido de nuestras obras. Enséñanos a sentir pudor ante Ti como es debido, a guardar nuestras lenguas de la mentira y la murmuración, nuestras manos de la injusticia y nuestros corazones del rencor y la soberbia. ¡Dios mío! Haz sincero nuestro arrepentimiento, firme nuestra determinación en el bien, haz que lo que queda de nuestras vidas sea mejor que lo pasado, y sella nuestro final con Tu complacencia y Tu perdón. Concédenos corazones blandos que se compadezcan del débil, perdonen a quien hace daño y obren el bien sin esperar elogio ni recompensa.",
    "latin": "Ilāhī: lawlā annaka bil-faḍli tajūdu mā kāna ʿabduka ilādh-dhanbi yaʿūd. Wa lawlā maḥabbatuka lil-ghufrāni mā amhalta man yubārizuka bil-ʿiṣyān, wa asbalta sitraka ʿalā man asbala dhaylan-nisyān, wa qābalta isāʾatanā minka bil-iḥsān. Yā Rabbi, lā tajʿal imhālaka lanā sababan li-ziyādati ghaflatinā, bal ijʿalhu furṣatan li-narjiʿa wa nuṣliḥa mā fasada min aʿmālinā. ʿAllimnā an nastaḥyiya minka ḥaqqal-ḥayāʾ, wa an naḥfaẓa alsinatanā minal-kadhibi wal-ghībah, wa aydiyanā minaẓ-ẓulm, wa qulūbanā minal-ḥiqdi wal-kibr. Ilāhī, ijʿal tawbatanā ṣādiqah, wa ʿazmanā ʿalal-khayri thābitā, wajʿal mā baqiya min aʿmārinā afḍala mimmā maḍā, wa-khtim lanā biriḍāka wa maghfiratik. Warzuqnā qulūban layyinatan tarḥamuḍ-ḍaʿīf, wa taʿfū ʿamman asāʾ, wa tasʿā fīl-khayri dūna intiẓāri madḥin aw jazāʾ.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "إِلَهِي: كَيْفَ يُنَاجِيكَ فِي الصَّلَوَاتِ مَنْ يَعْصِيكَ فِي الْخَلَوَاتِ، لَوْلَا حِلْمُكَ؟ أَمْ كَيْفَ يَدْعُوكَ فِي الْحَاجَاتِ مَنْ يَنْسَاكَ عِنْدَ الشَّهَوَاتِ، لَوْلَا فَضْلُكَ؟ لَا تَجْعَلْنَا مِمَّنْ يَعْرِفُونَ الْحَقَّ ثُمَّ يَتْرُكُونَهُ، أَوْ يَسْأَلُونَكَ عِنْدَ الشِّدَّةِ ثُمَّ يَنْسَوْنَكَ عِنْدَ الرَّخَاءِ. بَلِ اجْعَلْنَا شَاكِرِينَ فِي النِّعْمَةِ، صَابِرِينَ فِي الْبَلَاءِ، مُخْلِصِينَ فِي الْعَمَلِ، مُتَوَاضِعِينَ مَعَ عِبَادِكَ. وَاغْفِرْ لَنَا مَا أَسْرَرْنَا وَمَا أَعْلَنَّا، وَأَصْلِحْ مَا بَيْنَنَا وَبَيْنَكَ وَمَا بَيْنَنَا وَبَيْنَ خَلْقِكَ، وَاجْعَلْ آخِرَ أَعْمَالِنَا خَيْرَهَا، وَآخِرَ أَيَّامِنَا أَقْرَبَهَا إِلَى رِضَاكَ. وَاجْعَلْنَا إِذَا أَذْنَبْنَا سَارَعْنَا إِلَى الِاسْتِغْفَارِ، وَإِذَا أَنْعَمْتَ عَلَيْنَا سَابَقْنَا إِلَى الشُّكْرِ، وَإِذَا ابْتُلِينَا تَمَسَّكْنَا بِالصَّبْرِ وَالثِّقَةِ بِحُسْنِ تَدْبِيرِكَ. وَاجْعَلْ فِي بُيُوتِنَا مَوَدَّةً وَسَكِينَةً، وَفِي أَقْوَالِنَا صِدْقًا وَحِكْمَةً.",
    "explanationEs": "¡Oh Dios mío! ¿Cómo va a invocarte en las oraciones quien Te desobedece en la intimidad, si no fuera por Tu clemencia? ¿O cómo va a llamarte en sus necesidades quien Te olvida ante las pasiones, si no fuera por Tu favor? No nos hagas de quienes conocen la verdad y luego la abandonan, o Te piden en la dificultad y luego Te olvidan en la facilidad. Haznos agradecidos en la bendición, pacientes en la prueba, sinceros en la obra y humildes con Tus siervos. Perdónanos lo que ocultamos y lo que manifestamos; rectifica lo que hay entre nosotros y Tú, y lo que hay entre nosotros y Tu creación; haz que nuestras últimas obras sean las mejores y nuestros últimos días los más cercanos a Tu complacencia. Haz que cuando pequemos nos apresuremos al perdón, cuando nos concedas nos adelantemos al agradecimiento, y cuando nos pruebes nos aferremos a la paciencia y a la confianza en Tu buen gobierno. Pon en nuestros hogares afecto y serenidad, y en nuestras palabras veracidad y sabiduría.",
    "latin": "Ilāhī: kayfa yunājīka fīṣ-ṣalawāti man yaʿṣīka fīl-khalawāt, lawlā ḥilmuk? Am kayfa yadʿūka fīl-ḥājāti man yansāka ʿindash-shahawāt, lawlā faḍluk? Lā tajʿalnā mimman yaʿrifūnal-ḥaqqa thumma yatrukūnah, aw yasʾalūnaka ʿindash-shiddati thumma yansawnaka ʿindar-rakhāʾ. Bal ijʿalnā shākirīna fīn-niʿmah, ṣābirīna fīl-balāʾ, mukhliṣīna fīl-ʿamal, mutawāḍiʿīna maʿa ʿibādik. Waghfir lanā mā asrarnā wa mā aʿlannā, wa aṣliḥ mā baynanā wa baynaka wa mā baynanā wa bayna khalqik, wajʿal ākhira aʿmālinā khayrahā, wa ākhira ayyāminā aqrabahā ilā riḍāk. Wajʿalnā idhā adhnabnā sāraʿnā ilal-istighfār, wa idhā anʿamta ʿalaynā sābaqnā ilash-shukr, wa idhā ibtulīnā tamassaknā biṣ-ṣabri wath-thiqati biḥusni tadbīrik. Wajʿal fī buyūtinā mawaddatan wa sakīnah, wa fī aqwālinā ṣidqan wa ḥikmah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي مَظْلُومٌ فَانْصُرْنِي، وَاجْعَلْ لِي مِنْ أَمْرِي فَرَجًا وَمَخْرَجًا.",
    "latin": "Allāhumma innī maẓlūmun fanṣurnī, wajʿal lī min amrī farajan wamakhrajā.",
    "explanationEs": "«¡Oh Dios! Soy víctima de una injusticia, auxíliame y dame en mi asunto alivio y una salida».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، احْكُمْ بَيْنِي وَبَيْنَ مَنْ ظَلَمَنِي بِالْحَقِّ، وَأَظْهِرْ حَقِّي، وَرُدَّ إِلَيَّ مَا أُخِذَ مِنِّي.",
    "latin": "Yā rabb, uḥkum baynī wabayna man ẓalamanī bil-ḥaqq, wa-aẓhir ḥaqqī, warudda ilayya mā ukhidha minnī.",
    "explanationEs": "«Señor mío, juzga con la verdad entre quien me oprimió y yo, haz evidente mi derecho y devuélveme lo que me quitaron».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ احْفَظْ قَلْبِي مِنَ الْحِقْدِ وَلِسَانِي مِنَ التَّجَاوُزِ، فَلَا أَظْلِمُ كَمَا ظُلِمْتُ.",
    "latin": "Allāhummaḥfaẓ qalbī minal-ḥiqdi walisānī minat-tajāwuz, falā aẓlimu kamā ẓulimt.",
    "explanationEs": "«¡Oh Dios! Guarda mi corazón del rencor y mi lengua de excederme, para que no sea injusto como lo han sido conmigo».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي الصَّبْرَ الْجَمِيلَ، وَثَبِّتْنِي عَلَى الْحَقِّ وَإِنْ قَلَّ نَاصِرُوهُ.",
    "latin": "Allāhummarzuqniṣ-ṣabral-jamīl, wathabbitnī ʿalal-ḥaqqi wa-in qalla nāṣirūh.",
    "explanationEs": "«¡Oh Dios! Concédeme una paciencia hermosa y afírmame en la verdad aunque pocos la apoyen».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، كُنْ لِي وَلِيًّا حِينَ يَخْذُلُنِي النَّاسُ، وَعَوِّضْنِي خَيْرًا مِمَّا فَاتَنِي.",
    "latin": "Yā rabb, kun lī waliyyan ḥīna yakhdhulunin-nās, waʿawwiḍnī khayran mimmā fātanī.",
    "explanationEs": "«Señor mío, sé mi protector cuando la gente me abandone, y compénsame con algo mejor de lo que perdí».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_hard_trial",
  "titleAr": "أمر بابتلاء صعب وأريد الخروج منه",
  "titleEs": "Atravieso una prueba difícil y quiero salir de ella",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلَمَّا بَرَزُواْ لِجَالُوتَ وَجُنُودِهِۦ قَالُواْ رَبَّنَآ أَفۡرِغۡ عَلَيۡنَا صَبۡرٗا وَثَبِّتۡ أَقۡدَامَنَا وَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٥٠﴾",
    "latin": "❝Walammā barazū lijālūta wajunūdihī qālū rabbanā afrigh ʿalaynā ṣabran wathabbit aqdāmanā wanṣurnā ʿalal-qawmil-kāfirīn.❞",
    "explanationEs": "Al enfrentarse a Goliat y sus soldados suplicaban: “¡Señor nuestro! Danos paciencia, mantennos firmes y concédenos la victoria sobre los que niegan la verdad”. (2:250) — Traducción de Isa García",
    "note": "البقرة ٢٥٠",
    "noteEs": "Corán 2:250",
    "noCounter": true,
    "explanationEn": "And when they advanced to meet Jâlût (Goliath) and his forces, they invoked: \"Our Lord! Pour forth on us patience, and set firm our feet and make us victorious over the disbelieving people.\" (2:250) — Translation by Hilali-Khan",
    "explanationFr": "Lorsqu’ils firent face à Goliath et son armée, ils implorèrent :  Veuille, Seigneur, nous armer de patience, raffermir nos pas et nous faire triompher de ce peuple impie ! (2:250) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَمَا تَنقِمُ مِنَّآ إِلَّآ أَنۡ ءَامَنَّا بِـَٔايَٰتِ رَبِّنَا لَمَّا جَآءَتۡنَاۚ رَبَّنَآ أَفۡرِغۡ عَلَيۡنَا صَبۡرٗا وَتَوَفَّنَا مُسۡلِمِينَ ١٢٦﴾",
    "latin": "❝Wamā tanqimu minnā illā an āmannā biʾāyāti rabbinā lammā jāʾatnā rabbanā afrigh ʿalaynā ṣabran watawaffanā muslimīn.❞",
    "explanationEs": "Solo te vengas de nosotros porque hemos creído cuando llegaron los milagros de nuestro Señor. ¡Señor nuestro! Danos paciencia y haznos morir musulmanes, sometidos a Ti”. (7:126) — Traducción de Isa García",
    "note": "الأعراف ١٢٦",
    "noteEs": "Corán 7:126",
    "noCounter": true,
    "explanationEn": "\"And you take vengeance on us only because we believed in the Ayât (proofs, evidence, lessons, signs, etc.) of our Lord when they reached us! Our Lord! pour out on us patience, and cause us to die as Muslims.\" (7:126) — Translation by Hilali-Khan",
    "explanationFr": "Le seul reproche que tu puisses d’ailleurs nous faire est d’avoir cru aux signes de notre Seigneur qui se sont manifestés à nous. Veuille, Seigneur, nous armer de patience et nous rappeler à Toi entièrement soumis à Ta volonté. (7:126) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "text": "الْحَمْدُ لِلَّهِ فِي السَّرَّاءِ وَالضَّرَّاءِ، وَالْحَمْدُ لِلَّهِ فِي الشِّدَّةِ وَالرَّخَاءِ، وَالْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ. إِلَهِي، إِنْ أَعْطَيْتَنِي فَبِفَضْلِكَ، وَإِنْ مَنَعْتَنِي فَبِحِكْمَتِكَ، وَإِنِ ابْتَلَيْتَنِي فَبِعَدْلِكَ وَرَحْمَتِكَ، وَأَنْتَ أَعْلَمُ بِمَا يُصْلِحُنِي مِنِّي. فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، وَلَكَ الْحَمْدُ عَلَى مَا قَدَّرْتَ، وَلَكَ الْحَمْدُ عَلَى مَا صَرَفْتَ عَنِّي مِنَ الشَّرِّ وَأَنَا لَا أَعْلَمُ. اللَّهُمَّ اجْعَلْنِي صَابِرًا عِنْدَ الْبَلَاءِ، شَاكِرًا عِنْدَ الرَّخَاءِ، رَاضِيًا بِمُرِّ الْقَضَاءِ، وَلَا تَجْعَلْ فِي قَلْبِي اعْتِرَاضًا عَلَى حُكْمِكَ، فَإِنَّكَ أَنْتَ الْحَكِيمُ الْعَلِيمُ، وَإِنَّكَ أَرْحَمُ بِي مِنْ نَفْسِي. اللَّهُمَّ ارْزُقْنِي قَلْبًا يَرَى نِعْمَتَكَ فِي الْمَنْعِ كَمَا يَرَاهَا فِي الْعَطَاءِ، وَلِسَانًا لَا يَفْتُرُ عَنْ حَمْدِكَ فِي كُلِّ حِينٍ، يَا أَرْحَمَ الرَّاحِمِينَ.",
    "explanationEs": "Alabado sea Allah en la prosperidad y en la adversidad; alabado sea Allah en la dificultad y en la holgura; alabado sea Allah en toda circunstancia. ¡Dios mío! Si me das, es por Tu favor; si me niegas, es por Tu sabiduría; y si me pruebas, es por Tu justicia y Tu misericordia, y Tú sabes mejor que yo lo que me conviene. Tuya es la alabanza por lo que has decretado, Tuya es la alabanza por lo que has dispuesto, y Tuya es la alabanza por el mal que has apartado de mí sin que yo lo sepa. ¡Oh Allah! Hazme paciente en la prueba, agradecido en la holgura y conforme con lo amargo del decreto, y no pongas en mi corazón objeción alguna a Tu juicio, pues Tú eres el Sabio, el Omnisciente, y eres más misericordioso conmigo que yo mismo. ¡Oh Allah! Concédeme un corazón que vea Tu bendición en lo que me niegas igual que en lo que me das, y una lengua que no deje de alabarte en todo momento, ¡oh el más Misericordioso de los misericordiosos!",
    "latin": "Al-ḥamdu lillāhi fis-sarrāʾi waḍ-ḍarrāʾ, wal-ḥamdu lillāhi fish-shiddati war-rakhāʾ, wal-ḥamdu lillāhi ʿalā kulli ḥāl. Ilāhī, in aʿṭaytanī fa-bi-faḍlik, wa in manaʿtanī fa-bi-ḥikmatik, wa in ibtalaytanī fa-bi-ʿadlika wa raḥmatik, wa anta aʿlamu bimā yuṣliḥunī minnī. Fa-lakal-ḥamdu ʿalā mā qaḍayt, wa lakal-ḥamdu ʿalā mā qaddart, wa lakal-ḥamdu ʿalā mā ṣarafta ʿannī minash-sharri wa anā lā aʿlam. Allāhumma-jʿalnī ṣābiran ʿindal-balāʾ, shākiran ʿindar-rakhāʾ, rāḍiyan bi-murril-qaḍāʾ, wa lā tajʿal fī qalbī-ʿtirāḍan ʿalā ḥukmik, fa-innaka antal-Ḥakīmul-ʿAlīm, wa innaka arḥamu bī min nafsī. Allāhumma-rzuqnī qalban yarā niʿmataka fil-manʿi kamā yarāhā fil-ʿaṭāʾ, wa lisānan lā yafturu ʿan ḥamdika fī kulli ḥīn, yā Arḥamar-rāḥimīn.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "سُبْحَانَكَ يَا حَكِيمُ، يَا مَنْ وَضَعَ كُلَّ شَيْءٍ فِي مَوْضِعِهِ، وَأَجْرَى الْأُمُورَ بِحِكْمَةٍ لَا يَبْلُغُ الْعَقْلُ كُنْهَهَا. لَا تَخْلُقُ عَبَثًا، وَلَا تُدَبِّرُ سُدًى، وَلَا يَخْلُو أَمْرٌ مِنْ أَمْرِكَ مِنْ حِكْمَةٍ وَتَقْدِيرٍ. فِي اخْتِلَافِ الْفُصُولِ آيَاتٌ، وَفِي تَعَاقُبِ الْأَيَّامِ عِبَرٌ، وَفِي دَقَائِقِ الْخَلْقِ شَوَاهِدُ عَلَى حُسْنِ تَدْبِيرِكَ. أَنْتَ الْحَكَمُ الْعَدْلُ، وَأَنْتَ الْخَبِيرُ بِمَا تُخْفِي الصُّدُورُ، وَمَا تَحْمِلُ الْأَزْمِنَةُ مِنْ أَحْدَاثٍ. إِلَهِي، قَدْ تَقْصُرُ نَظْرَتِي عَنْ فَهْمِ مَا تُجْرِيهِ، وَيَغِيبُ عَنِّي سِرُّ مَا تُقَدِّرُهُ، وَلَكِنِّي أُسَبِّحُكَ وَأُنَزِّهُكَ عَنْ كُلِّ نَقْصٍ، وَأُقِرُّ بِأَنَّ حِكْمَتَكَ تَعْلُو فَوْقَ فَهْمِي. فَلَكَ الْحَمْدُ عَلَى تَدْبِيرِكَ، وَلَكَ الثَّنَاءُ عَلَى عَدْلِكَ، وَلَكَ التَّقْدِيسُ فِي كُلِّ مَا قَضَيْتَ. وَأَشْهَدُ أَنَّكَ أَحْكَمُ الْحَاكِمِينَ، وَأَنَّكَ لَا تَظْلِمُ مِثْقَالَ ذَرَّةٍ.",
    "explanationEs": "Gloria a Ti, oh Sabio, que has puesto cada cosa en su lugar y conduces todos los asuntos con una sabiduría cuya profundidad la razón no puede alcanzar. No creas nada en vano ni dispones los acontecimientos sin propósito; en Tus decretos hay sabiduría y medida. En la sucesión de las estaciones hay señales, en el paso de los días hay lecciones y en los detalles de la creación aparecen pruebas de la perfección de Tu gobierno. Tú eres el Juez justo, el Conocedor de lo que esconden los corazones y de los acontecimientos que trae el tiempo. Dios mío, mi mirada puede ser demasiado limitada para comprender lo que dispones, y el secreto de Tus decretos puede permanecer oculto para mí; pero Te glorifico por encima de toda imperfección y reconozco que Tu sabiduría supera mi entendimiento. Tuya es la alabanza por Tu gobierno, Tuya la exaltación por Tu justicia y Tuya la santificación por cuanto has decretado. Atestiguo que Tú eres el más justo de los jueces y que no cometes injusticia ni del peso de un átomo.",
    "latin": "Subḥānaka yā Ḥakīm, yā man waḍaʿa kulla shayʾin fī mawḍiʿih, wa-ajrā al-umūra bi-ḥikmatin lā yablughu al-ʿaqlu kunhahā. Lā takhluqu ʿabathan, wa-lā tudabbiru sudan, wa-lā yakhlū amrun min amrik min ḥikmatin wa-taqdīr. Fī ikhtilāfi al-fuṣūli āyāt, wa-fī taʿāqubi al-ayyāmi ʿibar, wa-fī daqāʾiqi al-khalqi shawāhidu ʿalā ḥusni tadbīrik. Anta al-Ḥakamu al-ʿAdl, wa-anta al-Khabīru bimā tukhfī al-ṣudūr, wa-mā taḥmilu al-azminatu min aḥdāth. Ilāhī, qad taqṣuru naẓratī ʿan fahmi mā tujrīh, wa-yaghību ʿannī sirru mā tuqaddiruh, wa-lākinnī usabbiḥuka wa-unazzihuka ʿan kulli naqṣ, wa-uqirru bi-anna ḥikmataka taʿlū fawqa fahmī. Fa-laka al-ḥamdu ʿalā tadbīrik, wa-laka al-thanāʾu ʿalā ʿadlik, wa-laka al-taqdīsu fī kulli mā qaḍayt. Wa ashhadu annaka aḥkamu al-ḥākimīn, wa annaka lā taẓlimu mithqāla dharrah.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "فَاللَّهُمَّ، إِنْ كَانَتْ رَحْمَتُكَ لِلْمُحْسِنِينَ، فَإِلَى أَيْنَ تَذْهَبُ آمَالُ الْمُذْنِبِينَ؟ إِلَهِي، بِبَابِكَ أَنَخْنَا، وَلِمَعْرُوفِكَ تَعَرَّضْنَا، وَبِكَرَمِكَ تَعَلَّقْنَا، وَبِتَقْصِيرِنَا اعْتَرَفْنَا، وَأَنْتَ أَكْرَمُ مَسْؤُولٍ، وَأَعْظَمُ مَأْمُولٍ. اللَّهُمَّ ارْحَمْ عِبَادًا غَرَّهُمْ طُولُ إِمْهَالِكَ، وَأَطْمَعَهُمْ دَوَامُ إِفْضَالِكَ، وَمَدُّوا أَيْدِيَهُمْ إِلَى كَرِيمِ نَوَالِكَ، وَتَيَقَّنُوا أَلَّا غِنَى لَهُمْ عَنْ سُؤَالِكَ. إِلَهِي، أَنَا الْفَقِيرُ فِي غِنَايَ، فَكَيْفَ لَا أَكُونُ فَقِيرًا فِي فَقْرِي؟ إِلَهِي، أَنَا الْجَاهِلُ فِي عِلْمِي، فَكَيْفَ لَا أَكُونُ جَهُولًا فِي جَهْلِي؟ إِلَهِي، مِنِّي مَا يَلِيقُ بِلُؤْمِي، وَمِنْكَ مَا يَلِيقُ بِكَرَمِكَ. إِلَهِي، مَا أَحْلَمَكَ عَنِّي وَقَدْ عَصَيْتُكَ! وَمَا أَكْرَمَكَ عَلَيَّ وَقَدْ قَصَّرْتُ! وَمَا أَقْرَبَكَ مِنِّي بِرَحْمَتِكَ! وَمَا أَبْعَدَنِي عَنْكَ بِجَهْلِي وَإِسْرَافِي عَلَى نَفْسِي!",
    "explanationEs": "¡Oh Allah! Si Tu misericordia fuera solo para los bienhechores, ¿a dónde irían las esperanzas de los pecadores? ¡Oh Dios mío! Ante Tu puerta nos hemos arrodillado, a Tu bondad nos hemos expuesto, a Tu generosidad nos hemos aferrado y nuestra falta hemos reconocido; y Tú eres el más Noble al que se le pide y la más grande Esperanza. ¡Oh Allah! Ten misericordia de Tus siervos a quienes engañó la longitud de Tu paciencia, a quienes incentivó la continuidad de Tu favor, y que extendieron sus manos hacia Tu noble concesión, convencidos de que no pueden prescindir de pedirte. ¡Oh Dios mío! Soy necesitado en mi riqueza, ¿cómo no seré necesitado en mi pobreza? Soy ignorante en mi conocimiento, ¿cómo no seré ignorante en mi ignorancia? ¡Oh Dios mío! De mí procede lo que corresponde a mi mezquindad, y de Ti procede lo que corresponde a Tu generosidad. ¡Oh Dios mío! ¡Qué indulgente eres conmigo aunque Te he desobedecido, qué generoso eres conmigo aunque me he quedado corto, qué cerca estás de mí con Tu misericordia, y qué lejos estoy yo de Ti por mi ignorancia y mis excesos!",
    "latin": "Fa-Allāhumma, in kānat raḥmatuka lil-muḥsinīn, fa-ilā ayna tadhabu āmālul-mudhnibīn? Ilāhī, bi-bābika anakhnā, wa li-maʿrūfika taʿarraḍnā, wa bi-karamika taʿallaqnā, wa bi-taqṣīrinā iʿtarafnā, wa Anta akramu masʾūl, wa aʿẓamu maʾmūl. Allāhumma irḥam ʿibādan gharrahum ṭūlu imhālik, wa aṭmaʿahum dawāmu ifḍālik, wa maddū aydiyahum ilā karīmi nawālik, wa tayaqqanū allā ghinā lahum ʿan suʾālik. Ilāhī, ana al-faqīru fī ghināy, fa-kayfa lā akūnu faqīran fī faqrī? Ilāhī, ana al-jāhilu fī ʿilmī, fa-kayfa lā akūnu jahūlan fī jahlī? Ilāhī, minnī mā yalīqu bi-luʾmī, wa minka mā yalīqu bi-karamik. Ilāhī, mā aḥlamaka ʿannī wa qad ʿaṣaytuk! Wa mā akramaka ʿalayya wa qad qaṣṣart! Wa mā aqrabaka minnī bi-raḥmatik! Wa mā abʿadanī ʿanka bi-jahlī wa isrāfī ʿalā nafsī!",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَعِنِّي عَلَى حَمْلِ هَذَا الْبَلَاءِ بِصَبْرٍ لَا يَنْفَدُ وَرِضًا بِحُكْمِكَ.",
    "latin": "Allāhumma aʿinnī ʿalā ḥamli hādhal-balāʾi biṣabrin lā yanfadu wariḍan biḥukmik.",
    "explanationEs": "«¡Oh Dios! Ayúdame a llevar esta prueba con una paciencia que no se agote y conformidad con Tu decreto».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، اكْشِفْ عَنِّي هَذَا الْبَلَاءَ، وَاجْعَلْ عَاقِبَتَهُ خَيْرًا فِي دِينِي وَدُنْيَايَ.",
    "latin": "Yā rabb, ikshif ʿannī hādhal-balāʾ, wajʿal ʿāqibatahu khayran fī dīnī wadunyāy.",
    "explanationEs": "«Señor mío, retira de mí esta prueba y haz que su desenlace sea un bien para mi religión y mi vida».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تَجْعَلْ شِدَّتِي تُبْعِدُنِي عَنْكَ، بَلِ اجْعَلْهَا بَابًا أَدْخُلُ مِنْهُ إِلَى رَحْمَتِكَ.",
    "latin": "Allāhumma lā tajʿal shiddatī tubʿidunī ʿank, balijʿalhā bāban adkhulu minhu ilā raḥmatik.",
    "explanationEs": "«¡Oh Dios! Que mi dificultad no me aleje de Ti; haz de ella una puerta por la que entre a Tu misericordia».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ثَبِّتْ قَلْبِي وَأَنَا فِي الْبَلَاءِ، وَلَا تُشْمِتْ بِي عَدُوًّا وَلَا تُحْزِنْ بِي صَدِيقًا.",
    "latin": "Allāhumma thabbit qalbī wa-anā fil-balāʾ, walā tushmit bī ʿaduwwan walā tuḥzin bī ṣadīqā.",
    "explanationEs": "«¡Oh Dios! Afirma mi corazón en la prueba, y no alegres con mi caída a ningún enemigo ni entristezcas a ningún amigo».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، ارْزُقْنِي حُسْنَ الظَّنِّ بِكَ، فَلُطْفُكَ أَقْرَبُ إِلَيَّ مِنْ ضِيقِي.",
    "latin": "Yā rabb, urzuqnī ḥusnaẓ-ẓanni bik, faluṭfuka aqrabu ilayya min ḍīqī.",
    "explanationEs": "«Señor mío, concédeme buena opinión de Ti: Tu bondad está más cerca de mí que mi angustia».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_no_solution",
  "titleAr": "أواجه مشكلة لا أجد لها حلاً",
  "titleEs": "Tengo un problema sin solución",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قَدۡ كَانَتۡ لَكُمۡ أُسۡوَةٌ حَسَنَةٞ فِيٓ إِبۡرَٰهِيمَ وَٱلَّذِينَ مَعَهُۥٓ إِذۡ قَالُواْ لِقَوۡمِهِمۡ إِنَّا بُرَءَٰٓؤُاْ مِنكُمۡ وَمِمَّا تَعۡبُدُونَ مِن دُونِ ٱللَّهِ كَفَرۡنَا بِكُمۡ وَبَدَا بَيۡنَنَا وَبَيۡنَكُمُ ٱلۡعَدَٰوَةُ وَٱلۡبَغۡضَآءُ أَبَدًا حَتَّىٰ تُؤۡمِنُواْ بِٱللَّهِ وَحۡدَهُۥٓ إِلَّا قَوۡلَ إِبۡرَٰهِيمَ لِأَبِيهِ لَأَسۡتَغۡفِرَنَّ لَكَ وَمَآ أَمۡلِكُ لَكَ مِنَ ٱللَّهِ مِن شَيۡءٖۖ رَّبَّنَا عَلَيۡكَ تَوَكَّلۡنَا وَإِلَيۡكَ أَنَبۡنَا وَإِلَيۡكَ ٱلۡمَصِيرُ ٤﴾",
    "latin": "❝Qad kānat lakum uswatun ḥasanatun fī ibrāhīma walladhīna maʿahū idh qālū liqawmihim innā buraʾaʾu minkum wamimmā taʿbudūna min dūnil-lāhi kafarnā bikum wabadā baynanā wabaynakumul-ʿadāwatu wal-baghḍāʾu abadan ḥattā tuʾminū bil-lāhi waḥdahū illā qawla ibrāhīma li-abīhi la-astaghfiranna laka wamā amliku laka minal-lāhi min shay rabbanā ʿalayka tawakkalnā wa-ilayka anabnā wa-ilaykal-maṣīr.❞",
    "explanationEs": "Tienen un buen ejemplo en Abraham y sus seguidores, cuando dijeron a su pueblo: “Nosotros somos inocentes de ustedes y de cuanto adoran en lugar de Dios. Negamos que haya verdad en lo que ustedes creen, y comenzará la animadversión y el desacuerdo [en temas de creencia] hasta que no acepten que solamente Dios merece ser adorado”. Pero no hagan como Abraham, cuando le dijo a su padre: “Pediré perdón por ti, pero no puedo hacer nada por ti ante Dios”. [Abraham oraba diciendo:] “¡Señor nuestro! A Ti nos encomendamos, a Ti pedimos perdón y a Ti volveremos. (60:4) — Traducción de Isa García",
    "note": "الممتحنة ٤",
    "noteEs": "Corán 60:4",
    "noCounter": true,
    "explanationEn": "Indeed there has been an excellent example for you in Ibrâhîm (Abraham) and those with him, when they said to their people: \"Verily, we are free from you and whatever you worship besides Allâh: we have rejected you, and there has started between us and you hostility and hatred for ever until you believe in Allâh Alone\" - except the saying of Ibrâhîm (Abraham) to his father: \"Verily, I will ask forgiveness (from Allâh) for you, but I have no power to do anything for you before Allâh.\" Our Lord! In You (Alone) we put our trust, and to You (Alone) we turn in repentance, and to You (Alone) is (our) final Return. (60:4) — Translation by Hilali-Khan",
    "explanationFr": "Vous avez un bel exemple en Abraham et en ses compagnons, lorsqu’ils dirent aux leurs :  Nous vous désavouons et vous renions, vous et les fausses divinités que vous adorez en dehors d’Allah. Inimitié et haine sont à jamais déclarées entre nous tant que vous ne croirez pas en Allah seul.  Exception faite de ces paroles adressées par Abraham à son père :  Je ne manquerai pas d’implorer le pardon d’Allah en ta faveur, bien que je ne puisse rien pour toi contre le châtiment d’Allah.  Abraham et ses compagnons implorèrent :  C’est à Toi, Seigneur, que nous nous en remettons, que nous revenons repentants et que nous retournerons ! (60:4) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
    "latin": "Allāhumma lā sahla illā mā jaʿaltahu sahlā, wa-anta tajʿalul-ḥazna idhā shiʾta sahlā",
    "explanationEs": "«¡Oh Dios! No hay facilidad salvo la que Tú haces fácil, y Tú, si quieres, vuelves llano lo que es escabroso».",
    "note": "ابن حبان ٩٧٤ · صحيح",
    "noteEs": "Ibn Hibban 974 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "text": "إِلَهِي: لَوْ سَأَلْتَنِي حَسَنَاتِي لَجَعَلْتُهَا لَكَ مَعَ شِدَّةِ حَاجَتِي إِلَيْهَا، وَأَنَا عَبْدٌ، فَكَيْفَ لَا أَرْجُو أَنْ تَهَبَ لِي سَيِّئَاتِي مَعَ غِنَاكَ عَنْهَا، وَأَنْتَ رَبِّي؟ فَيَا مَنْ أَعْطَانَا خَيْرَ مَا فِي خَزَائِنِهِ — وَهُوَ الْإِيمَانُ بِهِ قَبْلَ السُّؤَالِ — لَا تَمْنَعْنَا أَوْسَعَ مَا فِي خَزَائِنِكَ، وَهُوَ الْعَفْوُ مَعَ السُّؤَالِ. وَأَنْتَ يَا رَبِّ أَعْلَمُ بِفَقْرِنَا وَحَاجَتِنَا، فَاجْعَلْ سُؤَالَنَا لَكَ صَادِقًا، وَرَجَاءَنَا فِيكَ ثَابِتًا. لَا تَحْرِمْنَا لَذَّةَ الْإِيمَانِ، وَلَا تَجْعَلْنَا نَغْفَلُ عَنْ شُكْرِ نِعْمَائِكَ. إِنْ أَحْسَنَّا فَبِتَوْفِيقِكَ، وَإِنْ أَسَأْنَا فَبِجَهْلِنَا وَضَعْفِنَا، فَتُبْ عَلَيْنَا وَأَصْلِحْ قُلُوبَنَا. وَاجْعَلْ عَفْوَكَ سَتْرًا لِعُيُوبِنَا، وَفَضْلَكَ زَادًا لِطَرِيقِنَا، وَرَحْمَتَكَ أُنْسًا لَنَا فِي كُلِّ أَحْوَالِنَا. يَا وَاسِعَ الْمَغْفِرَةِ، يَا كَرِيمُ.",
    "explanationEs": "¡Oh Dios mío! Si me pidieras mis buenas acciones, Te las entregaría a pesar de mi extrema necesidad de ellas y de ser un siervo; entonces, ¿cómo no voy a esperar que me perdones mis malas acciones, dado que no las necesitas y eres mi Señor? ¡Oh Aquel que nos dio lo mejor de Sus tesoros —que es la fe en Él antes de ser solicitada—, no nos niegues lo más vasto de Tus tesoros, que es el perdón cuando Te lo suplicamos! Tú, Señor, conoces mejor que nadie nuestra pobreza y necesidad; haz sincera nuestra petición a Ti y firme nuestra esperanza en Ti. No nos prives del deleite de la fe ni nos dejes descuidar el agradecimiento de Tus bendiciones. Si hacemos el bien, es por Tu auxilio; y si hacemos el mal, es por nuestra ignorancia y debilidad; acepta nuestro arrepentimiento y rectifica nuestros corazones. Haz de Tu perdón un velo sobre nuestros defectos, de Tu favor una provisión para nuestro camino y de Tu misericordia una compañía para nosotros en todas nuestras circunstancias. ¡Oh Inmenso en el perdón, oh Generoso!",
    "latin": "Ilāhī: law saʾaltanī ḥasanātī la-jaʿaltuhā laka maʿa shiddati ḥājatī ilayhā, wa ana ʿabd, fa-kayfa lā arjū an tahaba lī sayyiʾātī maʿa ghināka ʿanhā, wa Anta Rabbī? Fa-yā man aʿṭānā khayra mā fī khazāʾinihi —wa huwal-Īmānu bihi qablas-suʾāl— lā tamnaʿnā awsaʿa mā fī khazāʾinik, wa huwal-ʿafwu maʿas-suʾāl. Wa Anta yā Rabbi aʿlamu bifaqrinā wa ḥājatinā, fajʿal suʾālanā laka ṣādiqā, wa rajāʾanā fīka thābitā. Lā taḥrimnā ladhdhata al-īmān, wa lā tajʿalnā naghfulu ʿan shukri niʿmāʾik. In aḥsannā fa-bitawfīqik, wa in asaʾnā fa-bijahlinā wa ḍaʿfinā, fa-tub ʿalaynā wa aṣliḥ qulūbanā. Wajʿal ʿafwaka sitran li-ʿuyūbinā, wa faḍlaka zādan li-ṭarīqinā, wa raḥmataka unsan lanā fī kulli aḥwālinā. Yā Wāsiʿa al-maghfirah, yā Karīm.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ الْأَسْبَابَ ضَاقَتْ عَلَيَّ، فَافْتَحْ لِي مِنْ حَيْثُ لَا أَحْتَسِبُ.",
    "latin": "Allāhumma innal-asbāba ḍāqat ʿalayy, faftaḥ lī min ḥaythu lā aḥtasib.",
    "explanationEs": "«¡Oh Dios! Los medios se me han agotado; ábreme [una salida] desde donde no espero».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَكِلْنِي إِلَى عَقْلِي الْقَاصِرِ وَحِيلَتِي الضَّعِيفَةِ، وَأَلْهِمْنِي الصَّوَابَ.",
    "latin": "Yā rabb, lā takilnī ilā ʿaqlil-qāṣiri waḥīlatiḍ-ḍaʿīfat, wa-alhimniṣ-ṣawāb.",
    "explanationEs": "«Señor mío, no me dejes a mi razón limitada ni a mi débil ingenio, e inspírame lo acertado».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَا مُسَبِّبَ الْأَسْبَابِ، سَخِّرْ لِي مَنْ يُعِينُنِي وَيَدُلُّنِي عَلَى الْحَلِّ.",
    "latin": "Allāhumma yā musabbibal-asbāb, sakhkhir lī man yuʿīnunī wayadullunī ʿalal-ḥall.",
    "explanationEs": "«¡Oh Dios, que dispones las causas! Pon a mi servicio a quien me ayude y me guíe hacia la solución».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَرِحْ قَلْبِي مِنَ التَّفْكِيرِ الَّذِي لَا يَنْتَهِي، وَاشْرَحْ صَدْرِي لِلْقَرَارِ الصَّحِيحِ.",
    "latin": "Allāhumma ariḥ qalbī minat-tafkīri alladhī lā yantahī, washraḥ ṣadrī lil-qarāriṣ-ṣaḥīḥ.",
    "explanationEs": "«¡Oh Dios! Alivia mi corazón del pensamiento que no termina y ábreme el pecho a la decisión correcta».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، فَوَّضْتُ أَمْرِي إِلَيْكَ، فَاقْضِ لِي بِمَا هُوَ خَيْرٌ وَارْضِنِي بِهِ.",
    "latin": "Yā rabb, fawwaḍtu amrī ilayk, faqḍi lī bimā huwa khayrun warḍinī bih.",
    "explanationEs": "«Señor mío, he confiado mi asunto a Ti; decreta para mí lo que sea mejor y hazme conformarme con ello».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تَجْعَلْ يَأْسِي أَكْبَرَ مِنْ رَجَائِكَ، وَلَا مُشْكِلَتِي أَعْظَمَ فِي قَلْبِي مِنْ قُدْرَتِكَ.",
    "latin": "Allāhumma lā tajʿal yaʾsī akbara min rajāʾik, walā mushkilatī aʿẓama fī qalbī min qudratik.",
    "explanationEs": "«¡Oh Dios! Que mi desesperanza no sea mayor que mi esperanza en Ti, ni mi problema más grande en mi corazón que Tu poder».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، إِنْ كَانَ هَذَا ابْتِلَاءً فَقَوِّنِي، وَإِنْ كَانَ ادِّخَارًا لِخَيْرٍ فَبَارِكْ لِي فِيهِ.",
    "latin": "Yā rabb, in kāna hādhabtilāʾan faqawwinī, wa-in kāna ddikhāran likhayrin fabārik lī fīh.",
    "explanationEs": "«Señor mío, si esto es una prueba, fortaléceme; y si es la reserva de un bien, bendícemelo».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_need_fulfilled",
  "titleAr": "أريد قضاء حاجتي",
  "titleEs": "Quiero que se cumpla mi necesidad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبَّنَآ إِنَّكَ تَعۡلَمُ مَا نُخۡفِي وَمَا نُعۡلِنُۗ وَمَا يَخۡفَىٰ عَلَى ٱللَّهِ مِن شَيۡءٖ فِي ٱلۡأَرۡضِ وَلَا فِي ٱلسَّمَآءِ ٣٨﴾",
    "latin": "❝Rabbanā innaka taʿlamu mā nukhfī wamā nuʿlin wamā yakhfā ʿalal-lāhi min shayʾin fil-arḍi walā fis-samāʾ.❞",
    "explanationEs": "¡Señor nuestro! Tú bien sabes lo que ocultamos y lo que manifestamos, y no hay nada en la Tierra ni en el cielo que pueda esconderse de Dios. (14:38) — Traducción de Isa García",
    "note": "إبراهيم ٣٨",
    "noteEs": "Corán 14:38",
    "noCounter": true,
    "explanationEn": "\"O our Lord! Certainly, You know what we conceal and what we reveal. Nothing on the earth or in the heaven is hidden from Allâh. (14:38) — Translation by Hilali-Khan",
    "explanationFr": "Seigneur ! Tu connais aussi bien ce que nous gardons secret que ce que nous laissons paraître. Rien, sur terre ou dans le ciel, ne saurait être caché à Allah. (14:38) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَمِنۡهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ ٢٠١﴾",
    "latin": "❝Waminhum man yaqūlu rabbanā ātinā fid-dunyā ḥasanatan wafil-ākhirati ḥasanatan waqinā ʿadhāban-nār.❞",
    "explanationEs": "Pero entre ellos hay quienes dicen: “¡Señor nuestro! Danos bienestar en esta vida y en la otra, y presérvanos del tormento del Fuego”. (2:201) — Traducción de Isa García",
    "note": "البقرة ٢٠١",
    "noteEs": "Corán 2:201",
    "noCounter": true,
    "explanationEn": "And of them there are some who say: \"Our Lord! Give us in this world that which is good and in the Hereafter that which is good, and save us from the torment of the Fire!\" (2:201) — Translation by Hilali-Khan",
    "explanationFr": "Et il en est qui implorent :  Seigneur ! Accorde-nous bonheur ici-bas et félicité dans l’au-delà, et préserve-nous du châtiment de l’Enfer ! (2:201) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ، الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    "latin": "Allāhumma innī asʾaluka bi-annī ashhadu annaka antal-lāhu lā ilāha illā ant, al-aḥaduṣ-ṣamad, alladhī lam yalid walam yūlad walam yakun lahu kufuwan aḥad",
    "explanationEs": "«¡Oh Dios! Te pido porque atestiguo que Tú eres Dios; no hay más dios que Tú, el Único, el Absoluto, que no engendró ni fue engendrado y a quien nadie es igual».",
    "note": "الترمذي ٣٤٧٥ · صحيح",
    "noteEs": "Tirmidhi 3475 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّ لَكَ الْحَمْدَ، لَا إِلَهَ إِلَّا أَنْتَ، الْمَنَّانُ، بَدِيعُ السَّمَوَاتِ وَالْأَرْضِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ",
    "latin": "Allāhumma innī asʾaluka bi-anna lakal-ḥamd, lā ilāha illā ant, al-mannān, badīʿus-samawāti wal-arḍ, yā dhal-jalāli wal-ikrām, yā ḥayyu yā qayyūm",
    "explanationEs": "«¡Oh Dios! Te pido por que Tuya es la alabanza; no hay más dios que Tú, el Muy Generoso, Creador de los cielos y la tierra, Señor de la Majestad y la Generosidad, ¡oh Viviente, oh Sustentador!».",
    "note": "أبو داود ١٤٩٥ · صحيح",
    "noteEs": "Abu Dawud 1495 · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ، تَتَابَعَ بِرُّكَ، وَاتَّصَلَ خَيْرُكَ، وَعَظُمَ رِفْدُكَ، وَتَنَاهَى إِحْسَانُكَ، وَصَدَقَ وَعْدُكَ، وَبَرَّ قَسَمُكَ، وَعَمَّتْ فَوَاضِلُكَ، وَتَمَّتْ نَوَافِلُكَ، وَلَمْ تُسْبَقْ حَاجَةٌ إِلَّا قَدْ قَضَيْتَهَا وَتَكَفَّلْتَ بِقَضَائِهَا، فَاخْتِمْ ذَلِكَ كُلَّهُ بِالرِّضَا وَالْمَغْفِرَةِ، إِنَّكَ أَهْلُ ذَلِكَ وَالْقَادِرُ عَلَيْهِ. اللَّهُمَّ لَكَ الْحَمْدُ عَلَى مَا أَعْطَيْتَ قَبْلَ أَنْ نَسْأَلَ، وَعَلَى مَا سَتَرْتَ قَبْلَ أَنْ نَعْتَذِرَ، وَعَلَى مَا دَفَعْتَ عَنَّا قَبْلَ أَنْ نَعْلَمَ. فَكَمَا ابْتَدَأْتَنَا بِالنِّعَمِ مِنْ غَيْرِ اسْتِحْقَاقٍ، فَأَتْمِمْهَا عَلَيْنَا بِالْعَافِيَةِ وَالْهِدَايَةِ، وَلَا تَسْلُبْنَا مَا أَعْطَيْتَنَا بِذُنُوبِنَا، وَلَا تَحْرِمْنَا خَيْرَ مَا عِنْدَكَ بِشَرِّ مَا عِنْدَنَا. وَاجْعَلْنَا لِنِعَمِكَ شَاكِرِينَ، مُثْنِينَ بِهَا عَلَيْكَ، قَابِلِيهَا، وَأَتِمَّهَا عَلَيْنَا، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.",
    "explanationEs": "¡Oh Allah! Tus bondades se han sucedido, Tu bien ha sido continuo, Tu ayuda se ha magnificado, Tu beneficencia ha alcanzado el límite, Tu promesa se ha cumplido, Tu juramento ha sido veraz, Tus favores se han generalizado, Tus dones voluntarios se han completado, y no ha habido necesidad previa que no hayas satisfecho y asumido su cumplimiento. Por tanto, corona todo esto con Tu complacencia y perdón; verdaderamente Tú eres digno de ello y capaz de realizarlo. Oh Allah, Tuya es la alabanza por lo que nos diste antes de que pidiéramos, por lo que cubriste antes de que nos excusáramos y por lo que apartaste de nosotros antes de que lo supiéramos. Así como empezaste concediéndonos favores sin que los mereciéramos, complétalos con bienestar y guía; no nos quites lo que nos diste por nuestros pecados, ni nos prives del bien que hay junto a Ti por el mal que hay en nosotros. Haznos agradecidos por Tus favores, de los que Te alaban por ellos y los reciben bien, y complétalos sobre nosotros, oh Poseedor de la Majestad y la Generosidad.",
    "latin": "Allāhumma tatābaʿa birruk, wa ittaṣala khayruk, wa ʿaẓuma rifduk, wa tanāhā iḥsānuk, wa ṣadaqa waʿduk, wa barra qasamuk, wa ʿammat fawāḍiluk, wa tammat nawāfiluk, wa lam tusbaq ḥājatun illā qad qaḍaytahā wa takaffalta bi-qaḍāʾihā, fakhtim dhālika kullahu bir-riḍā wal-maghfirah, innaka ahlu dhālika wal-qādiru ʿalayh. Allāhumma laka al-ḥamdu ʿalā mā aʿṭayta qabla an nasʾal, wa ʿalā mā satarta qabla an naʿtadhir, wa ʿalā mā dafaʿta ʿannā qabla an naʿlam. Fa-kamā ibtadaʾtanā bin-niʿami min ghayri istiḥqāq, fa-atmimhā ʿalaynā bil-ʿāfiyati wal-hidāyah, wa lā taslubnā mā aʿṭaytanā bi-dhunūbinā, wa lā taḥrimnā khayra mā ʿindaka bi-sharri mā ʿindanā. Wajʿalnā li-niʿamika shākirīn, muthnīna bihā ʿalayk, qābilīhā, wa atimmahā ʿalaynā, yā Dhal-Jalāli wal-Ikrām.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ حَاجَتِي بَيْنَ يَدَيْكَ، فَيَسِّرْ قَضَاءَهَا فِي أَحْسَنِ وَقْتٍ وَعَلَى أَحْسَنِ حَالٍ.",
    "latin": "Allāhumma inna ḥājatī bayna yadayk, fayassir qaḍāʾahā fī aḥsani waqtin waʿalā aḥsani ḥāl.",
    "explanationEs": "«¡Oh Dios! Mi necesidad está ante Ti; facilita que se cumpla en el mejor momento y de la mejor manera».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَجْعَلْ حَاجَتِي إِلَى النَّاسِ، وَاقْضِهَا لِي بِفَضْلِكَ مِنْ غَيْرِ مِنَّةِ أَحَدٍ.",
    "latin": "Yā rabb, lā tajʿal ḥājatī ilan-nās, waqḍihā lī bifaḍlika min ghayri minnati aḥad.",
    "explanationEs": "«Señor mío, no hagas que mi necesidad dependa de la gente; cúmplemela con Tu favor, sin deberle nada a nadie».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنْ كَانَ غَيْرُ مَا أَطْلُبُ خَيْرًا لِي فَاصْرِفْنِي إِلَيْهِ وَارْضِنِي بِهِ.",
    "latin": "Allāhumma in kāna ghayru mā aṭlubu khayran lī faṣrifnī ilayhi warḍinī bih.",
    "explanationEs": "«¡Oh Dios! Si lo mejor para mí es otra cosa distinta de lo que pido, oriéntame hacia ella y hazme conformarme».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ سَخِّرْ لِي أَسْبَابَ قَضَائِهَا، وَاجْعَلْهَا عَوْنًا لِي عَلَى طَاعَتِكَ.",
    "latin": "Allāhumma sakhkhir lī asbāba qaḍāʾihā, wajʿalhā ʿawnan lī ʿalā ṭāʿatik.",
    "explanationEs": "«¡Oh Dios! Pon a mi servicio los medios para cumplirla y haz que me ayude a obedecerte».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، بَارِكْ لِي فِيمَا تَقْضِيهِ، وَاجْعَلْ بَابَ الْفَرَجِ عَلَى يَدِ مَنْ تُحِبُّ.",
    "latin": "Yā rabb, bārik lī fīmā taqḍīh, wajʿal bābal-faraji ʿalā yadi man tuḥibb.",
    "explanationEs": "«Señor mío, bendice lo que decretes para mí y haz que la puerta del alivio se abra por medio de quien Tú quieras».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_awaiting_news",
  "titleAr": "أنتظر خبراً مهماً",
  "titleEs": "Espero una noticia importante",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قَدِ ٱفۡتَرَيۡنَا عَلَى ٱللَّهِ كَذِبًا إِنۡ عُدۡنَا فِي مِلَّتِكُم بَعۡدَ إِذۡ نَجَّىٰنَا ٱللَّهُ مِنۡهَاۚ وَمَا يَكُونُ لَنَآ أَن نَّعُودَ فِيهَآ إِلَّآ أَن يَشَآءَ ٱللَّهُ رَبُّنَاۚ وَسِعَ رَبُّنَا كُلَّ شَيۡءٍ عِلۡمًاۚ عَلَى ٱللَّهِ تَوَكَّلۡنَاۚ رَبَّنَا ٱفۡتَحۡ بَيۡنَنَا وَبَيۡنَ قَوۡمِنَا بِٱلۡحَقِّ وَأَنتَ خَيۡرُ ٱلۡفَٰتِحِينَ ٨٩﴾",
    "latin": "❝Qadiftaraynā ʿalal-lāhi kadhiban in ʿudnā fī millatikum baʿda idh najjānal-lāhu minhā wamā yakūnu lanā an naʿūda fīhā illā an yashāʾal-lāhu rabbunā wasiʿa rabbunā kulla shayʾin ʿilmā ʿalal-lāhi tawakkalnā rabbanaftaḥ baynanā wabayna qawminā bil-ḥaqqi wa-anta khayrul-fātiḥīn.❞",
    "explanationEs": "Estaríamos mintiendo acerca de Dios si volviéramos a su religión después de que Dios nos ha salvado de ella, y no volveremos a ella salvo que fuera la voluntad de Dios, nuestro Señor. Su conocimiento lo abarca todo y a Dios nos encomendamos. ¡Señor nuestro! Juzga entre nosotros y nuestro pueblo, Tú eres el mejor de los jueces”. (7:89) — Traducción de Isa García",
    "note": "الأعراف ٨٩",
    "noteEs": "Corán 7:89",
    "noCounter": true,
    "explanationEn": "\"We should have invented a lie against Allâh if we returned to your religion, after Allâh has rescued us from it. And it is not for us to return to it unless Allâh, our Lord, should will. Our Lord comprehends all things in His Knowledge. In Allâh (Alone) we put our trust. Our Lord! Judge between us and our people in truth, for You are the Best of those who give judgment.\" (7:89) — Translation by Hilali-Khan",
    "explanationFr": "Nous prononcerions un infâme mensonge sur Allah si nous revenions à ce culte dont Il nous a délivrés. Nous ne saurions d’ailleurs revenir à cette religion que si Allah, notre Seigneur dont la science embrasse toute chose, en décide ainsi. Nous nous en remettons entièrement à Allah. Veuille, Seigneur, Toi le plus équitable des juges, trancher en toute justice ce différend qui nous oppose à notre peuple. (7:89) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "text": "اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي",
    "explanationEs": "¡Oh Allah! Dame vida mientras la vida sea un bien para mí, y hazme morir cuando la muerte sea un bien para mí.",
    "latin": "Allāhumma aḥyinī mā kānatil-ḥayātu khayran lī, wa tawaffanī idhā kānatil-wafātu khayran lī.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري ومسلم",
    "noteEs": "Bujari y Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنَّ قَلْبِي مُعَلَّقٌ بِهَذَا الْخَبَرِ، فَأَنْزِلْ عَلَيْهِ سَكِينَتَكَ حَتَّى يَأْتِيَ.",
    "latin": "Allāhumma inna qalbī muʿallaqun bihādhal-khabar, fa-anzil ʿalayhi sakīnataka ḥattā yaʾtiy.",
    "explanationEs": "«¡Oh Dios! Mi corazón está pendiente de esta noticia; haz descender sobre él Tu serenidad hasta que llegue».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْهُ خَيْرًا لِي فِي دِينِي وَدُنْيَايَ وَعَاقِبَةِ أَمْرِي.",
    "latin": "Allāhummajʿalhu khayran lī fī dīnī wadunyāya waʿāqibati amrī.",
    "explanationEs": "«¡Oh Dios! Haz que sea un bien para mi religión, mi vida y el desenlace de mi asunto».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "وَإِنْ جَاءَ بِمَا أَكْرَهُ فَأَلْهِمْنِي الصَّبْرَ وَالرِّضَا، وَاجْعَلْ لِي فِيهِ خِيرَةً لَا أَعْلَمُهَا.",
    "latin": "Wa-in jāʾa bimā akrahu fa-alhimniṣ-ṣabra war-riḍā, wajʿal lī fīhi khīratan lā aʿlamuhā.",
    "explanationEs": "«Y si trae algo que me disgusta, inspírame paciencia y conformidad, y pon en ello un bien que yo no conozco».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، اصْرِفْ عَنِّي وَسَاوِسَ الْخَوْفِ وَسُوءَ التَّوَقُّعِ، وَاجْعَلْ ظَنِّي بِكَ حَسَنًا.",
    "latin": "Yā rabb, iṣrif ʿannī wasāwisal-khawfi wasūʾat-tawaqquʿ, wajʿal ẓannī bika ḥasanā.",
    "explanationEs": "«Señor mío, aparta de mí los temores y las malas expectativas, y haz que mi opinión de Ti sea buena».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ هَوِّنْ عَلَيَّ لَحَظَاتِ الِانْتِظَارِ، وَاشْغَلْ وَقْتِي بِذِكْرِكَ وَطَاعَتِكَ.",
    "latin": "Allāhumma hawwin ʿalayya laḥaẓāti lintiẓār, washghal waqtī bidhikrika waṭāʿatik.",
    "explanationEs": "«¡Oh Dios! Haz llevaderos los momentos de espera y ocupa mi tiempo en Tu recuerdo y obediencia».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ الْغَيْبُ عِنْدَكَ وَحْدَكَ، فَاخْتَرْ لِي مِنْهُ مَا يُصْلِحُنِي وَاصْرِفْ عَنِّي مَا يَضُرُّنِي.",
    "latin": "Allāhummal-ghaybu ʿindaka waḥdak, fakhtar lī minhu mā yuṣliḥunī waṣrif ʿannī mā yaḍurrunī.",
    "explanationEs": "«¡Oh Dios! Lo oculto está solo en Tus manos; elige para mí lo que me conviene y aparta de mí lo que me daña».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، اجْعَلْ مَا يَصِلُنِي مِنْ نَبَأٍ سَبَبًا لِطُمَأْنِينَتِي وَشُكْرِكَ لَا لِحُزْنٍ وَلَا جَزَعٍ.",
    "latin": "Yā rabb, ijʿal mā yaṣilunī min nabaʾin sababan liṭumaʾnīnatī washukrika lā liḥuznin walā jazaʿ.",
    "explanationEs": "«Señor mío, haz que lo que me llegue sea causa de sosiego y gratitud, no de tristeza ni de impaciencia».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَشِّرْنِي بِمَا يَسُرُّنِي، وَثَبِّتْ قَلْبِي إِنْ كَانَ غَيْرَ ذَلِكَ.",
    "latin": "Allāhumma bashshirnī bimā yasurrunī, wathabbit qalbī in kāna ghayra dhālik.",
    "explanationEs": "«¡Oh Dios! Dame una buena noticia que me alegre, y afirma mi corazón si fuera otra cosa».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_relief",
  "titleAr": "أطلب الفرج",
  "titleEs": "Pido alivio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَٱفۡتَحۡ بَيۡنِي وَبَيۡنَهُمۡ فَتۡحٗا وَنَجِّنِي وَمَن مَّعِيَ مِنَ ٱلۡمُؤۡمِنِينَ ١١٨﴾",
    "latin": "❝Faftaḥ baynī wabaynahum fatḥan wanajjinī waman maʿiya minal-muʾminīn.❞",
    "explanationEs": "Juzga definitivamente entre ellos y yo. Salva a los creyentes que están conmigo, y a mí con ellos”. (26:118) — Traducción de Isa García",
    "note": "الشعراء ١١٨",
    "noteEs": "Corán 26:118",
    "noCounter": true,
    "explanationEn": "Therefore judge You between me and them, and save me and those of the believers who are with me.\" (26:118) — Translation by Hilali-Khan",
    "explanationFr": "Tranche donc notre différend de manière définitive. Sauve-moi, ainsi que les croyants qui me suivent. (26:118) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبِّ نَجِّنِي وَأَهۡلِي مِمَّا يَعۡمَلُونَ ١٦٩﴾",
    "latin": "❝Rabbi najjinī wa-ahlī mimmā yaʿmalūn.❞",
    "explanationEs": "¡Señor mío! Protégenos, a mi familia y a mí, de lo que ellos hacen”. (26:169) — Traducción de Isa García",
    "note": "الشعراء ١٦٩",
    "noteEs": "Corán 26:169",
    "noCounter": true,
    "explanationEn": "\"My Lord! Save me and my family from what they do.\" (26:169) — Translation by Hilali-Khan",
    "explanationFr": "avant d’implorer :  Veuille, Seigneur, me préserver, ainsi que les miens, du châtiment qui les attend pour prix de leurs agissements ! (26:169) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.",
    "explanationEs": "¡Oh Allah! Me refugio en Ti de la preocupación y la tristeza, de la incapacidad y la pereza, de la cobardía y la avaricia, del peso de las deudas y de que los hombres me dominen.",
    "latin": "Allāhumma innī aʿūdhu bika minal-hammi wal-ḥazani wal-ʿajzi wal-kasali wal-jubni wal-bukhli wa ḍalaʿid-dayni wa ghalabatir-rijāl.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "البخاري",
    "noteEs": "Bujari",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "text": "﴿لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبۡحَٰنَكَ إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ ٨٧﴾",
    "explanationEs": "No hay más divinidad que Tú, ¡Glorificado seas! Ciertamente he sido de los injustos. (21:87) — Traducción de Isa García",
    "latin": "❝Lā ilāha illā Anta subḥānaka innī kuntu minaẓ-ẓālimīn.❞",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي · صحيح",
    "noteEs": "Tirmidhi · auténtico",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا فَارِجَ الْهَمِّ وَكَاشِفَ الْغَمِّ، فَرِّجْ عَنِّي مَا أَنَا فِيهِ فَرَجًا قَرِيبًا عَاجِلًا.",
    "latin": "Yā fārijal-hammi wakāshifal-ghamm, farrij ʿannī mā anā fīhi farajan qarīban ʿājilā.",
    "explanationEs": "«¡Oh Quien disipa la preocupación y aparta la aflicción! Alivia lo que me aqueja con un alivio pronto y cercano».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ لِي مِنْ كُلِّ ضِيقٍ مَخْرَجًا، وَمِنْ كُلِّ كَرْبٍ فَرَجًا.",
    "latin": "Allāhummajʿal lī min kulli ḍīqin makhrajā, wamin kulli karbin farajā.",
    "explanationEs": "«¡Oh Dios! Dame de toda estrechez una salida y de toda angustia un alivio».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، طَالَتِ الشِّدَّةُ وَكَادَ صَبْرِي يَنْفَدُ، وَلَا مَلْجَأَ لِي إِلَّا إِلَيْكَ.",
    "latin": "Yā rabb, ṭālatish-shiddatu wakāda ṣabrī yanfad, walā maljaʾa lī illā ilayk.",
    "explanationEs": "«Señor mío, la dificultad se ha alargado y mi paciencia casi se agota; no tengo más refugio que Tú».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَرِنِي مِنْ لُطْفِكَ مَا يَشْرَحُ صَدْرِي، وَاجْعَلْ مَا بَعْدَ هَذَا الضِّيقِ أَوْسَعَ مِمَّا قَبْلَهُ.",
    "latin": "Allāhumma arinī min luṭfika mā yashraḥu ṣadrī, wajʿal mā baʿda hādhaḍ-ḍīqi awsaʿa mimmā qablah.",
    "explanationEs": "«¡Oh Dios! Muéstrame de Tu bondad lo que me abra el pecho y haz que lo que venga tras esta estrechez sea más amplio que lo anterior».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، كَمَا فَرَّجْتَ عَنْ عِبَادِكَ الصَّالِحِينَ بَعْدَ طُولِ الْكَرْبِ، فَفَرِّجْ عَنِّي.",
    "latin": "Yā rabb, kamā farrajta ʿan ʿibādikaṣ-ṣāliḥīna baʿda ṭūlil-karb, fafarrij ʿannī.",
    "explanationEs": "«Señor mío, así como aliviaste a Tus siervos piadosos tras una larga angustia, alívianos a mí también».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تُشْمِتْ بِي عَدُوًّا، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
    "latin": "Allāhumma lā tushmit bī ʿaduwwā, walā takilnī ilā nafsī ṭarfata ʿayn.",
    "explanationEs": "«¡Oh Dios! No alegres conmigo a ningún enemigo y no me abandones a mí mismo ni un parpadeo».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_protect_people",
  "titleAr": "أطلب الحماية من شر الناس",
  "titleEs": "Pido protección del mal de la gente",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَقَالُواْ عَلَى ٱللَّهِ تَوَكَّلۡنَا رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلۡقَوۡمِ ٱلظَّٰلِمِينَ ٨٥ وَنَجِّنَا بِرَحۡمَتِكَ مِنَ ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٨٦﴾",
    "latin": "❝Faqālū ʿalal-lāhi tawakkalnā rabbanā lā tajʿalnā fitnatan lilqawmiẓ-ẓālimīna wanajjinā biraḥmatika minal-qawmil-kāfirīn.❞",
    "explanationEs": "Dijeron: “En Dios nos encomendamos, ¡Señor nuestro! No permitas que nos domine este pueblo opresor. Y por Tu misericordia, sálvanos de la gente que rechaza el mensaje”. (10:85-86) — Traducción de Isa García",
    "note": "يونس ٨٥-٨٦",
    "noteEs": "Corán 10:85-86",
    "noCounter": true,
    "explanationEn": "They said: \"In Allâh we put our trust. Our Lord! Make us not a trial for the folk who are Zâlimûn (polytheists and wrong-doers) (i.e. do not make them overpower us). \"And save us by Your Mercy from the disbelieving folk.\" (10:85-86) — Translation by Hilali-Khan",
    "explanationFr": "Ils répondirent :  Nous nous en remettons entièrement à Allah. Ne nous place pas, Seigneur, sous le pouvoir des mécréants, car ils mettraient notre foi à l’épreuve ! Veuille, par un effet de Ta miséricorde, nous délivrer de ce peuple impie ! (10:85-86) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلَّذِينَ كَفَرُواْ وَٱغۡفِرۡ لَنَا رَبَّنَآۖ إِنَّكَ أَنتَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ ٥﴾",
    "latin": "❝Rabbanā lā tajʿalnā fitnatan lilladhīna kafarū waghfir lanā rabbanā innaka antal-ʿazīzul-ḥakīm.❞",
    "explanationEs": "¡Señor nuestro! No permitas que los que se han negado a creer nos persigan, ni hagas de nosotros una causa por la cual se alejen [del Islam]. Perdónanos, ¡Señor nuestro! Tú eres el Poderoso, el Sabio”. (60:5) — Traducción de Isa García",
    "note": "الممتحنة ٥",
    "noteEs": "Corán 60:5",
    "noCounter": true,
    "explanationEn": "\"Our Lord! Make us not a trial for the disbelievers, and forgive us, Our Lord! Verily, You, only You, are the All-Mighty, the All-Wise.\" (60:5) — Translation by Hilali-Khan",
    "explanationFr": "Ne nous place pas, Seigneur, sous le pouvoir des mécréants qui mettraient alors notre foi à l’épreuve et pardonne-nous, Seigneur, Toi le Tout-Puissant, l’infiniment Sage. (60:5) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ",
    "latin": "Allāhumma innā najʿaluka fī nuḥūrihim, wanaʿūdhu bika min shurūrihim",
    "explanationEs": "«¡Oh Dios! Te ponemos frente a sus pechos y nos refugiamos en Ti de sus males».",
    "note": "أبو داود ١٥٣٧ · صحيح",
    "noteEs": "Abu Dawud 1537 · auténtico",
    "noteBefore": "كَانَ ﷺ إِذَا خَافَ قَوْمًا قَالَ:",
    "noteBeforeEs": "Cuando el Profeta ﷺ temía a un pueblo, decía:",
    "noCounter": true,
    "noteBeforeFr": "Lorsque le Prophète ﷺ craignait un peuple, il disait :",
    "noteBeforeEn": "When the Prophet ﷺ feared a people, he would say:"
   },
   {
    "itemNumber": 4,
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
    "explanationEs": "¡Oh Allah! Te pido el perdón y la salud en esta vida y en la otra. ¡Oh Allah! Te pido el perdón y la salud en mi religión, mis asuntos mundanales, mi familia y mis bienes. ¡Oh Allah! Cubre mis faltas y calma mis temores. ¡Oh Allah! Protégeme por delante, por detrás, a mi derecha, a mi izquierda y por encima de mí; y me refugio en Tu grandeza de ser tragado por la tierra.",
    "latin": "Allāhumma innī asʾalukal-ʿafwa wal-ʿāfiyata fid-dunyā wal-ākhirah. Allāhumma innī asʾalukal-ʿafwa wal-ʿāfiyata fī dīnī wa dunyāya wa ahlī wa mālī. Allāhummas-tur ʿawrātī wa āmin rawʿātī. Allāhummaḥ-faẓnī min bayni yadayya wa min khalfī wa ʿan yamīnī wa ʿan shimālī wa min fawqī, wa aʿūdhu bi-ʿaẓamatika an ughtāla min taḥtī.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "أبو داود ١٥٣٦ · صحيح",
    "noteEs": "Abu Dawud",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "text": "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.",
    "explanationEs": "¡Oh Allah! Conocedor de lo oculto y de lo manifiesto, Creador de los cielos y de la tierra, Señor de todas las cosas y su Soberano. Testifico que no hay más divinidad que Tú. Me refugio en Ti del mal de mi alma, del mal de Shaitán y de su idolatría, y de cometer un mal contra mí mismo o infligírselo a un musulmán.",
    "latin": "Allāhumma ʿālimal-ghaybi wash-shahādati fāṭiras-samāwāti wal-arḍ, Rabba kulli shayʾin wa malīkah, ash-hadu an lā ilāha illā ant, aʿūdhu bika min sharri nafsī, wa min sharrish-shayṭāni wa shirkihi, wa an aqtarifa ʿalā nafsī sūʾan aw ajurrahū ilā muslim.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي ٣٣٩٢ · صحيح",
    "noteEs": "Tirmidhi",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اكْفِنِي شَرَّ النَّاسِ بِمَا شِئْتَ، وَاجْعَلْ بَيْنِي وَبَيْنَهُمْ حِجَابًا مِنْ حِفْظِكَ.",
    "latin": "Allāhummakfinī sharran-nāsi bimā shiʾt, wajʿal baynī wabaynahum ḥijāban min ḥifẓik.",
    "explanationEs": "«¡Oh Dios! Líbrame del mal de la gente como Tú quieras y pon entre ellos y yo un velo de Tu protección».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، اصْرِفْ عَنِّي كَيْدَ الْكَائِدِينَ وَحَسَدَ الْحَاسِدِينَ وَغَدْرَ الْغَادِرِينَ.",
    "latin": "Yā rabb, iṣrif ʿannī kaydal-kāʾidīna waḥasadal-ḥāsidīna waghadral-ghādirīn.",
    "explanationEs": "«Señor mío, aparta de mí la intriga de los intrigantes, la envidia de los envidiosos y la traición de los traidores».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تُسَلِّطْ عَلَيَّ مَنْ لَا يَرْحَمُنِي، وَأَلِنْ لِي الْقُلُوبَ وَاكْفِنِي أَلْسِنَةَ السُّوءِ.",
    "latin": "Allāhumma lā tusalliṭ ʿalayya man lā yarḥamunī, wa-alin lil-qulūba wakfinī alsinatas-sūʾ.",
    "explanationEs": "«¡Oh Dios! No des poder sobre mí a quien no me tenga compasión, ablanda para mí los corazones y líbrame de las lenguas malignas».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَعِنِّي عَلَى الصَّبْرِ عَلَى أَذَى النَّاسِ، وَاحْفَظْ لِسَانِي أَنْ أَرُدَّ الْإِسَاءَةَ بِمِثْلِهَا.",
    "latin": "Allāhumma aʿinnī ʿalaṣ-ṣabri ʿalā adhan-nās, waḥfaẓ lisānī an aruddal-isāʾata bimithlihā.",
    "explanationEs": "«¡Oh Dios! Ayúdame a soportar las molestias de la gente y guarda mi lengua de responder al mal con el mal».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، احْفَظْ سُمْعَتِي وَعِرْضِي وَرِزْقِي مِنْ كُلِّ مَنْ يُرِيدُ بِي ضُرًّا.",
    "latin": "Yā rabb, iḥfaẓ sumʿatī waʿirḍī warizqī min kulli man yurīdu bī ḍurrā.",
    "explanationEs": "«Señor mío, protege mi reputación, mi honor y mi sustento de todo el que quiera dañarme».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_exam",
  "titleAr": "أستعد للامتحان",
  "titleEs": "Me preparo para un examen",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ٢٨٦﴾",
    "latin": "❝Lā yukalliful-lāhu nafsan illā wusʿahā lahā mā kasabat waʿalayhā maktasabat rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā rabbanā walā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā alladhīna min qablinā rabbanā walā tuḥammilnā mā lā ṭāqata lanā bihī waʿfu ʿannā waghfir lanā warḥamnā anta mawlānā fanṣurnā ʿalal-qawmil-kāfirīn.❞",
    "explanationEs": "Dios no exige a nadie por encima de sus posibilidades, a su favor tendrá el bien que haga, y en su contra tendrá el mal que haga. “¡Señor nuestro! No nos castigues si olvidamos o cometemos un error. ¡Señor nuestro! No nos impongas una carga como la que impusiste a quienes nos precedieron. ¡Señor nuestro! No nos impongas algo superior a lo que podamos soportar. Perdónanos, absuélvenos y ten misericordia de nosotros. Tú eres nuestro Protector, concédenos el triunfo sobre los que niegan la verdad”. (2:286) — Traducción de Isa García",
    "note": "البقرة ٢٨٦",
    "noteEs": "Corán 2:286",
    "noCounter": true,
    "explanationEn": "Allâh burdens not a person beyond his scope. He gets reward for that (good) which he has earned, and he is punished for that (evil) which he has earned. \"Our Lord! Punish us not if we forget or fall into error, our Lord! Lay not on us a burden like that which You did lay on those before us (Jews and Christians); our Lord! Put not on us a burden greater than we have strength to bear. Pardon us and grant us Forgiveness. Have mercy on us. You are our Maulâ (Patron, Supporter and Protector, etc.) and give us victory over the disbelieving people.\" (2:286) — Translation by Hilali-Khan",
    "explanationFr": "Allah n’impose à une âme que ce qu’elle peut supporter. Elle sera récompensée pour ses bonnes œuvres, châtiée pour ses péchés.  Seigneur ! Ne nous tiens pas rigueur de nos oublis ou de nos erreurs ! Ne nous accable pas, Seigneur, d’un fardeau semblable à celui imposé aux nations qui nous ont précédés. Ne nous impose pas, Seigneur, ce que nous ne pouvons supporter. Veuille effacer nos fautes, pardonner nos péchés et nous faire miséricorde. Tu es notre Maître et Protecteur, accorde-nous donc la victoire sur les mécréants. (2:286) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَالْهَرَمِ وَعَذَابِ الْقَبْرِ، اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا.",
    "explanationEs": "¡Oh, Allah! Me refugio en Ti de la incapacidad y la pereza, de la cobardía y la avaricia, de la decrepitud de la vejez y del castigo de la tumba.\n\n¡Oh, Allah! Concede a mi alma su piedad y purifícala, pues Tú eres el Mejor de quienes pueden purificarla. Tú eres su Protector y su Señor.\n\n¡Oh, Allah! Me refugio en Ti del conocimiento que no beneficia, de un corazón que no siente humildad ante Ti, de un alma que nunca se sacia y de una súplica que no es respondida.",
    "latin": "Allāhumma innī aʿūdhu bika minal-ʿajzi wal-kasali, wal-jubni wal-bukhli, wal-harami wa ʿadhābil-qabr. Allāhumma āti nafsī taqwāhā wa zakkihā, Anta khayru man zakkāhā, Anta waliyyuhā wa mawlāhā. Allāhumma innī aʿūdhu bika min ʿilmin lā yanfaʿ, wa min qalbin lā yakhshaʿ, wa min nafsin lā tashbaʿ, wa min daʿwatin lā yustajābu lahā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "مسلم",
    "noteEs": "Muslim",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ثَبِّتْ مَا حَفِظْتُ فِي صَدْرِي، وَاحْفَظْنِي مِنَ النِّسْيَانِ وَقْتَ الِامْتِحَانِ.",
    "latin": "Allāhumma thabbit mā ḥafiẓtu fī ṣadrī, waḥfaẓnī minan-nisyāni waqta limtiḥān.",
    "explanationEs": "«¡Oh Dios! Afirma en mi pecho lo que he memorizado y presérvame del olvido a la hora del examen».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، يَسِّرْ لِي فَهْمَ كُلِّ سُؤَالٍ، وَأَلْهِمْنِي الْجَوَابَ الصَّحِيحَ.",
    "latin": "Yā rabb, yassir lī fahma kulli suʾāl, wa-alhimnil-jawābaṣ-ṣaḥīḥ.",
    "explanationEs": "«Señor mío, facilítame entender cada pregunta e inspírame la respuesta correcta».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَنْزِلْ عَلَيَّ سَكِينَةً تُذْهِبُ الْخَوْفَ، وَارْزُقْنِي صَفَاءَ الذِّهْنِ وَهُدُوءَ الْقَلْبِ.",
    "latin": "Allāhumma anzil ʿalayya sakīnatan tudhhibul-khawf, warzuqnī ṣafāʾadh-dhihni wahudūʾal-qalb.",
    "explanationEs": "«¡Oh Dios! Haz descender sobre mí una serenidad que quite el miedo y concédeme claridad mental y calma en el corazón».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَارِكْ لِي فِي الْوَقْتِ الْبَاقِي، وَأَعِنِّي عَلَى تَنْظِيمِهِ وَالِانْتِفَاعِ بِهِ.",
    "latin": "Allāhumma bārik lī fil-waqtil-bāqī, wa-aʿinnī ʿalā tanẓīmihi wālintifāʿi bih.",
    "explanationEs": "«¡Oh Dios! Bendice el tiempo que me queda y ayúdame a organizarlo y aprovecharlo».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اصْرِفْ عَنِّي الْغِشَّ وَالتَّسَرُّعَ وَالتَّرَدُّدَ، وَاجْعَلْ تَوَكُّلِي عَلَيْكَ أَكْبَرَ مِنْ قَلَقِي.",
    "latin": "Allāhummaṣrif ʿannil-ghishsha wat-tasarruʿa wat-taraddud, wajʿal tawakkulī ʿalayka akbara min qalaqī.",
    "explanationEs": "«¡Oh Dios! Aparta de mí el engaño, la precipitación y la duda, y haz que mi confianza en Ti sea mayor que mi ansiedad».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَجْعَلْ هَمِّي الدَّرَجَةَ فَقَطْ، بَلِ الْعِلْمَ النَّافِعَ وَالْعَمَلَ بِهِ.",
    "latin": "Yā rabb, lā tajʿal hammid-darajata faqaṭ, balil-ʿilman-nāfiʿa wal-ʿamala bih.",
    "explanationEs": "«Señor mío, que mi preocupación no sea solo la nota, sino el conocimiento útil y obrar según él».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنْ كَانَ فِي النَّجَاحِ خَيْرٌ لِي فَاكْتُبْهُ، وَإِنْ كَانَ غَيْرُهُ خَيْرًا فَأَرْضِنِي بِهِ.",
    "latin": "Allāhumma in kāna fin-najāḥi khayrun lī faktubh, wa-in kāna ghayruhu khayran fa-arḍinī bih.",
    "explanationEs": "«¡Oh Dios! Si en aprobar hay bien para mí, anótalo; y si lo mejor es otra cosa, hazme conformarme con ella».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ذَكِّرْنِي مَا نَسِيتُ، وَبَصِّرْنِي بِمَا اشْتَبَهَ عَلَيَّ.",
    "latin": "Allāhumma dhakkirnī mā nasīt, wabaṣṣirnī bimashtabaha ʿalayy.",
    "explanationEs": "«¡Oh Dios! Recuérdame lo que olvidé y esclaréceme lo que se me confunde».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_success",
  "titleAr": "أطلب النجاح والفهم وسرعة الحفظ",
  "titleEs": "Pido éxito, comprensión y rapidez al memorizar",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰٓ إِلَى ٱلظِّلِّ فَقَالَ رَبِّ إِنِّي لِمَآ أَنزَلۡتَ إِلَيَّ مِنۡ خَيۡرٖ فَقِيرٞ ٢٤﴾",
    "latin": "❝Fasaqā lahumā thumma tawallā ilaẓ-ẓilli faqāla rabbi innī limā anzalta ilayya min khayrin faqīr.❞",
    "explanationEs": "Entonces [Moisés] abrevó al rebaño por ellas, y al terminar se retiró a la sombra y exclamó: “¡Señor mío! Realmente necesito cualquier gracia que me concedas”. (28:24) — Traducción de Isa García",
    "note": "القصص ٢٤",
    "noteEs": "Corán 28:24",
    "noCounter": true,
    "explanationEn": "So he watered (their flocks) for them, then he turned back to shade, and said: \"My Lord! truly, I am in need of whatever good that You bestow on me!\" (28:24) — Translation by Hilali-Khan",
    "explanationFr": "Moïse abreuva donc leurs bêtes, puis alla se mettre à l’ombre en implorant :  J’ai grand besoin, Seigneur, de tout bienfait que Tu voudras bien répandre sur moi. (28:24) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "text": "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا",
    "explanationEs": "¡Oh Allah! Haz que me beneficie de lo que me has enseñado, enséñame lo que me beneficie y acrecienta mi conocimiento.",
    "latin": "Allāhumma-nfaʿnī bimā ʿallamtanī, wa ʿallimnī mā yanfaʿunī, wa zidnī ʿilmā.",
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "note": "الترمذي وابن ماجه",
    "noteEs": "Tirmidhi e Ibn Mayah",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ الْعِلْمِ وَالْفَهْمِ، وَيَسِّرْ لِي الْحِفْظَ وَسُرْعَةَ الِاسْتِيعَابِ.",
    "latin": "Allāhummaftaḥ lī abwābal-ʿilmi wal-fahm, wayassir lil-ḥifẓa wasurʿata listīʿāb.",
    "explanationEs": "«¡Oh Dios! Ábreme las puertas del conocimiento y la comprensión, y facilítame la memoria y la rapidez para asimilar».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، اشْرَحْ لِي مَا غَمَضَ، وَقَرِّبْ لِي مَا بَعُدَ، وَوَفِّقْنِي لِأَفْضَلِ طَرِيقَةٍ لِلْمُذَاكَرَةِ.",
    "latin": "Yā rabb, ishraḥ lī mā ghamaḍ, waqarrib lī mā baʿud, wawaffiqnī li-afḍali ṭarīqatin lil-mudhākarat.",
    "explanationEs": "«Señor mío, aclárame lo oscuro, acércame lo lejano y oriéntame hacia el mejor método de estudio».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ قَوِّ ذَاكِرَتِي وَثَبِّتْ حِفْظِي، وَاجْعَلْ مَا أَقْرَؤُهُ يَرْسَخُ فِي قَلْبِي.",
    "latin": "Allāhumma qawwi dhākiratī wathabbit ḥifẓī, wajʿal mā aqraʾuhu yarsakhu fī qalbī.",
    "explanationEs": "«¡Oh Dios! Fortalece mi memoria, afirma mi retentiva y haz que lo que leo se grabe en mi corazón».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَصْلِحْ نِيَّتِي فِي طَلَبِ الْعِلْمِ، وَاجْعَلْهُ لِوَجْهِكَ وَلِنَفْعِ عِبَادِكَ.",
    "latin": "Allāhumma aṣliḥ niyyatī fī ṭalabil-ʿilm, wajʿalhu liwajhika walinafʿi ʿibādik.",
    "explanationEs": "«¡Oh Dios! Rectifica mi intención al buscar el conocimiento y que sea por Ti y para beneficio de Tus siervos».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ازْرَعْ فِي قَلْبِي حُبَّ الْعِلْمِ وَأَهْلِهِ، وَزِدْنِي تَوَاضُعًا كُلَّمَا ازْدَدْتُ عِلْمًا.",
    "latin": "Allāhummazraʿ fī qalbī ḥubbal-ʿilmi wa-ahlih, wazidnī tawāḍuʿan kullamazdadtu ʿilmā.",
    "explanationEs": "«¡Oh Dios! Siembra en mi corazón el amor al conocimiento y a su gente, y auméntame la humildad cuanto más sepa».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، ارْزُقْنِي الصَّبْرَ وَالْمُثَابَرَةَ، وَأَبْعِدْ عَنِّي الْكَسَلَ وَالْمُلْهِيَاتِ.",
    "latin": "Yā rabb, urzuqniṣ-ṣabra wal-muthābarat, wa-abʿid ʿannil-kasala wal-mulhiyāt.",
    "explanationEs": "«Señor mío, concédeme paciencia y constancia, y aleja de mí la pereza y las distracciones».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي مُعَلِّمًا نَاصِحًا وَزَمِيلًا صَالِحًا يُعِينُنِي عَلَى الْخَيْرِ.",
    "latin": "Allāhummarzuqnī muʿalliman nāṣiḥan wazamīlan ṣāliḥan yuʿīnunī ʿalal-khayr.",
    "explanationEs": "«¡Oh Dios! Concédeme un maestro sincero y un compañero piadoso que me ayude en el bien».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَارِكْ لِي فِي أَوْقَاتِي وَجُهْدِي، وَاجْعَلْ نَجَاحِي بِدَايَةَ نَفْعٍ لِي وَلِلنَّاسِ.",
    "latin": "Allāhumma bārik lī fī awqātī wajuhdī, wajʿal najāḥī bidāyata nafʿin lī walilnās.",
    "explanationEs": "«¡Oh Dios! Bendice mi tiempo y mi esfuerzo y haz que mi éxito sea el comienzo de un beneficio para mí y para la gente».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_right_decision",
  "titleAr": "أريد اتخاذ قرار صحيح",
  "titleEs": "Quiero tomar una decisión acertada",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿وَلَمَّا تَوَجَّهَ تِلۡقَآءَ مَدۡيَنَ قَالَ عَسَىٰ رَبِّيٓ أَن يَهۡدِيَنِي سَوَآءَ ٱلسَّبِيلِ ٢٢﴾",
    "latin": "❝Walammā tawajjaha tilqāʾa madyana qāla ʿasā rabbī an yahdiyanī sawāʾas-sabīl.❞",
    "explanationEs": "Y cuando se encontraba camino a Madián dijo: “¡Pueda que mi Señor me guie por el camino correcto!” (28:22) — Traducción de Isa García",
    "note": "القصص ٢٢",
    "noteEs": "Corán 28:22",
    "noCounter": true,
    "explanationEn": "And when he went towards (the land of) Madyan (Midian), he said: \"It may be that my Lord guides me to the Right Way.\" (28:22) — Translation by Hilali-Khan",
    "explanationFr": "Se dirigeant vers Madian, il dit :  J’espère que mon Seigneur me mettra sur la bonne voie. (28:22) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
    "latin": "Allāhumma innī astakhīruka biʿilmik, wa-astaqdiruka biqudratik, wa-asʾaluka min faḍlikal-ʿaẓīm, fa-innaka taqdiru walā aqdir, wataʿlamu walā aʿlam, wa-anta ʿallāmul-ghuyūb. Allāhumma in kunta taʿlamu anna hādhal-amra khayrun lī fī dīnī wamaʿāshī waʿāqibati amrī, faqdurhu lī wayassirhu lī thumma bārik lī fīh, wa-in kunta taʿlamu anna hādhal-amra sharrun lī fī dīnī wamaʿāshī waʿāqibati amrī, faṣrifhu ʿannī waṣrifnī ʿanh, waqdur liyal-khayra ḥaythu kāna thumma arḍinī bih",
    "explanationEs": "«¡Oh Dios! Te pido que elijas por mí con Tu conocimiento y que me facilites con Tu poder, y te pido de Tu gran favor, pues Tú puedes y yo no puedo, Tú sabes y yo no sé, y Tú eres el Conocedor de lo oculto. ¡Oh Dios! Si sabes que este asunto es bueno para mi religión, mi sustento y el desenlace de mis asuntos, destínamelo, facilítamelo y bendícemelo; y si sabes que este asunto es malo para mi religión, mi sustento y el desenlace de mis asuntos, apártalo de mí y apártame de él, destíname el bien dondequiera que esté y hazme conformarme con ello».",
    "note": "البخاري ١١٦٦",
    "noteEs": "Bujari 1166",
    "noteBefore": "صَلِّ رَكْعَتَيْنِ مِنْ غَيْرِ الْفَرِيضَةِ، ثُمَّ قُلْ، وَسَمِّ حَاجَتَكَ عِنْدَ قَوْلِكَ «هَذَا الْأَمْرَ»:",
    "noteBeforeEs": "Haz dos rak‘as voluntarias y luego di, nombrando tu asunto en lugar de «este asunto»:",
    "noCounter": true,
    "noteBeforeFr": "Fais deux rak‘at surérogatoires, puis dis, en nommant ton affaire à la place de « cette affaire » :",
    "noteBeforeEn": "Pray two voluntary rak‘ahs, then say, naming your matter in place of “this matter”:"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَلْهِمْنِي رُشْدِي، وَاعْصِمْنِي مِنَ التَّسَرُّعِ وَمِنَ اتِّبَاعِ الْهَوَى.",
    "latin": "Allāhumma alhimnī rushdī, waʿṣimnī minat-tasarruʿi wamina ttibāʿil-hawā.",
    "explanationEs": "«¡Oh Dios! Inspírame mi rectitud y presérvame de la precipitación y de seguir el capricho».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، أَرِنِي الْحَقَّ حَقًّا وَارْزُقْنِي اتِّبَاعَهُ، وَأَرِنِي الْبَاطِلَ بَاطِلًا وَارْزُقْنِي اجْتِنَابَهُ.",
    "latin": "Yā rabb, arinil-ḥaqqa ḥaqqan warzuqnī ttibāʿah, wa-arinil-bāṭila bāṭilan warzuqnijtinābah.",
    "explanationEs": "«Señor mío, muéstrame la verdad como verdad y concédeme seguirla; muéstrame el error como error y concédeme evitarlo».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تَكِلْنِي إِلَى حَوْلِي وَقُوَّتِي، وَيَسِّرْ لِي الْخَيْرَ حَيْثُ كَانَ.",
    "latin": "Allāhumma lā takilnī ilā ḥawlī waquwwatī, wayassir lil-khayra ḥaythu kān.",
    "explanationEs": "«¡Oh Dios! No me abandones a mi fuerza y poder, y facilítame el bien donde esté».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اشْرَحْ صَدْرِي لِمَا فِيهِ خَيْرٌ لِي، وَاصْرِفْ قَلْبِي عَمَّا فِيهِ شَرٌّ.",
    "latin": "Allāhummashraḥ ṣadrī limā fīhi khayrun lī, waṣrif qalbī ʿammā fīhi sharr.",
    "explanationEs": "«¡Oh Dios! Abre mi pecho a lo que me conviene y aparta mi corazón de lo que me perjudica».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ هَبْ لِي بَصِيرَةً أَزِنُ بِهَا الْأُمُورَ، وَسَدِّدْنِي فِي الرَّأْيِ وَالْعَمَلِ.",
    "latin": "Allāhumma hab lī baṣīratan azinu bihal-umūr, wasaddidnī fir-raʾyi wal-ʿamal.",
    "explanationEs": "«¡Oh Dios! Concédeme lucidez para sopesar los asuntos y guíame acertadamente en la opinión y en la acción».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، يَسِّرْ لِي مَنْ يَنْصَحُنِي بِصِدْقٍ، وَاشْرَحْ صَدْرِي لِقَبُولِ النُّصْحِ.",
    "latin": "Yā rabb, yassir lī man yanṣaḥunī biṣidq, washraḥ ṣadrī liqabūlin-nuṣḥ.",
    "explanationEs": "«Señor mío, facilítame quien me aconseje con sinceridad y abre mi pecho para aceptar el consejo».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ مَا قَضَيْتَ لِي فَبَارِكْ لِي فِيهِ، وَارْزُقْنِي الرِّضَا بِمَا اخْتَرْتَهُ لِي.",
    "latin": "Allāhumma mā qaḍayta lī fabārik lī fīh, warzuqnir-riḍā bimakhtartahu lī.",
    "explanationEs": "«¡Oh Dios! Bendice lo que decretes para mí y concédeme conformidad con lo que elijas para mí».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي حَائِرٌ فَاهْدِنِي، وَضَعِيفُ الرَّأْيِ فَقَوِّنِي، وَجَاهِلٌ فَعَلِّمْنِي.",
    "latin": "Allāhumma innī ḥāʾirun fahdinī, waḍaʿīfur-raʾyi faqawwinī, wajāhilun faʿallimnī.",
    "explanationEs": "«¡Oh Dios! Estoy perplejo: guíame; débil de criterio: fortaléceme; ignorante: enséñame».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_project",
  "titleAr": "أطلب التوفيق في مشروع أو فرصة جديدة",
  "titleEs": "Pido acierto en un proyecto o una nueva oportunidad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿إِذۡ أَوَى ٱلۡفِتۡيَةُ إِلَى ٱلۡكَهۡفِ فَقَالُواْ رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحۡمَةٗ وَهَيِّئۡ لَنَا مِنۡ أَمۡرِنَا رَشَدٗا ١٠﴾",
    "latin": "❝Idh awal-fityatu ilal-kahfi faqālū rabbanā ātinā min ladunka raḥmatan wahayyi lanā min amrinā rashadā.❞",
    "explanationEs": "Cuando los jóvenes se refugiaron en la caverna dijeron: “¡Señor nuestro! Acógenos en Tu misericordia y concédenos que nuestra situación se solucione correctamente”. (18:10) — Traducción de Isa García",
    "note": "الكهف ١٠",
    "noteEs": "Corán 18:10",
    "noCounter": true,
    "explanationEn": "(Remember) when the young men fled for refuge (from their disbelieving folk) to the Cave. They said: \"Our Lord! Bestow on us mercy from Yourself, and facilitate for us our affair in the right way!\" (18:10) — Translation by Hilali-Khan",
    "explanationFr": "Lorsque, s’étant réfugiés dans une caverne, ces jeunes gens implorèrent :  Veuille, Seigneur, par un effet de Ta miséricorde, nous assister dans notre entreprise et nous ménager une issue favorable. (18:10) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَارِكْ لِي فِي هَذَا الْمَشْرُوعِ، وَاجْعَلْهُ خَيْرًا لِي وَلِمَنْ يَنْتَفِعُ بِهِ.",
    "latin": "Allāhumma bārik lī fī hādhal-mashrūʿ, wajʿalhu khayran lī waliman yantafiʿu bih.",
    "explanationEs": "«¡Oh Dios! Bendice este proyecto y haz que sea un bien para mí y para quien se beneficie de él».",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تَجْعَلْهُ شُغْلًا عَنْ دِينِي وَصَلَاتِي وَأَهْلِي، وَاجْعَلْهُ عَوْنًا عَلَى طَاعَتِكَ.",
    "latin": "Allāhumma lā tajʿalhu shughlan ʿan dīnī waṣalātī wa-ahlī, wajʿalhu ʿawnan ʿalā ṭāʿatik.",
    "explanationEs": "«¡Oh Dios! Que no me distraiga de mi religión, mi oración y mi familia, y que me ayude a obedecerte».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، ارْزُقْنِي فِيهِ الصِّدْقَ وَالْأَمَانَةَ، وَجَنِّبْنِي الْغِشَّ وَالْمَطْلَ وَالظُّلْمَ.",
    "latin": "Yā rabb, urzuqnī fīhiṣ-ṣidqa wal-amānat, wajannibnil-ghishsha wal-maṭla waẓ-ẓulm.",
    "explanationEs": "«Señor mío, concédeme en él sinceridad y honradez, y evita que haya engaño, demora o injusticia».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي فِيهِ رِجَالًا صَالِحِينَ أُمَنَاءَ يُعِينُونَنِي وَلَا يَخُونُونَنِي.",
    "latin": "Allāhummarzuqnī fīhi rijālan ṣāliḥīna umanāʾa yuʿīnūnanī walā yakhūnūnanī.",
    "explanationEs": "«¡Oh Dios! Concédeme en él colaboradores piadosos y honrados que me ayuden y no me traicionen».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ سَدِّدْ خُطَايَ فِيهِ، وَقِنِي الْخَسَارَةَ وَالتَّعَثُّرَ، وَيَسِّرْ لِي أَسْبَابَ نَجَاحِهِ.",
    "latin": "Allāhumma saddid khuṭāya fīh, waqinil-khasārata wat-taʿaththur, wayassir lī asbāba najāḥih.",
    "explanationEs": "«¡Oh Dios! Guía mis pasos en él, presérvame de la pérdida y el tropiezo y facilítame las causas de su éxito».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَجْعَلْ نَجَاحَهُ فِتْنَةً لِي، وَلَا تَجْعَلْ تَعَثُّرَهُ سَبَبًا لِيَأْسِي.",
    "latin": "Yā rabb, lā tajʿal najāḥahu fitnatan lī, walā tajʿal taʿaththurahu sababan liyaʾsī.",
    "explanationEs": "«Señor mío, que su éxito no sea una prueba para mí ni su tropiezo motivo de desesperación».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي الصَّبْرَ وَالْمُثَابَرَةَ، وَبَارِكْ لِي فِي وَقْتِي وَجُهْدِي وَمَالِي.",
    "latin": "Allāhummarzuqniṣ-ṣabra wal-muthābarat, wabārik lī fī waqtī wajuhdī wamālī.",
    "explanationEs": "«¡Oh Dios! Concédeme paciencia y constancia y bendice mi tiempo, mi esfuerzo y mi dinero».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ رِبْحَهُ حَلَالًا طَيِّبًا، وَاجْعَلْنِي مِمَّنْ يُؤَدِّي حَقَّ اللَّهِ فِيهِ.",
    "latin": "Allāhummajʿal ribḥahu ḥalālan ṭayyibā, wajʿalnī mimman yuʾaddī ḥaqqal-lāhi fīh.",
    "explanationEs": "«¡Oh Dios! Haz que su ganancia sea lícita y buena, y hazme de quienes cumplen en él con el derecho de Dios».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنْ كَانَ فِيهِ خَيْرٌ فَيَسِّرْهُ لِي، وَإِنْ كَانَ شَرًّا فَاصْرِفْهُ عَنِّي.",
    "latin": "Allāhumma in kāna fīhi khayrun fayassirhu lī, wa-in kāna sharran faṣrifhu ʿannī.",
    "explanationEs": "«¡Oh Dios! Si hay bien en él, facilítamelo; y si hay mal, apártalo de mí».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_travel",
  "titleAr": "أريد السفر",
  "titleEs": "Voy a viajar",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿لِتَسۡتَوُۥاْ عَلَىٰ ظُهُورِهِۦ ثُمَّ تَذۡكُرُواْ نِعۡمَةَ رَبِّكُمۡ إِذَا ٱسۡتَوَيۡتُمۡ عَلَيۡهِ وَتَقُولُواْ سُبۡحَٰنَ ٱلَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُۥ مُقۡرِنِينَ ١٣ وَإِنَّآ إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ ١٤﴾",
    "latin": "❝Litastawu ʿalā ẓuhūrihī thumma tadhkurū niʿmata rabbikum idhastawaytum ʿalayhi wataqūlū subḥāna alladhī sakhkhara lanā hādhā wamā kunnā lahū muqrinīna wa-innā ilā rabbinā lamunqalibūn.❞",
    "explanationEs": "para que se transporten en ellos y agradezcan las mercedes de su Señor. Pero una vez sentados digan: “Glorificado sea Quien nos lo ha facilitado, ya que nosotros no habríamos sido capaces [por nuestro mero esfuerzo], y ante nuestro Señor hemos de regresar”. (43:13-14) — Traducción de Isa García",
    "note": "الزخرف ١٣-١٤",
    "noteEs": "Corán 43:13-14",
    "noCounter": true,
    "explanationEn": "In order that you may mount on their backs, and then may remember the Favour of your Lord when you mount thereon, and say: \"Glory to Him Who has subjected this to us, and we could never have it (by our efforts). And verily, to Our Lord we indeed are to return!\" (43:13-14) — Translation by Hilali-Khan",
    "explanationFr": "afin que, une fois installés sur eux, vous vous souveniez des faveurs de votre Seigneur et disiez :  Gloire à Celui qui nous a soumis ceci, ce dont nous étions nous-mêmes incapables. C’est en vérité à notre Seigneur que nous ferons tous retour. (43:13-14) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿۞ وَقَالَ ٱرۡكَبُواْ فِيهَا بِسۡمِ ٱللَّهِ مَجۡر۪ىٰهَا وَمُرۡسَىٰهَآۚ إِنَّ رَبِّي لَغَفُورٞ رَّحِيمٞ ٤١﴾",
    "latin": "❝Waqālarkabū fīhā bismil-lāhi majrēhā wamursāhā inna rabbī laghafūrun raḥīm.❞",
    "explanationEs": "Dijo [Noé]: “¡Suban al arca! ¡Que en el nombre de Dios navegue y llegue a buen puerto! Mi Señor es Perdonador, Misericordioso”. (11:41) — Traducción de Isa García",
    "note": "هود ٤١",
    "noteEs": "Corán 11:41",
    "noCounter": true,
    "explanationEn": "And he [Nûh (Noah) عليه السلام] said: \"Embark therein: in the Name of Allâh will be its (moving) course and its (resting) anchorage. Surely, my Lord is Oft-Forgiving, Most Merciful.\" (Tafsir At-Tabarî) (11:41) — Translation by Hilali-Khan",
    "explanationFr": "Noé dit :  Montez à bord. Qu’au nom d’Allah, l’Arche fende les flots et arrive à bon port. Mon Seigneur, en vérité, est Très Clément et Très Miséricordieux. (11:41) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "عَلَيْكَ بِتَقْوَى اللَّهِ، وَالتَّكْبِيرِ عَلَى كُلِّ شَرَفٍ. اللَّهُمَّ اطْوِ لَهُ الْأَرْضَ، وَهَوِّنْ عَلَيْهِ السَّفَرَ",
    "latin": "ʿalayka bitaqwal-lāh, wat-takbīri ʿalā kulli sharaf. Allāhummaṭwi lahul-arḍ, wahawwin ʿalayhis-safar",
    "explanationEs": "«Te recomiendo temer a Dios y decir “Dios es el Más Grande” en cada elevación. ¡Oh Dios! Acórtale la tierra y facilítale el viaje».",
    "note": "الترمذي ٣٤٤٥ · حسن",
    "noteEs": "Tirmidhi 3445 · hasan",
    "noteBefore": "أَوْصَى بِهَا النَّبِيُّ ﷺ رَجُلًا أَرَادَ السَّفَرَ:",
    "noteBeforeEs": "El Profeta ﷺ se lo recomendó a un hombre que iba a viajar:",
    "noCounter": true,
    "noteBeforeFr": "Le Prophète ﷺ le recommanda à un homme qui s’apprêtait à voyager :",
    "noteBeforeEn": "The Prophet ﷺ recommended it to a man who was about to travel:"
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اصْحَبْنَا فِي سَفَرِنَا بِحِفْظِكَ، وَاخْلُفْنَا فِي أَهْلِنَا بِخَيْرٍ.",
    "latin": "Allāhummaṣḥabnā fī safarinā biḥifẓik, wakhlufnā fī ahlinā bikhayr.",
    "explanationEs": "«¡Oh Dios! Acompáñanos en el viaje con Tu protección y cuida de nuestra familia en nuestra ausencia».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَسِّرْ لَنَا طَرِيقَنَا، وَاطْوِ لَنَا بُعْدَهُ، وَاجْعَلْهُ سَفَرًا آمِنًا مُبَارَكًا.",
    "latin": "Allāhumma yassir lanā ṭarīqanā, waṭwi lanā buʿdah, wajʿalhu safaran āminan mubārakā.",
    "explanationEs": "«¡Oh Dios! Facilítanos el camino, acorta su distancia y haz que sea un viaje seguro y bendecido».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ احْفَظْنِي مِنَ الْحَوَادِثِ وَالتَّعَبِ وَكُلِّ مَا يَضُرُّ فِي الطَّرِيقِ.",
    "latin": "Allāhummaḥfaẓnī minal-ḥawādithi wat-taʿabi wakulli mā yaḍurru fiṭ-ṭarīq.",
    "explanationEs": "«¡Oh Dios! Presérvame de los accidentes, el cansancio y todo lo que dañe en el camino».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي فِي سَفَرِي رُفْقَةً صَالِحَةً وَسَكَنًا آمِنًا وَرِزْقًا طَيِّبًا.",
    "latin": "Allāhummarzuqnī fī safarī rufqatan ṣāliḥatan wasakanan āminan warizqan ṭayyibā.",
    "explanationEs": "«¡Oh Dios! Concédeme en mi viaje buena compañía, alojamiento seguro y buen sustento».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَا تَشْغَلْنِي سَفَرِي عَنْ فَرَائِضِي، وَأَعِنِّي عَلَى أَدَائِهَا فِي وَقْتِهَا.",
    "latin": "Allāhumma lā tashghalnī safarī ʿan farāʾiḍī, wa-aʿinnī ʿalā adāʾihā fī waqtihā.",
    "explanationEs": "«¡Oh Dios! Que mi viaje no me distraiga de mis obligaciones y ayúdame a cumplirlas a su hora».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَلِّغْنِي مَقْصِدِي سَالِمًا، وَاقْضِ حَاجَتِي فِيهِ، وَرُدَّنِي إِلَى أَهْلِي مُعَافًى.",
    "latin": "Allāhumma ballighnī maqṣidī sālimā, waqḍi ḥājatī fīh, waruddanī ilā ahlī muʿāfā.",
    "explanationEs": "«¡Oh Dios! Hazme llegar sano a mi destino, cumple mi necesidad en él y devuélveme a mi familia en buena salud».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ إِنِّي أَسْتَوْدِعُكَ أَهْلِي وَمَالِي وَدِينِي، فَاحْفَظْهُمْ بِحِفْظِكَ.",
    "latin": "Allāhumma innī astawdiʿuka ahlī wamālī wadīnī, faḥfaẓhum biḥifẓik.",
    "explanationEs": "«¡Oh Dios! Te encomiendo mi familia, mis bienes y mi religión; protégelos con Tu protección».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_ease_affairs",
  "titleAr": "أريد تيسير أموري",
  "titleEs": "Quiero que mis asuntos se faciliten",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿قَالَ رَبِّ ٱشۡرَحۡ لِي صَدۡرِي ٢٥ وَيَسِّرۡ لِيٓ أَمۡرِي ٢٦ وَٱحۡلُلۡ عُقۡدَةٗ مِّن لِّسَانِي ٢٧ يَفۡقَهُواْ قَوۡلِي ٢٨﴾",
    "latin": "❝Qāla rabbishraḥ lī ṣadrī wayassir lī amrī waḥlul ʿuqdatan min lisānī yafqahū qawlī.❞",
    "explanationEs": "Dijo [Moisés]: “¡Señor mío! Abre mi corazón [y dame valor], facilita mi misión, suelta el nudo que hay en mi lengua para que comprendan mis palabras, (20:25-28) — Traducción de Isa García",
    "note": "طه ٢٥-٢٨",
    "noteEs": "Corán 20:25-28",
    "noCounter": true,
    "explanationEn": "[Mûsâ (Moses)] said: \"O my Lord! Open for me my chest (grant me self-confidence, contentment, and boldness). \"And ease my task for me; \"And loose the knot (the defect) from my tongue, (i.e. remove the incorrectness from my speech) [That occurred as a result of a brand of fire which Mûsâ (Moses) put in his mouth when he was an infant]. (Tafsir At-Tabarî). \"That they understand my speech. (20:25-28) — Translation by Hilali-Khan",
    "explanationFr": "Moïse dit :  Veuille, Seigneur, dissiper l’angoisse qui m’oppresse, me faciliter l’accomplissement de ma mission, et me débarrasser de mes difficultés d’élocution, afin qu’ils saisissent parfaitement mes paroles. (20:25-28) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 2,
    "text": "يَا رَبِّ، يَا عَلِيمُ يَا حَكِيمُ، افْتَحْ لَهُمْ أَبْوَابَ الْعِلْمِ النَّافِعِ وَالْعَمَلِ الصَّالِحِ، وَارْزُقْهُمْ فَهْمًا سَدِيدًا وَذَاكِرَةً حَافِظَةً وَهِمَّةً عَالِيَةً، وَأَعِذْهُمْ مِنْ عِلْمٍ لَا يَنْفَعُ وَمِنْ قَلْبٍ لَا يَخْشَعُ. وَامْنَحْهُمُ الْحِكْمَةَ فِي اخْتِيَارَاتِهِمْ، وَإِذَا اسْتَخَارُوكَ فَاخْتَرْ لَهُمْ مَا فِيهِ الْخَيْرُ وَرَضِّهِمْ بِهِ. وَهَبْ لَهُمُ الْقُوَّةَ أَمَامَ الْفِتَنِ، وَالصَّبْرَ أَمَامَ الصُّعُوبَاتِ، وَالتَّوَاضُعَ عِنْدَ النَّجَاحِ، وَالشُّكْرَ عِنْدَ النِّعْمَةِ، وَالرِّضَا عِنْدَ الْمَنْعِ. وَاجْعَلْهُمْ يَسْمَعُونَ النَّصِيحَةَ وَيَقْبَلُونَهَا، وَلَا يَسْتَكْبِرُونَ عَنِ الْحَقِّ إِذَا ظَهَرَ لَهُمْ. وَإِذَا أَخْطَؤُوا فَارْزُقْهُمُ الرُّجُوعَ إِلَيْكَ وَالتَّوْبَةَ الصَّادِقَةَ وَالنَّدَمَ عَلَى الذَّنْبِ، وَلَا تَجْعَلْ خَطَأَهُمْ سَبَبًا لِيَأْسِهِمْ مِنْ رَحْمَتِكَ، وَاسْتُرْهُمْ بِسِتْرِكَ الْجَمِيلِ. اللَّهُمَّ بَارِكْ لَهُمْ فِي أَوْقَاتِهِمْ وَأَعْمَارِهِمْ، وَاجْعَلْ أَحْسَنَ أَعْمَالِهِمْ خَوَاتِمَهَا، وَاجْعَلْ لَهُمْ مِنْ كُلِّ مَا يَتَعَلَّمُونَ نُورًا فِي قُلُوبِهِمْ وَحُجَّةً لَهُمْ لَا عَلَيْهِمْ. وَاجْعَلْهُمْ مِمَّنْ يَنْفَعُ بِعِلْمِهِ وَلَا يَتَكَبَّرُ بِهِ، وَيَعْمَلُ بِمَا عَلِمَ، وَيَتَعَلَّمُ مَا يَجْهَلُ، وَيَقُولُ: رَبِّ زِدْنِي عِلْمًا.",
    "explanationEs": "¡Oh Señor, oh Conocedor, oh Sabio! Ábreles las puertas del conocimiento útil y de las obras piadosas, concédeles un entendimiento certero, una memoria firme y una aspiración elevada, y presérvalos de un conocimiento que no beneficia y de un corazón que no se humilla. Concédeles sabiduría en sus elecciones, y cuando Te pidan que elijas por ellos, elige lo que contiene el bien y hazles estar conformes con ello. Otórgales fortaleza ante las tentaciones, paciencia ante las dificultades, humildad en el éxito, gratitud ante la bendición y complacencia ante la privación. Haz que escuchen el consejo y lo acepten, y que no se enorgullezcan frente a la verdad cuando se les manifieste. Y si se equivocan, concédeles volver a Ti, un arrepentimiento sincero y el pesar por el pecado; que su error no sea causa de desesperar de Tu misericordia, y cúbrelos con Tu bello velo. ¡Oh Allah! Bendice su tiempo y su vida, haz que lo mejor de sus obras sea su final, y haz que de todo lo que aprendan resulte una luz en sus corazones y un argumento a su favor y no en su contra. Hazlos de quienes benefician con su conocimiento sin envanecerse por él, obran según lo que saben, aprenden lo que ignoran y dicen: «Señor mío, aumenta mi conocimiento».",
    "latin": "Yā Rabbi, yā ʿAlīmu yā Ḥakīm, iftaḥ lahum abwābal-ʿilmin-nāfiʿi wal-ʿamaliṣ-ṣāliḥ, warzuqhum fahman sadīdan wa dhākiratan ḥāfiẓatan wa himmatan ʿāliyah, wa aʿidhhum min ʿilmin lā yanfaʿu wa min qalbin lā yakhshaʿ. Wamnaḥhumul-ḥikmata fī ikhtiyārātihim, wa idhā istakhārūka fakhtar lahum mā fīhil-khayru wa raḍḍihim bih. Wa hab lahumul-quwwata amāmal-fitan, waṣ-ṣabra amāmaṣ-ṣuʿūbāt, wat-tawāḍuʿa ʿindan-najāḥ, wash-shukra ʿindan-niʿmah, war-riḍā ʿindal-manʿ. Wajʿalhum yasmaʿūnan-naṣīḥata wa yaqbalūnahā, wa lā yastakbirūna ʿanil-ḥaqqi idhā ẓahara lahum. Wa idhā akhṭaʾū farzuqhumur-rujūʿa ilayka wat-tawbataṣ-ṣādiqata wan-nadama ʿalādh-dhanb, wa lā tajʿal khaṭaʾahum sababan li-yaʾsihim min raḥmatik, wastur-hum bi-sitrikal-jamīl. Allāhumma bārik lahum fī awqātihim wa aʿmārihim, wajʿal aḥsana aʿmālihim khawātīmahā, wajʿal lahum min kulli mā yataʿallamūna nūran fī qulūbihim wa ḥujjatan lahum lā ʿalayhim. Wajʿalhum mimman yanfaʿu bi-ʿilmihi wa lā yatakabbaru bih, wa yaʿmalu bimā ʿalim, wa yataʿallamu mā yajhal, wa yaqūl: Rabbi zidnī ʿilmā.",
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "noCounter": true
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَسِّرْ لِي أُمُورِي كُلَّهَا، وَاكْفِنِي مَا أَهَمَّنِي مِنْهَا.",
    "latin": "Allāhumma yassir lī umūrī kullahā, wakfinī mā ahammanī minhā.",
    "explanationEs": "«¡Oh Dios! Facilítame todos mis asuntos y líbrame de lo que me preocupa de ellos».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، مَا تَعَسَّرَ عَلَيَّ فَيَسِّرْهُ، وَمَا تَعَقَّدَ فَسَهِّلْهُ، وَمَا بَعُدَ فَقَرِّبْهُ.",
    "latin": "Yā rabb, mā taʿassara ʿalayya fayassirh, wamā taʿaqqada fasahhilh, wamā baʿuda faqarribh.",
    "explanationEs": "«Señor mío, facilita lo que se me hizo difícil, allana lo que se complicó y acerca lo que se alejó».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ابْعَثْ لِي مَنْ يُعِينُنِي عَلَى قَضَاءِ حَوَائِجِي، وَاشْرَحْ لَهُ صَدْرَهُ.",
    "latin": "Allāhummabʿath lī man yuʿīnunī ʿalā qaḍāʾi ḥawāʾijī, washraḥ lahu ṣadrah.",
    "explanationEs": "«¡Oh Dios! Envíame quien me ayude a resolver mis necesidades y ábrele el pecho para ello».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَارِكْ لِي فِي وَقْتِي، وَارْزُقْنِي حُسْنَ التَّرْتِيبِ وَالتَّدْبِيرِ.",
    "latin": "Allāhumma bārik lī fī waqtī, warzuqnī ḥusnat-tartībi wat-tadbīr.",
    "explanationEs": "«¡Oh Dios! Bendice mi tiempo y concédeme buena organización y gestión».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اصْرِفْ عَنِّي الْعَوَائِقَ وَالْعَقَبَاتِ، وَافْتَحْ لِي مِنْ رَحْمَتِكَ مَا لَا أَحْتَسِبُ.",
    "latin": "Allāhummaṣrif ʿannil-ʿawāʾiqa wal-ʿaqabāt, waftaḥ lī min raḥmatika mā lā aḥtasib.",
    "explanationEs": "«¡Oh Dios! Aparta de mí los obstáculos y las trabas y ábreme de Tu misericordia lo que no espero».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "يَا رَبِّ، لَا تَجْعَلْ ضِيقَ الْأُمُورِ سَبَبًا لِضِيقِ صَدْرِي أَوْ سُوءِ ظَنِّي بِكَ.",
    "latin": "Yā rabb, lā tajʿal ḍīqal-umūri sababan liḍīqi ṣadrī aw sūʾi ẓannī bik.",
    "explanationEs": "«Señor mío, que la dificultad de los asuntos no me estreche el pecho ni me lleve a pensar mal de Ti».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ سَهِّلْ لِي طَرِيقَ كُلِّ خَيْرٍ، وَاجْعَلْ عَاقِبَةَ أَمْرِي إِلَى يُسْرٍ.",
    "latin": "Allāhumma sahhil lī ṭarīqa kulli khayr, wajʿal ʿāqibata amrī ilā yusr.",
    "explanationEs": "«¡Oh Dios! Allana para mí el camino de todo bien y haz que el final de mi asunto sea facilidad».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ رُدَّ عَنِّي كُلَّ هَمٍّ يُعَطِّلُنِي، وَأَعِنِّي عَلَى إِنْجَازِ مَا بَدَأْتُ.",
    "latin": "Allāhumma rudda ʿannī kulla hammin yuʿaṭṭilunī, wa-aʿinnī ʿalā injāzi mā badaʾt.",
    "explanationEs": "«¡Oh Dios! Aparta de mí toda preocupación que me paralice y ayúdame a terminar lo que empecé».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_marry",
  "titleAr": "أريد الزواج وأبحث عن شريك صالح",
  "titleEs": "Quiero casarme y busco una pareja piadosa",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبِّ لَا تَذَرۡنِي فَرۡدٗا وَأَنتَ خَيۡرُ ٱلۡوَٰرِثِينَ ٨٩﴾",
    "latin": "❝Rabbi lā tadharnī fardan wa-anta khayrul-wārithīn.❞",
    "explanationEs": "“¡Señor mío! No me dejes solo [sin hijos]. Tú eres el más noble en cuidar lo que dejo tras de mí”. (21:89) — Traducción de Isa García",
    "note": "الأنبياء ٨٩",
    "noteEs": "Corán 21:89",
    "noCounter": true,
    "noteBefore": "دَعَا زَكَرِيَّا عَلَيْهِ السَّلَامُ رَبَّهُ:",
    "noteBeforeEs": "El Profeta Zacarías invocó a su Señor:",
    "noteBeforeFr": "Le prophète Zacharie (Zakariyya) invoqua son Seigneur :",
    "noteBeforeEn": "The Prophet Zechariah (Zakariyya) called upon his Lord:"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ",
    "latin": "Allāhumma innī asʾaluka khayrahā wakhayra mā jabaltahā ʿalayh, wa-aʿūdhu bika min sharrihā washarri mā jabaltahā ʿalayh",
    "explanationEs": "«¡Oh Dios! Te pido su bien y el bien de la naturaleza con que la creaste, y me refugio en Ti de su mal y del mal de la naturaleza con que la creaste».",
    "note": "أبو داود ٢١٦٠ · حسن",
    "noteEs": "Abu Dawud 2160 · hasan",
    "noteBefore": "عِنْدَ الزَّوَاجِ يَقُولُ الرَّجُلُ، وَتَقُولُ الْمَرْأَةُ مِثْلَهُ لِزَوْجِهَا:",
    "noteBeforeEs": "Al casarse, lo dice el hombre y, de manera análoga, la mujer respecto a su marido:",
    "noCounter": true,
    "noteBeforeFr": "Lors du mariage, l’homme le dit et, de manière analogue, la femme à propos de son mari :",
    "noteBeforeEn": "On marrying, the man says it and, likewise, the woman says it concerning her husband:"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْزُقْنِي زَوْجًا صَالِحًا تَقِيًّا يُعِينُنِي عَلَى دِينِي وَدُنْيَايَ.",
    "latin": "Allāhummarzuqnī zawjan ṣāliḥan taqiyyan yuʿīnunī ʿalā dīnī wadunyāy.",
    "explanationEs": "«¡Oh Dios! Concédeme un cónyuge piadoso y temeroso que me ayude en mi religión y en mi vida».",
    "noCounter": true
   },
   {
    "itemNumber": 4,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ يَسِّرْ لِي الزَّوَاجَ وَأَسْبَابَهُ، وَاصْرِفْ عَنِّي عَوَائِقَهُ.",
    "latin": "Allāhumma yassir liz-zawāja wa-asbābah, waṣrif ʿannī ʿawāʾiqah.",
    "explanationEs": "«¡Oh Dios! Facilítame el matrimonio y sus medios, y aparta de mí sus obstáculos».",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْمَعْ بَيْنِي وَبَيْنَ مَنْ هُوَ خَيْرٌ لِي فِي دِينِي وَدُنْيَايَ وَعَاقِبَةِ أَمْرِي.",
    "latin": "Allāhummajmaʿ baynī wabayna man huwa khayrun lī fī dīnī wadunyāya waʿāqibati amrī.",
    "explanationEs": "«¡Oh Dios! Júntame con quien sea mejor para mi religión, mi vida y el desenlace de mi asunto».",
    "noCounter": true
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اشْرَحْ صَدْرِي لِلْخَيْرِ فِي أَمْرِ الزَّوَاجِ، وَاصْرِفْ قَلْبِي عَمَّا لَا خَيْرَ فِيهِ.",
    "latin": "Allāhummashraḥ ṣadrī lil-khayri fī amriz-zawāj, waṣrif qalbī ʿammā lā khayra fīh.",
    "explanationEs": "«¡Oh Dios! Abre mi pecho al bien en el asunto del matrimonio y aparta mi corazón de lo que no es bueno».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَغْنِنِي بِحَلَالِكَ، وَارْزُقْنِي مَا أَقُومُ بِهِ عَلَى بَيْتٍ كَرِيمٍ.",
    "latin": "Allāhumma aghninī biḥalālik, warzuqnī mā aqūmu bihi ʿalā baytin karīm.",
    "explanationEs": "«¡Oh Dios! Enriquéceme con lo lícito y concédeme medios para sostener un hogar digno».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ احْفَظْ عَفَافِي حَتَّى يَأْتِيَ الْحَلَالُ، وَاصْرِفْ عَنِّي الْفِتَنَ الظَّاهِرَةَ وَالْخَفِيَّةَ.",
    "latin": "Allāhummaḥfaẓ ʿafāfī ḥattā yaʾtiyal-ḥalāl, waṣrif ʿannil-fitanaẓ-ẓāhirata wal-khafiyyat.",
    "explanationEs": "«¡Oh Dios! Guarda mi castidad hasta que llegue lo lícito y aparta de mí las tentaciones, visibles y ocultas».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ أَصْلِحْ لِي مَنْ أَتَزَوَّجُهُ، وَأَلِّفْ بَيْنَنَا بِالْمَوَدَّةِ وَالرَّحْمَةِ وَالسَّتْرِ.",
    "latin": "Allāhumma aṣliḥ lī man atazawwajuh, wa-allif baynanā bil-mawaddati war-raḥmati was-satr.",
    "explanationEs": "«¡Oh Dios! Mejora a quien me case y une nuestros corazones con afecto, misericordia y recato».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ بَارِكْ لِي فِي هَذَا الْأَمْرِ، وَاجْعَلْ بَيْتِي بَيْتَ سَكِينَةٍ وَذِكْرٍ وَطَاعَةٍ.",
    "latin": "Allāhumma bārik lī fī hādhal-amr, wajʿal baytī bayta sakīnatin wadhikrin waṭāʿat.",
    "explanationEs": "«¡Oh Dios! Bendice este asunto y haz de mi casa un hogar de serenidad, recuerdo de Dios y obediencia».",
    "noCounter": true
   }
  ]
 },
 {
  "id": "ah_miss_deceased",
  "titleAr": "أشتاق إلى شخص متوفى",
  "titleEs": "Echo de menos a un fallecido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "itemNumber": 1,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبَّنَا ٱغۡفِرۡ لَنَا وَلِإِخۡوَٰنِنَا ٱلَّذِينَ سَبَقُونَا بِٱلۡإِيمَٰنِ وَلَا تَجۡعَلۡ فِي قُلُوبِنَا غِلّٗا لِّلَّذِينَ ءَامَنُواْ رَبَّنَآ إِنَّكَ رَءُوفٞ رَّحِيمٌ ١٠﴾",
    "latin": "❝Rabbanaghfir lanā waliʾikhwāninā alladhīna sabaqūnā bil-īmāni walā tajʿal fī qulūbinā ghillan lilladhīna āmanū rabbanā innaka raʾūfun raḥīm.❞",
    "explanationEs": "“¡Oh Señor nuestro! Perdónanos, a nosotros y a nuestros hermanos que nos han precedido en la fe. No infundas en nuestros corazones rencor hacia los creyentes. ¡Señor nuestro!, Tú eres Compasivo, Misericordioso”. (59:10) — Traducción de Isa García",
    "note": "الحشر ١٠",
    "noteEs": "Corán 59:10",
    "noCounter": true,
    "noteBefore": "يَقُولُ الَّذِينَ جَاءُوا مِنْ بَعْدِهِمْ:",
    "noteBeforeEs": "Quienes vienen después de ellos imploran:",
    "noteBeforeFr": "Ceux qui viennent après eux implorent :",
    "noteBeforeEn": "Those who come after them plead:"
   },
   {
    "itemNumber": 2,
    "subtitleAr": "مِنَ الْقُرْآنِ الْكَرِيمِ",
    "subtitleEs": "Del Corán",
    "text": "﴿رَبَّنَا ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِلۡمُؤۡمِنِينَ يَوۡمَ يَقُومُ ٱلۡحِسَابُ ٤١﴾",
    "latin": "❝Rabbanaghfir lī waliwālidayya walilmuʾminīna yawma yaqūmul-ḥisāb.❞",
    "explanationEs": "¡Señor nuestro! Perdóname, así como a mis padres y a todos los creyentes el Día que se celebre el Juicio [Final]”. (14:41) — Traducción de Isa García",
    "note": "إبراهيم ٤١",
    "noteEs": "Corán 14:41",
    "noCounter": true,
    "explanationEn": "\"Our Lord! Forgive me and my parents, and (all) the believers on the Day when the reckoning will be established.\" (14:41) — Translation by Hilali-Khan",
    "explanationFr": "Veuille, Seigneur, me pardonner, ainsi qu’à mes père et mère et aux croyants, le Jour du jugement dernier. (14:41) — Traduction de Rashid Maash"
   },
   {
    "itemNumber": 3,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اغْفِرْ لِأَبِي سَلَمَةَ، وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ، وَاخْلُفْهُ فِي عَقِبِهِ فِي الْغَابِرِينَ، وَاغْفِرْ لَنَا وَلَهُ يَا رَبَّ الْعَالَمِينَ، وَافْسَحْ لَهُ فِي قَبْرِهِ، وَنَوِّرْ لَهُ فِيهِ",
    "latin": "Allāhummaghfir li-abī salamat, warfaʿ darajatahu fil-mahdiyyīn, wakhlufhu fī ʿaqibihi fil-ghābirīn, waghfir lanā walahu yā rabbal-ʿālamīn, wafsaḥ lahu fī qabrih, wanawwir lahu fīh",
    "explanationEs": "«¡Oh Dios! Perdona a Abu Salama, eleva su rango entre los guiados, sé el sucesor de su descendencia entre los que quedan, perdónanos a nosotros y a él, ¡Señor de los mundos!, ensánchale su tumba e ilumínasela».",
    "note": "مسلم ٩٢٠ · أبو داود ٣١١٨",
    "noteEs": "Muslim 920 · Abu Dawud 3118",
    "noteBefore": "قَالَهُ النَّبِيُّ ﷺ عِنْدَ وَفَاةِ أَبِي سَلَمَةَ، وَيُقَالُ لِمَنْ نُحِبُّ بِذِكْرِ اسْمِهِ:",
    "noteBeforeEs": "Lo dijo el Profeta ﷺ ante la muerte de Abu Salama; se dice por quien amamos, nombrándolo:",
    "noCounter": true,
    "noteBeforeFr": "Le Prophète ﷺ l’a dit à la mort d’Abou Salama ; on le dit pour celui que l’on aime, en le nommant :",
    "noteBeforeEn": "The Prophet ﷺ said this at the death of Abu Salama; it is said for a loved one, mentioning their name:"
   },
   {
    "itemNumber": 4,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ",
    "latin": "Allāhummaghfir lahu warḥamh, waʿāfihi waʿfu ʿanh, wa-akrim nuzulah, wawassiʿ mudkhalah",
    "explanationEs": "«¡Oh Dios! Perdónalo y ten misericordia de él, dale bienestar y discúlpalo, honra su alojamiento y ensancha su entrada».",
    "note": "مسلم ٩٦٣ · النسائي ١٩٨٣",
    "noteEs": "Muslim 963 · Nasai 1983",
    "noCounter": true
   },
   {
    "itemNumber": 5,
    "subtitleAr": "مِنَ السُّنَّةِ النَّبَوِيَّةِ",
    "subtitleEs": "De la Sunna del Profeta ﷺ",
    "text": "اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا",
    "latin": "Allāhummaghfir liḥayyinā wamayyitinā, washāhidinā waghāʾibinā, waṣaghīrinā wakabīrinā, wadhakarinā wa-unthānā",
    "explanationEs": "«¡Oh Dios! Perdona a nuestros vivos y a nuestros difuntos, a los presentes y a los ausentes, a nuestros pequeños y a nuestros mayores, a nuestros hombres y a nuestras mujeres».",
    "note": "أبو داود ٣٢٠١ · صحيح",
    "noteEs": "Abu Dawud 3201 · auténtico",
    "noteBefore": "مِنْ دُعَاءِ صَلَاةِ الْجِنَازَةِ:",
    "noteBeforeEs": "De la súplica de la oración fúnebre:",
    "noCounter": true,
    "noteBeforeFr": "Tiré de l’invocation de la prière funéraire :",
    "noteBeforeEn": "From the supplication of the funeral prayer:"
   },
   {
    "itemNumber": 6,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ ارْحَمْ فَقِيدِي رَحْمَةً وَاسِعَةً، وَاجْعَلْ قَبْرَهُ رَوْضَةً مِنْ رِيَاضِ الْجَنَّةِ.",
    "latin": "Allāhummarḥam faqīdī raḥmatan wāsiʿatā, wajʿal qabrahu rawḍatan min riyāḍil-jannat.",
    "explanationEs": "«¡Oh Dios! Ten una amplia misericordia de mi ser querido fallecido y haz de su tumba un jardín del Paraíso».",
    "noCounter": true
   },
   {
    "itemNumber": 7,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ لَقِّنْهُ حُجَّتَهُ، وَثَبِّتْهُ عِنْدَ السُّؤَالِ، وَآنِسْ وَحْشَتَهُ.",
    "latin": "Allāhumma laqqinhu ḥujjatah, wathabbithu ʿindas-suʾāl, wānis waḥshatah.",
    "explanationEs": "«¡Oh Dios! Inspírale su respuesta, afírmalo en el interrogatorio y consuela su soledad».",
    "noCounter": true
   },
   {
    "itemNumber": 8,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْمَعْنِي بِهِ فِي جَنَّتِكَ فِي مَقْعَدِ صِدْقٍ، وَاجْعَلْ فِرَاقَنَا مُؤَقَّتًا.",
    "latin": "Allāhummajmaʿnī bihi fī jannatika fī maqʿadi ṣidq, wajʿal firāqanā muʾaqqatā.",
    "explanationEs": "«¡Oh Dios! Reúneme con él en Tu Paraíso en un lugar de honor y haz que nuestra separación sea temporal».",
    "noCounter": true
   },
   {
    "itemNumber": 9,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ لِي فِي صَبْرِي عَلَى فَقْدِهِ أَجْرًا، وَارْزُقْنِي سَكِينَةً تُهَدِّئُ قَلْبِي.",
    "latin": "Allāhummajʿal lī fī ṣabrī ʿalā faqdihi ajrā, warzuqnī sakīnatan tuhaddiʾu qalbī.",
    "explanationEs": "«¡Oh Dios! Dame recompensa por mi paciencia ante su pérdida y concédeme una serenidad que calme mi corazón».",
    "noCounter": true
   },
   {
    "itemNumber": 10,
    "subtitleAr": "دُعَاءٌ عَامٌّ",
    "subtitleEs": "Súplica general",
    "text": "اللَّهُمَّ اجْعَلْ مَا أَعْمَلُهُ مِنْ صَدَقَةٍ وَدُعَاءٍ وَذِكْرٍ نُورًا فِي قَبْرِهِ وَرِفْعَةً لَهُ.",
    "latin": "Allāhummajʿal mā aʿmaluhu min ṣadaqatin waduʿāʾin wadhikrin nūran fī qabrihi warifʿatan lah.",
    "explanationEs": "«¡Oh Dios! Haz que mis limosnas, súplicas y recuerdos de Ti sean luz en su tumba y elevación para él».",
    "noCounter": true
   }
  ]
 }
];

(function (global) {
  const groups = ahwalData;
  const sectionModule = {
    id: 'ahwal',
    subtitles: {"ah_sick": ["شفاء وعافية ورقية", "Curación, ruqya y alivio"], "ah_insomnia": ["أذكار النوم وطمأنينة", "Adhkar del sueño y calma"], "ah_waswas": ["استعاذة من الشيطان", "Refugio contra Shaitán"], "ah_fear_illness": ["عافية وحفظ وتوكل", "Salud, protección y confianza"], "ah_evil_eye": ["رقية وحصن وحماية", "Ruqya, escudo y protección"], "ah_sad": ["سلوان وزوال الحزن", "Consuelo y fin de la tristeza"], "ah_worried": ["شرح الصدر وكشف الهم", "Pecho ensanchado, fin del agobio"], "ah_anxious_afraid": ["أمان وسكينة وتوكل", "Seguridad, sosiego, confianza"], "ah_lonely": ["أنس بالله ومعيته", "Compañía de Allah"], "ah_frustrated": ["رجاء وعدم اليأس", "Esperanza, sin desesperar"], "ah_patience": ["صبر وثبات", "Paciencia y firmeza"], "ah_seek_rizq": ["رزق حلال وغنى", "Sustento lícito y suficiencia"], "ah_job": ["توفيق وفتح الأبواب", "Éxito y puertas abiertas"], "ah_lose_job": ["توكل وحفظ الرزق", "Confianza y sustento seguro"], "ah_business": ["بركة وتيسير وحلال", "Bendición y negocio lícito"], "ah_barakah_money": ["بركة وكفاية", "Bendición y suficiencia"], "ah_debt": ["قضاء الدَّين وسداده", "Saldar la deuda"], "ah_house": ["سكن واسع وجار صالح", "Casa amplia, buen vecindario"], "ah_new_country": ["توفيق وخير وأمان", "Éxito, bien y seguridad"], "ah_blessed_home": ["بركة وحفظ وسكينة", "Bendición, protección, paz"], "ah_righteous_offspring": ["ذرية طيبة قرة عين", "Hijos piadosos, alegría"], "ah_guide_children": ["هداية وصلاح وحفظ", "Guía, rectitud, protección"], "ah_marriage": ["مودة ورحمة وإصلاح", "Cariño, compasión, reconciliar"], "ah_family_problems": ["جمع القلوب وإصلاح", "Unir corazones y arreglar"], "ah_tawba": ["استغفار ومغفرة", "Perdón y arrepentimiento"], "ah_prayer_steadfast": ["خشوع وحضور القلب", "Recogimiento y presencia"], "ah_guidance": ["صراط مستقيم وثبات", "Camino recto y firmeza"], "ah_strong_iman": ["يقين وحسن ظن", "Certeza y buena opinión"], "ah_good_ending": ["خاتمة حسنة ونجاة القبر", "Buen final y salvación de la tumba"], "ah_memorize_quran": ["حفظ وفهم وتثبيت", "Memoria, comprensión, retención"], "ah_gratitude": ["شكر وحمد ونعمة", "Gratitud y alabanza"], "ah_oppressed": ["نصرة وكفاية الظالم", "Auxilio y defensa del opresor"], "ah_hard_trial": ["صبر وفرج وثبات", "Paciencia, alivio, firmeza"], "ah_no_solution": ["مخرج وتفويض", "Salida y encomienda"], "ah_need_fulfilled": ["قضاء وتيسير", "Cumplir y facilitar"], "ah_awaiting_news": ["سكينة وخير الخبر", "Calma y buena noticia"], "ah_relief": ["فرج وتنفيس كرب", "Alivio y fin del apuro"], "ah_protect_people": ["حفظ من الكيد والشر", "Protección de intrigas y mal"], "ah_exam": ["تثبيت وتيسير وفهم", "Retención y facilidad"], "ah_success": ["توفيق وفهم وحفظ", "Éxito, comprensión, memoria"], "ah_right_decision": ["استخارة وهداية", "Istijara y guía"], "ah_project": ["توفيق وبركة وفتح", "Éxito, bendición, apertura"], "ah_travel": ["أدعية السفر والحفظ", "Súplicas de viaje y protección"], "ah_ease_affairs": ["تيسير وتذليل الصعاب", "Facilidad y obstáculos allanados"], "ah_marry": ["زوج صالح وعفة", "Pareja piadosa y castidad"], "ah_miss_deceased": ["رحمة ومغفرة وصبر", "Misericordia, perdón, paciencia"]},
    folders: [{"id": "ahcat_health", "titleAr": "الصحة والشفاء", "titleEs": "Salud", "children": ["ah_sick", "ah_insomnia", "ah_waswas", "ah_fear_illness", "ah_evil_eye"], "subtitleAr": "المرض · الأرق · الوسواس · العين", "subtitleEs": "Enfermedad, insomnio, mal de ojo"}, {"id": "ahcat_emotional", "titleAr": "الحالة النفسية", "titleEs": "Estado emocional", "children": ["ah_sad", "ah_worried", "ah_anxious_afraid", "ah_lonely", "ah_frustrated", "ah_patience"], "subtitleAr": "الحزن · الهم · القلق · الوحدة", "subtitleEs": "Tristeza, ansiedad, soledad"}, {"id": "ahcat_rizq", "titleAr": "الرزق والمال والعمل", "titleEs": "Sustento y trabajo", "children": ["ah_seek_rizq", "ah_job", "ah_lose_job", "ah_business", "ah_barakah_money", "ah_debt"], "subtitleAr": "الدَّين · التجارة · البركة", "subtitleEs": "Deudas, negocio, bendición"}, {"id": "ahcat_home", "titleAr": "السكن والاستقرار", "titleEs": "Vivienda y estabilidad", "children": ["ah_house", "ah_new_country", "ah_blessed_home"], "subtitleAr": "الغربة · بركة البيت", "subtitleEs": "País nuevo y hogar bendecido"}, {"id": "ahcat_family", "titleAr": "الأسرة والأبناء", "titleEs": "Familia", "children": ["ah_righteous_offspring", "ah_guide_children", "ah_marriage", "ah_family_problems"], "subtitleAr": "الذرية · الأبناء · الزوج", "subtitleEs": "Hijos, pareja, familia"}, {"id": "ahcat_faith", "titleAr": "الدين والإيمان", "titleEs": "Fe y espiritualidad", "children": ["ah_tawba", "ah_prayer_steadfast", "ah_guidance", "ah_strong_iman", "ah_good_ending", "ah_memorize_quran", "ah_gratitude"], "subtitleAr": "التوبة · الصلاة · الهداية · الخاتمة", "subtitleEs": "Arrepentimiento, oración, guía"}, {"id": "ahcat_trials", "titleAr": "المشاكل والابتلاءات", "titleEs": "Problemas y dificultades", "children": ["ah_oppressed", "ah_hard_trial", "ah_no_solution", "ah_need_fulfilled", "ah_awaiting_news", "ah_relief", "ah_protect_people"], "subtitleAr": "الظلم · الكرب · الفرج · الحماية", "subtitleEs": "Injusticia, prueba, alivio"}, {"id": "ahcat_study", "titleAr": "الدراسة والمستقبل", "titleEs": "Estudios y futuro", "children": ["ah_exam", "ah_success", "ah_right_decision", "ah_project", "ah_travel", "ah_ease_affairs"], "subtitleAr": "الامتحان · النجاح · القرار · السفر", "subtitleEs": "Examen, éxito, decisiones, viaje"}, {"id": "ahcat_other", "titleAr": "الزواج وحالات أخرى", "titleEs": "Matrimonio y otras situaciones", "children": ["ah_marry", "ah_miss_deceased"], "subtitleAr": "الزواج · فقد الأحبة", "subtitleEs": "Boda y duelo"}],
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
