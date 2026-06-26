'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

type Slide = {
  src: string;
  title: string;
  description?: string;
};

const SLIDE_DURATION = 7000;

const SLIDES: Slide[] = [
  {
    src: '/arqui-banner.jpeg',
    title: 'Escuela de Arquitectura y Urbanismo',
    description: 'Innovacion, investigacion y compromiso con el entorno urbano.',
  },
  {
    src: '/banner.jpeg',
    title: 'Espacios para crear',
    description: 'Ambientes academicos y talleres disenados para potenciar tu creatividad.',
  },
  {
    src: '/arqui-banner.jpeg',
    title: 'Proyeccion internacional',
    description: 'Programas de movilidad y convenios con instituciones destacadas.',
  },
];

const STATS = [
  { value: "+2,400", label: "Estudiantes matriculados" },
  { value: "58", label: "Docentes especializados" },
  { value: "6", label: "Laboratorios y talleres" },
  { value: "+70", label: "Años de trayectoria" },
];

const NEWS = [
  {
    category: "Eventos",
    title: "Exposición: Visiones Urbanas Trujillo 2050",
    date: "25 Abril, 2025",
    href: "/eventos",
  },
  {
    category: "Premios",
    title: "Estudiante FAU gana primer lugar en concurso nacional de diseño urbano",
    date: "10 Abril, 2025",
    href: "/premios",
  },
  {
    category: "Investigaciones",
    title: "Publicación: Arquitectura del agua en el desierto costero peruano",
    date: "15 Marzo, 2025",
    href: "/investigaciones",
  },
  {
    category: "Anuncios Oficiales",
    title: "Matrícula Semestre 2025-I: fechas y procedimiento",
    date: "01 Marzo, 2025",
    href: "/anuncios-oficiales",
  },
];

const PROGRAMS = [
  {
    number: "01",
    accent: "bg-[#d94e5a]",
    title: "Pregrado en Arquitectura",
    description:
      "Programa de 10 ciclos que integra diseño, tecnología constructiva, urbanismo y gestión del patrimonio.",
    link: "Ver malla curricular →",
    href: "/pregrado",
  },
  {
    number: "02",
    accent: "bg-[#8ebfa8]",
    title: "Investigación y Posgrado",
    description:
      "Líneas de investigación activas en urbanismo sostenible, patrimonio, representación gráfica y tecnología.",
    link: "Ver investigaciones →",
    href: "/investigaciones",
  },
  {
    number: "03",
    accent: "bg-[#f2d785]",
    title: "Movilidad y Convenios",
    description:
      "Intercambios nacionales e internacionales con universidades aliadas. Asesoría en la Oficina de Relaciones Exteriores.",
    link: "Ver convenios →",
    href: "/movilidad",
  },
];

const GALLERY = [
  {
    title: "Investigaciones",
    tone: "from-[#5a7f6d] to-[#8ebfa8]",
    shape: "house",
    href: "/investigaciones",
  },
  {
    title: "Seminarios",
    tone: "from-[#5d3f45] to-[#d94e5a]/55",
    shape: "circle",
    href: "/seminarios",
  },
  {
    title: "Trabajos académicos",
    tone: "from-[#324862] to-[#5d81aa]",
    shape: "window",
    href: "/trabajos-academicos",
  },
  {
    title: "Tesis & proyectos",
    tone: "from-[#6d5a30] to-[#f2d785]/70",
    shape: "triangle",
    href: "/investigaciones",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const heroImageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, []);

  const handleSelectSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handlePreviousSlide = () => {
    setCurrentSlide((previous) => (previous - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % SLIDES.length);
  };

  const renderHighlightedTitle = (index: number) => {
    if (index === 0) {
      return (
        <>
          <span className="block">Escuela de Arquitectura y</span>
          <span className="block text-[#d94e5a] italic">Urbanismo</span>
        </>
      );
    }

    if (index === 1) {
      return (
        <>
          <span className="block">Espacios para</span>
          <span className="block text-[#d94e5a] italic">crear</span>
        </>
      );
    }

    return (
      <>
        <span className="block">Proyección</span>
        <span className="block text-[#d94e5a] italic">internacional</span>
      </>
    );
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStartX(event.clientX);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX === null) {
      return;
    }

    const deltaX = event.clientX - dragStartX;
    if (Math.abs(deltaX) < 90) {
      return;
    }

    if (deltaX < 0) {
      handleNextSlide();
    } else {
      handlePreviousSlide();
    }

    setDragStartX(event.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    setDragStartX(null);
  };

  return (
    <main className="bg-[#f5f3ee] text-[#0d0d0d]">
      <section className="hero-font-reset relative -mx-2 min-h-[74vh] overflow-x-hidden border-b border-black/10 sm:-mx-3 lg:-mx-4 lg:min-h-[78vh]">
        {SLIDES.map((slide, index: number) => {
          const isActive = index === currentSlide;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isActive ? 'opacity-100' : 'opacity-0'}`}
              aria-hidden={isActive ? 'false' : 'true'}
            >
              <div className="grid h-full min-h-[74vh] md:grid-cols-2 lg:min-h-[78vh]">
                <div className="flex flex-col justify-between border-b border-black/10 px-6 py-10 md:border-b-0 md:border-r md:px-10 md:py-12 lg:px-10 lg:py-14">
                  <div className="max-w-2xl">
                    <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#d94e5a]">
                      — Universidad Nacional de Trujillo · 2026
                    </p>
                    <h2 className="max-w-xl text-[2.4rem] font-normal leading-[0.9] tracking-[-0.04em] md:text-[5.5rem] lg:text-[6.2rem]">
                      {renderHighlightedTitle(index)}
                    </h2>
                  </div>

                  <div className="mt-8 max-w-md space-y-6 lg:mt-10">
                    {slide.description && (
                      <p className="max-w-sm text-sm leading-7 text-black/60 md:text-base md:leading-8">
                        {slide.description}
                      </p>
                    )}

                    <div className="z-10 flex flex-wrap gap-3">
                      <Link
                        href="/escuela"
                        className="border border-black bg-black px-7 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
                      >
                        Explorar escuela
                      </Link>
                      <Link
                        href="/galeria"
                        className="border border-black px-7 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-black hover:text-[#f5f3ee]"
                      >
                        Ver galería →
                      </Link>
                    </div>
                  </div>
                </div>

                <div
                  ref={heroImageRef}
                  className="relative min-h-[38vh] overflow-hidden bg-[#c8c4b8] md:min-h-full"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  role="group"
                  aria-label="Carrusel hero"
                >
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(142,191,168,0.16)_0%,rgba(45,74,58,0.35)_40%,rgba(13,13,13,0.08)_100%)]" />
                  <div className="absolute inset-0 opacity-[0.08]" aria-hidden="true">
                    <svg viewBox="0 0 600 500" className="h-full w-full">
                      <rect x="60" y="180" width="120" height="220" fill="none" stroke="#f5f3ee" strokeWidth="1" />
                      <rect x="200" y="120" width="180" height="280" fill="none" stroke="#f5f3ee" strokeWidth="1.5" />
                      <rect x="400" y="200" width="140" height="200" fill="none" stroke="#f5f3ee" strokeWidth="1" />
                      <line x1="0" y1="400" x2="600" y2="400" stroke="#f5f3ee" strokeWidth="0.5" />
                    </svg>
                  </div>
                  <div className="absolute left-6 top-6 z-10 border border-white/20 bg-black/25 px-4 py-2 text-[9px] uppercase tracking-[0.16em] text-[#f5f3ee] backdrop-blur-sm">
                    {String(index + 1).padStart(2, '0')} / 03
                  </div>
                  <div className="absolute bottom-6 left-6 z-10 text-[10px] uppercase tracking-[0.12em] text-[#f5f3ee]/85">
                    Campus FAU — Trujillo, Perú
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-2 md:right-10 md:top-1/2 md:-translate-y-1/2">
          {SLIDES.map((_, index) => {
            const isActive = index === currentSlide;

            return (
              <button
                key={index}
                type="button"
                onClick={() => handleSelectSlide(index)}
                className={`h-2 w-2 rounded-full border border-[#0d0d0d]/25 transition-colors duration-300 ${isActive ? 'bg-[#d94e5a]' : 'bg-[#0d0d0d]/20'}`}
                aria-label={`Mostrar diapositiva ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
              />
            );
          })}
        </div>
      </section>

      <div className="border-b border-black/10 px-6 py-3 md:px-10 lg:px-10">
        <p className="text-[9px] uppercase tracking-[0.18em] text-black/45">Carrusel institucional</p>
      </div>

      <section className="border-b border-black/10">
        <div className="grid md:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-b border-black/10 px-8 py-8 md:border-b-0 ${index < STATS.length - 1 ? 'md:border-r md:border-black/10' : ''}`}
            >
              <div className="text-3xl font-normal tracking-[-0.04em] md:text-[2.4rem]">
                {stat.value.split('').map((part, partIndex) =>
                  part === '+' ? <span key={`${stat.label}-${partIndex}`} className="text-[#d94e5a]">+</span> : part,
                )}
              </div>
              <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-black/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="flex items-end justify-between gap-6 border-b border-black/10 px-6 py-8 md:px-10 lg:px-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Noticias recientes</span>
          <a href="/noticias" className="text-[11px] uppercase tracking-[0.14em] text-[#d94e5a]">Ver todas →</a>
        </div>

        <div className="grid md:grid-cols-[2fr_1fr]">
          <Link href="/anuncios-oficiales" className="block border-b border-black/10 md:border-b-0 md:border-r md:border-black/10">
            <div className="relative min-h-[320px] overflow-hidden bg-[linear-gradient(135deg,#2d4a3a_0%,#8ebfa8_100%)]">
              <div className="absolute inset-0 opacity-30">
                <svg viewBox="0 0 500 320" className="h-full w-full">
                  <rect width="500" height="320" fill="#1a3a2a" />
                  <rect x="40" y="60" width="200" height="200" fill="none" stroke="#8ebfa8" strokeWidth="1" />
                  <rect x="280" y="100" width="160" height="160" fill="none" stroke="#f2d785" strokeWidth="0.8" />
                  <circle cx="350" cy="140" r="40" fill="none" stroke="#d94e5a" strokeWidth="0.8" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.88)_0%,transparent_60%)]" />
              <div className="absolute bottom-0 left-0 max-w-3xl p-7 text-[#f5f3ee]">
                <span className="inline-flex bg-[#d94e5a] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em]">Anuncios Oficiales</span>
                <h3 className="mt-4 text-3xl font-normal leading-[1.1] md:text-[2rem]">
                  Nuevo convenio CEAU + Arauco + CASARED impulsa la investigación en materiales sostenibles
                </h3>
                <p className="mt-3 text-[10px] uppercase tracking-[0.12em] text-[#f5f3ee]/70">15 Mayo, 2025 · 4 min de lectura</p>
              </div>
            </div>
            <div className="px-7 py-6">
              <p className="max-w-3xl text-sm leading-7 text-black/60">
                La Facultad suscribió un acuerdo tripartito que abre líneas de investigación aplicada en construcción sostenible y acceso a materiales de última generación para estudiantes y docentes.
              </p>
            </div>
          </Link>

          <aside className="divide-y divide-black/10">
            {NEWS.map((news) => (
              <Link key={news.title} href={news.href} className="block p-6 transition-colors hover:bg-black/5">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#d94e5a]">{news.category}</p>
                <h4 className="mt-2 text-[1.05rem] leading-snug">{news.title}</h4>
                <p className="mt-2 text-[10px] uppercase tracking-[0.1em] text-black/45">{news.date}</p>
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="flex items-end justify-between gap-6 border-b border-black/10 px-6 py-8 md:px-10 lg:px-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Programas académicos</span>
          <a href="/pregrado" className="text-[11px] uppercase tracking-[0.14em] text-[#d94e5a]">Estudios →</a>
        </div>

        <div className="grid md:grid-cols-3">
          {PROGRAMS.map((program, index) => (
            <article
              key={program.title}
              className={`border-b border-black/10 px-6 py-8 md:border-b-0 ${index < PROGRAMS.length - 1 ? 'md:border-r md:border-black/10' : ''}`}
            >
              <div className="text-[3.2rem] leading-none text-black/10 md:text-[4rem]">{program.number}</div>
              <div className={`mt-4 h-[2px] w-10 ${program.accent}`} />
              <h3 className="mt-5 text-2xl font-normal leading-tight">{program.title}</h3>
              <p className="mt-4 max-w-sm text-sm leading-7 text-black/55">{program.description}</p>
              <Link href={program.href} className="mt-6 inline-block text-[10px] font-bold uppercase tracking-[0.14em] text-[#d94e5a] transition-colors hover:text-[#0d0d0d]">{program.link}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-10 border-b border-black/10 md:mb-14">
        <div className="flex items-end justify-between gap-6 border-b border-black/10 px-6 py-6 md:px-10 lg:px-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Galería académica</span>
          <a href="/galeria" className="text-[11px] uppercase tracking-[0.14em] text-[#d94e5a]">Ver galería →</a>
        </div>

        <div className="grid md:grid-cols-4">
          {GALLERY.map((item, index) => (
            <Link key={item.title} href={item.href} className={`block border-b border-black/10 ${index < GALLERY.length - 1 ? 'md:border-r md:border-black/10' : ''}`}>
              <div className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${item.tone}`}>
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 200 140" className="h-full w-full">
                    {item.shape === 'house' && (
                      <>
                        <rect x="72" y="52" width="56" height="42" fill="none" stroke="#f5f3ee" strokeWidth="1" />
                        <polygon points="72,52 100,34 128,52" fill="none" stroke="#f5f3ee" strokeWidth="1" />
                      </>
                    )}
                    {item.shape === 'circle' && <circle cx="100" cy="70" r="24" fill="none" stroke="#f5f3ee" strokeWidth="1" />}
                    {item.shape === 'window' && (
                      <>
                        <rect x="70" y="45" width="60" height="42" fill="none" stroke="#f5f3ee" strokeWidth="1" />
                        <line x1="70" y1="60" x2="130" y2="60" stroke="#f5f3ee" strokeWidth="1" />
                        <line x1="100" y1="45" x2="100" y2="87" stroke="#f5f3ee" strokeWidth="1" />
                      </>
                    )}
                    {item.shape === 'triangle' && (
                      <polygon points="100,28 130,92 70,92" fill="none" stroke="#f5f3ee" strokeWidth="1" />
                    )}
                  </svg>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-[#0d0d0d] px-4 py-3 text-[9px] uppercase tracking-[0.12em] text-[#f5f3ee]">
                  {item.title}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

