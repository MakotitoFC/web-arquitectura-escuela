import Image from "next/image";


const SECTIONS = [
    {
        title: "Que hacemos",
        bullet: [
            "Planificacion urbana y territorial",
            "Diseno arquitectonico integral",
            "Gestion de proyectos y obras",
            "Investigacion aplicada al patrimonio",
        ],
    },
    {
        title: "Enfoques formativos",
        bullet: [
            "Sostenibilidad y eficiencia energetica",
            "Innovacion tecnologica",
            "Inclusion social y diversidad cultural",
        ],
    },
];

export default function PresentacionEscuelaPage() {
    return (
        <main className="w-full bg-[#fef4d8] text-foreground">
            <section className="relative h-[26vh] min-h-[200px] w-full overflow-hidden">
                <Image
                    src="/arqui-banner.jpeg"
                    alt="Banner Facultad de Ingenieria"
                    className="h-full w-full object-cover"
                    width={500}
                    height={500}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
            </section>
            <section className="mx-auto w-full max-w-6xl px-6 py-24 md:px-12">
                <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16">
                    <article className="w-full max-w-3xl space-y-8 lg:max-w-[60ch]">
                        <header className="space-y-2">
                            <h1 className="text-3xl font-bold uppercase text-foreground">Presentacion de la escuela</h1>
                        </header>

                        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
                            <section>
                                <p className="text-justify">
                                    La escuela de Arquitectura y Urbanismo de la Universidad Nacional de Trujillo busca formar profesionales capaces de comprender las necesidades de los individuos, grupos sociales y comunidades. El plan de estudios aborda el diseño, la organización y la construcción del espacio interior y exterior, abarcando la planificación urbana, la edificación y el paisajismo, así como la conservación y valoración del patrimonio construido, la protección del medio natural y el uso racional de los recursos.
                                </p>
                            </section>

                            <section>
                                <p className="text-justify">
                                    Nuestra propuesta académica integra talleres, laboratorios y experiencias de campo que permiten al estudiante experimentar la disciplina desde una perspectiva crítica y comprometida con el entorno, fomentando la investigación y la innovación.
                                </p>
                            </section>
                        </div>
                    </article>

                    <aside className="hidden flex-1 lg:block" aria-hidden="true" />
                </div>
            </section>
        </main>
    );
}
