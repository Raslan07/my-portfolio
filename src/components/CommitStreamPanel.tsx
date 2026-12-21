import { useEffect, useRef, useState } from "react";
import { GitCommitHorizontal } from "lucide-react";
import type { CommitItem } from "../types/github";
import { formatRelativeTime } from "../utils/cairoClock";

interface CommitStreamPanelProps {
  commits: CommitItem[];
}

export function CommitStreamPanel({ commits }: CommitStreamPanelProps) {
  const [copiedSha, setCopiedSha] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopySha(sha: string) {
    try {
      await navigator.clipboard.writeText(sha);
      setCopiedSha(sha);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopiedSha(null), 1500);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }

  return (
    <div
      id="commits"
      className="rounded-[var(--r-card)] border border-[var(--rim)] bg-[var(--surface-2)] p-4"
      style={{ boxShadow: "var(--highlight)" }}
    >
      <div className="mb-2 flex items-center justify-between px-3">
        <h3 className="font-mono-tabular flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
          <span
            aria-hidden="true"
            className="ai-status-dot h-1.5 w-1.5 shrink-0 rounded-[var(--r-pill)] bg-[var(--accent-text)]"
          />
          <span>RECENT COMMITS</span>
        </h3>
        <span className="sr-only" aria-live="polite">
          {copiedSha ? `Copied commit hash ${copiedSha}` : ""}
        </span>
      </div>

      <ul className="flex flex-col gap-1" role="list">
        {commits.slice(0, 5).map((commit) => {
          const isCopied = copiedSha === commit.sha;
          return (
            <li
              key={`${commit.repo}-${commit.sha}`}
              className="flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--r-inner)] px-3 py-2 transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:bg-[var(--surface-3)]"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <GitCommitHorizontal
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--ink-muted)]"
                />
                <span className="truncate text-sm text-[var(--ink)]">
                  {commit.message}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <span className="font-mono-tabular hidden text-xs text-[var(--ink-muted)] sm:inline">
                  {commit.repo}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopySha(commit.sha)}
                  aria-label={`Copy commit hash ${commit.sha}`}
                  className={[
                    "font-mono-tabular inline-flex min-h-[36px] min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--r-inner)] px-1.5 text-xs transition-[color,transform] duration-[var(--duration-ui)] ease-[var(--ease-ui)] active:scale-95",
                    isCopied
                      ? "text-[var(--emerald-text)]"
                      : "text-[var(--accent-text)] hover:underline",
                  ].join(" ")}
                >
                  {isCopied ? "Copied" : commit.sha}
                </button>
                <span className="font-mono-tabular w-14 text-right text-xs text-[var(--ink-muted)]">
                  {formatRelativeTime(commit.createdAt)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
