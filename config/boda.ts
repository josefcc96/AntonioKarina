/**
 * Toda la información de la invitación vive aquí.
 * Edita este archivo y haz push: Vercel vuelve a publicar solo.
 */

export const boda = {
  novio: "Antonio",
  novia: "Karina",
  iniciales: { novio: "A", novia: "K" },

  /** Fecha y hora de la ceremonia (hora de Colombia, UTC-5). Se usa para la cuenta regresiva. */
  fechaISO: "2026-12-27T15:30:00-05:00",
  fechaTexto: "Diciembre 27 2026",
  lugar: "Mompox Bolívar, Colombia",

  ceremonia: {
    lugar: "Iglesia Inmaculada Concepción",
    direccion: "Mompox, Bolívar",
    hora: "15:30",
    mapa: "https://www.google.com/maps/search/?api=1&query=Iglesia+Inmaculada+Concepci%C3%B3n+Mompox+Bol%C3%ADvar",
  },

  recepcion: {
    lugar: "Ambrosia",
    direccion: "Calle 15 #25-30",
    hora: "7:00 PM",
    mapa: "https://www.google.com/maps/search/?api=1&query=Ambrosia+Calle+15+%2325-30+Mompox+Bol%C3%ADvar",
  },

  vestimenta: {
    tipo: "Formal",
    detalle: ["Caballeros con camisa y pantalón", "Damas con vestido largo"],
    reservado: "Color blanco y vinotinto reservado para la novia",
    /** Paleta sugerida para los invitados. */
    paleta: ["#d8b6e4", "#efe6c4", "#3f6a2c", "#e1ebe6"],
    /** Enlace a un tablero de inspiración (Pinterest, etc.). Déjalo vacío para ocultar el botón. */
    inspiracion: "https://www.pinterest.com/search/pins/?q=formal%20wedding%20guest%20outfit%20green",
  },

  regalos: {
    mensaje:
      "Su compañía es lo más importante. Si desean hacernos un obsequio, lo recibiremos con mucho cariño.",
    modalidad: "Lluvia de sobres",
  },

  rsvp: {
    /** Máximo de personas que alguien puede confirmar (contándose). */
    maxPersonas: 5,
    /**
     * Opcional: número de WhatsApp (con indicativo, sin "+" ni espacios, ej. "573001234567").
     * Si se pone, después de confirmar aparece un botón para avisarles también por WhatsApp.
     * Las confirmaciones se guardan siempre y se ven en /admin.
     */
    whatsapp: "",
    fechaLimite: "Por favor confirma antes del 15 de diciembre",
  },

  /**
   * Fotos de la pareja. Pon los archivos en /public/fotos y escribe aquí la ruta,
   * por ejemplo "/fotos/foto1.jpg". Si queda en null se muestra un monograma decorativo.
   */
  fotos: {
    polaroid1: null as string | null,
    polaroid2: null as string | null,
  },

  /** Canción de fondo: copia un .mp3 a /public/musica/cancion.mp3 (o cambia la ruta). */
  musica: "/musica/cancion.mp3",
};

export type Boda = typeof boda;
