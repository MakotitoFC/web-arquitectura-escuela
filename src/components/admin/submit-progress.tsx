"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

/**
 * Botón de envío con barra de progreso. Debe ir dentro de un <form>.
 * Las Server Actions no informan el avance real de la subida, así que el
 * porcentaje es una estimación (según el peso de las imágenes) que avanza
 * hasta 95 % y se completa cuando el servidor responde.
 */
export function SubmitProgress({
  label,
  pendingLabel,
  disabled = false,
}: {
  label: string;
  pendingLabel: string;
  disabled?: boolean;
}) {
  const { pending, data } = useFormStatus();
  const [progress, setProgress] = useState(0);

  const bytes = data
    ? Array.from(data.values()).reduce<number>((sum, v) => sum + (v instanceof File ? v.size : 0), 0)
    : 0;

  // Un solo aviso: "Guardando…" mientras dura el envío. El éxito lo muestra
  // FlashToast (reemplazándolo) y los errores los muestran los formularios.
  const wasPending = useRef(false);
  useEffect(() => {
    if (pending) {
      wasPending.current = true;
      toast.loading("Guardando…", { id: "save" });
      return;
    }
    if (!wasPending.current) return;
    // Si el envío terminó y seguimos en esta pantalla (no hubo redirección ni
    // error mostrado), no dejamos el aviso "Guardando…" colgado.
    const timer = setTimeout(() => toast.dismiss("save"), 5000);
    return () => clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    if (!pending) {
      setProgress(0);
      return;
    }
    const tau = 1200 + (bytes / (1024 * 1024)) * 1500; // ms
    const start = performance.now();
    const timer = setInterval(() => {
      const elapsed = performance.now() - start;
      setProgress(Math.min(95, 95 * (1 - Math.exp(-elapsed / tau))));
    }, 100);
    return () => clearInterval(timer);
  }, [pending, bytes]);

  const hasImages = bytes > 0;

  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <Button type="submit" disabled={pending || disabled} className="w-fit">
        {pending ? pendingLabel : label}
      </Button>
      {pending && (
        <div className="flex flex-col gap-1.5" role="status" aria-live="polite">
          <Progress value={progress} />
          <p className="text-xs text-muted-foreground">
            {hasImages ? "Subiendo imágenes y guardando" : "Guardando"}… {Math.round(progress)}%
          </p>
        </div>
      )}
    </div>
  );
}
