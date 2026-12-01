"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Hace aparecer suavemente su contenido cuando entra en pantalla. */
export function Aparecer({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`aparecer ${className}`}>
      {children}
    </div>
  );
}
