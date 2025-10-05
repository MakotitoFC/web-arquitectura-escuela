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
            { href: "/(landing)/(1institucional)/facultad", label: "Facultad" },
            { href: "/(landing)/(1institucional)/docentes", label: "Docentes" },
            { href: "/(landing)/(1institucional)/infraestructura", label: "Infraestructura" },
        ],
    },
    {
        title: "Estudios",
        links: [
            { href: "/(landing)/(2Estudios)/pregrado", label: "Pregrado" },
            { href: "/(landing)/(2Estudios)/horarios", label: "Horarios" },
            { href: "/(landing)/(2Estudios)/cronograma", label: "Cronograma" },
        ],
    },
    {
        title: "Contacto",
        links: [
            { href: "mailto:tdsgunt@unitru.edu.pe", label: "tdsgunt@unitru.edu.pe" },
            { href: "tel:+5144209020", label: "(044) 209020" },
        ],
    },
];

interface FooterProps {
    children?: ReactNode;
}

export function Footer({ children }: FooterProps) {
    return (
        <footer className="bg-[#d7ac63] text-foreground">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:justify-between md:px-12">
                <div className="space-y-4 md:w-1/3">
                    <h2 className="text-xl font-semibold uppercase">Facultad de Arquitectura y Urbanismo</h2>
                    <p className="text-sm text-foreground/80">
                        Universidad Nacional de Trujillo. Comprometidos con la formacion de profesionales que transforman el entorno urbano con responsabilidad y creatividad.
                    </p>
                    {children && <div className="text-sm text-foreground/80">{children}</div>}
                </div>
                <div className="grid flex-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {sections.map((section) => (
                        <nav key={section.title} className="space-y-3">
                            <p className="text-sm font-semibold uppercase text-foreground/90">{section.title}</p>
                            <ul className="space-y-2 text-sm text-foreground/80">
                                {section.links.map((link) => (
                                    <li key={`${section.title}-${link.href}`}>
                                        <a
                                            href={link.href}
                                            className="group inline-flex flex-col transition-colors hover:text-foreground"
                                        >
                                            <span>{link.label}</span>
                                            <span className="mt-0.5 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-400 ease-out group-hover:scale-x-100" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
            </div>
            <div className="bg-[#d7ac63]  py-4">
                <p className="mx-auto max-w-6xl px-6 text-center text-xs uppercase tracking-wide text-foreground/70 md:px-12">
                    Copyright {new Date().getFullYear()} Facultad de Arquitectura y Urbanismo - Universidad Nacional de Trujillo. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
