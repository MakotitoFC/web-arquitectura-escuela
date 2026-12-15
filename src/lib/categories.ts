import { query } from "@/lib/db";

export type CategoryKind = "news" | "gallery";

export async function getCategories(kind: CategoryKind): Promise<string[]> {
  const rows = await query<{ name: string }>(
    "SELECT name FROM categories WHERE kind = $1 ORDER BY created_at, name",
    [kind],
  );
  return rows.map((r) => r.name);
}

export async function getCategoryId(kind: CategoryKind, name: string): Promise<string | null> {
  const [row] = await query<{ id: string }>(
    "SELECT id FROM categories WHERE kind = $1 AND name = $2",
    [kind, name],
  );
  return row?.id ?? null;
}
