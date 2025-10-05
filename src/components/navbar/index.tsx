"use client";

import * as React from "react";

import { useEffect, useState, useRef } from "react";

import { BookOpenIcon, InfoIcon, LifeBuoyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";

// Simple logo component for the navbar

const Logo = (props: React.SVGAttributes<SVGElement>) => {
    return (
        <svg
            width="1em"
            height="1em"
            viewBox="0 0 324 323"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <rect
                x="88.1023"
                y="144.792"
                width="151.802"
                height="36.5788"
                rx="18.2894"
                transform="rotate(-38.5799 88.1023 144.792)"
                fill="currentColor"
            />

            <rect
                x="85.3459"
                y="244.537"
                width="151.802"
                height="36.5788"
                rx="18.2894"
                transform="rotate(-38.5799 85.3459 244.537)"
                fill="currentColor"
            />
        </svg>
    );
};

// Hamburger icon component

const HamburgerIcon = ({
    className,
    ...props
}: React.SVGAttributes<SVGElement>) => (
    <svg
        className={cn("pointer-events-none", className)}
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M4 12L20 12"
            className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
        />

        <path
            d="M4 12H20"
            className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
        />

        <path
            d="M4 12H20"
            className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
        />
    </svg>
);

// Types

export interface Navbar02NavItem {
    href?: string;

    label: string;

    submenu?: boolean;

    type?: "description" | "simple" | "icon";

    items?: Array<{
        href: string;

        label: string;

        description?: string;

        icon?: string;
    }>;
}

export interface Navbar02Props extends React.HTMLAttributes<HTMLElement> {
    navigationLinks?: Navbar02NavItem[];
}

// Default navigation links

const defaultNavigationLinks: Navbar02NavItem[] = [
    { href: "/", label: "Inicio" },

    {
        label: "Institucional",

        submenu: true,

        type: "description",

        items: [
            {
                href: "/facultad",

                label: "Facultad",

                description: "Historia, valores e identidad de la facultad.",
            },

            {
                href: "/escuela",

                label: "Escuela",

                description: "Detalles de la organizacion academica y administrativa.",
            },

            {
                href: "/docentes",

                label: "Docentes",

                description: "Informacion sobre el cuerpo docente y sus perfiles.",
            },

            {
                href: "/estudiantes",

                label: "Estudiantes",

                description: "Servicios y recursos para la comunidad estudiantil.",
            },

            // {

            //   href: '/infraestructura',

            //   label: 'Infraestructura',

            //   description: 'Instalaciones y equipamiento de nuestra institucion.',

            // },
        ],
    },

    {
        label: "Estudios",

        submenu: true,

        type: "description",

        items: [
            {
                href: "/pregrado",

                label: "Pregrado",

                description: "Oferta academica de pregrado y requisitos.",
            },

            {
                href: "/tramites",

                label: "Tramites",

                description: "Guias para realizar tramites y solicitudes.",
            },

            {
                href: "/horarios",

                label: "Horarios",

                description: "Consulta de horarios de clases y actividades.",
            },

            {
                href: "/movilidad",

                label: "Movilidad",

                description: "Programas de intercambio y movilidad estudiantil.",
            },

            {
                href: "/cronograma",

                label: "Cronograma",

                description: "Calendario academico y fechas importantes.",
            },
        ],
    },

    {
        label: "Galeria",

        submenu: true,

        type: "description",

        items: [
            {
                href: "/trabajos-academicos",

                label: "Trabajos academicos",

                description: "Muestras de trabajos y proyectos estudiantiles.",
            },

            {
                href: "/investigaciones",

                label: "Investigaciones",

                description: "Proyectos y publicaciones destacadas.",
            },

            {
                href: "/seminarios",

                label: "Seminarios",

                description: "Eventos formativos y charlas academicas.",
            },
        ],
    },

    {
        label: "Noticias",

        submenu: true,

        type: "description",

        items: [
            {
                href: "/anuncios-oficiales",

                label: "Anuncios oficiales",

                description: "Comunicados y avisos institucionales.",
            },

            {
                href: "/eventos",

                label: "Eventos",

                description: "Actividades y eventos proximos.",
            },

            {
                href: "/premios",

                label: "Premios",

                description: "Reconocimientos y logros destacados.",
            },
        ],
    },
];

export const Navbar02 = React.forwardRef<HTMLElement, Navbar02Props>(
    (
        {
            className,

            navigationLinks = defaultNavigationLinks,

            ...props
        },

        ref,
    ) => {
        const [isMobile, setIsMobile] = useState(false);

        const containerRef = useRef<HTMLElement>(null);

        useEffect(() => {
            const checkWidth = () => {
                if (containerRef.current) {
                    const width = containerRef.current.offsetWidth;

                    setIsMobile(width < 768); // 768px is md breakpoint
                }
            };

            checkWidth();

            const resizeObserver = new ResizeObserver(checkWidth);

            if (containerRef.current) {
                resizeObserver.observe(containerRef.current);
            }

            return () => {
                resizeObserver.disconnect();
            };
        }, []);

        // Combine refs

        const combinedRef = React.useCallback(
            (node: HTMLElement | null) => {
                containerRef.current = node;

                if (typeof ref === "function") {
                    ref(node);
                } else if (ref) {
                    ref.current = node;
                }
            },
            [ref],
        );

        return (
            <header
                ref={combinedRef}
                className={cn(
                    "sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6 [&_*]:no-underline",

                    className,
                )}
                {...props}
            >
                <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-center">
                    {isMobile ? (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    className="group h-9 w-9 hover:bg-accent hover:text-accent-foreground"
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Abrir menu"
                                >
                                    <HamburgerIcon />
                                </Button>
                            </PopoverTrigger>

                            <PopoverContent align="start" className="w-64 p-1">
                                <NavigationMenu className="max-w-none">
                                    <NavigationMenuList className="flex-col items-start gap-0">
                                        {navigationLinks.map((link, index) => (
                                            <NavigationMenuItem key={index} className="w-full">
                                                {link.submenu ? (
                                                    <>
                                                        <div className="text-muted-foreground px-2 py-1.5 text-xs font-medium">
                                                            {link.label}
                                                        </div>

                                                        <ul>
                                                            {link.items?.map((item, itemIndex) => (
                                                                <li key={itemIndex}>
                                                                    <a
                                                                        href={item.href}
                                                                        className="flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer no-underline"
                                                                    >
                                                                        {item.label}
                                                                    </a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </>
                                                ) : (
                                                    <a
                                                        href={link.href}
                                                        className="flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer no-underline"
                                                    >
                                                        {link.label}
                                                    </a>
                                                )}

                                                {index < navigationLinks.length - 1 &&
                                                    ((!link.submenu &&
                                                        navigationLinks[index + 1].submenu) ||
                                                        (link.submenu &&
                                                            !navigationLinks[index + 1].submenu) ||
                                                        (link.submenu &&
                                                            navigationLinks[index + 1].submenu &&
                                                            link.type !==
                                                            navigationLinks[index + 1].type)) && (
                                                        <div
                                                            role="separator"
                                                            aria-orientation="horizontal"
                                                            className="bg-border -mx-1 my-1 h-px w-full"
                                                        />
                                                    )}
                                            </NavigationMenuItem>
                                        ))}
                                    </NavigationMenuList>
                                </NavigationMenu>
                            </PopoverContent>
                        </Popover>
                    ) : (
                        <NavigationMenu className="flex">
                            <NavigationMenuList className="gap-1">
                                {navigationLinks.map((link, index) => {
                                    const highlightIndex = link.items?.length
                                        ? link.label === "Institucional"
                                            ? link.items.findIndex((item) => item.label === "Escuela")
                                            : 0
                                        : -1;

                                    const highlightItem =
                                        highlightIndex !== undefined && highlightIndex >= 0
                                            ? link.items?.[highlightIndex]
                                            : undefined;

                                    const secondaryItems =
                                        link.items?.filter(
                                            (_, itemIndex) => itemIndex !== highlightIndex,
                                        ) ?? [];

                                    const panelWidthClass = "w-[720px] max-w-[90vw]";
                                    const contentAlignmentClasses =
                                        "md:left-1/2 md:-translate-x-1/2 md:transform";
                                    const triggerClasses = cn(
                                        navigationMenuTriggerStyle(),
                                        "cursor-pointer bg-transparent text-foreground hover:bg-[#fef4d8] focus:bg-[#fef4d8] data-[state=open]:bg-[#fef4d8] [&>svg]:hidden",
                                    );
                                    const standaloneLinkClasses = cn(
                                        navigationMenuTriggerStyle(),
                                        "cursor-pointer bg-transparent text-foreground hover:bg-[#fef4d8] focus:bg-[#fef4d8]",
                                    );

                                    const secondarySplitIndex =
                                        link.type === "description"
                                            ? Math.ceil(secondaryItems.length / 2)
                                            : 0;

                                    const secondaryFirstColumn =
                                        link.type === "description"
                                            ? secondaryItems.slice(0, secondarySplitIndex)
                                            : secondaryItems;

                                    const secondarySecondColumn =
                                        link.type === "description"
                                            ? secondaryItems.slice(secondarySplitIndex)
                                            : [];

                                    return (
                                        <NavigationMenuItem key={index}>
                                            {link.submenu ? (
                                                <>
                                                    <NavigationMenuTrigger className={triggerClasses}>
                                                        {link.label}
                                                    </NavigationMenuTrigger>

                                                    <NavigationMenuContent
                                                        className={cn(
                                                            contentAlignmentClasses,
                                                            "md:bg-transparent md:p-0 md:shadow-none md:border-none",
                                                        )}
                                                    >
                                                        {link.type === "description" && highlightItem ? (
                                                            <div
                                                                className={cn(
                                                                    panelWidthClass,
                                                                    "rounded-2xl border border-border/50 bg-background/95 shadow-lg",
                                                                )}
                                                            >
                                                                <div className="grid gap-6 p-6 lg:grid-cols-[260px_1fr]">
                                                                    <NavigationMenuLink asChild>
                                                                        <a
                                                                            href={highlightItem.href ?? "#"}
                                                                            className="flex h-full select-none flex-col justify-between rounded-xl border border-border/40 bg-[#fef4d8] p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                                                        >
                                                                            <div>
                                                                                <Logo className="mb-4 h-8 w-8 text-primary" />
                                                                                <div className="text-lg font-semibold leading-tight">
                                                                                    {highlightItem.label}
                                                                                </div>
                                                                                {highlightItem.description && (
                                                                                    <p className="mt-3 text-sm leading-snug text-muted-foreground">
                                                                                        {highlightItem.description}
                                                                                    </p>
                                                                                )}
                                                                            </div>
                                                                        </a>
                                                                    </NavigationMenuLink>

                                                                    <div className="flex flex-col gap-6">
                                                                        {secondaryFirstColumn.length > 0 && (
                                                                            <div
                                                                                className={cn(
                                                                                    "grid gap-3",
                                                                                    secondarySecondColumn.length > 0
                                                                                        ? "md:grid-cols-2"
                                                                                        : "md:grid-cols-1",
                                                                                )}
                                                                            >
                                                                                {secondaryFirstColumn.map((item) => (
                                                                                    <ListItem
                                                                                        key={item.href ?? item.label}
                                                                                        title={item.label}
                                                                                        href={item.href}
                                                                                        type={link.type}
                                                                                    >
                                                                                        {item.description}
                                                                                    </ListItem>
                                                                                ))}
                                                                            </div>
                                                                        )}

                                                                        {secondarySecondColumn.length > 0 && (
                                                                            <div className="grid gap-3 border-t border-border/60 pt-6 md:grid-cols-2">
                                                                                {secondarySecondColumn.map((item) => (
                                                                                    <ListItem
                                                                                        key={item.href ?? item.label}
                                                                                        title={item.label}
                                                                                        href={item.href}
                                                                                        type={link.type}
                                                                                    >
                                                                                        {item.description}
                                                                                    </ListItem>
                                                                                ))}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ) : link.type === "simple" ? (
                                                            <div
                                                                className={cn(
                                                                    panelWidthClass,
                                                                    "flex flex-col gap-5 rounded-2xl border border-border/50 bg-background/95 p-6 shadow-lg",
                                                                )}
                                                            >
                                                                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                                                                    {link.label}
                                                                </div>
                                                                <div className="grid gap-4 md:grid-cols-2">
                                                                    {link.items?.map((item) => (
                                                                        <ListItem
                                                                            key={item.href ?? item.label}
                                                                            title={item.label}
                                                                            href={item.href}
                                                                            type={link.type}
                                                                        >
                                                                            {item.description}
                                                                        </ListItem>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ) : link.type === "icon" ? (
                                                            <div
                                                                className={cn(
                                                                    panelWidthClass,
                                                                    "rounded-2xl border border-border/50 bg-background/95 p-6 shadow-lg",
                                                                )}
                                                            >
                                                                <div className="grid gap-4 md:grid-cols-2">
                                                                    {link.items?.map((item) => (
                                                                        <ListItem
                                                                            key={item.href ?? item.label}
                                                                            title={item.label}
                                                                            href={item.href}
                                                                            icon={item.icon}
                                                                            type={link.type}
                                                                        >
                                                                            {item.description}
                                                                        </ListItem>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div
                                                                className={cn(
                                                                    panelWidthClass,
                                                                    "rounded-2xl border border-border/50 bg-background/95 p-6 shadow-lg",
                                                                )}
                                                            >
                                                                <div className="grid gap-4 md:grid-cols-2">
                                                                    {link.items?.map((item) => (
                                                                        <ListItem
                                                                            key={item.href ?? item.label}
                                                                            title={item.label}
                                                                            href={item.href}
                                                                            type={link.type}
                                                                        >
                                                                            {item.description}
                                                                        </ListItem>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </NavigationMenuContent>
                                                </>
                                            ) : (
                                                <NavigationMenuLink
                                                    href={link.href}
                                                    className={standaloneLinkClasses}
                                                >
                                                    {link.label}
                                                </NavigationMenuLink>
                                            )}
                                        </NavigationMenuItem>
                                    );
                                })}
                            </NavigationMenuList>
                        </NavigationMenu>
                    )}
                </div>
            </header>
        );
    },
);

Navbar02.displayName = "Navbar02";

// ListItem component for navigation menu items

const ListItem = React.forwardRef<
    React.ElementRef<"a">,
    React.ComponentPropsWithoutRef<"a"> & {
        title: string;

        href?: string;

        icon?: string;

        type?: "description" | "simple" | "icon";

        children?: React.ReactNode;
    }
>(({ className, title, children, icon, type, ...props }, ref) => {
    const renderIconComponent = (iconName?: string) => {
        if (!iconName) return null;

        switch (iconName) {
            case "BookOpenIcon":
                return <BookOpenIcon className="h-6 w-6" />;

            case "LifeBuoyIcon":
                return <LifeBuoyIcon className="h-6 w-6" />;

            case "InfoIcon":
                return <InfoIcon className="h-6 w-6" />;

            default:
                return null;
        }
    };

    const baseClasses =
        "group block h-full select-none rounded-xl border border-transparent bg-background/95 p-4 leading-none transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/30 hover:bg-[#fef4d8] focus:bg-[#fef4d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 cursor-pointer";

    const variantClasses =
        type === "simple"
            ? "md:flex md:flex-col md:justify-between"
            : type === "icon"
                ? "bg-background"
                : "";

    return (
        <NavigationMenuLink asChild>
            <a
                ref={ref}
                className={cn(baseClasses, variantClasses, className)}
                {...props}
            >
                {type === "icon" && icon ? (
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#fef4d8] text-primary">
                            {renderIconComponent(icon)}
                        </div>

                        <div className="space-y-2">
                            <div className="text-base font-semibold leading-tight">
                                {title}
                            </div>

                            {children && (
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                    {children}
                                </p>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="text-base font-semibold leading-tight">{title}</div>

                        {children && (
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {children}
                            </p>
                        )}
                    </div>
                )}
            </a>
        </NavigationMenuLink>
    );
});

ListItem.displayName = "ListItem";

export { Logo, HamburgerIcon };
