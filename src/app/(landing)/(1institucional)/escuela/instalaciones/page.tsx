const INSTALLATIONS = [
    {
        title: "Laboratorio de computo",
        intro:
            "Texto breve e introductorio de la instalacion. Describe el equipamiento disponible y las experiencias de aprendizaje que se desarrollan en este espacio.",
    },
    {
        title: "Taller de maquetas",
        intro:
            "Espacio destinado a la construccion de prototipos y modelos a escala. Los estudiantes experimentan con materiales y procesos constructivos.",
    },
    {
        title: "Centro de documentacion",
        intro:
            "Espacio que concentra bibliografia especializada, revistas, tesis y material audiovisual. Los estudiantes cuentan con estaciones de consulta y apoyo del personal bibliotecario.",
    },
];

const cards = [
    {
        title: "Titulo titulo",
        description:
            "Texto breve e introductorio de la noticia. Texto breve e introductorio de la noticia. Texto breve e introductorio de la noticia.",
    },
    {
        title: "Titulo titulo",
        description:
            "Texto breve e introductorio de la noticia. Texto breve e introductorio de la noticia. Texto breve e introductorio de la noticia.",
    },
    {
        title: "Titulo titulo",
        description:
            "Texto breve e introductorio de la noticia. Texto breve e introductorio de la noticia. Texto breve e introductorio de la noticia.",
    },
];

export default function InstalacionesEscuelaPage() {
    return (
        <main className="w-full bg-background text-foreground">
            <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12 md:px-12 md:py-16">
                <header className="space-y-3">
                    <h1 className="text-2xl font-semibold uppercase">Instalaciones</h1>
                    <p className="text-base leading-relaxed text-muted-foreground">
                        Conoce los espacios que apoyan la formacion integral de nuestros estudiantes. Cada ambiente esta disenado para promover el trabajo en equipo, la experimentacion y la investigacion aplicada.
                    </p>
                </header>

                <div className="space-y-12">
                    {INSTALLATIONS.map((item, index) => {
                        const reverse = index % 2 === 1;
                        const content = (
                            <div className="flex h-full flex-col justify-between gap-10 bg-[#d7ac63] p-8 text-foreground">
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-semibold capitalize">{item.title}</h2>
                                    <p className="text-sm leading-relaxed text-foreground/90">{item.intro}</p>
                                </div>
                                <div className="space-y-3">
                                    <p className="text-sm font-semibold uppercase">{cards[index].title}</p>
                                    <div className="rounded-md bg-[#fdf1d4] p-4 text-sm leading-relaxed text-foreground">
                                        {cards[index].description}
                                    </div>
                                </div>
                            </div>
                        );

                        const image = (
                            <div className="flex h-full min-h-[260px] items-center justify-center bg-[#5c5c5c] text-white md:min-h-[460px]">
                                IMAGEN
                            </div>
                        );

                        return (
                            <article
                                key={item.title}
                                className={`grid overflow-hidden rounded-xl border border-border bg-muted/30 ${reverse
                                    ? 'md:grid-cols-[minmax(0,0.65fr)_minmax(0,0.35fr)]'
                                    : 'md:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)]'
                                    }`}
                            >
                                {reverse ? (
                                    <>
                                        {image}
                                        {content}
                                    </>
                                ) : (
                                    <>
                                        {content}
                                        {image}
                                    </>
                                )}
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
