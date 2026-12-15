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

export async function uploadImage(file: File, folder: string): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const extension = file.name.split(".").pop()!.toLowerCase();
  const path = `${folder}/${randomUUID()}.${extension}`;

  const data = Buffer.from(await file.arrayBuffer());
  try {
    await query("INSERT INTO images (path, content_type, data) VALUES ($1, $2, $3)", [
      path,
      file.type || "application/octet-stream",
      data,
    ]);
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

export function getPublicImageUrl(path: string): string {
  return `/api/images/${path}`;
}
