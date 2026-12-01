import { Invitacion } from "@/components/Invitacion";

/** Página general (sin link personal): muestra la invitación y pide usar el link para confirmar. */
export default function Inicio() {
  return <Invitacion inv={null} />;
}
