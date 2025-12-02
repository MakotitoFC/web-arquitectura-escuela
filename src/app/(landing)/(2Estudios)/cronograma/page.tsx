"use client";

import Image from "next/image";

// Cronograma académico (organizado por año)
// Cronograma académico — ahora con extraordinario completo
export const CRONOGRAMA_ANUAL = [
  {
    anio: 2025,
    imagen: "/cronograma.jpg",
    link: "https://www.facebook.com/photo/?fbid=1043632704475288&set=a.636217215216841",
    extraordinario: {
      matriculas: "01 al 05 de febrero del 2025",
      inicio: "10 de febrero del 2025",
      fin: "28 de marzo del 2025",
    },
    semestre1: {
      matriculas: "24 al 29 de marzo del 2025",
      inicio: "07 de abril del 2025",
      fin: "26 de julio del 2025",
    },
    semestre2: {
      matriculas: "18 al 23 de agosto del 2025",
      inicio: "01 de setiembre del 2025",
      fin: "20 de diciembre del 2025",
    },
  },
  {
    anio: 2024,
    imagen: "/cronograma/2024.jpeg",
    link: "https://facebook.com/publicacion-2024",
    extraordinario: {
      matriculas: "02 al 06 de febrero del 2024",
      inicio: "05 de febrero del 2024",
      fin: "22 de marzo del 2024",
    },
    semestre1: {
      matriculas: "25 al 30 de marzo del 2024",
      inicio: "08 de abril del 2024",
      fin: "27 de julio del 2024",
    },
    semestre2: {
      matriculas: "20 al 25 de agosto del 2024",
      inicio: "02 de setiembre del 2024",
      fin: "21 de diciembre del 2024",
    },
  },
];


// Obtener el año más reciente
const MOST_RECENT = CRONOGRAMA_ANUAL.sort((a, b) => b.anio - a.anio)[0];

export default function PageCronograma() {
  const a = MOST_RECENT;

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
      <section className="mx-auto w-full max-w-5xl flex flex-col gap-14 px-6 py-16 md:px-12">

        {/* Título */}
        <header className="space-y-4">
          <h2 className="text-xl font-semibold">• Año Académico {a.anio}</h2>
          <p className="text-gray-700 max-w-3xl leading-relaxed">
            Consulta las fechas oficiales para el ciclo extraordinario, semestre 1 y semestre 2.
          </p>
        </header>

        {/* Bloque del año */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border border-black/20 rounded-xl p-6 shadow-sm">

          {/* TEXTO */}
          <div className="flex flex-col gap-6">

            {/* Año */}
            <h3 className="text-2xl font-bold">{a.anio}</h3>

            {/* Extraordinario */}
            <div>
              <h4 className="font-semibold text-lg">Ciclo Extraordinario</h4>
              <ul className="list-disc pl-5 text-sm text-gray-700 leading-relaxed">
                <li>Matrículas: {a.extraordinario.matriculas}</li>
                <li>Inicio: {a.extraordinario.inicio}</li>
                <li>Fin: {a.extraordinario.fin}</li>
              </ul>
            </div>

            {/* Semestre 1 */}
            <div>
              <h4 className="font-semibold text-lg">Semestre 1</h4>
              <ul className="list-disc pl-5 text-sm text-gray-700 leading-relaxed">
                <li>Matrículas: {a.semestre1.matriculas}</li>
                <li>Inicio: {a.semestre1.inicio}</li>
                <li>Fin: {a.semestre1.fin}</li>
              </ul>
            </div>

            {/* Semestre 2 */}
            <div>
              <h4 className="font-semibold text-lg">Semestre 2</h4>
              <ul className="list-disc pl-5 text-sm text-gray-700 leading-relaxed">
                <li>Matrículas: {a.semestre2.matriculas}</li>
                <li>Inicio: {a.semestre2.inicio}</li>
                <li>Fin: {a.semestre2.fin}</li>
              </ul>
            </div>

          </div>

          {/* IMAGEN con link */}
          <div className="relative w-full h-80 border rounded-lg overflow-hidden group">
            <Image
              src={a.imagen}
              alt={`Cronograma ${a.anio}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* Botón ver publicación */}
            <a
              href={a.link}
              target="_blank"
              className="
                absolute top-2 right-2 bg-black/70 text-white text-xs 
                px-3 py-1 rounded-md backdrop-blur-sm shadow 
                hover:bg-black transition flex items-center gap-1
              "
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-4 w-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M13.828 10.172a4 4 0 010 5.656l-3.536 3.536a4 4 0 01-5.657-5.657l3.536-3.535a4 4 0 015.657 0z'
                />
              </svg>
              Ver publicación
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}
