"use client";

import { useEffect, useState } from "react";
import { IcoCheck } from "./Iconos";

/**
 * En el celular: botón fijo "Confirmar asistencia" después de la portada; se oculta al llegar al formulario.
 * En web no se ve, pero marca <html data-paso-portada> para que el botón del menú aparezca tras la portada.
 */
export function BotonFlotante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const portada = document.getElementById("inicio");
    const rsvp = document.getElementById("rsvp");
    const cuenta = document.getElementById("cuenta");
    if (!portada || !rsvp) return;
    let pasoPortada = false;
    const enFormulario = new Set<Element>();
    const actualizar = () => {
      setVisible(pasoPortada && enFormulario.size === 0);
      // En web, el "Confirmar asistencia" del menú aparece solo después de la portada.
      document.documentElement.toggleAttribute("data-paso-portada", pasoPortada);
    };

    const obsPortada = new IntersectionObserver(([e]) => {
      pasoPortada = !e.isIntersecting && e.boundingClientRect.top < 0;
      actualizar();
    });
    const obsFin = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) enFormulario.add(e.target);
        else enFormulario.delete(e.target);
      }
      actualizar();
    });
    obsPortada.observe(portada);
    obsFin.observe(rsvp);
    if (cuenta) obsFin.observe(cuenta);
    return () => {
      obsPortada.disconnect();
      obsFin.disconnect();
    };
  }, []);

  return (
    <a href="#rsvp" className={`flotante ${visible ? "flotante--visible" : ""}`} tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      <IcoCheck />
      Confirmar asistencia
    </a>
  );
}
