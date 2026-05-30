const TEAM = [
    {
        role: "Director de Escuela",
        name: "Arq. Nombre Apellido",
        email: "director@unitru.edu.pe",
        phone: "+51 44 000000",
    },
    {
        role: "Coordinador Academico",
        name: "Arq. Nombre Dos",
        email: "coordinacion@unitru.edu.pe",
        phone: "+51 44 111111",
    },
];

const RESOURCES = [
    {
        label: "Secretaria de la escuela",
        href: "#",
    },
    {
        label: "Estructura curricular",
        href: "#",
    },
    {
        label: "Organigrama institucional",
        href: "#",
    },
];

export default function AutoridadesEscuelaPage() {
    return (
        <main className="w-full bg-[#f5f3ee] text-foreground">
            <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
                <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
                    Escuela
                </span>
            </div>

            <section className="mx-auto w-full max-w-7xl px-6 py-8 md:px-12 md:py-10">
                <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
                            Institucional
                        </p>
                        <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
                            Autoridades
                        </h1>
                        <div className="h-0.5 w-10 bg-[#f2d785]" />
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <article className="space-y-4">
                        {TEAM.map((member, index) => (
                            <div
                                key={member.role}
                                className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)]"
                            >
                                <div className="grid gap-0 md:grid-cols-[220px_1fr]">
                                    <div className={`flex items-center justify-center px-6 py-8 text-white ${index % 2 === 0 ? "bg-[#2d4a3e]" : "bg-[#3a4a2d]"}`}>
                                        <div className="space-y-2 text-center">
                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-bold">
                                                {member.name
                                                    .split(" ")
                                                    .slice(0, 2)
                                                    .map((part) => part[0])
                                                    .join("")}
                                            </div>
                                            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
                                                {member.role}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-3 px-6 py-6 md:px-8">
                                        <p className="text-lg font-semibold leading-tight text-foreground">
                                            {member.name}
                                        </p>
                                        <ul className="space-y-2 text-sm text-foreground/72">
                                            <li>{member.email}</li>
                                            <li>{member.phone}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </article>

                    <aside className="space-y-4">
                        <div className="rounded-[1.5rem] border border-black/10 bg-[#0d0d0d] p-6 text-white shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8ebfa8]">
                                Horario de oficina
                            </p>
                            <p className="mt-3 text-sm leading-7 text-white/78">
                                Lunes a viernes de 8:00 a.m. a 1:00 p.m. y de 3:00 p.m. a 5:00 p.m.<br />
                                Campus Universitario, pabellon de Arquitectura.
                            </p>
                        </div>

                        <div className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
                                Contacto
                            </p>
                            <ul className="mt-3 space-y-2 text-sm leading-7 text-foreground/72">
                                <li>Correo: escuela.arquitectura@unitru.edu.pe</li>
                                <li>Telefono: +51 44 209020 anexo 123</li>
                            </ul>
                        </div>

                        <div className="rounded-[1.5rem] border border-black/10 bg-[#f9f4e8] p-6 shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0d0d0d]">
                                Paginas relacionadas
                            </p>
                            <ul className="mt-3 space-y-2 text-sm text-foreground/72">
                                {RESOURCES.map((resource) => (
                                    <li key={resource.label}>
                                        <a href={resource.href} className="underline-offset-4 hover:underline">
                                            {resource.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}
