# Fiqh as-Sunnah — plan y seguimiento (trabajo nocturno)

Objetivo: tener la sección **Fiqh as-Sunnah** completa (árabe + español), corregida y con hadices verificados.
La sección es solo para modo admin (`fiqh_admin.js` carga los libros bajo demanda).

## Reglas
- ALEYAS: texto árabe en riwaya de Hafs 'an 'Asim (rasm uzmaní), copiado literal de una fuente fiable (el Corán de la app / quran.com / Tanzil), con sura:aleya. Traducción al español: la de Isa García tal como está en QuranEnc (quranenc.com, traducción española), literal, sin reescribir ni mezclar. Comprobar cada aleya contra esas dos fuentes.
- FUENTES: solo fuentes de Ahl as-Sunna wa-l-Yama'a (sunníes): Dorar.net, Sunnah.com, IslamWeb, Shamela/Waqfeya (libros de ulemas sunníes reconocidos, p. ej. Fiqh as-Sunna de Sayyid Sabiq, con las tahqiq/tajrij de al-Albani), islamqa, fatwas de comités sunníes. Nada de fuentes chiíes, ahmadíes, ni sitios sin atribución. Para cada punto de desacuerdo entre las cuatro escuelas, indicarlo como está en la fuente.
- Commits SIN líneas de atribución de Claude ni "Co-Authored-By". Mensaje corto en español. Push directo a la rama principal.
- No tocar nada fuera de `fiqh-alsunnah/`, `fiqh_admin.js` y los estilos `.fiqh-*` / `#fiqhView` salvo que sea imprescindible.
- Nunca dejar un archivo con error de sintaxis: `node --check fiqh-alsunnah/*.js` antes de cada commit.
- No inventar nada. Texto árabe de fuente fiable; si no se puede verificar, marcarlo en este archivo (sección "Pendiente de verificar") y no publicarlo como verificado.
- Hadices y atsar: comprobar texto, fuente y grado en Dorar.net y Sunnah.com (skill `dorar-hadith-check`). Cualquier discrepancia se anota aquí.
- La traducción al español la hace Claude a partir del árabe; los versículos coránicos con la traducción ya usada en la app (Isa García) cuando exista.
- Sumar `?v=` nuevo al cargar scripts si hace falta, y subir la versión de caché en `sw.js` (`zad-vNNN`) en cada commit que toque archivos de la app.
- Fuentes usadas: anotarlas por libro en la tabla de abajo.

## Formato de datos (ver `tahara.js` como modelo completo)
`window.FiqhBooks.<id> = { id, title:{ar,es}, intro:{ar,es}, sections:[ { id, title, intro?, topics:[ { id, title, summary, content:{ar:[{heading,text}], es:[{heading,text}]}, issues? } ] } ] }`.
Los libros esqueleto (salah, zakat, siyam, hajj) solo tienen `summary`: hay que añadir `content` a cada tema.

## Libros
| Libro | id | Estado | Fuente del texto | Notas |
|---|---|---|---|---|
| Purificación | tahara | contenido completo (basado en la Enciclopedia Fiqhiyya de Dorar); revisar hadices y traducción | Dorar.net | |
| Oración | salah | esqueleto | pendiente | |
| Zakat | zakat | esqueleto | pendiente | |
| Ayuno | siyam | esqueleto | pendiente | |
| Hajj y Umra | hajj | esqueleto | pendiente | |
| Funerales (Janaiz) | janaiz | por crear | pendiente | |
| I'tikaf | itikaf | por crear | pendiente | |
| Resto de libros de Fiqh as-Sunnah (según el índice de la obra) | — | por listar | pendiente | primero fijar el índice completo aquí |

## Registro de sesiones
(Cada sesión añade una línea: fecha/hora, qué se hizo, qué queda.)

## Pendiente de verificar
(vacío)
