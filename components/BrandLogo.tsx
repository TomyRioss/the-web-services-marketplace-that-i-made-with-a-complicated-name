import Image from "next/image";

import { cn } from "@/lib/utils";

export function BrandLogo({
  className = "",
  size = "default",
}: {
  className?: string;
  size?: "default" | "large";
  /** Sin efecto: el logo es verde lima en todos los fondos. */
  inverse?: boolean;
  /** Sin efecto: el logo es verde lima en todos los fondos. */
  onPrimaryPanel?: boolean;
}) {
  return (
    <span
      role="img"
      aria-label="TTM Agencia"
      className={cn(
        "inline-flex shrink-0 items-center gap-2",
        size === "large" ? "h-10" : "h-8",
        className,
      )}
    >
      <Image
        src="/images/ttm-logo.png"
        alt=""
        width={1200}
        height={509}
        priority
        draggable={false}
        className="block h-full w-auto"
      />
      <span
        aria-hidden="true"
        className="[.h-6_&]:text-[0.55rem] [.h-9_&]:text-[0.9rem] [.h-10_&]:text-[1rem] font-[family-name:var(--font-michroma)] text-[0.8rem] font-normal uppercase leading-none tracking-[0.18em] text-white"
      >
        AGENCIA
      </span>
    </span>
  );
}
