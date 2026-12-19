"use client";

import { BrandLogo } from "@/components/BrandLogo";
import CardNav, { type CardNavItem } from "@/components/CardNav";
import { SmartLink } from "./SmartLink";
import { WHATSAPP_URL } from "./constants";

const items: CardNavItem[] = [
  {
    label: "Portfolio",
    description: "Conocé proyectos realizados por el equipo.",
    links: [{ label: "Ver proyectos", href: "#portfolio" }],
  },
  {
    label: "Servicios",
    description: "Conocé las soluciones disponibles para tu proyecto.",
    links: [{ label: "Explorar servicios", href: "#servicios" }],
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
  return (
    <CardNav
      ariaLabel="Navegación principal"
      logo={<BrandLogo className="h-9" />}
      logoAlt="TTM Agencia"
      logoHref="#inicio"
      items={items}
      cta={{ label: "Hablá con nosotros", href: WHATSAPP_URL }}
      theme="dark"
      surface="glass"
      accentColor="#C9E94F"
      maxWidth={1200}
      cardHeight={168}
      linkComponent={SmartLink}
      className="hidden md:block"
    />
  );
}
