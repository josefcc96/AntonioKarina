"use client";

import { useEffect, useState } from "react";
import { IcoCheck } from "./Iconos";

/**
 * En el celular: botón fijo "Confirmar asistencia" durante toda la página; solo se aparta
 * mientras el formulario está en pantalla, para no tapar sus campos ni "Enviar respuesta".
 * En web no se ve, pero marca <html data-paso-portada> para que el botón del menú aparezca tras la portada.
 */
export function BotonFlotante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const portada = document.getElementById("inicio");
    const rsvp = document.getElementById("rsvp");
    if (!portada || !rsvp) return;

    // En web, el "Confirmar asistencia" del menú aparece solo después de la portada.
    const obsPortada = new IntersectionObserver(([e]) => {
      const pasoPortada = !e.isIntersecting && e.boundingClientRect.top < 0;
      document.documentElement.toggleAttribute("data-paso-portada", pasoPortada);
    });
    // El formulario cuenta como "en pantalla" cuando ya ocupa el tercio inferior, no apenas asoma.
    const obsFormulario = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), {
      rootMargin: "0px 0px -30% 0px",
    });
    obsPortada.observe(portada);
    obsFormulario.observe(rsvp);
    return () => {
      obsPortada.disconnect();
      obsFormulario.disconnect();
    };
  }, []);

  return (
    <a href="#rsvp" className={`flotante ${visible ? "flotante--visible" : ""}`} tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      <IcoCheck />
      Confirmar asistencia
    </a>
  );
}
