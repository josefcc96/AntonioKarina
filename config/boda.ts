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
  /** Fin de la celebración (para el evento del calendario). */
  fechaFinISO: "2026-12-28T02:30:00-05:00",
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

  /** Itinerario de la noche (sección "El gran día"). */
  itinerario: [
    { hora: "4:30 PM", actividad: "Ceremonia religiosa", icono: "anillos" },
    { hora: "7:00 PM", actividad: "Recepción", detalle: "Restaurante Ambrosía", icono: "copas" },
    { hora: "7:30 PM", actividad: "Brindis", icono: "brindis" },
    { hora: "8:00 PM", actividad: "Cena", icono: "cena" },
    { hora: "9:30 PM", actividad: "Apertura del baile de los esposos", icono: "baile" },
    { hora: "12:00 AM", actividad: "Hora loca", icono: "fiesta" },
    { hora: "2:30 AM", actividad: "Fin de la celebración", icono: "luna" },
  ] as { hora: string; actividad: string; detalle?: string; icono: "anillos" | "copas" | "brindis" | "cena" | "baile" | "fiesta" | "luna" }[],

  /**
   * Sección "Nosotros": título y texto (una línea en blanco separa los párrafos).
   * Con `texto: null` se muestra una frase corta junto a las fotos (de `fotos`, más abajo).
   */
  historia: {
    titulo: "Nosotros",
    texto: `Hace 11 años dimos inicio a esta linda historia de amor, en la que hemos estado el uno para el otro en cada etapa de nuestras vidas. Jamás pensamos coincidir tanto en nuestros gustos, nuestra forma de ser, de pensar, de visionar el mundo y de amar.

Hoy, nuestra historia de amor está mucho más fortalecida. Nos seguimos eligiendo día a día y este 27 de diciembre de 2026 queremos dar el SÍ más importante, aquel que nos unirá para siempre.` as string | null,
  },

  vestimenta: {
    tipo: "Formal",
    caballeros: "Camisa y pantalón",
    damas: "Vestido formal tono pastel",
    /** Colores que los invitados no deben usar (cada fila con sus muestras: blanco, vino, oliva, palo). */
    reservados: [
      { colores: ["blanco", "vino", "oliva"], texto: "Blanco, vinotinto y verde oliva, reservados para la novia" },
      { colores: ["palo"], texto: "Palo de rosa, reservado para una dama especial" },
    ] as { colores: ("blanco" | "vino" | "oliva" | "palo")[]; texto: string }[],
    /** Paleta sugerida para los invitados: tonos pasteles. */
    paleta: [
      { color: "#f6c3d0", nombre: "Rosado" },
      { color: "#fbe58c", nombre: "Amarillo pollito" },
      { color: "#bfe8d2", nombre: "Verde menta" },
      { color: "#b7dcf3", nombre: "Azul cielo" },
    ],
    /** Consejos que aparecen en "Para tener en cuenta". */
    consejos: [
      { icono: "sol", texto: "Hace calor (≈32 °C): telas frescas como lino o seda" },
      { icono: "piedra", texto: "Calles empedradas: mejor tacón ancho" },
    ] as { icono: "sol" | "piedra" | "abanico"; texto: string }[],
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
   * Fotos de la pareja (tipo polaroid). Van en /public/fotos, optimizadas en .webp.
   * `pie` es el texto escrito a mano debajo (opcional); `enfoque` mueve el recorte (ej. "25% 50%").
   */
  fotos: [
    { src: "/fotos/nosotros-1.webp", pie: "", enfoque: "50% 62%" },
    { src: "/fotos/nosotros-2.webp", pie: "", enfoque: "50% 55%" },
    { src: "/fotos/nosotros-3.webp", pie: "", enfoque: "28% 60%" },
  ] as { src: string; pie: string; enfoque?: string }[],


  /**
   * Canción de fondo: suena al abrir el sobre.
   * `youtube` es el id del video (lo que va después de "watch?v="). Si se deja en null,
   * se usa el archivo `musica` (copia un .mp3 a /public/musica/).
   */
  musicaYoutube: "7HfabBDl_-o" as string | null, // Fonseca - Que Suerte Tenerte
  musica: null as string | null,
};

export type Boda = typeof boda;
