"use client";

import Link from "next/link";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-16 sm:px-6"
    >
      <section
        aria-labelledby="error-heading"
        className="w-full rounded-lg border border-border bg-surface p-8 sm:p-10"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-error">
          Runtime error
        </p>
        <h1
          id="error-heading"
          className="mt-2 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          Something went wrong
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          An unexpected error occurred while rendering this route. You can retry
          loading the view or return to the home page.
        </p>

        {error.digest ? (
          <p className="mt-3 font-mono text-xs text-ink-muted">
            Digest: {error.digest}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-opacity duration-fast hover:opacity-90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-border-strong bg-surface-2 px-4 py-2 text-sm font-medium text-ink transition-colors duration-fast hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
