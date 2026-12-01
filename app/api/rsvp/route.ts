import { obtener, permitir, responder, SinAlmacen } from "@/lib/almacen";

const texto = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";

/** Recibe la confirmación de una invitación personal y la guarda. */
export async function POST(req: Request) {
  let datos: Record<string, unknown>;
  try {
    datos = await req.json();
  } catch {
    return Response.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  // Campo trampa: los humanos no lo ven; si viene lleno, es un bot.
  if (typeof datos.sitio === "string" && datos.sitio.trim()) {
    return Response.json({ ok: true });
  }

  const id = typeof datos.id === "string" ? datos.id : "";
  const asiste = datos.asiste;
  const personas = Number(datos.personas);

  if (typeof asiste !== "boolean") {
    return Response.json({ error: "Cuéntanos si podrán acompañarnos." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  try {
    if (!(await permitir(ip))) {
      return Response.json({ error: "Demasiados intentos. Prueba más tarde." }, { status: 429 });
    }
    const inv = await obtener(id);
    if (!inv) {
      return Response.json({ error: "No encontramos esta invitación." }, { status: 404 });
    }
    if (asiste && (!Number.isInteger(personas) || personas < 1 || personas > inv.cupos)) {
      return Response.json({ error: `Pueden asistir entre 1 y ${inv.cupos} personas.` }, { status: 400 });
    }
    await responder(id, {
      asiste,
      personas: asiste ? personas : 0,
      nombres: asiste ? texto(datos.nombres, 300) : "",
      dieta: asiste ? texto(datos.dieta, 200) : "",
      cancion: asiste ? texto(datos.cancion, 120) : "",
      fecha: new Date().toISOString(),
    });
    return Response.json({ ok: true });
  } catch (e) {
    if (e instanceof SinAlmacen) {
      console.error("[rsvp]", e.message);
      return Response.json({ error: "Las confirmaciones aún no están habilitadas." }, { status: 503 });
    }
    console.error("[rsvp] error guardando", e);
    return Response.json({ error: "No pudimos guardar tu respuesta. Intenta de nuevo." }, { status: 500 });
  }
}
