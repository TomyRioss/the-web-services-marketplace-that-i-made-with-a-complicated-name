"use client";

import { BrandLogo } from "@/components/BrandLogo";
import dynamic from "next/dynamic";
import type { CardNavItem } from "@/components/CardNav";
import { useIsDesktop } from "./useIsDesktop";
import { SmartLink } from "./SmartLink";
import { WHATSAPP_URL } from "./constants";

function NavPlaceholder() {
  return (
    <div className="mx-auto hidden h-[60px] w-full max-w-[1200px] md:block">
      <div className="relative grid h-full grid-cols-[1fr_auto_1fr] items-center overflow-hidden rounded-[18px] bg-secondary/40 px-2 text-[14px] leading-[1.4] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8),0_6px_16px_-8px_rgba(0,0,0,0.5)] backdrop-blur-[20px] backdrop-saturate-[1.6]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_0_rgba(255,255,255,0.07)]"
        />
        <span
          aria-hidden="true"
          className="inline-flex h-11 items-center gap-[10px] justify-self-start rounded-[10px] pl-4 pr-[14px] font-medium text-[#f4f4f5]"
        >
          <span className="relative h-[12px] w-[18px]">
            <span className="absolute left-0 top-[2.25px] h-[1.5px] w-full rounded-[2px] bg-current" />
            <span className="absolute left-0 top-[8.25px] h-[1.5px] w-full rounded-[2px] bg-current" />
          </span>
          <span>Menu</span>
        </span>
        <span className="inline-flex h-9 items-center justify-self-center">
          <BrandLogo className="h-9" />
        </span>
        <span className="inline-flex h-11 items-center justify-center justify-self-end whitespace-nowrap rounded-[10px] bg-[#C9E94F] px-[22px] text-base font-semibold text-[#121016] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-6px_rgba(0,0,0,0.45)]">
          Hablá con nosotros
        </span>
      </div>
    </div>
  );
}

const CardNav = dynamic(() => import("@/components/CardNav"), {
  ssr: false,
  loading: () => <NavPlaceholder />,
});

const items: CardNavItem[] = [
  {
    label: "Portfolio",
    description: "Conocé proyectos realizados por el equipo.",
    links: [{ label: "Ver proyectos", href: "/#portfolio" }],
  },
  {
    label: "Servicios",
    description: "Conocé las soluciones disponibles para tu proyecto.",
    links: [{ label: "Explorar servicios", href: "/#servicios" }],
  },
  {
    label: "Personalizado",
    description: "Contanos sobre el proyecto que tenés en mente.",
    links: [{ label: "Pedir una propuesta", href: WHATSAPP_URL }],
  },
  {
    label: "Contacto",
    description: "Hablá directamente con el equipo.",
    links: [{ label: "Escribir por WhatsApp", href: WHATSAPP_URL }],
  },
];

export function LandingNav() {
  const isDesktop = useIsDesktop();
  if (!isDesktop) return <NavPlaceholder />;
  return (
    <CardNav
      ariaLabel="Navegación principal"
      logo={<BrandLogo className="h-9" />}
      logoAlt="TTM Agencia"
      logoHref="/#inicio"
      items={items}
      cta={{ label: "Hablá con nosotros", href: WHATSAPP_URL }}
      theme="dark"
      surface="glass"
      accentColor="#C9E94F"
      maxWidth={1200}
      cardHeight={168}
      linkComponent={SmartLink}
    />
  );
}
