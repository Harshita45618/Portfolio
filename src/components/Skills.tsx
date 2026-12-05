import { Code2, Layers, Users, Wrench } from "lucide-react";
import { FadeIn } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

const CATEGORY_ICONS = [Code2, Layers, Wrench, Users];

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          id="skills-heading"
          title="Languages, frameworks, and tools I ship with."
          description="Grouped by how I use them across AI backends, full-stack web apps, and computer science coursework."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <FadeIn
                key={group.category}
                delay={idx * 0.05}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition-all hover:-translate-y-0.5 hover:border-cyan-500/35"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-cyan-600 dark:text-cyan-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {group.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
