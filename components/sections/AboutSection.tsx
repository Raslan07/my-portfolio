import { SectionHeader } from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <SectionHeader id="about-heading" title="About" />

      <div className="max-w-2xl space-y-4 text-base leading-relaxed text-ink">
        {personalInfo.bio.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <dl className="mt-8 grid grid-cols-1 divide-y divide-border rounded-lg border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {personalInfo.facts.map((fact) => (
          <div key={fact.label} className="p-4 sm:p-5">
            <dt className="font-mono text-xs text-ink-muted">{fact.label}</dt>
            <dd className="mt-1 text-lg font-semibold text-ink tabular-nums">
              {fact.value}
            </dd>
          </div>
        ))}
        <div className="p-4 sm:p-5">
          <dt className="font-mono text-xs text-ink-muted">Languages</dt>
          <dd className="mt-1 space-y-1 text-sm text-ink">
            {personalInfo.languages.map((lang) => (
              <div key={lang.name} className="flex items-baseline justify-between gap-2">
                <span className="font-medium">{lang.name}</span>
                <span className="font-mono text-xs text-ink-muted">{lang.level}</span>
              </div>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
