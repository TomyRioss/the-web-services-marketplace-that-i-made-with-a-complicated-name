import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { LandingFooter } from "./LandingFooter";
import { LandingMobileMenu } from "./LandingMobileMenu";
import { LandingNav } from "./LandingNav";

export function LandingShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="inicio" className="flex min-h-screen flex-col bg-background">
      <div aria-hidden="true" className="h-[72px] shrink-0 bg-black md:h-[84px] md:bg-secondary/40" />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="flex h-[72px] w-full items-center justify-between bg-secondary/40 px-3 md:hidden">
          <Link href="/#inicio" aria-label="TTM Agencia">
            <BrandLogo inverse size="large" />
          </Link>
          <LandingMobileMenu />
        </div>
        <div className="mx-auto hidden max-w-7xl px-4 pt-4 md:block">
          <LandingNav />
        </div>
      </header>
      {children}
      <LandingFooter />
    </div>
  );
}
