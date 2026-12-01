# Boda Antonio & Karina

Invitación web para la boda de Antonio y Karina — 27 de diciembre de 2026, Mompox (Bolívar).
Hecha con Next.js, réplica de la plantilla de Canva (lirios, encaje, papel con textura y tonos oliva).
El diseño es un collage con medidas relativas al ancho, así se ve igual en celular y en escritorio (máx. 760 px de ancho).

## Secciones

1. Sobre sellado de entrada (al abrirlo arranca la música)
2. Portada con marco de encaje y disco "Dale play"
3. Ceremonia y recepción con enlaces a Google Maps
4. Código de vestimenta, paleta y fotos tipo polaroid
5. Regalos (lluvia de sobres)
6. RSVP: guarda la confirmación (nombre, si asiste y cuántas personas)
7. Cuenta regresiva

## Editar el contenido

Todo está en [`config/boda.ts`](config/boda.ts): nombres, fecha, lugares, horarios, enlaces de mapas,
máximo de personas por confirmación, WhatsApp opcional, fotos y música.

- **Fotos:** copia las imágenes a `public/fotos/` y pon la ruta en `fotos` (ej. `"/fotos/foto1.jpg"`).
- **Imágenes del diseño** (en `public/`): `lirios.webp`, `follaje.webp`, `ovalo.webp`, `textura.webp`
  y `lirios_fondo.webp` (forro de los sobres y fondo de la cuenta regresiva). Reemplázalas con el mismo nombre para cambiarlas.
- **Música:** copia un `.mp3` a `public/musica/cancion.mp3`.
- **WhatsApp (opcional):** si pones un número en `rsvp.whatsapp` (ej. `"573001234567"`), tras confirmar aparece un botón para avisar también por WhatsApp.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Despliegue en Vercel

1. En Vercel: **Add New → Project** e importa este repositorio de GitHub.
2. Vercel detecta Next.js solo; no hace falta configurar nada ni variables de entorno.
3. Cada push a `master` publica una nueva versión.

## Administrador de confirmaciones (`/admin`)

Las confirmaciones se guardan en **Upstash Redis** (gratis) mediante rutas del mismo proyecto; no hay backend aparte.
En `/admin`, con contraseña, se ven los totales (personas que asisten, sí, no), la lista con búsqueda y filtros,
se pueden borrar respuestas y descargar todo en CSV para Excel.
Si alguien confirma dos veces con el mismo nombre, se actualiza su respuesta.

Configuración en Vercel (una sola vez):

1. Proyecto → **Storage** → **Create Database** → **Upstash for Redis** (plan gratuito) → conéctala al proyecto.
   Vercel agrega solas las variables `KV_REST_API_URL` y `KV_REST_API_TOKEN`.
2. Proyecto → **Settings → Environment Variables** → agrega `ADMIN_PASSWORD` (mínimo 6 caracteres).
3. Vuelve a desplegar (Deployments → ⋯ → Redeploy).

Sin la base conectada, el formulario muestra "Las confirmaciones aún no están habilitadas".
En local (`npm run dev`) funciona sin Redis guardando en memoria; crea `.env.local` con `ADMIN_PASSWORD=...` (ver `.env.example`).

## Vista previa en WhatsApp

Al compartir el enlace, WhatsApp muestra [`app/opengraph-image.jpg`](app/opengraph-image.jpg)
(1200×630, ~75 KB) con el óvalo de encaje, los lirios, los nombres, la fecha y el lugar.
Si cambian esos datos hay que regenerar esa imagen.
WhatsApp guarda la vista previa en caché: si cambias la imagen, comparte el enlace con algo al final (ej. `?v=2`).

> Si el proyecto tiene **Deployment Protection** activado, los invitados necesitarán una cuenta de Vercel
> para verlo y WhatsApp no podrá mostrar la vista previa del enlace. Para compartir la invitación,
> desactívalo para Producción o usa un dominio propio.
