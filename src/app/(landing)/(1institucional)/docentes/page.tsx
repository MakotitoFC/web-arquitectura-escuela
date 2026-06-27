"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronRight, ExternalLink, GraduationCap, Mail, X } from "lucide-react";

const DOCENTES = [
  {
    nombre: "Marcelino Torres Villanueva",
    grado: "Docente - Magíster",
    cargo: "Docente Principal",
    tipo: "Tiempo Completo",
    correo: "mtorres@unitru.edu.pe",
    imagen: "/Impacto (1).jpg",
    biografia: "Arquitecto con amplia trayectoria en gestión académica y diseño arquitectónico. Especialista en planificación urbana y sostenibilidad ambiental.",
    titulos: [
      "Arquitecto - Universidad Nacional de Trujillo",
      "Magíster en Ciencias con mención en Gestión Ambiental - UNT",
    ],
    publicaciones: [
      { id: 1, titulo: "Estrategias de Diseño Bioclimático", descripcion: "Análisis de la arquitectura tradicional en la costa norte peruana.", url: "#" },
      { id: 2, titulo: "Planificación Urbana Sostenible", descripcion: "Modelos de crecimiento para ciudades intermedias.", url: "#" },
    ],
    orcid: "https://orcid.org/0000-0001-XXXX-XXXX",
  },
  {
    nombre: "Adriana Nora Scaletti Cárdenas",
    grado: "Doctor",
    cargo: "Profesor Principal",
    tipo: "Tiempo Completo",
    correo: "ascaletti@pucp.pe",
    imagen: "/Impacto (2).jpg",
    biografia: "Arquitecta por la Universidad Ricardo Palma, Magíster en Restauración de Monumentos por La Sapienza de Roma y Doctora en Historia del Arte por la Universidad Pablo de Olavide de Sevilla.",
    titulos: [
      "Doctora en Historia del Arte y Gestión Cultural",
      "Magíster en Restauración de Monumentos",
      "Arquitecta - URP",
    ],
    publicaciones: [
      { id: 1, titulo: "Restauración de Monumentos Virreinales", descripcion: "Estudio sobre técnicas constructivas tradicionales.", url: "#" },
    ],
    orcid: "https://orcid.org/0000-0002-YYYY-YYYY",
  },
  {
    nombre: "Daniela Paredes",
    grado: "Docente - Magíster",
    cargo: "Docente de Diseño Arquitectónico",
    tipo: "Tiempo Parcial",
    correo: "dparedes@unitru.edu.pe",
    imagen: "/Impacto (3).jpg",
    biografia: "Especialista en diseño de interiores y mobiliario. Su práctica se centra en la relación entre el espacio y el usuario a través de la materialidad.",
    titulos: [
      "Magíster en Diseño de Interiores",
      "Arquitecta - UNT",
    ],
    publicaciones: [],
    orcid: "",
  },
] as const;

export default function DocentesPage() {
  const [selectedDocente, setSelectedDocente] = useState<(typeof DOCENTES)[number] | null>(null);

  const openModal = (docente: (typeof DOCENTES)[number]) => {
    setSelectedDocente(docente);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedDocente(null);
    document.body.style.overflow = "unset";
  };

  return (
    <main className="min-h-screen w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Docentes
        </span>
      </div>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 md:px-12 md:py-12">
        <header className="space-y-4 text-center">
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">Docentes</h1>
          <div className="mx-auto h-0.5 w-10 bg-[#f2d785]" />
          <p className="mx-auto max-w-2xl text-sm leading-7 text-foreground/72 md:text-base">
            Profesionales comprometidos con la excelencia académica y la formación 
            integral de los futuros arquitectos del país.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {DOCENTES.map((docente, index) => (
            <article
              key={`${docente.nombre}-${index}`}
              onClick={() => openModal(docente)}
              className="group relative cursor-pointer overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(13,13,13,0.14)]"
            >
              <div className={`relative h-72 overflow-hidden ${index % 3 === 0 ? "bg-[#8ebfa8]" : index % 3 === 1 ? "bg-[#d94e5a]" : "bg-[#4a3a2d]"}`}>
                <Image src={docente.imagen} alt={docente.nombre} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.82),rgba(13,13,13,0.18)_52%,transparent)]" />

                <div className="absolute left-4 top-4">
                  <span className="rounded-full border border-white/15 bg-[#f2d785] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#7a5c00] shadow-lg">
                    {docente.grado.split(" - ")[1] || docente.grado}
                  </span>
                </div>

                <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur">
                  {docente.tipo}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="h-0.5 w-12 bg-[#d94e5a]" />
                  <p className="mt-3 text-xl font-semibold leading-tight text-white">{docente.nombre}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 px-6 py-5">
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">{docente.cargo}</p>
                  <p className="text-sm font-medium text-foreground/65">{docente.correo}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2d785] text-[#7a5c00] transition-colors group-hover:bg-[#d94e5a] group-hover:text-white">
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedDocente && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal} />

          <div className="relative flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-2xl md:grid md:max-h-[90vh] md:grid-cols-12">
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 z-[110] rounded-full bg-black/10 p-2 transition-colors hover:bg-black/20 md:right-6 md:top-6"
            >
              <X className="h-6 w-6 text-black" />
            </button>

            <div className="relative h-[300px] shrink-0 bg-black md:col-span-5 md:h-full">
              <Image src={selectedDocente.imagen} alt={selectedDocente.nombre} fill className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.62),transparent_55%)] md:bg-[linear-gradient(to_right,rgba(13,13,13,0.62),transparent_55%)]" />
            </div>

            <div className="overflow-y-auto bg-[#fdfaf1] md:col-span-7">
              <div className="space-y-2 bg-[#d94e5a] p-8 text-white md:p-10">
                <h3 className="text-3xl font-bold uppercase leading-tight md:text-4xl">{selectedDocente.nombre}</h3>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-black/55">
                  {selectedDocente.cargo} — {selectedDocente.grado}
                </p>
              </div>

              <div className="space-y-10 p-8 md:p-10">
                <div className="space-y-6">
                  <h4 className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-black">
                    <span className="h-0.5 w-8 bg-black/20" /> Contacto
                  </h4>
                  <div className="flex items-center gap-4">
                    <div className="rounded-full bg-green-500 p-3 shadow-lg">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <a href={`mailto:${selectedDocente.correo}`} className="text-lg font-semibold text-gray-700 transition-colors hover:text-[#d94e5a]">
                      {selectedDocente.correo}
                    </a>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-black">
                    <span className="h-0.5 w-8 bg-black/20" /> Títulos
                  </h4>
                  <ul className="space-y-3">
                    {selectedDocente.titulos.map((titulo, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[#d94e5a]" />
                        <span className="font-medium leading-relaxed text-gray-700">{titulo}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedDocente.publicaciones.length > 0 && (
                  <div className="space-y-6 pb-6">
                    <h4 className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-black">
                      <span className="h-0.5 w-8 bg-black/20" /> Publicaciones
                    </h4>
                    <div className="space-y-4">
                      {selectedDocente.publicaciones.map((pub) => (
                        <div key={pub.id} className="group/pub space-y-2 rounded-[1.25rem] border border-black/5 bg-white p-6 shadow-sm transition-all hover:border-[#d94e5a]">
                          <div className="flex items-start justify-between gap-4">
                            <h5 className="font-bold leading-tight text-black">{pub.titulo}</h5>
                            <a href={pub.url} target="_blank" rel="noopener noreferrer" className="rounded-full p-2 transition-colors hover:bg-[#fdf1d4]">
                              <ExternalLink className="h-4 w-4 text-gray-400 group-hover/pub:text-[#d94e5a]" />
                            </a>
                          </div>
                          <p className="text-sm font-medium leading-relaxed text-gray-500">{pub.descripcion}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-4 pt-4">
                  {selectedDocente.orcid && (
                    <a
                      href={selectedDocente.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#d94e5a] bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#d94e5a] transition-all hover:bg-[#d94e5a] hover:text-white"
                    >
                      Orcid <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button className="inline-flex items-center gap-2 rounded-xl bg-[#d94e5a] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-all hover:scale-105 active:scale-95">
                    Ver CV UNT <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
