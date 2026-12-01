/** Íconos de línea (heredan el color del texto). */
type P = { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
});

export const IcoPin = ({ size = 16 }: P) => (
  <svg {...base(size)}>
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const IcoCalendario = ({ size = 16 }: P) => (
  <svg {...base(size)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
  </svg>
);

export const IcoExterno = ({ size = 16 }: P) => (
  <svg {...base(size)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const IcoCheck = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const IcoCorazon = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <path d="M12 21s-7-4.5-9-9.5C1.7 8 4 4.5 7.5 4.5c2 0 3.5 1.2 4.5 2.7 1-1.5 2.5-2.7 4.5-2.7C20 4.5 22.3 8 21 11.5c-2 5-9 9.5-9 9.5Z" />
  </svg>
);

export const IcoPersonas = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8" />
  </svg>
);

export const IcoReloj = ({ size = 16 }: P) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IcoSobre = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);

export const IcoFlecha = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IcoSol = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const IcoPiedra = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="8" height="8" rx="1" />
    <rect x="13" y="3" width="8" height="8" rx="1" />
    <rect x="3" y="13" width="8" height="8" rx="1" />
    <rect x="13" y="13" width="8" height="8" rx="1" />
  </svg>
);

export const IcoAbanico = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="M12 21 4 9a9 9 0 0 1 16 0Z" />
    <path d="M12 21V8M12 21 8 9.5M12 21l4-11.5" />
  </svg>
);

export const IcoAnillos = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <circle cx="9" cy="14" r="5.5" />
    <circle cx="15" cy="14" r="5.5" />
    <path d="m10 4 2-2 2 2-2 2.5Z" />
  </svg>
);

export const IcoCopas = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="M5 3h5l-.5 5a2.5 2.5 0 0 1-4 0Z" />
    <path d="M7.5 10.5V20M5 20h5" />
    <path d="M14 3h5l-.5 5a2.5 2.5 0 0 1-4 0Z" />
    <path d="M16.5 10.5V20M14 20h5" />
  </svg>
);

export const IcoBrindis = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="m4.5 6 4.6-1.6 1.2 4.5a2.4 2.4 0 0 1-3.9 1.4Z" />
    <path d="m8 10.6 2.4 8M8.5 19.5l4-1.2" />
    <path d="m19.5 6-4.6-1.6-1.2 4.5a2.4 2.4 0 0 0 3.9 1.4Z" />
    <path d="m16 10.6-2.4 8M15.5 19.5l-4-1.2" />
    <path d="M12 2v2M9.5 2.8l.8 1.4M14.5 2.8l-.8 1.4" />
  </svg>
);

export const IcoCena = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v5" />
    <path d="M17 21V3c-2 1.5-3 4-3 7v3h3" />
  </svg>
);

export const IcoBaile = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="17.5" cy="16" r="2.5" />
  </svg>
);

export const IcoFiesta = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="m4 20 4.5-12L16 15.5Z" />
    <path d="M14 4v2M19 9h2M17.5 5.5l1.5-1.5M12 8.5c1-1 1-2.5 0-3.5M15.5 12c1-1 2.5-1 3.5 0" />
  </svg>
);

export const IcoLuna = ({ size = 22 }: P) => (
  <svg {...base(size)}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    <path d="M17 3v3M15.5 4.5h3" />
  </svg>
);
