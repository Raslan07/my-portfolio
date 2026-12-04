interface SectionHeaderProps {
  id?: string;
  title: string;
  description?: string;
  meta?: string;
}

export function SectionHeader({ id, title, description, meta }: SectionHeaderProps) {
  return (
    <div className="mb-8 border-b border-border pb-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2
          id={id}
          className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl [text-wrap:balance]"
        >
          {title}
        </h2>
        {meta ? (
          <span className="font-mono text-xs text-ink-muted tabular-nums">{meta}</span>
        ) : null}
      </div>
      {description ? (
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
