import { boda } from "@/config/boda";

/** Archivo de calendario (.ics) para "Agregar al calendario". Funciona en iPhone, Android y Outlook. */
export function GET() {
  const inicio = new Date(boda.fechaISO);
  const fin = new Date(boda.fechaFinISO);
  const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (t: string) => t.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Boda Antonio y Karina//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:boda-${boda.novio}-${boda.novia}-${utc(inicio)}`.toLowerCase(),
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(inicio)}`,
    `DTEND:${utc(fin)}`,
    `SUMMARY:${esc(`Boda de ${boda.novio} & ${boda.novia}`)}`,
    `LOCATION:${esc(`${boda.ceremonia.lugar}, ${boda.ceremonia.direccion}`)}`,
    `DESCRIPTION:${esc(
      [
        ...boda.itinerario.map((i) => `${i.hora} · ${i.actividad}${i.detalle ? ` (${i.detalle})` : ""}`),
        "",
        `Iglesia: ${boda.ceremonia.mapa}`,
        `Recepción: ${boda.recepcion.mapa}`,
      ].join("\n"),
    )}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(`Mañana es la boda de ${boda.novio} & ${boda.novia}`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="boda-antonio-karina.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
