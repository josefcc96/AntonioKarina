"use client";

import { useEffect, useState } from "react";
import { useMusica } from "./Musica";
import { Lirio } from "./Flores";

type Props = { novio: string; novia: string; iniciales: { novio: string; novia: string } };

/** Pantalla de entrada: un sobre sellado que se abre al tocarlo y arranca la música. */
export function Sobre({ novio, novia, iniciales }: Props) {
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
      <p className="intro__para">Una invitación especial para ti</p>
      <button type="button" className="sobre" onClick={abrir} aria-label="Abrir la invitación">
        <span className="sobre__fondo" />
        <span className="sobre__carta">
          <Lirio id="intro-l1" className="sobre__lirio sobre__lirio--1" />
          <Lirio id="intro-l2" className="sobre__lirio sobre__lirio--2" />
          <span className="sobre__carta-texto">
            {novio} <em>&amp;</em> {novia}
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
      <p className="intro__hint">Toca el sello para abrir</p>
    </div>
  );
}
