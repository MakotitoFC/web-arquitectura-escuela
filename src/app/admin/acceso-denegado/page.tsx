import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccesoDenegadoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f3ee] px-4">
      <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl border border-black/10 bg-white p-8 text-center shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
        <ShieldAlert className="h-10 w-10 text-[#d94e5a]" />
        <h1 className="font-display text-xl font-bold uppercase">Acceso denegado</h1>
        <p className="text-sm text-muted-foreground">
          Tu cuenta no tiene permisos de administrador para acceder a este panel.
        </p>
        <Button asChild className="mt-2">
          <Link href="/admin/login">Volver al inicio de sesión</Link>
        </Button>
      </div>
    </main>
  );
}
