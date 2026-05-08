"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
    FileText, 
    X, 
    ChevronLeft, 
    ChevronRight, 
    Download,
    Info
} from 'lucide-react';

const INSTALLATIONS = [
    {
        id: "computo",
        title: "Laboratorio de Cómputo",
        intro: "Espacio equipado con tecnología de vanguardia para el diseño arquitectónico y modelado 3D.",
        fullDescription: "Nuestro Laboratorio de Cómputo cuenta con estaciones de trabajo de alto rendimiento, equipadas con software especializado como AutoCAD, Revit, Rhino, y herramientas de renderizado avanzado. Es el centro neurálgico para el desarrollo de proyectos digitales y simulación estructural.",
        images: [
            "/Impacto (1).jpg",
            "/Impacto (2).jpg",
            "/Impacto (3).jpg"
        ],
        annexes: [
            { name: "Reglamento de Uso", file: "#", size: "1.2 MB" },
            { name: "Especificaciones Técnicas", file: "#", size: "0.8 MB" },
            { name: "Horarios de Reserva", file: "#", size: "0.5 MB" }
        ]
    },
    {
        id: "maquetas",
        title: "Taller de Maquetas",
        intro: "Área dedicada a la exploración volumétrica y construcción de modelos físicos.",
        fullDescription: "El Taller de Maquetas es un espacio de experimentación material donde los estudiantes transforman ideas abstractas en realidades físicas. Contamos con herramientas de corte láser, impresoras 3D y áreas de trabajo manual para diversos materiales como madera, cartón y acrílicos.",
        images: [
            "/Impacto (4).jpg",
            "/Impacto (5).jpg",
            "/Impacto (6).jpg"
        ],
        annexes: [
            { name: "Normas de Seguridad", file: "#", size: "1.5 MB" },
            { name: "Guía de Materiales", file: "#", size: "2.1 MB" }
        ]
    },
    {
        id: "documentacion",
        title: "Centro de Documentación",
        intro: "Acervo especializado en arquitectura, urbanismo y artes visuales.",
        fullDescription: "Un espacio de consulta y reflexión que alberga una extensa colección de libros, revistas internacionales especializadas y tesis de grado. Ofrece un ambiente tranquilo para la investigación teórica y el estudio individual o grupal.",
        images: [
            "/Impacto (7).jpg",
            "/arqui-banner.jpeg",
            "/banner.jpeg"
        ],
        annexes: [
            { name: "Catálogo de Tesis", file: "#", size: "3.4 MB" },
            { name: "Guía de Investigación", file: "#", size: "1.1 MB" }
        ]
    },
];

export default function InstalacionesEscuelaPage() {
    const [selectedEnv, setSelectedEnv] = useState<typeof INSTALLATIONS[0] | null>(null);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);

    const openModal = (env: typeof INSTALLATIONS[0]) => {
        setSelectedEnv(env);
        setCurrentImgIndex(0);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedEnv(null);
        document.body.style.overflow = 'unset';
    };

    const nextImage = () => {
        if (!selectedEnv) return;
        setCurrentImgIndex((prev) => (prev + 1) % selectedEnv.images.length);
    };

    const prevImage = () => {
        if (!selectedEnv) return;
        setCurrentImgIndex((prev) => (prev - 1 + selectedEnv.images.length) % selectedEnv.images.length);
    };

    return (
        <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
            <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12 md:px-12 md:py-16">
                <header className="space-y-4">
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-black">Instalaciones</h1>
                    <div className="h-1.5 w-24 bg-[#d7ac63]" />
                    <p className="text-lg text-gray-700 max-w-2xl leading-relaxed">
                        Explora los ambientes diseñados para potenciar tu creatividad y formación profesional técnica.
                    </p>
                </header>

                <div className="grid gap-12">
                    {INSTALLATIONS.map((item, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <article 
                                key={item.id}
                                onClick={() => openModal(item)}
                                className="group cursor-pointer grid md:grid-cols-10 overflow-hidden rounded-3xl shadow-xl border border-black/5 bg-white transition-all hover:shadow-2xl hover:-translate-y-1"
                            >
                                {/* Panel de Contenido (Lateral Colorido) */}
                                <div className={`md:col-span-4 p-8 flex flex-col justify-between gap-8 ${isEven ? 'bg-[#d7ac63]' : 'bg-[#e5c68d]'} ${!isEven && 'md:order-last'}`}>
                                    <div className="space-y-6">
                                        <h2 className="text-4xl font-black text-black leading-tight uppercase">
                                            {item.title.split(' ').map((word, i) => (
                                                <span key={i} className="block">{word}</span>
                                            ))}
                                        </h2>
                                        <div className="space-y-4">
                                            <p className="text-sm font-bold uppercase tracking-widest text-black/60 flex items-center gap-2">
                                                <Info className="w-4 h-4" /> Resumen
                                            </p>
                                            <div className="bg-white/40 backdrop-blur-sm p-6 rounded-2xl text-black font-medium leading-relaxed">
                                                {item.intro}
                                            </div>
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest bg-black text-white px-6 py-3 rounded-xl self-start group-hover:bg-white group-hover:text-black transition-colors">
                                        Ver detalles <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Panel de Imagen */}
                                <div className="md:col-span-6 relative h-[300px] md:h-[500px] overflow-hidden">
                                    <Image 
                                        src={item.images[0]} 
                                        alt={item.title} 
                                        fill 
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Modal Detalle Ambiente */}
            {selectedEnv && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal} />
                    
                    <div className="relative w-full max-w-6xl bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[95vh] md:max-h-[90vh]">
                        {/* Botón Cerrar */}
                        <button 
                            onClick={closeModal}
                            className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 md:w-6 md:h-6 text-black" />
                        </button>

                        {/* Carrusel Lateral / Superior en móvil */}
                        <div className="md:col-span-7 relative h-[300px] md:h-full bg-black group/slider shrink-0">
                            <Image 
                                src={selectedEnv.images[currentImgIndex]} 
                                alt={selectedEnv.title} 
                                fill 
                                className="object-cover animate-in fade-in zoom-in-95 duration-500"
                            />
                            
                            {/* Navegación Carrusel */}
                            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 transition-opacity">
                                <button onClick={prevImage} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40">
                                    <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                                </button>
                                <button onClick={nextImage} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40">
                                    <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                                </button>
                            </div>

                            {/* Indicadores */}
                            <div className="absolute bottom-4 md:bottom-6 inset-x-0 flex justify-center gap-2">
                                {selectedEnv.images.map((_, i) => (
                                    <div 
                                        key={i} 
                                        className={`h-1 md:h-1.5 rounded-full transition-all ${i === currentImgIndex ? 'w-6 md:w-8 bg-white' : 'w-1.5 md:w-2 bg-white/40'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Información Detallada / Panel de Scroll */}
                        <div className="md:col-span-5 p-6 md:p-12 overflow-y-auto bg-[#fdfaf1] min-h-0 h-full">
                            <div className="space-y-8 md:space-y-10">
                                <div className="space-y-3 md:space-y-4">
                                    <h3 className="text-2xl md:text-3xl font-black uppercase text-black leading-tight">{selectedEnv.title}</h3>
                                    <div className="h-1 w-16 bg-[#d7ac63]" />
                                    <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium">
                                        {selectedEnv.fullDescription}
                                    </p>
                                </div>

                                {/* Panel de Anexos */}
                                <div className="space-y-4 md:space-y-6">
                                    <h4 className="flex items-center gap-2 font-black uppercase tracking-widest text-xs md:text-sm text-black/40">
                                        <FileText className="w-4 h-4 md:w-5 md:h-5" /> Panel de Anexos
                                    </h4>
                                    <div className="grid gap-2 md:gap-3 pb-8">
                                        {selectedEnv.annexes.map((annex, i) => (
                                            <a 
                                                key={i} 
                                                href={annex.file}
                                                className="flex items-center justify-between p-3 md:p-4 bg-white border border-black/5 rounded-xl md:rounded-2xl hover:border-[#d7ac63] hover:shadow-md transition-all group/item"
                                            >
                                                <div className="flex items-center gap-2 md:gap-3">
                                                    <div className="p-1.5 md:p-2 bg-[#fdf1d4] rounded-lg md:rounded-xl group-hover/item:bg-[#d7ac63] transition-colors">
                                                        <FileText className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#d7ac63] group-hover/item:text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-xs md:text-sm text-black">{annex.name}</p>
                                                        <p className="text-[9px] md:text-[10px] uppercase font-black text-black/30 tracking-widest">{annex.size}</p>
                                                    </div>
                                                </div>
                                                <Download className="w-3.5 h-3.5 md:w-4 md:h-4 text-black/20 group-hover/item:text-black transition-colors" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
