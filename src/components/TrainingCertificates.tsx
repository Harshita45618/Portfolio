import { Award, Cpu, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function TrainingCertificates() {
  const { training, certificates } = portfolioData;

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Training & Certificates"
          id="credentials-heading"
          title="Structured AI training and verified coursework."
          description="Ordered newest first across Agentic AI, databases, and machine learning."
        />

        <div className="space-y-8">
          {/* Intensive training highlight */}
          {training.map((item) => (
            <FadeIn
              key={item.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                        {item.duration} Practical Training
                      </span>
                      <span className="font-mono text-xs text-[var(--text-secondary)]">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {item.provider}
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}

          {/* Certificates grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {certificates.map((cert, idx) => (
              <FadeIn
                key={`${cert.title}-${cert.issuer}`}
                delay={idx * 0.04}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-cyan-500/35"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-cyan-600 dark:text-cyan-400">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {cert.issuer}
                    </p>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-[var(--text-secondary)]">
                  {cert.date}
                </span>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
