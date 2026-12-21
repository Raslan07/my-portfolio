import { useEffect, useRef, useState } from "react";
import githubData from "../data/github.json";
import { HeatmapPanel } from "./HeatmapPanel";
import { CommitStreamPanel } from "./CommitStreamPanel";
import { ProjectsGrid } from "./ProjectsGrid";
import { CvCard } from "./CvCard";

function formatUpdatedDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function ShowcaseBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="showcase-heading"
      className="space-y-20 py-12"
    >
      {/* Selected Projects Table (Olivier Larose Editorial Pattern) */}
      <div data-visible={isVisible} className="scroll-reveal">
        <ProjectsGrid />
      </div>

      {/* Engineering Activity & CV */}
      <div className="space-y-8">
        <div
          data-visible={isVisible}
          className="scroll-reveal scroll-reveal-delay-1 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4"
        >
          <div className="flex flex-wrap items-baseline gap-4">
            <h2
              className="text-2xl font-normal tracking-[-0.02em] text-[var(--ink-strong)] sm:text-3xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Engineering Activity
            </h2>
            <a
              href={`https://github.com/${githubData.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tabular inline-flex min-h-[44px] items-center text-xs tracking-[0.06em] text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-strong)]"
            >
              GITHUB / @{githubData.username}
            </a>
          </div>

          <div className="font-mono-tabular flex flex-wrap items-center gap-4 text-xs">
            <span className="text-[var(--emerald-text)]">
              {githubData.totalContributions.toLocaleString()} contributions
            </span>
            <span className="text-[var(--ink-muted)]">
              Updated {formatUpdatedDate(githubData.updatedAt)}
            </span>
          </div>
        </div>

        <div data-visible={isVisible} className="scroll-reveal scroll-reveal-delay-2">
          <HeatmapPanel
            weeks={githubData.weeks as Parameters<typeof HeatmapPanel>[0]["weeks"]}
            totalContributions={githubData.totalContributions}
          />
        </div>

        <div
          data-visible={isVisible}
          className="scroll-reveal scroll-reveal-delay-3 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-8">
            <CommitStreamPanel commits={githubData.commits} />
          </div>
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <CvCard />
          </div>
        </div>
      </div>
    </section>
  );
}
