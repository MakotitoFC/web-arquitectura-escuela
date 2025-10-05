import Image from "next/image";

const mission = "\"Formar integralmente profesionales y ciudadanos de excelencia, responsables, inclusivos, equitativos, con etica e integridad, criticidad, innovadores y emprendedores; creadores de valor publico, conocimiento cientifico, tecnologico, humanistico y artistico, para el desarrollo sostenible de la sociedad\".";

const vision = "\"Al 2030, la Facultad de Ingenieria de la Universidad Nacional de Trujillo se convertira en una de las lideres en excelencia academica y produccion cientifica con visibilidad e impacto en Latinoamerica y el mundo\".";

const contact = "Horario de atencion: 7:00am - 2:45pm de lunes a viernes.\n(044) 209020\ntdsgunt@unitru.edu.pe";

export default function FacultadPage() {
    return (
        <div className="bg-[#fef4d8] w-full">
            <section className="relative h-[26vh] min-h-[200px] w-full overflow-hidden">
                <Image
                    src="/arqui-banner.jpeg"
                    alt="Banner Facultad de Ingenieria"
                    className="h-full w-full object-cover"
                    height={500}
                    width={500}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
            </section>

            <section className=" mx-auto w-full max-w-6xl px-6 py-24 md:px-12">
                <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16">
                    <article className="w-full max-w-3xl space-y-8 lg:max-w-[60ch]">
                        <header className="space-y-2">
                            <h1 className="text-3xl font-bold uppercase text-foreground">Facultad de Ingenieria</h1>
                        </header>

                        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
                            <section>
                                <h2 className="text-lg font-semibold text-foreground">Mision</h2>
                                <p className="mt-2 text-justify">
                                    {mission}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-foreground">Vision</h2>
                                <p className="mt-2 text-justify">
                                    {vision}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-foreground">Autoridades</h2>
                                <p className="mt-2">
                                    En la actualidad se encuentra bajo responsabilidad de su decano, el Dr.
                                    Miguel Armando Benites Gutierrez.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-foreground">Informacion de contacto</h2>
                                <p className="mt-2 whitespace-pre-line">
                                    {contact}
                                </p>
                            </section>
                        </div>
                    </article>

                    <aside className="hidden flex-1 lg:block" aria-hidden="true" />
                </div>
            </section>
        </div>
    );
}
