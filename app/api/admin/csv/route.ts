import { listar } from "@/lib/almacen";
import { esAdmin } from "@/lib/auth";

/** Descarga las confirmaciones en CSV (se abre en Excel / Google Sheets). */
export async function GET() {
  if (!(await esAdmin())) {
    return new Response("No autorizado", { status: 401 });
  }

  const celda = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const filas = [
    ["Nombre", "Asiste", "Personas", "Fecha"].map(celda).join(";"),
    ...(await listar()).map((r) =>
      [
        r.nombre,
        r.asiste ? "Sí" : "No",
        r.personas,
        new Date(r.fecha).toLocaleString("es-CO", { timeZone: "America/Bogota" }),
      ]
        .map(celda)
        .join(";"),
    ),
  ];

  // BOM para que Excel reconozca las tildes.
  return new Response("﻿" + filas.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="confirmaciones-boda.csv"',
      "Cache-Control": "no-store",
    },
  });
}
