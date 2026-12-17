import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;

export function Cloud({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 120 50" className={cn("pointer-events-none fill-white", className)} style={style} aria-hidden="true">
      <path d="M22 48h78a18 18 0 0 0 0-36 26 26 0 0 0-48-6 20 20 0 0 0-30 18A12 12 0 0 0 22 48Z" />
    </svg>
  );
}

export function Wave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={cn("block h-12 w-full sm:h-20", flip && "rotate-180", className)} aria-hidden="true">
      <path d="M0 40c120 26 240 36 360 24S600 14 720 14s240 32 360 40 240-6 360-30v56H0Z" fill="currentColor" />
    </svg>
  );
}

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="inline-block rounded-full bg-lilac px-3 py-1 font-medium text-plum text-xs tracking-wide uppercase">{eyebrow}</span>
      <h2 className="mt-4 text-balance font-semibold text-3xl tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-balance text-lg text-muted-foreground">{children}</p>}
    </Reveal>
  );
}
