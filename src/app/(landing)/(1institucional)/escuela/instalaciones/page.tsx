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
        <main className="min-h-screen w-full bg-[#f5f3ee] text-foreground">
            <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
                <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
                    Instalaciones
                </span>
            </div>

            <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 md:px-12 md:py-12">
                <header className="space-y-3">
                    <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">Instalaciones</h1>
                    <div className="h-0.5 w-10 bg-[#f2d785]" />
                    <p className="max-w-2xl text-sm leading-7 text-foreground/72 md:text-base">
                        Explora los ambientes diseñados para potenciar tu creatividad y formación profesional técnica.
                    </p>
                </header>

                <div className="grid gap-5">
                    {INSTALLATIONS.map((item, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <article 
                                key={item.id}
                                onClick={() => openModal(item)}
                                className="group grid cursor-pointer overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(13,13,13,0.14)] md:grid-cols-10"
                            >
                                <div className={`flex flex-col justify-between gap-8 p-8 md:col-span-4 ${isEven ? 'bg-[#2d4a3e] text-white' : 'bg-[#f2d785] text-[#0d0d0d]'} ${!isEven && 'md:order-last'}`}>
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <p className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${isEven ? 'text-[#8ebfa8]' : 'text-[#7a5c00]'}`}>Ambiente</p>
                                            <h2 className="text-3xl font-bold uppercase leading-tight tracking-[0.04em] md:text-4xl">
                                                {item.title.split(' ').map((word, i) => (
                                                    <span key={i} className="block">{word}</span>
                                                ))}
                                            </h2>
                                        </div>
                                        <div className="space-y-4">
                                            <p className={`flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] ${isEven ? 'text-white/60' : 'text-black/50'}`}>
                                                <Info className="h-4 w-4" /> Resumen
                                            </p>
                                            <div className={`rounded-[1.25rem] p-5 text-sm font-medium leading-relaxed ${isEven ? 'bg-white/10 text-white' : 'bg-white/40 text-[#0d0d0d]'}`}>
                                                {item.intro}
                                            </div>
                                        </div>
                                    </div>
                                    <button className={`group/button inline-flex items-center gap-2 self-start rounded-xl px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] transition-colors ${isEven ? 'bg-white text-[#0d0d0d] hover:bg-[#f5f3ee]' : 'bg-[#0d0d0d] text-white hover:bg-[#d94e5a]'}`}>
                                        Ver detalles <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>

                                <div className="relative h-[300px] overflow-hidden md:col-span-6 md:h-[500px]">
                                    <Image 
                                        src={item.images[0]} 
                                        alt={item.title} 
                                        fill 
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.42),transparent_55%)]" />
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
                    
                    <div className="relative flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-2xl md:grid md:max-h-[90vh] md:grid-cols-12">
                        <button 
                            onClick={closeModal}
                            className="absolute right-4 top-4 z-[110] rounded-full bg-black/10 p-2 transition-colors hover:bg-black/20 md:right-6 md:top-6"
                        >
                            <X className="h-5 w-5 text-black md:h-6 md:w-6" />
                        </button>

                        <div className="group/slider relative h-[300px] shrink-0 bg-black md:col-span-7 md:h-full">
                            <Image 
                                src={selectedEnv.images[currentImgIndex]} 
                                alt={selectedEnv.title} 
                                fill 
                                className="object-cover animate-in fade-in zoom-in-95 duration-500"
                            />
                            
                            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-4 opacity-100 transition-opacity md:opacity-0 md:group-hover/slider:opacity-100">
                                <button onClick={prevImage} className="rounded-full bg-white/20 p-2 text-white backdrop-blur-md hover:bg-white/40">
                                    <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
                                </button>
                                <button onClick={nextImage} className="rounded-full bg-white/20 p-2 text-white backdrop-blur-md hover:bg-white/40">
                                    <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
                                </button>
                            </div>

                            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 md:bottom-6">
                                {selectedEnv.images.map((_, i) => (
                                    <div 
                                        key={i} 
                                        className={`rounded-full transition-all ${i === currentImgIndex ? 'h-1 w-6 bg-white md:h-1.5 md:w-8' : 'h-1 w-1.5 bg-white/40 md:h-1.5 md:w-2'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="min-h-0 h-full overflow-y-auto bg-[#fdfaf1] p-6 md:col-span-5 md:p-12">
                            <div className="space-y-8 md:space-y-10">
                                <div className="space-y-3 md:space-y-4">
                                    <h3 className="text-2xl font-bold uppercase leading-tight text-black md:text-3xl">{selectedEnv.title}</h3>
                                    <div className="h-1 w-16 bg-[#d94e5a]" />
                                    <p className="text-sm font-medium leading-relaxed text-gray-700 md:text-base">
                                        {selectedEnv.fullDescription}
                                    </p>
                                </div>

                                <div className="space-y-4 md:space-y-6">
                                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-black/40 md:text-sm">
                                        <FileText className="w-4 h-4 md:w-5 md:h-5" /> Panel de Anexos
                                    </h4>
                                    <div className="grid gap-2 md:gap-3 pb-8">
                                        {selectedEnv.annexes.map((annex, i) => (
                                            <a 
                                                key={i} 
                                                href={annex.file}
                                                className="group/item flex items-center justify-between rounded-xl border border-black/5 bg-white p-3 transition-all hover:border-[#d94e5a] hover:shadow-md md:rounded-2xl md:p-4"
                                            >
                                                <div className="flex items-center gap-2 md:gap-3">
                                                    <div className="rounded-lg bg-[#fdf1d4] p-1.5 transition-colors group-hover/item:bg-[#d94e5a] md:rounded-xl md:p-2">
                                                        <FileText className="h-3.5 w-3.5 text-[#d94e5a] group-hover/item:text-white md:h-4 md:w-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-black md:text-sm">{annex.name}</p>
                                                        <p className="text-[9px] font-black uppercase tracking-widest text-black/30 md:text-[10px]">{annex.size}</p>
                                                    </div>
                                                </div>
                                                <Download className="h-3.5 w-3.5 text-black/20 transition-colors group-hover/item:text-black md:h-4 md:w-4" />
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
