import { createClient } from "@/lib/supabase/server";
import { getPublicImageUrl } from "@/lib/storage";
import { NoticiasContent, type NewsItem } from "./noticias-content";

export default async function NoticiasPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("news")
    .select("*")
    .order("publication_date", { ascending: false });

  const items: NewsItem[] = (data ?? []).map((row) => ({
    id: row.id,
    category: "NOTICIA",
    title: row.title,
    date: new Date(`${row.publication_date}T00:00:00`).toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
    description: row.short_description,
    image: getPublicImageUrl(row.image_path),
    fullCategory: row.category,
    autor: row.author,
    cuerpo: row.content,
  }));

  return <NoticiasContent items={items} />;
}
