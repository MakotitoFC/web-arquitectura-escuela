"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { notifyContentChanged } from "@/lib/live-content";

const MESSAGES: Record<string, string> = {
  created: "Publicado correctamente.",
  updated: "Cambios guardados correctamente.",
};

/**
 * Muestra el aviso de éxito tras guardar. La acción redirige a la lista con
 * `?ok=created|updated`; aquí se muestra el toast y se limpia la dirección.
 */
export function FlashToast() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const ok = params.get("ok");

  useEffect(() => {
    if (!ok || !MESSAGES[ok]) return;
    toast.success(MESSAGES[ok], { id: "save" }); // reemplaza el "Guardando…"
    notifyContentChanged(); // la web abierta en otra pestaña se actualiza sola
    const next = new URLSearchParams(params.toString());
    next.delete("ok");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [ok, params, pathname, router]);

  return null;
}
