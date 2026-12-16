"use server";

import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { requirePermission } from "@/lib/auth/require-admin";
import type { ImageSection } from "@/lib/settings";

export async function setImageRequired(
  section: ImageSection,
  required: boolean,
): Promise<{ error?: string }> {
  await requirePermission("settings.manage");
  if (section !== "news" && section !== "gallery") return { error: "Sección inválida." };

  try {
    await query(
      `INSERT INTO settings (key, value, updated_at) VALUES ($1, $2::jsonb, now())
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
      [`${section}.image_required`, JSON.stringify(Boolean(required))],
    );
  } catch {
    return { error: "No se pudo guardar la configuración." };
  }

  revalidatePath("/admin/configuracion");
  return {};
}
