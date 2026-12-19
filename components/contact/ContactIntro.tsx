import { WHATSAPP_URL } from "@/components/landing/constants";

const POINTS = [
  "Respondemos en menos de 24 h",
  "Presupuesto sin compromiso",
  "Hablás con quien desarrolla",
];

export function ContactIntro() {
  return (
    <aside className="flex flex-col gap-6">
      <ul className="flex flex-col gap-3">
        {POINTS.map((point) => (
          <li
            key={point}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/90"
          >
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#C9E94F]" />
            {point}
          </li>
        ))}
      </ul>
      <p className="text-sm text-white/60">
        ¿Preferís hablar ya?{" "}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-[family-name:var(--font-michroma)] text-xs text-[#C9E94F] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9E94F]"
        >
          Escribinos por WhatsApp
        </a>
      </p>
    </aside>
  );
}
