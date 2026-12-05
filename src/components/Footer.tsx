import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { identity } = portfolioData;

  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-8 text-xs sm:text-sm text-[var(--text-secondary)] sm:px-6 lg:px-8">
        <p>
          © 2026 {identity.name}. Built with Next.js, TypeScript & Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/#projects" className="hover:text-[var(--text-primary)]">
            Projects
          </Link>
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
