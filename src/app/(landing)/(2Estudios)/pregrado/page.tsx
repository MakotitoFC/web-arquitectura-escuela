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
  general: "bg-blue-600",
  especifico: "bg-orange-500",
  electivo: "bg-purple-600",
  especializacion: "bg-green-600",
};

// MALLA CURRICULAR (10 ciclos = 5 años)
const MALLA_ARQ = [
  {
    anio: "1er Año",
    ciclos: [
      {
        ciclo: "Ciclo I",
        cursos: [
          { nombre: "Dibujo Arquitectónico I", tipo: "general" as const, creditos: 4 },
          { nombre: "Introducción al Diseño Arquitectónico", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Introducción al Análisis Matemático", tipo: "general" as const, creditos: 4 },
          { nombre: "Introducción al Pensam. Lógico Matemático", tipo: "general" as const, creditos: 3 },
          { nombre: "Desarrollo Personal", tipo: "general" as const, creditos: 3 },
          { nombre: "Lectura Crítica y Redacción de Textos", tipo: "general" as const, creditos: 3 },
          { nombre: "Música", tipo: "electivo" as const, creditos: 1 },
          { nombre: "Liderazgo", tipo: "electivo" as const, creditos: 1 },
          { nombre: "Comunicación Eficaz", tipo: "electivo" as const, creditos: 1 },
        ],
      },
      {
        ciclo: "Ciclo II",
        cursos: [
          { nombre: "Dibujo Arquitectónico II", tipo: "general" as const, creditos: 4 },
          { nombre: "Diseño Arquitectónico I", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Análisis Matemático", tipo: "general" as const, creditos: 4 },
          { nombre: "Ética y Convivencia", tipo: "general" as const, creditos: 3 },
          { nombre: "Sociedad, Cultura y Ecología", tipo: "general" as const, creditos: 3 },
          { nombre: "Cultura Investigativa", tipo: "general" as const, creditos: 3 },
          { nombre: "Danza", tipo: "electivo" as const, creditos: 1 },
          { nombre: "Deporte", tipo: "electivo" as const, creditos: 1 },
          { nombre: "TICS", tipo: "electivo" as const, creditos: 1 },
        ],
      },
    ],
  },
  {
    anio: "2do Año",
    ciclos: [
      {
        ciclo: "Ciclo III",
        cursos: [
          { nombre: "Geometría Descriptiva", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Diseño Arquitectónico II", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Topografía y Planimetría", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Física General", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Diseño Urbano I", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Territorio y Civiliz. Prehispánica", tipo: "especifico" as const, creditos: 3 },
        ],
      },
      {
        ciclo: "Ciclo IV",
        cursos: [
          { nombre: "Dibujo Arquitectónico III", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Diseño Arquitectónico III", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Acondicionamiento Ambiental", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Orientación Estructural", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Diseño Urbano II", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Historia Arquitectónica I", tipo: "especifico" as const, creditos: 3 },
        ],
      },
    ],
  },
  {
    anio: "3er Año",
    ciclos: [
      {
        ciclo: "Ciclo V",
        cursos: [
          { nombre: "Diseño Asistido por Computadora I", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Diseño Arquitectónico IV", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Construcción I", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Estructuras I", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Diseño Urbano III", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Historia Arquitectónica II", tipo: "especifico" as const, creditos: 3 },
        ],
      },
      {
        ciclo: "Ciclo VI",
        cursos: [
          { nombre: "Diseño Asistido por Computadora II", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Diseño Arquitectónico V", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Construcción II", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Estructuras II", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Planeamiento Urbano I", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Escultura Arquitectónica", tipo: "electivo" as const, creditos: 3 },
          { nombre: "Fotografía y Pintura", tipo: "electivo" as const, creditos: 3 },
        ],
      },
    ],
  },
  {
    anio: "4to Año",
    ciclos: [
      {
        ciclo: "Ciclo VII",
        cursos: [
          { nombre: "Diseño Arquitectónico VI", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Construcción III", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Construcción y Estructuras Especiales", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Planeamiento Urbano II", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Arquitectura Nacional", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Arquitectura en Madera", tipo: "electivo" as const, creditos: 3 },
          { nombre: "Arquitectura Paisajística", tipo: "electivo" as const, creditos: 3 },
        ],
      },
      {
        ciclo: "Ciclo VIII",
        cursos: [
          { nombre: "Marketing Inmobiliario", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Metodología de la Investigación Científica", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Diseño Arquitectónico VII", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Acondicionamiento y Tecnología Ambiental", tipo: "especifico" as const, creditos: 4 },
          { nombre: "Taller de Conservación del Patrimonio", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Diseño de Interiores y Mobiliario", tipo: "electivo" as const, creditos: 3 },
          { nombre: "Infraestructura Ecológica", tipo: "electivo" as const, creditos: 3 },
        ],
      },
    ],
  },
  {
    anio: "5to Año",
    ciclos: [
      {
        ciclo: "Ciclo IX",
        cursos: [
          { nombre: "Gestión de Proyectos I", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Prácticas Pre-Profesionales I", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Diseño Arquitectónico VIII – Tesis I", tipo: "especifico" as const, creditos: 8 },
          { nombre: "Seminario Taller de Acondic. y Tecnolog. Ambiental", tipo: "especializacion" as const, creditos: 4 },
          { nombre: "Seminario Taller de Construcción y Estructuras", tipo: "especializacion" as const, creditos: 4 },
          { nombre: "Seminario Taller de Urbanismo I", tipo: "especializacion" as const, creditos: 3 },
          { nombre: "Seminario Taller de Arq. Contemporánea y Conservación I", tipo: "especializacion" as const, creditos: 3 },
          { nombre: "Seminario Taller de Crítica y Teoría Arquitectónica I", tipo: "especializacion" as const, creditos: 3 },
        ],
      },
      {
        ciclo: "Ciclo X",
        cursos: [
          { nombre: "Gestión de Proyectos II", tipo: "especifico" as const, creditos: 3 },
          { nombre: "Prácticas Pre-Profesionales II", tipo: "especifico" as const, creditos: 5 },
          { nombre: "Diseño Arquitectónico IX – Tesis II", tipo: "especifico" as const, creditos: 8 },
          { nombre: "Seminario Taller de Acondic. y Tecnolog. Ambiental II", tipo: "especializacion" as const, creditos: 4 },
          { nombre: "Seminario Taller de Construcción y Tecnología", tipo: "especializacion" as const, creditos: 4 },
          { nombre: "Seminario Taller de Urbanismo II", tipo: "especializacion" as const, creditos: 3 },
          { nombre: "Seminario Taller de Arq. Contemporánea y Conservación II", tipo: "especializacion" as const, creditos: 3 },
          { nombre: "Seminario Taller de Crítica y Teoría Arquitectónica II", tipo: "especializacion" as const, creditos: 3 },
        ],
      },
    ],
  },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState(1);
  const [activeAnioIndex, setActiveAnioIndex] = useState(0);

  const nextAnio = () => {
    setActiveAnioIndex((prev) => (prev + 1) % MALLA_ARQ.length);
  };

  const prevAnio = () => {
    setActiveAnioIndex((prev) => (prev - 1 + MALLA_ARQ.length) % MALLA_ARQ.length);
  };

  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen font-sans">
      {/* Banner */}
      <section className="relative w-full h-64 flex items-center justify-center">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Arquitectura"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <h1 className="relative text-3xl font-bold uppercase text-white bg-black/40 px-8 py-3 rounded-xl backdrop-blur">
          Arquitectura y Urbanismo
        </h1>

      </section>

      {/* Tabs Navigation */}
      <section className="mx-auto max-w-5xl px-6 md:px-12 py-10">
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { id: 1, label: "Información" },
            { id: 2, label: "Temas Clave" },
            { id: 3, label: "Impacto Social" },
            { id: 4, label: "Perfil del Egresado" },
            { id: 5, label: "Malla Curricular" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-6 py-2 rounded-full font-semibold transition-all 
                ${activeTab === tab.id
                  ? "bg-black text-white shadow-md scale-105"
                  : "bg-white/70 text-gray-800 hover:bg-white shadow"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tabs Content */}
      <section className="mx-auto max-w-5xl px-6 md:px-12 pb-20">

        {/* TAB 1 – Información */}
        {activeTab === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-semibold">• Información de la carrera</h2>

            <p className="text-justify leading-relaxed text-gray-700">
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

            <p className="text-justify leading-relaxed text-gray-700">
              Esto posibilita un desarrollo urbano-arquitectónico sustentado en la
              planificación territorial y con estudios medioambientales que no afecten a
              la población, sino que, por el contrario, respeten y analicen las
              condiciones de equilibrio ecológico, sin dejar de lado la conservación de
              monumentos arquitectónicos para integrarlos al contexto contemporáneo.
            </p>
            {/* Imagen decorativa */}
            <div className="w-full flex justify-center">
              <Image
                src="/arqui-banner.jpeg"
                alt="Arquitectura Información"
                width={700}
                height={400}
                className="rounded-xl shadow-lg object-cover"
              />
            </div>

            {/* Botón para ir a malla */}
            <div className="text-center mt-6">
              <button
                onClick={() => setActiveTab(5)}
                className="px-8 py-3 bg-black text-white rounded-full font-semibold hover:scale-105 transition"
              >
                ¿Qué vas a aprender?
              </button>
            </div>

          </div>

        )}

        {/* TAB 2 – Temas Clave con Tarjetas */}
        {activeTab === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-semibold">Temas y Competencias Clave</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

              {/* Card 1 */}
              <div className="bg-white p-5 rounded-xl shadow border-l-4 border-black">
                <Landmark className="w-8 h-8 text-black mb-2" />
                <h4 className="font-bold text-gray-800 mb-1">Infraestructura Moderna</h4>
                <p className="text-sm text-gray-700">
                  Construcciones con instalaciones civiles avanzadas y sistemas sanitarios y eléctricos de primera clase.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-5 rounded-xl shadow border-l-4 border-black">
                <Ruler className="w-8 h-8 text-black mb-2" />
                <h4 className="font-bold text-gray-800 mb-1">Análisis del Terreno</h4>
                <p className="text-sm text-gray-700">
                  Evaluación del terreno y recursos disponibles en zonas urbanas y rurales.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-5 rounded-xl shadow border-l-4 border-black">
                <Hammer className="w-8 h-8 text-black mb-2" />
                <h4 className="font-bold text-gray-800 mb-1">Diseño Constructivo</h4>
                <p className="text-sm text-gray-700">
                  Estructuras interiores y exteriores con materiales modernos y prefabricados.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-white p-5 rounded-xl shadow border-l-4 border-black">
                <Shield className="w-8 h-8 text-black mb-2" />
                <h4 className="font-bold text-gray-800 mb-1">Seguridad y Normativa</h4>
                <p className="text-sm text-gray-700">
                  Seguridad en la construcción, seguridad vial y normativa técnica aplicada.
                </p>
              </div>

              {/* Card 5 */}
              <div className="bg-white p-5 rounded-xl shadow border-l-4 border-black">
                <Palette className="w-8 h-8 text-black mb-2" />
                <h4 className="font-bold text-gray-800 mb-1">Estilos Arquitectónicos</h4>
                <p className="text-sm text-gray-700">
                  Estilos, estructuras especiales y tendencias contemporáneas.
                </p>
              </div>

              {/* Card 6 */}
              <div className="bg-white p-5 rounded-xl shadow border-l-4 border-black">
                <Cpu className="w-8 h-8 text-black mb-2" />
                <h4 className="font-bold text-gray-800 mb-1">Tecnologías Digitales</h4>
                <p className="text-sm text-gray-700">
                  Visitas virtuales, modelado previo y herramientas digitales aplicadas al diseño.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3 – Impacto Social */}
        {activeTab === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-semibold">Impacto y Aporte Social</h2>

            <p className="text-justify leading-relaxed text-gray-700">
              La aportación de los arquitectos en nuestra sociedad es evidente a través de sus obras,
              siempre orientadas al servicio público o privado, ya sea desarrolladas por iniciativa
              del Estado o de particulares. Conforme a la magnitud y complejidad del proyecto, se
              exige un alto grado de conocimiento y profesionalismo.
            </p>
            {/* Mosaico interactivo */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                {
                  src: "/impacto (1).jpg",
                  titulo: "Integración Urbana",
                  desc: "Proyectos que mejoran la convivencia y movilidad de la ciudad.",
                },
                {
                  src: "/impacto (2).jpg",
                  titulo: "Patrimonio Cultural",
                  desc: "Preservación y puesta en valor de edificios históricos.",
                },
                {
                  src: "/impacto (3).jpg",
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
          px-6 text-white
          overflow-hidden
          opacity-0 group-hover:opacity-100
        "
                  >
                    <h4 className="text-lg font-bold mb-1">{item.titulo}</h4>
                    <p className="text-sm opacity-90">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4 – Perfil del Egresado */}
        {activeTab === 4 && (
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <h2 className="text-xl font-semibold">Perfil del Egresado de Arquitectura y Urbanismo</h2>
            <div className="border-l-4 border-black pl-3">
              • Diseña, gestiona e investiga proyectos urbano–arquitectónicos con visión inclusiva e innovadora.
            </div>

            <div className="border-l-4 border-black pl-3">
              • Aplica teorías, métodos y normas del diseño arquitectónico con criterio técnico.
            </div>

            <div className="border-l-4 border-black pl-3">
              • Analiza el impacto social y ambiental de los proyectos que desarrolla.
            </div>

            <div className="border-l-4 border-black pl-3">
              • Muestra ética profesional, pensamiento crítico y compromiso socioambiental.
            </div>
          </div>
        )}

        {/* TAB 5 – Malla Curricular */}
        {activeTab === 5 && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold uppercase tracking-tight">
                Malla Curricular 2018
              </h2>
              <p className="text-gray-600 font-medium">Escuela de Arquitectura y Urbanismo – UNT</p>
            </div>

            {/* BOTÓN DESCARGA */}
            <div className="text-center">
              <a
                href="/malla-arquitectura.pdf"
                download
                className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white font-bold rounded-xl shadow-lg hover:scale-105 transition active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Descargar Malla PDF
              </a>
            </div>

            {/* SLIDER DE AÑOS */}
            <div className="relative space-y-8">
              <div className="flex items-center justify-between gap-4">
                <button 
                  onClick={prevAnio}
                  className="p-3 bg-black text-white rounded-full shadow-lg hover:scale-110 transition active:scale-95 z-10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4 justify-center">
                    <div className="h-px flex-1 bg-black/10" />
                    <h3 className="text-3xl font-black text-black bg-white px-8 py-3 rounded-2xl shadow-sm border border-black/5 min-w-[200px] text-center">
                      {MALLA_ARQ[activeAnioIndex].anio}
                    </h3>
                    <div className="h-px flex-1 bg-black/10" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
                    {MALLA_ARQ[activeAnioIndex].ciclos.map((ciclo, i) => (
                      <div key={i} className="bg-white/60 backdrop-blur-sm shadow-xl rounded-2xl overflow-hidden border border-black/5 flex flex-col">
                        <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
                          <h4 className="font-bold text-lg">{ciclo.ciclo}</h4>
                          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
                            {ciclo.cursos.reduce((acc, curr) => acc + curr.creditos, 0)} CRÉDITOS
                          </span>
                        </div>

                        <div className="p-4 space-y-3 flex-1">
                          {ciclo.cursos.map((curso, idx) => (
                            <div
                              key={idx}
                              className={`${COLOR_TIPOS[curso.tipo]} text-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex justify-between items-center group`}
                            >
                              <div className="space-y-1">
                                <p className="font-bold leading-tight group-hover:underline underline-offset-2">
                                  {curso.nombre}
                                </p>
                                <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">
                                  {curso.tipo.replace('especifico', 'específico').replace('especializacion', 'especialización')}
                                </p>
                              </div>
                              <div className="bg-white/20 rounded-lg px-3 py-1 text-sm font-black">
                                {curso.creditos}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={nextAnio}
                  className="p-3 bg-black text-white rounded-full shadow-lg hover:scale-110 transition active:scale-95 z-10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Indicadores de progreso */}
              <div className="flex justify-center gap-2">
                {MALLA_ARQ.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveAnioIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${activeAnioIndex === idx ? 'w-8 bg-black' : 'w-2 bg-black/20 hover:bg-black/40'}`}
                  />
                ))}
              </div>
            </div>

            {/* Leyenda Mejorada */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5">
              <h3 className="font-bold text-xl mb-6 text-center">Leyenda de tipos de curso</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl shadow-inner flex items-center justify-center text-white text-xl">🔵</div>
                  <span className="text-sm font-bold text-gray-700">Formación General</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-orange-500 rounded-2xl shadow-inner flex items-center justify-center text-white text-xl">🟠</div>
                  <span className="text-sm font-bold text-gray-700 text-center">Formación Específica</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-purple-600 rounded-2xl shadow-inner flex items-center justify-center text-white text-xl">🟣</div>
                  <span className="text-sm font-bold text-gray-700">Electivo</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-2xl shadow-inner flex items-center justify-center text-white text-xl">🟢</div>
                  <span className="text-sm font-bold text-gray-700 text-center">Especialización</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
