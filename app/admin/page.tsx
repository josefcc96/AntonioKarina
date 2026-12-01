import type { Metadata } from "next";
import { headers } from "next/headers";
import { boda } from "@/config/boda";
import { listar, SinAlmacen, type Invitacion } from "@/lib/almacen";
import { adminConfigurado, esAdmin } from "@/lib/auth";
import { fechaBoda } from "@/lib/fecha";
import { entrar, salir } from "./acciones";
import { Panel } from "./Panel";
import { BotonTema } from "@/components/Tema";
import s from "./admin.module.css";

export const metadata: Metadata = {
  title: "Invitaciones · Admin",
  robots: { index: false, follow: false },
};

/** Dirección pública del sitio, para armar los links personales. */
async function origen(): Promise<string> {
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  if (!adminConfigurado()) {
    return (
      <main className={s.centro}>
        <div className={s.caja}>
          <h1 className={s.titulo}>Administrador</h1>
          <p className={s.texto}>
            Falta configurar la variable de entorno <code>ADMIN_PASSWORD</code> (mínimo 6 caracteres) en Vercel.
          </p>
        </div>
      </main>
    );
  }

  if (!(await esAdmin())) {
    return (
      <main className={s.centro}>
        <form action={entrar} className={s.caja}>
          <h1 className={s.titulo}>Invitaciones</h1>
          <p className={s.texto}>
            Boda de {boda.novio} &amp; {boda.novia}
          </p>
          <label className={s.etiqueta} htmlFor="password">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className={s.campo}
            autoComplete="current-password"
            required
            autoFocus
          />
          {error && <p className={s.error}>Contraseña incorrecta.</p>}
          <button type="submit" className={s.boton}>
            Entrar
          </button>
        </form>
      </main>
    );
  }

  let invitaciones: Invitacion[] = [];
  let aviso = "";
  try {
    invitaciones = await listar();
  } catch (e) {
    aviso =
      e instanceof SinAlmacen
        ? "Falta conectar la base de datos (Upstash Redis) en Vercel. Las invitaciones no se están guardando."
        : "No se pudo leer la base de datos.";
  }

  return (
    <main className={s.pagina}>
      <header className={s.cabecera}>
        <div>
          <h1 className={s.titulo}>Invitaciones</h1>
          <p className={s.texto}>
            Boda de {boda.novio} &amp; {boda.novia} · {boda.fechaTexto}
          </p>
        </div>
        <div className={s.acciones}>
          <BotonTema />
          <a className={s.botonSec} href="/api/admin/csv">
            Descargar Excel (CSV)
          </a>
          <form action={salir}>
            <button type="submit" className={s.botonSec}>
              Salir
            </button>
          </form>
        </div>
      </header>

      {aviso && <p className={s.aviso}>{aviso}</p>}

      <Panel
        invitaciones={invitaciones}
        origen={await origen()}
        novios={`${boda.novio} y ${boda.novia}`}
        // Sin emojis: al abrir WhatsApp desde el link llegaban como "�" en algunos teléfonos.
        detalles={[
          `Fecha: ${fechaBoda().larga}`,
          `Ceremonia: ${boda.ceremonia.hora} · ${boda.ceremonia.lugar}`,
          `Recepción: ${boda.recepcion.hora} · ${boda.recepcion.lugar}`,
          `Lugar: ${boda.ceremonia.direccion}`,
        ].join("\n")}
      />
    </main>
  );
}
