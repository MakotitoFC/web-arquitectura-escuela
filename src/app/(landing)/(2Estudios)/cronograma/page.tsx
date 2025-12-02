"use client";

import Image from "next/image";

// Cronograma académico (simulando BD)
export const CRONOGRAMA_ACADEMICO = [
  {
    id: 1,
    nombre: "Semestre Académico 2025 - I",
    codigo: "2025-1",
    visible: true,
    imagen: "/cronograma/2025-1.jpeg",
    informacion: [
      "Matrículas: 24 al 29 de marzo del 2025",
      "Inicio de Clases: 07 de abril del 2025",
      "Término: 26 de julio del 2025"
    ]
  },
  {
    id: 2,
    nombre: "Semestre Académico 2025 - II",
    codigo: "2025-2",
    visible: true,
    imagen: "/cronograma/2025-2.jpeg",
    informacion: [
      "Matrículas: 18 al 23 de agosto del 2025",
      "Inicio de Clases: 01 de setiembre del 2025",
      "Término: 20 de diciembre del 2025"
    ]
  },
  {
    id: 3,
    nombre: "Semestre Académico 2024 - II",
    codigo: "2024-2",
    visible: true,
    imagen: "/cronograma/2024-2.jpeg",
    informacion: [
      "Matrículas: 20 al 25 de agosto del 2024",
      "Inicio de Clases: 02 de setiembre del 2024",
      "Término: 21 de diciembre del 2024"
    ]
  }
];

export default function PageCronograma() {
  const semestresVisibles = CRONOGRAMA_ACADEMICO.filter((s) => s.visible);

  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      {/* Banner */}
      <section className="relative w-full h-64 flex items-center justify-center">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Cronograma Académico"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <h1 className="relative text-3xl font-bold uppercase text-white bg-black/40 px-8 py-3 rounded-xl backdrop-blur">
          Cronograma Académico
        </h1>
      </section>

      {/* Contenido */}
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-12">
        {/* Título */}
        <header className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">• Semestres Académicos</h2>
          <p className="text-gray-700 max-w-3xl leading-relaxed">
            Consulta las fechas oficiales de matrículas, inicio y fin de clases
            de los semestres académicos vigentes.
          </p>
        </header>

        {/* Lista de semestres */}
        <div className="flex flex-col gap-12">
          {semestresVisibles.map((sem) => (
            <div
              key={sem.id}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border border-black/20 rounded-xl p-6 shadow-sm"
            >
              {/* Texto */}
              <div className="flex flex-col gap-4">
                <h3 className="text-lg font-semibold">{sem.nombre}</h3>

                <ul className="text-sm text-gray-700 leading-relaxed list-disc pl-5">
                  {sem.informacion.map((txt, idx) => (
                    <li key={idx}>{txt}</li>
                  ))}
                </ul>
              </div>

              {/* Imagen */}
              <div className="relative w-full h-72 border rounded-lg overflow-hidden">
                <Image
                  src={sem.imagen}
                  alt={sem.nombre}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
