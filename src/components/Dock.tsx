export function Dock() {
  return (
    <aside
      aria-label="Quick actions"
      className="fixed bottom-5 left-1/2 z-40 w-max max-w-[calc(100vw-32px)] -translate-x-1/2"
    >
      <div
        className="glass-dock flex h-[52px] items-center gap-2 rounded-full border border-[var(--rim)] bg-[var(--glass-dock)] pr-1.5 pl-4 backdrop-blur-xl"
        style={{ boxShadow: "var(--highlight)" }}
      >
        <div className="flex items-center gap-2 pr-1 text-sm font-medium text-[var(--emerald-text)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--emerald)]"
            style={{ boxShadow: "var(--emerald-glow)" }}
          />
          <span className="hidden whitespace-nowrap sm:inline">Available for hire</span>
        </div>

        <a
          href="/CV_Mostafa_Raslan.pdf"
          target="_blank"
          rel="noopener"
          className="inline-flex h-10 min-h-[40px] items-center rounded-full border border-[var(--rim)] px-4 text-sm font-medium whitespace-nowrap text-[var(--ink)] transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] hover:bg-[var(--surface-3)] active:scale-[0.97]"
        >
          Open CV
        </a>

        <a
          href="mailto:mostafahissn313@gmail.com"
          className="inline-flex h-10 min-h-[40px] items-center rounded-full bg-[var(--ink)] px-4 text-sm font-medium whitespace-nowrap text-[var(--canvas)] transition-[background-color,transform] duration-150 ease-[var(--ease-ui)] hover:bg-[var(--dock-cta-hover)] active:scale-[0.97]"
        >
          Get in touch
        </a>
      </div>
    </aside>
  );
}
