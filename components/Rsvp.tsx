"use client";

import { useState, type FormEvent } from "react";

type Props = { whatsapp: string; novio: string; novia: string; fechaLimite: string };

const SI = "Sí, ¡ahí estaré!";
const NO = "No podré asistir, pero los llevo en mi corazón";

export function Rsvp({ whatsapp, novio, novia, fechaLimite }: Props) {
  const [nombre, setNombre] = useState("");
  const [respuesta, setRespuesta] = useState<string>("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return setError("Por favor escribe tu nombre.");
    if (!respuesta) return setError("Cuéntanos si podrás acompañarnos.");
    setError("");

    const texto = [
      `Hola ${novio} y ${novia} 💍`,
      `Soy ${nombre.trim()}.`,
      `¿Asistiré a la boda? ${respuesta}`,
      mensaje.trim() ? `Mensaje: ${mensaje.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const numero = whatsapp.replace(/\D/g, "");
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="rsvp__gracias">
        <p className="guion guion--sm">¡Gracias!</p>
        <p>Tu respuesta se abrió en WhatsApp. Solo falta que presiones enviar.</p>
        <button type="button" className="boton boton--claro" onClick={() => setEnviado(false)}>
          Volver al formulario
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

      <fieldset className="rsvp__grupo">
        <legend className="rsvp__label">¿Podrás acompañarnos en nuestro gran día?</legend>
        {[SI, NO].map((op) => (
          <label key={op} className={`rsvp__opcion ${respuesta === op ? "rsvp__opcion--activa" : ""}`}>
            <input
              type="radio"
              name="asistencia"
              value={op}
              checked={respuesta === op}
              onChange={() => setRespuesta(op)}
            />
            <span>{op}</span>
          </label>
        ))}
      </fieldset>

      <label className="rsvp__label" htmlFor="rsvp-mensaje">
        Un mensaje para los novios <span className="rsvp__opc">(opcional)</span>
      </label>
      <textarea
        id="rsvp-mensaje"
        className="rsvp__input rsvp__textarea"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        maxLength={400}
        rows={2}
      />

      {error && (
        <p className="rsvp__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="rsvp__enviar">
        Click aquí para confirmar
      </button>
      <p className="rsvp__nota">{fechaLimite}</p>
    </form>
  );
}
