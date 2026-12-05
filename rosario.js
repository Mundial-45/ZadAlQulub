// rosario — secciones de virtudes del dhikr y el perdón (antes en azkar.js). Se abren desde la pantalla del rosario.
const rosarioData = [
      {
            "id": "fadl_salah_ala_nabi",
            "titleAr": "فَضْلُ الصَّلاَةِ عَلَى النَّبِيِّ ﷺ",
            "titleEs": "Virtud de pedir bendiciones por el Profeta",
            "items": [
                  {
                        "itemNumber": 1,
                        "tasbeehLinks": ["t7"],
                        "text": "قَالَ النَّبِيُّ ﷺ: \n«مَنْ صَلَّى عَلَيَّ صَلاَةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْراً.»",
                        "latin": "El Profeta ﷺ dijo:\nMan ṣallā ʿalayya ṣalātan ṣallā Allāhu ʿalayhi bihā ʿashrā.",
                        "latinFr": "Le Prophète ﷺ a dit :\nMan ṣallā ʿalayya ṣalātan ṣallā Allāhu ʿalayhi bihā ʿashrā.",
                        "latinEn": "The Prophet ﷺ said:\nMan ṣallā ʿalayya ṣalātan ṣallā Allāhu ʿalayhi bihā ʿashrā.",
                        "explanationEs": "Dijo el Profeta (paz y bendiciones sean con él):\nQuien pida para mí una bendición, Allah lo bendecirá diez veces por ella.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%201.opus"
                        ]
                  },
                  {
                    "itemNumber": 2,
                    "tasbeehLinks": ["t7"],
                    "text": "وَقَالَ ﷺ: \n«لاَ تَجْعَلُوا قَبْرِي عِيداً وَصَلُّوا عَلَيَّ؛ فَإِنَّ صَلاَتَكُمْ تَبْلُغُنِي حَيْثُ كُنْتُمْ».",
                    "latin": "Y dijo ﷺ:\nLā tajʿalū qabrī ʿīdā, wa ṣallū ʿalayya; fa-inna ṣalātakum tablughunī ḥaythu kuntum.",
                    "latinFr": "Et il ﷺ a dit :\nLā tajʿalū qabrī ʿīdā, wa ṣallū ʿalayya; fa-inna ṣalātakum tablughunī ḥaythu kuntum.",
                    "latinEn": "And he ﷺ said:\nLā tajʿalū qabrī ʿīdā, wa ṣallū ʿalayya; fa-inna ṣalātakum tablughunī ḥaythu kuntum.",
                    "explanationEs": "Y dijo:\nNo hagáis de mi tumba un lugar de festividad recurrente, y pedid bendiciones por mí; pues vuestra oración me llega dondequiera que estéis.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%202.opus"
                    ]
                  },
                  {
                    "itemNumber": 3,
                    "tasbeehLinks": ["t7"],
                    "text": "وَقَالَ ﷺ: \n«الْبَخِيلُ مَنْ ذُكِرْتُ عِنْدَهُ فَلَمْ يُصَلِّ عَلَيَّ».",
                    "latin": "Y dijo ﷺ:\nAl-bakhīlu man dhukirtu ʿindahu falam yuṣalli ʿalayy.",
                    "latinFr": "Et il ﷺ a dit :\nAl-bakhīlu man dhukirtu ʿindahu falam yuṣalli ʿalayy.",
                    "latinEn": "And he ﷺ said:\nAl-bakhīlu man dhukirtu ʿindahu falam yuṣalli ʿalayy.",
                    "explanationEs": "Y dijo:\nEl tacaño es aquel ante quien soy mencionado y no pide bendiciones por mí.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%203.opus"
                    ]
                  },
                  {
                    "itemNumber": 4,
                    "tasbeehLinks": ["t7"],
                    "text": "وَقَالَ ﷺ: \n«إِنَّ لِلَّهِ مَلاَئِكَةً سَيَّاحِينَ فِي الأَرْضِ يُبَلِّغُونِي مِنْ أُمَّتِي السَّلاَمَ».",
                    "latin": "Y dijo ﷺ:\nInna lillāhi malāʾikatan sayyāḥīna fil-arḍi yuballighūnī min ummatī as-salām.",
                    "latinFr": "Et il ﷺ a dit :\nInna lillāhi malāʾikatan sayyāḥīna fil-arḍi yuballighūnī min ummatī as-salām.",
                    "latinEn": "And he ﷺ said:\nInna lillāhi malāʾikatan sayyāḥīna fil-arḍi yuballighūnī min ummatī as-salām.",
                    "explanationEs": "Y dijo:\nAllah tiene ángeles que recorren la tierra para hacerme llegar el saludo de paz de mi comunidad.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%204.opus"
                    ]
                  },
                  {
                    "itemNumber": 5,
                    "tasbeehLinks": ["t7"],
                    "text": "وَقَالَ ﷺ: \n«مَا مِنْ أَحَدٍ يُسَلِّمُ عَلَيَّ إِلاَّ رَدَّ اللَّهُ عَلَيَّ رُوحِيَ حَتَّى أَرُدَّ عَلَيْهِ السَّلاَمَ».",
                    "latin": "Y dijo ﷺ:\nMā min aḥadin yusallimu ʿalayya illā radda Allāhu ʿalayya rūḥī ḥattā arudda ʿalayhi as-salām.",
                    "latinFr": "Et il ﷺ a dit :\nMā min aḥadin yusallimu ʿalayya illā radda Allāhu ʿalayya rūḥī ḥattā arudda ʿalayhi as-salām.",
                    "latinEn": "And he ﷺ said:\nMā min aḥadin yusallimu ʿalayya illā radda Allāhu ʿalayya rūḥī ḥattā arudda ʿalayhi as-salām.",
                    "explanationEs": "Y dijo:\nNo hay nadie que me salude con la paz sin que Allah me devuelva el alma para que yo le devuelva el saludo.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%205.opus"
                    ]
                  }
            ]
      },
      {
            "id": "istighfar_tawbah",
            "titleAr": "الاسْتِغْفَارُ وَالتَّوْبَةُ",
            "titleEs": "El pedido de perdón (Istighfar) y el arrepentimiento (Tawbah)",
            "items": [
                  {
                        "itemNumber": 6,
                        "tasbeehLinks": ["t5"],
                        "text": "قَالَ رَسُولُ اللَّهِ ﷺ: \n«وَاللَّهِ إِنِّي لأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً.»",
                        "latin": "El Mensajero de Allah ﷺ dijo:\nWallāhi innī la-astaghfiru Allāha wa atūbu ilayhi fil-yawmi akthara min sabʿīna marrah.",
                        "latinFr": "Le Messager d'Allah ﷺ a dit :\nWallāhi innī la-astaghfiru Allāha wa atūbu ilayhi fil-yawmi akthara min sabʿīna marrah.",
                        "latinEn": "The Messenger of Allah ﷺ said:\nWallāhi innī la-astaghfiru Allāha wa atūbu ilayhi fil-yawmi akthara min sabʿīna marrah.",
                        "explanationEs": "Dijo el Mensajero de Allah (paz y bendiciones sean con él):\n¡Por Allah! Pido perdón a Allah y me arrepiento ante Él en el día más de setenta veces.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%206.opus"
                        ]
                  },
                  {
                        "itemNumber": 7,
                        "tasbeehLinks": ["t5"],
                        "text": "وَقَالَ ﷺ: \n«يَا أَيُّهَا النَّاسُ تُوبُوا إِلَى اللَّهِ فَإِنِّي أَتُوبُ فِي الْيَوْمِ إِلَيْهِ مِائَةَ مَرَّةٍ.»",
                        "latin": "Y dijo ﷺ:\nYā ayyuhā an-nāsu tūbū ilā Allāhi fa-innī atūbu fil-yawmi ilayhi miʾata marrah.",
                        "latinFr": "Et il ﷺ a dit :\nYā ayyuhā an-nāsu tūbū ilā Allāhi fa-innī atūbu fil-yawmi ilayhi miʾata marrah.",
                        "latinEn": "And he ﷺ said:\nYā ayyuhā an-nāsu tūbū ilā Allāhi fa-innī atūbu fil-yawmi ilayhi miʾata marrah.",
                        "explanationEs": "Y dijo:\n¡Oh gente! Arrepentíos ante Allah, pues yo me arrepiento ante Él cien veces al día.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%207.opus"
                        ]
                  },
                  {
                    "itemNumber": 8,
                    "tasbeehLinks": ["t15"],
                    "text": "وَقَالَ ﷺ: \n«مَنْ قَالَ: أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ القَيُّومُ وَأَتُوبُ إِلَيْهِ، غَفَرَ اللَّهُ لَهُ وَإِنْ كَانَ فَرَّ مِنَ الزَّحْفِ.»",
                    "latin": "Y dijo ﷺ:\nMan qāla astaghfiru Allāha al-ʿaẓīma alladhī lā ilāha illā huwa al-ḥayyu al-qayyūmu wa atūbu ilayh, ghafara Allāhu lahu wa in kāna farra minaz-zaḥf.",
                    "latinFr": "Et il ﷺ a dit :\nMan qāla astaghfiru Allāha al-ʿaẓīma alladhī lā ilāha illā huwa al-ḥayyu al-qayyūmu wa atūbu ilayh, ghafara Allāhu lahu wa in kāna farra minaz-zaḥf.",
                    "latinEn": "And he ﷺ said:\nMan qāla astaghfiru Allāha al-ʿaẓīma alladhī lā ilāha illā huwa al-ḥayyu al-qayyūmu wa atūbu ilayh, ghafara Allāhu lahu wa in kāna farra minaz-zaḥf.",
                    "explanationEs": "Y dijo:\nQuien diga 'Pido perdón a Allah el Grandioso, no hay más divinidad excepto Él, el Viviente, el Sustentador de todo, y me arrepiento ante Él', Allah lo perdonará aunque haya huido del combate.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%208.opus"
                    ]
                  },
                  {
                        "itemNumber": 9,
                        "text": "وَقَالَ ﷺ: \n«أَقْرَبُ مَا يَكُونُ الرَّبُّ مِنَ الْعَبْدِ فِي جَوْفِ اللَّيْلِ الآخِرِ، فَإِنِ اسْتَطَعْتَ أَنْ تَكُونَ مِمَّنْ يَذْكُرُ اللَّهَ فِي تِلْكَ السَّاعَةِ فَكُنْ.»",
                        "latin": "Y dijo ﷺ:\nAqrabu mā yakūnu ar-rabbu minal-ʿabdi fī jawfi al-layli al-ākhir, fa-inis-taṭaʿta an takūna mimman yadhkuru Allāha fī tilka as-sāʿati fa-kun.",
                        "latinFr": "Et il ﷺ a dit :\nAqrabu mā yakūnu ar-rabbu minal-ʿabdi fī jawfi al-layli al-ākhir, fa-inis-taṭaʿta an takūna mimman yadhkuru Allāha fī tilka as-sāʿati fa-kun.",
                        "latinEn": "And he ﷺ said:\nAqrabu mā yakūnu ar-rabbu minal-ʿabdi fī jawfi al-layli al-ākhir, fa-inis-taṭaʿta an takūna mimman yadhkuru Allāha fī tilka as-sāʿati fa-kun.",
                        "explanationEs": "Y dijo:\nLo más cerca que está el Señor de Su siervo es en lo profundo de la última parte de la noche. Si puedes ser de los que recuerdan a Allah en esa hora, sélo.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%209.opus"
                        ]
                  },
                  {
                        "itemNumber": 10,
                        "text": "وَقَالَ ﷺ: \n«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ.»",
                        "latin": "Y dijo ﷺ:\nAqrabu mā yakūnu al-ʿabdu min rabbihi wa huwa sājidun fa-akthirū ad-duʿāʾ.",
                        "latinFr": "Et il ﷺ a dit :\nAqrabu mā yakūnu al-ʿabdu min rabbihi wa huwa sājidun fa-akthirū ad-duʿāʾ.",
                        "latinEn": "And he ﷺ said:\nAqrabu mā yakūnu al-ʿabdu min rabbihi wa huwa sājidun fa-akthirū ad-duʿāʾ.",
                        "explanationEs": "Y dijo:\nLo más cerca que está el siervo de su Señor es cuando está prosternado; por tanto, abundad en las súplicas.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2010.opus"
                        ]
                  },
                  {
                        "itemNumber": 11,
                        "tasbeehLinks": ["t5"],
                        "text": "وَقَالَ ﷺ: \n«إِنَّهُ لَيُغَانُ عَلَى قَلْبِي وَإِنِّي لأَسْتَغْفِرُ اللَّهَ فِي الْيَوْمِ مِائَةَ مَرَّةٍ.»",
                        "latin": "Y dijo ﷺ:\nInnahu la-yughānu ʿalā qalbī wa innī la-astaghfiru Allāha fil-yawmi miʾata marrah.",
                        "latinFr": "Et il ﷺ a dit :\nInnahu la-yughānu ʿalā qalbī wa innī la-astaghfiru Allāha fil-yawmi miʾata marrah.",
                        "latinEn": "And he ﷺ said:\nInnahu la-yughānu ʿalā qalbī wa innī la-astaghfiru Allāha fil-yawmi miʾata marrah.",
                        "explanationEs": "Y dijo:\nCiertamente ocurre que mi corazón se distrae levemente y pido perdón a Allah cien veces al día.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2011.opus"
                        ]
                  }
            ]
      },
      {
            "id": "fadl_tasbih_tahlil",
            "titleAr": "فَضْلُ التَّسْبِيحِ وَالتَّحْمِيدِ، وَالتَّهْلِيلِ، وَالتَّكْبِيرِ",
            "titleEs": "Las virtudes del Tasbih, Tahmid, Tahlil y Takbir",
            "items": [
                  {
                    "itemNumber": 12,
                    "tasbeehLinks": ["t16"],
                    "text": "قَالَ ﷺ: \n«مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ وَلَوْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ.»",
                    "latin": "Dijo ﷺ:\nMan qāla Subḥānallāhi wa bi-ḥamdihi fī yawmin miʾata marrah ḥuṭṭat khaṭāyāhu wa law kānat mithla zabadi al-baḥr.",
                    "latinFr": "Il ﷺ a dit :\nMan qāla Subḥānallāhi wa bi-ḥamdihi fī yawmin miʾata marrah ḥuṭṭat khaṭāyāhu wa law kānat mithla zabadi al-baḥr.",
                    "latinEn": "He ﷺ said:\nMan qāla Subḥānallāhi wa bi-ḥamdihi fī yawmin miʾata marrah ḥuṭṭat khaṭāyāhu wa law kānat mithla zabadi al-baḥr.",
                    "explanationEs": "Dijo el Profeta (paz y bendiciones sean con él):\nQuien diga 'Glorificado sea Allah y alabado sea' cien veces al día, sus pecados serán borrados aunque sean como la espuma del mar.",
                    "count": 100,
                    "maxCount": 100,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2012.opus"
                    ]
                  },
                  {
                    "itemNumber": 13,
                    "tasbeehLinks": ["t11"],
                    "text": "وَقَالَ ﷺ: \n«مَنْ قَالَ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، عَشْرَ مِرَارٍ، كَانَ كَمَنْ أَعْتَقَ أَرْبَعَةَ أَنْفُسٍ مِنْ وَلَدِ إِسْمَاعِيلَ.»",
                    "latin": "Y dijo ﷺ:\nMan qāla Lā ilāha illā Allāhu waḥdahu lā sharīka lah, lahu al-mulku, wa lahu al-ḥamd, wa huwa ʿalā kulli shayʾin qadīr ʿashra mirār, kāna ka-man aʿtaqa arbaʿata anfusin min waladi Ismāʿīl.",
                    "latinFr": "Et il ﷺ a dit :\nMan qāla Lā ilāha illā Allāhu waḥdahu lā sharīka lah, lahu al-mulku, wa lahu al-ḥamd, wa huwa ʿalā kulli shayʾin qadīr ʿashra mirār, kāna ka-man aʿtaqa arbaʿata anfusin min waladi Ismāʿīl.",
                    "latinEn": "And he ﷺ said:\nMan qāla Lā ilāha illā Allāhu waḥdahu lā sharīka lah, lahu al-mulku, wa lahu al-ḥamd, wa huwa ʿalā kulli shayʾin qadīr ʿashra mirār, kāna ka-man aʿtaqa arbaʿata anfusin min waladi Ismāʿīl.",
                    "explanationEs": "Y dijo (la paz y las bendiciones de Allah sean con él):\n«Quien diga diez veces: “No hay divinidad digna de adoración excepto Allah, Único, sin asociado; Suyo es el dominio y Suya es la alabanza, y Él tiene poder sobre todas las cosas”, será como quien haya liberado a cuatro personas de los descendientes de Ismail».",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2013.opus"
                    ]
                  },
                  {
                    "itemNumber": 14,
                    "tasbeehLinks": ["t8"],
                    "text": "وَقَالَ ﷺ: \n«كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.»",
                    "latin": "Y dijo ﷺ:\nKalimatāni khafīfatāni ʿalal-lisān, thaqīlatāni fil-mīzān, ḥabībatāni ilar-raḥmān: Subḥānallāhi wa bi-ḥamdih, Subḥānallāhi al-ʿaẓīm.",
                    "latinFr": "Et il ﷺ a dit :\nKalimatāni khafīfatāni ʿalal-lisān, thaqīlatāni fil-mīzān, ḥabībatāni ilar-raḥmān: Subḥānallāhi wa bi-ḥamdih, Subḥānallāhi al-ʿaẓīm.",
                    "latinEn": "And he ﷺ said:\nKalimatāni khafīfatāni ʿalal-lisān, thaqīlatāni fil-mīzān, ḥabībatāni ilar-raḥmān: Subḥānallāhi wa bi-ḥamdih, Subḥānallāhi al-ʿaẓīm.",
                    "explanationEs": "Y dijo:\nDos palabras son livianas para la lengua, pesadas en la balanza y amadas por el Misericordioso: 'Subhanallahi wa bihamdih, Subhanallahil-'Azim' (Glorificado sea Allah y alabado sea, Glorificado sea Allah el Grandioso).",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2014.opus"
                    ]
                  },
                  {
                    "itemNumber": 15,
                    "tasbeehLinks": ["t12"],
                    "text": "وَقَالَ ﷺ: \n«لَأَنْ أَقُولَ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكْبَرُ، أَحَبُّ إِلَيَّ مِمَّا طَلَعَتْ عَلَيْهِ الشَّمْسُ.»",
                    "latin": "Y dijo ﷺ:\nLa-an aqūla Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, aḥabbu ilayya mimmā ṭalaʿat ʿalayhi ash-shams.",
                    "latinFr": "Et il ﷺ a dit :\nLa-an aqūla Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, aḥabbu ilayya mimmā ṭalaʿat ʿalayhi ash-shams.",
                    "latinEn": "And he ﷺ said:\nLa-an aqūla Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, aḥabbu ilayya mimmā ṭalaʿat ʿalayhi ash-shams.",
                    "explanationEs": "Y dijo:\nDecir 'Subhanallah, wal-hamdulillah, wa la ilaha illallah, wallahu akbar' me es más querido que todo aquello sobre lo que sale el sol.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2015.opus"
                    ]
                  },
                  {
                    "itemNumber": 16,
                    "tasbeehLinks": ["t1"],
                    "text": "وَقَالَ ﷺ: \n«أَيَعْجِزُ أَحَدُكُمْ أَنْ يَكْسِبَ كُلَّ يَوْمٍ أَلْفَ حَسَنَةٍ؟ يُسَبِّحُ مِائَةَ تَسْبِيحَةٍ، فَيُكْتَبُ لَهُ أَلْفُ حَسَنَةٍ أَوْ يُحَطُّ عَنْهُ أَلْفُ خَطِيئَةٍ.»",
                    "latin": "Y dijo ﷺ:\nA-yaʿjizu aḥadukum an yaksiba kulla yawmin alfa ḥasanah? Yusabbiḥu miʾata tasbīḥah, fa-yuktabu lahu alfu ḥasanatin aw yuḥaṭṭu ʿanhu alfu khaṭīʾah.",
                    "latinFr": "Et il ﷺ a dit :\nA-yaʿjizu aḥadukum an yaksiba kulla yawmin alfa ḥasanah? Yusabbiḥu miʾata tasbīḥah, fa-yuktabu lahu alfu ḥasanatin aw yuḥaṭṭu ʿanhu alfu khaṭīʾah.",
                    "latinEn": "And he ﷺ said:\nA-yaʿjizu aḥadukum an yaksiba kulla yawmin alfa ḥasanah? Yusabbiḥu miʾata tasbīḥah, fa-yuktabu lahu alfu ḥasanatin aw yuḥaṭṭu ʿanhu alfu khaṭīʾah.",
                    "explanationEs": "Y dijo:\n¿Acaso es incapaz alguno de vosotros de ganar mil buenas acciones cada día? Glorifica a Allah (diciendo Subhanallah) cien veces, y se le anotarán mil buenas acciones o se le borrarán mil pecados.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2016.opus"
                    ]
                  },
                  {
                    "itemNumber": 17,
                    "tasbeehLinks": ["t13"],
                    "text": "وَقَالَ ﷺ: «مَنْ قَالَ: سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ، غُرِسَتْ لَهُ نَخْلَةٌ فِي الْجَنَّةِ».",
                    "latin": "Y dijo ﷺ: man qāla: subḥāna Allāhi al-ʿaẓīmi wa-biḥamdih, ghurisat lahu nakhlatun fī al-jannah.",
                    "latinFr": "Et il ﷺ a dit : man qāla: subḥāna Allāhi al-ʿaẓīmi wa-biḥamdih, ghurisat lahu nakhlatun fī al-jannah.",
                    "latinEn": "And he ﷺ said: man qāla: subḥāna Allāhi al-ʿaẓīmi wa-biḥamdih, ghurisat lahu nakhlatun fī al-jannah.",
                    "explanationEs": "Y dijo ﷺ: «Quien diga: “Glorificado sea Allah, el Grandioso, y alabado sea”, recibirá una palmera plantada para él en el Paraíso».",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2017.opus"
                    ]
                  },
                  {
                    "itemNumber": 18,
                    "tasbeehLinks": ["t6"],
                    "text": "وَقَالَ ﷺ: \n«يَا عَبْدَ اللَّهِ بْنَ قَيْسٍ أَلاَ أَدُلُّكَ عَلَى كَنْزٍ مِنْ كُنُوزِ الْجَنَّةِ؟ قُلْ: لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ.»",
                    "latin": "Y dijo ﷺ:\nYā ʿAbdallāhi ibna Qaysin alā adulluka ʿalā kanzin min kunūzi al-jannah? Di: Lā ḥawla wa lā quwwata illā billāh.",
                    "latinFr": "Et il ﷺ a dit :\nYā ʿAbdallāhi ibna Qaysin alā adulluka ʿalā kanzin min kunūzi al-jannah? Dis : Lā ḥawla wa lā quwwata illā billāh.",
                    "latinEn": "And he ﷺ said:\nYā ʿAbdallāhi ibna Qaysin alā adulluka ʿalā kanzin min kunūzi al-jannah? Say: Lā ḥawla wa lā quwwata illā billāh.",
                    "explanationEs": "Y dijo:\n¡Oh Abdullah bin Qais! ¿Acaso no te indicaré un tesoro de los tesoros del Paraíso? Di: 'La hawla wa la quwwata illa billah' (No hay fuerza ni poder sino en Allah).",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2018.opus"
                    ]
                  },
                  {
                    "itemNumber": 19,
                    "tasbeehLinks": ["t12"],
                    "text": "وَقَالَ ﷺ: \n«أَحَبُّ الْكَلاَمِ إِلَى اللَّهِ أَرْبَعٌ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكْبَرُ، لاَ يَضُرُّكَ بِأَيِّهِنَّ بَدَأْتَ.»",
                    "latin": "Y dijo ﷺ:\nAḥabbu al-kalāmi ilā Allāhi arbaʿ: Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, lā yaḍurruka bi-ayyihinna badaʾt.",
                    "latinFr": "Et il ﷺ a dit :\nAḥabbu al-kalāmi ilā Allāhi arbaʿ: Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, lā yaḍurruka bi-ayyihinna badaʾt.",
                    "latinEn": "And he ﷺ said:\nAḥabbu al-kalāmi ilā Allāhi arbaʿ: Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, lā yaḍurruka bi-ayyihinna badaʾt.",
                    "explanationEs": "Y dijo:\nLas palabras más amadas por Allah son cuatro: Subhanallah, Al-hamdulillah, La ilaha illallah y Allahu Akbar; no importa con cuál de ellas comiences.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2019.opus"
                    ]
                  },
                  {
                    "itemNumber": 20,
                    "tasbeehLinks": ["t11"],
                    "text": "جَاءَ أَعْرَابِيٌّ إِلَى رَسُولِ اللَّهِ ﷺ فَقَالَ: عَلِّمْنِي كَلاَماً أَقُولُهُ،\n\n قَالَ ﷺ: «قُلْ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، اللَّهُ أَكْبَرُ كَبِيراً، وَالْحَمْدُ لِلَّهِ كَثِيراً، سُبْحَانَ اللَّهِ رَبِّ الْعَالَمِينَ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ الْعَزِيزِ الْحَكِيمِ».\n\nقَالَ: فَهَؤُلاَءِ لِرَبِّي، فَمَا لِي؟ \n\nقَالَ ﷺ: «قُلْ: اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَارْزُقْنِي».",
                    "latin": "Un beduino vino al Mensajero de Allah ﷺ y dijo: Enséñame unas palabras que pueda decir. Él dijo: Di: Lā ilāha illā Allāhu waḥdahu lā sharīka lah, Allāhu akbaru kabīrā, wal-ḥamdu lillāhi kathīrā, Subḥānallāhi rabbi al-ʿālamīn, lā ḥawla wa lā quwwata illā billāhi al-ʿazīzi al-ḥakīm. Dijo: Estas son para mi Señor, ¿y para mí? Él dijo: Di: Allāhumma ighfir lī, warḥamnī, wahdinī, warzuqnī.",
                    "latinFr": "Un bédouin vint au Messager d'Allah ﷺ et dit : Enseigne-moi des paroles que je puisse dire. Il dit : Dis : Lā ilāha illā Allāhu waḥdahu lā sharīka lah, Allāhu akbaru kabīrā, wal-ḥamdu lillāhi kathīrā, Subḥānallāhi rabbi al-ʿālamīn, lā ḥawla wa lā quwwata illā billāhi al-ʿazīzi al-ḥakīm. Il dit : Ceci est pour mon Seigneur, et pour moi ? Il dit : Dis : Allāhumma ighfir lī, warḥamnī, wahdinī, warzuqnī.",
                    "latinEn": "A Bedouin came to the Messenger of Allah ﷺ and said: Teach me words that I may say. He said: Say: Lā ilāha illā Allāhu waḥdahu lā sharīka lah, Allāhu akbaru kabīrā, wal-ḥamdu lillāhi kathīrā, Subḥānallāhi rabbi al-ʿālamīn, lā ḥawla wa lā quwwata illā billāhi al-ʿazīzi al-ḥakīm. He said: These are for my Lord, and what is for me? He said: Say: Allāhumma ighfir lī, warḥamnī, wahdinī, warzuqnī.",
                    "explanationEs": "Un beduino vino al Mensajero de Allah (paz y bendiciones sean con él) y dijo: Enséñame unas palabras que decir. Dijo: Di 'No hay más divinidad que Allah, Único, sin asociados; Allah es el más Grande en grandeza, alabado sea Allah en abundancia, glorificado sea Allah, Señor de los mundos, no hay fuerza ni poder sino en Allah el Poderoso, el Sabio'. El hombre dijo: Esas son para mi Señor, ¿y para mí? Dijo: Di '¡Oh Allah! Perdóname, ten misericordia de mí, guíame y susténtame'.",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2020.opus"
                    ]
                  },
                  {
                        "itemNumber": 21,
                        "tasbeehLinks": ["t14"],
                        "text": "كَانَ الرَّجُلُ إِذَا أَسْلَمَ عَلَّمَهُ النَّبِيُّ ﷺ الصَّلاَةَ ثُمَّ أَمَرَهُ أَنْ يَدْعُوَ بِهَؤُلاَءِ الْكَلِمَاتِ:\n\nاللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي.",
                        "latin": "Cuando un hombre abrazaba el Islam, el Profeta ﷺ le enseñaba la oración y luego le ordenaba invocar con estas palabras:\n\nAllāhumma ighfir lī, warḥamnī, wahdinī, wa ʿāfinī, warzuqnī.",
                        "latinFr": "Quand un homme embrassait l'islam, le Prophète ﷺ lui enseignait la prière puis lui ordonnait d'invoquer par ces paroles :\n\nAllāhumma ighfir lī, warḥamnī, wahdinī, wa ʿāfinī, warzuqnī.",
                        "latinEn": "When a man embraced Islam, the Prophet ﷺ would teach him the prayer, then order him to supplicate with these words:\n\nAllāhumma ighfir lī, warḥamnī, wahdinī, wa ʿāfinī, warzuqnī.",
                        "explanationEs": "Cuando una persona abrazaba el Islam, el Profeta (paz y bendiciones sean con él) le enseñaba la oración y luego le ordenaba suplicar con estas palabras: '¡Oh Allah!\n\nPerdóname, ten misericordia de mí, guíame, dame salud y susténtame'.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2021.opus"
                        ]
                  },
                  {
                    "itemNumber": 22,
                    "tasbeehLinks": [
                      "t3",
                      "t2"
                    ],
                    "text": "وَقَالَ ﷺ: \n«أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ، وَأَفْضَلُ الدُّعَاءِ الْحَمْدُ لِلَّهِ».",
                    "latin": "Y dijo ﷺ:\nafḍalu adh-dhikri lā ilāha illā Allāh, wa-afḍalu ad-duʿāʾi al-ḥamdu li-llāh.",
                    "latinFr": "Et il ﷺ a dit :\nafḍalu adh-dhikri lā ilāha illā Allāh, wa-afḍalu ad-duʿāʾi al-ḥamdu li-llāh.",
                    "latinEn": "And he ﷺ said:\nafḍalu adh-dhikri lā ilāha illā Allāh, wa-afḍalu ad-duʿāʾi al-ḥamdu li-llāh.",
                    "explanationEs": "Y dijo ﷺ:\n«La mejor forma de recordar a Allah es decir: “No hay divinidad excepto Allah”; y la mejor súplica es decir: “Alabado sea Allah”».",
                    "count": 1,
                    "maxCount": 1,
                    "noCounter": true,
                    "audioUrls": [
                      "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2022.opus"
                    ]
                  },
                  {
                        "itemNumber": 23,
                        "tasbeehLinks": ["t12"],
                        "text": "الْبَاقِيَاتُ الصَّالِحَاتُ:\n\nسُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ.",
                        "latin": "Al-bāqiyātu aṣ-ṣāliḥāt:\n\nSubḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illā Allāh, wallāhu akbar, wa lā ḥawla wa lā quwwata illā billāh.",
                        "explanationEs": "Las obras perdurables y piadosas son:\n\nSubhanallah, Al-hamdulillah, La ilaha illallah, Allahu Akbar, wa La hawla wa la quwwata illa billah.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2023.opus"
                        ]
                  }
            ]
      },
      {
            "id": "kayfa_yusabbih_nabi",
            "titleAr": "كَيْفَ كَانَ النَّبِيُّ يُسَبِّحُ؟",
            "titleEs": "Cómo realizaba el Profeta el conteo de las glorificaciones",
            "items": [
                  {
                        "itemNumber": 24,
                        "text": "عَنْ عَبْدِ اللَّهِ بْنِ عَمْرٍو رَضِيَ اللَّهُ عَنْهُمَا قَالَ: رَأَيْتُ النَّبِيَّ ﷺ يَعْقِدُ التَّسْبِيحَ بِيَمِينِهِ.",
                        "latin": "De ʿAbd Allāh ibn ʿAmr (que Allah esté complacido con ambos), que dijo: Vi al Profeta ﷺ contar el tasbīḥ con su mano derecha.",
                        "latinFr": "D'ʿAbd Allāh ibn ʿAmr (qu'Allah soit satisfait d'eux), qui a dit : J'ai vu le Prophète ﷺ compter le tasbīḥ de sa main droite.",
                        "latinEn": "From ʿAbd Allāh ibn ʿAmr (may Allah be pleased with them), who said: I saw the Prophet ﷺ count the tasbīḥ with his right hand.",
                        "explanationEs": "De Abdullah bin Amr (que Allah esté complacido con ambos), dijo: Vi al Profeta (paz y bendiciones de Allah sean con él) contar las glorificaciones con los dedos de su mano derecha.",
                        "count": 1,
                        "maxCount": 1,
                        "noCounter": true,
                        "audioUrls": [
                          "https://github.com/Mundial-45/ZadAlQulub-Audio/raw/refs/heads/main/Rosario/rosario%2024.opus"
                        ]
                  }
            ]
      }
];

(function (global) {
  const groups = rosarioData;
  const sectionModule = {
    id: 'rosario',
    folders: [],
    getGroups: function () { return groups; },
    findGroup: function (groupId) { return groups.find(function (group) { return group.id === groupId; }) || null; },
    getTitle: function () { return 'المسبحة'; },
    getItemLabel: function (isEs, n) { return isEs ? 'Zikr n.º ' + n : 'ذكر رقم ' + n; },
    isDevotional: false,
    isQuranItem: function (item) { return /[﴿﴾]/u.test((item && item.text) || ''); },
    open: function () { if (typeof global.showTasbeeh === 'function') global.showTasbeeh(); }
  };
  global.ZadSectionModules = global.ZadSectionModules || {};
  global.ZadSectionModules['rosario'] = sectionModule;
})(window);
