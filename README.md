# Boda Antonio & Karina

Invitación web para la boda de Antonio y Karina — 27 de diciembre de 2026, Mompox (Bolívar).
Hecha con Next.js, con el estilo de la plantilla de Canva (lirios, encaje, papel con textura y tonos oliva).
Diseño pensado primero para celular; desde 960 px de ancho cambia a la versión web (menú arriba y secciones en dos columnas).
Cada familia recibe un **link personal con sus cupos** (ej. `/i/familia-herrera-x7k2q`).

## Secciones

1. Sobre sellado de entrada: "Una invitación especial para Familia X" y los lugares reservados (al abrirlo arranca la música)
2. Portada con marco de encaje, disco "Dale play", ceremonia/recepción y "Agregar al calendario" (`/calendario.ics`)
3. Nosotros (texto de `historia.texto`, fotos y la ilustración de Bella)
4. El gran día: acuarela de la iglesia de fondo, tarjetas de ceremonia y recepción con su mapa integrado
   (al tocarlo abre Google Maps) e itinerario con los anturios
5. Código de vestimenta: ilustración de dama y caballero, paleta de tonos pasteles, colores reservados
   (blanco, vinotinto, verde oliva y palo de rosa, para la novia; en `vestimenta.reservados`) y "Para tener en cuenta"
6. Regalos (lluvia de sobres)
7. Confirmación: con el link personal, la familia elige cuántos asisten (hasta sus cupos), nombres, restricciones y canción
   (en celular, el botón "Confirmar asistencia" flota durante toda la página y se aparta al llegar al formulario)
8. Cuenta regresiva

La página general (`/`, sin link personal) muestra todo y, en la confirmación, pide abrir el link personal.

La invitación y el panel tienen **modo oscuro**: por defecto siguen al teléfono o navegador, y el botón de
sol/luna (arriba a la derecha y al pie) lo cambia; la elección se recuerda en ese dispositivo. En oscuro el fondo
es de noche y las tarjetas oscuras; el encaje, el sobre y las polaroids siguen claros, como papel sobre una mesa.

## Editar el contenido

Todo está en [`config/boda.ts`](config/boda.ts): nombres, fecha, lugares, horarios, enlaces y coordenadas de mapas,
historia, vestimenta y consejos, regalos, fecha límite, WhatsApp opcional, fotos y música.

- **Fotos:** copia las imágenes a `public/fotos/` y pon la ruta en `fotos` (ej. `"/fotos/foto1.jpg"`).
- **Imágenes del diseño** (en `public/`): `lirios.webp`, `follaje.webp`, `ovalo.webp`, `textura.webp`,
  `lirios_fondo.webp` (forro de los sobres y fondo de la cuenta regresiva), `iglesia.webp` (acuarela de la Inmaculada,
  fondo de "El gran día"), `anturios.webp` (junto al título del itinerario), `bella.webp` (junto a las fotos y al pie) y
  `vestimenta-dama.webp` / `vestimenta-caballero.webp` (ilustración del código de vestimenta, con fondo transparente).
  Reemplázalas con el mismo nombre para cambiarlas.
- **Música:** suena al abrir el sobre desde YouTube, sin mostrar el video (`musicaYoutube` en `config/boda.ts`, hoy "Que Suerte Tenerte" de Fonseca). Para usar un `.mp3` propio, pon `musicaYoutube: null` y la ruta en `musica`.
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

## Administrador de invitaciones (`/admin`)

Las invitaciones y sus respuestas se guardan en **Upstash Redis** (gratis) mediante rutas del mismo proyecto; no hay backend aparte.
En `/admin`, con contraseña:

- **Nueva invitación:** nombre (así aparece en el sobre), cupos y WhatsApp opcional. Se crea el link personal y se copia.
- **Importar lista:** crea muchas invitaciones de una vez. Se pega una invitación por línea (`nombre, cupos` y WhatsApp
  opcional); sirve copiar las columnas directamente desde Excel. Los nombres que ya existen no se repiten.
- Por invitación: **Copiar link**, **Copiar mensaje** (el texto completo con emojis, para pegarlo en cualquier chat),
  **WhatsApp** (abre WhatsApp con el mensaje, el día, los lugares y el link listos), **Editar** y **Borrar**.
  El enlace de WhatsApp usa `api.whatsapp.com/send`; el corto `wa.me` cambia los emojis por "�".
- **Confirmar / Cambiar:** los novios registran la asistencia de una familia que les confirmó por otro medio
  (asisten con cuántas personas, no asisten, o volver a "sin responder"). En la lista aparece "por ustedes".
- Totales (personas confirmadas de los lugares reservados, respondieron, sin responder), búsqueda y filtros.
- **Descargar Excel (CSV)** con todas las invitaciones y respuestas.

Los links llevan un sufijo al azar para que nadie pueda adivinar el de otra familia. Si una familia vuelve a abrir
su link, ve su respuesta y puede cambiarla.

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
