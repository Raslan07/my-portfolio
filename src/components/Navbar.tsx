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
  { id: "projects", label: "PROJECTS", href: "#projects" },
  { id: "commits", label: "ACTIVITY", href: "#commits", className: "hidden sm:block" },
  { id: "cv", label: "CV", href: "#cv", className: "hidden min-[420px]:block" },
  { id: "contact", label: "CONTACT", href: "#contact" },
];

export function Navbar({ activeSection, clock, theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="fixed top-[max(0px,env(safe-area-inset-top))] right-0 left-0 z-40 border-b border-[var(--hairline)] bg-[var(--glass-nav)] backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-[var(--container-max)] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          aria-label="Mostafa Raslan, back to top"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 pr-2 transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:opacity-75"
        >
          <img
            src="/signature.png"
            alt="Mostafa Raslan"
            width={88}
            height={32}
            className="signature-img h-6 w-auto sm:h-7"
          />
        </a>

        <div className="flex items-center gap-1 sm:gap-4">
          <ul className="flex items-center gap-1 sm:gap-2" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className={item.className}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={[
                      "font-mono-tabular inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[11px] tracking-[0.08em] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] sm:px-2.5 sm:text-xs",
                      isActive
                        ? "text-[var(--ink-strong)] underline underline-offset-4"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-1 border-l border-[var(--hairline)] pl-2 sm:gap-2 sm:pl-4">
            <span
              className="font-mono-tabular hidden text-[11px] tracking-[0.06em] text-[var(--ink-muted)] lg:inline-flex"
              aria-label={`Cairo local time ${clock.formatted}`}
            >
              {clock.formatted}
            </span>

            <a
              href="/CV_Mostafa_Raslan.pdf"
              target="_blank"
              rel="noopener"
              className="font-mono-tabular hidden min-h-[44px] items-center px-2 text-xs tracking-[0.06em] text-[var(--ink)] transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:underline sm:inline-flex"
            >
              RESUME ↗
            </a>

            <a
              href="https://github.com/Raslan07"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
              className="hidden h-11 w-11 items-center justify-center text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:text-[var(--ink)] sm:inline-flex"
            >
              <GitHubIcon size={17} />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={theme === "light"}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--ink-muted)] transition-[color,transform] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:text-[var(--ink)] active:scale-95"
            >
              {theme === "light" ? (
                <Moon size={17} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun size={17} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
