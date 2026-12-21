import { useEffect, useRef, useState } from "react";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      data-visible={isVisible}
      className="scroll-reveal mt-24 flex flex-col items-start justify-between gap-4 border-t border-[var(--hairline)] pt-8 pb-6 md:flex-row md:items-center"
    >
      <div className="flex items-center gap-3">
        <img
          src="/signature.png"
          alt="Mostafa Raslan signature"
          width={99}
          height={36}
          className="signature-img h-8 w-auto"
        />
        <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
          © 2026
        </p>
      </div>

      <nav aria-label="Footer links" className="flex flex-wrap items-center gap-4">
        <a
          href="https://github.com/Raslan07"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center text-sm text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:text-[var(--ink)]"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/mostafa-hussin-145414347"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center text-sm text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:text-[var(--ink)]"
        >
          LinkedIn
        </a>
        <a
          href="mailto:mostafahissn313@gmail.com"
          className="inline-flex min-h-[44px] items-center text-sm text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:text-[var(--ink)]"
        >
          Email
        </a>
      </nav>

      <a
        href="#top"
        className="font-mono-tabular inline-flex min-h-[44px] items-center text-xs text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:text-[var(--accent-text)]"
      >
        Back to top ↑
      </a>
    </footer>
  );
}
