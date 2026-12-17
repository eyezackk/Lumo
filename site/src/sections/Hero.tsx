import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Sun, Zap, PiggyBank } from "lucide-react";
import { useRef } from "react";
import { LumoLogo } from "@/ui/LumoLogo";
import { Phone } from "@/ui/Phone";
import { Cloud, Wave, media } from "@/ui/decor";
import { GitHubIcon, REPO_URL } from "@/ui/GitHubIcon";

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 110, damping: 18, delay: 0.15 + i * 0.1 } }),
};

const BUBBLES = [
  { icon: PiggyBank, value: "kr 1,569", label: "saved a year", className: "-left-16 top-24", delay: 0 },
  { icon: Zap, value: "9,205 kWh", label: "a year", className: "-right-14 top-52", delay: 1.2 },
  { icon: Sun, value: "53.41 øre", label: "today's price", className: "-left-12 bottom-20", delay: 2.4 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 120]);
  const sunY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -80]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-gradient-to-b from-sun/50 via-background to-background pt-28">
      <Cloud className="absolute top-28 w-40 animate-drift opacity-90" />
      <Cloud className="absolute top-64 w-24 animate-drift opacity-70" style={{ animationDelay: "-25s", animationDuration: "80s" }} />
      <Cloud className="absolute top-12 w-32 animate-drift opacity-80" style={{ animationDelay: "-45s", animationDuration: "70s" }} />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center lg:text-left">
          <motion.div style={{ y: sunY }} initial={{ scale: 0.6, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 12 }} className="mx-auto inline-block lg:mx-0">
            <LumoLogo rays className="size-28" />
          </motion.div>
          <motion.h1 variants={rise} initial="hidden" animate="show" custom={0} className="mt-6 text-balance font-semibold text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            Let the sun <span className="relative whitespace-nowrap text-plum">do the maths<svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full text-gold" aria-hidden="true"><path d="M2 8c50-6 100-6 196 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg></span>
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="show" custom={1} className="mx-auto mt-6 max-w-lg text-balance text-lg text-muted-foreground lg:mx-0">
            Lumo is an Android app that shows how much power solar panels on your roof would make, and how much money you'd save. Pick your home, draw in your roof, and get real numbers from real weather and price data.
          </motion.p>
          <motion.div variants={rise} initial="hidden" animate="show" custom={2} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#run" className="rounded-full bg-plum px-6 py-3 font-medium text-white shadow-[0_12px_24px_-10px_rgba(83,44,153,0.7)] transition-transform hover:-translate-y-0.5">
              Try it yourself
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium shadow-sm ring-1 ring-border transition-transform hover:-translate-y-0.5">
              <GitHubIcon className="size-4" /> Source code
            </a>
          </motion.div>
          <motion.p variants={rise} initial="hidden" animate="show" custom={3} className="mt-6 text-muted-foreground text-sm">
            Built in Kotlin and Jetpack Compose for IN2000 Software Engineering at UiO, spring 2025.
          </motion.p>
        </div>

        <motion.div style={{ y: phoneY }} initial={{ opacity: 0, y: 60, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.3 }} className="relative mx-auto w-64 sm:w-72">
          <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-br from-gold/50 via-orange/30 to-lavender/60 blur-3xl" />
          <div className="animate-float">
            <Phone>
              <video src={media("demo.mp4")} poster={media("final-home.webp")} autoPlay muted loop playsInline aria-label="Screen recording of Lumo: onboarding, map search, adding a roof, statistics and dark theme" className="size-full object-cover" />
            </Phone>
          </div>
          {BUBBLES.map(({ icon: Icon, value, label, className, delay }) => (
            <motion.div key={label} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.9 + delay / 4 }} className={`absolute hidden sm:block ${className}`}>
              <div className="flex animate-float items-center gap-2 rounded-2xl bg-white/90 px-3 py-2 shadow-lg ring-1 ring-border backdrop-blur" style={{ animationDelay: `${delay}s` }}>
                <span className="grid size-8 place-items-center rounded-xl bg-sun text-plum"><Icon className="size-4" /></span>
                <span className="leading-tight">
                  <span className="block font-semibold text-sm">{value}</span>
                  <span className="block text-muted-foreground text-xs">{label}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <a href="#features" aria-label="Scroll to features" className="relative mx-auto mb-6 grid size-10 place-items-center rounded-full bg-white text-plum shadow ring-1 ring-border">
        <ArrowDown className="size-4 animate-bounce" />
      </a>
      <Wave className="text-white" />
    </section>
  );
}
