"use client";

import Image from "next/image";

// Universidades con convenio (simulando BD)
export const UNIVERSIDADES_CONVENIO = [
  {
    id: 1,
    nombre: "Universidad Nacional Autónoma de México",
    pais: "México",
    visible: true,
    link: "https://www.unam.mx",
    logoUrl: "/internacionalizacion/logos/unam.png"
  },
  {
    id: 2,
    nombre: "Pontificia Universidad Católica de Chile",
    pais: "Chile",
    visible: true,
    link: "https://www.uc.cl/",
    logoUrl: "/internacionalizacion/logos/uc.png"
  },
  {
    id: 3,
    nombre: "Universidade de São Paulo",
    pais: "Brasil",
    visible: false,
    link: "https://www5.usp.br/",
    logoUrl: "/internacionalizacion/logos/usp.png"
  }
];

export default function PageInternacionalizacion() {
  const universidadesVisibles = UNIVERSIDADES_CONVENIO.filter((u) => u.visible);

  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      {/* Banner */}
      <section className="relative w-full h-64 flex items-center justify-center">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Internacionalización"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <h1 className="relative text-3xl font-bold uppercase text-white bg-black/40 px-8 py-3 rounded-xl backdrop-blur">
          Internacionalización
        </h1>
      </section>

      {/* Contenido */}
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-12">
        {/* Título */}
        <header className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">• Universidades con Convenio</h2>
          <p className="text-gray-700 max-w-3xl leading-relaxed">
            La Escuela Profesional mantiene convenios de cooperación académica con diversas instituciones del extranjero.
            Aquí puedes revisar las universidades disponibles y acceder directamente a sus enlaces oficiales.
          </p>
        </header>

        {/* Lista de convenios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {universidadesVisibles.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-black/20 rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition block"
            >
              {/* Logo */}
              {item.logoUrl && (
                <div className="w-full h-20 relative mb-3">
                  <Image
                    src={item.logoUrl}
                    alt={item.nombre}
                    fill
                    className="object-contain"
                  />
                </div>
              )}

              <h3 className="text-lg font-semibold">{item.nombre}</h3>
              <p className="text-sm text-black/60">{item.pais}</p>
            </a>
          ))}
        </div>

        {/* Botones finales */}
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <a
            href="https://www.unitru.edu.pe/vri/internacionalizacion"
            target="_blank"
            className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-black/80 text-center"
          >
            Portal de Internacionalización UNT
          </a>

          <a
            href="mailto:internacionalizacion@unitru.edu.pe"
            className="bg-yellow-500 px-6 py-3 rounded-lg font-semibold text-center hover:bg-yellow-600"
          >
            Contactar para Consultas
          </a>
        </div>

        {/* Testimonios */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold mb-6">Testimonios</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-5 rounded-xl border border-black/20 shadow-sm">
              <p className="text-gray-700 text-sm leading-relaxed">
                “Gracias al programa de movilidad pude estudiar un semestre en México. Fue una experiencia transformadora tanto académica como personal.”
              </p>
              <p className="mt-3 font-semibold text-sm">— Estudiante UNT</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-black/20 shadow-sm">
              <p className="text-gray-700 text-sm leading-relaxed">
                “La experiencia internacional amplió mi visión profesional y me permitió aprender nuevas metodologías en mi área.”
              </p>
              <p className="mt-3 font-semibold text-sm">— Alumno de Intercambio</p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}