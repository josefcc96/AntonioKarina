import { ImageResponse } from "next/og";
import { boda } from "@/config/boda";

export const alt = `${boda.novio} & ${boda.novia} · Nuestra boda`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Imagen() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #5f6252, #3f4138)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 760,
            height: 500,
            borderRadius: "50%",
            background: "#f7f4ec",
            border: "10px solid #ebe5d6",
            color: "#3b3a33",
          }}
        >
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#8a8676" }}>NUESTRA BODA</div>
          <div style={{ fontSize: 84, fontStyle: "italic", marginTop: 18 }}>
            {`${boda.novio} & ${boda.novia}`}
          </div>
          <div style={{ fontSize: 30, letterSpacing: 6, marginTop: 18 }}>{boda.fechaTexto.toUpperCase()}</div>
          <div style={{ fontSize: 22, letterSpacing: 4, marginTop: 10, color: "#8a8676" }}>
            {boda.lugar.toUpperCase()}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
