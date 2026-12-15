import { query } from "@/lib/db";
import { NEWS_SELECT } from "@/lib/content";
import { getCategories } from "@/lib/categories";
import type { News } from "@/lib/types";
import { getPublicImageUrl } from "@/lib/storage";
import { NoticiasContent, type NewsItem } from "./noticias-content";

export default async function NoticiasPage() {
  const categories = await getCategories("news");
  const data = await query<Omit<News, "publication_date"> & { publication_date: string }>(
    `${NEWS_SELECT} ORDER BY n.publication_date DESC`,
  );

  const items: NewsItem[] = data.map((row) => ({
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

  return <NoticiasContent items={items} categories={categories} />;
}
