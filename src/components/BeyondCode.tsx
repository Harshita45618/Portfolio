import { BookOpen, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

const ICONS = [BookOpen, ShieldCheck];

export function BeyondCode() {
  const { beyondCode } = portfolioData;

  return (
    <section
      id="beyond-code"
      aria-labelledby="beyond-code-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Beyond Code"
          id="beyond-code-heading"
          title="Research and community initiatives."
          description="Exploring responsible AI and helping local communities build safer digital habits."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {beyondCode.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <FadeIn
                key={item.title}
                delay={idx * 0.06}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-violet-500/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-violet-600 dark:text-violet-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.category}
                  </span>
                  {item.organization ? (
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
                      {item.organization}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
