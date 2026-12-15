import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { getCategories } from "@/lib/categories";
import { GalleryForm } from "@/components/admin/gallery-form";

export default async function NuevaGaleriaPage() {
  const categories = await getCategories("gallery");

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Galería", href: "/admin/galeria" },
          { label: "Nueva" },
        ]}
      />
      <div>
        <h1 className="font-display text-2xl font-bold uppercase">Nueva galería</h1>
      </div>
      <GalleryForm categories={categories} />
    </div>
  );
}
