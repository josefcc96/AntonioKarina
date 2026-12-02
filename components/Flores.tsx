/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

/** Imágenes decorativas que viven en /public. */
export const IMG = {
  lirios: { src: "/lirios.webp", width: 588, height: 799 },
  follaje: { src: "/follaje.webp", width: 600, height: 800 },
  ovalo: { src: "/ovalo.webp", width: 902, height: 1120 },
  liriosFondo: { src: "/lirios_fondo.webp", width: 675, height: 1200 },
  textura: { src: "/textura.webp", width: 1880, height: 1240 },
  iglesia: { src: "/iglesia.webp", width: 832, height: 1248 },
  anturios: { src: "/anturios.webp", width: 640, height: 746 },
  bella: { src: "/bella.webp", width: 440, height: 676 },
  dama: { src: "/vestimenta-dama.webp", width: 353, height: 787 },
  caballero: { src: "/vestimenta-caballero.webp", width: 246, height: 787 },
};

type Props = {
  img: keyof typeof IMG;
  className?: string;
  style?: CSSProperties;
  /** Cargar de inmediato (solo para lo que se ve al abrir la página). */
  prioridad?: boolean;
};

/** Imagen decorativa (sin texto alternativo, no se puede arrastrar). */
export function Deco({ img, className = "", style, prioridad }: Props) {
  const i = IMG[img];
  return (
    <img
      src={i.src}
      width={i.width}
      height={i.height}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading={prioridad ? "eager" : "lazy"}
      decoding="async"
      className={`deco ${className}`}
      style={style}
    />
  );
}
