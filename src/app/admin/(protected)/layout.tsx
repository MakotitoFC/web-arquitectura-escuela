import Image from "next/image";
import { Suspense, type ReactNode } from "react";
import { requireAdmin } from "@/lib/auth/require-admin";
import { FlashToast } from "@/components/admin/flash-toast";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export default async function AdminProtectedLayout({ children }: { children: ReactNode }) {
  const { permissions } = await requireAdmin();

  return (
    <SidebarProvider>
      <Suspense fallback={null}>
        <FlashToast />
      </Suspense>
      <AdminSidebar canConfigure={permissions.has("settings.manage")} />
      <SidebarInset>
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-black/10 bg-[#f5f3ee] px-4 py-3">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-6" />
          <Image
            src="/arqui-logo-sf.webp"
            alt="Logo Escuela de Arquitectura y Urbanismo"
            width={64}
            height={64}
            className="h-10 w-auto"
            priority
          />
          <div className="hidden text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-[#0d0d0d] sm:block">
            <span className="block">Escuela de Arquitectura</span>
            <span className="block">y Urbanismo</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="rounded-full bg-[#d94e5a] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              Panel de administración
            </span>
            <Image
              src="/unt-logo.svg"
              alt="Logo Universidad Nacional de Trujillo"
              width={64}
              height={64}
              className="hidden h-10 w-auto md:block"
              priority
            />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
