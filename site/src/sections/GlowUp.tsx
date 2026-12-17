import { BeforeAfterSlider } from "@/components/motion/before-after-slider";
import { Reveal } from "@/ui/Reveal";
import { SectionHead, media } from "@/ui/decor";

const PAIRS = [
  { before: "mvp-home.webp", after: "final-home.webp", caption: "Home, light theme" },
  { before: "mvp-dark.webp", after: "final-dark.webp", caption: "Home, dark theme" },
];

const CHANGES = [
  "Map search got its own tab, so home is all about your house",
  "Three plain buttons became a statistics page with real charts",
  "History made way for a profile with your own power usage",
  "New onboarding, multiple roof surfaces and a primary home",
];

export function GlowUp() {
  return (
    <section id="glow-up" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="The glow-up" title="From MVP to the finished app">
          Drag the handle. On the left is the MVP from our second iteration, on the right is what we shipped.
        </SectionHead>

        <div className="mt-14 flex flex-wrap items-start justify-center gap-10">
          {PAIRS.map((p, i) => (
            <Reveal key={p.caption} delay={i * 0.15} className="w-64 sm:w-72">
              <div className="rounded-[2.4rem] bg-night p-[7px] shadow-[0_30px_60px_-20px_rgba(83,44,153,0.45)]">
                <BeforeAfterSlider
                  className="aspect-[9/20] rounded-[1.9rem]"
                  defaultValue={50}
                  labels={{ before: "MVP", after: "Final", label: `Compare the MVP and final ${p.caption.toLowerCase()}` }}
                  before={<img src={media(p.before)} alt={`MVP ${p.caption.toLowerCase()}`} draggable={false} className="h-full w-full object-cover object-top" />}
                  after={<img src={media(p.after)} alt={`Final ${p.caption.toLowerCase()}`} draggable={false} className="h-full w-full object-cover object-top" />}
                />
              </div>
              <p className="mt-4 text-center text-muted-foreground text-sm">{p.caption}</p>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="w-full max-w-sm self-center">
            <div className="rounded-[2rem] bg-white p-7 ring-1 ring-border">
              <h3 className="font-semibold text-lg">What changed</h3>
              <ul className="mt-4 space-y-3">
                {CHANGES.map((c) => (
                  <li key={c} className="flex gap-3 text-muted-foreground">
                    <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-gold" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
