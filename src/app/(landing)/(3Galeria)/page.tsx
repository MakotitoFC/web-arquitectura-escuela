import { query } from "@/lib/db";
import { GALLERY_SELECT } from "@/lib/content";
import { getCategories } from "@/lib/categories";
import type { Gallery } from "@/lib/types";
import { getPublicImageUrl, getThumbUrl } from "@/lib/storage";

const NO_IMAGES = [null];
import { LiveRefresh } from "@/components/live-refresh";
import { GaleriaContent, type GalleryItem } from "./galeria-content";

// Respaldo: como máximo 60 s de antigüedad aunque nadie guarde desde el panel.
export const revalidate = 60;

export default async function GaleriaPage() {
  const categories = await getCategories("gallery");
  const data = await query<Omit<Gallery, "created_at"> & { created_at: Date }>(
    `${GALLERY_SELECT} ORDER BY g.created_at DESC`,
  );

  const items: GalleryItem[] = data.map((row) => ({
    id: row.id,
    category: row.category,
    title: row.title,
    date: new Date(row.created_at).toLocaleDateString("es-PE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    description: row.short_description,
    slides: (row.image_paths.length > 0 ? row.image_paths : NO_IMAGES).map((path) => ({
      image: getPublicImageUrl(path),
      thumb: getThumbUrl(path),
      description: row.short_description,
    })),
  }));

  return (
    <>
      <LiveRefresh />
      <GaleriaContent items={items} categories={categories} />
    </>
  );
}
