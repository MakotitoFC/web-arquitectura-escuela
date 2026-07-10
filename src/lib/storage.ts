import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import type { GalleryCategory, NewsCategory } from "@/lib/types";

const BUCKET = "architecture-web";
const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const GALLERY_CATEGORY_SLUGS: Record<GalleryCategory, string> = {
  Investigaciones: "investigaciones",
  Seminarios: "seminarios",
  "Trabajos Académicos": "trabajos-academicos",
};

const NEWS_CATEGORY_SLUGS: Record<NewsCategory, string> = {
  "Anuncios Oficiales": "anuncios-oficiales",
  Eventos: "eventos",
  Premios: "premios",
};

export function galleryFolder(category: GalleryCategory) {
  return `gallery/${GALLERY_CATEGORY_SLUGS[category]}`;
}

export function newsFolder(category: NewsCategory) {
  return `news/${NEWS_CATEGORY_SLUGS[category]}`;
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

  const supabase = await createClient();
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(`No se pudo subir la imagen: ${error.message}`);
  }

  return path;
}

export async function removeImages(paths: Array<string | null | undefined>): Promise<void> {
  const validPaths = paths.filter((path): path is string => Boolean(path));
  if (validPaths.length === 0) return;

  const supabase = await createClient();
  await supabase.storage.from(BUCKET).remove(validPaths);
}

export function getPublicImageUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  return `${base}/storage/v1/object/public/${BUCKET}/${path}`;
}
