"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { listenContentChanged } from "@/lib/live-content";

const POLL_MS = 60_000;

/**
 * Mantiene la página al día sin recargar:
 *  - al instante, cuando el panel admin (en otra pestaña del mismo navegador) guarda algo;
 *  - al volver a la pestaña;
 *  - y cada 60 s mientras la pestaña está visible (para otros visitantes).
 * router.refresh() solo pide los datos nuevos al servidor y conserva el estado de la página
 * (filtros, modal abierto…); no recarga todo.
 */
export function LiveRefresh() {
  const router = useRouter();

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };

    const stopListening = listenContentChanged(() => router.refresh());
    document.addEventListener("visibilitychange", refresh);
    const timer = setInterval(refresh, POLL_MS);

    return () => {
      stopListening();
      document.removeEventListener("visibilitychange", refresh);
      clearInterval(timer);
    };
  }, [router]);

  return null;
}
