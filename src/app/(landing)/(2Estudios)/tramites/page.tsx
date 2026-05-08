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
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-12">
        <header className="space-y-6 text-center">
          <h1 className="text-4xl font-bold uppercase tracking-wide text-foreground">
            Trámites y Atención
          </h1>
          <div className="h-1 w-20 bg-black mx-auto" />
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-black/10 shadow-sm space-y-6">
              <p className="text-lg md:text-xl text-gray-800 leading-relaxed font-medium">
                La Escuela de Arquitectura está atenta a lo que necesites con los trámites, 
                comunícate con la secretaría de Escuela.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-black text-white rounded-full">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Teléfono</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">{phoneNumber}</span>
                      <button 
                        onClick={copyToClipboard}
                        className="p-2 hover:bg-black/5 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                      >
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                        {copied ? "Copiado" : "Copiar"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-black text-white rounded-full">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Oficina</p>
                    <p className="text-lg font-semibold">{officeAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-40 rounded-xl overflow-hidden shadow-md">
                <Image 
                  src="/Impacto (1).jpg" 
                  alt="Oficina de Arquitectura 1" 
                  fill 
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="relative h-40 rounded-xl overflow-hidden shadow-md">
                <Image 
                  src="/Impacto (2).jpg" 
                  alt="Oficina de Arquitectura 2" 
                  fill 
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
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
