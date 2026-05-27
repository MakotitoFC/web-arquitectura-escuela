"use client";

import Image from "next/image";
import Link from "next/link";

const LINK_BIENESTAR_PSI = "https://www.unitru.edu.pe/bienestar-universitario";
const LINK_SECRETARIA = "mailto:secretaria.arquitectura@unitru.edu.pe";

export default function BienestarTutoriaPage() {
  return (
    <main className="w-full bg-[#fef4d8] text-foreground min-h-screen">
      <section className="relative w-full h-64 flex items-center justify-center">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Bienestar y Tutoría"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/25" />
        <h1 className="relative text-3xl font-bold uppercase text-white bg-black/40 px-8 py-3 rounded-xl backdrop-blur">
          Bienestar y Tutoría
        </h1>
      </section>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-16 md:px-12">
        <header className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">• Acompañamiento estudiantil</h2>
          <p className="text-gray-700 max-w-3xl leading-relaxed">
            La Escuela de Arquitectura siempre brindará apoyo a sus alumnos. Cuentas
            con el servicio de psicología de Bienestar Universitario y también
            puedes pedir consejería a los docentes en sus horarios de atención.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white rounded-xl border border-black/20 p-6 shadow">
            <h3 className="font-bold text-lg mb-2">Psicología de Bienestar Universitario</h3>
            <p className="text-gray-700 text-sm mb-4">
              Atención para soporte emocional, orientación y seguimiento del
              bienestar integral durante tu vida universitaria.
            </p>
            <a
              href={LINK_BIENESTAR_PSI}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-4 py-2 rounded-lg font-semibold hover:bg-black/80 text-sm inline-block"
            >
              Ir al servicio de psicología
            </a>
          </article>

          <article className="bg-white rounded-xl border border-black/20 p-6 shadow">
            <h3 className="font-bold text-lg mb-2">Consejería y orientación</h3>
            <p className="text-gray-700 text-sm mb-4">
              Puedes revisar el panel de docentes para ubicar horarios de atención,
              o solicitar información en secretaría de escuela.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docentes"
                className="bg-yellow-400 hover:bg-yellow-500 transition px-4 py-2 rounded-lg font-semibold text-sm"
              >
                Ir a docentes
              </Link>

              <a
                href={LINK_SECRETARIA}
                className="bg-blue-500 hover:bg-blue-600 transition px-4 py-2 rounded-lg font-semibold text-sm text-white"
              >
                Contactar secretaría
              </a>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
