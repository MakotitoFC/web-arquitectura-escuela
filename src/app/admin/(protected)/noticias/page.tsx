import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { NEWS_CATEGORIES, type NewsCategory } from "@/lib/types";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";
import { SearchFilterBar } from "@/components/admin/search-filter-bar";
import { PaginationBar } from "@/components/admin/pagination-bar";
import { NewsTable } from "@/components/admin/news-table";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 10;

export default async function AdminNoticiasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoria?: string; page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();
  let query = supabase
    .from("news")
    .select("*", { count: "exact" })
    .order("publication_date", { ascending: false });

  if (params.categoria && NEWS_CATEGORIES.includes(params.categoria as NewsCategory)) {
    query = query.eq("category", params.categoria);
  }
  if (params.q) {
    const safeQ = params.q.replace(/[,()%]/g, "");
    query = query.or(`title.ilike.%${safeQ}%,short_description.ilike.%${safeQ}%`);
  }

  const { data, count } = await query.range(from, to);
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb items={[{ label: "Dashboard", href: "/admin" }, { label: "Noticias" }]} />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase">Noticias</h1>
          <p className="text-sm text-muted-foreground">
            Gestiona las noticias publicadas en el sitio.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/noticias/nueva">
            <Plus className="h-4 w-4" />
            Nueva noticia
          </Link>
        </Button>
      </div>

      <SearchFilterBar
        categories={NEWS_CATEGORIES}
        searchPlaceholder="Buscar por título o descripción..."
      />

      <NewsTable items={data ?? []} />

      <PaginationBar page={page} totalPages={totalPages} />
    </div>
  );
}
