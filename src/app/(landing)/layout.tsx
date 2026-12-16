import Image from "next/image";
import type { ReactNode } from "react";

import Footer from "@/components/footer";
import { Navbar02 } from "@/components/navbar";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-[#f5f3ee]">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-3 md:justify-between md:py-4">
          <div className="flex shrink-0 items-center gap-3">
            <Image
              src="/arqui-logo-sf.webp"
              alt="Logo Escuela de Arquitectura y Urbanismo"
              width={64}
              height={64}
              className="h-10 w-auto md:h-12"
              priority
            />
            <div className="hidden text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-[#0d0d0d] sm:block">
              <span className="block">Escuela de Arquitectura</span>
              <span className="block">y Urbanismo</span>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <div className="hidden text-right text-[9px] font-bold uppercase leading-tight tracking-[0.1em] text-[#0d0d0d]/70 sm:block">
              <span className="block">Universidad Nacional</span>
              <span className="block">de Trujillo</span>
            </div>
            <Image
              src="/unt-logo.svg"
              alt="Logo Universidad Nacional de Trujillo"
              width={64}
              height={64}
              className="h-10 w-auto md:h-12"
              priority
            />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-2 md:pb-0">
          <Navbar02 />
        </div>
      </header>

      <div className="mx-auto min-h-screen max-w-[calc(100vw-1.5rem)] px-2 sm:max-w-[calc(100vw-2rem)] sm:px-3 lg:max-w-[calc(100vw-2.5rem)] lg:px-4">
        {children}
      </div>

      <Footer />
    </>
  );
}
