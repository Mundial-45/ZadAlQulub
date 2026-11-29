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

## Numeración (aviso del usuario)
EveryAyah numera como Hafs (6236 aleyas). El Mushaf Warsh (Q3_AYAS) tiene 6214. Difieren 50 suras (2, 4, 5, 6, 8, 9, 11, 13, 14, 17-24, 26, 27, 30, 31, 35, 36, 38-42, 44-47, 52, 53, 55-58, 67, 71, 73-75, 79, 89, 96, 99, 101, 106, 107).
- Sura completa: se recorren los ficheros Hafs 1..N (hecho).
- Audio por aleya: solo en suras con el mismo recuento; en las otras falta una tabla Warsh→Hafs (pendiente).
- Ojo: la traducción/tafsir de la hoja inferior también está indexada por aleya y puede desfasarse en esas suras.
