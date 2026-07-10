"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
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

export async function createGallery(
  _prevState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  const { supabase } = await requireAdmin();

  const parsed = galleryFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const image1 = extractImageFile(formData, "image1");
  if (!image1) {
    return { error: "La imagen 1 es obligatoria." };
  }
  const image2 = extractImageFile(formData, "image2");
  const image3 = extractImageFile(formData, "image3");

  const folder = galleryFolder(parsed.data.category);
  const uploadedPaths: string[] = [];

  let image1_path: string;
  let image2_path: string | null = null;
  let image3_path: string | null = null;

  try {
    image1_path = await uploadImage(image1, folder);
    uploadedPaths.push(image1_path);
    if (image2) {
      image2_path = await uploadImage(image2, folder);
      uploadedPaths.push(image2_path);
    }
    if (image3) {
      image3_path = await uploadImage(image3, folder);
      uploadedPaths.push(image3_path);
    }
  } catch (err) {
    await removeImages(uploadedPaths);
    return { error: err instanceof Error ? err.message : "No se pudieron subir las imágenes." };
  }

  const { error } = await supabase.from("galleries").insert({
    ...parsed.data,
    image1_path,
    image2_path,
    image3_path,
  });

  if (error) {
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
  const { supabase } = await requireAdmin();

  const parsed = galleryFormSchema.safeParse({
    category: formData.get("category"),
    title: formData.get("title"),
    short_description: formData.get("short_description"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { data: existing, error: fetchError } = await supabase
    .from("galleries")
    .select("image1_path, image2_path, image3_path")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return { error: "No se encontró la galería a editar." };
  }

  const folder = galleryFolder(parsed.data.category);
  const newImage1 = extractImageFile(formData, "image1");
  const newImage2 = extractImageFile(formData, "image2");
  const newImage3 = extractImageFile(formData, "image3");

  let image1_path = existing.image1_path as string;
  let image2_path = existing.image2_path as string | null;
  let image3_path = existing.image3_path as string | null;
  const stalePaths: string[] = [];
  const uploadedPaths: string[] = [];

  try {
    if (newImage1) {
      stalePaths.push(image1_path);
      image1_path = await uploadImage(newImage1, folder);
      uploadedPaths.push(image1_path);
    }
    if (newImage2) {
      if (image2_path) stalePaths.push(image2_path);
      image2_path = await uploadImage(newImage2, folder);
      uploadedPaths.push(image2_path);
    }
    if (newImage3) {
      if (image3_path) stalePaths.push(image3_path);
      image3_path = await uploadImage(newImage3, folder);
      uploadedPaths.push(image3_path);
    }
  } catch (err) {
    await removeImages(uploadedPaths);
    return { error: err instanceof Error ? err.message : "No se pudieron subir las imágenes." };
  }

  const { error } = await supabase
    .from("galleries")
    .update({ ...parsed.data, image1_path, image2_path, image3_path })
    .eq("id", id);

  if (error) {
    await removeImages(uploadedPaths);
    return { error: "No se pudo actualizar la galería." };
  }

  await removeImages(stalePaths);

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  redirect("/admin/galeria");
}

export async function removeGallery(id: string): Promise<{ error?: string }> {
  const { supabase } = await requireAdmin();

  const { data: existing } = await supabase
    .from("galleries")
    .select("image1_path, image2_path, image3_path")
    .eq("id", id)
    .single();

  const { error } = await supabase.from("galleries").delete().eq("id", id);

  if (error) {
    return { error: "No se pudo eliminar la galería." };
  }

  if (existing) {
    await removeImages([existing.image1_path, existing.image2_path, existing.image3_path]);
  }

  revalidatePath("/admin/galeria");
  revalidatePath("/galeria");
  return {};
}
