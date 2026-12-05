# Fuentes del Corán (guardadas de forma permanente, por orden del usuario)

| Archivo | Contenido | Origen |
|---|---|---|
| `hafsData_v18.csv` | Texto árabe, riwaya Hafs (aya_text con tashkil, aya_text_emlaey sin tashkil, página, sura, aya) | v18 |
| `spanish_garcia_v1.0.2.csv` | Traducción española de Isa García | QuranEnc, v1.0.2 |
| `english_rwwad_v1.0.21.csv` | Traducción inglesa Rowwad Translation Center (sustituye a Hilali-Khan, por orden del usuario) | QuranEnc, v1.0.21 |
| `french_rashid_v1.0.3.csv` | Traducción francesa Rashid Maash | QuranEnc, v1.0.3 |

Uso: `tools/quran_fuentes.py` los carga (`H`, `ES`, `EN`, `FR`, indexados por `(sura, aya)`; `clean()` quita notas `[n]` y el «N.» inicial del español).
Las aleyas de «Súplicas según mi situación» (ahwal.js) se toman de aquí: campo `text` (Hafs), `explanationEs/En/Fr` (aleya completa). En las aleyas parciales solo el árabe sale del CSV; la traducción parcial se conserva.
No borrar ni sustituir estos archivos sin orden expresa. No entran en `sw.js` ni en la app de Android.
