"use client";

import Image from "next/image";

const docentes = [
  {
    nombre: "Arq. Mariana Torres",
    cargo: "Coordinadora Académica",
  },
  {
    nombre: "Arq. Julio Sánchez",
    cargo: "Docente de Proyectos Urbanos",
  },
  {
    nombre: "Arq. Daniela Paredes",
    cargo: "Docente de Diseño Arquitectónico",
  },
  {
    nombre: "Arq. Rodrigo Álvarez",
    cargo: "Docente de Construcción",
  },
  {
    nombre: "Arq. Laura Benites",
    cargo: "Docente de Representación Gráfica",
  },
  {
    nombre: "Arq. Emilio Ríos",
    cargo: "Docente de Historia y Teoría",
  },
] as const;

export default function DocentesPage() {
  return (
    <main className="w-full bg-[#fef4d8] text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-24 md:px-12">
        <header className="space-y-6">
          <h1 className="text-3xl font-bold uppercase text-foreground">
            Docentes
          </h1>
          <p className="max-w-2xl text-sm text-foreground/80 md:text-base">
            Nuestro equipo docente está conformado por profesionales con amplia
            experiencia académica y práctica, comprometidos con la formación
            integral de los futuros arquitectos.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {docentes.map((docente, index) => (
            <article
              key={`${docente.nombre}-${index}`}
              className="group relative flex min-h-[24rem] flex-col overflow-hidden rounded-[1.75rem] border border-black/10 shadow-[0_18px_36px_rgba(15,23,42,0.25)]"
            >
              <Image
                src="/arqui-banner.jpeg"
                alt={`Imagen representativa de ${docente.nombre}`}
                fill
                sizes="(min-width: 1280px) 22vw, (min-width: 768px) 36vw, 90vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/10 transition duration-300 group-hover:bg-black/30" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="relative mt-auto flex flex-col gap-2 p-6 text-white">
                <h2 className="text-lg font-semibold leading-tight md:text-xl">
                  {docente.nombre}
                </h2>
                <p className="text-sm font-medium text-white/80 md:text-base">
                  {docente.cargo}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
