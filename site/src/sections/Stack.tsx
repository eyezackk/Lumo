import { motion } from "motion/react";
import { CloudSun, Database, Map, MapPinned, Plug, SunMedium, BarChart3 } from "lucide-react";
import { Reveal } from "@/ui/Reveal";
import { SectionHead, Wave, media } from "@/ui/decor";

const SOURCES = [
  { icon: CloudSun, name: "MET Frost", what: "Weather history" },
  { icon: SunMedium, name: "PVGIS", what: "Solar irradiance" },
  { icon: MapPinned, name: "Kartverket", what: "Address lookup" },
  { icon: BarChart3, name: "SSB", what: "Public statistics" },
  { icon: Plug, name: "Hva koster strømmen", what: "Power prices" },
  { icon: Map, name: "Mapbox", what: "Maps, 2D and 3D" },
  { icon: Database, name: "Room", what: "Saved homes, offline" },
];

const LIBS = ["Kotlin", "Jetpack Compose", "MVVM", "Dagger Hilt", "Ktor", "Coroutines", "Compose Charts", "Glide", "Navigation Compose"];

export function Stack() {
  return (
    <section className="pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Under the hood" title="Seven building blocks, one tidy MVVM app">
          Each API gets a data source and a repository, ViewModels combine them, and Compose screens just draw what they're given.
        </SectionHead>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {SOURCES.map(({ icon: Icon, name, what }, i) => (
            <Reveal key={name} delay={i * 0.05}>
              <motion.div whileHover={{ y: -6, scale: 1.03 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className="flex h-full flex-col items-center rounded-3xl bg-white p-5 text-center ring-1 ring-border">
                <span className="grid size-12 place-items-center rounded-2xl bg-sun/70 text-plum">
                  <Icon className="size-6" />
                </span>
                <span className="mt-3 font-medium text-sm">{name}</span>
                <span className="mt-1 text-muted-foreground text-xs">{what}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {LIBS.map((l) => (
            <span key={l} className="rounded-full bg-night px-3.5 py-1.5 text-sm text-white/90">{l}</span>
          ))}
        </Reveal>

        <Reveal className="mt-16">
          <figure className="mx-auto max-w-3xl rounded-[2rem] bg-white p-4 ring-1 ring-border sm:p-6">
            <img src={media("screens-overview.webp")} alt="Map of every screen in Lumo and how they connect" loading="lazy" className="w-full rounded-2xl" />
            <figcaption className="mt-3 text-center text-muted-foreground text-sm">Every screen and how they connect (the app itself is in Norwegian).</figcaption>
          </figure>
        </Reveal>
      </div>
      <Wave className="mt-16 text-white" />
    </section>
  );
}
