import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Dock } from "./components/Dock";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar, type NavSectionId } from "./components/Navbar";
import { ShowcaseBand } from "./components/ShowcaseBand";
import { getCairoClock, type CairoClockSnapshot } from "./utils/cairoClock";

function readInitialTheme(): "dark" | "light" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(readInitialTheme);
  const [clock, setClock] = useState<CairoClockSnapshot>(() => getCairoClock());
  const [activeSection, setActiveSection] = useState<NavSectionId>("projects");

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      anchors: {
        offset: -72,
      },
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(getCairoClock());
    }, 15_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ids: NavSectionId[] = ["projects", "cv", "commits", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target.id as NavSectionId | undefined;
        if (top) setActiveSection(top);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function handleToggleTheme() {
    const root = document.documentElement;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      root.classList.add("theme-transitioning");
      window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 420);
    }

    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      root.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore storage errors in private contexts
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        const canvas = getComputedStyle(root)
          .getPropertyValue("--canvas")
          .trim();
        if (canvas) {
          meta.setAttribute("content", canvas);
        }
      }
      return next;
    });
  }

  return (
    <div className="page-fade-in relative min-h-screen text-[var(--ink)]">
      {/* Ambient background orbs */}
      <div
        aria-hidden="true"
        className="orb-periwinkle pointer-events-none fixed -top-48 -left-48 z-0 h-[640px] w-[640px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="orb-sky pointer-events-none fixed -right-40 -bottom-40 z-0 h-[520px] w-[520px] rounded-full"
      />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        clock={clock}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto max-w-[var(--container-max)] px-4 pb-24 sm:px-6 lg:px-8"
      >
        <HeroSection
          clock={clock}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
        <ShowcaseBand />
        <Footer />
      </main>

      <Dock />
    </div>
  );
}
