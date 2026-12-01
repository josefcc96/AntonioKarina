"use client";

import { useState, type FormEvent } from "react";

type Props = {
  whatsapp: string;
  novio: string;
  novia: string;
  fechaLimite: string;
  maxPersonas: number;
};

const OPCIONES = [
  { valor: "si", texto: "Sí, ¡ahí estaré!" },
  { valor: "no", texto: "No podré asistir, pero los llevo en mi corazón" },
] as const;

type Valor = (typeof OPCIONES)[number]["valor"];

export function Rsvp({ whatsapp, novio, novia, fechaLimite, maxPersonas }: Props) {
  const [nombre, setNombre] = useState("");
  const [respuesta, setRespuesta] = useState<Valor | "">("");
  const [personas, setPersonas] = useState(1);
  const [sitio, setSitio] = useState("");
  const [error, setError] = useState("");
  const [estado, setEstado] = useState<"formulario" | "enviando" | "listo">("formulario");

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (nombre.trim().length < 2) return setError("Por favor escribe tu nombre.");
    if (!respuesta) return setError("Cuéntanos si podrás acompañarnos.");
    setError("");
    setEstado("enviando");

    try {
      const r = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, asiste: respuesta === "si", personas, sitio }),
      });
      const datos = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(datos.error || "No pudimos guardar tu respuesta.");
      setEstado("listo");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No pudimos guardar tu respuesta.");
      setEstado("formulario");
    }
  };

  const primerNombre = nombre.trim().split(" ")[0];

  if (estado === "listo") {
    const texto = [
      `Hola ${novio} y ${novia} 💍`,
      `Soy ${nombre.trim()}.`,
      respuesta === "si"
        ? `¡Confirmo mi asistencia! Seremos ${personas} ${personas === 1 ? "persona" : "personas"}.`
        : "No podré asistir, pero los llevo en mi corazón.",
    ].join("\n");
    const numero = whatsapp.replace(/\D/g, "");

    return (
      <div className="rsvp__gracias" role="status">
        <p className="rsvp__gracias-titulo">¡Gracias, {primerNombre}!</p>
        <p>
          {respuesta === "si"
            ? "Recibimos tu confirmación. ¡Te esperamos!"
            : "Recibimos tu respuesta. Gracias por avisarnos."}
        </p>
        {numero && (
          <a
            className="pildora pildora--oscura"
            href={`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Avisar también por WhatsApp
          </a>
        )}
        <button type="button" className="rsvp__cambiar" onClick={() => setEstado("formulario")}>
          Cambiar mi respuesta
        </button>
      </div>
    );
  }

  return (
    <form className="rsvp__form" onSubmit={enviar} noValidate>
      <label className="rsvp__label" htmlFor="rsvp-nombre">
        Tu nombre
      </label>
      <input
        id="rsvp-nombre"
        className="rsvp__input"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        autoComplete="name"
        maxLength={80}
      />

      {/* Campo trampa para bots: oculto para las personas. */}
      <input
        className="rsvp__trampa"
        name="sitio"
        tabIndex={-1}
        autoComplete="off"
        value={sitio}
        onChange={(e) => setSitio(e.target.value)}
        aria-hidden="true"
      />

      <fieldset className="rsvp__grupo">
        <legend className="rsvp__label">¿Podrás acompañarnos en nuestro gran día?</legend>
        {OPCIONES.map((op) => (
          <label key={op.valor} className={`rsvp__opcion ${respuesta === op.valor ? "rsvp__opcion--activa" : ""}`}>
            <input
              type="radio"
              name="asistencia"
              value={op.valor}
              checked={respuesta === op.valor}
              onChange={() => setRespuesta(op.valor)}
            />
            <span>{op.texto}</span>
          </label>
        ))}
      </fieldset>

      {respuesta === "si" && (
        <>
          <label className="rsvp__label" htmlFor="rsvp-personas">
            ¿Cuántas personas asistirán? (contándote)
          </label>
          <select
            id="rsvp-personas"
            className="rsvp__input rsvp__select"
            value={personas}
            onChange={(e) => setPersonas(Number(e.target.value))}
          >
            {Array.from({ length: maxPersonas }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "persona" : "personas"}
              </option>
            ))}
          </select>
        </>
      )}

      {error && (
        <p className="rsvp__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="rsvp__enviar" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Click aquí para confirmar"}
      </button>
      <p className="rsvp__nota">{fechaLimite}</p>
    </form>
  );
}
