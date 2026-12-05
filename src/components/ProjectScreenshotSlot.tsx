import { Monitor } from "lucide-react";
import Image from "next/image";

interface ProjectScreenshotSlotProps {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export function ProjectScreenshotSlot({
  src,
  alt,
  title,
  subtitle,
}: ProjectScreenshotSlotProps) {
  if (src) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-muted)]/60">
      <div
        aria-hidden="true"
        className="hero-grid absolute inset-0 opacity-60"
      />
      <div className="relative flex h-full flex-col items-center justify-center p-6 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-cyan-600 dark:text-cyan-400 shadow-xs">
          <Monitor className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
          {title}
        </p>
        <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
          {subtitle}
        </p>
        <span className="mt-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
          Visual walkthrough in progress
        </span>
      </div>
    </div>
  );
}
