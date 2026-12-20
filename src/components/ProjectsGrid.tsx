import { BookOpen, Database, DollarSign, Terminal, type LucideIcon } from "lucide-react";

interface ProjectSpec {
  id: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  Icon: LucideIcon;
}

const PROJECTS: readonly ProjectSpec[] = [
  {
    id: "rag-from-scratch",
    title: "RAG from Scratch",
    description:
      "A Retrieval-Augmented Generation (RAG) application built from the ground up.",
    tags: ["TypeScript", "React", "Embeddings", "RAG"],
    repoUrl: "https://github.com/Raslan07/RAG-App",
    Icon: Database,
  },
  {
    id: "build-your-own-shell",
    title: "Build Your Own Shell",
    description: "A custom command-line shell built from scratch in C++.",
    tags: ["C++", "Systems", "Shell"],
    repoUrl: "https://github.com/Raslan07/codecrafters-shell-cpp",
    Icon: Terminal,
  },
  {
    id: "help-me-learn",
    title: "Help Me Learn",
    description:
      "An AI learning skill designed to help both ADHD and neurotypical students learn more effectively.",
    tags: ["Agent Skill", "Markdown", "Prompt Engineering"],
    repoUrl: "https://github.com/Raslan07/help-me-learn",
    Icon: BookOpen,
  },
  {
    id: "foreign-exchange-currency",
    title: "Foreign Exchange Currency",
    description: "Currency conversion and foreign exchange application.",
    tags: ["React", "TypeScript", "FX Rates"],
    repoUrl: "https://github.com/Raslan07/Foreign-exchange-currency-converter",
    Icon: DollarSign,
  },
];

export function ProjectsGrid() {
  return (
    <div id="projects-grid" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
      {PROJECTS.map(({ id, title, description, tags, repoUrl, Icon }) => (
        <article
          key={id}
          className="flex flex-col justify-between rounded-3xl border border-[var(--rim)] bg-[var(--surface-2)] p-6 transition-[background-color,border-color] duration-150 ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] hover:bg-[var(--surface-3)]"
          style={{ boxShadow: "var(--highlight)" }}
        >
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--rim)] bg-[var(--surface-3)] text-[var(--ink)]"
                style={{ boxShadow: "var(--highlight)" }}
              >
                <Icon size={20} strokeWidth={1.5} />
              </div>

              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} on GitHub (opens in new tab)`}
                className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-medium text-[var(--accent-text)] transition-colors duration-150 ease-[var(--ease-ui)] hover:underline"
              >
                GitHub ↗
              </a>
            </div>

            <h3 className="text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--ink)]">
              {title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-[1.5] text-[var(--ink-muted)]">
              {description}
            </p>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2" role="list" aria-label={`${title} technologies`}>
            {tags.map((tag) => (
              <li
                key={tag}
                className="font-mono-tabular rounded-full border border-[var(--hairline)] bg-[var(--surface-3)] px-2.5 py-1 text-[11px] leading-[1.2] tracking-[0.01em] text-[var(--ink-muted)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
