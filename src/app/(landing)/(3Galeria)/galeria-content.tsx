"use client";

import React, { Suspense, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import { Search, Filter, ArrowRight, BookOpen, Calendar as CalendarIcon, Layers, Grid, Files, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";

const HERO = [
    { id: 1, title: 'Galería', subtitle: 'Imágenes y proyectos de la Escuela', image: '/arqui-banner.jpeg' },
    { id: 2, title: 'Investigaciones y Eventos', subtitle: 'Documentación visual de nuestras actividades', image: '/Impacto (1).jpg' }
];

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
    Investigaciones: <BookOpen className="w-4 h-4" />,
    Seminarios: <CalendarIcon className="w-4 h-4" />,
};

function buildCategories(names: string[]) {
    return [
        { key: 'Todos', label: 'Todos', icon: <Grid className="w-4 h-4" /> },
        ...names.map((name) => ({
            key: name,
            label: name,
            icon: CATEGORY_ICONS[name] ?? <Layers className="w-4 h-4" />,
        })),
    ];
}

export type GallerySlide = {
    image: string;
    thumb: string;
    description: string;
};

export type GalleryItem = {
    id: string;
    category: string;
    title: string;
    date: string;
    description: string;
    slides: GallerySlide[];
};

export function GaleriaContent({ items, categories }: { items: GalleryItem[]; categories: string[] }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><p className="text-sm font-medium text-slate-400">Cargando...</p></div>}>
      <GaleriaInner items={items} categories={categories} />
    </Suspense>
  );
}

function GaleriaInner({ items, categories }: { items: GalleryItem[]; categories: string[] }) {
    const CATEGORIES = React.useMemo(() => buildCategories(categories), [categories]);
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);
    const searchParams = useSearchParams();
    const [activeCategory, setActiveCategory] = useState(() => {
        const category = searchParams.get('categoria');
        return CATEGORIES.some((item) => item.key === category) ? category : 'Todos';
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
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

    const filtered = items.filter(item => {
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
                                <span className={`truncate text-center transition-transform duration-300 ${activeCategory === cat.key ? '-translate-x-2' : 'translate-x-0 group-hover:-translate-x-2'}`}>{cat.label}</span>

                                <span className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-300 flex items-center justify-center ${activeCategory === cat.key ? 'opacity-100 scale-100' : 'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'}`}>
                                    <span className="inline-flex items-center justify-center">{cat.icon}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:max-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input placeholder="Buscar en galería..." className="h-12 pl-12 bg-slate-50 border-none rounded-xl text-sm font-medium focus-visible:ring-1 focus-visible:ring-black/10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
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
                    <div className="relative flex max-h-[92vh] w-fit max-w-[95vw] flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl md:max-h-[90vh] md:flex-row">
                        <button onClick={() => { setSelectedItem(null); document.body.style.overflow='unset'; }} className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-xl transition-colors hover:bg-black/20 md:right-6 md:top-6">×</button>

                        <ModalCarousel
                            slides={selectedItem.slides}
                            title={selectedItem.title}
                            index={currentImgIndex}
                            onIndexChange={setCurrentImgIndex}
                            onClose={() => { setSelectedItem(null); document.body.style.overflow = 'unset'; }}
                        />

                        <div className="w-full min-w-0 overflow-y-auto p-6 md:w-[360px] md:shrink-0 md:p-10">
                            <div className="space-y-6">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{selectedItem.category}</span>
                                    <h2 className="mt-2 text-2xl font-black uppercase leading-tight md:text-3xl">{selectedItem.title}</h2>
                                </div>

                                <p className="text-sm leading-relaxed text-slate-600 md:text-base">{selectedItem.description}</p>

                                <div className="flex flex-wrap items-center gap-3">
                                    {selectedItem.slides.map((slide, i) => (
                                        <button key={slide.image} onClick={() => setCurrentImgIndex(i)} className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all md:h-16 md:w-16 ${currentImgIndex === i ? 'border-[#d94e5a] ring-1 ring-[#d94e5a]' : 'border-black/10 opacity-70 hover:opacity-100'}`}>
                                            <Image src={slide.thumb} alt={`thumb-${i}`} fill sizes="64px" className="object-cover" />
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
                    src={item.slides[0].thumb}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                {item.slides.length > 1 && (
                    <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-10 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <div className="rounded-2xl bg-black/70 backdrop-blur-md px-4 py-3 text-white shadow-2xl border border-white/10">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2">
                                {item.category}
                            </p>
                            <p className="text-sm leading-relaxed font-medium text-gray-200">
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

const RESIZE_MS = 450;

/** Tamaño con el que cabe la imagen en pantalla (sin agrandarla más de su tamaño real). */
function fitSize(natural: { w: number; h: number }) {
    const mobile = window.innerWidth < 768;
    const maxW = mobile ? window.innerWidth * 0.95 : Math.min(window.innerWidth * 0.62, 1100);
    const maxH = mobile ? window.innerHeight * 0.55 : window.innerHeight * 0.9;
    const scale = Math.min(maxW / natural.w, maxH / natural.h, 1);
    return {
        w: Math.max(Math.round(natural.w * scale), mobile ? 240 : 320),
        h: Math.max(Math.round(natural.h * scale), mobile ? 200 : 280),
    };
}

function ModalCarousel({
    slides,
    title,
    index,
    onIndexChange,
    onClose,
}: {
    slides: GallerySlide[];
    title: string;
    index: number;
    onIndexChange: (index: number) => void;
    onClose: () => void;
}) {
    const many = slides.length > 1;
    const slide = slides[Math.min(index, slides.length - 1)];
    const touchStartX = React.useRef<number | null>(null);

    const naturalSizes = React.useRef(new Map<string, { w: number; h: number }>());
    const shownRef = React.useRef<string | null>(null);
    const [shown, setShown] = useState<string | null>(null); // imagen visible
    const [leaving, setLeaving] = useState<string | null>(null); // imagen que se desvanece
    const [size, setSize] = useState<{ w: number; h: number } | null>(null);
    const [animate, setAnimate] = useState(false); // la primera vez no se anima

    const go = useCallback(
        (next: number) => {
            if (next >= 0 && next < slides.length) onIndexChange(next);
        },
        [slides.length, onIndexChange],
    );

    const loadNatural = useCallback((src: string) => {
        const cached = naturalSizes.current.get(src);
        if (cached) return Promise.resolve(cached);
        return new Promise<{ w: number; h: number }>((resolve) => {
            const img = new window.Image();
            img.decoding = 'async';
            img.onload = () => {
                const natural = { w: img.naturalWidth, h: img.naturalHeight };
                naturalSizes.current.set(src, natural);
                resolve(natural);
            };
            img.onerror = () => resolve({ w: 800, h: 600 });
            img.src = src;
        });
    }, []);

    // Al cambiar de imagen: se carga, y entonces el recuadro se transforma al nuevo
    // tamaño mientras la imagen anterior se desvanece y la nueva aparece.
    useEffect(() => {
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout> | undefined;
        loadNatural(slide.image).then((natural) => {
            if (cancelled) return;
            const previous = shownRef.current;
            shownRef.current = slide.image;
            if (previous && previous !== slide.image) {
                setAnimate(true);
                setLeaving(previous);
                timer = setTimeout(() => setLeaving(null), RESIZE_MS);
            }
            setShown(slide.image);
            setSize(fitSize(natural));
        });
        return () => {
            cancelled = true;
            if (timer) clearTimeout(timer);
        };
    }, [slide.image, loadNatural]);

    // Si se redimensiona la ventana, se recalcula sin animar
    useEffect(() => {
        const onResize = () => {
            const current = shownRef.current && naturalSizes.current.get(shownRef.current);
            if (current) {
                setAnimate(false);
                setSize(fitSize(current));
            }
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    // Precarga SOLO la siguiente, cuando la actual ya se mostró (no compite por la red)
    useEffect(() => {
        if (!size || !slides[index + 1]) return;
        void loadNatural(slides[index + 1].image);
    }, [size, index, slides, loadNatural]);

    // Teclado: flechas para navegar, Escape para cerrar
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') go(index - 1);
            else if (e.key === 'ArrowRight') go(index + 1);
            else if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [go, index, onClose]);

    return (
        <div
            className="relative shrink-0 overflow-hidden bg-[#111]"
            style={{
                width: size?.w ?? 320,
                height: size?.h ?? 240,
                transition: animate
                    ? `width ${RESIZE_MS}ms cubic-bezier(0.4, 0, 0.2, 1), height ${RESIZE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
                    : undefined,
            }}
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(dx) > 50) go(dx < 0 ? index + 1 : index - 1);
            }}
        >
            {leaving && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    key={`out-${leaving}`}
                    src={leaving}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-contain animate-out fade-out fill-mode-forwards"
                    style={{ animationDuration: `${RESIZE_MS}ms` }}
                />
            )}
            {shown && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    key={shown}
                    src={shown}
                    alt={`${title} (${index + 1} de ${slides.length})`}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain animate-in fade-in"
                    style={{ animationDuration: `${RESIZE_MS}ms` }}
                />
            )}
            {!size && (
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                </div>
            )}

            {many && (
                <>
                    <button
                        type="button"
                        onClick={() => go(index - 1)}
                        disabled={index === 0}
                        aria-label="Imagen anterior"
                        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition hover:bg-white disabled:opacity-30"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => go(index + 1)}
                        disabled={index === slides.length - 1}
                        aria-label="Imagen siguiente"
                        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition hover:bg-white disabled:opacity-30"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>

                    <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => go(i)}
                                aria-label={`Ir a la imagen ${i + 1}`}
                                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-[#d94e5a]' : 'w-2 bg-white/60 hover:bg-white'}`}
                            />
                        ))}
                    </div>

                    <span className="absolute left-3 top-3 z-10 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-widest text-white">
                        {index + 1} / {slides.length}
                    </span>
                </>
            )}
        </div>
    );
}
