"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  ChevronRight, 
  Layers, 
  PenTool, 
  Users, 
  GraduationCap,
  ArrowRight
} from "lucide-react";

const CATEGORIES = [
  {
    title: "Proyectos de diseño arquitectónico",
    icon: <Layers className="w-6 h-6" />,
    items: [
      { name: "Diseño de viviendas", desc: "Exploración de espacios domésticos y habitabilidad." },
      { name: "Propuestas de espacios públicos", desc: "Plazas, parques y regeneración urbana." }
    ]
  },
  {
    title: "Representaciones gráficas",
    icon: <PenTool className="w-6 h-6" />,
    items: [
      { name: "Planos y maquetas digitales", desc: "Precisión técnica y modelado BIM." },
      { name: "Perspectivas en 3D y renders", desc: "Visualización fotorrealista y recorridos virtuales." }
    ]
  },
  {
    title: "Trabajos colaborativos",
    icon: <Users className="w-6 h-6" />,
    items: [
      { name: "Proyectos realizados en equipo", desc: "Dinámicas de taller y diseño integrado." },
      { name: "Experiencias en workshops", desc: "Talleres intensivos y aprendizaje práctico." }
    ]
  },
  {
    title: "Tesis o proyectos finales",
    icon: <GraduationCap className="w-6 h-6" />,
    items: [
      { name: "Proyectos de grado", desc: "Investigación proyectual de fin de carrera." }
    ]
  }
];

export default function TrabajosAcademicosPage() {
  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      {/* Banner Principal */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/arqui-banner.jpeg" 
          alt="Banner Trabajos Académicos" 
          fill 
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#fef4d8]" />
        <div className="relative text-center space-y-4 px-6">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-black">
            Trabajos Académicos
          </h1>
          <div className="h-1.5 w-24 bg-[#d7ac63] mx-auto" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20 space-y-20">
        {/* Navegación a otras secciones */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link 
            href="/investigaciones"
            className="group relative h-48 rounded-3xl overflow-hidden bg-black shadow-xl"
          >
            <Image 
              src="/Impacto (1).jpg" 
              alt="Investigaciones" 
              fill 
              className="object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-2">
                Investigaciones <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </h2>
            </div>
          </Link>
          <Link 
            href="/seminarios"
            className="group relative h-48 rounded-3xl overflow-hidden bg-black shadow-xl"
          >
            <Image 
              src="/Impacto (2).jpg" 
              alt="Seminarios" 
              fill 
              className="object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-2">
                Seminarios <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </h2>
            </div>
          </Link>
        </div>

        {/* Categorías de Trabajos */}
        <div className="grid gap-8">
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-black/5 space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-[#fdf1d4] rounded-2xl text-[#d7ac63]">
                  {cat.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black">
                  {cat.title}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {cat.items.map((item, i) => (
                  <div 
                    key={i} 
                    className="group bg-[#fdfaf1] p-8 rounded-3xl border border-black/5 hover:border-[#d7ac63] transition-all hover:shadow-lg"
                  >
                    <h4 className="text-xl font-black text-black mb-2 group-hover:text-[#d7ac63] transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-gray-600 font-medium leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="mt-6 flex justify-end">
                      <div className="p-2 bg-black text-white rounded-full group-hover:bg-[#d7ac63] transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
