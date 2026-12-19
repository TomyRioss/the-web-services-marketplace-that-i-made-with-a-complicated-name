import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { ContactIntro } from "@/components/contact/ContactIntro";
import { LandingShell } from "@/components/landing/LandingShell";
import { SERVICES } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contacto · TTM Agencia",
  description:
    "Contanos tu proyecto y recibí una propuesta realista, con precios y plazos claros.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { service } = await searchParams;
  const raw = Array.isArray(service) ? service[0] : service;
  const defaultService = SERVICES.some((s) => s.value === raw) ? raw : undefined;

  return (
    <LandingShell>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 md:py-20">
        <header className="mb-10 max-w-2xl md:mb-14">
          <h1 className="font-[family-name:var(--font-michroma)] text-3xl leading-tight text-white md:text-5xl">
            Contanos tu proyecto
          </h1>
          <p className="mt-4 text-base text-white/70 md:text-lg">
            Las preguntas nos ayudan a darte una propuesta realista, ajustada a lo que necesitás.
          </p>
        </header>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <ContactIntro />
          <ContactForm defaultService={defaultService} />
        </div>
      </main>
    </LandingShell>
  );
}
