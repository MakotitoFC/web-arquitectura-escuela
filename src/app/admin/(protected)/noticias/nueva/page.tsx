import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { getCategories } from "@/lib/categories";
import { getSettings } from "@/lib/settings";
import { NewsForm } from "@/components/admin/news-form";

export default async function NuevaNoticiaPage() {
  const [categories, settings] = await Promise.all([getCategories("news"), getSettings()]);

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Noticias", href: "/admin/noticias" },
          { label: "Nueva" },
        ]}
      />
      <div>
        <h1 className="font-display text-2xl font-bold uppercase">Nueva noticia</h1>
      </div>
      <NewsForm categories={categories} imageRequired={settings.newsImageRequired} />
    </div>
  );
}
