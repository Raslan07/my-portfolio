export function Dock() {
  return (
    <aside
      aria-label="Quick actions"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-max max-w-[calc(100vw-32px)] -translate-x-1/2"
    >
      <div
        className="glass-dock flex h-12 items-center gap-2 rounded-[var(--r-pill)] border border-[var(--rim-strong)] bg-[var(--glass-dock)] pr-1.5 pl-4 backdrop-blur-md"
        style={{ boxShadow: "var(--highlight)" }}
      >
        <div className="font-mono-tabular flex items-center gap-2 pr-1 text-[11px] tracking-[0.06em] text-[var(--emerald-text)] uppercase">
          <span
            aria-hidden="true"
            className="ai-status-dot h-1.5 w-1.5 shrink-0 rounded-[var(--r-pill)] bg-[var(--emerald)]"
          />
          <span className="hidden whitespace-nowrap sm:inline">Available</span>
        </div>

        <a
          href="/CV_Mostafa_Raslan.pdf"
          target="_blank"
          rel="noopener"
          className="font-mono-tabular inline-flex h-9 min-h-[36px] items-center rounded-[var(--r-pill)] border border-[var(--rim)] px-3.5 text-xs tracking-[0.04em] whitespace-nowrap text-[var(--ink)] uppercase transition-[background-color,border-color,transform] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] hover:bg-[var(--surface-3)] active:scale-[0.97]"
        >
          Open CV
        </a>

        <a
          href="mailto:mostafahissn313@gmail.com"
          className="font-mono-tabular inline-flex h-9 min-h-[36px] items-center rounded-[var(--r-pill)] bg-[var(--accent-fill)] px-3.5 text-xs font-medium tracking-[0.04em] whitespace-nowrap text-[var(--on-accent)] uppercase transition-[background-color,transform] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:opacity-90 active:scale-[0.97]"
        >
          Get in touch
        </a>
      </div>
    </aside>
  );
}
