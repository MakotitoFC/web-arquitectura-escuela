"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { setImageRequired } from "@/lib/actions/settings";
import type { ImageSection } from "@/lib/settings";

const ROWS: { section: ImageSection; label: string; hint: string }[] = [
  {
    section: "news",
    label: "Imagen obligatoria en noticias",
    hint: "Si lo apagas, se pueden publicar noticias sin foto (se muestra una imagen por defecto).",
  },
  {
    section: "gallery",
    label: "Imágenes obligatorias en galerías",
    hint: "Si lo apagas, se pueden crear galerías sin fotos (se muestra una imagen por defecto).",
  },
];

export function ImageSwitches({ initial }: { initial: Record<ImageSection, boolean> }) {
  const [values, setValues] = useState(initial);
  const [isPending, startTransition] = useTransition();

  function change(section: ImageSection, checked: boolean) {
    const previous = values[section];
    setValues((v) => ({ ...v, [section]: checked }));
    startTransition(async () => {
      const result = await setImageRequired(section, checked);
      if (result.error) {
        setValues((v) => ({ ...v, [section]: previous }));
        toast.error(result.error);
        return;
      }
      toast.success("Configuración guardada.");
    });
  }

  return (
    <div className="divide-y rounded-lg border">
      {ROWS.map((row) => (
        <div key={row.section} className="flex items-start justify-between gap-4 p-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor={`switch-${row.section}`} className="text-sm font-medium">
              {row.label}
            </Label>
            <p className="text-xs text-muted-foreground">{row.hint}</p>
          </div>
          <Switch
            id={`switch-${row.section}`}
            checked={values[row.section]}
            disabled={isPending}
            onCheckedChange={(checked) => change(row.section, checked)}
          />
        </div>
      ))}
    </div>
  );
}
