"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

const TOPICS = [
  "Frontend engineering",
  "Project collaboration",
  "Internship or junior role",
  "General inquiry",
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type CopyStatus = "idle" | "copied" | "failed";

export function ContactSection() {
  const uid = useId();
  const nameId = `${uid}-name`;
  const emailId = `${uid}-email`;
  const topicId = `${uid}-topic`;
  const messageId = `${uid}-message`;
  const nameErrorId = `${uid}-name-error`;
  const emailErrorId = `${uid}-email-error`;
  const messageErrorId = `${uid}-message-error`;

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [mailtoDraftUrl, setMailtoDraftUrl] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    let didCopy = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(personalInfo.email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const helper = document.createElement("textarea");
        helper.value = personalInfo.email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        didCopy = false;
      }
    }

    setCopyStatus(didCopy ? "copied" : "failed");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const nextErrors: FormErrors = {};

    if (!trimmedName) {
      nextErrors.name = "Enter your name.";
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!trimmedMessage) {
      nextErrors.message = "Enter a short message.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setMailtoDraftUrl(null);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const subject = `[Portfolio] ${topic} from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${topic}\n\n${trimmedMessage}`;
    const href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailtoDraftUrl(href);
    window.location.href = href;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-16"
    >
      <SectionHeader
        id="contact-heading"
        title="Contact"
        description="Copy my email address directly or compose a pre-filled draft for your mail client."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="font-mono text-xs text-ink-muted">Direct email</p>
            <p className="mt-1 break-all font-mono text-sm font-medium text-ink">
              {personalInfo.email}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center rounded-md border border-border-strong bg-surface-2 px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors duration-fast hover:border-accent"
              >
                {copyStatus === "copied" ? "Copied email" : "Copy email"}
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex min-h-[40px] items-center rounded-md border border-border px-3.5 py-2 font-mono text-xs font-medium text-accent transition-colors duration-fast hover:border-accent"
              >
                Open mail app
              </a>
            </div>
            <p
              aria-live="polite"
              className={`mt-2 min-h-[1.25rem] font-mono text-xs ${
                copyStatus === "failed" ? "text-error" : "text-success"
              }`}
            >
              {copyStatus === "copied"
                ? "Copied email address to clipboard."
                : copyStatus === "failed"
                  ? `Clipboard unavailable; email is ${personalInfo.email}.`
                  : ""}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="font-mono text-xs text-ink-muted">Profiles</p>
            <ul className="mt-3 divide-y divide-border">
              <li>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2.5 text-sm text-ink transition-colors duration-fast hover:text-accent"
                >
                  <span>GitHub</span>
                  <span className="font-mono text-xs text-ink-muted">
                    {personalInfo.handle}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2.5 text-sm text-ink transition-colors duration-fast hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <span className="font-mono text-xs text-ink-muted">
                    Mostafa Raslan
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2.5 text-sm text-ink transition-colors duration-fast hover:text-accent"
                >
                  <span>Facebook</span>
                  <span className="font-mono text-xs text-ink-muted">
                    raslanr7
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-5 sm:p-6 lg:col-span-7">
          <h3 className="text-base font-semibold text-ink">
            Compose mailto draft
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            Prepares an email in your local mail client without storing form data on a server.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={nameId}
                  className="mb-1.5 block text-xs font-medium text-ink"
                >
                  Name
                </label>
                <input
                  ref={nameRef}
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name…"
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? nameErrorId : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
                />
                {errors.name ? (
                  <p id={nameErrorId} role="alert" className="mt-1 text-xs text-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={emailId}
                  className="mb-1.5 block text-xs font-medium text-ink"
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="you@domain.com…"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? emailErrorId : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
                />
                {errors.email ? (
                  <p id={emailErrorId} role="alert" className="mt-1 text-xs text-error">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor={topicId}
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Topic
              </label>
              <div className="relative">
                <select
                  id={topicId}
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full appearance-none rounded-md border border-border bg-[var(--surface)] px-3 py-2 pr-10 text-sm text-[var(--ink)]"
                >
                  {TOPICS.map((item) => (
                    <option
                      key={item}
                      value={item}
                      className="bg-[var(--surface)] text-[var(--ink)]"
                    >
                      {item}
                    </option>
                  ))}
                </select>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            <div>
              <label
                htmlFor={messageId}
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Message
              </label>
              <textarea
                ref={messageRef}
                id={messageId}
                name="message"
                rows={4}
                placeholder="Share project scope, role details, or questions…"
                value={message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? messageErrorId : undefined}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
              />
              {errors.message ? (
                <p id={messageErrorId} role="alert" className="mt-1 text-xs text-error">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity duration-fast hover:opacity-90"
              >
                Open email draft
              </button>

              <div aria-live="polite" className="text-xs text-ink-muted">
                {mailtoDraftUrl ? (
                  <span>
                    Draft prepared.{" "}
                    <a
                      href={mailtoDraftUrl}
                      className="font-mono text-accent underline underline-offset-4"
                    >
                      Launch mail client
                    </a>
                  </span>
                ) : null}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
