"use client";

import Image from "next/image";
import Link from "next/link";

const YOUTUBE_FALLBACK_URL = "https://www.youtube.com/";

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
    <main className="w-full bg-[#fef4d8] text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-24 md:px-12">
        <header className="space-y-6">
          <h1 className="text-3xl font-bold uppercase text-foreground">
            Estudiantes
          </h1>
          <p className="max-w-2xl text-sm text-foreground/80 md:text-base">
            Conoce los servicios y recursos disponibles para potenciar tu
            experiencia universitaria y consolidar tu trayectoria profesional.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio, index) => (
            <Link
              key={`${servicio.titulo}-${index}`}
              href={servicio.href}
              target={servicio.external ? "_blank" : undefined}
              rel={servicio.external ? "noopener noreferrer" : undefined}
              className="group relative flex min-h-[24rem] flex-col overflow-hidden rounded-[1.75rem] border border-black/10 shadow-[0_18px_36px_rgba(15,23,42,0.25)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-black/40"
            >
              <Image
                src="/arqui-banner.jpeg"
                alt={`Imagen representativa de ${servicio.titulo}`}
                fill
                sizes="(min-width: 1280px) 22vw, (min-width: 768px) 36vw, 90vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/10 transition duration-300 group-hover:bg-black/30" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="relative mt-auto flex flex-col gap-2 p-6 text-white">
                <h2 className="text-lg font-semibold leading-tight md:text-xl">
                  {servicio.titulo}
                </h2>
                <p className="text-sm text-white/85 md:text-base">
                  {servicio.descripcion}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
