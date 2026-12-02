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
  "items": []
 },
 {
  "id": "ah_pain",
  "titleAr": "أعاني من ألم",
  "titleEs": "Sufro un dolor",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_tired",
  "titleAr": "أشعر بالتعب والإرهاق",
  "titleEs": "Me siento cansado y agotado",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_insomnia",
  "titleAr": "أعاني من الأرق",
  "titleEs": "Sufro de insomnio",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_waswas",
  "titleAr": "أعاني من الوسواس",
  "titleEs": "Sufro de susurros y obsesiones",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_fear_illness",
  "titleAr": "أخاف من المرض",
  "titleEs": "Tengo miedo a la enfermedad",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_heal_dear",
  "titleAr": "أطلب الشفاء لشخص عزيز",
  "titleEs": "Pido la curación de un ser querido",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_ruqya",
  "titleAr": "أريد الرقية الشرعية",
  "titleEs": "Quiero la ruqya legítima",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
 },
 {
  "id": "ah_evil_eye",
  "titleAr": "أطلب الحماية من العين والحسد",
  "titleEs": "Pido protección del mal de ojo y la envidia",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": []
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
