"use client";

import Link from "next/link";
import { BookOpen, Globe2, GraduationCap, HeartPulse, LibraryBig, Users } from "lucide-react";

const servicios = [
  {
    titulo: "Bienestar y Tutoría",
    descripcion:
      "Acompañamiento personalizado para el desarrollo académico y emocional del estudiantado.",
    href: "/bienestar-tutoria",
  },
  {
    titulo: "Laboratorios y Talleres",
    descripcion:
      "Acceso a espacios especializados para experimentar, prototipar y fortalecer competencias técnicas.",
    href: "/escuela/instalaciones",
  },
  {
    titulo: "Movilidad y Convenios",
    descripcion:
      "Programas de intercambio y pasantías con universidades aliadas a nivel nacional e internacional.",
    href: "/movilidad",
  },
  {
    titulo: "Bolsa de Prácticas",
    descripcion:
      "Oportunidades de inserción laboral en estudios de arquitectura y empresas del sector.",
    href: "https://www.facebook.com/use.unt",
    external: true,
  },
  {
    titulo: "Vida Universitaria",
    descripcion:
      "Actividades culturales, deportivas y proyectos colaborativos para fortalecer la comunidad estudiantil.",
    href: "/galeria",
  },
  {
    titulo: "Recursos Digitales",
    descripcion:
      "Biblioteca virtual, repositorios y herramientas tecnológicas para apoyar el aprendizaje continuo.",
    href: "/recursos-digitales",
  },
] as const;

export default function EstudiantesPage() {
  return (
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#f2d785] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f2d785]">
          Estudiantes
        </span>
      </div>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 md:px-12 md:py-12">
        <header className="space-y-4">
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Estudiantes
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
          <p className="max-w-2xl text-sm leading-7 text-foreground/72 md:text-base">
            Conoce los servicios y recursos disponibles para potenciar tu
            experiencia universitaria y consolidar tu trayectoria profesional.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio, index) => (
            <Link
              key={`${servicio.titulo}-${index}`}
              href={servicio.href}
              target={servicio.external ? "_blank" : undefined}
              rel={servicio.external ? "noopener noreferrer" : undefined}
              className="group relative flex min-h-[18rem] flex-col overflow-hidden rounded-[1.5rem] border border-black/10 bg-black shadow-[0_18px_36px_rgba(13,13,13,0.12)] outline-none transition duration-500 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#d94e5a]/40"
            >
              <div className={`absolute inset-0 ${index % 3 === 0 ? "bg-[#2d4a3e]" : index % 3 === 1 ? "bg-[#3a2d4a]" : "bg-[#2d3a4a]"}`} />
              <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.84),rgba(13,13,13,0.18)_55%,transparent)]" />
              <span className="absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(90deg,transparent,transparent_38px,rgba(242,215,133,0.3)_38px,rgba(242,215,133,0.3)_39px)]" />

              <div className="relative flex h-full flex-col justify-between p-6 text-white">
                <div className="flex items-start justify-between gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full ${index % 2 === 0 ? "bg-[#d94e5a]" : "bg-[#8ebfa8]"} text-white shadow-lg`}>
                    {index === 0 ? <HeartPulse className="h-5 w-5" /> : index === 1 ? <BookOpen className="h-5 w-5" /> : index === 2 ? <Globe2 className="h-5 w-5" /> : index === 3 ? <LibraryBig className="h-5 w-5" /> : index === 4 ? <GraduationCap className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/80 backdrop-blur">
                    Servicio
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="h-0.5 w-12 bg-[#f2d785]" />
                  <h2 className="text-lg font-semibold leading-tight text-white md:text-xl">
                  {servicio.titulo}
                  </h2>
                  <p className="text-sm leading-7 text-white/84 md:text-base">
                  {servicio.descripcion}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
