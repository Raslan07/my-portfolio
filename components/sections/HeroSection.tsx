import Image from "next/image";
import Link from "next/link";
import { RegexNfaPlayground } from "@/components/hero/RegexNfaPlayground";
import { personalInfo } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section id="hero" className="border-b border-border bg-bg">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <Image
            src="/signature.png"
            alt=""
            width={819}
            height={296}
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 160px, 210px"
            aria-hidden="true"
            className="mb-6 h-12 w-auto object-contain invert dark:invert-0 sm:h-14"
          />

          <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl [text-wrap:balance]">
            {personalInfo.name}
          </h1>

          <p className="mt-3 font-mono text-sm text-ink-muted">
            {personalInfo.title}, {personalInfo.education}, {personalInfo.location}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
            {personalInfo.bio[0]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity duration-fast hover:opacity-90"
            >
              View projects
            </a>
            <Link
              href="/resume"
              className="inline-flex min-h-[44px] items-center rounded-md border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-fast hover:bg-surface-2"
            >
              Read resume
            </Link>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-md px-3 py-2.5 font-mono text-xs text-ink-muted underline-offset-4 transition-colors duration-fast hover:text-ink hover:underline"
            >
              GitHub {personalInfo.handle}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <RegexNfaPlayground />
        </div>
      </div>
    </section>
  );
}
