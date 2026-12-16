import { notFound } from "next/navigation";
import { query } from "@/lib/db";
import { GALLERY_SELECT } from "@/lib/content";
import { getCategories } from "@/lib/categories";
import { getSettings } from "@/lib/settings";
import type { Gallery } from "@/lib/types";
import { getThumbUrl } from "@/lib/storage";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { GalleryForm } from "@/components/admin/gallery-form";

export default async function EditarGaleriaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [gallery] = await query<Gallery>(`${GALLERY_SELECT} WHERE g.id = $1`, [id]).catch(() => []);

  if (!gallery) notFound();
  const [categories, settings] = await Promise.all([getCategories("gallery"), getSettings()]);

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Galería", href: "/admin/galeria" },
          { label: "Editar" },
        ]}
      />
      <div>
        <h1 className="font-display text-2xl font-bold uppercase">Editar galería</h1>
      </div>
      <GalleryForm
        categories={categories}
        imageRequired={settings.galleryImageRequired}
        galleryId={gallery.id}
        defaultValues={{
          category: gallery.category,
          title: gallery.title,
          short_description: gallery.short_description,
          images: gallery.image_paths.map((path) => ({ path, url: getThumbUrl(path) })),
        }}
      />
    </div>
  );
}
