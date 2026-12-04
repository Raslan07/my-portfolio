import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

const SECTION_INDEX = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Competencies" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen">
        <HeroSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <nav
              aria-label="Sections"
              className="hidden border-l border-border pl-4 lg:sticky lg:top-24 lg:col-span-3 lg:mt-14 lg:block lg:self-start lg:py-1"
            >
              <p className="mb-3 font-mono text-xs font-medium text-ink-muted">
                Sections
              </p>
              <ul className="space-y-1.5">
                {SECTION_INDEX.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block rounded-sm py-1 text-sm text-ink-muted transition-colors duration-fast hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-9">
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ResumeSection />
              <ContactSection />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
