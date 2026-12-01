import { listar } from "@/lib/almacen";
import { esAdmin } from "@/lib/auth";

/** Descarga las invitaciones y sus respuestas en CSV (se abre en Excel / Google Sheets). */
export async function GET(req: Request) {
  if (!(await esAdmin())) {
    return new Response("No autorizado", { status: 401 });
  }

  const origen = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : new URL(req.url).origin;
  const celda = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const fecha = (iso: string) => new Date(iso).toLocaleString("es-CO", { timeZone: "America/Bogota" });

  const filas = [
    ["Invitación", "Cupos", "Respuesta", "Asisten", "Nombres", "Restricciones", "Canción", "WhatsApp", "Link", "Fecha de respuesta", "Registrada por"]
      .map(celda)
      .join(";"),
    ...(await listar()).map((i) => {
      const r = i.respuesta;
      return [
        i.nombre,
        i.cupos,
        !r ? "Sin responder" : r.asiste ? "Asiste" : "No asiste",
        r ? r.personas : "",
        r?.nombres ?? "",
        r?.dieta ?? "",
        r?.cancion ?? "",
        i.telefono,
        `${origen}/i/${i.id}`,
        r ? fecha(r.fecha) : "",
        !r ? "" : r.porAdmin ? "Los novios" : "La familia",
      ]
        .map(celda)
        .join(";");
    }),
  ];

  // BOM para que Excel reconozca las tildes.
  return new Response("﻿" + filas.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="invitaciones-boda.csv"',
      "Cache-Control": "no-store",
    },
  });
}
