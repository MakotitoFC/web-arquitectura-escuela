import { randomUUID } from "node:crypto";
import { query } from "@/lib/db";
import type { GalleryCategory, NewsCategory } from "@/lib/types";

const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function slugify(value: string) {
  return (
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "general"
  );
}

export function galleryFolder(category: GalleryCategory) {
  return `gallery/${slugify(category)}`;
}

export function newsFolder(category: NewsCategory) {
  return `news/${slugify(category)}`;
}

export function validateImageFile(file: File): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return "Formato no permitido. Usa JPG, JPEG, PNG o WEBP.";
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return "La imagen supera el tamaño máximo permitido (5 MB).";
  }
  return null;
}

const MAX_THUMB_BYTES = 1024 * 1024; // 1 MB

const CONTENT_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

/**
 * Guarda la imagen (y su miniatura, si viene) y devuelve su ruta.
 * El navegador ya las comprime a WebP antes de enviarlas.
 */
export async function uploadImage(
  file: File,
  folder: string,
  thumb?: File | null,
): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const extension = file.name.split(".").pop()!.toLowerCase();
  const path = `${folder}/${randomUUID()}.${extension}`;
  const contentType = CONTENT_TYPES[extension];

  const validThumb =
    thumb && thumb.size > 0 && thumb.size <= MAX_THUMB_BYTES && thumb.type === file.type
      ? thumb
      : null;

  const [data, thumbData] = await Promise.all([
    file.arrayBuffer().then((b) => Buffer.from(b)),
    validThumb ? validThumb.arrayBuffer().then((b) => Buffer.from(b)) : null,
  ]);

  try {
    await query(
      "INSERT INTO images (path, content_type, data, thumb_data) VALUES ($1, $2, $3, $4)",
      [path, contentType, data, thumbData],
    );
  } catch (err) {
    throw new Error(`No se pudo subir la imagen: ${err instanceof Error ? err.message : "error"}`);
  }

  return path;
}

export async function removeImages(paths: Array<string | null | undefined>): Promise<void> {
  const validPaths = paths.filter((path): path is string => Boolean(path));
  if (validPaths.length === 0) return;

  await query("DELETE FROM images WHERE path = ANY($1::text[])", [validPaths]);
}

/** Imagen que se muestra cuando una noticia o galería no tiene foto. */
export const PLACEHOLDER_IMAGE = "/sin-imagen.webp";

export function getPublicImageUrl(path: string | null | undefined): string {
  return path ? `/api/images/${path}` : PLACEHOLDER_IMAGE;
}

/** Miniatura ligera (~480 px) para listas y tarjetas. */
export function getThumbUrl(path: string | null | undefined): string {
  return path ? `/api/thumbs/${path}` : PLACEHOLDER_IMAGE;
}
