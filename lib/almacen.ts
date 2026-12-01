import { Redis } from "@upstash/redis";

/** Una confirmación de asistencia. */
export type Respuesta = {
  id: string;
  nombre: string;
  asiste: boolean;
  /** Personas que asisten (contando a quien confirma). 0 si no asiste. */
  personas: number;
  /** Fecha ISO de la última respuesta. */
  fecha: string;
};

const CLAVE = "boda:rsvp";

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
const g = globalThis as unknown as { __rsvpMemoria?: Map<string, Respuesta> };
const memoria = (g.__rsvpMemoria ??= new Map<string, Respuesta>());

function db(): Redis | null {
  const r = redis();
  if (r) return r;
  if (process.env.NODE_ENV === "production") {
    throw new SinAlmacen("Falta conectar la base de datos (Upstash Redis) en Vercel.");
  }
  return null;
}

/** Identificador estable a partir del nombre: si alguien confirma dos veces, se actualiza. */
export function idDe(nombre: string): string {
  return nombre
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function guardar(r: Respuesta): Promise<void> {
  const d = db();
  if (d) await d.hset(CLAVE, { [r.id]: r });
  else memoria.set(r.id, r);
}

export async function listar(): Promise<Respuesta[]> {
  const d = db();
  const datos = d ? Object.values((await d.hgetall<Record<string, Respuesta>>(CLAVE)) ?? {}) : [...memoria.values()];
  return datos.sort((a, b) => b.fecha.localeCompare(a.fecha));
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
