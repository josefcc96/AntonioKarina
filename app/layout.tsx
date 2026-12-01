import type { Metadata, Viewport } from "next";
import { Alegreya, Corinthia, Pinyon_Script } from "next/font/google";
import { boda } from "@/config/boda";
import { SCRIPT_TEMA } from "@/lib/tema";
import "./globals.css";

/** Serif de los textos en mayúsculas (como en la plantilla de Canva). */
const serif = Alegreya({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--f-serif",
  display: "swap",
});

/** Caligrafía fina de los títulos y nombres. */
const guion = Corinthia({
  subsets: ["latin"],
  weight: "400",
  variable: "--f-guion",
  display: "swap",
});

/** Caligrafía de la fecha. */
const fecha = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--f-fecha",
  display: "swap",
});

const titulo = `${boda.novio} & ${boda.novia} · Nuestra boda`;
const descripcion = `Tenemos el honor de invitarte a nuestra boda. ${boda.fechaTexto} · ${boda.lugar}.`;

const urlBase = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(urlBase),
  title: titulo,
  description: descripcion,
  robots: { index: false, follow: false },
  openGraph: {
    title: titulo,
    description: descripcion,
    url: "/",
    siteName: `Boda ${boda.novio} & ${boda.novia}`,
    type: "website",
    locale: "es_CO",
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#dcdbd3" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1b16" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // El script pone data-tema en <html> antes de pintar; por eso se ignora esa diferencia al hidratar.
    <html lang="es" className={`${serif.variable} ${guion.variable} ${fecha.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
