import { Cpu, FileText, Terminal } from "lucide-react";
import type { CairoClockSnapshot } from "../utils/cairoClock";
import { GitHubIcon } from "./GitHubIcon";

interface HeroSectionProps {
  clock: CairoClockSnapshot;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const DISCIPLINES = [
  { Icon: Cpu, label: "AI / RAG" },
  { Icon: Terminal, label: "Systems" },
  { Icon: GitHubIcon, label: "Open Source" },
  { Icon: FileText, label: "TypeScript" },
] as const;

function PixelThemeGlyph({ theme }: { theme: "dark" | "light" }) {
  if (theme === "light") {
    /* 16x16 pixel-art crescent moon */
    return (
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="h-7 w-7 sm:h-9 sm:w-9"
      >
        <rect x="7" y="2" width="3" height="1" />
        <rect x="5" y="3" width="2" height="1" />
        <rect x="4" y="4" width="2" height="1" />
        <rect x="3" y="5" width="2" height="2" />
        <rect x="2" y="7" width="2" height="3" />
        <rect x="3" y="10" width="2" height="2" />
        <rect x="4" y="12" width="3" height="1" />
        <rect x="6" y="13" width="5" height="1" />
        <rect x="11" y="12" width="2" height="1" />
        <rect x="12" y="10" width="2" height="2" />
        <rect x="9" y="11" width="3" height="1" />
        <rect x="7" y="10" width="2" height="1" />
        <rect x="6" y="8" width="1" height="2" />
        <rect x="6" y="5" width="1" height="3" />
        <rect x="7" y="3" width="2" height="2" />
      </svg>
    );
  }

  /* 16x16 pixel-art sun matching the editorial glyph */
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="h-7 w-7 sm:h-9 sm:w-9"
    >
      {/* Cardinal rays */}
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="13" width="2" height="2" />
      <rect x="1" y="7" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      {/* Diagonal rays */}
      <rect x="3" y="3" width="1" height="1" />
      <rect x="12" y="3" width="1" height="1" />
      <rect x="3" y="12" width="1" height="1" />
      <rect x="12" y="12" width="1" height="1" />
      {/* Sun ring */}
      <rect x="6" y="4" width="4" height="1" />
      <rect x="5" y="5" width="1" height="1" />
      <rect x="10" y="5" width="1" height="1" />
      <rect x="4" y="6" width="1" height="4" />
      <rect x="11" y="6" width="1" height="4" />
      <rect x="5" y="10" width="1" height="1" />
      <rect x="10" y="10" width="1" height="1" />
      <rect x="6" y="11" width="4" height="1" />
      {/* Center pixel */}
      <rect x="7" y="7" width="2" height="2" />
    </svg>
  );
}

export function HeroSection({ clock, theme, onToggleTheme }: HeroSectionProps) {
  const toggleLabel = theme === "light" ? "Switch to dark theme" : "Switch to light theme";

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-56px)] flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      {/* Top editorial spacer + flanking metadata on large screens */}
      <div className="my-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left margin metadata */}
        <div className="hero-stagger hero-stagger-1 font-mono-tabular hidden flex-col gap-1 text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase lg:col-span-2 lg:flex">
          <span>EDITION</span>
          <span className="text-[var(--ink)]">026</span>
          <span className="mt-3">ALEXANDRIA</span>
          <span className="text-[var(--ink)]">EG / 203</span>
        </div>

        {/* Center monumental editorial headline */}
        <div className="text-center lg:col-span-8">
          <h1
            id="hero-heading"
            className="hero-stagger hero-stagger-2 text-[clamp(2.5rem,6.5vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink-strong)] uppercase"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <span className="block">Mostafa Raslan</span>
            <span className="block">AI &amp; Software</span>
            <span className="inline-flex items-center justify-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={theme === "light"}
                aria-label={toggleLabel}
                title={toggleLabel}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center text-[var(--ink-strong)] transition-[transform,opacity] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:scale-110 hover:rotate-45 hover:opacity-80 active:scale-95"
              >
                <PixelThemeGlyph theme={theme} />
              </button>
              <em className="italic">Engineer</em>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={theme === "light"}
                aria-label={toggleLabel}
                title={toggleLabel}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center text-[var(--ink-strong)] transition-[transform,opacity] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:scale-110 hover:-rotate-45 hover:opacity-80 active:scale-95"
              >
                <PixelThemeGlyph theme={theme} />
              </button>
            </span>
            <span className="block">Based in Egypt</span>
            <span className="block">Folio © 2026</span>
          </h1>

          {/* 4 minimal discipline tags */}
          <div
            aria-hidden="true"
            className="hero-stagger hero-stagger-3 mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
          >
            {DISCIPLINES.map(({ Icon, label }) => (
              <span
                key={label}
                className="font-mono-tabular inline-flex items-center gap-2 border border-[var(--hairline)] px-3 py-1.5 text-[11px] tracking-[0.06em] text-[var(--ink-muted)] uppercase"
              >
                <Icon size={14} strokeWidth={1.5} />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Right margin metadata */}
        <div className="hero-stagger hero-stagger-1 font-mono-tabular hidden flex-col items-end gap-1 text-right text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase lg:col-span-2 lg:flex">
          <span>LOCAL TIME</span>
          <span className="text-[var(--ink)]">{clock.formatted}</span>
          <span className="mt-3 inline-flex items-center gap-2 text-[var(--emerald-text)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-[var(--emerald)]"
            />
            <span>AVAILABLE</span>
          </span>
        </div>
      </div>

      {/* Bottom editorial bio + quick links */}
      <div className="hero-stagger hero-stagger-4 mt-12 flex flex-col justify-between gap-6 border-t border-[var(--hairline)] pt-6 md:flex-row md:items-end">
        <p className="max-w-[54ch] text-sm leading-[1.6] text-[var(--ink-muted)] sm:text-base">
          I build React and TypeScript interfaces, RAG pipelines, and systems
          tools. Based in Alexandria, Egypt.
        </p>

        <div className="font-mono-tabular flex flex-wrap items-center gap-4 text-xs tracking-[0.06em] uppercase">
          <span className="inline-flex items-center gap-2 text-[var(--emerald-text)] lg:hidden">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-[var(--emerald)]"
            />
            <span>Available for hire</span>
          </span>
          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center text-[var(--ink)] underline underline-offset-4 transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:opacity-70"
          >
            Selected Projects ↓
          </a>
        </div>
      </div>
    </section>
  );
}
