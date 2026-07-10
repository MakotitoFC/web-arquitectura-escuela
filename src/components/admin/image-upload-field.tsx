"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ImageOff, UploadCloud } from "lucide-react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export function ImageUploadField({
  name,
  label,
  required,
  defaultImageUrl,
  error,
}: {
  name: string;
  label: string;
  required?: boolean;
  defaultImageUrl?: string | null;
  error?: string;
}) {
  const id = useId();
  const [preview, setPreview] = useState<string | null>(defaultImageUrl ?? null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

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
    setPreview(URL.createObjectURL(file));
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
      {displayedError && <p className="text-sm text-destructive">{displayedError}</p>}
    </div>
  );
}
