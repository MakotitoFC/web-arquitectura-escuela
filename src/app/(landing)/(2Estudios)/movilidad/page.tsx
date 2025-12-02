"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

/* 🔗 Link actualizable al último Drive de la Oficina de Relaciones Exteriores */
export const LINK_DRIVE_OREX =
  "https://drive.google.com/YOUR_LAST_DRIVE_LINK";

/* 🎤 Testimonios — simulando BD */
export const TESTIMONIOS = [
  {
    id: 1,
    nombre: "María López",
    universidad: "Universidad Nacional Autónoma de México",
    pais: "México",
    comentario:
      "Una experiencia increíble que me permitió crecer personal y académicamente.",
    foto: "/impacto (1).jpg",
  },
  {
    id: 2,
    nombre: "Carlos Fernández",
    universidad: "Pontificia Universidad Católica de Chile",
    pais: "Chile",
    comentario:
      "Aprendí nuevas metodologías y viví una etapa inolvidable en mi formación.",
    foto: "/impacto (2).jpg",
  },
  {
    id: 3,
    nombre: "Ana Torres",
    universidad: "Universidade de São Paulo",
    pais: "Brasil",
    comentario:
      "El intercambio me abrió puertas y fortaleció mi visión profesional.",
    foto: "/impacto (3).jpg",
  },
  {
    id: 4,
    nombre: "Juan Benítez",
    universidad: "Universidade de São Paulo",
    pais: "Brasil",
    comentario:
      "El intercambio me abrió puertas y fortaleció mi visión profesional.",
    foto: "/impacto (4).jpg",
  },
  {
    id: 5,
    nombre: "Juan Benítez",
    universidad: "Universidade de São Paulo",
    pais: "Brasil",
    comentario:
      "El intercambio me abrió puertas y fortaleció mi visión profesional.",
    foto: "/impacto (5).jpg",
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
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      {/* Banner */}
      <section className="relative w-full h-64 flex items-center justify-center">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Movilidad"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <h1 className="relative text-3xl font-bold uppercase text-white bg-black/40 px-8 py-3 rounded-xl backdrop-blur">
          Movilidad Estudiantil
        </h1>
      </section>

      {/* Contenido */}
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-16 md:px-12">

        {/* Introducción */}
        <header className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">• Movilidad Académica</h2>
          <p className="text-gray-700 max-w-3xl leading-relaxed">
            La Escuela Profesional promueve la internacionalización a través de programas de 
            movilidad estudiantil y académica, brindando la oportunidad de vivir experiencias 
            formativas en universidades del extranjero. Más de{" "}
            <span className="font-bold text-black">50 estudiantes</span> ya 
            han aprovechado esta oportunidad.
          </p>
        </header>

        {/* ¿Quiénes te ayudan? */}
        <section className="space-y-6">
          <h3 className="text-lg font-semibold">• ¿Quiénes te ayudan en este proceso?</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Secretaría Académica */}
            <div className="bg-white rounded-xl border border-black/20 p-6 shadow">
              <h4 className="font-bold text-lg mb-2">Secretaría Académica</h4>
              <p className="text-gray-700 text-sm mb-4">
                Te orienta en trámites internos, emisión de documentos y requisitos académicos.
              </p>
              <a
                href="#secretaria" 
                className="bg-yellow-400 hover:bg-yellow-500 transition px-4 py-2 rounded-lg font-semibold text-sm inline-block"
              >
                Ver horarios de atención
              </a>
            </div>

            {/* Oficina de Relaciones Exteriores */}
            <div className="bg-white rounded-xl border border-black/20 p-6 shadow">
              <h4 className="font-bold text-lg mb-2">Oficina de Relaciones Exteriores</h4>
              <p className="text-gray-700 text-sm mb-4">
                Encargada de gestionar los intercambios, convenios internacionales y 
                postulación a programas de movilidad.
              </p>

              <div className="flex flex-col gap-2">
                <a
                  href="https://www.unitru.edu.pe/vri/internacionalizacion"
                  target="_blank"
                  className="bg-black text-white px-4 py-2 rounded-lg font-semibold hover:bg-black/80 text-sm"
                >
                  Página oficial
                </a>

                <a
                  href={LINK_DRIVE_OREX}
                  target="_blank"
                  className="bg-blue-500 px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 text-white text-sm"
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
  <h3 className="text-lg font-semibold">• Testimonios</h3>

  <p className="text-gray-700 text-sm">
    Más de <span className="font-bold">50 estudiantes</span> ya vivieron esta experiencia internacional.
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
      <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-xl">
        <Image
          src={actual.foto}
          alt={actual.nombre}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
          <div className="p-6 md:p-10 text-white max-w-lg">
            <p className="italic text-base md:text-lg mb-4">
              “{actual.comentario}”
            </p>

            <p className="font-semibold text-sm">{actual.nombre}</p>
            <p className="text-xs opacity-80">
              {actual.universidad} — {actual.pais}
            </p>

            <button className="mt-5 flex items-center gap-2 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-full">
              <span className="bg-white w-6 h-6 rounded-full flex items-center justify-center">
                ▶
              </span>
              <span className="text-sm font-medium">Ver historia completa</span>
            </button>
          </div>
        </div>

        {/* Flechas */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black transition"
        >
          ◀
        </button>

        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black transition"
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
            className={`w-3 h-3 rounded-full transition ${
              pageThumbs === i ? "bg-black" : "bg-black/30"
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
