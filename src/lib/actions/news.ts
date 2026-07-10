"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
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

export async function createNews(
  _prevState: NewsActionState,
  formData: FormData,
): Promise<NewsActionState> {
  const { supabase } = await requireAdmin();

  const parsed = newsFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
    publication_date: formData.get("publication_date"),
    author: formData.get("author"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const image = extractImageFile(formData, "image");
  if (!image) {
    return { error: "La imagen destacada es obligatoria." };
  }

  const folder = newsFolder(parsed.data.category);
  let image_path: string;

  try {
    image_path = await uploadImage(image, folder);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "No se pudo subir la imagen." };
  }

  const { error } = await supabase.from("news").insert({
    ...parsed.data,
    image_path,
  });

  if (error) {
    await removeImages([image_path]);
    return { error: "No se pudo crear la noticia." };
  }

  revalidatePath("/admin/noticias");
  revalidatePath("/noticias");
  redirect("/admin/noticias");
}

export async function updateNews(
  id: string,
  _prevState: NewsActionState,
  formData: FormData,
): Promise<NewsActionState> {
  const { supabase } = await requireAdmin();

  const parsed = newsFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
    publication_date: formData.get("publication_date"),
    author: formData.get("author"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { data: existing, error: fetchError } = await supabase
    .from("news")
    .select("image_path")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return { error: "No se encontró la noticia a editar." };
  }

  const folder = newsFolder(parsed.data.category);
  const newImage = extractImageFile(formData, "image");

  let image_path = existing.image_path as string;
  let stalePath: string | null = null;

  if (newImage) {
    try {
      stalePath = image_path;
      image_path = await uploadImage(newImage, folder);
    } catch (err) {
      return { error: err instanceof Error ? err.message : "No se pudo subir la imagen." };
    }
  }

  const { error } = await supabase
    .from("news")
    .update({ ...parsed.data, image_path })
    .eq("id", id);

  if (error) {
    if (newImage) await removeImages([image_path]);
    return { error: "No se pudo actualizar la noticia." };
  }

  if (stalePath) await removeImages([stalePath]);

  revalidatePath("/admin/noticias");
  revalidatePath("/noticias");
  redirect("/admin/noticias");
}

export async function removeNews(id: string): Promise<{ error?: string }> {
  const { supabase } = await requireAdmin();

  const { data: existing } = await supabase
    .from("news")
    .select("image_path")
    .eq("id", id)
    .single();

  const { error } = await supabase.from("news").delete().eq("id", id);

  if (error) {
    return { error: "No se pudo eliminar la noticia." };
  }

  if (existing) {
    await removeImages([existing.image_path]);
  }

  revalidatePath("/admin/noticias");
  revalidatePath("/noticias");
  return {};
}
