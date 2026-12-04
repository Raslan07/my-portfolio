import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main"
        className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-3xl items-center px-4 py-16 sm:px-6"
      >
        <section
          aria-labelledby="not-found-heading"
          className="w-full rounded-lg border border-border bg-surface p-8 sm:p-10"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            404
          </p>
          <h1
            id="not-found-heading"
            className="mt-2 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Page not found
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            The requested route does not exist or has moved. Return to the
            portfolio overview or open the printable resume.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-opacity duration-fast hover:opacity-90"
            >
              Back to home
            </Link>
            <Link
              href="/resume"
              className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-border-strong bg-surface-2 px-4 py-2 text-sm font-medium text-ink transition-colors duration-fast hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              View resume
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
