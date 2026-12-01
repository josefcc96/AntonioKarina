import { ImageResponse } from "next/og";
import { boda } from "@/config/boda";

/**
 * Imagen que muestran WhatsApp, Facebook, iMessage, etc. al compartir el enlace.
 * Se genera en el build como PNG de 1200×630. El contenido importante va centrado
 * porque algunas apps la recortan en cuadrado.
 */

export const alt = `${boda.novio} & ${boda.novia} · Nuestra boda · ${boda.fechaTexto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LIRIO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 260">
<defs>
<linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfcf7"/><stop offset=".55" stop-color="#f1f0e4"/><stop offset=".85" stop-color="#cdd6b2"/><stop offset="1" stop-color="#7f9553"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe3cc"/><stop offset="1" stop-color="#b9c49a"/></linearGradient>
</defs>
<path d="M60 150 C58 190 63 222 57 260" stroke="#7a9450" stroke-width="7" stroke-linecap="round" fill="none"/>
<path d="M60 150 C44 128 30 96 30 66 C30 40 42 22 58 14 C72 8 92 6 106 2 C97 14 93 26 91 40 C88 80 78 118 60 150 Z" fill="url(#e)"/>
<path d="M40 58 C46 34 70 22 94 12 C85 30 76 50 67 72 C58 76 46 71 40 58 Z" fill="url(#g)"/>
<path d="M63 66 C65 52 70 42 75 34 C78 41 73 55 67 70 Z" fill="#e7c766"/>
<path d="M30 66 C36 52 50 41 66 37 C57 50 53 64 55 82 C45 82 34 75 30 66 Z" fill="#fbfaf3"/>
</svg>`;

const lirioSrc = `data:image/svg+xml;base64,${Buffer.from(LIRIO).toString("base64")}`;

async function fuente(familia: string, texto: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${familia}&text=${encodeURIComponent(texto)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function Imagen() {
  const nombres = `${boda.novio} & ${boda.novia}`;
  const fecha = boda.fechaTexto.toUpperCase();
  const lugar = boda.lugar.toUpperCase();
  const textoSerif = `NUESTRA BODA ${fecha} ${lugar} TE INVITAMOS`;

  const [guion, serif] = await Promise.all([
    fuente("Pinyon+Script", nombres),
    fuente("Cormorant+Garamond:wght@500", textoSerif),
  ]);

  const fonts = [
    guion && { name: "Guion", data: guion, weight: 400 as const, style: "normal" as const },
    serif && { name: "Serif", data: serif, weight: 500 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  const lirio = (estilo: React.CSSProperties) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img src={lirioSrc} width={170} height={368} style={{ position: "absolute", ...estilo }} />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#4f5245",
          fontFamily: "Serif, Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background: "radial-gradient(ellipse at 50% 45%, #6a6d5d 0%, #4f5245 60%, #3d4036 100%)",
          }}
        />

        {lirio({ left: 60, top: 50, transform: "rotate(-26deg)" })}
        {lirio({ left: 140, top: 170, width: 140, height: 303, transform: "rotate(-6deg)" })}
        {lirio({ right: 60, top: 50, transform: "rotate(26deg) scaleX(-1)" })}
        {lirio({ right: 140, top: 170, width: 140, height: 303, transform: "rotate(6deg) scaleX(-1)" })}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 720,
            height: 560,
            borderRadius: "50%",
            background: "#f7f4ec",
            boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: 680,
              height: 520,
              borderRadius: "50%",
              border: "2px dashed #ddd6c4",
              color: "#3b3a33",
            }}
          >
            <div style={{ fontSize: 21, letterSpacing: 6, color: "#8a8676" }}>TE INVITAMOS A NUESTRA BODA</div>
            <div
              style={{
                fontFamily: "Guion, Georgia, serif",
                fontSize: 88,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                textAlign: "center",
                marginTop: 18,
                marginBottom: 10,
              }}
            >
              {nombres}
            </div>
            <div style={{ width: 120, height: 1, background: "#b8b19a", marginBottom: 22 }} />
            <div style={{ fontSize: 34, letterSpacing: 7 }}>{fecha}</div>
            <div style={{ fontSize: 22, letterSpacing: 5, marginTop: 12, color: "#8a8676" }}>{lugar}</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
