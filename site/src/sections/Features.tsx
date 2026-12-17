import { motion } from "motion/react";
import { Bookmark, Box, Layers, Moon, WifiOff, Accessibility } from "lucide-react";
import { Reveal } from "@/ui/Reveal";
import { Phone, Screen } from "@/ui/Phone";
import { SectionHead, Wave, media } from "@/ui/decor";

const BIG = [
  { art: "house.webp", tint: "bg-sun/60", title: "Find your home", text: "Search any address in Norway or tap it on the map, in 2D or 3D. Lumo pulls the address from Kartverket." },
  { art: "production.webp", tint: "bg-lilac", title: "See what your roof makes", text: "Add each roof surface with its area, angle and direction. Lumo estimates monthly and yearly kWh from PVGIS sun data and MET weather." },
  { art: "estimates.webp", tint: "bg-orange/25", title: "Count the kroner", text: "Production meets your local power price, so you see what you'd save this month, over the next year, and in total." },
  { art: "lightbulb.webp", tint: "bg-lavender/60", title: "Your usage, not an average", text: "Type in what you actually use, per month or per year, and the production vs. consumption chart is about your home." },
];

const SMALL = [
  { icon: Layers, label: "Several roof surfaces per home" },
  { icon: Bookmark, label: "Save homes, pick a primary one" },
  { icon: Box, label: "3D map view" },
  { icon: Moon, label: "Dark theme" },
  { icon: WifiOff, label: "Cached data, no crash offline" },
  { icon: Accessibility, label: "Built with WCAG in mind" },
];

const SHOTS = [
  { src: "final-search.webp", alt: "Map search screen" },
  { src: "final-stats.webp", alt: "Statistics screen with savings and production" },
  { src: "final-dark.webp", alt: "Home screen in dark theme" },
];

export function Features() {
  return (
    <section id="features" className="relative bg-white pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="What it does" title="Solar panels, minus the guesswork">
          We asked 55 people what they'd want from a solar app. 92.7% said cost savings, 83.6% said kWh estimates. So that's what Lumo does best.
        </SectionHead>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {BIG.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <motion.article whileHover={{ y: -6, rotate: i % 2 ? 0.6 : -0.6 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="flex h-full gap-5 rounded-[2rem] bg-background p-6 ring-1 ring-border">
                <div className={`grid size-24 shrink-0 place-items-center rounded-3xl ${f.tint}`}>
                  <img src={media(f.art)} alt="" className="size-20" loading="lazy" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground">{f.text}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2.5">
          {SMALL.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-plum text-sm">
              <Icon className="size-4" /> {label}
            </span>
          ))}
        </Reveal>

        <div className="mt-20 flex items-end justify-center gap-4 sm:gap-8">
          {SHOTS.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.12} className={i === 1 ? "w-40 sm:w-60" : "w-32 translate-y-6 sm:w-48"}>
              <motion.div whileHover={{ y: -10, rotate: i === 0 ? -3 : i === 2 ? 3 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
                <Phone>
                  <Screen src={media(s.src)} alt={s.alt} />
                </Phone>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave className="mt-16 text-background" />
    </section>
  );
}
