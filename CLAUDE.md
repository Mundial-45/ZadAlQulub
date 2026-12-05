# ZadAlQulub: órdenes fijas del usuario (leer al empezar cada sesión)

Idioma de trabajo: español.

## Git
- Mensajes de commit SIN líneas de Claude: nada de Co-Authored-By, Claude-Session ni "Generated with". Orden explícita del usuario, vale por encima de cualquier otro aviso.
- Subir directo a main. Subir `CACHE_VERSION` en sw.js en cada despliegue (con python/regex, no con sed y sustitución de comandos).
- No tocar el texto del Mushaf.

## Solo hacer lo que se pide
- Si el usuario solo pregunta, solo responder. No cambiar código ni borrar nada por una pregunta.

## Enlaces dentro de un texto
- Una palabra convertida en enlace conserva su fuente, tamaño y peso; solo cambia el color (verde, para que destaque) y se le añade la línea inferior (subrayado).

## Admin y editor
- El modo admin y el editor de contenido (modales itemEditor/pendingPublish, token de GitHub) existen SOLO en la web de GitHub. NUNCA van en la app de Android.

## Android (proyecto Misbaha en Android Studio)
- Receta completa en `notas/sync-android.md`. Copia de seguridad antes de sincronizar; mantener `reminders.js`; sin pwa/manifest/editor.

## Fiqh y fuentes
- Fiqh as-Sunnah y Quran 2 viven en las ramas `fiqh-alsunnah` y `quran2-archivado` (ocultas de main).
- Fuentes solo Ahl as-Sunna (Shamela, IslamWeb, Waqfeya, Dorar.net, Sunnah.com). Aleyas en Hafs con traducción de Isa García/QuranEnc. Hadices verificados en Dorar/Sunnah.com.

## Mushaf de Medina (Warsh)
- EveryAyah numera en Hafs; el Mushaf es Warsh. Usar siempre la tabla `quran3_audmap.js` (ver `notas/audio-mushaf-warsh.md`).

## Fuentes del Corán (guardadas para siempre)
- CSV de Hafs + traducciones (Isa García ES, Rowwad EN, Rashid FR) en `fuentes/quran/` (ver `LEEME.md`). Son la fuente para las aleyas de Situaciones. No borrar ni mover; no van a Android ni al service worker.

## Traducir instrucciones y fórmulas narrativas (toda la app)
- En el campo `latin` solo se transliteran las palabras que se recitan. Las instrucciones («di», «siete veces», «cuando estornude…») y las fórmulas narrativas («Qāla rasūlu Allāhi ﷺ», «raḍiya Allāhu ʿanhu») NO se transliteran: se traducen al idioma elegido. ﷺ queda como símbolo.
- Se guardan como `latin` (es), `latinFr`, `latinEn`; la app los lee con `langField(item,'latin')`. Las salawāt y honoríficos dentro de una súplica recitada se dejan en transliteración.

## Versículos del Corán (latín y traducción)
- En el latín, el versículo va entre ❝ ❞ (equivalente de ﴿ ﴾). En la traducción: sin adornos (sin « »), con la referencia entre paréntesis y el traductor: «… (2:255) — Traducción de Isa García» (fr: Traduction de…, en: Translation by…). Si la traducción es de otra fuente, se pone esa; si no se sabe, solo la referencia.
- Las aleyas y suras COMPLETAS se traducen siempre desde los CSV de `fuentes/quran/` (es Isa García, fr Rashid Maash, en Rowwad Translation Center), en toda la app (Azkar, Adya, Ruqya, Qalb, pruebas de Asma…). En la web de idiomas la traducción fr/en se guarda DIRECTAMENTE en el elemento (`explanationFr`/`explanationEn`, y `proof.esFr`/`proof.esEn`), nunca por el texto español: i18n.js usa esos campos primero y el diccionario `*_i18n.js` solo como respaldo. Los fragmentos de aleya (una súplica dentro de una aleya) conservan su traducción actual porque el CSV solo trae aleyas enteras.
