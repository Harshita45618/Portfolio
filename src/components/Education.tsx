import { GraduationCap, MapPin } from "lucide-react";
import { FadeIn } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          id="education-heading"
          title="Academic background."
        />

        <ol className="relative space-y-6 border-l border-[var(--border-subtle)] pl-6 sm:pl-8">
          {education.map((item, idx) => (
            <li key={`${item.institution}-${item.degree}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[39px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] ${
                  item.current
                    ? "accent-gradient-bg ring-4 ring-violet-500/20"
                    : "bg-[var(--text-secondary)]"
                }`}
              />
              <FadeIn
                delay={idx * 0.05}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <GraduationCap
                        className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                        {item.institution}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm sm:text-base font-medium text-[var(--text-primary)]">
                      {item.degree}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5">
                    <span className="inline-flex w-fit items-center rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-semibold text-violet-700 dark:text-violet-200">
                      {item.score}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      {item.period}
                    </span>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
