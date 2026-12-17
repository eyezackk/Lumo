import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[9/20] overflow-hidden rounded-[2.2rem] border-[7px] border-night bg-night shadow-[0_30px_60px_-20px_rgba(83,44,153,0.45)]",
        className,
      )}
    >
      <div className="absolute top-2 left-1/2 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-night/80" />
      <div className="size-full overflow-hidden rounded-[1.7rem] bg-background">{children}</div>
    </div>
  );
}

export function Screen({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} draggable={false} loading="lazy" className="size-full object-cover object-top" />;
}
