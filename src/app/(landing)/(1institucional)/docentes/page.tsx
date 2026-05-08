"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { 
  Mail, 
  X, 
  ExternalLink, 
  ChevronRight, 
  GraduationCap, 
  BookOpen, 
  Link as LinkIcon 
} from "lucide-react";

const DOCENTES = [
  {
    nombre: "Marcelino Torres Villanueva",
    grado: "Docente - Magíster",
    cargo: "Docente Principal",
    tipo: "Tiempo Completo",
    correo: "mtorres@unitru.edu.pe",
    imagen: "/Impacto (1).jpg",
    biografia: "Arquitecto con amplia trayectoria en gestión académica y diseño arquitectónico. Especialista en planificación urbana y sostenibilidad ambiental.",
    titulos: [
      "Arquitecto - Universidad Nacional de Trujillo",
      "Magíster en Ciencias con mención en Gestión Ambiental - UNT"
    ],
    publicaciones: [
      { id: 1, titulo: "Estrategias de Diseño Bioclimático", descripcion: "Análisis de la arquitectura tradicional en la costa norte peruana.", url: "#" },
      { id: 2, titulo: "Planificación Urbana Sostenible", descripcion: "Modelos de crecimiento para ciudades intermedias.", url: "#" }
    ],
    orcid: "https://orcid.org/0000-0001-XXXX-XXXX"
  },
  {
    nombre: "Adriana Nora Scaletti Cárdenas",
    grado: "Doctor",
    cargo: "Profesor Principal",
    tipo: "Tiempo Completo",
    correo: "ascaletti@pucp.pe",
    imagen: "/Impacto (2).jpg",
    biografia: "Arquitecta por la Universidad Ricardo Palma, Magíster en Restauración de Monumentos por La Sapienza de Roma y Doctora en Historia del Arte por la Universidad Pablo de Olavide de Sevilla.",
    titulos: [
      "Doctora en Historia del Arte y Gestión Cultural",
      "Magíster en Restauración de Monumentos",
      "Arquitecta - URP"
    ],
    publicaciones: [
      { id: 1, titulo: "Restauración de Monumentos Virreinales", descripcion: "Estudio sobre técnicas constructivas tradicionales.", url: "#" }
    ],
    orcid: "https://orcid.org/0000-0002-YYYY-YYYY"
  },
  {
    nombre: "Daniela Paredes",
    grado: "Docente - Magíster",
    cargo: "Docente de Diseño Arquitectónico",
    tipo: "Tiempo Parcial",
    correo: "dparedes@unitru.edu.pe",
    imagen: "/Impacto (3).jpg",
    biografia: "Especialista en diseño de interiores y mobiliario. Su práctica se centra en la relación entre el espacio y el usuario a través de la materialidad.",
    titulos: [
      "Magíster en Diseño de Interiores",
      "Arquitecta - UNT"
    ],
    publicaciones: [],
    orcid: ""
  },
];

export default function DocentesPage() {
  const [selectedDocente, setSelectedDocente] = useState<typeof DOCENTES[0] | null>(null);

  const openModal = (docente: typeof DOCENTES[0]) => {
    setSelectedDocente(docente);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedDocente(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 md:px-12">
        <header className="space-y-6 text-center">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-black">
            Docentes
          </h1>
          <div className="h-1.5 w-24 bg-[#d7ac63] mx-auto" />
          <p className="max-w-2xl mx-auto text-lg text-gray-700 leading-relaxed">
            Profesionales comprometidos con la excelencia académica y la formación 
            integral de los futuros arquitectos del país.
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {DOCENTES.map((docente, index) => (
            <article
              key={`${docente.nombre}-${index}`}
              onClick={() => openModal(docente)}
              className="group cursor-pointer relative flex flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-xl border border-black/5 transition-all hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Imagen del Docente */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={docente.imagen}
                  alt={docente.nombre}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Badge de Cargo */}
                <div className="absolute top-6 right-6">
                  <span className="bg-[#d7ac63] text-black text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                    {docente.grado.split(' - ')[1] || docente.grado}
                  </span>
                </div>
              </div>

              {/* Información Breve */}
              <div className="p-8 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-black text-black leading-tight group-hover:text-[#d7ac63] transition-colors">
                    {docente.nombre}
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                    {docente.cargo}
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-black/5">
                  <span className="text-xs font-bold text-gray-400">{docente.tipo}</span>
                  <div className="p-2 bg-[#fdf1d4] rounded-full group-hover:bg-[#d7ac63] transition-colors">
                    <ChevronRight className="w-4 h-4 text-[#d7ac63] group-hover:text-white" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Modal de Detalle */}
      {selectedDocente && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal} />
          
          <div className="relative w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[95vh] md:max-h-[90vh]">
            {/* Botón Cerrar */}
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 z-[110] p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-black" />
            </button>

            {/* Panel de Imagen Lateral */}
            <div className="md:col-span-5 relative h-[300px] md:h-full bg-black shrink-0">
              <Image 
                src={selectedDocente.imagen} 
                alt={selectedDocente.nombre} 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-r" />
            </div>

            {/* Panel de Información Detallada */}
            <div className="md:col-span-7 overflow-y-auto bg-[#fdfaf1]">
              {/* Header del Perfil */}
              <div className="bg-[#d7ac63] p-8 md:p-10 text-white space-y-2">
                <h3 className="text-3xl md:text-4xl font-black uppercase leading-tight">{selectedDocente.nombre}</h3>
                <p className="text-sm md:text-base font-bold uppercase tracking-widest text-black/60">
                  {selectedDocente.cargo} — {selectedDocente.grado}
                </p>
              </div>

              <div className="p-8 md:p-10 space-y-12">
                {/* Contacto */}
                <div className="space-y-6">
                  <h4 className="flex items-center gap-3 font-black uppercase tracking-widest text-sm text-black">
                    <span className="h-0.5 w-8 bg-black/20" /> Contacto
                  </h4>
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-green-500 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <a href={`mailto:${selectedDocente.correo}`} className="text-lg font-bold text-gray-700 hover:text-[#d7ac63] transition-colors">
                      {selectedDocente.correo}
                    </a>
                  </div>
                </div>

                {/* Títulos */}
                <div className="space-y-6">
                  <h4 className="flex items-center gap-3 font-black uppercase tracking-widest text-sm text-black">
                    <span className="h-0.5 w-8 bg-black/20" /> Títulos
                  </h4>
                  <ul className="space-y-3">
                    {selectedDocente.titulos.map((titulo, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <GraduationCap className="w-5 h-5 text-[#d7ac63] shrink-0 mt-1" />
                        <span className="text-gray-700 font-medium leading-relaxed">{titulo}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Publicaciones */}
                {selectedDocente.publicaciones.length > 0 && (
                  <div className="space-y-6 pb-6">
                    <h4 className="flex items-center gap-3 font-black uppercase tracking-widest text-sm text-black">
                      <span className="h-0.5 w-8 bg-black/20" /> Publicaciones
                    </h4>
                    <div className="space-y-4">
                      {selectedDocente.publicaciones.map((pub) => (
                        <div key={pub.id} className="p-6 bg-white border border-black/5 rounded-3xl shadow-sm space-y-2 group/pub transition-all hover:border-[#d7ac63]">
                          <div className="flex justify-between items-start gap-4">
                            <h5 className="font-black text-black leading-tight">{pub.titulo}</h5>
                            <a href={pub.url} target="_blank" className="p-2 hover:bg-[#fdf1d4] rounded-full transition-colors">
                              <ExternalLink className="w-4 h-4 text-gray-400 group-hover/pub:text-[#d7ac63]" />
                            </a>
                          </div>
                          <p className="text-sm text-gray-500 font-medium leading-relaxed">
                            {pub.descripcion}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Botones de Perfil Externo */}
                <div className="flex flex-wrap gap-4 pt-4">
                  {selectedDocente.orcid && (
                    <a 
                      href={selectedDocente.orcid} 
                      target="_blank"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-red-500 text-red-500 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    >
                      Orcid <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg hover:scale-105 transition-all active:scale-95">
                    Ver CV UNT <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
