"use client";

import { useEffect, useState } from "react";
import { IcoReloj } from "./Iconos";

function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    minutos: Math.floor((s % 3600) / 60),
    segundos: s % 60,
  };
}

/** Hora actual que se actualiza cada `cada` ms (null hasta montar, para no desajustar el HTML del servidor). */
function useAhora(cada: number) {
  const [ahora, setAhora] = useState<number | null>(null);
  useEffect(() => {
    setAhora(Date.now());
    const t = window.setInterval(() => setAhora(Date.now()), cada);
    return () => window.clearInterval(t);
  }, [cada]);
  return ahora;
}

export function CuentaRegresiva({ fechaISO, variante = "oscura" }: { fechaISO: string; variante?: "oscura" | "clara" }) {
  const objetivo = new Date(fechaISO).getTime();
  const ahora = useAhora(1000);

  if (ahora !== null && ahora >= objetivo) {
    return <p className="cuenta__llego">¡Llegó el gran día!</p>;
  }

  const p = ahora === null ? null : partes(objetivo - ahora);
  const items: [string, number | undefined][] = [
    [p?.dias === 1 ? "Día" : "Días", p?.dias],
    ["Horas", p?.horas],
    ["Min", p?.minutos],
    ["Seg", p?.segundos],
  ];

  return (
    <div className={`cuenta cuenta--${variante}`} role="timer" aria-live="off" aria-label="Cuenta regresiva para la boda">
      {items.map(([etiqueta, valor], i) => (
        <div className="cuenta__item" key={i}>
          <span className="cuenta__num">
            {valor === undefined ? "--" : i === 0 ? String(valor) : String(valor).padStart(2, "0")}
          </span>
          <span className="cuenta__etq">{etiqueta}</span>
        </div>
      ))}
    </div>
  );
}

/** Pastilla "Faltan N días". */
export function DiasRestantes({ fechaISO, className = "" }: { fechaISO: string; className?: string }) {
  const ahora = useAhora(60_000);
  const objetivo = new Date(fechaISO).getTime();
  if (ahora === null) return <span className={`pastilla ${className}`} style={{ visibility: "hidden" }}>·</span>;
  const dias = Math.ceil((objetivo - ahora) / 86_400_000);
  return (
    <span className={`pastilla ${className}`}>
      <IcoReloj />
      {dias > 1 ? (
        <>
          Faltan <strong>{dias} días</strong>
        </>
      ) : dias === 1 ? (
        <strong>¡Es mañana!</strong>
      ) : (
        <strong>¡Llegó el gran día!</strong>
      )}
    </span>
  );
}
