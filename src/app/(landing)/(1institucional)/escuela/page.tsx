'use client';

import Image from "next/image";
import Link from "next/link";

const sections = [
    {
        title: "Presentacion de la escuela",
        description: "Conoce nuestra historia, enfoque academico y valores que guian nuestra formacion profesional.",
        imageAlt: "Presentacion de la escuela",
        href: "/escuela/presentacion",
    },
    {
        title: "Autoridades",
        description: "Equipo directivo y coordinadores responsables de la gestion academica y administrativa.",
        imageAlt: "Autoridades de la escuela",
        href: "/escuela/autoridades",
    },
    {
        title: "Descripcion de las instalaciones",
        description: "Espacios, laboratorios y recursos disenados para el desarrollo de nuestros estudiantes.",
        imageAlt: "Instalaciones de la escuela",
        href: "/escuela/instalaciones",
    },
] as const;

export default function EscuelaPage() {
    return (
        <main className="w-full bg-[#fef4d8] text-foreground">
            <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-24 md:px-12">
                <header className="space-y-6">
                    <h1 className="text-3xl font-bold uppercase text-foreground">Escuela</h1>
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

                <div className="grid gap-10 md:grid-cols-3 md:pl-20">
                    {sections.map((section) => (
                        <article key={section.title} className="flex flex-col items-center space-y-4 text-center">
                            <h2 className="text-lg font-semibold">{section.title}</h2>
                            <Link
                                href={section.href}
                                className="flex h-48 w-full max-w-[220px] items-center justify-center rounded-sm bg-[#5c5c5c] text-sm text-white transition hover:bg-[#6d6d6d]"
                                aria-label={`Ir a ${section.title}`}
                            >
                                IMAGEN
                            </Link>
                            <p className="text-sm text-foreground/80">
                                {section.description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
