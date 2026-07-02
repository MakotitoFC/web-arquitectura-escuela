"use client";

import React, { Suspense, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Search, Filter, ArrowRight, X, Calendar, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import useEmblaCarousel from "embla-carousel-react";

const HERO_SLIDES = [
    {
        id: 1,
        title: "Lorem Ipsum Dolor Sit Amet Consectetur",
        date: "17/12/2024",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/Impacto (1).jpg",
    },
    {
        id: 2,
        title: "Sed Ut Perspiciatis Unde Omnis Iste",
        date: "12/12/2024",
        description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        image: "/arqui-banner.jpeg",
    },
];

const NEWS_DATA = [
    {
        id: 1,
        category: "NOTICIA",
        title: "LOREM IPSUM DOLOR SIT AMET CONSECTETUR ADIPISCING ELIT",
        date: "04/12/2024",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        image: "/Impacto (2).jpg",
        fullCategory: "Eventos",
        autor: "Redacción FA-UNT",
        cuerpo: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur."
    },
    {
        id: 2,
        category: "NOTICIA",
        title: "SED DO EIUSMOD TEMPOR INCIDIDUNT UT LABORE ET DOLORE",
        date: "20/11/2024",
        description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: "/Impacto (3).jpg",
        fullCategory: "Premios",
        autor: "Redacción FA-UNT",
        cuerpo: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae."
    },
    {
        id: 3,
        category: "NOTICIA",
        title: "QUIS NOSTRUD EXERCITATION ULLAMCO LABORIS NISI UT",
        date: "06/11/2024",
        description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/Impacto (4).jpg",
        fullCategory: "Eventos",
        autor: "Redacción FA-UNT",
        cuerpo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
    },
    {
        id: 4,
        category: "NOTICIA",
        title: "EXCEPTEUR SINT OCCAECAT CUPIDATAT NON PROIDENT SUNT",
        date: "01/11/2024",
        description: "Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
        image: "/Impacto (5).jpg",
        fullCategory: "Anuncios Oficiales",
        autor: "Redacción FA-UNT",
        cuerpo: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur."
    },
    {
        id: 5,
        category: "NOTICIA",
        title: "AT VERO EOS ET ACCUSAMUS ET IUSTO ODIO DIGNISSIMOS",
        date: "25/10/2024",
        description: "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
        image: "/Impacto (6).jpg",
        fullCategory: "Anuncios Oficiales",
        autor: "Redacción FA-UNT",
        cuerpo: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
        id: 6,
        category: "NOTICIA",
        title: "TEMPORIBUS AUTEM QUIBUSDAM ET AUT OFFICIIS DEBITIS",
        date: "15/10/2024",
        description: "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/Impacto (7).jpg",
        fullCategory: "Premios",
        autor: "Redacción FA-UNT",
        cuerpo: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt."
    },
];

const CATEGORIES = ["Todos", "Anuncios Oficiales", "Eventos", "Premios"];

export default function NoticiasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f3ee] flex items-center justify-center"><p className="text-sm font-medium text-black/40">Cargando...</p></div>}>
      <NoticiasContent />
    </Suspense>
  );
}

function NoticiasContent() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);
    const searchParams = useSearchParams();
    const [activeCategory, setActiveCategory] = useState(() => {
        const category = searchParams.get("categoria");
        return CATEGORIES.includes(category ?? "") ? category ?? "Todos" : "Todos";
    });
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedNews, setSelectedNews] = useState<typeof NEWS_DATA[0] | null>(null);

    useEffect(() => {
        const category = searchParams.get("categoria");
        setActiveCategory(CATEGORIES.includes(category ?? "") ? category ?? "Todos" : "Todos");
    }, [searchParams]);

    useEffect(() => {
        if (!emblaApi) return;
        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on("select", onSelect);
        return () => {
            emblaApi.off("select", onSelect);
        };
    }, [emblaApi, onSelect]);

    const filteredNews = NEWS_DATA.filter((item) => {
        const matchesCategory = activeCategory === "Todos" || item.fullCategory === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-white font-sans text-[#333]">

            <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden" ref={emblaRef}>
                <div className="flex h-full">
                    {HERO_SLIDES.map((slide) => (
                        <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 h-full">
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-black/30" />

                            <div className="absolute left-6 bottom-12 md:left-24 md:bottom-24 w-[90%] md:w-[450px] bg-white p-8 md:p-10 shadow-2xl z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <h2 className="text-2xl md:text-3xl font-black text-[#1a1a1a] leading-tight mb-4 uppercase tracking-tighter italic">
                                    {slide.title}
                                </h2>
                                <p className="text-[10px] md:text-xs font-black text-slate-400 mb-4 tracking-[0.2em] uppercase">
                                    {slide.date}
                                </p>
                                <p className="text-sm text-slate-600 leading-relaxed line-clamp-4 font-medium">
                                    {slide.description}
                                </p>
                                <div className="mt-8">
                                    <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-black group">
                                        Explorar noticia
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center gap-3 z-20">
                    {HERO_SLIDES.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => emblaApi && emblaApi.scrollTo(index)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${selectedIndex === index ? "bg-white w-10" : "bg-white/40 w-4"
                                }`}
                        />
                    ))}
                </div>
            </section>

            <div className="container mx-auto px-8 md:px-16 lg:px-24 py-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-10 border-y border-slate-100">
                    <div className="flex flex-wrap items-center gap-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center mr-2">
                            <Filter className="w-3.5 h-3.5 mr-2" /> Filtrar por:
                        </span>
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${activeCategory === cat
                                    ? "bg-black text-white shadow-xl shadow-black/10"
                                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:max-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="Buscar en noticias..."
                            className="h-12 pl-12 bg-slate-50 border-none rounded-xl text-sm font-medium focus-visible:ring-1 focus-visible:ring-black/10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <section className="container mx-auto px-8 md:px-16 lg:px-24 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                    {filteredNews.map((news) => (
                        <article key={news.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2">
                            <div className="relative aspect-[4/3] mb-8 overflow-hidden rounded-3xl">
                                <Image
                                    src={news.image}
                                    alt={news.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-0 right-0 bg-white px-5 py-2 text-[9px] font-black tracking-[0.2em] shadow-sm uppercase">
                                    {news.category}
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 px-2">
                                <h3 className="text-xl font-black leading-tight tracking-tighter uppercase line-clamp-2 text-[#111] group-hover:text-black/70 transition-colors italic">
                                    {news.title}
                                </h3>
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] font-black text-slate-400 tracking-[0.15em] uppercase">
                                        {news.date}
                                    </span>
                                    <div className="h-px flex-1 bg-slate-100" />
                                </div>
                                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 font-medium">
                                    {news.description}
                                </p>
                                <button
                                    onClick={() => setSelectedNews(news)}
                                    className="flex items-center gap-2 mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-black group/link"
                                >
                                    Ver más
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {filteredNews.length === 0 && (
                    <div className="py-24 text-center bg-slate-50 rounded-[40px]">
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No se encontraron resultados</p>
                    </div>
                )}
            </section>

            {/* Modal de noticia */}
            {selectedNews && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                    <div className="absolute inset-0 bg-black/90" onClick={() => setSelectedNews(null)} />
                    <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl md:grid md:h-[85vh] md:max-h-[85vh] md:grid-cols-2">
                        <button onClick={() => setSelectedNews(null)} className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-xl transition-colors hover:bg-black/20 md:right-6 md:top-6">×</button>

                        <div className="relative h-72 shrink-0 md:h-full">
                            <Image src={selectedNews.image} alt={selectedNews.title} fill className="object-cover" />
                            <div className="absolute left-6 top-6">
                                <span className="rounded-2xl bg-white/95 px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl backdrop-blur-md">
                                    {selectedNews.fullCategory}
                                </span>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>

                        <div className="overflow-y-auto md:h-full p-6 md:p-10">
                            <div className="space-y-6">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                                        {selectedNews.category}
                                    </span>
                                    <h2 className="mt-2 text-2xl font-black uppercase leading-tight md:text-3xl">
                                        {selectedNews.title}
                                    </h2>
                                </div>

                                <div className="border-l-4 border-black pl-4">
                                    <p className="text-base font-bold leading-relaxed text-[#333] md:text-lg">
                                        {selectedNews.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {selectedNews.date}
                                    </div>
                                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                                    <div className="flex items-center gap-2">
                                        <User className="h-3.5 w-3.5" />
                                        {selectedNews.autor}
                                    </div>
                                </div>

                                <div className="space-y-4 text-sm leading-relaxed text-slate-600 md:text-base">
                                    {selectedNews.cuerpo.split('\n').map((parrafo, i) => (
                                        <p key={i}>{parrafo}</p>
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
