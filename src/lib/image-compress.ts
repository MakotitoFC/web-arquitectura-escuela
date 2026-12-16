// Compresión de imágenes en el navegador (solo para componentes "use client").

const FULL_MAX_SIDE = 1600;
const THUMB_MAX_SIDE = 480;
const QUALITY = 0.82;

export type CompressedImage = { full: File; thumb: File };

async function render(bitmap: ImageBitmap, maxSide: number): Promise<Blob> {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No se pudo procesar la imagen.");
  ctx.drawImage(bitmap, 0, 0, width, height);

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("No se pudo comprimir la imagen."))),
      "image/webp",
      QUALITY,
    ),
  );
}

function toFile(blob: Blob, baseName: string, suffix: string): File {
  // Si el navegador no sabe codificar WebP devuelve PNG: el nombre debe reflejarlo.
  const ext = blob.type === "image/webp" ? "webp" : blob.type === "image/jpeg" ? "jpg" : "png";
  return new File([blob], `${baseName}${suffix}.${ext}`, { type: blob.type });
}

/** Redimensiona a 1600 px y genera una miniatura de 480 px, ambas en WebP. */
export async function compressImage(file: File): Promise<CompressedImage> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    const baseName = file.name.replace(/\.[^.]+$/, "").slice(0, 60) || "imagen";
    const [fullBlob, thumbBlob] = await Promise.all([
      render(bitmap, FULL_MAX_SIDE),
      render(bitmap, THUMB_MAX_SIDE),
    ]);
    return { full: toFile(fullBlob, baseName, ""), thumb: toFile(thumbBlob, baseName, "-thumb") };
  } finally {
    bitmap.close();
  }
}

export const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
export const MAX_ORIGINAL_BYTES = 25 * 1024 * 1024; // tope razonable antes de comprimir
