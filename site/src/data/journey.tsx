import type { TimelineEvent } from "@/components/motion/timeline";
import { LumoLogo } from "@/ui/LumoLogo";
import { media } from "@/ui/decor";

function Photo({ src, alt, position = "center" }: { src: string; alt: string; position?: string }) {
  return <img src={media(src)} alt={alt} draggable={false} loading="lazy" className="size-full object-cover" style={{ objectPosition: position }} />;
}

function Phones({ shots, tint }: { shots: { src: string; alt: string }[]; tint: string }) {
  return (
    <div className={`flex size-full items-end justify-center gap-2.5 px-4 pt-4 ${tint}`}>
      {shots.map((s) => (
        <div key={s.src} className="h-full w-[28%] overflow-hidden rounded-t-2xl border-[3px] border-b-0 border-night bg-white">
          <img src={media(s.src)} alt={s.alt} draggable={false} loading="lazy" className="w-full object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

const SURVEY = [
  { label: "Cost savings", pct: 83.6 },
  { label: "Environment", pct: 34.5 },
  { label: "Independence", pct: 34.5 },
];

function Survey() {
  return (
    <div className="flex size-full flex-col justify-center gap-2.5 bg-muted px-5">
      <p className="text-muted-foreground text-xs">Main reason to get solar panels</p>
      {SURVEY.map((s) => (
        <div key={s.label} className="flex items-center gap-2 text-xs">
          <span className="w-20 shrink-0 text-foreground/80">{s.label}</span>
          <span className="h-4 rounded-full bg-plum" style={{ width: `${s.pct * 0.7}%` }} />
          <span className="text-muted-foreground tabular-nums">{s.pct}%</span>
        </div>
      ))}
    </div>
  );
}

function Shipped() {
  return (
    <div className="relative flex size-full items-center justify-center gap-4 bg-gradient-to-br from-sun via-gold/70 to-lavender">
      <LumoLogo className="size-20 drop-shadow-lg" />
      <span className="font-semibold text-4xl text-night tracking-tight">Lumo</span>
    </div>
  );
}

function Tag({ children }: { children: string }) {
  return <span className="rounded-full bg-lilac px-2 py-0.5 text-plum text-xs">{children}</span>;
}

// Dates only order the cards; the visible label comes from STEP_LABELS.
export const JOURNEY: (TimelineEvent & { step: string })[] = [
  { id: "kickoff", step: "Iteration 1", date: "2025-01-20", title: "Kick-off and paper sketches", media: <Photo src="sketches.webp" alt="Paper sketches of app screens next to a tablet with a wireframe" />, meta: <Tag>Crazy 8s</Tag> },
  { id: "survey", step: "Iteration 1", date: "2025-02-03", title: "55 people answered our survey", media: <Survey />, meta: <Tag>Target group</Tag> },
  { id: "mvp", step: "Iteration 2", date: "2025-02-24", title: "The MVP", media: <Phones tint="bg-sun/50" shots={[{ src: "mvp-home.webp", alt: "MVP home screen" }, { src: "mvp-dark.webp", alt: "MVP dark theme" }, { src: "mvp-saved.webp", alt: "MVP saved addresses" }]} />, meta: <Tag>Savings and production</Tag> },
  { id: "expert", step: "Iteration 3", date: "2025-03-17", title: "Expert interview changes the flow", media: <Phones tint="bg-lilac" shots={[{ src: "power-usage.webp", alt: "Screen for entering monthly power usage" }]} />, meta: <Tag>Your own usage</Tag> },
  { id: "onboarding", step: "Iteration 3", date: "2025-04-01", title: "Onboarding and guerrilla tests", media: <Phones tint="bg-orange/20" shots={[{ src: "final-hello.webp", alt: "Onboarding screen saying hi" }, { src: "final-map.webp", alt: "Adding a roof from the map" }]} />, meta: <Tag>Daily standups</Tag> },
  { id: "usertest", step: "Iteration 4", date: "2025-04-22", title: "User test at Bane NOR", media: <Photo src="user-test.webp" alt="Figma designs of Lumo on a meeting room screen during a user test" />, meta: <Tag>Design change</Tag> },
  { id: "graphs", step: "Iteration 4", date: "2025-05-06", title: "Charts, polish and bug fixing", media: <Phones tint="bg-lavender/50" shots={[{ src: "final-stats.webp", alt: "Statistics screen" }, { src: "final-stats-2.webp", alt: "Savings and production charts" }]} />, meta: <Tag>One month to go</Tag> },
  { id: "shipped", step: "Done", date: "2025-05-26", title: "Lumo, finished", media: <Shipped />, meta: <Tag>IN2000, spring 2025</Tag> },
];

export const STEP_LABELS = new Map(JOURNEY.map((e) => [new Date(e.date).getTime(), e.step]));
