"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query, transaction, type Statement } from "@/lib/db";
import { getCategoryId } from "@/lib/categories";
import { getSettings } from "@/lib/settings";
import { requirePermission } from "@/lib/auth/require-admin";
import { galleryFormSchema } from "@/lib/validations/gallery";
import { galleryFolder, removeImages, uploadImage } from "@/lib/storage";

const MAX_IMAGES = 10;

export type GalleryActionState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

function parseForm(formData: FormData) {
  return galleryFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
  });
}

function getFiles(formData: FormData, field: string): File[] {
  return formData.getAll(field).filter((v): v is File => v instanceof File && v.size > 0);
}

/** Orden final enviado por el formulario: ruta existente o "n:<índice de imagen nueva>". */
function parseOrder(formData: FormData): string[] | null {
  try {
    const value = JSON.parse(String(formData.get("order") ?? "[]"));
    return Array.isArray(value) && value.every((v) => typeof v === "string") ? value : null;
  } catch {
    return null;
  }
}

async function findGalleryImages(id: string): Promise<string[] | null> {
  try {
    const [gallery] = await query("SELECT id FROM galleries WHERE id = $1", [id]);
    if (!gallery) return null;
    const rows = await query<{ image_path: string }>(
      "SELECT image_path FROM gallery_images WHERE gallery_id = $1 ORDER BY position",
      [id],
    );
    return rows.map((r) => r.image_path);
  } catch {
    return null;
  }
}

/**
 * Sube en paralelo las imágenes nuevas y devuelve las rutas finales en el orden
 * pedido. Las rutas existentes deben pertenecer a la galería (`allowedExisting`).
 */
async function resolveImages(
  formData: FormData,
  folder: string,
  allowedExisting: string[],
  required: boolean,
): Promise<{ paths: string[]; uploaded: string[] } | { error: string }> {
  const order = parseOrder(formData);
  if (!order) return { error: "No se pudo leer el orden de las imágenes." };
  if (order.length === 0) {
    return required ? { error: "Agrega al menos una imagen." } : { paths: [], uploaded: [] };
  }
  if (order.length > MAX_IMAGES) return { error: `Máximo ${MAX_IMAGES} imágenes por galería.` };
  if (new Set(order).size !== order.length) return { error: "Hay imágenes repetidas." };

  const files = getFiles(formData, "images");
  const thumbs = getFiles(formData, "thumbs");

  const newIndexes = order
    .filter((t) => t.startsWith("n:"))
    .map((t) => Number(t.slice(2)));
  if (newIndexes.some((i) => !Number.isInteger(i) || i < 0 || i >= files.length)) {
    return { error: "No se recibieron todas las imágenes. Inténtalo de nuevo." };
  }
  if (order.some((t) => !t.startsWith("n:") && !allowedExisting.includes(t))) {
    return { error: "Una de las imágenes ya no pertenece a esta galería." };
  }

  const uploaded: string[] = [];
  try {
    const results = await Promise.allSettled(
      order.map(async (token) => {
        if (!token.startsWith("n:")) return token;
        const i = Number(token.slice(2));
        const path = await uploadImage(files[i], folder, thumbs[i] ?? null);
        uploaded.push(path);
        return path;
      }),
    );
    const failed = results.find((r) => r.status === "rejected");
    if (failed) {
      await removeImages(uploaded);
      const reason = (failed as PromiseRejectedResult).reason;
      return { error: reason instanceof Error ? reason.message : "No se pudieron subir las imágenes." };
    }
    return {
      paths: results.map((r) => (r as PromiseFulfilledResult<string>).value),
      uploaded,
    };
  } catch (err) {
    await removeImages(uploaded);
    return { error: err instanceof Error ? err.message : "No se pudieron subir las imágenes." };
  }
}

function imageStatements(galleryId: string, paths: string[]): Statement[] {
  return paths.map((path, i) => ({
    text: "INSERT INTO gallery_images (gallery_id, position, image_path) VALUES ($1, $2, $3)",
    params: [galleryId, i + 1, path],
  }));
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

  const resolved = await resolveImages(formData, galleryFolder(parsed.data.category),
    [],
    (await getSettings()).galleryImageRequired,
  );
  if ("error" in resolved) return { error: resolved.error };

  const id = randomUUID();
  try {
    await transaction([
      {
        text: `INSERT INTO galleries (id, category_id, title, short_description, created_by)
               VALUES ($1, $2, $3, $4, $5)`,
        params: [id, categoryId, parsed.data.title, parsed.data.short_description, user.id],
      },
      ...imageStatements(id, resolved.paths),
    ]);
  } catch {
    await removeImages(resolved.uploaded);
    return { error: "No se pudo crear la galería." };
  }

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  redirect("/admin/galeria?ok=created");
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

  const resolved = await resolveImages(formData, galleryFolder(parsed.data.category),
    existing,
    (await getSettings()).galleryImageRequired,
  );
  if ("error" in resolved) return { error: resolved.error };

  try {
    await transaction([
      {
        text: `UPDATE galleries SET category_id = $1, title = $2, short_description = $3, updated_at = now()
               WHERE id = $4`,
        params: [categoryId, parsed.data.title, parsed.data.short_description, id],
      },
      { text: "DELETE FROM gallery_images WHERE gallery_id = $1", params: [id] },
      ...imageStatements(id, resolved.paths),
    ]);
  } catch {
    await removeImages(resolved.uploaded);
    return { error: "No se pudo actualizar la galería." };
  }

  // Imágenes que ya no forman parte de la galería.
  await removeImages(existing.filter((path) => !resolved.paths.includes(path)));

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  redirect("/admin/galeria?ok=updated");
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
    await removeImages(existing);
  }

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  return {};
}
