"use client";

import { useState } from "react";
import type { Respuesta } from "@/lib/almacen";
import { IcoCheck, IcoCorazon } from "./Iconos";

type Props = {
  id: string;
  nombre: string;
  cupos: number;
  respuesta: Respuesta | null;
  fechaLimite: string;
  /** WhatsApp de los novios (opcional) para avisar también por ahí. */
  whatsapp: string;
};

type Estado = "editando" | "enviando" | "listo";

/** Formulario de confirmación de una invitación personal con cupos. */
export function Rsvp({ id, nombre, cupos, respuesta, fechaLimite, whatsapp }: Props) {
  /** Invitación de una sola persona: los textos van en singular. */
  const uno = cupos === 1;
  const [estado, setEstado] = useState<Estado>(respuesta ? "listo" : "editando");
  const [guardada, setGuardada] = useState<Respuesta | null>(respuesta);
  const [asiste, setAsiste] = useState<boolean | null>(respuesta ? respuesta.asiste : null);
  const [personas, setPersonas] = useState(respuesta?.asiste ? respuesta.personas : Math.min(cupos, 2) || 1);
  const [nombres, setNombres] = useState(respuesta?.nombres ?? "");
  const [dieta, setDieta] = useState(respuesta?.dieta ?? "");
  const [cancion, setCancion] = useState(respuesta?.cancion ?? "");
  const [error, setError] = useState("");

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (asiste === null) {
      setError("Cuéntanos si podrán acompañarnos.");
      return;
    }
    setError("");
    setEstado("enviando");
    const sitio = String(new FormData(e.currentTarget).get("sitio") ?? "");
    try {
      const r = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, asiste, personas, nombres, dieta, cancion, sitio }),
      });
      const datos = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(datos.error || "No pudimos guardar tu respuesta. Intenta de nuevo.");
      setGuardada({ asiste, personas: asiste ? personas : 0, nombres, dieta, cancion, fecha: new Date().toISOString() });
      setEstado("listo");
      // El mensaje de gracias es más corto que el formulario: se lleva la vista a la tarjeta.
      requestAnimationFrame(() => document.getElementById("rsvp")?.scrollIntoView({ block: "start" }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No pudimos guardar tu respuesta.");
      setEstado("editando");
    }
  };

  if (estado === "listo" && guardada) {
    const texto = guardada.asiste
      ? uno
        ? `Hola, soy ${nombre}. ¡Confirmo mi asistencia a la boda! 💍`
        : `Hola, somos ${nombre}. ¡Confirmamos ${guardada.personas} ${guardada.personas === 1 ? "persona" : "personas"} para la boda! 💍`
      : uno
        ? `Hola, soy ${nombre}. Lamentablemente no podré asistir a la boda, pero los llevo en el corazón. 💛`
        : `Hola, somos ${nombre}. Lamentablemente no podremos asistir a la boda, pero los llevamos en el corazón. 💛`;
    return (
      <div className="rsvp__gracias">
        <h2 className="titulo titulo--rsvp">{guardada.asiste ? "¡Gracias!" : "Gracias"}</h2>
        <p className="rsvp__gracias-texto">
          {guardada.asiste ? (
            <>
              {uno ? (
                <>Recibimos tu confirmación. ¡Te esperamos!</>
              ) : (
                <>
                  Recibimos su confirmación: <strong>{guardada.personas} de {cupos}</strong>{" "}
                  {guardada.personas === 1 ? "persona asistirá" : "personas asistirán"}. ¡Los esperamos!
                </>
              )}
            </>
          ) : (
            <>
              {uno
                ? "Lamentamos que no puedas acompañarnos. Gracias por avisarnos, te llevamos en el corazón."
                : "Lamentamos que no puedan acompañarnos. Gracias por avisarnos, los llevamos en el corazón."}
            </>
          )}
        </p>
        <div className="rsvp__gracias-botones">
          {whatsapp && (
            <a
              className="boton boton--oliva boton--grande"
              href={`https://api.whatsapp.com/send?phone=${whatsapp}&text=${encodeURIComponent(texto)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Avisar también por WhatsApp
            </a>
          )}
          <button type="button" className="boton boton--linea" onClick={() => setEstado("editando")}>
            Cambiar mi respuesta
          </button>
        </div>
      </div>
    );
  }

  const opciones = Array.from({ length: cupos }, (_, i) => i + 1);

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <div className="formulario__cabeza">
        <h2 className="titulo titulo--confirmar">Confirmar asistencia</h2>
        <p className="formulario__limite">{fechaLimite}</p>
      </div>

      <div className="formulario__para">
        <div>
          <span className="versal">Invitación para</span>
          <strong>{nombre}</strong>
        </div>
        <div className="formulario__para-cupos">
          <strong>{cupos}</strong>
          <span className="versal">{cupos === 1 ? "lugar" : "lugares"}</span>
        </div>
      </div>

      <fieldset className="formulario__grupo">
        <legend className="formulario__etq">{uno ? "¿Podrás acompañarnos?" : "¿Podrán acompañarnos?"}</legend>
        <div className="opciones">
          <button type="button" className="opcion" aria-pressed={asiste === true} onClick={() => setAsiste(true)}>
            <IcoCheck />
            {uno ? "Sí, ¡ahí estaré!" : "Sí, ¡ahí estaremos!"}
          </button>
          <button type="button" className="opcion" aria-pressed={asiste === false} onClick={() => setAsiste(false)}>
            <IcoCorazon />
            {uno ? "No podré asistir" : "No podremos asistir"}
          </button>
        </div>
      </fieldset>

      {asiste && (
        <>
          {/* Con un solo lugar no hace falta preguntar cuántos ni los nombres. */}
          {!uno && (
          <fieldset className="formulario__grupo">
            <legend className="formulario__etq formulario__etq--fila">
              <span>¿Cuántos asistirán?</span>
              <span className="formulario__resumen">
                {personas} de {cupos} {cupos === 1 ? "lugar" : "lugares"}
              </span>
            </legend>
            <div className="cupos">
              {opciones.map((n) => (
                <button
                  key={n}
                  type="button"
                  className="cupo"
                  aria-pressed={personas === n}
                  aria-label={`${n} ${n === 1 ? "persona" : "personas"}`}
                  onClick={() => setPersonas(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          )}

          {!uno && (
          <div className="formulario__campo">
            <label className="formulario__etq" htmlFor="rsvp-nombres">
              Nombres de quienes asisten
            </label>
            <input
              id="rsvp-nombres"
              className="campo"
              value={nombres}
              onChange={(e) => setNombres(e.target.value)}
              placeholder="Ej.: Luis, Ana, Sofía"
              maxLength={300}
              autoComplete="off"
            />
          </div>
          )}

          <div className="formulario__doble">
            <div className="formulario__campo">
              <label className="formulario__etq" htmlFor="rsvp-dieta">
                Restricciones alimentarias
              </label>
              <input
                id="rsvp-dieta"
                className="campo"
                value={dieta}
                onChange={(e) => setDieta(e.target.value)}
                placeholder="Ej.: vegetariano, alergia al maní"
                maxLength={200}
              />
            </div>
            <div className="formulario__campo">
              <label className="formulario__etq" htmlFor="rsvp-cancion">
                ¿Qué canción no puede faltar? <small>(opcional)</small>
              </label>
              <input
                id="rsvp-cancion"
                className="campo"
                value={cancion}
                onChange={(e) => setCancion(e.target.value)}
                placeholder="Canción y artista"
                maxLength={120}
              />
            </div>
          </div>
        </>
      )}

      {/* Campo trampa para bots: oculto para personas. */}
      <input type="text" name="sitio" tabIndex={-1} autoComplete="off" className="trampa" aria-hidden="true" />

      {error && (
        <p className="formulario__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="boton boton--oliva boton--grande formulario__enviar" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Enviar respuesta"}
      </button>
    </form>
  );
}
