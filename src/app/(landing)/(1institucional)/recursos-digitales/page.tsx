"use client";

import Image from "next/image";
import { BookOpen, ExternalLink, FileText, FolderKanban, Laptop, PlayCircle } from "lucide-react";

const RECURSOS = [
  {
    titulo: "Repositorio Drive de cursos",
    descripcion: "Materiales, láminas y recursos compartidos por cátedra.",
    href: "https://drive.google.com/",
  },
  {
    titulo: "AutoCAD para estudiantes",
    descripcion: "Acceso académico a software y licencias educativas.",
    href: "https://www.autodesk.com/education/edu-software/overview",
  },
  {
    titulo: "Biblioteca digital",
    descripcion: "Consulta de libros, papers y publicaciones académicas.",
    href: "https://www.unitru.edu.pe/biblioteca",
  },
  {
    titulo: "Canal de apoyo audiovisual",
    descripcion: "Tutoriales, clases grabadas y contenido de refuerzo.",
    href: "https://www.youtube.com/",
  },
  {
    titulo: "Plantillas y formatos",
    descripcion: "Formatos de entrega, rúbricas y plantillas institucionales.",
    href: "https://drive.google.com/",
  },
];

export default function RecursosDigitalesPage() {
  return (
    <main className="min-h-screen w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Recursos Digitales
        </span>
      </div>

      <section className="relative flex h-64 w-full items-center justify-center overflow-hidden">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Recursos Digitales"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.74),rgba(13,13,13,0.2)_55%,transparent)]" />
        <div className="relative rounded-[1.25rem] border border-white/15 bg-black/30 px-8 py-4 backdrop-blur-sm">
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-white">
            Recursos Digitales
          </h1>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-12 md:py-12">
        <header className="space-y-3">
          <h2 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">Centro de recursos</h2>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
          <p className="max-w-3xl text-sm leading-7 text-foreground/72 md:text-base">
            Aquí encontrarás accesos rápidos a recursos académicos y tecnológicos
            para apoyar tu aprendizaje continuo.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {RECURSOS.map((recurso) => (
            <a
              key={recurso.titulo}
              href={recurso.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(13,13,13,0.14)]"
            >
              <div className="flex items-start justify-between gap-4 bg-[#f9f4e8] p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d94e5a] text-white shadow-sm">
                  {recurso.titulo.includes("Biblioteca") ? <BookOpen className="h-5 w-5" /> : recurso.titulo.includes("AutoCAD") ? <Laptop className="h-5 w-5" /> : recurso.titulo.includes("Canal") ? <PlayCircle className="h-5 w-5" /> : recurso.titulo.includes("Plantillas") ? <FolderKanban className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                </div>
                <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-foreground/60">
                  Recurso
                </span>
              </div>

              <div className="space-y-4 p-6 pt-5">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{recurso.titulo}</h3>
                  <p className="mt-2 text-sm leading-7 text-foreground/72">{recurso.descripcion}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#0d0d0d] px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-[#d94e5a]">
                  Abrir recurso <ExternalLink className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
