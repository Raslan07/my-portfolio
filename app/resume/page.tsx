import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { personalInfo, projects, resume, skills } from "@/data/portfolio";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Curriculum vitae for Mostafa Raslan (@Raslan07): Computer Science student and frontend engineer in Egypt building with React, Next.js, TypeScript, and C++.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <Navbar />
      <main
        id="main"
        className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 print:max-w-none print:px-0 print:py-0"
      >
        <article className="rounded-lg border border-border bg-surface p-6 sm:p-10 print:rounded-none print:border-0 print:bg-transparent print:p-0">
          <header className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between print:pb-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {personalInfo.name}
                </h1>
                <span className="font-mono text-sm text-ink-muted">
                  {personalInfo.handle}
                </span>
              </div>
              <p className="text-base font-medium text-accent sm:text-lg">
                {personalInfo.title}
              </p>

              <dl className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-ink-muted">
                <div className="flex items-baseline gap-1.5">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Location:
                  </dt>
                  <dd className="text-ink">{personalInfo.location}</dd>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Email:
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-ink underline decoration-border-strong underline-offset-4 transition-colors duration-fast hover:text-accent hover:decoration-accent"
                    >
                      {personalInfo.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    GitHub:
                  </dt>
                  <dd>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${personalInfo.name} on GitHub`}
                      className="text-ink underline decoration-border-strong underline-offset-4 transition-colors duration-fast hover:text-accent hover:decoration-accent"
                    >
                      github.com/Raslan07
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    LinkedIn:
                  </dt>
                  <dd>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${personalInfo.name} on LinkedIn`}
                      className="text-ink underline decoration-border-strong underline-offset-4 transition-colors duration-fast hover:text-accent hover:decoration-accent"
                    >
                      linkedin.com/in/mostafa-hussin-145414347
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="shrink-0 self-start">
              <PrintButton />
            </div>
          </header>

          <div className="mt-8 space-y-8 print:mt-5 print:space-y-5">
            <section aria-labelledby="resume-summary">
              <h2
                id="resume-summary"
                className="text-balance border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Summary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                {resume.summary}
              </p>
            </section>

            <section aria-labelledby="resume-education">
              <h2
                id="resume-education"
                className="text-balance border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Education
              </h2>
              <ul className="mt-4 space-y-4 print:mt-3 print:space-y-3">
                {resume.education.map((item) => (
                  <li
                    key={`${item.date}-${item.title}`}
                    className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6"
                  >
                    <span className="font-mono text-xs tabular-nums text-ink-muted sm:pt-0.5">
                      {item.date}
                    </span>
                    <div>
                      <h3 className="text-balance text-sm font-semibold text-ink sm:text-base">
                        {item.title}
                      </h3>
                      {item.institution ? (
                        <p className="text-sm font-medium text-accent">
                          {item.institution}
                        </p>
                      ) : null}
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-experience">
              <h2
                id="resume-experience"
                className="text-balance border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Experience &amp; Learning
              </h2>
              <ul className="mt-4 space-y-4 print:mt-3 print:space-y-3">
                {resume.experience.map((item) => (
                  <li
                    key={`${item.date}-${item.title}`}
                    className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6"
                  >
                    <span className="font-mono text-xs tabular-nums text-ink-muted sm:pt-0.5">
                      {item.date}
                    </span>
                    <div>
                      <h3 className="text-balance text-sm font-semibold text-ink sm:text-base">
                        {item.title}
                      </h3>
                      {item.institution ? (
                        <p className="text-sm font-medium text-accent">
                          {item.institution}
                        </p>
                      ) : null}
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-competencies">
              <h2
                id="resume-competencies"
                className="text-balance border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Technical Competencies
              </h2>
              <dl className="mt-4 divide-y divide-border rounded-md border border-border bg-surface-2/40 print:mt-3 print:bg-transparent">
                {skills.map((group) => (
                  <div
                    key={group.area}
                    className="grid gap-1.5 px-4 py-3 sm:grid-cols-[15rem_1fr] sm:gap-6 print:px-3 print:py-2"
                  >
                    <dt className="text-sm font-semibold text-ink">
                      {group.area}
                    </dt>
                    <dd className="space-y-1 text-sm text-ink-muted">
                      <p className="font-mono text-xs text-ink">
                        {group.items.join(", ")}
                      </p>
                      <p className="leading-relaxed">{group.context}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="resume-projects">
              <h2
                id="resume-projects"
                className="text-balance border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Featured Projects
              </h2>
              <ul className="mt-4 divide-y divide-border print:mt-3">
                {featuredProjects.map((project) => (
                  <li
                    key={project.slug}
                    className="py-3.5 first:pt-0 last:pb-0 print:py-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-balance text-sm font-semibold text-ink sm:text-base">
                          {project.name}
                        </h3>
                        <span className="font-mono text-xs text-ink-muted">
                          {project.stack.join(", ")}
                        </span>
                      </div>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} repository on GitHub`}
                        className="font-mono text-xs text-accent underline-offset-4 hover:underline"
                      >
                        GitHub repository
                      </a>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      {project.summary}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {project.mechanism} {project.outcome}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-languages">
              <h2
                id="resume-languages"
                className="text-balance border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Languages
              </h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2 print:mt-3">
                {resume.languages.map((language) => (
                  <div
                    key={language.name}
                    className="flex items-baseline justify-between rounded-md border border-border bg-surface-2/40 px-4 py-2.5 print:bg-transparent"
                  >
                    <dt className="text-sm font-semibold text-ink">
                      {language.name}
                    </dt>
                    <dd className="font-mono text-xs text-ink-muted">
                      {language.level}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
