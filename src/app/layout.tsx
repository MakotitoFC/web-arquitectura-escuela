import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { Bricolage_Grotesque } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
// import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import Image from "next/image";
import type { ReactNode } from "react";

import Footer from "@/components/footer";
import { Navbar02 } from "@/components/ui/shadcn-io/navbar-02";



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
        <div className="w-full border-accent top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4 flex-shrink-0">
                <Image
                  src="/arqui-logo.svg"
                  alt="Logo Facultad de Arquitectura y Urbanismo"
                  width={64}
                  height={64}
                  className="h-12 w-auto"
                  priority
                />
                <div className="text-xs font-semibold uppercase leading-tight text-left">
                  <span className="block">Facultad de Arquitectura</span>
                  <span className="block">y Urbanismo</span>
                </div>
              </div>
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-xs font-semibold uppercase leading-tight text-right">
                  <span className="block">Universidad Nacional</span>
                  <span className="block">de Trujillo</span>
                </div>
                <Image
                  src="/unt-logo.svg"
                  alt="Logo Universidad Nacional de Trujillo"
                  width={64}
                  height={64}
                  className="h-12 w-auto"
                  priority
                />
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 flex justify-center">
            <Navbar02 />
          </div>
        </div>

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