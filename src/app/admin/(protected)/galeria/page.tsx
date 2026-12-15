import Link from "next/link";
import { Plus } from "lucide-react";
import { query } from "@/lib/db";
import { GALLERY_SELECT } from "@/lib/content";
import type { Gallery } from "@/lib/types";
import { getCategories } from "@/lib/categories";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { SearchFilterBar } from "@/components/admin/search-filter-bar";
import { PaginationBar } from "@/components/admin/pagination-bar";
import { GalleryTable } from "@/components/admin/gallery-table";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 10;

export default async function AdminGaleriaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoria?: string; page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const allCategories = await getCategories("gallery");
  const offset = (page - 1) * PAGE_SIZE;

  const conditions: string[] = [];
  const values: unknown[] = [];

  if (params.categoria && allCategories.includes(params.categoria)) {
    values.push(params.categoria);
    conditions.push(`c.name = $${values.length}`);
  }
  if (params.q) {
    values.push(`%${params.q.replace(/[\\%_]/g, "\\$&")}%`);
    conditions.push(`(g.title ILIKE $${values.length} OR g.short_description ILIKE $${values.length})`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const [data, [{ count }]] = await Promise.all([
    query<Gallery>(
      `${GALLERY_SELECT} ${where} ORDER BY g.created_at DESC LIMIT ${PAGE_SIZE} OFFSET ${offset}`,
      values,
    ),
    query<{ count: number }>(`SELECT count(*)::int AS count FROM galleries g JOIN categories c ON c.id = g.category_id ${where}`, values),
  ]);
  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb items={[{ label: "Dashboard", href: "/admin" }, { label: "Galería" }]} />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase">Galería</h1>
          <p className="text-sm text-muted-foreground">
            Gestiona las galerías publicadas en el sitio.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/galeria/nueva">
            <Plus className="h-4 w-4" />
            Nueva galería
          </Link>
        </Button>
      </div>

      <SearchFilterBar
        categories={allCategories}
        searchPlaceholder="Buscar por título o descripción..."
      />

      <GalleryTable items={data} />

      <PaginationBar page={page} totalPages={totalPages} />
    </div>
  );
}
