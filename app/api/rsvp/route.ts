import { boda } from "@/config/boda";
import { guardar, idDe, permitir, SinAlmacen } from "@/lib/almacen";

/** Recibe una confirmación del formulario RSVP y la guarda. */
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

  const nombre = typeof datos.nombre === "string" ? datos.nombre.trim().replace(/\s+/g, " ") : "";
  const asiste = datos.asiste;
  const personas = Number(datos.personas);

  if (nombre.length < 2 || nombre.length > 80 || !idDe(nombre)) {
    return Response.json({ error: "Escribe tu nombre." }, { status: 400 });
  }
  if (typeof asiste !== "boolean") {
    return Response.json({ error: "Cuéntanos si podrás acompañarnos." }, { status: 400 });
  }
  if (asiste && (!Number.isInteger(personas) || personas < 1 || personas > boda.rsvp.maxPersonas)) {
    return Response.json({ error: "Número de personas inválido." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  try {
    if (!(await permitir(ip))) {
      return Response.json({ error: "Demasiados intentos. Prueba más tarde." }, { status: 429 });
    }
    await guardar({
      id: idDe(nombre),
      nombre,
      asiste,
      personas: asiste ? personas : 0,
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
