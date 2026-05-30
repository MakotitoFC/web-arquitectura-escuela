import Image from "next/image";

const mission = "\"Formar integralmente profesionales y ciudadanos de excelencia, responsables, inclusivos, equitativos, con etica e integridad, criticidad, innovadores y emprendedores; creadores de valor publico, conocimiento cientifico, tecnologico, humanistico y artistico, para el desarrollo sostenible de la sociedad\".";

const vision = "\"Al 2030, la Facultad de Ingenieria de la Universidad Nacional de Trujillo se convertira en una de las lideres en excelencia academica y produccion cientifica con visibilidad e impacto en Latinoamerica y el mundo\".";

const contact = "Horario de atencion: 7:00am - 2:45pm de lunes a viernes.\n(044) 209020\ntdsgunt@unitru.edu.pe";

export default function FacultadPage() {
    return (
        <main className="w-full bg-[#f5f3ee] text-foreground">
            <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
                <span className="inline-flex rounded-[3px] border border-[#f2d785] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f2d785]">
                    Facultad
                </span>
            </div>

            <section className="relative h-[24vh] min-h-[220px] w-full overflow-hidden">
                <Image
                    src="/arqui-banner.jpeg"
                    alt="Banner Facultad de Ingenieria"
                    className="h-full w-full object-cover"
                    height={500}
                    width={500}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.72),rgba(13,13,13,0.18)_52%,transparent)]" />
            </section>

            <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
                <div className="mb-8 space-y-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
                        Institucional
                    </p>
                    <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
                        Facultad de Ingenieria
                    </h1>
                    <div className="h-0.5 w-10 bg-[#f2d785]" />
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                    <article className="space-y-6">
                        <section className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)] md:p-8">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
                                Mision
                            </p>
                            <p className="mt-4 text-justify text-[15px] leading-8 text-foreground/78">
                                {mission}
                            </p>
                        </section>

                        <section className="rounded-[1.5rem] border border-black/10 bg-[#f9f4e8] p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)] md:p-8">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8ebfa8]">
                                Vision
                            </p>
                            <p className="mt-4 text-justify text-[15px] leading-8 text-foreground/78">
                                {vision}
                            </p>
                        </section>
                    </article>

                    <aside className="space-y-6">
                        <section className="rounded-[1.5rem] border border-black/10 bg-[#0d0d0d] p-6 text-white shadow-[0_16px_36px_rgba(13,13,13,0.08)] md:p-8">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2d785]">
                                Autoridades
                            </p>
                            <p className="mt-4 text-sm leading-7 text-white/78">
                                En la actualidad se encuentra bajo responsabilidad de su decano, el Dr. Miguel Armando Benites Gutierrez.
                            </p>
                        </section>

                        <section className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)] md:p-8">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
                                Informacion de contacto
                            </p>
                            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-foreground/78">
                                {contact}
                            </p>
                        </section>
                    </aside>
                </div>
            </section>
        </main>
    );
}
