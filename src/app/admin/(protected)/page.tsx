import Link from "next/link";
import { Images, Newspaper } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { AdminBreadcrumb } from "@/components/admin/admin-breadcrumb";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [{ count: galleriesCount }, { count: newsCount }] = await Promise.all([
    supabase.from("galleries").select("*", { count: "exact", head: true }),
    supabase.from("news").select("*", { count: "exact", head: true }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <AdminBreadcrumb items={[{ label: "Dashboard" }]} />

      <div>
        <h1 className="font-display text-2xl font-bold uppercase">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Resumen del contenido publicado en el sitio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/admin/galeria"
          className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)] transition-transform hover:-translate-y-1"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8ebfa8]/30 text-[#2d4a3e]">
            <Images className="h-6 w-6" />
          </div>
          <div>
            <p className="text-3xl font-bold">{galleriesCount ?? 0}</p>
            <p className="text-sm text-muted-foreground">Galerías publicadas</p>
          </div>
        </Link>

        <Link
          href="/admin/noticias"
          className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)] transition-transform hover:-translate-y-1"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2d785]/40 text-[#6d5a30]">
            <Newspaper className="h-6 w-6" />
          </div>
          <div>
            <p className="text-3xl font-bold">{newsCount ?? 0}</p>
            <p className="text-sm text-muted-foreground">Noticias publicadas</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
