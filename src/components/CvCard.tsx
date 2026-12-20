export function CvCard() {
  return (
    <a
      id="cv"
      href="/CV_Mostafa_Raslan.pdf"
      target="_blank"
      rel="noopener"
      className="glass-cv cv-card-motion group hero-stagger hero-stagger-5 flex h-[150px] w-[220px] flex-col justify-between rounded-2xl border border-[var(--rim)] bg-[var(--glass-cv)] p-4 backdrop-blur-md transition-[border-color,transform] duration-150 ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] active:scale-[0.98]"
      style={{ boxShadow: "var(--highlight)" }}
    >
      {/* CSS skeleton page thumbnail */}
      <div aria-hidden="true" className="flex flex-col gap-1.5">
        <div className="h-2 w-16 rounded-[3px] bg-[var(--rim-strong)]" />
        <div className="h-1.5 w-full rounded-[3px] bg-[var(--hairline)]" />
        <div className="h-1.5 w-4/5 rounded-[3px] bg-[var(--hairline)]" />
        <div className="mt-1 h-1.5 w-3/5 rounded-[3px] bg-[var(--hairline)]" />
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-mono-tabular truncate text-xs text-[var(--ink)]">
          CV_Mostafa_Raslan.pdf
        </span>
        <span className="text-xs font-medium text-[var(--ink-muted)] transition-colors duration-150 ease-[var(--ease-ui)] group-hover:text-[var(--accent-text)]">
          Click to open CV
          <span className="sr-only"> (opens PDF in new tab)</span>
        </span>
      </div>
    </a>
  );
}
