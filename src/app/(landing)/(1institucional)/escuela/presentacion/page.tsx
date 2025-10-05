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
            <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-24 md:px-10">

                <article className="space-y-6 text-base leading-relaxed text-foreground">
                    <h1 className="text-2xl font-semibold uppercase">Presentacion de la escuela</h1>
                    <p>
                        La escuela de Arquitectura y Urbanismo de la Universidad Nacional de Trujillo busca formar profesionales capaces de comprender las necesidades de los individuos, grupos sociales y comunidades. El plan de estudios aborda el diseno, la organizacion y la construccion del espacio interior y exterior, abarcando la planificacion urbana, la edificacion y el paisajismo, asi como la conservacion y valoracion del patrimonio construido, la proteccion del medio natural y el uso racional de los recursos.
                    </p>
                    <p>
                        Nuestra propuesta academica integra talleres, laboratorios y experiencias de campo que permiten al estudiante experimentar la disciplina desde una perspectiva critica y comprometida con el entorno, fomentando la investigacion y la innovacion.
                    </p>
                </article>
            </section>
        </main>
    );
}
