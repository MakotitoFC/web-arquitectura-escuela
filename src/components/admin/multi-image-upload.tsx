"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImageOff, Star, Trash2, UploadCloud } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  ACCEPTED_TYPES,
  compressImage,
  MAX_ORIGINAL_BYTES,
} from "@/lib/image-compress";
import { cn } from "@/lib/utils";

export type ExistingImage = { path: string; url: string };

type Item =
  | { key: string; kind: "existing"; path: string; url: string }
  | {
      key: string;
      kind: "new";
      name: string;
      status: "compressing" | "ready" | "error";
      full?: File;
      thumb?: File;
      preview?: string;
      error?: string;
    };

export const MAX_GALLERY_IMAGES = 10;

/**
 * Subida múltiple de imágenes. Comprime cada foto en el navegador y las envía
 * con el formulario en los campos ocultos `images`, `thumbs` y `order`.
 * La primera imagen de la lista es la portada.
 */
export function MultiImageUpload({
  existing = [],
  max = MAX_GALLERY_IMAGES,
  required = true,
  onBusyChange,
}: {
  required?: boolean;
  existing?: ExistingImage[];
  max?: number;
  onBusyChange?: (busy: boolean) => void;
}) {
  const [items, setItems] = useState<Item[]>(() =>
    existing.map((e) => ({ key: e.path, kind: "existing", path: e.path, url: e.url })),
  );
  const [message, setMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const imagesInput = useRef<HTMLInputElement>(null);
  const thumbsInput = useRef<HTMLInputElement>(null);
  const counter = useRef(0);

  const busy = items.some((i) => i.kind === "new" && i.status === "compressing");
  useEffect(() => onBusyChange?.(busy), [busy, onBusyChange]);

  // Sincroniza los inputs ocultos con las imágenes nuevas listas, en orden.
  const readyNew = items.filter(
    (i): i is Extract<Item, { kind: "new" }> => i.kind === "new" && i.status === "ready",
  );
  useEffect(() => {
    const full = new DataTransfer();
    const thumbs = new DataTransfer();
    readyNew.forEach((i) => {
      full.items.add(i.full!);
      thumbs.items.add(i.thumb!);
    });
    if (imagesInput.current) imagesInput.current.files = full.files;
    if (thumbsInput.current) thumbsInput.current.files = thumbs.files;
  });

  // Orden final: ruta existente o "n:<posición entre las nuevas>".
  let newIndex = 0;
  const order = items.flatMap((i) => {
    if (i.kind === "existing") return [i.path];
    if (i.status !== "ready") return [];
    return [`n:${newIndex++}`];
  });

  useEffect(
    () => () => items.forEach((i) => i.kind === "new" && i.preview && URL.revokeObjectURL(i.preview)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  async function addFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    if (files.length === 0) return;
    setMessage(null);

    const room = max - items.length;
    if (room <= 0) {
      setMessage(`Máximo ${max} imágenes por galería.`);
      return;
    }
    const accepted = files.slice(0, room);
    if (files.length > room) {
      setMessage(`Solo caben ${room} imagen(es) más; se ignoraron ${files.length - room}.`);
    }

    const pending: Item[] = [];
    const toProcess: { key: string; file: File }[] = [];
    for (const file of accepted) {
      const key = `new-${counter.current++}`;
      if (!ACCEPTED_TYPES.includes(file.type)) {
        pending.push({ key, kind: "new", name: file.name, status: "error", error: "Formato no permitido (usa JPG, PNG o WEBP)." });
      } else if (file.size > MAX_ORIGINAL_BYTES) {
        pending.push({ key, kind: "new", name: file.name, status: "error", error: "La imagen es demasiado grande (máx. 25 MB)." });
      } else {
        pending.push({ key, kind: "new", name: file.name, status: "compressing" });
        toProcess.push({ key, file });
      }
    }
    setItems((prev) => [...prev, ...pending]);

    // Comprime en paralelo; cada foto se actualiza al terminar.
    await Promise.all(
      toProcess.map(async ({ key, file }) => {
        try {
          const { full, thumb } = await compressImage(file);
          const preview = URL.createObjectURL(thumb);
          setItems((prev) =>
            prev.map((i) => (i.key === key && i.kind === "new" ? { ...i, status: "ready", full, thumb, preview } : i)),
          );
        } catch {
          setItems((prev) =>
            prev.map((i) =>
              i.key === key && i.kind === "new" ? { ...i, status: "error", error: "No se pudo procesar la imagen." } : i,
            ),
          );
        }
      }),
    );
  }

  function remove(key: string) {
    setItems((prev) => {
      const target = prev.find((i) => i.key === key);
      if (target?.kind === "new" && target.preview) URL.revokeObjectURL(target.preview);
      return prev.filter((i) => i.key !== key);
    });
    setMessage(null);
  }

  function makeCover(key: string) {
    setItems((prev) => {
      const target = prev.find((i) => i.key === key);
      return target ? [target, ...prev.filter((i) => i.key !== key)] : prev;
    });
  }

  const hasCover = items.some((i) => i.kind === "existing" || i.status === "ready");

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Label>
          Imágenes {required && <span className="text-destructive">*</span>}
        </Label>
        <span className="text-xs text-muted-foreground">
          {items.length} / {max}
        </span>
      </div>

      <div
        className={cn(
          "relative flex flex-col items-center justify-center gap-1 rounded-md border border-dashed p-6 text-center transition-colors",
          isDragging ? "border-primary bg-primary/5" : "border-input hover:bg-muted/40",
          items.length >= max && "pointer-events-none opacity-50",
        )}
      >
        <UploadCloud className="h-6 w-6 text-muted-foreground" />
        <p className="text-sm font-medium">Arrastra tus imágenes aquí o haz clic para seleccionarlas</p>
        <p className="text-xs text-muted-foreground">
          Puedes elegir varias a la vez. JPG, PNG o WEBP; se optimizan automáticamente.
        </p>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          onChange={(e) => {
            void addFiles(e.target.files ?? []);
            e.target.value = ""; // permite volver a elegir el mismo archivo
          }}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          onDrop={() => setIsDragging(false)}
          aria-label="Seleccionar imágenes"
        />
      </div>

      {/* Campos que viajan con el formulario */}
      <input ref={imagesInput} type="file" name="images" multiple hidden tabIndex={-1} />
      <input ref={thumbsInput} type="file" name="thumbs" multiple hidden tabIndex={-1} />
      <input type="hidden" name="order" value={JSON.stringify(order)} />

      {message && <p className="text-sm text-destructive">{message}</p>}
      {!hasCover && items.length === 0 && (
        <p className="text-xs text-muted-foreground">
          {required ? "Agrega al menos una imagen; la primera será la portada." : "Las imágenes son opcionales; la primera será la portada."}
        </p>
      )}

      {items.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {items.map((item, index) => (
            <li key={item.key} className="flex flex-col gap-1.5">
              <div className="relative aspect-square overflow-hidden rounded-md border bg-muted">
                {item.kind === "existing" ? (
                  <Image src={item.url} alt={`Imagen ${index + 1}`} fill sizes="160px" className="object-cover" />
                ) : item.status === "ready" ? (
                  <Image src={item.preview!} alt={item.name} fill sizes="160px" className="object-cover" unoptimized />
                ) : item.status === "compressing" ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2 p-3">
                    <Progress className="w-full animate-pulse" value={60} />
                    <span className="text-[11px] text-muted-foreground">Optimizando…</span>
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-1 p-2 text-center text-destructive">
                    <ImageOff className="h-5 w-5" />
                    <span className="text-[11px] leading-tight">{item.error}</span>
                  </div>
                )}
                {index === 0 && (item.kind === "existing" || item.status === "ready") && (
                  <span className="absolute left-1.5 top-1.5 rounded bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                    Portada
                  </span>
                )}
              </div>
              <div className="flex gap-1">
                {index !== 0 && (item.kind === "existing" || item.status === "ready") && (
                  <button
                    type="button"
                    onClick={() => makeCover(item.key)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium hover:bg-muted"
                  >
                    <Star className="h-3 w-3" /> Portada
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(item.key)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-destructive/40 px-2 py-1 text-[11px] font-medium text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3 w-3" /> Quitar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
