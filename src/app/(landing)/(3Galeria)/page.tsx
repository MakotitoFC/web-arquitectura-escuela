import { createClient } from "@/lib/supabase/server";
import { getPublicImageUrl } from "@/lib/storage";
import { GaleriaContent, type GalleryItem } from "./galeria-content";

export default async function GaleriaPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("galleries")
    .select("*")
    .order("created_at", { ascending: false });

  const items: GalleryItem[] = (data ?? []).map((row) => ({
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

  return <GaleriaContent items={items} />;
}
