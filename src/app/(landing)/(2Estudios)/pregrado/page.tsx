/*import React from 'react'

const page = () => {
    return (
        <div>page</div>
    )
}
*/

"use client";
import { ClipboardList, HardHat, MapPin, ShieldCheck, Trees, Armchair } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// COLORES SEGÚN TIPO DE CURSO
const COLOR_TIPOS = {
  general: "bg-[#f2d785] text-[#0d0d0d]",
  especifico: "bg-[#8ebfa8] text-[#0d0d0d]",
  especialidad: "bg-[#d94e5a] text-white",
  electivo: "bg-[#5a7f6d] text-white",
};

// MALLA CURRICULAR (10 ciclos = 5 años) — Malla 2018
const MALLA_ARQ = [
  {
    anio: "1er Año",
    ciclos: [
      {
        ciclo: "Ciclo I",
        creditos: 22,
        cursos: [
          { nombre: "Dibujo Arquitectónico I", codigo: "101", creditos: 4, tipo: "general" as const },
          { nombre: "Introducción al Diseño Arquitectónico", codigo: "102", creditos: 4, tipo: "especifico" as const },
          { nombre: "Introducción al Análisis Matemático", codigo: "103", creditos: 4, tipo: "general" as const },
          { nombre: "Desarrollo del Pensamiento Lógico Matemático", codigo: "104", creditos: 3, tipo: "general" as const },
          { nombre: "Desarrollo Personal", codigo: "105", creditos: 3, tipo: "general" as const },
          { nombre: "Lectura Crítica y Redacción de Textos", codigo: "106", creditos: 3, tipo: "general" as const },
          { nombre: "Música", codigo: "107", creditos: 1, tipo: "electivo" as const },
          { nombre: "Liderazgo", codigo: "108", creditos: 1, tipo: "electivo" as const },
          { nombre: "Comunicación Eficaz", codigo: "109", creditos: 1, tipo: "electivo" as const },
        ],
      },
      {
        ciclo: "Ciclo II",
        creditos: 22,
        cursos: [
          { nombre: "Dibujo Arquitectónico II", codigo: "201", creditos: 4, tipo: "general" as const },
          { nombre: "Diseño Arquitectónico I", codigo: "202", creditos: 4, tipo: "especifico" as const },
          { nombre: "Análisis Matemático", codigo: "203", creditos: 4, tipo: "general" as const },
          { nombre: "Ética y Convivencia", codigo: "204", creditos: 3, tipo: "general" as const },
          { nombre: "Sociedad, Cultura y Ecología", codigo: "205", creditos: 3, tipo: "general" as const },
          { nombre: "Cultura Investigativa", codigo: "206", creditos: 3, tipo: "general" as const },
          { nombre: "Danza", codigo: "207", creditos: 1, tipo: "electivo" as const },
          { nombre: "Deporte", codigo: "208", creditos: 1, tipo: "electivo" as const },
          { nombre: "TICs", codigo: "209", creditos: 1, tipo: "electivo" as const },
        ],
      },
    ],
  },

  {
    anio: "2do Año",
    ciclos: [
      {
        ciclo: "Ciclo III",
        creditos: 22,
        cursos: [
          { nombre: "Geometría Descriptiva", codigo: "301", creditos: 3, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico II", codigo: "302", creditos: 5, tipo: "especifico" as const },
          { nombre: "Topografía y Planimetría", codigo: "303", creditos: 4, tipo: "especifico" as const },
          { nombre: "Física General", codigo: "304", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Urbano I", codigo: "305", creditos: 3, tipo: "especifico" as const },
          { nombre: "Territorio y Civilización Prehispánica", codigo: "306", creditos: 3, tipo: "especifico" as const },
        ],
      },
      {
        ciclo: "Ciclo IV",
        creditos: 22,
        cursos: [
          { nombre: "Dibujo Arquitectónico III", codigo: "401", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico III", codigo: "402", creditos: 5, tipo: "especifico" as const },
          { nombre: "Acondicionamiento Ambiental", codigo: "403", creditos: 3, tipo: "especifico" as const },
          { nombre: "Orientación Estructural", codigo: "404", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Urbano II", codigo: "405", creditos: 3, tipo: "especifico" as const },
          { nombre: "Historia de la Arquitectura I", codigo: "406", creditos: 3, tipo: "especifico" as const },
        ],
      },
    ],
  },

  {
    anio: "3er Año",
    ciclos: [
      {
        ciclo: "Ciclo V",
        creditos: 22,
        cursos: [
          { nombre: "Diseño Asistido por Computadora I", codigo: "501", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico IV", codigo: "502", creditos: 5, tipo: "especifico" as const },
          { nombre: "Construcción I", codigo: "503", creditos: 3, tipo: "especifico" as const },
          { nombre: "Estructura I", codigo: "504", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Urbano III", codigo: "505", creditos: 3, tipo: "especifico" as const },
          { nombre: "Historia de la Arquitectura II", codigo: "506", creditos: 3, tipo: "especifico" as const },
        ],
      },
      {
        ciclo: "Ciclo VI",
        creditos: 22,
        cursos: [
          { nombre: "Diseño Asistido por Computadora II", codigo: "601", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico V", codigo: "602", creditos: 5, tipo: "especifico" as const },
          { nombre: "Construcción II", codigo: "603", creditos: 3, tipo: "especifico" as const },
          { nombre: "Estructuras II", codigo: "604", creditos: 4, tipo: "especifico" as const },
          { nombre: "Planeamiento Urbano I", codigo: "605", creditos: 3, tipo: "especifico" as const },
          { nombre: "Escultura Arquitectónica", codigo: "606", creditos: 3, tipo: "electivo" as const },
          { nombre: "Fotografía y Pintura", codigo: "607", creditos: 3, tipo: "electivo" as const },
        ],
      },
    ],
  },

  {
    anio: "4to Año",
    ciclos: [
      {
        ciclo: "Ciclo VII",
        creditos: 22,
        cursos: [
          { nombre: "Diseño Arquitectónico VI", codigo: "701", creditos: 5, tipo: "especifico" as const },
          { nombre: "Construcción III", codigo: "702", creditos: 4, tipo: "especifico" as const },
          { nombre: "Construcción y Estructuras Especiales", codigo: "703", creditos: 4, tipo: "especifico" as const },
          { nombre: "Planeamiento Urbano II", codigo: "704", creditos: 3, tipo: "especifico" as const },
          { nombre: "Arquitectura Nacional", codigo: "705", creditos: 3, tipo: "especifico" as const },
          { nombre: "Arquitectura de Madera", codigo: "706", creditos: 3, tipo: "electivo" as const },
          { nombre: "Arquitectura Paisajística", codigo: "707", creditos: 3, tipo: "electivo" as const },
        ],
      },
      {
        ciclo: "Ciclo VIII",
        creditos: 22,
        cursos: [
          { nombre: "Marketing Inmobiliario", codigo: "801", creditos: 3, tipo: "especifico" as const },
          { nombre: "Metodología de la Investigación Científica", codigo: "802", creditos: 4, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico VII", codigo: "803", creditos: 5, tipo: "especifico" as const },
          { nombre: "Acondicionamiento Tecnológico Ambiental", codigo: "804", creditos: 4, tipo: "especifico" as const },
          { nombre: "Taller de Conservación del Patrimonio", codigo: "805", creditos: 3, tipo: "especifico" as const },
          { nombre: "Diseño de Interior y Mobiliario", codigo: "806", creditos: 3, tipo: "electivo" as const },
          { nombre: "Infraestructura Ecológica", codigo: "807", creditos: 3, tipo: "electivo" as const },
        ],
      },
    ],
  },

  {
    anio: "5to Año",
    ciclos: [
      {
        ciclo: "Ciclo IX",
        creditos: 31,
        cursos: [
          { nombre: "Gestión de Proyectos I", codigo: "901", creditos: 3, tipo: "especifico" as const },
          { nombre: "Prácticas Pre-Profesionales I", codigo: "902", creditos: 5, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico VIII - Tesis I", codigo: "903", creditos: 8, tipo: "especifico" as const },
          { nombre: "Sem. Taller de Acondicionamiento y Tecnología Ambiental I", codigo: "904", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Construcción y Estructuras I", codigo: "905", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Urbanismo I", codigo: "906", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Arquitectura Contemporánea y Conservación I", codigo: "907", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Crítica y Teoría Arquitectónica I", codigo: "908", creditos: 3, tipo: "especialidad" as const },
        ],
      },
      {
        ciclo: "Ciclo X",
        creditos: 31,
        cursos: [
          { nombre: "Gestión de Proyectos II", codigo: "1001", creditos: 3, tipo: "especifico" as const },
          { nombre: "Prácticas Pre-Profesionales II", codigo: "1002", creditos: 5, tipo: "especifico" as const },
          { nombre: "Diseño Arquitectónico IX - Tesis II", codigo: "1003", creditos: 8, tipo: "especifico" as const },
          { nombre: "Sem. Taller de Acondicionamiento y Tecnología Ambiental II", codigo: "1004", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Construcción y Estructuras II", codigo: "1005", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Urbanismo II", codigo: "1006", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Arquitectura Contemporánea y Conservación II", codigo: "1007", creditos: 3, tipo: "especialidad" as const },
          { nombre: "Sem. Taller de Crítica y Teoría Arquitectónica II", codigo: "1008", creditos: 3, tipo: "especialidad" as const },
        ],
      },
    ],
  },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState(1);
  const [mallaIndex, setMallaIndex] = useState(0);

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
          src="/Impacto (3).jpg"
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
            { id: 2, label: "Perfil del Ingresante" },
            { id: 3, label: "Perspectivas Ocupacionales" },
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

            {/* Datos de la Carrera */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="rounded-[1.25rem] border border-black/10 bg-white p-5 shadow-[0_4px_12px_rgba(13,13,13,0.06)] text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a] mb-1">Duración</p>
                <p className="text-lg font-bold">10 Semestres</p>
                <p className="text-sm text-foreground/60">Académicos</p>
              </div>
              <div className="rounded-[1.25rem] border border-black/10 bg-white p-5 shadow-[0_4px_12px_rgba(13,13,13,0.06)] text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8ebfa8] mb-1">Grado</p>
                <p className="text-lg font-bold">Bachiller</p>
                <p className="text-sm text-foreground/60">en Arquitectura y Urbanismo</p>
              </div>
              <div className="rounded-[1.25rem] border border-black/10 bg-white p-5 shadow-[0_4px_12px_rgba(13,13,13,0.06)] text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2d785] mb-1">Título</p>
                <p className="text-lg font-bold">Arquitecto (a)</p>
                <p className="text-sm text-foreground/60">Título Profesional</p>
              </div>
            </div>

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

        {/* TAB 2 – Perfil del Ingresante */}
        {activeTab === 2 && (
          <div className="space-y-6 animate-fadeIn mt-8">
            <h2 className="text-xl font-semibold">Perfil del Ingresante</h2>

            <p className="text-justify leading-8 text-[15px] text-foreground/78">
              El ingresante debe poseer las siguientes capacidades, actitudes y estar dispuesto a afrontar el desafío de su formación para incorporarse al aparato productivo del País. Posee un conjunto de atributos éticos, socio-afectivo, cognoscitivo y motores que le permitan alcanzar adecuadamente esta meta.
            </p>

            <div className="space-y-4 mt-6">
              {[
                "Tiene disposición de adaptación a circunstancias imprevistas",
                "Retiene mentalmente imágenes de objetos en el espacio",
                "Establece analogías y las emplea como herramienta de potenciación de su creatividad",
                "Conocimiento de expresión escrita, matemáticas, ingeniería básica, dibujo y diseño arquitectónico",
                "Habilidades y destrezas para emplear las relaciones espaciales en la propuesta creativa de proyectos arquitectónicos",
                "Capacidad de planificación y organización, trabajo en equipo, motivación por el autoaprendizaje en el ámbito de las enseñanzas técnicas y artísticas",
              ].map((atributo, i) => (
                <div key={i} className="flex items-start gap-3 rounded-[1.25rem] border border-black/10 bg-white p-4 shadow-[0_4px_12px_rgba(13,13,13,0.06)]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d94e5a] text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-7 text-foreground/78">{atributo}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3 – Perspectivas Ocupacionales */}
        {activeTab === 3 && (
          <div className="space-y-6 animate-fadeIn mt-8">
            <h2 className="text-xl font-semibold">Perspectivas Ocupacionales</h2>

            <p className="text-justify leading-8 text-[15px] text-foreground/78">
              Como Arquitecto, el egresado podrá ejercer la profesión en áreas de:
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {[
                { icono: ClipboardList, titulo: "Gestión de Proyecto", desc: "Documentación y administración de proyectos arquitectónicos." },
                { icono: HardHat, titulo: "Desarrollo de Proyecto", desc: "Inversión privada o pública en proyectos de arquitectura." },
                { icono: MapPin, titulo: "Proyectista Urbano", desc: "Diseño y planificación de espacios urbanos." },
                { icono: ShieldCheck, titulo: "Supervisor de Infraestructura", desc: "Supervisión y control de obras de infraestructura." },
                { icono: Trees, titulo: "Arquitecto Paisajista", desc: "Diseño de espacios exteriores y paisajismo." },
                { icono: Armchair, titulo: "Arquitecto Mobiliario", desc: "Diseño de mobiliario y espacios interiores." },
              ].map((area, i) => (
                <div key={i} className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                  <area.icono className="h-8 w-8 text-[#d94e5a] mb-3" />
                  <h4 className="text-base font-semibold text-foreground mb-1">{area.titulo}</h4>
                  <p className="text-sm leading-7 text-foreground/72">{area.desc}</p>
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
              Diseña, gestiona e investiga proyectos urbano-arquitectónicos con carácter inclusivo, innovador y sostenible, que contribuyan a mejorar la calidad de vida que demanda nuestra sociedad.
            </div>

            <div className="border-l-4 border-[#8ebfa8] pl-4">
              Comprende, analiza y aplica las teorías, métodos, técnicas, convenciones y normas del proyecto urbano-arquitectónico.
            </div>

            <div className="border-l-4 border-[#f2d785] pl-4">
              Se desempeña con pensamiento crítico y alto compromiso socio ambiental.
            </div>

            <div className="border-l-4 border-[#0d0d0d] pl-4">
              Actúa con ética profesional, responsabilidad y vocación de servicio en el desarrollo de su profesión.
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
            <div className="flex transition-transform duration-300" style={{ transform: `translateX(-${mallaIndex * 100}%)` }}>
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
                onClick={() => setMallaIndex((prev) => Math.max(prev - 1, 0))}
                className="border border-black bg-black px-6 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                ◀
              </button>

              <button
                onClick={() => setMallaIndex((prev) => Math.min(prev + 1, MALLA_ARQ.length - 1))}
                className="border border-black bg-black px-6 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                ▶
              </button>
            </div>

            {/* Leyenda */}
            <div className="mt-10 text-center">
              <h3 className="font-bold text-lg mb-4 uppercase tracking-[0.06em]">Leyenda</h3>
              <div className="flex justify-center gap-6 flex-wrap">
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#f2d785]" /> Formación General</span>
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#8ebfa8]" /> Formación Específica</span>
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#d94e5a]" /> Seminarios de Especialización</span>
                <span className="flex items-center gap-2 text-sm"><div className="h-4 w-4 rounded-sm bg-[#2d4a3e]" /> Electivo</span>
              </div>
            </div>
          </div>
        </section>


      </section>
    </main>
  );
}
