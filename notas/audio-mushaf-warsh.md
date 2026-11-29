# Audio de lectura para el Mushaf de Medina (Warsh) — pendiente

Fuentes guardadas por el usuario (EveryAyah, un archivo MP3 por aleya):

- Ibrahim ad-Dosari, 128 kbps: https://everyayah.com/data/warsh/warsh_ibrahim_aldosary_128kbps/
- Yassin al-Jazairi, 64 kbps: https://everyayah.com/data/warsh/warsh_yassin_al_jazaery_64kbps/
- Abdul Basit Abdus-Samad, 128 kbps: https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/

Idea: poner «lectura de Corán» (escuchar mientras se sigue el texto) en el Mushaf de Medina (quran3.js).

## Antes de implementarlo
- Comprobar que los archivos existen y suenan (nombre tipo SSSAAA.mp3: sura de 3 cifras + aleya de 3 cifras).
- La numeración de aleyas en Warsh puede diferir de Hafs: verificar con la numeración de quran3_ayas.js antes de enlazar.
- Derechos: las grabaciones son de cada recitador. El usuario debe confirmar que EveryAyah permite este uso (pendiente de preguntar a EveryAyah).

## Numeración Warsh → Hafs (resuelto)
EveryAyah numera como Hafs (6236); el Mushaf Warsh (Madani last) tiene 6214. Tabla en `quran3_audmap.js`, generada desde @quran.ws/qiraat-ayah-map (warsh-to-hafs): coincide con Q3_AYAS en las 114 suras.
- 78 aleyas Warsh abarcan 2 aleyas Hafs (p. ej. Fatiha 1 = Hafs 1+2): suenan los dos ficheros seguidos.
- 114 aleyas Warsh son mitades de una aleya Hafs (p. ej. Fatiha 6 y 7 = Hafs 7): suena la aleya Hafs completa (aviso al usuario).
- Sura completa: se recorren los ficheros Hafs 1..N.
- La traducción/tafsir (QuranEnc) ya está indexada con numeración Warsh: no hace falta convertirla.
