"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ImageOff, Loader2, Trash2, Undo2, UploadCloud, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ACCEPTED_TYPES, compressImage, MAX_ORIGINAL_BYTES } from "@/lib/image-compress";
import { cn } from "@/lib/utils";

/**
 * Campo de una sola imagen. Al elegir la foto se comprime en el navegador
 * (WebP, máx. 1600 px) y se reemplaza en el input antes de enviar el formulario.
 * Si se indica `thumbName`, también envía una miniatura en ese campo.
 */
export function ImageUploadField({
  name,
  thumbName,
  label,
  required,
  defaultImageUrl,
  error,
  removable,
  onBusyChange,
}: {
  name: string;
  thumbName?: string;
  label: string;
  required?: boolean;
  defaultImageUrl?: string | null;
  error?: string;
  /** Permite eliminar la imagen ya guardada (solo si la imagen es opcional). */
  removable?: boolean;
  onBusyChange?: (busy: boolean) => void;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const thumbRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(defaultImageUrl ?? null);
  const [hasNewFile, setHasNewFile] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [removed, setRemoved] = useState(false);

  function setBusy(value: boolean) {
    setProcessing(value);
    onBusyChange?.(value);
  }

  function setInputFiles(input: HTMLInputElement | null, file: File | null) {
    if (!input) return;
    const dt = new DataTransfer();
    if (file) dt.items.add(file);
    input.files = dt.files;
  }

  function clearSelection() {
    setInputFiles(inputRef.current, null);
    setInputFiles(thumbRef.current, null);
    setHasNewFile(false);
    setLocalError(null);
    setPreview(defaultImageUrl ?? null);
  }

  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setLocalError("Formato no permitido. Usa JPG, JPEG, PNG o WEBP.");
      clearSelection();
      return;
    }
    if (file.size > MAX_ORIGINAL_BYTES) {
      setLocalError("La imagen es demasiado grande (máx. 25 MB).");
      clearSelection();
      return;
    }

    setLocalError(null);
    setRemoved(false);
    setBusy(true);
    try {
      const { full, thumb } = await compressImage(file);
      setInputFiles(inputRef.current, full);
      setInputFiles(thumbRef.current, thumb);
      setPreview(URL.createObjectURL(thumb));
      setHasNewFile(true);
    } catch {
      setLocalError("No se pudo procesar la imagen.");
      clearSelection();
    } finally {
      setBusy(false);
    }
  }

  const displayedError = localError ?? error;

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
          {processing ? (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : preview ? (
            <Image
              src={preview}
              alt={label}
              fill
              sizes="80px"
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
          <p className="text-xs">JPG, PNG o WEBP. Se optimiza automáticamente.</p>
        </div>

        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          onDrop={() => setIsDragging(false)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
      {thumbName && <input ref={thumbRef} type="file" name={thumbName} hidden tabIndex={-1} />}

      {processing && (
        <div className="flex flex-col gap-1">
          <Progress className="animate-pulse" value={60} />
          <p className="text-xs text-muted-foreground">Optimizando imagen…</p>
        </div>
      )}

      {hasNewFile && !processing && (
        <button
          type="button"
          onClick={clearSelection}
          className="inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted"
        >
          <X className="h-3.5 w-3.5" />
          {defaultImageUrl ? "Descartar y volver a la imagen guardada" : "Quitar imagen seleccionada"}
        </button>
      )}
      {removed && <input type="hidden" name={`remove_${name}`} value="1" />}
      {removable && defaultImageUrl && !hasNewFile && !processing && (
        <button
          type="button"
          onClick={() => {
            setRemoved((v) => !v);
            setPreview(removed ? defaultImageUrl : null);
          }}
          className="inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted"
        >
          {removed ? <Undo2 className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
          {removed ? "Deshacer eliminación" : "Eliminar imagen"}
        </button>
      )}
      {displayedError && <p className="text-sm text-destructive">{displayedError}</p>}
    </div>
  );
}
