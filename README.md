# Boda Antonio & Karina

Invitación web para la boda de Antonio y Karina — 27 de diciembre de 2026, Mompox (Bolívar).
Hecha con Next.js, inspirada en la plantilla de Canva (cartuchos, encaje y tonos oliva).

## Secciones

1. Sobre sellado de entrada (al abrirlo arranca la música)
2. Portada con marco de encaje y disco "Dale play"
3. Ceremonia y recepción con enlaces a Google Maps
4. Código de vestimenta, paleta y fotos tipo polaroid
5. Regalos (lluvia de sobres)
6. RSVP: arma el mensaje y lo abre en WhatsApp
7. Cuenta regresiva

## Editar el contenido

Todo está en [`config/boda.ts`](config/boda.ts): nombres, fecha, lugares, horarios, enlaces de mapas,
número de WhatsApp para el RSVP, fotos y música.

- **Fotos:** copia las imágenes a `public/fotos/` y pon la ruta en `fotos` (ej. `"/fotos/foto1.jpg"`).
- **Música:** copia un `.mp3` a `public/musica/cancion.mp3`.
- **RSVP:** escribe el número en `rsvp.whatsapp` con indicativo, ej. `"573001234567"`.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Despliegue en Vercel

1. En Vercel: **Add New → Project** e importa este repositorio de GitHub.
2. Vercel detecta Next.js solo; no hace falta configurar nada ni variables de entorno.
3. Cada push a `main` publica una nueva versión.

## Vista previa en WhatsApp

Al compartir el enlace, WhatsApp muestra la tarjeta generada por [`app/opengraph-image.tsx`](app/opengraph-image.tsx)
(1200×630, ~160 KB) con los nombres, la fecha y el lugar, tomados de `config/boda.ts`.
WhatsApp guarda la vista previa en caché: si cambias la imagen, comparte el enlace con algo al final (ej. `?v=2`) para forzar una nueva.

> Si el proyecto tiene **Deployment Protection** activado, los invitados necesitarán una cuenta de Vercel
> para verlo y WhatsApp no podrá mostrar la vista previa del enlace. Para compartir la invitación,
> desactívalo para Producción o usa un dominio propio.
