import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/ui/Reveal";
import { REPO_URL } from "@/ui/GitHubIcon";
import { SectionHead } from "@/ui/decor";

const CLONE = `git clone ${REPO_URL}.git`;

const STEPS = [
  { title: "Get the code", text: "Clone the repo, or download it as a zip from GitHub.", code: CLONE },
  { title: "Open it in Android Studio", text: "Click Open and pick the folder you cloned. Let Gradle sync finish." },
  { title: "Hit Run", text: "Pick an emulator or a phone with USB debugging on, then press the green Run button." },
];

function CopyLine({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="mt-3 flex items-center gap-2 rounded-2xl bg-night py-2 pr-2 pl-4 font-mono text-sm text-white/90">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap">{text}</code>
      <button type="button" onClick={copy} aria-label="Copy command" className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/10 transition-colors hover:bg-white/20">
        {copied ? <Check className="size-4 text-sun" /> : <Copy className="size-4" />}
      </button>
    </div>
  );
}

export function Run() {
  return (
    <section id="run" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHead eyebrow="Run it" title="Three steps to sunshine">
          You need Android Studio and an emulator or an Android phone. That's it.
        </SectionHead>
        <ol className="mt-12 space-y-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <li className="flex gap-5 rounded-[2rem] bg-background p-6 ring-1 ring-border">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gold font-semibold text-night">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.text}</p>
                  {s.code && <CopyLine text={s.code} />}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <p className="mt-8 text-center text-muted-foreground text-sm">The app asks for location (to find you on the map) and internet (for weather, sun and price data).</p>
        </Reveal>
      </div>
    </section>
  );
}
