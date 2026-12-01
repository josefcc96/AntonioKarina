/**
 * Toda la información de la invitación vive aquí.
 * Edita este archivo y haz push: Vercel vuelve a publicar solo.
 */

export const boda = {
  novio: "Antonio",
  novia: "Karina",
  iniciales: { novio: "A", novia: "K" },

  /** Fecha y hora de la ceremonia (hora de Colombia, UTC-5). Se usa para la cuenta regresiva. */
  fechaISO: "2026-12-27T16:30:00-05:00",
  fechaTexto: "Diciembre 27 2026",
  lugar: "Mompox Bolívar, Colombia",

  ceremonia: {
    lugar: "Iglesia Inmaculada Concepción",
    direccion: "Mompox, Bolívar",
    hora: "4:30 PM",
    mapa: "https://maps.app.goo.gl/Wwx5wL7HQEf5EkwR7",
    /** Coordenadas para el mapa incrustado. */
    coords: [9.2412779, -74.4235861] as [number, number],
  },

  recepcion: {
    lugar: "Ambrosía Restaurante Bar",
    direccion: "Mompox, Bolívar",
    hora: "7:00 PM",
    mapa: "https://maps.app.goo.gl/G4nH4ZXsgb1xeCCg7",
    coords: [9.2417278, -74.4249514] as [number, number],
  },

  /**
   * Nuestra historia: dos o tres frases. Mientras quede en null, la sección no se muestra.
   * Las fotos se toman de `fotos` (más abajo).
   */
  historia: {
    texto: null as string | null,
    pie1: "",
    pie2: "¡Dijo que sí!",
  },

  vestimenta: {
    tipo: "Formal",
    caballeros: "Camisa y pantalón",
    damas: "Vestido largo",
    reservado: "Blanco y vinotinto, reservados para la novia",
    /** Paleta sugerida para los invitados. */
    paleta: [
      { color: "#d8b6e4", nombre: "Lila" },
      { color: "#efe6c4", nombre: "Crema" },
      { color: "#3f6a2c", nombre: "Oliva" },
      { color: "#e1ebe6", nombre: "Menta" },
    ],
    /** Consejos que aparecen en "Para tener en cuenta". */
    consejos: [
      { icono: "sol", texto: "Hace calor (≈32 °C): telas frescas como lino o seda" },
      { icono: "piedra", texto: "Calles empedradas: mejor tacón ancho" },
    ] as { icono: "sol" | "piedra" | "abanico"; texto: string }[],
    /** Enlace a un tablero de inspiración (Pinterest, etc.). Déjalo vacío para ocultar el botón. */
    inspiracion: "https://www.pinterest.com/search/pins/?q=formal%20wedding%20guest%20outfit%20green",
  },

  regalos: {
    mensaje:
      "Su compañía es lo más importante. Si desean hacernos un obsequio, lo recibiremos con mucho cariño.",
    modalidad: "Lluvia de sobres",
  },

  /**
   * Confirmaciones: cada familia recibe un link personal (/i/...) con sus cupos.
   * Las invitaciones se crean en /admin.
   */
  rsvp: {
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
