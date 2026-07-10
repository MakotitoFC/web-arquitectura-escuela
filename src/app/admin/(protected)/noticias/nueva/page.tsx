import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { NewsForm } from "@/components/admin/news-form";

export default function NuevaNoticiaPage() {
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
      <NewsForm />
    </div>
  );
}
