import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { LumoLogo } from "@/ui/LumoLogo";
import { GitHubIcon, REPO_URL } from "@/ui/GitHubIcon";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#glow-up", label: "Glow-up" },
  { href: "#journey", label: "Journey" },
  { href: "#run", label: "Run it" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 20 }}
      className="fixed inset-x-0 top-3 z-50 px-4"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500",
          scrolled ? "bg-white/80 shadow-[0_10px_30px_-12px_rgba(83,44,153,0.3)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <a href="#top" className="flex items-center gap-2 font-semibold text-lg">
          <LumoLogo className="size-8" />
          Lumo
        </a>
        <div className="flex items-center gap-1 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hidden rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-lilac hover:text-plum sm:block">
              {l.label}
            </a>
          ))}
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="ml-1 flex items-center gap-2 rounded-full bg-night px-3.5 py-1.5 font-medium text-white transition-transform hover:scale-105">
            <GitHubIcon className="size-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
