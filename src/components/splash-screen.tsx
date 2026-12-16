"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const MIN_VISIBLE_MS = 600; // evita un parpadeo si la página carga muy rápido
const FADE_MS = 500;

/**
 * Pantalla de carga inicial: logo centrado con un anillo giratorio alrededor.
 * Va en el HTML del servidor, así que se ve desde el primer instante y se
 * retira (con desvanecido) cuando la página terminó de cargar.
 */
export function SplashScreen() {
  const [phase, setPhase] = useState<"visible" | "hiding" | "gone">("visible");

  useEffect(() => {
    const startedAt = performance.now();
    const timers: ReturnType<typeof setTimeout>[] = [];

    const hide = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt));
      timers.push(
        setTimeout(() => {
          setPhase("hiding");
          timers.push(setTimeout(() => setPhase("gone"), FADE_MS));
        }, wait),
      );
    };

    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });

    return () => {
      window.removeEventListener("load", hide);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      role="status"
      aria-label="Cargando"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#f5f3ee] transition-opacity ease-out ${
        phase === "hiding" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div className="relative flex h-40 w-40 items-center justify-center">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 160 160" aria-hidden="true">
          <circle cx="80" cy="80" r="74" fill="none" stroke="rgba(13,13,13,0.08)" strokeWidth="4" />
          <circle
            cx="80"
            cy="80"
            r="74"
            fill="none"
            stroke="#d94e5a"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="120 345"
            className="origin-center animate-spin [animation-duration:1.1s]"
          />
        </svg>
        <Image
          src="/arqui-logo-sf.webp"
          alt="Escuela de Arquitectura y Urbanismo"
          width={96}
          height={96}
          priority
          className="h-24 w-24 object-contain"
        />
      </div>
    </div>
  );
}
