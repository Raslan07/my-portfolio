import Link from "next/link";

const FOOTER_LINKS = [
  { label: "GitHub", href: "https://github.com/Raslan07", external: true },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/mostafa-hussin-145414347",
    external: true,
  },
  { label: "Email", href: "mailto:raslanspeed007@gmail.com", external: false },
  { label: "Resume", href: "/resume", external: false },
] as const;

export function Footer() {
  return (
    <footer className="site-footer border-t border-border bg-bg print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-6">
        <p className="font-mono text-xs text-ink-muted">
          Mostafa Raslan, Computer Science Student &amp; Frontend Engineer, Egypt.
        </p>
        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-ink-muted underline-offset-4 transition-colors duration-fast hover:text-ink hover:underline"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="font-mono text-xs text-ink-muted underline-offset-4 transition-colors duration-fast hover:text-ink hover:underline"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </footer>
  );
}
