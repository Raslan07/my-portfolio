import { Moon, Sun } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import type { CairoClockSnapshot } from "../utils/cairoClock";

export type NavSectionId = "projects" | "cv" | "commits" | "contact";

interface NavbarProps {
  activeSection: NavSectionId;
  clock: CairoClockSnapshot;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const NAV_ITEMS: ReadonlyArray<{
  id: NavSectionId;
  label: string;
  href: string;
  className?: string;
}> = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "cv", label: "CV", href: "#cv", className: "hidden min-[400px]:block" },
  { id: "commits", label: "Commits", href: "#commits", className: "hidden sm:block" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({ activeSection, clock, theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="fixed top-4 left-1/2 z-40 w-[min(1100px,calc(100vw-32px))] -translate-x-1/2">
      <nav
        aria-label="Primary"
        className="glass-nav flex h-14 items-center justify-between gap-1 rounded-full border border-[var(--rim)] bg-[var(--glass-nav)] px-3 backdrop-blur-xl sm:gap-2 sm:px-5"
        style={{ boxShadow: "var(--highlight)" }}
      >
        <a
          href="#top"
          aria-label="Mostafa Raslan, back to top"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-full px-1 transition-opacity duration-150 ease-[var(--ease-ui)] hover:opacity-85"
        >
          <img
            src="/signature.png"
            alt="Mostafa Raslan"
            width={88}
            height={32}
            className="signature-img h-7 w-auto sm:h-8"
          />
        </a>

        <ul className="flex items-center gap-0 sm:gap-1" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className={item.className}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "inline-flex min-h-[44px] items-center gap-1 rounded-full px-1.5 text-xs font-medium transition-colors duration-150 ease-[var(--ease-ui)] sm:gap-1.5 sm:px-3 sm:text-sm",
                    isActive
                      ? "text-[var(--accent-text)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]",
                  ].join(" ")}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                    />
                  ) : null}
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <span
            className="font-mono-tabular hidden text-xs text-[var(--ink-muted)] lg:inline-flex"
            aria-label={`Cairo local time ${clock.formatted}`}
          >
            {clock.formatted}
          </span>

          <a
            href="/CV_Mostafa_Raslan.pdf"
            target="_blank"
            rel="noopener"
            className="hidden min-h-[44px] items-center rounded-full px-2 text-sm font-medium text-[var(--ink)] underline underline-offset-4 transition-colors duration-150 ease-[var(--ease-ui)] hover:text-[var(--accent-text)] sm:inline-flex"
          >
            Resume
          </a>

          <a
            href="https://github.com/Raslan07"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in new tab)"
            className="hidden h-11 w-11 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors duration-150 ease-[var(--ease-ui)] hover:bg-[var(--surface-3)] hover:text-[var(--ink)] sm:inline-flex"
          >
            <GitHubIcon size={18} />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === "light"}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--ink-muted)] transition-[color,background-color,transform] duration-150 ease-[var(--ease-ui)] hover:bg-[var(--surface-3)] hover:text-[var(--ink)] active:scale-95"
          >
            {theme === "light" ? (
              <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
