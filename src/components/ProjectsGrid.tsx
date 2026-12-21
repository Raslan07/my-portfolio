import { useState } from "react";

interface ProjectSpec {
  id: string;
  title: string;
  category: string;
  stackSummary: string;
  year: string;
  description: string;
  tags: string[];
  repoUrl: string;
}

const PROJECTS: readonly ProjectSpec[] = [
  {
    id: "rag-from-scratch",
    title: "RAG from Scratch",
    category: "AI / Full-Stack",
    stackSummary: "TypeScript, React, RAG",
    year: "2026",
    description:
      "A Retrieval-Augmented Generation (RAG) application built from the ground up with custom chunking, embeddings, and retrieval.",
    tags: ["TypeScript", "React", "Embeddings", "RAG"],
    repoUrl: "https://github.com/Raslan07/RAG-App",
  },
  {
    id: "build-your-own-shell",
    title: "Build Your Own Shell",
    category: "Systems",
    stackSummary: "C++, POSIX Shell",
    year: "2025",
    description:
      "A custom command-line shell built from scratch in C++ supporting parsing, built-ins, piping, and process execution.",
    tags: ["C++", "Systems", "Shell"],
    repoUrl: "https://github.com/Raslan07/codecrafters-shell-cpp",
  },
  {
    id: "help-me-learn",
    title: "Help Me Learn",
    category: "AI / Agent Skill",
    stackSummary: "Agent Skill, Prompting",
    year: "2026",
    description:
      "An AI learning skill designed to help both ADHD and neurotypical students learn more effectively through structured micro-lessons.",
    tags: ["Agent Skill", "Markdown", "Prompt Engineering"],
    repoUrl: "https://github.com/Raslan07/help-me-learn",
  },
  {
    id: "foreign-exchange-currency",
    title: "Foreign Exchange Currency",
    category: "Frontend",
    stackSummary: "React, TypeScript",
    year: "2025",
    description:
      "Currency conversion and foreign exchange application with real-time rate calculation and responsive interface.",
    tags: ["React", "TypeScript", "FX Rates"],
    repoUrl: "https://github.com/Raslan07/Foreign-exchange-currency-converter",
  },
  {
    id: "intelligence-designed-to-evolve",
    title: "Intelligence Designed To Evolve",
    category: "AI / Web",
    stackSummary: "React, TypeScript",
    year: "2026",
    description:
      "Web project hosted in the Intelligence-Designed-To-Evolve repository.",
    tags: ["AI", "Web", "GitHub"],
    repoUrl: "https://github.com/Raslan07/Intelligence-Designed-To-Evolve",
  },
  {
    id: "wild-osais",
    title: "Wild Osais",
    category: "Full-Stack",
    stackSummary: "React, Web App",
    year: "2025",
    description:
      "Hotel and cabin booking management web application in the Wild-Osais repository.",
    tags: ["React", "Web App", "GitHub"],
    repoUrl: "https://github.com/Raslan07/Wild-Osais",
  },
  {
    id: "front-end-mentor-designs",
    title: "Front-end Mentor Designs",
    category: "Frontend / UI",
    stackSummary: "HTML, CSS, JavaScript",
    year: "2025",
    description:
      "Collection of responsive Frontend Mentor UI challenges and layout implementations.",
    tags: ["UI", "Responsive", "Frontend"],
    repoUrl: "https://github.com/Raslan07/Front-end-Mentor-Designs",
  },
  {
    id: "typing-test",
    title: "Typing Test",
    category: "Frontend",
    stackSummary: "JavaScript, Web App",
    year: "2025",
    description:
      "Interactive typing speed and accuracy test application.",
    tags: ["Typing", "Interactive", "Web"],
    repoUrl: "https://github.com/Raslan07/Typing-Test",
  },
  {
    id: "rest-countries-api",
    title: "REST Countries API with Color Theme Switcher",
    category: "Frontend",
    stackSummary: "REST API, Dark/Light Mode",
    year: "2025",
    description:
      "Country explorer powered by the REST Countries API with search, region filtering, and dark/light theme switching.",
    tags: ["REST API", "Theme Switcher", "Frontend"],
    repoUrl: "https://github.com/Raslan07/REST-Countries-API-with-Color-Theme-Switcher",
  },
];

export function ProjectsGrid() {
  const [openId, setOpenId] = useState<string | null>(PROJECTS[0]?.id ?? null);

  return (
    <div id="projects-grid" className="mt-4">
      <div className="mb-4 flex items-baseline justify-between">
        <h2
          id="showcase-heading"
          className="text-2xl font-normal tracking-[-0.02em] text-[var(--ink-strong)] sm:text-3xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Selected projects
        </h2>
        <span className="font-mono-tabular text-xs tracking-[0.06em] text-[var(--ink-muted)] uppercase">
          {PROJECTS.length} Works
        </span>
      </div>

      {/* Column Headers */}
      <div
        aria-hidden="true"
        className="font-mono-tabular hidden grid-cols-12 gap-4 border-y border-[var(--hairline)] py-3 text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase md:grid"
      >
        <div className="col-span-4">PROJECT</div>
        <div className="col-span-3">CATEGORY</div>
        <div className="col-span-3">STACK</div>
        <div className="col-span-2 text-right">YEAR</div>
      </div>

      {/* Accordion Rows */}
      <ul className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]" role="list">
        {PROJECTS.map((project) => {
          const isOpen = openId === project.id;
          const panelId = `project-panel-${project.id}`;
          return (
            <li key={project.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : project.id)}
                className="group grid w-full cursor-pointer grid-cols-12 items-center gap-2 py-4 text-left transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:bg-[var(--surface-2)] sm:gap-4 sm:px-2"
              >
                <span className="col-span-8 text-base font-medium text-[var(--ink)] transition-transform duration-[var(--duration-ui)] ease-[var(--ease-ui)] group-hover:translate-x-1 md:col-span-4">
                  {project.title}
                </span>
                <span className="hidden text-sm text-[var(--ink-muted)] md:col-span-3 md:block">
                  {project.category}
                </span>
                <span className="hidden text-sm text-[var(--ink-muted)] md:col-span-3 md:block">
                  {project.stackSummary}
                </span>
                <span className="font-mono-tabular col-span-4 text-right text-xs text-[var(--ink-muted)] md:col-span-2">
                  {project.year} {isOpen ? "−" : "+"}
                </span>
              </button>

              <div
                id={panelId}
                data-open={isOpen}
                aria-hidden={!isOpen}
                className="accordion-content"
              >
                <div className="accordion-inner">
                  <div className="grid grid-cols-1 gap-4 bg-[var(--surface-2)] px-3 py-5 sm:px-4 md:grid-cols-12 md:items-center">
                    <p className="text-sm leading-[1.6] text-[var(--ink-muted)] md:col-span-7">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-5 md:justify-end">
                      <ul
                        className="flex flex-wrap gap-1.5"
                        role="list"
                        aria-label={`${project.title} technologies`}
                      >
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="font-mono-tabular border border-[var(--hairline)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        aria-label={`View ${project.title} on GitHub (opens in new tab)`}
                        className="font-mono-tabular inline-flex min-h-[44px] items-center text-xs tracking-[0.04em] text-[var(--ink-strong)] underline underline-offset-4 transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:opacity-75"
                      >
                        See repository ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
