"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { actualizar, borrar, crear, crearVarias, listar, MAX_CUPOS, obtener, responder, type Invitacion } from "@/lib/almacen";
import { COOKIE_ADMIN, contrasenaValida, esAdmin, tokenAdmin } from "@/lib/auth";

export async function entrar(formData: FormData) {
  const intento = String(formData.get("password") ?? "");
  const token = tokenAdmin();
  if (!token || !contrasenaValida(intento)) {
    // Pequeña espera para frenar intentos repetidos.
    await new Promise((r) => setTimeout(r, 700));
    redirect("/admin?error=1");
  }
  (await cookies()).set(COOKIE_ADMIN, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/admin");
}

export async function salir() {
  (await cookies()).delete(COOKIE_ADMIN);
  redirect("/admin");
}

type Datos = { nombre: string; cupos: number; telefono: string };
type Resultado = { ok: true; invitacion: Invitacion } | { ok: false; error: string };

function validar(d: Datos): Datos | string {
  const nombre = String(d.nombre ?? "").trim().replace(/\s+/g, " ");
  const cupos = Number(d.cupos);
  const telefono = String(d.telefono ?? "").replace(/[^\d+ ]/g, "").trim().slice(0, 20);
  if (nombre.length < 2 || nombre.length > 60) return "Escribe el nombre de la invitación (2 a 60 letras).";
  if (!Number.isInteger(cupos) || cupos < 1 || cupos > MAX_CUPOS) return `Los cupos van de 1 a ${MAX_CUPOS}.`;
  return { nombre, cupos, telefono };
}

export async function crearInvitacion(d: Datos): Promise<Resultado> {
  if (!(await esAdmin())) return { ok: false, error: "Tu sesión terminó. Vuelve a entrar." };
  const v = validar(d);
  if (typeof v === "string") return { ok: false, error: v };
  try {
    const invitacion = await crear(v.nombre, v.cupos, v.telefono);
    revalidatePath("/admin");
    return { ok: true, invitacion };
  } catch {
    return { ok: false, error: "No se pudo guardar. Revisa la conexión con la base de datos." };
  }
}

export async function editarInvitacion(id: string, d: Datos): Promise<Resultado> {
  if (!(await esAdmin())) return { ok: false, error: "Tu sesión terminó. Vuelve a entrar." };
  const v = validar(d);
  if (typeof v === "string") return { ok: false, error: v };
  const invitacion = await actualizar(id, v);
  if (!invitacion) return { ok: false, error: "Esa invitación ya no existe." };
  revalidatePath("/admin");
  return { ok: true, invitacion };
}

export async function borrarInvitacion(id: string) {
  if (!(await esAdmin())) throw new Error("No autorizado");
  await borrar(id);
  revalidatePath("/admin");
}

export type Asistencia = {
  estado: "si" | "no" | "pendiente";
  personas: number;
  nombres: string;
  dieta: string;
};

/** Los novios registran la asistencia de una familia (por ejemplo, si ya les confirmaron por teléfono). */
export async function marcarAsistencia(id: string, a: Asistencia): Promise<Resultado> {
  if (!(await esAdmin())) return { ok: false, error: "Tu sesión terminó. Vuelve a entrar." };
  const inv = await obtener(id);
  if (!inv) return { ok: false, error: "Esa invitación ya no existe." };

  if (a.estado === "pendiente") {
    const invitacion = await responder(id, null);
    revalidatePath("/admin");
    return invitacion ? { ok: true, invitacion } : { ok: false, error: "Esa invitación ya no existe." };
  }

  const asiste = a.estado === "si";
  const personas = asiste ? Number(a.personas) : 0;
  if (asiste && (!Number.isInteger(personas) || personas < 1 || personas > inv.cupos)) {
    return { ok: false, error: `Pueden asistir de 1 a ${inv.cupos} ${inv.cupos === 1 ? "persona" : "personas"}.` };
  }
  const limpiar = (t: string, max: number) => String(t ?? "").trim().replace(/\s+/g, " ").slice(0, max);
  const invitacion = await responder(id, {
    asiste,
    personas,
    nombres: asiste ? limpiar(a.nombres, 300) : "",
    dieta: asiste ? limpiar(a.dieta, 200) : "",
    // La canción la elige la familia; se conserva si ya la habían dejado.
    cancion: asiste ? (inv.respuesta?.cancion ?? "") : "",
    fecha: new Date().toISOString(),
    porAdmin: true,
  });
  if (!invitacion) return { ok: false, error: "Esa invitación ya no existe." };
  revalidatePath("/admin");
  return { ok: true, invitacion };
}

export type ResultadoImportar =
  | { ok: true; creadas: number; repetidas: string[] }
  | { ok: false; error: string };

/** Crea muchas invitaciones de una vez (lista pegada desde Excel). Las que ya existen con el mismo nombre se saltan. */
export async function importarInvitaciones(lista: Datos[]): Promise<ResultadoImportar> {
  if (!(await esAdmin())) return { ok: false, error: "Tu sesión terminó. Vuelve a entrar." };
  if (!Array.isArray(lista) || lista.length === 0) return { ok: false, error: "La lista está vacía." };
  if (lista.length > 300) return { ok: false, error: "Máximo 300 invitaciones por importación." };

  const clave = (n: string) => n.trim().replace(/\s+/g, " ").toLowerCase();
  const validas: Datos[] = [];
  for (const [i, d] of lista.entries()) {
    const v = validar(d);
    if (typeof v === "string") return { ok: false, error: `Línea ${i + 1} (${String(d?.nombre ?? "").slice(0, 30)}): ${v}` };
    validas.push(v);
  }
  try {
    const existentes = new Set((await listar()).map((i) => clave(i.nombre)));
    const repetidas: string[] = [];
    const nuevas = validas.filter((d) => {
      const k = clave(d.nombre);
      if (existentes.has(k)) {
        repetidas.push(d.nombre);
        return false;
      }
      existentes.add(k);
      return true;
    });
    const creadas = await crearVarias(nuevas);
    revalidatePath("/admin");
    return { ok: true, creadas: creadas.length, repetidas };
  } catch {
    return { ok: false, error: "No se pudo guardar. Revisa la conexión con la base de datos." };
  }
}
