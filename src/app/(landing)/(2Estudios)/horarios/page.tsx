"use client";

import { useState } from "react";

// -----------------------------
// Datos simulando BD
// -----------------------------
export const SEMESTRES = [
  { id: 1, nombre: "2025-1", visible: true },
  { id: 2, nombre: "2024-2", visible: true },
  { id: 3, nombre: "2024-1", visible: false },
];

export const HORARIOS = [
  {
    id: 1,
    semestreId: 1,
    ciclo: "Primer Ciclo",
    titulo: "Horario Primer Ciclo",
    imagenUrl: "/horarios/2025-1/primer-ciclo.png",
  },
  {
    id: 2,
    semestreId: 1,
    ciclo: "Segundo Ciclo",
    titulo: "Horario Segundo Ciclo",
    imagenUrl: "/horarios/2025-1/segundo-ciclo.png",
  },
  {
    id: 3,
    semestreId: 2,
    ciclo: "Cuarto Ciclo",
    titulo: "Horario Cuarto Ciclo",
    imagenUrl: "/horarios/2024-2/cuarto-ciclo.png",
  },
  {
    id: 4,
    semestreId: 3,
    ciclo: "Octavo Ciclo",
    titulo: "Horario Octavo Ciclo",
    imagenUrl: "/horarios/2024-1/octavo-ciclo.png",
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
    <main className="w-full bg-[#fef4d8] text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 md:px-12">
        
        {/* TÍTULO Y DESCRIPCIÓN */}
        <header className="space-y-4">
          <h1 className="text-3xl font-bold uppercase tracking-wide text-foreground">
            Horarios
          </h1>

          <div>
            <p className="text-lg font-semibold">
              Semestre Académico Actual: {semestreMasReciente.nombre}
            </p>
            <p className="text-sm text-black/60">
              Selecciona el ciclo para visualizar el horario correspondiente.
            </p>
          </div>
        </header>

        {/* SELECT CICLO — se mantiene igual */}
        <div className="space-y-1">
          <label className="font-semibold text-sm">Seleccionar Ciclo</label>
          <select
            className="border border-black/30 rounded-lg px-3 py-2 w-full bg-white shadow-sm"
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
          <div className="border border-black/20 bg-white p-6 rounded-xl shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">{horarioActual.titulo}</h3>

              <a
                href={horarioActual.imagenUrl}
                download
                className="bg-yellow-400 text-black px-4 py-2 text-sm font-semibold rounded-lg hover:bg-yellow-500 transition"
              >
                DESCARGAR
              </a>
            </div>

            <img
              src={horarioActual.imagenUrl}
              alt={horarioActual.titulo}
              className="w-full border rounded"
            />

            <p className="text-xs mt-1 text-right text-black/60">
              Imagen Referencial
            </p>
          </div>
        ) : (
          <p className="text-black/60">No hay horario disponible.</p>
        )}
      </section>
    </main>
  );
}
