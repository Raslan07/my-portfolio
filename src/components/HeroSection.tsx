import { Cpu, FileText, Terminal } from "lucide-react";
import type { CairoClockSnapshot } from "../utils/cairoClock";
import { CvCard } from "./CvCard";
import { GitHubIcon } from "./GitHubIcon";

interface HeroSectionProps {
  clock: CairoClockSnapshot;
}

const SQUIRCLES = [
  { Icon: Cpu, transform: "translateY(8px) rotate(-4deg)" },
  { Icon: Terminal, transform: "translateY(0px) rotate(-1deg)" },
  { Icon: GitHubIcon, transform: "translateY(0px) rotate(2deg)" },
  { Icon: FileText, transform: "translateY(8px) rotate(4deg)" },
] as const;

export function HeroSection({ clock }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-32 pb-24 sm:pt-36"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-8">
          {/* 4 arcing icon squircles */}
          <div
            aria-hidden="true"
            className="hero-stagger hero-stagger-1 mb-8 flex items-center gap-3 sm:gap-4"
          >
            {SQUIRCLES.map(({ Icon, transform }, index) => (
              <div
                key={index}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--rim)] bg-[var(--surface-3)] text-[var(--ink)] sm:h-16 sm:w-16"
                style={{
                  transform,
                  boxShadow: "var(--highlight)",
                }}
              >
                <Icon size={24} strokeWidth={1.5} />
              </div>
            ))}
          </div>

          <h1
            id="hero-heading"
            className="hero-stagger hero-stagger-2 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--ink-strong)]"
          >
            Mostafa Raslan — AI &amp; Software{" "}
            <em className="font-accent-serif">Engineer.</em>
          </h1>

          <p className="hero-stagger hero-stagger-3 mt-6 max-w-[58ch] text-base leading-[1.6] text-[var(--ink-muted)]">
            I build React and TypeScript interfaces, RAG pipelines, and systems
            tools. Based in Alexandria, Egypt.
          </p>

          {/* 3-cell Metadata Bar */}
          <div
            className="hero-stagger hero-stagger-4 mt-8 inline-flex w-full flex-col divide-y divide-[var(--hairline)] rounded-2xl border border-[var(--rim)] bg-[var(--surface-1)] sm:w-auto sm:flex-row sm:divide-x sm:divide-y-0"
            style={{ boxShadow: "var(--highlight)" }}
          >
            <div className="flex min-h-[48px] items-center px-4 py-3 text-sm font-medium text-[var(--ink)]">
              Egypt
            </div>
            <div
              className="font-mono-tabular flex min-h-[48px] items-center px-4 py-3 text-xs text-[var(--ink-muted)]"
              aria-live="off"
            >
              {clock.formatted}
            </div>
            <div className="flex min-h-[48px] items-center gap-2.5 px-4 py-3 text-sm font-medium text-[var(--emerald-text)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--emerald)]"
                style={{ boxShadow: "var(--emerald-glow)" }}
              />
              <span>Available for hire</span>
            </div>
          </div>
        </div>

        <div className="flex justify-start lg:col-span-4 lg:justify-end">
          <CvCard />
        </div>
      </div>
    </section>
  );
}
