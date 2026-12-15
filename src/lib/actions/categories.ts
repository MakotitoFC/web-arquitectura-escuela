"use server";

import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { requirePermission } from "@/lib/auth/require-admin";
import type { CategoryKind } from "@/lib/categories";

export async function createCategory(
  kind: CategoryKind,
  rawName: string,
): Promise<{ name?: string; error?: string }> {
  await requirePermission("categories.create");

  if (kind !== "news" && kind !== "gallery") return { error: "Tipo de categoría inválido." };

  const name = rawName.trim().replace(/\s+/g, " ");
  if (name.length < 2) return { error: "El nombre debe tener al menos 2 caracteres." };
  if (name.length > 60) return { error: "El nombre no puede superar los 60 caracteres." };

  // Evita duplicados que solo difieren en mayúsculas.
  const [existing] = await query<{ name: string }>(
    "SELECT name FROM categories WHERE kind = $1 AND lower(name) = lower($2)",
    [kind, name],
  );
  if (existing) return { name: existing.name };

  await query("INSERT INTO categories (kind, name) VALUES ($1, $2)", [kind, name]);

  revalidatePath(kind === "news" ? "/noticias" : "/galeria");
  return { name };
}
