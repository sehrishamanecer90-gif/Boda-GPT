# Invitación web — Boda Sehrish & Alejandro

## Cómo probar en local
1. Instala Node.js LTS.
2. Abre esta carpeta en Visual Studio Code.
3. En terminal ejecuta:

```bash
npm install
npm run dev
```

## Cómo publicar en Vercel
1. Sube esta carpeta completa a GitHub.
2. Entra en Vercel.
3. Importa el repositorio.
4. Vercel detectará Vite automáticamente.
5. Pulsa Deploy.

## Archivos importantes
- `src/App.jsx`: código principal de la invitación.
- `public/sobre-caja.png`: imagen del sobre-caja.
- `public/imagen-1.jpeg`: imagen principal.
- `public/foto-2.jpeg` a `public/foto-6.jpeg`: galería.
- `public/music.m4a`: música de fondo.

## Formulario RSVP
La URL de Google Apps Script ya está configurada en `src/App.jsx`:

```js
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwOUJiXbEC7hqA483OiiQ-B_2tola_2B0SbomZMlpZfpSOkFKHHXUWi4vT9BH8v0TM1Nw/exec';
```

Si cambias la implementación de Apps Script, sustituye esa URL por la nueva.

## Música
La música empieza al pulsar el sello del sobre. En iPhone/Android, el sonido necesita una interacción del usuario; por eso está vinculado al clic/tap del sello.
