import { notFound } from "next/navigation";
import { query } from "@/lib/db";
import { NEWS_SELECT } from "@/lib/content";
import { getCategories } from "@/lib/categories";
import type { News } from "@/lib/types";
import { getPublicImageUrl } from "@/lib/storage";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { NewsForm } from "@/components/admin/news-form";

export default async function EditarNoticiaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [news] = await query<News>(`${NEWS_SELECT} WHERE n.id = $1`, [id]).catch(() => []);

  if (!news) notFound();
  const categories = await getCategories("news");

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Noticias", href: "/admin/noticias" },
          { label: "Editar" },
        ]}
      />
      <div>
        <h1 className="font-display text-2xl font-bold uppercase">Editar noticia</h1>
      </div>
      <NewsForm
        categories={categories}
        newsId={news.id}
        defaultValues={{
          category: news.category,
          title: news.title,
          short_description: news.short_description,
          publication_date: news.publication_date,
          author: news.author,
          content: news.content,
          imageUrl: getPublicImageUrl(news.image_path),
        }}
      />
    </div>
  );
}
