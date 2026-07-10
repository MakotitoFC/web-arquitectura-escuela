import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { GalleryForm } from "@/components/admin/gallery-form";

export default function NuevaGaleriaPage() {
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
      <GalleryForm />
    </div>
  );
}
