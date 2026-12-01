import type { CSSProperties } from "react";

type LirioProps = {
  className?: string;
  style?: CSSProperties;
  id: string;
};

/** Cartucho (calla lily) ilustrado en SVG. */
export function Lirio({ className, style, id }: LirioProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 260"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-espata`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdfcf7" />
          <stop offset="55%" stopColor="#f1f0e4" />
          <stop offset="85%" stopColor="#cdd6b2" />
          <stop offset="100%" stopColor="#7f9553" />
        </linearGradient>
        <linearGradient id={`${id}-garganta`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dfe3cc" />
          <stop offset="100%" stopColor="#b9c49a" />
        </linearGradient>
        <linearGradient id={`${id}-tallo`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6f8a45" />
          <stop offset="60%" stopColor="#8ea562" />
          <stop offset="100%" stopColor="#5d7638" />
        </linearGradient>
      </defs>
      <path
        d="M60 150 C58 190 63 222 57 260"
        stroke={`url(#${id}-tallo)`}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M60 150 C44 128 30 96 30 66 C30 40 42 22 58 14 C72 8 92 6 106 2 C97 14 93 26 91 40 C88 80 78 118 60 150 Z"
        fill={`url(#${id}-espata)`}
      />
      <path
        d="M40 58 C46 34 70 22 94 12 C85 30 76 50 67 72 C58 76 46 71 40 58 Z"
        fill={`url(#${id}-garganta)`}
      />
      <path d="M63 66 C65 52 70 42 75 34 C78 41 73 55 67 70 Z" fill="#e7c766" />
      <path
        d="M30 66 C36 52 50 41 66 37 C57 50 53 64 55 82 C45 82 34 75 30 66 Z"
        fill="#fbfaf3"
      />
      <path
        d="M58 14 C72 8 92 6 106 2"
        stroke="#e4e6d4"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M36 92 C42 112 50 130 60 150"
        stroke="#c3cca6"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}

type RamoProps = { className?: string; id: string; variante?: "a" | "b" };

/** Pequeño ramo de cartuchos y hojas, para decorar esquinas de tarjetas. */
export function Ramo({ className, id, variante = "a" }: RamoProps) {
  const lirios =
    variante === "a"
      ? [
          { x: 10, r: -38, s: 0.85 },
          { x: 70, r: -12, s: 1 },
          { x: 130, r: 18, s: 0.9 },
          { x: 180, r: 42, s: 0.75 },
        ]
      : [
          { x: 30, r: -28, s: 0.95 },
          { x: 95, r: 6, s: 0.8 },
          { x: 150, r: 34, s: 0.9 },
        ];
  return (
    <div className={`ramo ${className ?? ""}`} aria-hidden="true">
      <svg className="ramo__hojas" viewBox="0 0 260 160" focusable="false">
        <path d="M40 160 C60 110 110 70 170 40 C130 80 100 120 90 160 Z" fill="#5f7a3a" />
        <path d="M210 160 C200 120 170 80 120 50 C160 70 190 110 230 160 Z" fill="#4c6530" />
        <path d="M120 160 C118 120 126 80 150 30 C146 80 142 120 150 160 Z" fill="#6d8946" />
      </svg>
      {lirios.map((l, i) => (
        <Lirio
          key={i}
          id={`${id}-${i}`}
          className="ramo__lirio"
          style={{
            left: `${((l.x / 260) * 100).toFixed(1)}%`,
            transform: `rotate(${l.r}deg) scale(${l.s})`,
          }}
        />
      ))}
    </div>
  );
}
