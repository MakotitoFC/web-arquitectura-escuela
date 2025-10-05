'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Slide = {
  src: string;
  title: string;
  description?: string;
};

const SLIDE_DURATION = 7000;

const SLIDES: Slide[] = [
  {
    src: '/arqui-banner.jpeg',
    title: 'Facultad de Arquitectura y Urbanismo',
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

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, []);

  const handleSelectSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <main className="w-full">
      <section className="relative w-full min-h-[80vh] overflow-hidden">
        {SLIDES.map((slide, index: number) => {
          const isActive = index === currentSlide;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isActive ? 'opacity-100' : 'opacity-0'
                }`}
              aria-hidden={isActive ? "false" : "true"}
            >
              <Image
                src={slide.src}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
              <div className="absolute bottom-10 left-10 max-w-xl text-white">
                <h2 className="text-3xl font-bold drop-shadow-lg">{slide.title}</h2>
                {slide.description && (
                  <p className="mt-3 text-base leading-relaxed drop-shadow">
                    {slide.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-3">
          {SLIDES.map((_, index) => {
            const isActive = index === currentSlide;

            return (
              <button
                key={index}
                type="button"
                onClick={() => handleSelectSlide(index)}
                className={`h-3 w-3 rounded-full border border-white/80 transition-colors duration-300 ${isActive ? 'bg-white' : 'bg-white/30'
                  }`}
                aria-label={`Mostrar diapositiva ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
              />
            );
          })}
        </div>
      </section>
      <div className="min-h-screen"></div>
    </main>
  );
}

