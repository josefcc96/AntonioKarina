"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { borrar } from "@/lib/almacen";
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

export async function borrarRespuesta(id: string) {
  if (!(await esAdmin())) throw new Error("No autorizado");
  await borrar(id);
  revalidatePath("/admin");
}
