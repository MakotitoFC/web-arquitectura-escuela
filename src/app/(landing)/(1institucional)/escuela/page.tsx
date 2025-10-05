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

export default function EscuelaPage() {
    return (
        <main className="w-full bg-[#fef4d8] text-foreground">
            <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-18 md:px-12">
                <header className="space-y-6">
                    <h1 className="text-3xl font-bold uppercase text-foreground">
                        Escuela
                    </h1>

                    <div className="flex items-center gap-6">
                        <div className="h-20 w-20">
                            <Image
                                src="/logo-arqui-removebg.png"
                                alt="Logo Facultad de Arquitectura y Urbanismo"
                                width={80}
                                height={80}
                                className="h-full w-full object-contain"
                                priority
                            />
                        </div>

                        <div className="text-sm font-semibold uppercase tracking-wide text-foreground/80">
                            <span className="block">Escuela Profesional</span>

                            <span className="block">de Arquitectura</span>
                        </div>
                    </div>
                </header>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="hidden lg:block" aria-hidden="true" />

                    <div className="hidden lg:block" aria-hidden="true" />

                    {sections.map((section, index) => (
                        <Link
                            key={section.title}
                            href={section.href}
                            className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[1.75rem] border border-black/15 shadow-[0_14px_32px_rgba(15,23,42,0.22)] transition duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fef4d8]"
                            aria-label={`Ir a ${section.title}`}
                        >
                            <Image
                                src="/arqui-banner.jpeg"
                                alt={`Imagen representativa de ${section.title}`}
                                fill
                                sizes="(min-width: 1280px) 18vw, (min-width: 768px) 32vw, 90vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
                            />

                            <span className="absolute inset-0 bg-black/10 transition duration-300 group-hover:bg-black/30" />

                            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                            <div className="relative mt-auto flex flex-col gap-2 p-6 text-white">
                                <span className="text-base font-semibold leading-tight text-white md:text-lg">
                                    {section.title}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
