import { Timeline } from "@/components/motion/timeline";
import { JOURNEY, STEP_LABELS } from "@/data/journey";
import { Reveal } from "@/ui/Reveal";
import { SectionHead } from "@/ui/decor";

const formatStep = (date: Date) => STEP_LABELS.get(date.getTime()) ?? "";

export function Journey() {
  return (
    <section id="journey" className="overflow-hidden bg-gradient-to-b from-background via-lilac/50 to-background py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="The journey" title="Four iterations, one semester">
          A team of six, Scrumban on a Trello board, GitHub Flow and a lot of retros. Drag the timeline or use your arrow keys.
        </SectionHead>
      </div>
      <Reveal className="mt-6">
        <Timeline events={JOURNEY} defaultValue="mvp" height={520} itemWidth={360} formatDate={formatStep} aria-label="How Lumo was built" />
      </Reveal>
    </section>
  );
}
