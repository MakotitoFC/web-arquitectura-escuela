"use client";

import React, { Suspense, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import { Search, Filter, ArrowRight, BookOpen, Calendar as CalendarIcon, Layers, Grid, Files, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";

// Datos combinados de las sub-secciones (muestra)
const GALLERY_ITEMS = [
    {
        id: 'inv-1',
        category: 'Investigaciones',
        title: 'La arquitectura del agua en el desierto costero',
        date: '15 Marzo, 2024',
        description: 'Estudio sobre las técnicas prehispánicas de manejo hídrico y su aplicación en el diseño urbano contemporáneo.',
        link: "#",
        slides: [
            {
                image: '/Impacto (3).jpg',
                description: 'Portada: sistema de captación y lectura territorial en el desierto costero.',
            },
            {
                image: '/Impacto (1).jpg',
                description: 'Vista 2: diagramas de relación entre agua, suelo y ocupación urbana.',
            },
            {
                image: '/Impacto (2).jpg',
                description: 'Vista 3: aplicación conceptual del estudio en una propuesta urbana contemporánea.',
            },
        ],
    },
    {
        id: 'sem-1',
        category: 'Seminarios',
        title: 'Exposición: Visiones Urbanas Trujillo 2050',
        date: '25 Abril, 2024',
        description: 'Una mirada prospectiva sobre el crecimiento de nuestra metrópoli. Maquetas y paneles presentados por estudiantes.',
        link: "#",
        slides: [
            {
                image: '/arqui-banner.jpeg',
                description: 'Portada: panel principal de la exposición y montaje general del evento.',
            },
            {
                image: '/Impacto (1).jpg',
                description: 'Vista 2: recorrido por maquetas y paneles de investigación urbana.',
            },
            {
                image: '/Impacto (3).jpg',
                description: 'Vista 3: presentación oral y discusión con invitados académicos.',
            },
        ],
    },
    {
        id: 'trab-1',
        category: 'Trabajos Académicos',
        title: 'Propuesta: Regeneración del centro histórico',
        date: '10 Enero, 2024',
        description: 'Proyecto final de curso orientado a la recuperación de espacios públicos mediante micro-intervenciones.',
        link: "#",
        slides: [
            {
                image: '/Impacto (5).jpg',
                description: 'Portada: propuesta general del proyecto final y su implantación urbana.',
            },
            {
                image: '/Impacto (6).jpg',
                description: 'Vista 2: maqueta volumétrica de la intervención en el centro histórico.',
            },
            {
                image: '/Impacto (7).jpg',
                description: 'Vista 3: láminas de detalle con criterios de espacio público y accesibilidad.',
            },
        ],
    }
];

const HERO = [
    { id: 1, title: 'Galería', subtitle: 'Imágenes y proyectos de la Escuela', image: '/arqui-banner.jpeg' },
    { id: 2, title: 'Investigaciones y Eventos', subtitle: 'Documentación visual de nuestras actividades', image: '/Impacto (1).jpg' }
];

const CATEGORIES = [
    { key: 'Todos', label: 'Todos', icon: <Grid className="w-4 h-4" /> },
    { key: 'Investigaciones', label: 'Investigaciones', icon: <BookOpen className="w-4 h-4" /> },
    { key: 'Seminarios', label: 'Seminarios', icon: <CalendarIcon className="w-4 h-4" /> },
    { key: 'Trabajos Académicos', label: 'Trabajos Académicos', icon: <Layers className="w-4 h-4" /> },
];

export default function GaleriaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><p className="text-sm font-medium text-slate-400">Cargando...</p></div>}>
      <GaleriaContent />
    </Suspense>
  );
}

function GaleriaContent() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);
    const searchParams = useSearchParams();
    const [activeCategory, setActiveCategory] = useState(() => {
        const category = searchParams.get('categoria');
        return CATEGORIES.some((item) => item.key === category) ? category : 'Todos';
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedItem, setSelectedItem] = useState<typeof GALLERY_ITEMS[0] | null>(null);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);

    useEffect(() => {
        const category = searchParams.get('categoria');
        setActiveCategory(CATEGORIES.some((item) => item.key === category) ? category : 'Todos');
    }, [searchParams]);

    useEffect(() => {
        if (!emblaApi) return;
        const interval = setInterval(() => emblaApi.scrollNext(), 5000);
        return () => {
            clearInterval(interval);
        };
    }, [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        return () => {
            emblaApi.off('select', onSelect);
        };
    }, [emblaApi, onSelect]);

    const filtered = GALLERY_ITEMS.filter(item => {
        const matchesCategory = activeCategory === 'Todos' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className={`min-h-screen bg-white font-sans text-[#333]`}> 
            <section className="relative w-full h-[55vh] md:h-[75vh] overflow-hidden" ref={emblaRef}>
                <div className="flex h-full">
                    {HERO.map((s) => (
                        <div key={s.id} className="relative flex-[0_0_100%] min-w-0 h-full">
                            <Image src={s.image} alt={s.title} fill className="object-cover" priority />
                            <div className="absolute inset-0 bg-black/30" />
                            <div className="absolute left-6 bottom-12 md:left-24 md:bottom-24 w-[90%] md:w-[450px] bg-white p-8 md:p-10 shadow-2xl z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <h2 className="text-2xl md:text-3xl font-black text-[#1a1a1a] leading-tight mb-2 uppercase tracking-tighter italic">{s.title}</h2>
                                <p className="text-sm text-slate-600 leading-relaxed">{s.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center gap-3 z-20">
                    {HERO.map((_, index) => (
                        <button key={index} onClick={() => emblaApi && emblaApi.scrollTo(index)} className={`h-1.5 rounded-full transition-all duration-300 ${selectedIndex === index ? "bg-white w-10" : "bg-white/40 w-4"}`} />
                    ))}
                </div>
            </section>

            <div className="container mx-auto px-8 md:px-16 lg:px-24 py-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-10 border-y border-slate-100">
                    <div className="flex flex-wrap items-center gap-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center mr-2"><Filter className="w-3.5 h-3.5 mr-2" /> Filtrar por:</span>
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat.key}
                                onClick={() => setActiveCategory(cat.key)}
                                className={`group relative px-6 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center ${activeCategory === cat.key ? 'bg-black text-white shadow-xl shadow-black/10' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                            >
                                {/* text: translate slightly left on hover/active so it 'empuja' dentro del mismo botón without changing width */}
                                <span className={`truncate text-center transition-transform duration-300 ${activeCategory === cat.key ? '-translate-x-2' : 'translate-x-0 group-hover:-translate-x-2'}`}>{cat.label}</span>

                                {/* icon absolutely positioned so it doesn't affect button width; appears on hover or when active */}
                                <span className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-300 flex items-center justify-center ${activeCategory === cat.key ? 'opacity-100 scale-100' : 'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'}`}>
                                    <span className="inline-flex items-center justify-center">{cat.icon}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:max-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input placeholder="Buscar en galería..." className="h-12 pl-12 bg-slate-50 border-none rounded-xl text-sm font-medium focus-visible:ring-1 focus-visible:ring-black/10" value={searchQuery} onChange={(e:any) => setSearchQuery(e.target.value)} />
                    </div>
                </div>
            </div>

            <section className="container mx-auto px-8 md:px-16 lg:px-24 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                    {filtered.map(item => (
                        <GalleryCard
                            key={item.id}
                            item={item}
                            onOpen={() => { setSelectedItem(item); setCurrentImgIndex(0); document.body.style.overflow = 'hidden'; }}
                        />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="py-24 text-center bg-slate-50 rounded-[40px]">
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No se encontraron resultados</p>
                    </div>
                )}
            </section>

            {/* Modal de imágenes */}
            {selectedItem && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                    <div className="absolute inset-0 bg-black/90" onClick={() => { setSelectedItem(null); document.body.style.overflow='unset'; }} />
                    <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl md:grid md:max-h-[85vh] md:grid-cols-2">
                        <button onClick={() => { setSelectedItem(null); document.body.style.overflow='unset'; }} className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-xl transition-colors hover:bg-black/20 md:right-6 md:top-6">×</button>

                        <div className="relative h-72 shrink-0 md:h-full">
                            <Image src={selectedItem.slides[currentImgIndex].image} alt={selectedItem.title} fill className="object-cover" />
                        </div>

                        <div className="overflow-y-auto p-6 md:p-10">
                            <div className="space-y-6">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{selectedItem.category}</span>
                                    <h2 className="mt-2 text-2xl font-black uppercase leading-tight md:text-3xl">{selectedItem.title}</h2>
                                </div>

                                <p className="text-sm leading-relaxed text-slate-600 md:text-base">{selectedItem.description}</p>

                                <a
                                    href={selectedItem.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-slate-50 px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#d94e5a] transition-colors hover:bg-[#d94e5a] hover:text-white"
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    Ver proyecto
                                </a>

                                <div className="flex flex-wrap items-center gap-3">
                                    {selectedItem.slides.map((slide, i) => (
                                        <button key={slide.image} onClick={() => setCurrentImgIndex(i)} className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all md:h-16 md:w-16 ${currentImgIndex === i ? 'border-[#d94e5a] ring-1 ring-[#d94e5a]' : 'border-black/10 opacity-70 hover:opacity-100'}`}>
                                            <Image src={slide.image} alt={`thumb-${i}`} fill className="object-cover" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

type GallerySlide = {
    image: string;
    description: string;
};

type GalleryItem = {
    id: string;
    category: string;
    title: string;
    date: string;
    description: string;
    link: string;
    slides: GallerySlide[];
};

function GalleryCard({
    item,
    onOpen,
}: {
    item: GalleryItem;
    onOpen: () => void;
}) {
    return (
        <article
            className="group flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2"
        >
            <div className="relative aspect-[4/3] mb-8 overflow-hidden rounded-3xl">
                <Image
                    src={item.slides[0].image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                {item.slides.length > 1 && (
                    <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-10 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <div className="rounded-2xl bg-black/70 backdrop-blur-md px-4 py-3 text-white shadow-2xl border border-white/10">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50 mb-2">
                                {item.category}
                            </p>
                            <p className="text-sm leading-relaxed font-medium">
                                {item.slides[0].description}
                            </p>
                        </div>
                    </div>
                )}

                <div className="absolute top-0 right-0 z-20 bg-white px-5 py-2 text-[9px] font-black tracking-[0.2em] shadow-sm uppercase">
                    {item.category}
                </div>

                {item.slides.length > 1 && (
                    <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-black shadow-xl backdrop-blur-md">
                        <Files className="h-3.5 w-3.5" />
                        <span>{item.slides.length}</span>
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-4 px-2">
                <h3 className="text-xl font-black leading-tight tracking-tighter uppercase line-clamp-2 text-[#111] group-hover:text-black/70 transition-colors italic">
                    {item.title}
                </h3>
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-slate-400 tracking-[0.15em] uppercase">
                        {item.date}
                    </span>
                    <div className="h-px flex-1 bg-slate-100" />
                </div>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 font-medium">
                    {item.description}
                </p>
                <button
                    type="button"
                    onClick={onOpen}
                    className="flex items-center gap-2 mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-black group/link"
                >
                    Ver imágenes <ArrowRight className="w-3.5 h-3.5" />
                </button>
            </div>
        </article>
    );
}
