"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query, transaction, type Statement } from "@/lib/db";
import { getCategoryId } from "@/lib/categories";
import { requirePermission } from "@/lib/auth/require-admin";
import { galleryFormSchema } from "@/lib/validations/gallery";
import { galleryFolder, removeImages, uploadImage } from "@/lib/storage";

export type GalleryActionState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

function extractImageFile(formData: FormData, field: string): File | null {
  const value = formData.get(field);
  return value instanceof File && value.size > 0 ? value : null;
}

function parseForm(formData: FormData) {
  return galleryFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
  });
}

/** Rutas de las imágenes de una galería, indexadas por posición (1 a 3). */
async function findGalleryImages(id: string): Promise<Record<number, string> | null> {
  try {
    const [gallery] = await query("SELECT id FROM galleries WHERE id = $1", [id]);
    if (!gallery) return null;
    const rows = await query<{ position: number; image_path: string }>(
      "SELECT position, image_path FROM gallery_images WHERE gallery_id = $1",
      [id],
    );
    return Object.fromEntries(rows.map((r) => [r.position, r.image_path]));
  } catch {
    return null;
  }
}

export async function createGallery(
  _prevState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  const { user } = await requirePermission("gallery.create");

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const categoryId = await getCategoryId("gallery", parsed.data.category);
  if (!categoryId) {
    return { fieldErrors: { category: ["La categoría seleccionada no existe."] } };
  }

  const files = [1, 2, 3].map((n) => extractImageFile(formData, `image${n}`));
  if (!files[0]) {
    return { error: "La imagen 1 es obligatoria." };
  }

  const folder = galleryFolder(parsed.data.category);
  const uploadedPaths: string[] = [];
  const paths: (string | null)[] = [null, null, null];

  try {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file) continue;
      paths[i] = await uploadImage(file, folder);
      uploadedPaths.push(paths[i]!);
    }
  } catch (err) {
    await removeImages(uploadedPaths);
    return { error: err instanceof Error ? err.message : "No se pudieron subir las imágenes." };
  }

  try {
    const d = parsed.data;
    // Una sola sentencia: la galería y sus imágenes se crean juntas o no se crea nada.
    await query(
      `WITH g AS (
         INSERT INTO galleries (category_id, title, short_description, created_by)
         VALUES ($1, $2, $3, $4) RETURNING id
       )
       INSERT INTO gallery_images (gallery_id, position, image_path)
       SELECT g.id, v.position, v.path
       FROM g, (VALUES (1, $5::text), (2, $6::text), (3, $7::text)) AS v(position, path)
       WHERE v.path IS NOT NULL`,
      [categoryId, d.title, d.short_description, user.id, paths[0], paths[1], paths[2]],
    );
  } catch {
    await removeImages(uploadedPaths);
    return { error: "No se pudo crear la galería." };
  }

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  redirect("/admin/galeria");
}

export async function updateGallery(
  id: string,
  _prevState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  await requirePermission("gallery.update");

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const categoryId = await getCategoryId("gallery", parsed.data.category);
  if (!categoryId) {
    return { fieldErrors: { category: ["La categoría seleccionada no existe."] } };
  }

  const existing = await findGalleryImages(id);
  if (!existing) {
    return { error: "No se encontró la galería a editar." };
  }

  const folder = galleryFolder(parsed.data.category);
  const stalePaths: string[] = [];
  const uploadedPaths: string[] = [];
  const statements: Statement[] = [
    {
      text: `UPDATE galleries SET category_id = $1, title = $2, short_description = $3, updated_at = now()
             WHERE id = $4`,
      params: [categoryId, parsed.data.title, parsed.data.short_description, id],
    },
  ];

  try {
    for (const position of [1, 2, 3]) {
      const file = extractImageFile(formData, `image${position}`);
      const current = existing[position];

      if (file) {
        const path = await uploadImage(file, folder);
        uploadedPaths.push(path);
        if (current) stalePaths.push(current);
        statements.push({
          text: `INSERT INTO gallery_images (gallery_id, position, image_path) VALUES ($1, $2, $3)
                 ON CONFLICT (gallery_id, position) DO UPDATE SET image_path = EXCLUDED.image_path`,
          params: [id, position, path],
        });
      } else if (position > 1 && current && formData.get(`remove_image${position}`) === "1") {
        stalePaths.push(current);
        statements.push({
          text: "DELETE FROM gallery_images WHERE gallery_id = $1 AND position = $2",
          params: [id, position],
        });
      }
    }
  } catch (err) {
    await removeImages(uploadedPaths);
    return { error: err instanceof Error ? err.message : "No se pudieron subir las imágenes." };
  }

  try {
    await transaction(statements);
  } catch {
    await removeImages(uploadedPaths);
    return { error: "No se pudo actualizar la galería." };
  }

  await removeImages(stalePaths);

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  redirect("/admin/galeria");
}

export async function removeGallery(id: string): Promise<{ error?: string }> {
  await requirePermission("gallery.delete");

  const existing = await findGalleryImages(id);

  try {
    // gallery_images se elimina en cascada.
    await query("DELETE FROM galleries WHERE id = $1", [id]);
  } catch {
    return { error: "No se pudo eliminar la galería." };
  }

  if (existing) {
    await removeImages(Object.values(existing));
  }

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  return {};
}
