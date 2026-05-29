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
        <footer className="border-t border-black/10 bg-[#0d0d0d] font-sans text-[#f5f3ee]">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10">
                <div className="space-y-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d94e5a]">FAU · UNT</p>
                    <p className="max-w-md text-[10px] font-medium uppercase tracking-[0.12em] text-[#f5f3ee]/55">
                        Escuela de Arquitectura y Urbanismo — Universidad Nacional de Trujillo
                    </p>
                    {children && <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#f5f3ee]/45">{children}</div>}
                </div>

                <div className="hidden flex-1 justify-center md:flex">
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#f5f3ee]/45">
                        Escuela de Arquitectura y Urbanismo — Universidad Nacional de Trujillo
                    </p>
                </div>

                <div className="flex gap-6 text-[10px] font-medium uppercase tracking-[0.12em] text-[#f5f3ee]/55">
                    <a href="/noticias" className="transition-colors hover:text-[#f5f3ee]">Contacto</a>
                    <a href="/noticias" className="transition-colors hover:text-[#f5f3ee]">Intranet</a>
                    <a href="/noticias" className="transition-colors hover:text-[#f5f3ee]">Secretaría</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
