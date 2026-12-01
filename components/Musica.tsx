"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type MusicaCtx = {
  sonando: boolean;
  disponible: boolean;
  alternar: () => void;
  reproducir: () => void;
};

const Ctx = createContext<MusicaCtx | null>(null);

export function MusicaProvider({ src, children }: { src: string; children: ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [sonando, setSonando] = useState(false);
  const [disponible, setDisponible] = useState(true);

  useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = "none";
    a.volume = 0.6;
    const onPlay = () => setSonando(true);
    const onPause = () => setSonando(false);
    const onError = () => {
      setDisponible(false);
      setSonando(false);
    };
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("error", onError);
    audio.current = a;
    return () => {
      a.pause();
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("error", onError);
    };
  }, [src]);

  const reproducir = useCallback(() => {
    audio.current?.play().catch(() => setSonando(false));
  }, []);

  const alternar = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setSonando(false));
    else a.pause();
  }, []);

  return <Ctx.Provider value={{ sonando, disponible, alternar, reproducir }}>{children}</Ctx.Provider>;
}

export function useMusica() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMusica debe usarse dentro de MusicaProvider");
  return c;
}

/** Disco de vinilo "Dale play" que controla la música de fondo. */
export function DiscoMusica() {
  const { sonando, disponible, alternar } = useMusica();
  return (
    <button
      type="button"
      className={`disco ${sonando ? "disco--girando" : ""}`}
      onClick={disponible ? alternar : undefined}
      aria-disabled={!disponible}
      aria-pressed={sonando}
      aria-label={sonando ? "Pausar la música" : "Reproducir la música"}
    >
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="vinilo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2b2b2b" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </radialGradient>
          <path id="arco-disco" d="M 22 60 A 38 38 0 0 1 98 60" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="url(#vinilo)" />
        {[50, 44, 38].map((r) => (
          <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="#3a3a3a" strokeWidth="0.6" />
        ))}
        <text className="disco__texto">
          <textPath href="#arco-disco" startOffset="50%" textAnchor="middle">
            DALE PLAY
          </textPath>
        </text>
        <circle cx="60" cy="60" r="20" fill="#f5f1e8" />
        <circle cx="60" cy="60" r="17" fill="none" stroke="#1a1a1a" strokeWidth="1.4" />
        {sonando ? (
          <g fill="#1a1a1a">
            <rect x="53" y="52" width="4.5" height="16" rx="1" />
            <rect x="62.5" y="52" width="4.5" height="16" rx="1" />
          </g>
        ) : (
          <path
            d="M56 51 v13.5 a3.6 3.6 0 1 1 -2.2 -3.3 V54 l11 -2.6 v10.6 a3.6 3.6 0 1 1 -2.2 -3.3 V49 Z"
            fill="#1a1a1a"
          />
        )}
      </svg>
    </button>
  );
}
