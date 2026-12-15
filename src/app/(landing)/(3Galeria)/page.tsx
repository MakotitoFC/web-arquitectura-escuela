import { query } from "@/lib/db";
import { GALLERY_SELECT } from "@/lib/content";
import { getCategories } from "@/lib/categories";
import type { Gallery } from "@/lib/types";
import { getPublicImageUrl } from "@/lib/storage";
import { GaleriaContent, type GalleryItem } from "./galeria-content";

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
    slides: [row.image1_path, row.image2_path, row.image3_path]
      .filter((path): path is string => Boolean(path))
      .map((path) => ({ image: getPublicImageUrl(path), description: row.short_description })),
  }));

  return <GaleriaContent items={items} categories={categories} />;
}
