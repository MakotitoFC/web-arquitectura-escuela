"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  Calendar, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Mic2, 
  MapPin,
  ArrowRight,
  Plus
} from "lucide-react";
import Link from "next/link";

const SEMINARIOS = [
  {
    id: 1,
    year: 2024,
    title: "Exposición: Visiones Urbanas Trujillo 2050",
    date: "25 Abril, 2024",
    location: "Auditorio de Arquitectura",
    portada: "/arqui-banner.jpeg",
    reseña: "Una mirada prospectiva sobre el crecimiento de nuestra metrópoli. Los estudiantes de últimos ciclos presentaron maquetas y paneles sobre la regeneración del centro histórico.",
    gallery: ["/Impacto (1).jpg", "/Impacto (2).jpg", "/Impacto (3).jpg", "/Impacto (4).jpg"],
    tags: ["Urbanismo", "Exposición", "Académico"]
  },
  {
    id: 2,
    year: 2023,
    title: "Workshop: Materialidad y Territorio",
    date: "12 Octubre, 2023",
    location: "Taller de Maquetas",
    portada: "/Impacto (5).jpg",
    reseña: "Taller intensivo sobre el uso de materiales locales en la arquitectura contemporánea. Se contó con la participación de arquitectos invitados de la región.",
    gallery: ["/Impacto (6).jpg", "/Impacto (7).jpg", "/Impacto (1).jpg"],
    tags: ["Construcción", "Workshop", "Sostenibilidad"]
  }
];

export default function SeminariosPage() {
  const [selectedSeminario, setSelectedSeminario] = useState<typeof SEMINARIOS[0] | null>(null);

  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center px-6 md:px-12 overflow-hidden bg-zinc-900">
        <Image 
          src="/banner.jpeg" 
          alt="Seminarios y Eventos" 
          fill 
          className="object-cover opacity-40"
        />
        <div className="relative max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#d7ac63] text-black text-xs font-black uppercase tracking-widest rounded-full">
            <Mic2 className="w-4 h-4" /> Eventos Académicos
          </div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white leading-none">
            Seminarios <br/> & Workshops
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl font-medium max-w-2xl">
            Espacios de encuentro, debate y aprendizaje con expertos nacionales e internacionales.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 space-y-24">
        {/* Navegación Rápida */}
        <div className="flex justify-between items-center border-b border-black/10 pb-8">
          <div className="flex gap-4">
             <Link href="/trabajos-academicos" className="px-6 py-2 bg-white rounded-full text-xs font-black uppercase tracking-widest border border-black/5 hover:bg-black hover:text-white transition-all">Trabajos</Link>
             <Link href="/investigaciones" className="px-6 py-2 bg-white rounded-full text-xs font-black uppercase tracking-widest border border-black/5 hover:bg-black hover:text-white transition-all">Investigaciones</Link>
          </div>
          <div className="hidden md:block text-sm font-bold text-gray-400">Escuela de Arquitectura y Urbanismo — UNT</div>
        </div>

        {/* Feed de Eventos Estilo Blog */}
        <div className="grid gap-20">
          {SEMINARIOS.map((evento) => (
            <article key={evento.id} className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 group cursor-pointer" onClick={() => setSelectedSeminario(evento)}>
                <div className="relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl">
                  <Image 
                    src={evento.portada} 
                    alt={evento.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest">
                        {evento.year}
                      </span>
                      <div className="flex gap-2">
                        {evento.tags.map(tag => (
                          <span key={tag} className="text-[10px] font-bold text-white/70 uppercase">#{tag}</span>
                        ))}
                      </div>
                    </div>
                    <h2 className="text-4xl font-black text-white uppercase leading-tight">{evento.title}</h2>
                  </div>
                  <div className="absolute top-10 right-10">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:rotate-90 transition-transform duration-500">
                      <Plus className="w-8 h-8 text-black" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8 py-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-widest text-[#d7ac63]">
                    <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {evento.date}</span>
                    <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {evento.location}</span>
                  </div>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium italic">
                    "{evento.reseña}"
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-black/30">Galería del Evento</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {evento.gallery.slice(0, 3).map((img, i) => (
                      <div key={i} className="relative h-24 rounded-2xl overflow-hidden shadow-sm">
                        <Image src={img} alt="Miniatura" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedSeminario(evento)}
                    className="flex items-center gap-4 text-sm font-black uppercase tracking-widest group"
                  >
                    Ver experiencia completa 
                    <div className="p-2 bg-black text-white rounded-full group-hover:bg-[#d7ac63] transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Modal Galería Expandida */}
      {selectedSeminario && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setSelectedSeminario(null)} />
          
          <div className="relative w-full max-w-7xl h-full flex flex-col space-y-8">
            <div className="flex justify-between items-center text-white">
              <div className="space-y-1">
                <h2 className="text-3xl font-black uppercase tracking-tighter">{selectedSeminario.title}</h2>
                <p className="text-sm font-bold text-white/50 uppercase tracking-widest">{selectedSeminario.date} — {selectedSeminario.location}</p>
              </div>
              <button 
                onClick={() => setSelectedSeminario(null)}
                className="p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-white/20">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedSeminario.gallery.map((img, i) => (
                  <div key={i} className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                    <Image src={img} alt="Galería" fill className="object-cover hover:scale-110 transition-transform duration-700" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
