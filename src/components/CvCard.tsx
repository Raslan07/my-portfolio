export function CvCard() {
  return (
    <a
      id="cv"
      href="/CV_Mostafa_Raslan.pdf"
      target="_blank"
      rel="noopener"
      className="glass-cv cv-card-motion group flex h-[176px] w-full max-w-[320px] flex-col justify-between rounded-[var(--r-card)] border border-[var(--rim)] bg-[var(--surface-2)] p-5 transition-[border-color,background-color,transform] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:-translate-y-0.5 hover:border-[var(--rim-strong)] hover:bg-[var(--surface-3)] active:scale-[0.99]"
      style={{ boxShadow: "var(--highlight)" }}
    >
      {/* CSS skeleton page thumbnail */}
      <div aria-hidden="true" className="flex flex-col gap-1.5">
        <div className="h-2 w-16 rounded-[var(--r-cell)] bg-[var(--rim-strong)]" />
        <div className="h-1.5 w-full rounded-[var(--r-cell)] bg-[var(--hairline)]" />
        <div className="h-1.5 w-4/5 rounded-[var(--r-cell)] bg-[var(--hairline)]" />
        <div className="mt-1 h-1.5 w-3/5 rounded-[var(--r-cell)] bg-[var(--hairline)]" />
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-mono-tabular truncate text-xs text-[var(--ink)]">
          CV_Mostafa_Raslan.pdf
        </span>
        <span className="text-xs font-medium text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] group-hover:text-[var(--accent-text)]">
          Click to open CV
          <span className="sr-only"> (opens PDF in new tab)</span>
        </span>
      </div>
    </a>
  );
}
