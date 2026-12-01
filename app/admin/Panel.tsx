"use client";

import { useMemo, useState, useTransition } from "react";
import type { Respuesta } from "@/lib/almacen";
import { borrarRespuesta } from "./acciones";
import s from "./admin.module.css";

type Filtro = "todos" | "si" | "no";

const fechaCorta = (iso: string) =>
  new Date(iso).toLocaleString("es-CO", {
    timeZone: "America/Bogota",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

const sinTildes = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export function Panel({ respuestas }: { respuestas: Respuesta[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [borrando, setBorrando] = useState<string | null>(null);
  const [, iniciar] = useTransition();

  const totales = useMemo(() => {
    const si = respuestas.filter((r) => r.asiste);
    return {
      si: si.length,
      no: respuestas.length - si.length,
      personas: si.reduce((n, r) => n + r.personas, 0),
      total: respuestas.length,
    };
  }, [respuestas]);

  const visibles = useMemo(() => {
    const q = sinTildes(busqueda.trim());
    return respuestas.filter(
      (r) =>
        (filtro === "todos" || (filtro === "si") === r.asiste) && (!q || sinTildes(r.nombre).includes(q)),
    );
  }, [respuestas, busqueda, filtro]);

  const eliminar = (r: Respuesta) => {
    if (!window.confirm(`¿Borrar la confirmación de ${r.nombre}? No se puede deshacer.`)) return;
    setBorrando(r.id);
    iniciar(async () => {
      try {
        await borrarRespuesta(r.id);
      } catch {
        window.alert("No se pudo borrar. Intenta de nuevo.");
      } finally {
        setBorrando(null);
      }
    });
  };

  return (
    <>
      <section className={s.totales} aria-label="Resumen">
        <div className={s.total}>
          <span className={s.totalNum}>{totales.personas}</span>
          <span className={s.totalEtq}>Personas que asisten</span>
        </div>
        <div className={s.total}>
          <span className={s.totalNum}>{totales.si}</span>
          <span className={s.totalEtq}>Confirmaron que sí</span>
        </div>
        <div className={s.total}>
          <span className={s.totalNum}>{totales.no}</span>
          <span className={s.totalEtq}>No asistirán</span>
        </div>
        <div className={s.total}>
          <span className={s.totalNum}>{totales.total}</span>
          <span className={s.totalEtq}>Respuestas</span>
        </div>
      </section>

      <div className={s.herramientas}>
        <input
          type="search"
          className={s.campo}
          placeholder="Buscar por nombre…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          aria-label="Buscar por nombre"
        />
        <div className={s.filtros} role="group" aria-label="Filtrar">
          {(
            [
              ["todos", "Todos"],
              ["si", "Asisten"],
              ["no", "No asisten"],
            ] as const
          ).map(([v, t]) => (
            <button
              key={v}
              type="button"
              className={`${s.filtro} ${filtro === v ? s.filtroActivo : ""}`}
              aria-pressed={filtro === v}
              onClick={() => setFiltro(v)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {visibles.length === 0 ? (
        <p className={s.vacio}>
          {respuestas.length === 0 ? "Aún no hay confirmaciones." : "No hay resultados con ese filtro."}
        </p>
      ) : (
        <ul className={s.lista}>
          {visibles.map((r) => (
            <li key={r.id} className={s.fila}>
              <div className={s.filaNombre}>
                <strong>{r.nombre}</strong>
                <span className={s.filaFecha}>{fechaCorta(r.fecha)}</span>
              </div>
              <span className={`${s.estado} ${r.asiste ? s.estadoSi : s.estadoNo}`}>
                {r.asiste ? `Asiste · ${r.personas} ${r.personas === 1 ? "persona" : "personas"}` : "No asiste"}
              </span>
              <button
                type="button"
                className={s.borrar}
                onClick={() => eliminar(r)}
                disabled={borrando === r.id}
                aria-label={`Borrar la confirmación de ${r.nombre}`}
              >
                {borrando === r.id ? "Borrando…" : "Borrar"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
