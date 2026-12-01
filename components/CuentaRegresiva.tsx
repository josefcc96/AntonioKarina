"use client";

import { useEffect, useState } from "react";

function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    minutos: Math.floor((s % 3600) / 60),
    segundos: s % 60,
  };
}

export function CuentaRegresiva({ fechaISO }: { fechaISO: string }) {
  const objetivo = new Date(fechaISO).getTime();
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    setAhora(Date.now());
    const t = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  if (ahora !== null && ahora >= objetivo) {
    return <p className="cuenta__llego">¡Llegó el gran día!</p>;
  }

  const p = ahora === null ? null : partes(objetivo - ahora);
  const items: [string, number | undefined][] = [
    ["Días", p?.dias],
    ["Horas", p?.horas],
    ["Min", p?.minutos],
    ["Seg", p?.segundos],
  ];

  return (
    <div className="cuenta" role="timer" aria-live="off">
      {items.map(([etiqueta, valor]) => (
        <div className="cuenta__item" key={etiqueta}>
          <span className="cuenta__num">{valor === undefined ? "--" : String(valor).padStart(2, "0")}</span>
          <span className="cuenta__etq">{etiqueta}</span>
        </div>
      ))}
    </div>
  );
}
