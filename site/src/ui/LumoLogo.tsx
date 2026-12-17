import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";

const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
const ORIGIN = { transformOrigin: "68px 60px", transformBox: "view-box" } as const;

function Ring({ r, fill, delay, still }: { r: number; fill: string; delay: number; still: boolean }) {
  return (
    <motion.circle
      cx={68}
      cy={60}
      r={r}
      fill={fill}
      style={ORIGIN}
      animate={still ? undefined : { scale: [1, 1.045, 1] }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function LumoLogo({ className, rays = false }: { className?: string; rays?: boolean }) {
  const still = useReducedMotion() ?? false;
  const clip = useId();

  return (
    <svg viewBox={rays ? "-12 -20 160 160" : "8 0 120 120"} className={cn("overflow-visible", className)} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d="M23,100L68.5,60L112.5,100C88.5,126 47,127 23,100Z" />
        </clipPath>
      </defs>
      {rays && (
        <g className={still ? undefined : "animate-spin-slow"} style={ORIGIN}>
          {RAYS.map((deg) => (
            <rect key={deg} x={66} y={-16} width={4} height={10} rx={2} fill="#FCC00D" opacity={0.7} transform={`rotate(${deg} 68 60)`} />
          ))}
        </g>
      )}
      <Ring r={60} fill="#FFDD77" delay={0.4} still={still} />
      <Ring r={45} fill="#FCC00D" delay={0.2} still={still} />
      <Ring r={25} fill="#FC9C0D" delay={0} still={still} />
      <g clipPath={`url(#${clip})`}>
        <circle cx={68} cy={60} r={62} fill="#EADDFF" />
        <circle cx={68} cy={60} r={45} fill="#CBB6FF" />
        <circle cx={68} cy={60} r={25} fill="#532C99" />
      </g>
    </svg>
  );
}
