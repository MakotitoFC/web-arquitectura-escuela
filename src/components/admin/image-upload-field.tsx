"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ImageOff, Trash2, Undo2, UploadCloud, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export function ImageUploadField({
  name,
  label,
  required,
  defaultImageUrl,
  error,
  removable,
}: {
  name: string;
  label: string;
  required?: boolean;
  defaultImageUrl?: string | null;
  error?: string;
  /** Permite eliminar la imagen ya guardada (campos opcionales). */
  removable?: boolean;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [removed, setRemoved] = useState(false);
  const [hasNewFile, setHasNewFile] = useState(false);
  const [preview, setPreview] = useState<string | null>(defaultImageUrl ?? null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [readProgress, setReadProgress] = useState<number | null>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setLocalError("Formato no permitido. Usa JPG, JPEG, PNG o WEBP.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setLocalError("La imagen supera el tamaño máximo permitido (5 MB).");
      event.target.value = "";
      return;
    }

    setLocalError(null);
    setRemoved(false);
    setHasNewFile(true);
    setReadProgress(0);
    const reader = new FileReader();
    reader.onprogress = (e) => {
      if (e.lengthComputable) setReadProgress((e.loaded / e.total) * 100);
    };
    reader.onload = () => {
      setPreview(URL.createObjectURL(file));
      setReadProgress(100);
      setTimeout(() => setReadProgress(null), 400);
    };
    reader.onerror = () => {
      setReadProgress(null);
      setLocalError("No se pudo leer la imagen.");
    };
    reader.readAsArrayBuffer(file);
  }

  function clearSelection() {
    if (inputRef.current) inputRef.current.value = "";
    setHasNewFile(false);
    setLocalError(null);
    setReadProgress(null);
    setPreview(defaultImageUrl ?? null);
  }

  function removeSaved() {
    clearSelection();
    setRemoved(true);
    setPreview(null);
  }

  function undoRemove() {
    setRemoved(false);
    setPreview(defaultImageUrl ?? null);
  }

  const displayedError = localError ?? error;
  const hasSaved = Boolean(defaultImageUrl);

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      <div
        className={cn(
          "relative flex items-center gap-4 rounded-md border border-dashed p-3 transition-colors",
          isDragging ? "border-primary bg-primary/5" : "border-input hover:bg-muted/40",
        )}
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-muted">
          {preview ? (
            <Image
              src={preview}
              alt={label}
              fill
              className="object-cover"
              unoptimized={preview.startsWith("blob:")}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageOff className="h-6 w-6" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5 font-medium text-foreground">
            <UploadCloud className="h-4 w-4" />
            Arrastra una imagen aquí o haz clic para seleccionar
          </div>
          <p className="text-xs">JPG, JPEG, PNG o WEBP. Máx. 5 MB.</p>
        </div>

        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleChange}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          onDrop={() => setIsDragging(false)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
      {removed && <input type="hidden" name={`remove_${name}`} value="1" />}
      {(hasNewFile || (removable && hasSaved)) && (
        <div className="flex flex-wrap gap-2">
          {hasNewFile && (
            <button
              type="button"
              onClick={clearSelection}
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted"
            >
              <X className="h-3.5 w-3.5" />
              {hasSaved ? "Descartar y volver a la imagen guardada" : "Quitar imagen seleccionada"}
            </button>
          )}
          {removable && hasSaved && !removed && !hasNewFile && (
            <button
              type="button"
              onClick={removeSaved}
              className="inline-flex items-center gap-1.5 rounded-md border border-destructive/40 px-2.5 py-1 text-xs font-medium text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Eliminar imagen
            </button>
          )}
          {removed && (
            <button
              type="button"
              onClick={undoRemove}
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted"
            >
              <Undo2 className="h-3.5 w-3.5" />
              Deshacer eliminación
            </button>
          )}
        </div>
      )}
      {removed && (
        <p className="text-xs text-muted-foreground">Se eliminará al guardar los cambios.</p>
      )}
      {readProgress !== null && (
        <div className="flex flex-col gap-1">
          <Progress value={readProgress} />
          <p className="text-xs text-muted-foreground">Cargando imagen… {Math.round(readProgress)}%</p>
        </div>
      )}
      {displayedError && <p className="text-sm text-destructive">{displayedError}</p>}
    </div>
  );
}
