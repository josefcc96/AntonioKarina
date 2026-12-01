import { boda } from "@/config/boda";

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** Fecha de la boda en hora de Colombia. */
export function fechaBoda() {
  const d = new Date(new Date(boda.fechaISO).getTime() - 5 * 3600 * 1000);
  const dd = d.getUTCDate();
  const mm = d.getUTCMonth();
  const aa = d.getUTCFullYear();
  return {
    dia: DIAS[d.getUTCDay()],
    larga: `${DIAS[d.getUTCDay()]} ${dd} de ${MESES[mm]} de ${aa}`,
    corta: `${dd} · ${mm + 1} · ${aa}`,
  };
}
