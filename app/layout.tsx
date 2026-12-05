import type { Metadata } from "next";
import { Geist, Geist_Mono, Michroma } from "next/font/google";
import { RoutePromoMarquee } from "@/components/RoutePromoMarquee";
import { WhatsAppSupport } from "@/components/WhatsAppSupport";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const michroma = Michroma({
  variable: "--font-michroma",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "TTM Agencia",
  description: "Encontrá y contratá servicios de programación con precios y plazos claros.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} ${michroma.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RoutePromoMarquee />
        {children}
        <WhatsAppSupport />
      </body>
    </html>
  );
}
