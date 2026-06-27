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
    imagen: "/cronograma.jpg",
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
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Cronograma
        </span>
      </div>

      {/* Banner */}
      <section className="relative h-[24vh] min-h-[220px] w-full overflow-hidden">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Cronograma Académico"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.72),rgba(13,13,13,0.18)_52%,transparent)]" />
      </section>

      {/* Contenido */}
      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">

        {/* Título */}
        <header className="mb-8 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
            Estudios
          </p>
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Cronograma Académico
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
          <p className="max-w-3xl text-[15px] leading-8 text-foreground/78">
            Consulta las fechas oficiales para el ciclo extraordinario, semestre 1 y semestre 2 del {a.anio}.
          </p>
        </header>

        {/* Bloque del año */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)] md:p-8">

          {/* TEXTO */}
          <div className="flex flex-col gap-6">

            {/* Año */}
            <h3 className="text-2xl font-bold">{a.anio}</h3>

            {/* Extraordinario */}
            <div>
              <h4 className="font-semibold text-base">Ciclo Extraordinario</h4>
              <ul className="mt-2 list-disc pl-5 text-sm leading-7 text-foreground/72">
                <li>Matrículas: {a.extraordinario.matriculas}</li>
                <li>Inicio: {a.extraordinario.inicio}</li>
                <li>Fin: {a.extraordinario.fin}</li>
              </ul>
            </div>

            {/* Semestre 1 */}
            <div>
              <h4 className="font-semibold text-base">Semestre 1</h4>
              <ul className="mt-2 list-disc pl-5 text-sm leading-7 text-foreground/72">
                <li>Matrículas: {a.semestre1.matriculas}</li>
                <li>Inicio: {a.semestre1.inicio}</li>
                <li>Fin: {a.semestre1.fin}</li>
              </ul>
            </div>

            {/* Semestre 2 */}
            <div>
              <h4 className="font-semibold text-base">Semestre 2</h4>
              <ul className="mt-2 list-disc pl-5 text-sm leading-7 text-foreground/72">
                <li>Matrículas: {a.semestre2.matriculas}</li>
                <li>Inicio: {a.semestre2.inicio}</li>
                <li>Fin: {a.semestre2.fin}</li>
              </ul>
            </div>

          </div>

          {/* IMAGEN con link */}
          <div className="relative w-full h-80 md:h-full overflow-hidden rounded-[1rem] border border-black/10 group">
            <Image
              src={a.imagen}
              alt={`Cronograma ${a.anio}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Botón ver publicación */}
            <a
              href={a.link}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 right-3 flex items-center gap-1.5 border border-white/20 bg-black/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f5f3ee] backdrop-blur-sm transition-colors hover:bg-black"
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-3.5 w-3.5'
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
