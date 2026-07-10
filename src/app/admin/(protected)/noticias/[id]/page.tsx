import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPublicImageUrl } from "@/lib/storage";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { NewsForm } from "@/components/admin/news-form";

export default async function EditarNoticiaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: news } = await supabase.from("news").select("*").eq("id", id).single();

  if (!news) notFound();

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
