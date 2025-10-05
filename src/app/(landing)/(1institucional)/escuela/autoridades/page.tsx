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
        <main className="w-full bg-background text-foreground">
            <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-[minmax(0,0.68fr)_minmax(0,0.32fr)] md:px-12 md:py-16">
                <article className="space-y-8">
                    <header className="space-y-4">
                        <h1 className="text-2xl font-semibold uppercase">Autoridades</h1>
                        <p className="text-base leading-relaxed text-muted-foreground">
                            Descripcion breve del equipo directivo y sus responsabilidades dentro de la escuela. Este espacio destaca la experiencia, trayectoria y compromiso de las autoridades para garantizar la calidad academica y la gestion institucional.
                        </p>
                    </header>

                    <div className="space-y-6">
                        {TEAM.map((member) => (
                            <div
                                key={member.role}
                                className="grid gap-3 rounded-md border border-border bg-card p-4 shadow-sm sm:grid-cols-[minmax(0,200px)_1fr]"
                            >
                                <div>
                                    <p className="text-sm font-semibold uppercase tracking-wide">{member.role}</p>
                                    <p className="mt-1 text-lg font-medium">{member.name}</p>
                                </div>
                                <ul className="text-sm text-muted-foreground">
                                    <li>
                                        <span className="font-semibold">Correo:</span> {member.email}
                                    </li>
                                    <li>
                                        <span className="font-semibold">Telefono:</span> {member.phone}
                                    </li>
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-md bg-muted/60 p-4 text-sm">
                        <p className="font-semibold">Revisar organigrama</p>
                        <p className="mt-1">
                            Consulta el organigrama actualizado para conocer la estructura completa de la escuela y sus unidades de apoyo.
                        </p>
                    </div>
                </article>

                <aside className="space-y-8 rounded-lg bg-muted/40 p-6 md:space-y-10">
                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Horario de oficina</h2>
                        <p className="mt-3 text-sm leading-relaxed">
                            Lunes a viernes de 8:00 a.m. a 1:00 p.m. y de 3:00 p.m. a 5:00 p.m.<br />
                            Campus Universitario, pabellon de Arquitectura.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Contacto</h2>
                        <ul className="space-y-2 text-sm">
                            <li>Correo: escuela.arquitectura@unitru.edu.pe</li>
                            <li>Telefono: +51 44 209020 anexo 123</li>
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Paginas relacionadas</h2>
                        <ul className="space-y-1 text-sm">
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
            </section>
        </main>
    );
}
