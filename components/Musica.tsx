"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type MusicaCtx = {
  sonando: boolean;
  disponible: boolean;
  alternar: () => void;
  reproducir: () => void;
};

const Ctx = createContext<MusicaCtx | null>(null);

/** Lo mínimo que usamos del reproductor de YouTube (IFrame Player API). */
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(s: number, permitir: boolean): void;
  unMute(): void;
  setVolume(v: number): void;
  getPlayerState(): number;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    opciones: {
      videoId: string;
      width: number;
      height: number;
      host?: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/** Carga una sola vez el script de la API de YouTube. */
let cargaYT: Promise<YTNamespace> | null = null;
function cargarYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  cargaYT ??= new Promise((resolver, rechazar) => {
    const anterior = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      anterior?.();
      if (window.YT) resolver(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => rechazar(new Error("No cargó YouTube"));
    document.head.appendChild(s);
  });
  return cargaYT;
}

type Props = {
  /** Archivo .mp3 en /public (se usa si no hay video de YouTube). */
  src: string | null;
  /** Id del video de YouTube (lo que va después de "watch?v="). */
  youtube: string | null;
  children: ReactNode;
};

export function MusicaProvider({ src, youtube, children }: Props) {
  const [sonando, setSonando] = useState(false);
  const [disponible, setDisponible] = useState(Boolean(youtube || src));
  const audio = useRef<HTMLAudioElement | null>(null);
  const yt = useRef<YTPlayer | null>(null);
  const ytListo = useRef(false);
  const pendiente = useRef(false);
  const contenedor = useRef<HTMLDivElement>(null);

  // ---- YouTube: el reproductor se prepara al cargar la página para que esté listo al abrir el sobre.
  useEffect(() => {
    if (!youtube || !contenedor.current) return;
    let cancelado = false;
    const el = document.createElement("div");
    contenedor.current.appendChild(el);
    cargarYouTube()
      .then((YT) => {
        if (cancelado) return;
        yt.current = new YT.Player(el, {
          videoId: youtube,
          width: 200,
          height: 200,
          host: "https://www.youtube-nocookie.com",
          playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, loop: 1, playlist: youtube },
          events: {
            onReady: () => {
              ytListo.current = true;
              if (pendiente.current) {
                pendiente.current = false;
                yt.current?.unMute();
                yt.current?.setVolume(70);
                yt.current?.playVideo();
              }
            },
            onStateChange: (e) => {
              // 1 = sonando, 2 = en pausa, 0 = terminó (vuelve a empezar).
              if (e.data === 1) setSonando(true);
              else if (e.data === 2) setSonando(false);
              else if (e.data === 0) {
                yt.current?.seekTo(0, true);
                yt.current?.playVideo();
              }
            },
            onError: () => {
              setDisponible(false);
              setSonando(false);
            },
          },
        });
      })
      .catch(() => setDisponible(false));
    return () => {
      cancelado = true;
      el.remove();
    };
  }, [youtube]);

  // ---- MP3 propio (solo si no hay YouTube).
  useEffect(() => {
    if (youtube || !src) return;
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
  }, [src, youtube]);

  const reproducir = useCallback(() => {
    if (yt.current && ytListo.current) {
      yt.current.unMute();
      yt.current.setVolume(70);
      yt.current.playVideo();
    } else if (youtube) {
      pendiente.current = true;
    } else {
      audio.current?.play().catch(() => setSonando(false));
    }
  }, [youtube]);

  const alternar = useCallback(() => {
    if (youtube) {
      if (!yt.current || !ytListo.current) return reproducir();
      if (yt.current.getPlayerState() === 1) yt.current.pauseVideo();
      else reproducir();
      return;
    }
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setSonando(false));
    else a.pause();
  }, [youtube, reproducir]);

  return (
    <Ctx.Provider value={{ sonando, disponible, alternar, reproducir }}>
      {children}
      {youtube && <div ref={contenedor} className="reproductor-oculto" aria-hidden="true" />}
    </Ctx.Provider>
  );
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
