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
  revalidatePath("/admin/configuracion");
  return { name };
}

function normalize(raw: string) {
  return raw.trim().replace(/\s+/g, " ");
}

export async function renameCategory(id: string, rawName: string): Promise<{ error?: string }> {
  await requirePermission("settings.manage");

  const name = normalize(rawName);
  if (name.length < 2) return { error: "El nombre debe tener al menos 2 caracteres." };
  if (name.length > 60) return { error: "El nombre no puede superar los 60 caracteres." };

  const [current] = await query<{ kind: CategoryKind }>("SELECT kind FROM categories WHERE id = $1", [id]);
  if (!current) return { error: "La categoría ya no existe." };

  const [duplicate] = await query(
    "SELECT 1 FROM categories WHERE kind = $1 AND lower(name) = lower($2) AND id <> $3",
    [current.kind, name, id],
  );
  if (duplicate) return { error: "Ya existe una categoría con ese nombre." };

  await query("UPDATE categories SET name = $1 WHERE id = $2", [name, id]);

  revalidatePath("/admin/configuracion");
  revalidatePath("/noticias");
  revalidatePath("/galeria");
  return {};
}

export async function deleteCategory(id: string): Promise<{ error?: string }> {
  await requirePermission("settings.manage");

  const [row] = await query<{ kind: CategoryKind; usage: number }>(
    `SELECT c.kind,
            (SELECT count(*) FROM news WHERE category_id = c.id)::int
          + (SELECT count(*) FROM galleries WHERE category_id = c.id)::int AS usage
     FROM categories c WHERE c.id = $1`,
    [id],
  );
  if (!row) return {};
  if (row.usage > 0) {
    return { error: "No se puede eliminar: hay contenido que usa esta categoría." };
  }

  await query("DELETE FROM categories WHERE id = $1", [id]);

  revalidatePath("/admin/configuracion");
  revalidatePath("/noticias");
  revalidatePath("/galeria");
  return {};
}
