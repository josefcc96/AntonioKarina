import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE_ADMIN = "boda_admin";

/** La contraseña del administrador viene de la variable de entorno ADMIN_PASSWORD. */
function contrasena(): string | null {
  const p = process.env.ADMIN_PASSWORD;
  return p && p.length >= 6 ? p : null;
}

export function adminConfigurado(): boolean {
  return contrasena() !== null;
}

function firma(valor: string): string {
  return createHmac("sha256", valor).update("boda-admin-v1").digest("hex");
}

function iguales(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Compara la contraseña escrita con la configurada, en tiempo constante. */
export function contrasenaValida(intento: string): boolean {
  const p = contrasena();
  return p !== null && iguales(firma(intento), firma(p));
}

/** Valor de la cookie de sesión. Cambia si se cambia la contraseña (cierra todas las sesiones). */
export function tokenAdmin(): string | null {
  const p = contrasena();
  return p ? firma(`sesion:${p}`) : null;
}

export async function esAdmin(): Promise<boolean> {
  const t = tokenAdmin();
  if (!t) return false;
  const c = (await cookies()).get(COOKIE_ADMIN)?.value;
  return Boolean(c && iguales(c, t));
}
