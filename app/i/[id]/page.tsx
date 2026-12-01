import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Invitacion } from "@/components/Invitacion";
import { boda } from "@/config/boda";
import { obtener, SinAlmacen } from "@/lib/almacen";

/** Invitación personal: /i/{id}. Muestra el nombre de la familia y sus cupos. */
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

async function buscar(id: string) {
  try {
    return await obtener(id);
  } catch (e) {
    if (e instanceof SinAlmacen) return null;
    throw e;
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const inv = await buscar((await params).id);
  if (!inv) return {};
  const titulo = `${inv.nombre}: ${boda.novio} & ${boda.novia} los invitan a su boda`;
  return {
    title: titulo,
    openGraph: {
      title: titulo,
      url: `/i/${inv.id}`,
      siteName: `Boda ${boda.novio} & ${boda.novia}`,
      type: "website",
      locale: "es_CO",
    },
    twitter: { title: titulo },
  };
}

export default async function Personal({ params }: Params) {
  const inv = await buscar((await params).id);
  if (!inv) notFound();
  return <Invitacion inv={{ id: inv.id, nombre: inv.nombre, cupos: inv.cupos, respuesta: inv.respuesta }} />;
}
