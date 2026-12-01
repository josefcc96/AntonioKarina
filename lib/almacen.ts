import { randomBytes } from "node:crypto";
import { Redis } from "@upstash/redis";

/** Respuesta de una invitación al formulario de confirmación. */
export type Respuesta = {
  asiste: boolean;
  /** Personas que asisten (0 si no asisten). Nunca supera los cupos. */
  personas: number;
  nombres: string;
  dieta: string;
  cancion: string;
  /** Fecha ISO de la última respuesta. */
  fecha: string;
  /** true si la registraron los novios desde el panel (no la familia). */
  porAdmin?: boolean;
};

/** Una invitación personal con sus cupos. Su `id` es el final del link: /i/{id}. */
export type Invitacion = {
  id: string;
  nombre: string;
  cupos: number;
  telefono: string;
  creada: string;
  respuesta: Respuesta | null;
};

export const MAX_CUPOS = 12;
const CLAVE = "boda:invitaciones";

/** Error cuando en producción falta conectar la base de datos. */
export class SinAlmacen extends Error {}

/**
 * Upstash Redis. Vercel crea estas variables al conectar la base desde Storage / Marketplace
 * (KV_REST_API_*); también se aceptan los nombres directos de Upstash.
 */
function redis(): Redis | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? new Redis({ url, token }) : null;
}

/** En desarrollo, sin base configurada, se usa memoria (se borra al reiniciar). */
const g = globalThis as unknown as { __invMemoria?: Map<string, Invitacion> };
const memoria = (g.__invMemoria ??= new Map<string, Invitacion>());

function db(): Redis | null {
  const r = redis();
  if (r) return r;
  if (process.env.NODE_ENV === "production") {
    throw new SinAlmacen("Falta conectar la base de datos (Upstash Redis) en Vercel.");
  }
  return null;
}

/** "Familia Herrera" → "familia-herrera". */
export function slug(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

/** Los links llevan un sufijo al azar para que nadie pueda adivinar el de otra familia. */
function nuevoId(nombre: string): string {
  const sufijo = randomBytes(4).toString("base64url").replace(/[^a-zA-Z0-9]/g, "").toLowerCase().slice(0, 5);
  return `${slug(nombre) || "invitacion"}-${sufijo || "x"}`;
}

export function idValido(id: string): boolean {
  return /^[a-z0-9-]{3,60}$/.test(id);
}

async function escribir(inv: Invitacion): Promise<void> {
  const d = db();
  if (d) await d.hset(CLAVE, { [inv.id]: inv });
  else memoria.set(inv.id, inv);
}

export async function obtener(id: string): Promise<Invitacion | null> {
  if (!idValido(id)) return null;
  const d = db();
  if (d) return (await d.hget<Invitacion>(CLAVE, id)) ?? null;
  return memoria.get(id) ?? null;
}

export async function listar(): Promise<Invitacion[]> {
  const d = db();
  const datos = d ? Object.values((await d.hgetall<Record<string, Invitacion>>(CLAVE)) ?? {}) : [...memoria.values()];
  return datos.sort((a, b) => b.creada.localeCompare(a.creada));
}

export async function crear(nombre: string, cupos: number, telefono: string): Promise<Invitacion> {
  const inv: Invitacion = {
    id: nuevoId(nombre),
    nombre,
    cupos,
    telefono,
    creada: new Date().toISOString(),
    respuesta: null,
  };
  await escribir(inv);
  return inv;
}

/** Crea varias invitaciones en una sola escritura (para importar una lista). */
export async function crearVarias(lista: { nombre: string; cupos: number; telefono: string }[]): Promise<Invitacion[]> {
  const ahora = Date.now();
  const usados = new Set<string>();
  const nuevas = lista.map((d, i): Invitacion => {
    let id = nuevoId(d.nombre);
    while (usados.has(id)) id = nuevoId(d.nombre);
    usados.add(id);
    // Un milisegundo de diferencia para que la lista conserve el orden en que venía.
    return { id, ...d, creada: new Date(ahora - i).toISOString(), respuesta: null };
  });
  if (nuevas.length === 0) return [];
  const d = db();
  if (d) await d.hset(CLAVE, Object.fromEntries(nuevas.map((inv) => [inv.id, inv])));
  else for (const inv of nuevas) memoria.set(inv.id, inv);
  return nuevas;
}

export async function actualizar(id: string, cambios: Partial<Pick<Invitacion, "nombre" | "cupos" | "telefono">>) {
  const inv = await obtener(id);
  if (!inv) return null;
  const nueva = { ...inv, ...cambios };
  // Si se bajan los cupos por debajo de lo confirmado, se ajusta la respuesta.
  if (nueva.respuesta && nueva.respuesta.personas > nueva.cupos) {
    nueva.respuesta = { ...nueva.respuesta, personas: nueva.cupos };
  }
  await escribir(nueva);
  return nueva;
}

/** Guarda la respuesta de una invitación (null la deja otra vez "sin responder"). */
export async function responder(id: string, respuesta: Respuesta | null): Promise<Invitacion | null> {
  const inv = await obtener(id);
  if (!inv) return null;
  const nueva = { ...inv, respuesta };
  await escribir(nueva);
  return nueva;
}

export async function borrar(id: string): Promise<void> {
  const d = db();
  if (d) await d.hdel(CLAVE, id);
  else memoria.delete(id);
}

/** Límite simple de envíos por IP (30 por hora) para frenar spam. */
export async function permitir(ip: string): Promise<boolean> {
  const d = redis();
  if (!d) return true;
  const clave = `boda:limite:${ip}`;
  const n = await d.incr(clave);
  if (n === 1) await d.expire(clave, 3600);
  return n <= 30;
}

/** Número de WhatsApp para el enlace de envío: solo dígitos; a los celulares colombianos de 10 dígitos se les pone el 57. */
export function telefonoWa(tel: string): string {
  const d = tel.replace(/\D/g, "");
  return d.length === 10 && d.startsWith("3") ? `57${d}` : d;
}
