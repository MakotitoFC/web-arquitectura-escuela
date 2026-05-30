"use client";

import Image from "next/image";
import Link from "next/link";

const LINK_BIENESTAR_PSI = "https://www.unitru.edu.pe/bienestar-universitario";
const LINK_SECRETARIA = "mailto:secretaria.arquitectura@unitru.edu.pe";

export default function BienestarTutoriaPage() {
  return (
    <main className="min-h-screen w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Bienestar y Tutoría
        </span>
      </div>

      <section className="relative flex h-64 w-full items-center justify-center overflow-hidden">
        <Image
          src="/arqui-banner.jpeg"
          alt="Banner Bienestar y Tutoría"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,13,13,0.74),rgba(13,13,13,0.2)_55%,transparent)]" />
        <div className="relative rounded-[1.25rem] border border-white/15 bg-black/30 px-8 py-4 backdrop-blur-sm">
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-white">
            Bienestar y Tutoría
          </h1>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-12 md:py-12">
        <header className="space-y-3">
          <h2 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">Acompañamiento estudiantil</h2>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
          <p className="max-w-3xl text-sm leading-7 text-foreground/72 md:text-base">
            La Escuela de Arquitectura siempre brindará apoyo a sus alumnos. Cuentas
            con el servicio de psicología de Bienestar Universitario y también
            puedes pedir consejería a los docentes en sus horarios de atención.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <article className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
            <div className="bg-[#2d4a3e] p-6 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8ebfa8]">Servicio</p>
              <h3 className="mt-3 text-2xl font-bold uppercase tracking-[0.04em] text-white">Psicología de Bienestar Universitario</h3>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm leading-7 text-foreground/72">
              Atención para soporte emocional, orientación y seguimiento del
              bienestar integral durante tu vida universitaria.
              </p>
              <a
                href={LINK_BIENESTAR_PSI}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-xl bg-[#0d0d0d] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d94e5a]"
              >
                Ir al servicio de psicología
              </a>
            </div>
          </article>

          <article className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_16px_36px_rgba(13,13,13,0.08)]">
            <div className="bg-[#0d0d0d] p-6 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2d785]">Apoyo</p>
              <h3 className="mt-3 text-2xl font-bold uppercase tracking-[0.04em] text-white">Consejería y orientación</h3>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm leading-7 text-foreground/72">
              Puedes revisar el panel de docentes para ubicar horarios de atención,
              o solicitar información en secretaría de escuela.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/docentes"
                  className="inline-flex rounded-xl bg-[#d94e5a] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Ir a docentes
                </Link>

                <a
                  href={LINK_SECRETARIA}
                  className="inline-flex rounded-xl bg-[#8ebfa8] px-4 py-2 text-sm font-semibold text-[#0d0d0d] transition hover:opacity-90"
                >
                  Contactar secretaría
                </a>
              </div>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
