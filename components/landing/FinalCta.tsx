import Link from "next/link";
import { WHATSAPP_URL } from "./constants";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="px-4 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12">
      <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-accent-green/30 bg-gradient-to-b from-accent-green/10 via-card to-card px-6 py-12 text-center sm:mt-20 sm:px-12 sm:py-16">
        <h2
          id="final-cta-title"
          className="text-balance font-[family-name:var(--font-michroma)] text-xl leading-snug tracking-tight sm:text-3xl"
        >
          ¿Tenés un proyecto en mente?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
          Contanos qué necesitás y te respondemos con una propuesta realista en menos de 24 h.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex h-14 w-full max-w-sm items-center justify-center rounded-xl bg-accent-green px-8 font-[family-name:var(--font-michroma)] text-sm text-black transition-colors hover:bg-accent-green/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green sm:w-auto sm:text-base"
          >
            Comenzá sin costo
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-accent-green hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green sm:text-sm"
          >
            o escribinos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
