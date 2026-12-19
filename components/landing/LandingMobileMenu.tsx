"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { StaggeredMenuToggle } from "@/components/StaggeredMenu";
import { SmartLink } from "./SmartLink";
import { WHATSAPP_URL } from "./constants";

const links = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Personalizado", href: WHATSAPP_URL },
];

export function LandingMobileMenu() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!open || !navRef.current) return;
    const items = navRef.current.querySelectorAll<HTMLElement>(".sm-panel-itemLabel");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(items, { clearProps: "all" });
      return;
    }
    gsap.fromTo(
      items,
      { yPercent: 140, rotate: 10 },
      { yPercent: 0, rotate: 0, duration: 0.8, ease: "power4.out", stagger: { each: 0.1, from: "start" }, clearProps: "transform" }
    );
    return () => {
      gsap.killTweensOf(items);
    };
  }, [open]);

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
        <StaggeredMenuToggle open={open} />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        showOverlay={false}
        className="mobile-nav-drawer inset-x-0 left-0 right-0 top-[72px] bottom-0 z-40 flex h-[calc(100dvh-72px)] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 bg-black p-6 text-white shadow-none ring-0 data-open:animate-none data-closed:animate-none md:hidden"
      >
        <nav ref={navRef} className="flex flex-col" aria-label="Navegación principal">
          {links.map(({ label, href }) => (
            <SmartLink
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-[4.75rem] items-center justify-between border-b border-white/10 px-0 text-base font-medium text-white transition-colors hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">{label}</span>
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
