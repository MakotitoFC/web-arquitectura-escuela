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
import Link from "next/link";

// Tabs configuration
const tabs = [
  { id: "grados", label: "Grados y Títulos" },
  { id: "notas", label: "Notas" },
  { id: "matricula", label: "Matrícula y Exoneración" },
] as const;

// Tipo que representa los IDs de tabs
type TabID = typeof tabs[number]["id"];

// Trámites por tab
const tramitesPorTab: Record<TabID, { title: string; href: string }[]> = {
  grados: [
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
  ],

  notas: [
    {
      title: "Constancia de notas",
      href: "/tramites/notas",
    },
    {
      title: "Historial académico",
      href: "/tramites/historial",
    },
  ],

  matricula: [
    {
      title: "Matrícula regular",
      href: "/tramites/matricula",
    },
    {
      title: "Exoneración de matrícula",
      href: "/tramites/exoneracion",
    },
  ],
};

export default function TramitesPage() {
  const [activeTab, setActiveTab] = useState<TabID>("grados");

  return (
    <main className="w-full bg-[#fef4d8] text-foreground">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-12">
        <header className="space-y-6">
          <h1 className="text-3xl font-bold uppercase tracking-wide text-foreground">
            Trámites
          </h1>

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-4 border-b border-black/20 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-4 py-1.5 text-sm font-semibold tracking-wide transition hover:text-black/70
                  ${
                    activeTab === tab.id
                      ? "border-b-2 border-black text-black"
                      : "text-black/60"
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Contenido dinámico según la tab */}
        <div className="space-y-4">
          {tramitesPorTab[activeTab].map((item) => (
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
}
