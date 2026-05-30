import Image from "next/image";

export default function PresentacionEscuelaPage() {
    return (
        <main className="w-full bg-[#f5f3ee] text-foreground">
            <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
                <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
                    Escuela
                </span>
            </div>

            <section className="relative h-[24vh] min-h-[220px] w-full overflow-hidden">
                <Image
                    src="/arqui-banner.jpeg"
                    alt="Banner Facultad de Ingenieria"
                    className="h-full w-full object-cover"
                    width={500}
                    height={500}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.72),rgba(13,13,13,0.18)_52%,transparent)]" />
            </section>
            <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
                <article className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_18px_40px_rgba(13,13,13,0.08)]">
                    <div className="border-b border-black/10 bg-[#f9f4e8] px-6 py-6 md:px-8">
                        <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#d94e5a] text-white shadow-sm">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">EP</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
                                    Escuela Profesional
                                </p>
                                <h1 className="mt-1 text-3xl font-bold uppercase tracking-[0.04em] text-foreground">
                                    Presentacion de la escuela
                                </h1>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">
                        <div className="space-y-6 px-6 py-8 md:px-8 md:py-10">
                            <div className="space-y-6 text-[15px] leading-8 text-foreground/82">
                                <section className="rounded-[1.25rem] border border-black/10 bg-[#f5f3ee] p-5 md:p-6">
                                    <p className="text-justify">
                                        La escuela de Arquitectura y Urbanismo de la Universidad Nacional de Trujillo busca formar profesionales capaces de comprender las necesidades de los individuos, grupos sociales y comunidades. El plan de estudios aborda el diseño, la organización y la construcción del espacio interior y exterior, abarcando la planificación urbana, la edificación y el paisajismo, así como la conservación y valoración del patrimonio construido, la protección del medio natural y el uso racional de los recursos.
                                    </p>
                                </section>

                                <section className="rounded-[1.25rem] border border-black/10 bg-[#f9f4e8] p-5 md:p-6">
                                    <p className="text-justify">
                                        Nuestra propuesta académica integra talleres, laboratorios y experiencias de campo que permiten al estudiante experimentar la disciplina desde una perspectiva crítica y comprometida con el entorno, fomentando la investigación y la innovación.
                                    </p>
                                </section>
                            </div>
                        </div>

                        <aside className="border-t border-black/10 bg-[#0d0d0d] px-6 py-8 text-white lg:border-l lg:border-t-0 lg:px-8 lg:py-10">
                            <div className="space-y-4">
                                <div className="h-0.5 w-10 bg-[#f2d785]" />
                                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8ebfa8]">
                                    Escuela de Arquitectura
                                </p>
                                <p className="text-sm leading-7 text-white/78">
                                    La formacion se articula en torno al proyecto, la investigacion y la relacion con el territorio.
                                </p>
                            </div>
                        </aside>
                    </div>
                </article>
            </section>
        </main>
    );
}
