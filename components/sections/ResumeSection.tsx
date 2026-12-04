import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education, experience } from "@/data/portfolio";

export function ResumeSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <SectionHeader
        id="experience-heading"
        title="Education and experience"
        description="Academic foundation in computer science alongside frontend engineering and backend study."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 font-mono text-xs font-medium text-ink-muted">
            Education
          </h3>
          <ol className="divide-y divide-border rounded-lg border border-border bg-surface">
            {education.map((item) => (
              <li key={`${item.date}-${item.title}`} className="p-5">
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {item.date}
                </p>
                <h4 className="mt-1 text-base font-semibold text-ink">{item.title}</h4>
                {item.institution ? (
                  <p className="mt-0.5 text-sm text-ink-muted">{item.institution}</p>
                ) : null}
                <p className="mt-2 text-sm leading-relaxed text-ink">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-4 font-mono text-xs font-medium text-ink-muted">
            Engineering and coursework timeline
          </h3>
          <ol className="divide-y divide-border rounded-lg border border-border bg-surface">
            {experience.map((item) => (
              <li key={`${item.date}-${item.title}`} className="p-5">
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {item.date}
                </p>
                <h4 className="mt-1 text-base font-semibold text-ink">{item.title}</h4>
                {item.institution ? (
                  <p className="mt-0.5 text-sm text-ink-muted">{item.institution}</p>
                ) : null}
                <p className="mt-2 text-sm leading-relaxed text-ink">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-8">
        <Link
          href="/resume"
          className="inline-flex min-h-[44px] items-center rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors duration-fast hover:bg-surface-2"
        >
          Open printable resume
        </Link>
      </div>
    </section>
  );
}
