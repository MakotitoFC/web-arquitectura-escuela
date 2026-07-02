/*import React from 'react'

const page = () => {
    return (
        <div>page</div>
    )
}
*/

"use client";
import {
  Landmark,
  Ruler,
  Hammer,
  Shield,
  Palette,
  Cpu
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// COLORES SEGÚN TIPO DE CURSO
const COLOR_TIPOS = {
  general: "bg-[#f2d785] text-[#0d0d0d]",
  especifico: "bg-[#8ebfa8] text-[#0d0d0d]",
  especialidad: "bg-[#d94e5a] text-white",
  electivo: "bg-[#5a7f6d] text-white",
};

// MALLA CURRICULAR (10 ciclos = 5 años)
const MALLA_ARQ = [
  {
    anio: "1er Año",
    ciclos: [
      {
        ciclo: "Nivel 1",
        creditos: 18,
        cursos: [
          { nombre: "Taller 1", codigo: "1ARC58", creditos: 8, tipo: "especifico" as const },
          { nombre: "Representación 1", codigo: "1ARC52", creditos: 3, tipo: "especifico" as const },
          { nombre: "Introducción a la Arquitectura", codigo: "1ARC42", creditos: 3, tipo: "general" as const },
          { nombre: "Matemáticas 1", codigo: "MAT116", creditos: 4, tipo: "general" as const },
        ],
      },
      {
        ciclo: "Nivel 2",
        creditos: 18,
        cursos: [
          { nombre: "Taller 2", codigo: "1ARC59", creditos: 8, tipo: "especifico" as const },
          { nombre: "Representación 2", codigo: "1ARC53", creditos: 3, tipo: "especifico" as const },
          { nombre: "Matemáticas 2", codigo: "MAT146", creditos: 4, tipo: "general" as const },
          { nombre: "Argumentación", codigo: "HUM113", creditos: 3, tipo: "general" as const },
        ],
      },
    ],
  },

  {
    anio: "2do Año",
    ciclos: [
      {
        ciclo: "Nivel 3",
        creditos: 18,
        cursos: [
          { nombre: "Taller 3", codigo: "ARC223", creditos: 8, tipo: "especifico" as const },
          { nombre: "Representación 3", codigo: "1ARC54", creditos: 3, tipo: "especifico" as const },
          { nombre: "Edificación y Sostenibilidad 1", codigo: "1ARC45", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Población y Territorio", codigo: "URB103", creditos: 3, tipo: "especialidad" as const },
        ],
      },
      {
        ciclo: "Nivel 4",
        creditos: 18,
        cursos: [
          { nombre: "Taller 4", codigo: "ARC224", creditos: 8, tipo: "especifico" as const },
          { nombre: "Estructuras 1", codigo: "1CIV95", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Representación 4", codigo: "1ARC55", creditos: 3, tipo: "especifico" as const },
          { nombre: "Sistemas Formales", codigo: "1ARC47", creditos: 3, tipo: "general" as const },
        ],
      },
    ],
  },

  {
    anio: "3er Año",
    ciclos: [
      {
        ciclo: "Nivel 5",
        creditos: 17,
        cursos: [
          { nombre: "Taller 5", codigo: "ARC325", creditos: 8, tipo: "especifico" as const },
          { nombre: "Construcción 1", codigo: "1ARC60", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Estructuras 2", codigo: "1CIV120", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Historia de la Arquitectura 3", codigo: "1ARC61", creditos: 3, tipo: "general" as const },
        ],
      },
      {
        ciclo: "Nivel 6",
        creditos: 18,
        cursos: [
          { nombre: "Taller 6", codigo: "ARC326", creditos: 8, tipo: "especifico" as const },
          { nombre: "Construcción 2", codigo: "1ARC62", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Instalaciones Eléctricas", codigo: "1ELE90", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Planificación Urbana", codigo: "URB210", creditos: 3, tipo: "especialidad" as const },
        ],
      },
    ],
  },

  {
    anio: "4to Año",
    ciclos: [
      {
        ciclo: "Nivel 7",
        creditos: 18,
        cursos: [
          { nombre: "Taller 7", codigo: "ARC423", creditos: 8, tipo: "especifico" as const },
          { nombre: "Estructuras 3", codigo: "1CIV150", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Gestión del Proyecto Arquitectónico", codigo: "1ARC80", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Confort Ambiental", codigo: "1ARC75", creditos: 3, tipo: "especialidad" as const },
        ],
      },
      {
        ciclo: "Nivel 8",
        creditos: 18,
        cursos: [
          { nombre: "Taller 8", codigo: "ARC424", creditos: 8, tipo: "especifico" as const },
          { nombre: "Sostenibilidad Arquitectónica", codigo: "1ARC95", creditos: 4, tipo: "especialidad" as const },
          { nombre: "Metodología de la Investigación", codigo: "1INV40", creditos: 3, tipo: "general" as const },
          { nombre: "Electivo 1", codigo: "ELEC01", creditos: 3, tipo: "electivo" as const },
        ],
      },
    ],
  },

  {
    anio: "5to Año",
    ciclos: [
      {
        ciclo: "Nivel 9",
        creditos: 17,
        cursos: [
          { nombre: "Taller 9", codigo: "ARC523", creditos: 8, tipo: "especifico" as const },
          { nombre: "Paisajismo", codigo: "1ARC110", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Diseño de Interiores", codigo: "1ARC120", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Electivo 2", codigo: "ELEC02", creditos: 3, tipo: "electivo" as const },
        ],
      },
      {
        ciclo: "Nivel 10",
        creditos: 17,
        cursos: [
          { nombre: "Taller 10", codigo: "ARC524", creditos: 8, tipo: "especifico" as const },
          { nombre: "Gestión Profesional", codigo: "1ARC130", creditos: 3, tipo: "general" as const },
          { nombre: "Electivo 3", codigo: "ELEC03", creditos: 3, tipo: "electivo" as const },
          { nombre: "Electivo 4", codigo: "ELEC04", creditos: 3, tipo: "electivo" as const },
        ],
      },
    ],
  },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Pregrado
        </span>
      </div>

      {/* Banner */}
      <section className="relative h-[24vh] min-h-[220px] w-full overflow-hidden">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Arquitectura"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.72),rgba(13,13,13,0.18)_52%,transparent)]" />
      </section>

      {/* Tabs Navigation */}
      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12">
        <header className="mb-8 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
            Estudios
          </p>
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Arquitectura y Urbanismo
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
        </header>

        <div className="flex flex-wrap justify-center gap-4 border-b border-black/10 pb-6">
          {[
            { id: 1, label: "Información" },
            { id: 2, label: "Temas Clave" },
            { id: 3, label: "Impacto Social" },
            { id: 4, label: "Perfil del Egresado" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-6 py-2 rounded-full font-semibold text-[11px] uppercase tracking-[0.1em] transition-all 
                ${activeTab === tab.id
                  ? "bg-[#0d0d0d] text-[#f5f3ee]"
                  : "border border-black/20 text-black/60 hover:bg-black/5"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

      </section>

      {/* Tabs Content */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 md:px-12">

        {/* TAB 1 – Información */}
        {activeTab === 1 && (
          <div className="space-y-6 animate-fadeIn mt-8">
            <h2 className="text-xl font-semibold">Información de la carrera</h2>

            <p className="text-justify leading-8 text-[15px] text-foreground/78">
              La Arquitectura y Urbanismo integran una serie de conocimientos, los
              cuales han sido la base del progreso tecnológico a fin de proyectar
              infraestructura moderna e inteligente, construcciones con instalaciones
              civiles, sistemas de servicio sanitario y eléctrico de primera clase;
              también comprende el aspecto del terreno para el aprovechamiento de
              recursos de la zona de edificación sea urbana o rural, las distribuciones
              armónicas y estructuras exteriores e interiores del proyecto de diseño
              constructivo con variados materiales incluyendo los prefabricados para
              mejorar resistencia y durabilidad; son temas de interés igualmente el
              desarrollo de los sistemas de seguridad en la construcción, seguridad
              vial, los estilos arquitectónicos, las estructuras especiales y los nuevos
              medios para generar visitas virtuales antes de ejecutar el proyecto
              arquitectónico.
            </p>

            <p className="text-justify leading-8 text-[15px] text-foreground/78">
              Esto posibilita un desarrollo urbano-arquitectónico sustentado en la
              planificación territorial y con estudios medioambientales que no afecten a
              la población, sino que, por el contrario, respeten y analicen las
              condiciones de equilibrio ecológico, sin dejar de lado la conservación de
              monumentos arquitectónicos para integrarlos al contexto contemporáneo.
            </p>
            {/* Imagen decorativa */}
            <div className="w-full flex justify-center">
              <div className="overflow-hidden rounded-[1.5rem] border border-black/10">
                <Image
                  src="/arqui-banner.jpeg"
                  alt="Arquitectura Información"
                  width={700}
                  height={400}
                  className="object-cover"
                />
              </div>
            </div>

            {/* Botón para ir a malla */}
            <div className="text-center mt-6">
              <button
                onClick={() => {
                  document.getElementById("malla-curricular")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border border-black bg-black px-8 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                ¿Qué vas a aprender?
              </button>
            </div>

          </div>

        )}

        {/* TAB 2 – Temas Clave con Tarjetas */}
        {activeTab === 2 && (
          <div className="space-y-6 animate-fadeIn mt-8">
            <h2 className="text-xl font-semibold">Temas y Competencias Clave</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

              {/* Card 1 */}
              <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                <Landmark className="h-8 w-8 text-[#d94e5a] mb-3" />
                <h4 className="text-base font-semibold text-foreground mb-1">Infraestructura Moderna</h4>
                <p className="text-sm leading-7 text-foreground/72">
                  Construcciones con instalaciones civiles avanzadas y sistemas sanitarios y eléctricos de primera clase.
                </p>
              </div>

              {/* Card 2 */}
              <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                <Ruler className="h-8 w-8 text-[#d94e5a] mb-3" />
                <h4 className="text-base font-semibold text-foreground mb-1">Análisis del Terreno</h4>
                <p className="text-sm leading-7 text-foreground/72">
                  Evaluación del terreno y recursos disponibles en zonas urbanas y rurales.
                </p>
              </div>

              {/* Card 3 */}
              <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                <Hammer className="h-8 w-8 text-[#d94e5a] mb-3" />
                <h4 className="text-base font-semibold text-foreground mb-1">Diseño Constructivo</h4>
                <p className="text-sm leading-7 text-foreground/72">
                  Estructuras interiores y exteriores con materiales modernos y prefabricados.
                </p>
              </div>

              {/* Card 4 */}
              <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                <Shield className="h-8 w-8 text-[#d94e5a] mb-3" />
                <h4 className="text-base font-semibold text-foreground mb-1">Seguridad y Normativa</h4>
                <p className="text-sm leading-7 text-foreground/72">
                  Seguridad en la construcción, seguridad vial y normativa técnica aplicada.
                </p>
              </div>

              {/* Card 5 */}
              <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                <Palette className="h-8 w-8 text-[#d94e5a] mb-3" />
                <h4 className="text-base font-semibold text-foreground mb-1">Estilos Arquitectónicos</h4>
                <p className="text-sm leading-7 text-foreground/72">
                  Estilos, estructuras especiales y tendencias contemporáneas.
                </p>
              </div>

              {/* Card 6 */}
              <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                <Cpu className="h-8 w-8 text-[#d94e5a] mb-3" />
                <h4 className="text-base font-semibold text-foreground mb-1">Tecnologías Digitales</h4>
                <p className="text-sm leading-7 text-foreground/72">
                  Visitas virtuales, modelado previo y herramientas digitales aplicadas al diseño.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3 – Impacto Social */}
        {activeTab === 3 && (
          <div className="space-y-6 animate-fadeIn mt-8">
            <h2 className="text-xl font-semibold">Impacto y Aporte Social</h2>

            <p className="text-justify leading-8 text-[15px] text-foreground/78">
              La aportación de los arquitectos en nuestra sociedad es evidente a través de sus obras,
              siempre orientadas al servicio público o privado, ya sea desarrolladas por iniciativa
              del Estado o de particulares. Conforme a la magnitud y complejidad del proyecto, se
              exige un alto grado de conocimiento y profesionalismo.
            </p>
            {/* Mosaico de imágenes */}
            {/* Mosaico interactivo */}
            {/* Mosaico interactivo */}
            <div className="grid grid-cols-1 gap-4 mt-10 md:grid-cols-3">
              {[
                {
                  src: "/Impacto (1).jpg",
                  titulo: "Integración Urbana",
                  desc: "Proyectos que mejoran la convivencia y movilidad de la ciudad.",
                },
                {
                  src: "/Impacto (2).jpg",
                  titulo: "Patrimonio Cultural",
                  desc: "Preservación y puesta en valor de edificios históricos.",
                },
                {
                  src: "/Impacto (3).jpg",
                  titulo: "Arquitectura Sostenible",
                  desc: "Soluciones ecológicas para el desarrollo urbano responsable.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden h-56 rounded-xl shadow-lg group"
                >
                  {/* Imagen */}
                  <Image
                    src={item.src}
                    alt={item.titulo}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-125 group-hover:origin-left"
                  />

                  {/* Pestaña inicial con ícono (solo visible sin hover) */}
                  <div
                    className="
          absolute inset-y-0 left-0 w-12 
          bg-black/40 backdrop-blur-sm
          flex items-center justify-center
          text-white
          transition-all duration-500
          group-hover:-translate-x-full
          z-20
        "
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      className='h-6 w-6 opacity-90'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 00-9.95 9h.02A10 10 0 1112 22a10 10 0 000-20z'
                      />
                    </svg>
                  </div>

                  {/* Overlay con texto (solo aparece en hover) */}
                  <div
                    className="
          absolute inset-y-0 left-0 w-0 
          group-hover:w-full 
          transition-all duration-500 
          bg-black/70 
          flex flex-col justify-center 
          px-6 text-[#f5f3ee]
          overflow-hidden
          opacity-0 group-hover:opacity-100
        "
                  >
                    <h4 className="mb-1 text-lg font-bold text-[#f5f3ee] drop-shadow-sm">{item.titulo}</h4>
                    <p className="text-sm text-[#f5f3ee]/90 drop-shadow-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>



          </div>
        )}

        {/* TAB 4 – Perfil del Egresado */}
        {activeTab === 4 && (
          <div className="mt-8 space-y-4 text-foreground/78 leading-8 text-[15px]">
            <h2 className="text-xl font-semibold text-foreground">Perfil del Egresado de Arquitectura y Urbanismo</h2>
            <div className="border-l-4 border-[#d94e5a] pl-4">
              • Diseña, gestiona e investiga proyectos urbano–arquitectónicos con visión inclusiva e innovadora.
            </div>

            <div className="border-l-4 border-[#8ebfa8] pl-4">
              • Aplica teorías, métodos y normas del diseño arquitectónico con criterio técnico.
            </div>

            <div className="border-l-4 border-[#f2d785] pl-4">
              • Analiza el impacto social y ambiental de los proyectos que desarrolla.
            </div>

            <div className="border-l-4 border-[#0d0d0d] pl-4">
              • Muestra ética profesional, pensamiento crítico y compromiso socioambiental.
            </div>
          </div>

        )}
        {/* MALLA CURRICULAR – CARRUSEL */}
        <section id="malla-curricular" className="mt-20 border-t border-black/10 pt-12">
          <h2 className="text-2xl font-bold text-center mb-10 uppercase tracking-[0.04em]">
            Malla Curricular de Arquitectura (Pregrado)
          </h2>

          {/* BOTÓN DESCARGA */}
          <div className="text-center mb-8">
            <a
              href="/malla-arquitectura.pdf"
              download
              className="border border-black bg-black px-7 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
            >
              Descargar Malla
            </a>
          </div>

          {/* CARRUSEL */}
          <div className="relative w-full overflow-hidden">
            <div className="flex transition-transform duration-300" style={{ transform: `translateX(-${(activeTab - 1) * 100}%)` }}>
              {MALLA_ARQ.map((anio, index) => (
                <div key={index} className="min-w-full px-4">
                  <h3 className="text-center font-bold text-xl mb-6">{anio.anio}</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {anio.ciclos.map((ciclo, i) => (
                      <div key={i} className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                        <h4 className="text-center font-bold text-lg rounded-[0.5rem] bg-[#0d0d0d] py-2 text-[#f5f3ee] mb-4 uppercase tracking-[0.06em]">
                          {ciclo.ciclo} — {ciclo.creditos} Créditos
                        </h4>

                        <div className="space-y-3">
                          {ciclo.cursos.map((curso, idx) => (
                            <div
                              key={idx}
                                className={`${COLOR_TIPOS[curso.tipo]} rounded-[0.75rem] p-3`}
                            >
                              <p className="font-semibold text-sm">{curso.nombre}</p>
                              <p className="text-[11px] opacity-80">{curso.codigo} / {curso.creditos} créditos</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Flechas */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setActiveTab((prev) => Math.max(prev - 1, 1))}
                className="border border-black bg-black px-6 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                ◀
              </button>

              <button
                onClick={() => setActiveTab((prev) => Math.min(prev + 1, MALLA_ARQ.length))}
                className="border border-black bg-black px-6 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                ▶
              </button>
            </div>

            {/* Leyenda */}
            <div className="mt-10 text-center">
              <h3 className="font-bold text-lg mb-4 uppercase tracking-[0.06em]">Leyenda</h3>
              <div className="flex justify-center gap-6 flex-wrap">
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#f2d785]" /> Curso General</span>
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#8ebfa8]" /> Curso Específico</span>
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#d94e5a]" /> Especialidad</span>
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#2d4a3e]" /> Electivo</span>
              </div>
            </div>
          </div>
        </section>


      </section>
    </main>
  );
}
