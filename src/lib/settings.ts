import { query } from "@/lib/db";

export type ImageSection = "news" | "gallery";

export type Settings = {
  newsImageRequired: boolean;
  galleryImageRequired: boolean;
};

/** Lee la configuración; si falta una clave se usa el valor por defecto (imágenes obligatorias). */
export async function getSettings(): Promise<Settings> {
  const rows = await query<{ key: string; value: unknown }>(
    "SELECT key, value FROM settings WHERE key = ANY($1::text[])",
    [["news.image_required", "gallery.image_required"]],
  );
  const map = new Map(rows.map((r) => [r.key, r.value]));
  return {
    newsImageRequired: map.get("news.image_required") !== false,
    galleryImageRequired: map.get("gallery.image_required") !== false,
  };
}

export function isImageRequired(settings: Settings, section: ImageSection) {
  return section === "news" ? settings.newsImageRequired : settings.galleryImageRequired;
}
