"use client";

import { useEffect } from "react";
import { IcoLuna, IcoSol } from "./Iconos";

/** Color de la barra del navegador en cada tema (igual al fondo de la página). */
const COLOR_BARRA = { claro: "#dcdbd3", oscuro: "#1a1b16" };

type Tema = keyof typeof COLOR_BARRA;

function temaActual(): Tema {
  return document.documentElement.dataset.tema === "oscuro" ? "oscuro" : "claro";
}

function pintarBarra(tema: Tema) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.content = COLOR_BARRA[tema];
  });
}

type Props = { className?: string; conTexto?: boolean };

/** Botón de sol/luna: cambia entre modo claro y oscuro y recuerda la elección en este dispositivo. */
export function BotonTema({ className = "", conTexto = false }: Props) {
  // Si la persona ya había elegido un tema distinto al del dispositivo, la barra del navegador lo sigue.
  useEffect(() => {
    try {
      if (localStorage.getItem("tema")) pintarBarra(temaActual());
    } catch {
      /* sin almacenamiento: se queda con el tema del dispositivo */
    }
  }, []);

  const alternar = () => {
    const nuevo: Tema = temaActual() === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    pintarBarra(nuevo);
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      /* modo privado: el cambio vale solo para esta visita */
    }
  };

  return (
    <button
      type="button"
      className={`tema ${conTexto ? "tema--texto" : ""} ${className}`}
      onClick={alternar}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Modo claro / oscuro"
    >
      <span className="tema__luna" aria-hidden="true">
        <IcoLuna size={18} />
      </span>
      <span className="tema__sol" aria-hidden="true">
        <IcoSol size={18} />
      </span>
      {conTexto && (
        <>
          <span className="tema__a-oscuro">Ver en modo oscuro</span>
          <span className="tema__a-claro">Ver en modo claro</span>
        </>
      )}
    </button>
  );
}
