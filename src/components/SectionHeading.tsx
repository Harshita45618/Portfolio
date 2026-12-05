import { FadeIn } from "@/components/MotionProvider";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <FadeIn className="mb-10 md:mb-12 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400 mb-2.5">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[var(--text-primary)]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </FadeIn>
  );
}
