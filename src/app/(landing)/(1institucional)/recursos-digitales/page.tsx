"use client";

import Image from "next/image";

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
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      <section className="relative w-full h-64 flex items-center justify-center">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Recursos Digitales"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/25" />
        <h1 className="relative text-3xl font-bold uppercase text-white bg-black/40 px-8 py-3 rounded-xl backdrop-blur">
          Recursos Digitales
        </h1>
      </section>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16 md:px-12">
        <header className="space-y-3">
          <h2 className="text-xl font-semibold">• Centro de recursos</h2>
          <p className="text-gray-700 max-w-3xl leading-relaxed">
            Aquí encontrarás accesos rápidos a recursos académicos y tecnológicos
            para apoyar tu aprendizaje continuo.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RECURSOS.map((recurso) => (
            <a
              key={recurso.titulo}
              href={recurso.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl border border-black/15 p-5 shadow hover:shadow-md transition"
            >
              <h3 className="text-lg font-bold mb-1">{recurso.titulo}</h3>
              <p className="text-sm text-gray-700 mb-4">{recurso.descripcion}</p>
              <span
                className="inline-block px-4 py-2 rounded-lg text-white text-sm font-semibold transition bg-black hover:bg-black/80"
              >
                Abrir recurso
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
