"use client";

import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FadeIn } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Contact() {
  const { identity, config } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(identity.email);
      } else {
        throw new Error("Fallback copy");
      }
    } catch {
      // Mobile / non-HTTPS fallback
      const textarea = document.createElement("textarea");
      textarea.value = identity.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `Hi Harshita,\n\n${message.trim()}\n\nBest,\n${name.trim()}${
        senderEmail.trim() ? `\nEmail: ${senderEmail.trim()}` : ""
      }`
    );
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          id="contact-heading"
          title="Let's build something together."
          description="Open to software engineering and AI/ML internships. Reach out directly by email or send a quick message below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Primary Email
                </p>
                <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <a
                    href={`mailto:${identity.email}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-cyan-600 dark:hover:text-cyan-400 break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>{identity.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-3 inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-cyan-500/40 active:scale-[0.99]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>
              </div>

              {config.showPhone ? (
                <div className="pt-4 border-t border-[var(--border-subtle)]">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                    Mobile
                  </p>
                  <a
                    href={`tel:${identity.phone.replace(/[^+\d]/g, "")}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-cyan-600 dark:hover:text-cyan-400"
                  >
                    <Phone className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>{identity.phone}</span>
                  </a>
                </div>
              ) : null}

              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={identity.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-violet-500/40"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={identity.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-cyan-500/40"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.06} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share internship details, role, or project questions..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-cyan-500 focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-[var(--text-secondary)]">
                  Opens your default mail app pre-filled to {identity.email}.
                </p>
                <button
                  type="submit"
                  className="accent-gradient-bg inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
