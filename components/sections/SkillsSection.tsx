import { SectionHeader } from "@/components/ui/SectionHeader";
import { skills } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <SectionHeader
        id="skills-heading"
        title="Technical competencies"
        description="Core languages, frameworks, and engineering practices grounded in coursework and shipped repositories."
      />

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="hidden border-b border-border bg-surface-2 px-5 py-2.5 font-mono text-xs font-medium text-ink-muted md:grid md:grid-cols-12 md:gap-4">
          <div className="md:col-span-3">Domain</div>
          <div className="md:col-span-4">Technologies</div>
          <div className="md:col-span-5">Applied context</div>
        </div>

        <ul className="divide-y divide-border">
          {skills.map((group) => (
            <li
              key={group.area}
              className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-start md:gap-4"
            >
              <div className="md:col-span-3">
                <h3 className="text-sm font-semibold text-ink">{group.area}</h3>
              </div>

              <div className="md:col-span-4">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted md:col-span-5">
                {group.context}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
