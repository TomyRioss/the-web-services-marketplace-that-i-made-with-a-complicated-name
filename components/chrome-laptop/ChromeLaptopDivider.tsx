"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";
import { useIsDesktop } from "@/components/landing/useIsDesktop";

const ModelViewer = dynamic(() => import("@/components/ModelViewer"), { ssr: false });

function LaptopPoster({ hidden }: { hidden: boolean }) {
  return (
    <Image
      src="/images/laptop-liquid-chrome-cutout.png"
      alt=""
      width={926}
      height={668}
      sizes="(min-width: 768px) 600px, (min-width: 560px) 560px, 100vw"
      priority
      loading="eager"
      fetchPriority="high"
      className={`h-auto w-full object-contain transition-opacity duration-700 pointer-events-none md:absolute md:inset-0 md:h-full md:origin-center md:translate-y-5 md:scale-[0.75] ${hidden ? "opacity-0" : "opacity-100"}`}
    />
  );
}

export function ChromeLaptopDivider({ reserveCtaSpace = false }: { reserveCtaSpace?: boolean }) {
  const isDesktop = useIsDesktop();
  const [modelReady, setModelReady] = useState(false);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 flex w-full -translate-y-[8%] justify-center lg:pointer-events-auto lg:bottom-auto lg:top-1/2 lg:-mt-16 lg:-translate-y-1/2 ${reserveCtaSpace ? "bottom-[176px] md:bottom-[174px]" : "bottom-0"}`}
    >
      <div className="relative flex aspect-square w-[min(100vw,560px)] items-center justify-center lg:w-[600px]">
        {isDesktop && (
          <ModelViewer
            url="/models/laptop-liquid-chrome.glb"
            width="100%"
            height="100%"
            environment="studio"
            environmentIntensity={1.35}
            exposure={1.2}
            autoRotate
            autoRotateSpeed={0.18}
            autoRotateDelay={0}
            dragRotate
            turntable
            zoom={false}
            hoverTilt={0}
            float={0}
            shadow
            shadowOpacity={0.35}
            intro="none"
            startAngle={60}
            tilt={8}
            fit={1.05}
            className="h-full w-full"
            onModelLoaded={() => setModelReady(true)}
          />
        )}
        <LaptopPoster hidden={isDesktop && modelReady} />
      </div>
    </div>
  );
}
