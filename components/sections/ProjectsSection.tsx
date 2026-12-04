import { SectionHeader } from "@/components/ui/SectionHeader";
import { personalInfo, projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <SectionHeader
        id="projects-heading"
        title="Selected projects"
        description="Public repositories across finite-automata systems, algorithm visualization, and frontend interfaces."
        meta={`${projects.length} repositories`}
      />

      <ol className="divide-y divide-border rounded-lg border border-border bg-surface">
        {projects.map((project, index) => {
          const rowIndex = String(index + 1).padStart(2, "0");
          return (
            <li key={project.slug} className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {rowIndex}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {project.name}
                  </h3>
                  <span className="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-ink-muted">
                    {project.status}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center rounded-md border border-border px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors duration-fast hover:border-border-strong hover:bg-surface-2"
                    >
                      Live site
                      <span className="sr-only"> for {project.name}</span>
                    </a>
                  ) : null}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center rounded-md border border-border bg-surface-2 px-3 py-1.5 font-mono text-xs font-medium text-accent transition-colors duration-fast hover:border-accent"
                  >
                    GitHub source
                    <span className="sr-only"> for {project.name}</span>
                  </a>
                </div>
              </div>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink">
                {project.summary}
              </p>

              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.name} stack`}>
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-xs text-ink-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <details className="mt-4 border-t border-border pt-3">
                <summary className="cursor-pointer select-none font-mono text-xs font-medium text-accent underline-offset-4 hover:underline">
                  Mechanism and outcome notes
                </summary>
                <dl className="mt-3 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-xs text-ink-muted">Mechanism</dt>
                    <dd className="mt-1 leading-relaxed text-ink">{project.mechanism}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-ink-muted">Outcome</dt>
                    <dd className="mt-1 leading-relaxed text-ink">{project.outcome}</dd>
                  </div>
                </dl>
              </details>
            </li>
          );
        })}
      </ol>

      <div className="mt-6">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center font-mono text-xs font-medium text-accent underline-offset-4 hover:underline"
        >
          Browse all 26+ repositories on GitHub
        </a>
      </div>
    </section>
  );
}
