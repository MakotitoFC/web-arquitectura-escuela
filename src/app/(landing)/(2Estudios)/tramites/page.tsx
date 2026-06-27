/*import React from 'react'

const page = () => {
    return (
        <div>page</div>
    )
}

export default page*/

/*"use client";

import Link from "next/link";

const tramites = [
  {
    title: "Diploma del grado académico de bachiller",
    href: "/tramites/bachiller",
  },
  {
    title:
      "Legalización de copia de grado o título (expide la Oficina Central de Registro)",
    href: "/tramites/legalizacion",
  },
  {
    title:
      "Proceso no automatizado de graduación: Obtención de título profesional",
    href: "/tramites/titulo-profesional",
  },
  {
    title: "Solicitud varias o especiales / Solicitud en blanco",
    href: "/tramites/solicitudes",
  },
] as const;

export default function TramitesPage() {
  return (
    <main className="w-full bg-[#fef4d8] text-foreground">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-12">
        <header className="space-y-4">
          <h1 className="text-3xl font-bold uppercase tracking-wide text-foreground">
            Grados y Títulos
          </h1>

          <p className="text-gray-700 text-sm md:text-base">
            Selecciona un trámite para ver los requisitos, pasos y formatos correspondientes.
          </p>
        </header>

        <div className="space-y-4">
          {tramites.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block w-full rounded-xl border border-black/20 bg-white px-6 py-4 text-base font-medium text-foreground shadow-sm transition hover:-translate-y-1 hover:border-black/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}*/

"use client";

import { useState } from "react";
import Image from "next/image";
import { Copy, Check, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function TramitesPage() {
  const [copied, setCopied] = useState(false);
  const phoneNumber = "+51 987 654 321"; // Número de ejemplo
  const officeAddress = "Av. Juan Pablo II s/n, Ciudad Universitaria, Trujillo";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      toast.success("Número copiado al portapapeles");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Error al copiar el número");
    }
  };

  return (
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Trámites
        </span>
      </div>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
        <header className="mb-8 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
            Estudios
          </p>
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Trámites y Atención
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
        </header>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-center">
          <div className="space-y-8">
            <div className="rounded-[1.5rem] border border-black/10 bg-white p-8 shadow-[0_16px_36px_rgba(13,13,13,0.08)] space-y-6">
              <p className="text-[15px] leading-8 text-foreground/78">
                La Escuela de Arquitectura está atenta a lo que necesites con los trámites, 
                comunícate con la secretaría de Escuela.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">Teléfono</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-semibold">{phoneNumber}</span>
                      <button 
                        onClick={copyToClipboard}
                        className="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-black/5"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "Copiado" : "Copiar"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">Oficina</p>
                    <p className="text-base font-semibold">{officeAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-40 overflow-hidden rounded-[1.5rem] border border-black/10">
                <Image 
                  src="/Impacto (1).jpg" 
                  alt="Oficina de Arquitectura 1" 
                  fill 
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="relative h-40 overflow-hidden rounded-[1.5rem] border border-black/10">
                <Image 
                  src="/Impacto (2).jpg" 
                  alt="Oficina de Arquitectura 2" 
                  fill 
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
            </div>
          </div>

          <div className="relative h-[450px] overflow-hidden rounded-[1.5rem] border border-black/10 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
            <Image 
              src="/arqui-banner.jpeg" 
              alt="Secretaría de Arquitectura" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <p className="text-white text-sm italic">
                "Comprometidos con tu formación académica y profesional."
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
