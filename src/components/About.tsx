import { FadeIn } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="About"
        id="about-heading"
        title="Engineering AI ideas into reliable web software."
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <FadeIn className="lg:col-span-7 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
          <p>{about.paragraph}</p>
          <p>{about.focusNote}</p>
        </FadeIn>

        <FadeIn
          delay={0.08}
          className="lg:col-span-5 grid grid-cols-2 gap-3.5"
        >
          {about.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-violet-500/35"
            >
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {stat.detail}
              </div>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
