"use client";

import { useState } from "react";

// -----------------------------
// Datos simulando BD
// -----------------------------
const SEMESTRES = [
  { id: 1, nombre: "2026-1", visible: true },
  { id: 2, nombre: "2025-2", visible: false },
];

const HORARIOS = [
  {
    id: 1,
    semestreId: 1,
    ciclo: "Primer Ciclo",
    titulo: "Horario Primer Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0001.jpg",
  },
  {
    id: 2,
    semestreId: 1,
    ciclo: "Segundo Ciclo",
    titulo: "Horario Segundo Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0001.jpg",
  },
  {
    id: 3,
    semestreId: 1,
    ciclo: "Tercer Ciclo",
    titulo: "Horario Tercer Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0002.jpg",
  },
  {
    id: 4,
    semestreId: 1,
    ciclo: "Cuarto Ciclo",
    titulo: "Horario Cuarto Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0002.jpg",
  },
  {
    id: 5,
    semestreId: 1,
    ciclo: "Quinto Ciclo",
    titulo: "Horario Quinto Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0003.jpg",
  },
  {
    id: 6,
    semestreId: 1,
    ciclo: "Sexto Ciclo",
    titulo: "Horario Sexto Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0003.jpg",
  },
  {
    id: 7,
    semestreId: 1,
    ciclo: "Séptimo Ciclo",
    titulo: "Horario Séptimo Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0004.jpg",
  },
  {
    id: 8,
    semestreId: 1,
    ciclo: "Octavo Ciclo",
    titulo: "Horario Octavo Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0004.jpg",
  },
  {
    id: 9,
    semestreId: 1,
    ciclo: "Noveno Ciclo",
    titulo: "Horario Noveno Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0005.jpg",
  },
  {
    id: 10,
    semestreId: 1,
    ciclo: "Décimo Ciclo",
    titulo: "Horario Décimo Ciclo",
    imagenUrl: "/Horarios x ciclos 2026-I 15 abril 2026_page-0005.jpg",
  },
];

export default function PageHorarios() {
  // Filtrar solo visibles
  const semestresVisibles = SEMESTRES.filter((s) => s.visible);

  // SEMESTRE MÁS RECIENTE (mayor id o mayor nombre)
  const semestreMasReciente =
    semestresVisibles.sort((a, b) => b.nombre.localeCompare(a.nombre))[0];

  const [semestreId] = useState<number>(semestreMasReciente.id);

  const ciclosDisponibles = HORARIOS.filter((h) => h.semestreId === semestreId);
  const [cicloId, setCicloId] = useState<number>(ciclosDisponibles[0]?.id ?? null);

  const horarioActual = HORARIOS.find((h) => h.id === cicloId) || null;

  return (
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Horarios
        </span>
      </div>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
        
        {/* TÍTULO Y DESCRIPCIÓN */}
        <header className="mb-8 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
            Estudios
          </p>
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Horarios
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
          <p className="text-[15px] leading-8 text-foreground/72">
            Semestre Académico Actual: <span className="font-semibold text-foreground">{semestreMasReciente.nombre}</span>
            &nbsp;— Selecciona el ciclo para visualizar el horario correspondiente.
          </p>
        </header>

        {/* SELECT CICLO */}
        <div className="mb-8 space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/60">Seleccionar Ciclo</label>
          <select
            className="w-full rounded-[0.75rem] border border-black/20 bg-white px-4 py-3 text-sm text-foreground focus:border-[#d94e5a] focus:outline-none"
            value={cicloId ?? ""}
            onChange={(e) => setCicloId(Number(e.target.value))}
          >
            {ciclosDisponibles.length > 0 ? (
              ciclosDisponibles.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.ciclo}
                </option>
              ))
            ) : (
              <option>No hay horarios para este semestre</option>
            )}
          </select>
        </div>

        {/* CONTENIDO DEL HORARIO */}
        {horarioActual ? (
          <div className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4 md:px-8">
              <h3 className="text-base font-semibold">{horarioActual.titulo}</h3>

              <a
                href={horarioActual.imagenUrl}
                download
                className="border border-black bg-black px-5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]"
              >
                DESCARGAR
              </a>
            </div>

            <div className="p-6 md:p-8">
              <img
                src={horarioActual.imagenUrl}
                alt={horarioActual.titulo}
                className="w-full rounded-[0.75rem] border border-black/10"
              />

              <p className="mt-2 text-right text-[10px] uppercase tracking-[0.1em] text-black/45">
                Imagen Referencial
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-[1.5rem] border border-black/10 bg-white p-12 text-center">
            <p className="text-sm text-black/60">No hay horario disponible para este ciclo.</p>
          </div>
        )}
      </section>
    </main>
  );
}
