import { requirePermission } from "@/lib/auth/require-admin";
import { getCategoriesWithUsage } from "@/lib/categories";
import { getSettings } from "@/lib/settings";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { CategoryManager } from "@/components/admin/category-manager";
import { ImageSwitches } from "@/components/admin/image-switches";

export default async function ConfiguracionPage() {
  await requirePermission("settings.manage");

  const [settings, newsCategories, galleryCategories] = await Promise.all([
    getSettings(),
    getCategoriesWithUsage("news"),
    getCategoriesWithUsage("gallery"),
  ]);

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <AdminBreadcrumb items={[{ label: "Dashboard", href: "/admin" }, { label: "Configuración" }]} />

      <div>
        <h1 className="font-display text-2xl font-bold uppercase">Configuración</h1>
        <p className="text-sm text-muted-foreground">
          Ajustes simples para el contenido de noticias y galerías. Los cambios se guardan al instante.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Imágenes</h2>
        <ImageSwitches
          initial={{ news: settings.newsImageRequired, gallery: settings.galleryImageRequired }}
        />
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="text-lg font-semibold">Categorías</h2>
          <p className="text-sm text-muted-foreground">
            Cambia el nombre o agrega categorías. Solo se pueden eliminar las que no tienen contenido.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <CategoryManager kind="news" title="Noticias" items={newsCategories} />
          <CategoryManager kind="gallery" title="Galería" items={galleryCategories} />
        </div>
      </section>
    </div>
  );
}
