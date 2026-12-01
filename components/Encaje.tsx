import type { ReactNode } from "react";

/** Marco ovalado de encaje con el contenido centrado dentro. */
export function Encaje({ children }: { children: ReactNode }) {
  const cx = 150;
  const cy = 190;
  const rx = 124;
  const ry = 164;

  const anillo = (n: number, dx: number, dy: number) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i / n) * Math.PI * 2;
      return {
        x: +(cx + (rx + dx) * Math.cos(t)).toFixed(2),
        y: +(cy + (ry + dy) * Math.sin(t)).toFixed(2),
      };
    });

  const festones = anillo(70, 8, 8);
  const calados = anillo(70, 8, 8);
  const puntos = anillo(110, -8, -8);
  const petalos = anillo(35, -20, -20);

  return (
    <div className="encaje">
      <svg viewBox="0 0 300 380" className="encaje__svg" aria-hidden="true" focusable="false">
        <defs>
          <filter id="encaje-sombra" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#1d1f17" floodOpacity="0.35" />
          </filter>
        </defs>
        <g filter="url(#encaje-sombra)">
          {festones.map((p, i) => (
            <circle key={`f${i}`} cx={p.x} cy={p.y} r="11" fill="#f7f4ec" />
          ))}
          <ellipse cx={cx} cy={cy} rx={rx + 4} ry={ry + 4} fill="#f7f4ec" />
        </g>
        {calados.map((p, i) => (
          <circle key={`c${i}`} cx={p.x} cy={p.y} r="3.2" fill="#ddd6c4" />
        ))}
        <ellipse cx={cx} cy={cy} rx={rx - 2} ry={ry - 2} fill="none" stroke="#e4ddca" strokeWidth="1" />
        {puntos.map((p, i) => (
          <circle key={`p${i}`} cx={p.x} cy={p.y} r="1.6" fill="#d8d0bc" />
        ))}
        {petalos.map((p, i) => (
          <ellipse
            key={`e${i}`}
            cx={p.x}
            cy={p.y}
            rx="4.5"
            ry="2"
            fill="none"
            stroke="#e2dbc8"
            strokeWidth="0.8"
            transform={`rotate(${(i / petalos.length) * 360 + 90} ${p.x} ${p.y})`}
          />
        ))}
        <ellipse cx={cx} cy={cy} rx={rx - 28} ry={ry - 28} fill="#fbf9f4" stroke="#ebe5d6" strokeWidth="1" />
      </svg>
      <div className="encaje__contenido">{children}</div>
    </div>
  );
}
