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

export type CategoryWithUsage = { id: string; name: string; usage: number };

/** Categorías con la cantidad de noticias o galerías que las usan. */
export async function getCategoriesWithUsage(kind: CategoryKind): Promise<CategoryWithUsage[]> {
  const table = kind === "news" ? "news" : "galleries";
  return query<CategoryWithUsage>(
    `SELECT c.id, c.name, count(t.id)::int AS usage
     FROM categories c LEFT JOIN ${table} t ON t.category_id = c.id
     WHERE c.kind = $1
     GROUP BY c.id ORDER BY c.created_at, c.name`,
    [kind],
  );
}
