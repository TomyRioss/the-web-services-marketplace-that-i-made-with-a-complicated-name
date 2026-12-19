"use client";

import { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { SmartLink } from "./SmartLink";
import { WHATSAPP_URL } from "./constants";

const links = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Personalizado", href: WHATSAPP_URL },
];

export function LandingMobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen} modal={false}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="h-10 gap-3 rounded-none border-0 bg-transparent px-2 font-sans text-xs shadow-none hover:bg-transparent"
          />
        }
      >
        <span>Menú</span>
        <span className="relative size-5">
          <Menu aria-hidden="true" className={`absolute inset-0 size-5 transition-all duration-300 ${open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
          <X aria-hidden="true" className={`absolute inset-0 size-5 transition-all duration-300 ${open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`} />
        </span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        showOverlay={false}
        className="mobile-nav-drawer inset-x-0 left-0 right-0 top-[72px] bottom-0 z-40 flex h-[calc(100dvh-72px)] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 bg-black p-6 text-white shadow-none ring-0 data-open:animate-none data-closed:animate-none md:hidden"
      >
        <nav className="flex flex-col" aria-label="Navegación principal">
          {links.map(({ label, href }, i) => (
            <SmartLink
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${i * 80}ms` }}
              className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500 flex min-h-[4.75rem] items-center justify-between border-b border-white/10 px-0 text-base font-medium text-white transition-colors hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{label}</span>
              <ChevronRight aria-hidden="true" className="size-4 text-white/70" />
            </SmartLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-5">
          <Button
            render={<SmartLink href={WHATSAPP_URL} onClick={() => setOpen(false)} />}
            nativeButton={false}
            className="h-14 w-full justify-center text-base font-semibold"
          >
            Hablá con nosotros
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
