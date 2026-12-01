"use client";

import { useEffect, useState } from "react";
import { useMusica } from "./Musica";
import { Deco } from "./Flores";
import { IcoPersonas } from "./Iconos";

type Props = {
  /** Nombre de la invitación personal; null en la página general. */
  para: string | null;
  cupos: number | null;
  iniciales: { novio: string; novia: string };
  pie: string;
};

/** Pantalla de entrada: un sobre sellado (personalizado) que se abre al tocarlo y arranca la música. */
export function Sobre({ para, cupos, iniciales, pie }: Props) {
  const { reproducir } = useMusica();
  const [estado, setEstado] = useState<"cerrado" | "abriendo" | "abierto">("cerrado");

  useEffect(() => {
    document.documentElement.classList.toggle("bloqueado", estado !== "abierto");
    return () => document.documentElement.classList.remove("bloqueado");
  }, [estado]);

  const abrir = () => {
    if (estado !== "cerrado") return;
    reproducir();
    setEstado("abriendo");
    window.setTimeout(() => setEstado("abierto"), 1900);
  };

  if (estado === "abierto") return null;

  return (
    <div className={`intro intro--${estado}`}>
      <Deco img="lirios" className="intro__lirios intro__lirios--1" prioridad />
      <Deco img="lirios" className="intro__lirios intro__lirios--2" prioridad />

      <div className="intro__para">
        <p className="versal">{para ? "Una invitación especial para" : "Una invitación especial"}</p>
        <p className="intro__nombre">{para ?? "para ti"}</p>
      </div>

      <button type="button" className="sobre" onClick={abrir} aria-label="Abrir la invitación">
        <span className="sobre__fondo" />
        <span className="sobre__carta">
          <span className="sobre__carta-texto">
            {iniciales.novio} <em>&amp;</em> {iniciales.novia}
          </span>
        </span>
        <span className="sobre__frente" />
        <span className="sobre__solapa" />
        <span className="sello">
          <span>
            {iniciales.novio}
            <em>&amp;</em>
            {iniciales.novia}
          </span>
        </span>
      </button>

      <div className="intro__pie">
        {cupos && (
          <span className="pastilla">
            <IcoPersonas size={18} />
            Hemos reservado <strong>{cupos === 1 ? "1 lugar" : `${cupos} lugares`}</strong> para {cupos === 1 ? "ti" : "ustedes"}
          </span>
        )}
        <p className="versal intro__hint">Toca el sello para abrir</p>
        <p className="intro__fecha">{pie}</p>
      </div>
    </div>
  );
}
