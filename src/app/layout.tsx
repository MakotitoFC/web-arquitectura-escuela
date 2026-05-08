import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { Bricolage_Grotesque } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
// import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import Image from "next/image";
import type { ReactNode } from "react";

import Footer from "@/components/footer";
import { Navbar02 } from "@/components/navbar";



const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arquitectura y Urbanismo UNT",
  description: "Facultad de Arquitectura y Urbanismo de la Universidad Nacional de Trujillo",
  icons: {
    icon: "/arqui-logo-sf.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning >
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        className={`${bricolage.variable} antialiased`}
      >
        {/* Header sticky con navegacion */}
        <header className="sticky top-0 z-50 w-full bg-white border-b border-accent shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
            <div className="flex items-center justify-between gap-4">
              {/* Logo Arquitectura */}
              <div className="flex items-center gap-2 md:gap-4 shrink-0">
                <Image
                  src="/arqui-logo.svg"
                  alt="Logo Facultad de Arquitectura y Urbanismo"
                  width={64}
                  height={64}
                  className="h-10 w-auto md:h-12"
                  priority
                />
                <div className="text-[10px] md:text-xs font-semibold uppercase leading-tight text-left hidden sm:block">
                  <span className="block">Facultad de Arquitectura</span>
                  <span className="block">y Urbanismo</span>
                </div>
              </div>

              {/* Logo UNT */}
              <div className="flex items-center gap-2 md:gap-4 shrink-0">
                <div className="text-[10px] md:text-xs font-semibold uppercase leading-tight text-right hidden sm:block">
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
          </div>
          
          {/* Navbar Container */}
          <div className="max-w-7xl mx-auto px-4 pb-2 md:pb-0">
            <Navbar02 />
          </div>
        </header>

        {/* Contenido de las paginas hijas */}
        <div className="">
          {children}
        </div>

        <Footer />
        <Toaster />
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}