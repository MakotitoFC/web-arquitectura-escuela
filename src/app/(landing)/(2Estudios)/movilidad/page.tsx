"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

/* 🔗 Link actualizable al último Drive de la Oficina de Relaciones Exteriores */
const LINK_DRIVE_OREX = "https://drive.google.com";

/* 🎤 Testimonios — simulando BD */
const TESTIMONIOS = [
  {
    id: 1,
    nombre: "María López",
    universidad: "Universidad Nacional Autónoma de México",
    pais: "México",
    comentario:
      "Una experiencia increíble que me permitió crecer personal y académicamente.",
    foto: "/Impacto (1).jpg",
  },
  {
    id: 2,
    nombre: "Carlos Fernández",
    universidad: "Pontificia Universidad Católica de Chile",
    pais: "Chile",
    comentario:
      "Aprendí nuevas metodologías y viví una etapa inolvidable en mi formación.",
    foto: "/Impacto (2).jpg",
  },
  {
    id: 3,
    nombre: "Ana Torres",
    universidad: "Universidade de São Paulo",
    pais: "Brasil",
    comentario:
      "El intercambio me abrió puertas y fortaleció mi visión profesional.",
    foto: "/Impacto (3).jpg",
  },
  {
    id: 4,
    nombre: "Juan Benítez",
    universidad: "Universidade de São Paulo",
    pais: "Brasil",
    comentario:
      "El intercambio me abrió puertas y fortaleció mi visión profesional.",
    foto: "/Impacto (4).jpg",
  },
  {
    id: 5,
    nombre: "Juan Benítez",
    universidad: "Universidade de São Paulo",
    pais: "Brasil",
    comentario:
      "El intercambio me abrió puertas y fortaleció mi visión profesional.",
    foto: "/Impacto (5).jpg",
  },
];

export default function PageMovilidad() {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((prev) => (prev + 1) % TESTIMONIOS.length);

  const prev = () =>
    setIndex((prev) =>
      prev === 0 ? TESTIMONIOS.length - 1 : prev - 1
    );

  const testimonio = TESTIMONIOS[index];

  return (
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Movilidad
        </span>
      </div>

      {/* Banner */}
      <section className="relative h-[24vh] min-h-[220px] w-full overflow-hidden">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Movilidad"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.72),rgba(13,13,13,0.18)_52%,transparent)]" />
      </section>

      {/* Contenido */}
      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">

        {/* Introducción */}
        <header className="mb-8 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
            Estudios
          </p>
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Movilidad Estudiantil
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
          <p className="max-w-3xl text-[15px] leading-8 text-foreground/78">
            La Escuela Profesional promueve la internacionalización a través de programas de 
            movilidad estudiantil y académica, brindando la oportunidad de vivir experiencias 
            formativas en universidades del extranjero. Más de{" "}
            <span className="font-bold text-foreground">50 estudiantes</span> ya 
            han aprovechado esta oportunidad.
          </p>
        </header>

        {/* ¿Quiénes te ayudan? */}
        <section className="mb-12 space-y-6">
          <h3 className="text-xl font-semibold">¿Quiénes te ayudan en este proceso?</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Secretaría Académica */}
            <div id="secretaria" className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
              <h4 className="text-base font-semibold mb-2">Secretaría Académica</h4>
              <p className="text-sm leading-7 text-foreground/72 mb-4">
                Te orienta en trámites internos, emisión de documentos y requisitos académicos.
              </p>
              <a
                href="/tramites" 
                className="inline-block border border-black bg-black px-5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                Ir a Trámites
              </a>
            </div>

            {/* Oficina de Relaciones Exteriores */}
            <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
              <h4 className="text-base font-semibold mb-2">Oficina de Relaciones Exteriores</h4>
              <p className="text-sm leading-7 text-foreground/72 mb-4">
                Encargada de gestionar los intercambios, convenios internacionales y 
                postulación a programas de movilidad.
              </p>

              <div className="flex flex-col gap-2">
                <a
                  href="https://www.unitru.edu.pe/vri/internacionalizacion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-black bg-black px-5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a] text-center"
                >
                  Página oficial
                </a>

                <a
                  href={LINK_DRIVE_OREX}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#d94e5a] bg-[#d94e5a] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#0d0d0d] hover:border-[#0d0d0d] text-center"
                >
                  Último Drive publicado
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonios con carrusel */}
        {/* TESTIMONIOS – Estilo Tumblr / Masonry */}
{/* === TESTIMONIOS – CARRUSEL AVANZADO === */}
{/* === TESTIMONIOS – CARRUSEL ESCALABLE === */}
<section className="space-y-8">
  <h3 className="text-xl font-semibold">Testimonios</h3>

  <p className="text-[15px] leading-8 text-foreground/78">
    Más de <span className="font-bold text-foreground">50 estudiantes</span> ya vivieron esta experiencia internacional.
  </p>

  {(() => {
  const TOTAL = TESTIMONIOS.length;
  const PAGE_SIZE = 3;

  const [indexDestacado, setIndexDestacado] = useState(0);
  const [pageThumbs, setPageThumbs] = useState(0);

  const totalPages = Math.ceil(TOTAL / PAGE_SIZE);

  // === AUTOPLAY CADA 5 SEGUNDOS ===
  useEffect(() => {
    const interval = setInterval(() => {
      const newIndex = (indexDestacado + 1) % TOTAL;
      setIndexDestacado(newIndex);
      setPageThumbs(Math.floor(newIndex / PAGE_SIZE));
    }, 5000);

    return () => clearInterval(interval);
  }, [indexDestacado]);

  // ➤ Avanzar destacado
  const next = () => {
    const newIndex = (indexDestacado + 1) % TOTAL;
    setIndexDestacado(newIndex);
    setPageThumbs(Math.floor(newIndex / PAGE_SIZE));
  };

  // ➤ Retroceder destacado
  const prev = () => {
    const newIndex =
      indexDestacado === 0 ? TOTAL - 1 : indexDestacado - 1;
    setIndexDestacado(newIndex);
    setPageThumbs(Math.floor(newIndex / PAGE_SIZE));
  };

  // ➤ Miniaturas visibles
  const start = pageThumbs * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const thumbsToShow = TESTIMONIOS.slice(start, end);

  const actual = TESTIMONIOS[indexDestacado];

  return (
    <div className="space-y-6">

      {/* === DESTACADO === */}
      <div className="relative w-full h-80 md:h-96 overflow-hidden rounded-[1.5rem] border border-black/10 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
        <Image
          src={actual.foto}
          alt={actual.nombre}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/15 flex items-center">
          <div className="px-14 md:px-16 py-6 md:py-10 max-w-lg">
            <p className="italic text-base md:text-lg mb-4 text-white/95">
              “{actual.comentario}”
            </p>

            <p className="font-semibold text-sm text-white/90">{actual.nombre}</p>
            <p className="text-xs text-white/75">
              {actual.universidad} — {actual.pais}
            </p>

            <a
              href="/noticias"
              className="mt-5 inline-flex items-center gap-2 border border-white/30 bg-white/15 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              Ver noticias
            </a>
          </div>
        </div>

        {/* Flechas */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
        >
          ◀
        </button>

        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
        >
          ▶
        </button>
      </div>

      {/* === MINIATURAS POR PÁGINAS === */}
      <div className="grid grid-cols-3 gap-4">
        {thumbsToShow.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              setIndexDestacado(item.id - 1);
              setPageThumbs(Math.floor((item.id - 1) / PAGE_SIZE));
            }}
            className={`relative h-28 md:h-32 rounded-lg overflow-hidden cursor-pointer group ${
              TESTIMONIOS[indexDestacado].id === item.id
                ? "ring-2 ring-yellow-400"
                : ""
            }`}
          >
            <Image
              src={item.foto}
              alt={item.nombre}
              fill
              className="object-cover group-hover:scale-110 transition"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-2">
              <p className="text-white text-xs leading-tight">{item.nombre}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación de miniaturas */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPageThumbs(i)}
            className={`h-2 w-2 rounded-full border border-black/25 transition-colors ${
              pageThumbs === i ? "bg-[#d94e5a]" : "bg-black/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
})()}

</section>




      </section>
    </main>
  );
}
