import { notFound } from "next/navigation";
import { query } from "@/lib/db";
import { GALLERY_SELECT } from "@/lib/content";
import { getCategories } from "@/lib/categories";
import type { Gallery } from "@/lib/types";
import { getPublicImageUrl } from "@/lib/storage";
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
  const categories = await getCategories("gallery");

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
        galleryId={gallery.id}
        defaultValues={{
          category: gallery.category,
          title: gallery.title,
          short_description: gallery.short_description,
          image1Url: getPublicImageUrl(gallery.image1_path),
          image2Url: gallery.image2_path ? getPublicImageUrl(gallery.image2_path) : null,
          image3Url: gallery.image3_path ? getPublicImageUrl(gallery.image3_path) : null,
        }}
      />
    </div>
  );
}
