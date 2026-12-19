"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useIsDesktop } from "./useIsDesktop";


const GRID_LINES =
  "bg-[linear-gradient(to_right,rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.09)_1px,transparent_1px)] bg-[size:44px_44px]";

const CELL = "absolute h-[44px] w-[44px] bg-[#C9E94F]/15 ring-1 ring-inset ring-[#C9E94F]/30";

function MobileGrid({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${GRID_LINES}`} />
      <div className={`${CELL} left-[44px] top-[88px]`} />
      <div className={`${CELL} left-[220px] top-[44px] bg-[#C9E94F]/10`} />
      <div className={`${CELL} left-[132px] top-[220px]`} />
      <div className={`${CELL} left-[264px] top-[308px] bg-[#C9E94F]/10`} />
    </div>
  );
}

function MobileAurora() {
  return (
    <div className="absolute inset-0">
      <div className="absolute -left-1/4 -top-1/4 h-[85%] w-[85%] rounded-full bg-[radial-gradient(closest-side,rgba(201,233,79,0.25),transparent)] blur-2xl" />
      <div className="absolute -right-1/3 top-[5%] h-[75%] w-[85%] rounded-full bg-[radial-gradient(closest-side,rgba(52,92,48,0.55),transparent)] blur-2xl" />
      <div className="absolute bottom-0 left-1/4 h-1/2 w-3/4 rounded-full bg-[radial-gradient(closest-side,rgba(201,233,79,0.18),transparent)] blur-2xl" />
      <div className="absolute left-0 top-1/3 h-1/2 w-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(120,125,115,0.22),transparent)] blur-2xl" />
    </div>
  );
}

function layered<P extends object>(loader: () => Promise<{ default: ComponentType<P> }>) {
  return dynamic(
    () =>
      loader().then(({ default: Real }) => {
        const Layer = (props: P) => (
          <div className="absolute inset-0 animate-in fade-in duration-1000 fill-mode-both">
            <Real {...props} />
          </div>
        );
        return Layer;
      }),
    { ssr: false },
  );
}

const Aurora = layered(() => import("@/components/ui/Aurora"));
const CursorGrid = layered(() => import("@/components/ui/CursorGrid"));
const ShapeGrid = layered(() => import("@/components/ShapeGrid"));

export function HeroAurora() {
  const isDesktop = useIsDesktop();
  return (
    <>
      <MobileAurora />
      {isDesktop && (
        <Aurora
          colorStops={["#C9E94F", "#91AD4D", "#D9E78B"]}
          amplitude={1.2}
          blend={0.5}
          brightness={0.72}
          height={0.38}
          layers={2}
          opacity={0.78}
          scale={0.52}
          speed={0.72}
        />
      )}
    </>
  );
}

export function HeroCursorGrid() {
  const isDesktop = useIsDesktop();
  return (
    <>
      <MobileGrid />
      {isDesktop && (
        <CursorGrid
          cellSize={68}
          color="#C9E94F"
          gridColor="#C9E94F"
          radius={180}
          maxOpacity={0.32}
          fillOpacity={0.018}
          gridOpacity={0.035}
          spotlight={0.58}
          edgeFade={0.4}
          clickPulse={false}
          intro={false}
          dpr={1}
        />
      )}
    </>
  );
}

export function ServicesShapeGrid() {
  const isDesktop = useIsDesktop();
  return (
    <>
      <MobileGrid />
      {isDesktop && (
        <ShapeGrid
          cellSize={48}
          lineWidth={1}
          direction="diagonal"
          speed={0.12}
          lineColor="rgba(255,255,255,0.12)"
          hoverColor="#C9E94F"
          fillOpacity={0.06}
          rainbow={false}
          trail={0.45}
          glow={0.18}
          twinkle={0}
          fade={0.15}
          clickCascade={false}
          intro={false}
          opacity={0.58}
          dpr={1}
        />
      )}
    </>
  );
}
