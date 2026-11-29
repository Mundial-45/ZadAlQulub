# Sincronizar la web con Android Studio (proyecto Misbaha)

Destino: `C:\Users\Perso\AndroidStudioProjects\Misbaha\app\src\main\assets`. Siempre copia de seguridad antes (`_backup_antes_sync_web_AAAAMMDD` en la raíz del proyecto).

Reglas (el usuario las fijó):
- Admin y editor (modales itemEditor/pendingPublish, token de GitHub) solo en la web de GitHub: NO van en Android. En app.js `isAdminMode()` ya devuelve false con `AndroidBridge`.
- index.html de Android = index.html de la web SIN: manifest/meta PWA, `pwa.js`, `audio-overrides.js`, bloque del editor/publicación; CON `<script src="reminders.js">` tras `daily-routine-ui.js`.
- `reminders.js` es solo de Android: no tocarlo.
- No copiar: tools/, notas/, pwa.js, manifest.webmanifest, audio-overrides.js, Iconos *.png.
- Sí copiar: resto de .js/.css/.avif, fonts/, Iconos/*.webp, quran_pages3/.
- El Corán 1 (`quran_pages`) ya no se usa: se movió al backup (no va en assets).
- Método: tar.gz en el contenedor → SendUserFile → device_commit_files → extraer con device_bash y verificar hashes. El borrado en la carpeta no está permitido: mover a `_to_delete/`.
