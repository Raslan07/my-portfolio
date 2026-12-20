import githubData from "../data/github.json";
import { HeatmapPanel } from "./HeatmapPanel";
import { CommitStreamPanel } from "./CommitStreamPanel";
import { ProjectsGrid } from "./ProjectsGrid";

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
  return (
    <section
      id="projects"
      aria-labelledby="showcase-heading"
      className="relative overflow-hidden rounded-3xl border border-[var(--rim)] bg-[var(--surface-1)] p-5 md:p-6 lg:p-10"
      style={{ boxShadow: "var(--highlight)" }}
    >
      {/* Clipped ambient band glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: "var(--band-glow-tl)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: "var(--band-glow-br)" }}
      />

      <div className="relative z-10">
        {/* Band Header */}
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2
              id="showcase-heading"
              className="text-[2rem] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--ink)]"
            >
              Work &amp; Activity
            </h2>
            <a
              href={`https://github.com/${githubData.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tabular inline-flex min-h-[44px] items-center text-xs text-[var(--accent-text)] hover:underline"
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

        <div className="flex flex-col gap-6">
          <HeatmapPanel
            weeks={githubData.weeks as Parameters<typeof HeatmapPanel>[0]["weeks"]}
            totalContributions={githubData.totalContributions}
          />
          <CommitStreamPanel commits={githubData.commits} />
        </div>

        <ProjectsGrid />
      </div>
    </section>
  );
}
