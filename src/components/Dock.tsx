import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail, X } from "lucide-react";

const EMAIL = "mostafahissn313@gmail.com";
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

export function Dock() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleClose() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }

  return (
    <>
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

          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(true)}
            className="font-mono-tabular inline-flex h-9 min-h-[36px] cursor-pointer items-center rounded-[var(--r-pill)] bg-[var(--accent-fill)] px-3.5 text-xs font-medium tracking-[0.04em] whitespace-nowrap text-[var(--on-accent)] uppercase transition-[background-color,transform] duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:opacity-90 active:scale-[0.97]"
          >
            Get in touch
          </button>
        </div>
      </aside>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            className="w-full max-w-md rounded-[var(--r-card)] border border-[var(--rim-strong)] bg-[var(--surface-2)] p-6 text-[var(--ink)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] pb-4">
              <div>
                <p className="font-mono-tabular text-[11px] tracking-[0.08em] text-[var(--emerald-text)] uppercase">
                  Available for hire
                </p>
                <h2
                  id="contact-dialog-title"
                  className="mt-1 text-2xl font-normal tracking-[-0.02em] text-[var(--ink-strong)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Get in touch
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close contact dialog"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[var(--hairline)] text-[var(--ink-muted)] transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] hover:text-[var(--ink-strong)]"
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {/* Copy email row */}
              <div className="flex items-center justify-between gap-3 border border-[var(--hairline)] bg-[var(--surface-1)] px-3.5 py-2.5">
                <div className="min-w-0">
                  <span className="font-mono-tabular block text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                    Direct Email
                  </span>
                  <span className="font-mono-tabular block truncate text-xs text-[var(--ink-strong)] sm:text-sm">
                    {EMAIL}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="font-mono-tabular inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 border border-[var(--rim)] px-3 text-xs tracking-[0.04em] text-[var(--ink)] uppercase transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] hover:bg-[var(--surface-3)]"
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={1.75} className="text-[var(--emerald-text)]" aria-hidden="true" />
                      <span className="text-[var(--emerald-text)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${EMAIL} to clipboard` : ""}
              </span>

              {/* Primary action buttons */}
              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--accent-fill)] px-4 text-xs font-medium tracking-[0.04em] text-[var(--on-accent)] uppercase transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:opacity-90"
                >
                  <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                  <span>Open in Gmail</span>
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="font-mono-tabular inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--rim)] px-4 text-xs tracking-[0.04em] text-[var(--ink)] uppercase transition-colors duration-[var(--duration-ui)] ease-[var(--ease-ui)] hover:border-[var(--rim-strong)] hover:bg-[var(--surface-3)]"
                >
                  <span>Mail App</span>
                  <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>

              {/* Social links */}
              <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-4 text-xs">
                <span className="font-mono-tabular text-[11px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  Or connect via
                </span>
                <div className="font-mono-tabular flex items-center gap-4">
                  <a
                    href="https://linkedin.com/in/mostafa-hussin-145414347"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--ink)] underline underline-offset-4 hover:opacity-75"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://github.com/Raslan07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--ink)] underline underline-offset-4 hover:opacity-75"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
