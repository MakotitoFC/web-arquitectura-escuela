"use client";

import Image from "next/image";
import Link from "next/link";

const sections = [
    {
        title: "Presentacion de la Escuela",

        href: "/escuela/presentacion",
    },

    {
        title: "Autoridades",

        href: "/escuela/autoridades",
    },

    {
        title: "Descripcion de las Instalaciones",

        href: "/escuela/instalaciones",
    },
] as const;

const cardStyles = [
    "bg-[#2d4a3e]",
    "bg-[#3a4a2d]",
    "bg-[#2d3a4a]",
] as const;

export default function EscuelaPage() {
    return (
        <main className="w-full bg-[#f5f3ee] text-foreground">
            <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
                <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
                    Escuela
                </span>
            </div>

            <section className="mx-auto w-full max-w-7xl px-6 py-8 md:px-12 md:py-10">
                <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#d94e5a] shadow-sm">
                                <Image
                                    src="/logo-arqui-removebg.png"
                                    alt="Logo Facultad de Arquitectura y Urbanismo"
                                    width={28}
                                    height={28}
                                    className="h-7 w-7 object-contain"
                                    priority
                                />
                            </div>
                            <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground/80">
                                <span className="block">Escuela Profesional</span>
                                <span className="block text-foreground">de Arquitectura</span>
                            </div>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
                                Escuela
                            </h1>
                            <div className="mt-3 h-0.5 w-10 bg-[#f2d785]" />
                        </div>
                    </div>
                </header>

                <div className="grid gap-4 md:grid-cols-3">
                    {sections.map((section, index) => (
                        <Link
                            key={section.title}
                            href={section.href}
                            className="group relative min-h-[18rem] overflow-hidden rounded-[1.5rem] border border-black/10 bg-black shadow-[0_18px_40px_rgba(13,13,13,0.16)] transition duration-500 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94e5a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f3ee]"
                            aria-label={`Ir a ${section.title}`}
                        >
                            <div className={`absolute inset-0 ${cardStyles[index]} transition-transform duration-700 group-hover:scale-105`} />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(242,215,133,0.24),transparent_38%),linear-gradient(to_top,rgba(13,13,13,0.78),rgba(13,13,13,0.16)_52%,transparent)]" />
                            <div className="absolute inset-0 opacity-20 mix-blend-screen [background-image:repeating-linear-gradient(90deg,transparent,transparent_38px,rgba(142,191,168,0.35)_38px,rgba(142,191,168,0.35)_39px)]" />

                            <div className="relative flex h-full flex-col justify-between p-6 text-white">
                                <div className="flex items-start justify-between gap-3">
                                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="rounded-full border border-[#f2d785]/35 bg-[#f2d785]/12 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f2d785] opacity-90">
                                        Arquitectura
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className="h-0.5 w-12 bg-[#d94e5a]" />
                                    <p className="max-w-[11rem] text-xl font-semibold leading-tight text-white md:text-[1.6rem]">
                                        {section.title}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
