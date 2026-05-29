import type { ReactNode } from "react";

interface FooterLink {
    href: string;
    label: string;
}

interface FooterSection {
    title: string;
    links: FooterLink[];
}

const sections: FooterSection[] = [
    {
        title: "Institucional",
        links: [
            { href: "/facultad", label: "Facultad" },
            { href: "/docentes", label: "Docentes" },
            { href: "/escuela", label: "Escuela" },
        ],
    },
    {
        title: "Académico",
        links: [
            { href: "/pregrado", label: "Pregrado" },
            { href: "/horarios", label: "Horarios" },
            { href: "/cronograma", label: "Cronograma" },
        ],
    },
    {
        title: "Explorar",
        links: [
            { href: "/noticias", label: "Noticias" },
            { href: "/trabajos-academicos", label: "Galería" },
            { href: "/investigaciones", label: "Investigación" },
        ],
    },
];

interface FooterProps {
    children?: ReactNode;
}

export function Footer({ children }: FooterProps) {
    return (
        <footer className="border-t border-black/10 bg-[#f5f3ee] text-[#0d0d0d]">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:justify-between md:px-12">
                <div className="space-y-4 md:w-1/3">
                    <h2 className="text-2xl font-normal uppercase leading-tight tracking-[0.04em]">Facultad de Arquitectura y Urbanismo</h2>
                    <p className="max-w-sm text-sm leading-7 text-black/60">
                        Universidad Nacional de Trujillo. Comprometidos con la formacion de profesionales que transforman el entorno urbano con responsabilidad y creatividad.
                    </p>
                    {children && <div className="text-sm text-black/60">{children}</div>}
                </div>
                <div className="grid flex-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {sections.map((section) => (
                        <nav key={section.title} className="space-y-3">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-black/80">{section.title}</p>
                            <ul className="space-y-2 text-[10px] uppercase tracking-[0.12em] text-black/60">
                                {section.links.map((link) => (
                                    <li key={`${section.title}-${link.href}`}>
                                        <a
                                            href={link.href}
                                            className="group inline-flex flex-col transition-colors hover:text-black"
                                        >
                                            <span>{link.label}</span>
                                            <span className="mt-0.5 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-400 ease-out group-hover:scale-x-100" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
            </div>
            <div className="border-t border-black/10 py-4">
                <p className="mx-auto max-w-6xl px-6 text-center text-[9px] uppercase tracking-[0.18em] text-black/55 md:px-12">
                    Copyright {new Date().getFullYear()} Facultad de Arquitectura y Urbanismo - Universidad Nacional de Trujillo. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
