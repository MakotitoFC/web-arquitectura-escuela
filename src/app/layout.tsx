import type { Metadata } from "next";
import { Libre_Baskerville, Manrope } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SplashScreen } from "@/components/splash-screen";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Arquitectura y Urbanismo UNT",
  description: "Facultad de Arquitectura y Urbanismo de la Universidad Nacional de Trujillo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${manrope.variable} ${libreBaskerville.variable}`}>
      <body className="antialiased bg-background text-foreground font-sans">
        <SplashScreen />
        {children}
        <Toaster />
      </body>
    </html>
  );
}