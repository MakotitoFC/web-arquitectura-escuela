"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  Calendar, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  BookOpen, 
  Clock,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const YEARS = [2024, 2023, 2022, 2021];

const INVESTIGACIONES = [
  {
    id: 1,
    year: 2024,
    title: "La arquitectura del agua en el desierto costero",
    author: "Grupo de Investigación Urbanismo UNT",
    date: "15 Marzo, 2024",
    portada: "/Impacto (3).jpg",
    resumen: "Estudio sobre las técnicas prehispánicas de manejo hídrico y su aplicación en el diseño urbano contemporáneo de la ciudad de Trujillo.",
    images: ["/Impacto (1).jpg", "/Impacto (2).jpg", "/Impacto (4).jpg"],
    normas: "Protocolo de investigación científica v.2"
  },
  {
    id: 2,
    year: 2024,
    title: "Sistemas Constructivos en Tierra y Sostenibilidad",
    author: "Laboratorio de Materiales",
    date: "10 Enero, 2024",
    portada: "/Impacto (5).jpg",
    resumen: "Análisis de la huella de carbono en la construcción con adobe tecnificado frente a sistemas convencionales de concreto.",
    images: ["/Impacto (6).jpg", "/Impacto (7).jpg"],
    normas: "Norma E.080 Diseño y Construcción con Tierra"
  },
  {
    id: 3,
    year: 2023,
    title: "Morfología de los centros históricos",
    author: "Cátedra de Patrimonio",
    date: "20 Noviembre, 2023",
    portada: "/arqui-banner.jpeg",
    resumen: "Evolución de la trama urbana de Trujillo desde el siglo XVI hasta la actualidad.",
    images: ["/banner.jpeg", "/Impacto (1).jpg"],
    normas: "Reglamento Nacional de Edificaciones"
  }
];

export default function InvestigacionesPage() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [selectedInvestigacion, setSelectedInvestigacion] = useState<typeof INVESTIGACIONES[0] | null>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const filteredInvestigaciones = INVESTIGACIONES.filter(inv => inv.year === selectedYear);

  const openModal = (inv: typeof INVESTIGACIONES[0]) => {
    setSelectedInvestigacion(inv);
    setCurrentImgIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedInvestigacion(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      {/* Header con Portada */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/arqui-banner.jpeg" 
          alt="Galería Investigaciones" 
          fill 
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
        <div className="relative text-center space-y-4">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white">
            Investigaciones
          </h1>
          <div className="h-1.5 w-24 bg-[#d7ac63] mx-auto" />
        </div>
      </section>

      {/* Selector de Años Estilo Imagen */}
      <section className="mx-auto max-w-7xl px-6 -mt-16 relative z-10 pb-20">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {YEARS.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className="group relative"
            >
              <div className={`
                w-32 h-32 md:w-44 md:h-44 rounded-2xl flex items-center justify-center transition-all duration-500
                ${selectedYear === year ? 'bg-[#d7ac63] shadow-2xl scale-110' : 'bg-[#e5c68d] hover:bg-[#d7ac63]'}
              `} />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className={`
                  w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center font-black text-white shadow-lg transition-all
                  ${selectedYear === year ? 'bg-zinc-700 scale-110' : 'bg-zinc-600'}
                `}>
                  {year}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Lista de Investigaciones Estilo Blog */}
        <div className="mt-24 space-y-16">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-black">
              Proyectos {selectedYear}
            </h2>
            <div className="h-px flex-1 bg-black/10" />
            <Link href="/trabajos-academicos" className="text-sm font-bold uppercase tracking-widest hover:text-[#d7ac63] flex items-center gap-2">
              Volver <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {filteredInvestigaciones.length > 0 ? (
            <div className="grid gap-12">
              {filteredInvestigaciones.map((inv) => (
                <article 
                  key={inv.id}
                  onClick={() => openModal(inv)}
                  className="group cursor-pointer grid md:grid-cols-12 gap-8 items-center bg-white p-6 rounded-[2.5rem] shadow-xl border border-black/5 hover:shadow-2xl transition-all"
                >
                  <div className="md:col-span-5 relative h-80 rounded-[2rem] overflow-hidden">
                    <Image 
                      src={inv.portada} 
                      alt={inv.title} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="md:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#d7ac63]">
                      <Calendar className="w-4 h-4" /> {inv.date}
                    </div>
                    <h3 className="text-3xl font-black text-black leading-tight group-hover:text-[#d7ac63] transition-colors uppercase">
                      {inv.title}
                    </h3>
                    <p className="text-gray-600 font-medium leading-relaxed line-clamp-3">
                      {inv.resumen}
                    </p>
                    <div className="flex items-center gap-4 pt-4">
                      <div className="p-2 bg-black text-white rounded-full">
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest">Leer Investigación</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 rounded-3xl border border-dashed border-black/20">
              <p className="text-gray-500 font-bold uppercase tracking-widest">No hay investigaciones registradas para este año</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal Detalle Investigación */}
      {selectedInvestigacion && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={closeModal} />
          
          <div className="relative w-full max-w-6xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[95vh] md:max-h-[90vh]">
            <button onClick={closeModal} className="absolute top-6 right-6 z-[110] p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors">
              <X className="w-6 h-6 text-black" />
            </button>

            {/* Carrusel */}
            <div className="md:col-span-7 relative h-[300px] md:h-full bg-black group/slider shrink-0">
              <Image 
                src={selectedInvestigacion.images[currentImgIndex]} 
                alt={selectedInvestigacion.title} 
                fill 
                className="object-cover animate-in fade-in duration-500"
              />
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4">
                <button 
                  onClick={() => setCurrentImgIndex(prev => (prev - 1 + selectedInvestigacion.images.length) % selectedInvestigacion.images.length)}
                  className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={() => setCurrentImgIndex(prev => (prev + 1) % selectedInvestigacion.images.length)}
                  className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-5 p-8 md:p-12 overflow-y-auto space-y-10 bg-[#fdfaf1]">
              <div className="space-y-4">
                <div className="inline-block bg-[#d7ac63] text-black text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                  {selectedInvestigacion.year}
                </div>
                <h3 className="text-3xl font-black uppercase text-black leading-tight">{selectedInvestigacion.title}</h3>
                <div className="h-1 w-16 bg-[#d7ac63]" />
                <p className="text-gray-700 leading-relaxed font-medium">{selectedInvestigacion.resumen}</p>
              </div>

              <div className="space-y-6">
                <h4 className="flex items-center gap-2 font-black uppercase tracking-widest text-sm text-black/40">
                  <BookOpen className="w-5 h-5" /> Detalles de Autoría
                </h4>
                <div className="p-6 bg-white border border-black/5 rounded-3xl space-y-2">
                  <p className="text-sm font-black text-black uppercase tracking-widest">Responsable:</p>
                  <p className="text-gray-600 font-bold">{selectedInvestigacion.author}</p>
                </div>
                <div className="p-6 bg-[#fdf1d4] border border-black/5 rounded-3xl space-y-2">
                  <p className="text-sm font-black text-black uppercase tracking-widest">Marco Normativo:</p>
                  <p className="text-[#d7ac63] font-bold">{selectedInvestigacion.normas}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
