"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { getCategoryId } from "@/lib/categories";
import { requirePermission } from "@/lib/auth/require-admin";
import { newsFormSchema } from "@/lib/validations/news";
import { newsFolder, removeImages, uploadImage } from "@/lib/storage";

export type NewsActionState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

function extractImageFile(formData: FormData, field: string): File | null {
  const value = formData.get(field);
  return value instanceof File && value.size > 0 ? value : null;
}

function parseForm(formData: FormData) {
  return newsFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
    publication_date: formData.get("publication_date"),
    author: formData.get("author"),
    content: formData.get("content"),
  });
}

async function findNewsImage(id: string): Promise<{ image_path: string | null } | null> {
  try {
    const [row] = await query<{ image_path: string | null }>("SELECT image_path FROM news WHERE id = $1", [id]);
    return row ?? null;
  } catch {
    return null;
  }
}

export async function createNews(
  _prevState: NewsActionState,
  formData: FormData,
): Promise<NewsActionState> {
  const { user } = await requirePermission("news.create");

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const categoryId = await getCategoryId("news", parsed.data.category);
  if (!categoryId) {
    return { fieldErrors: { category: ["La categoría seleccionada no existe."] } };
  }

  const image = extractImageFile(formData, "image");
  const { newsImageRequired } = await getSettings();
  if (!image && newsImageRequired) {
    return { error: "La imagen destacada es obligatoria." };
  }

  let image_path: string | null = null;
  if (image) {
    try {
      image_path = await uploadImage(
        image,
        newsFolder(parsed.data.category),
        extractImageFile(formData, "image_thumb"),
      );
    } catch (err) {
      return { error: err instanceof Error ? err.message : "No se pudo subir la imagen." };
    }
  }

  try {
    const d = parsed.data;
    await query(
      `INSERT INTO news (category_id, title, short_description, publication_date, author, content, image_path, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [categoryId, d.title, d.short_description, d.publication_date, d.author, d.content, image_path, user.id],
    );
  } catch {
    await removeImages([image_path]);
    return { error: "No se pudo crear la noticia." };
  }

  revalidatePath("/admin/noticias");
  revalidatePath("/noticias");
  redirect("/admin/noticias?ok=created");
}

export async function updateNews(
  id: string,
  _prevState: NewsActionState,
  formData: FormData,
): Promise<NewsActionState> {
  await requirePermission("news.update");

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const categoryId = await getCategoryId("news", parsed.data.category);
  if (!categoryId) {
    return { fieldErrors: { category: ["La categoría seleccionada no existe."] } };
  }

  const existing = await findNewsImage(id);
  if (!existing) {
    return { error: "No se encontró la noticia a editar." };
  }

  const newImage = extractImageFile(formData, "image");
  const { newsImageRequired } = await getSettings();
  let image_path = existing.image_path;
  let stalePath: string | null = null;

  if (!newImage && !newsImageRequired && formData.get("remove_image") === "1") {
    stalePath = image_path;
    image_path = null;
  }
  if (!newImage && !image_path && newsImageRequired) {
    return { error: "La imagen destacada es obligatoria." };
  }

  if (newImage) {
    try {
      stalePath = image_path;
      image_path = await uploadImage(
        newImage,
        newsFolder(parsed.data.category),
        extractImageFile(formData, "image_thumb"),
      );
    } catch (err) {
      return { error: err instanceof Error ? err.message : "No se pudo subir la imagen." };
    }
  }

  try {
    const d = parsed.data;
    await query(
      `UPDATE news SET category_id = $1, title = $2, short_description = $3, publication_date = $4,
              author = $5, content = $6, image_path = $7, updated_at = now()
       WHERE id = $8`,
      [categoryId, d.title, d.short_description, d.publication_date, d.author, d.content, image_path, id],
    );
  } catch {
    if (newImage) await removeImages([image_path]);
    return { error: "No se pudo actualizar la noticia." };
  }

  if (stalePath) await removeImages([stalePath]);

  revalidatePath("/admin/noticias");
  revalidatePath("/noticias");
  redirect("/admin/noticias?ok=updated");
}

export async function removeNews(id: string): Promise<{ error?: string }> {
  await requirePermission("news.delete");

  const existing = await findNewsImage(id);

  try {
    await query("DELETE FROM news WHERE id = $1", [id]);
  } catch {
    return { error: "No se pudo eliminar la noticia." };
  }

  if (existing) {
    await removeImages([existing.image_path]);
  }

  revalidatePath("/admin/noticias");
  revalidatePath("/noticias");
  return {};
}
