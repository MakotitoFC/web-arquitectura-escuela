"use client";

import { useState } from "react";
import { Copy, Check, Phone, MapPin, FileText, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const TRAMITES_FRECUENTES = [
  {
    titulo: "Constancia de Estudios",
    pasos: "1. Solicitar formato en Secretaría. 2. Cancelar derecho de trámite en el banco. 3. Presentar solicitud sellada en Secretaría con 3 días de anticipación."
  },
  {
    titulo: "Matrícula Extemporánea",
    pasos: "1. Redactar solicitud dirigida al Director de Escuela. 2. Adjuntar voucher de pago por derecho de matrícula extemporánea. 3. Esperar resolución y recabar matrícula."
  },
  {
    titulo: "Solicitud de Bachiller Automático",
    pasos: "1. Verificar haber aprobado todos los créditos del plan de estudios. 2. Solicitar en Secretaría la emisión del diploma. 3. Recabar el diploma después de 30 días hábiles."
  },
  {
    titulo: "Trámite de Título Profesional",
    pasos: "1. Solicitar en Secretaría la modalidad de titulación. 2. Presentar los requisitos según la modalidad elegida. 3. Seguir el cronograma establecido por la facultad."
  }
];

export default function TramitesPage() {
  const [copied, setCopied] = useState(false);
  const phoneNumber = "+51 987 654 321"; // Número de ejemplo
  const officeAddress = "Av. Juan Pablo II s/n, Ciudad Universitaria, Trujillo";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      toast.success("Número copiado al portapapeles");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Error al copiar el número");
    }
  };

  return (
    <main className="w-full bg-[#f5f3ee] text-foreground">
      <div className="border-b border-black/10 bg-[#0d0d0d] px-6 py-2 md:px-12">
        <span className="inline-flex rounded-[3px] border border-[#8ebfa8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8ebfa8]">
          Trámites
        </span>
      </div>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
        <header className="mb-8 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]">
            Estudios
          </p>
          <h1 className="text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
            Trámites y Atención
          </h1>
          <div className="h-0.5 w-10 bg-[#f2d785]" />
        </header>

        <div className="grid gap-10 md:grid-cols-12 md:gap-12 items-start">
          <div className="space-y-8 md:col-span-7">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold uppercase tracking-[0.04em] text-foreground">
                  Trámites Frecuentes
                </h2>
                <div className="h-px flex-1 bg-black/10" />
              </div>

              <div className="space-y-4">
                {TRAMITES_FRECUENTES.map((tramite, i) => (
                  <div
                    key={i}
                    className="rounded-[1.25rem] border border-black/10 bg-white p-6 shadow-[0_8px_24px_rgba(13,13,13,0.06)] space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f2d785]">
                        <ChevronRight className="h-4 w-4 text-[#0d0d0d]" />
                      </div>
                      <h3 className="text-base font-bold text-foreground">{tramite.titulo}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/65 pl-11">
                      {tramite.pasos}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[1.25rem] border border-[#d94e5a]/20 bg-white p-5 shadow-[0_8px_24px_rgba(13,13,13,0.06)]">
                <p className="text-sm leading-relaxed text-foreground/75">
                  Descarga el{" "}
                  <a
                    href="/documentos/FUT.pdf"
                    download
                    className="inline-flex items-center gap-1 font-bold text-[#d94e5a] underline underline-offset-4 decoration-2 decoration-[#d94e5a]/30 hover:decoration-[#d94e5a] transition-all"
                  >
                    <FileText className="h-4 w-4" />
                    FUT
                  </a>{" "}
                  (Formato Único de Trámite) necesario para iniciar tus solicitudes.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-6">
            <div className="rounded-[1.5rem] border border-black/10 bg-white p-8 shadow-[0_16px_36px_rgba(13,13,13,0.08)] space-y-6">
              <p className="text-[15px] leading-8 text-foreground/78">
                Para trámites más complejos o consultas especiales, acércate a la{" "}
                <strong>Secretaría de la Escuela de Arquitectura</strong>.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">Teléfono</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-semibold">{phoneNumber}</span>
                      <button 
                        onClick={copyToClipboard}
                        className="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-black/5"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "Copiado" : "Copiar"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">Oficina</p>
                    <p className="text-base font-semibold">{officeAddress}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
