import { LumoLogo } from "@/ui/LumoLogo";
import { GitHubIcon, REPO_URL } from "@/ui/GitHubIcon";
import { Wave } from "@/ui/decor";

export function Footer() {
  return (
    <footer className="bg-white">
      <Wave className="text-night" />
      <div className="bg-night text-white/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 pt-6 pb-12 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <LumoLogo className="size-10" />
            <div>
              <p className="font-semibold text-white">Lumo</p>
              <p className="text-sm text-white/60">Made by a team of six for IN2000 at UiO, spring 2025.</p>
            </div>
          </div>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm transition-colors hover:bg-white/20">
            <GitHubIcon className="size-4" /> eyezackk/Lumo
          </a>
        </div>
      </div>
    </footer>
  );
}
