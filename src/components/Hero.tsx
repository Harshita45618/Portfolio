"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { identity } = portfolioData;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Architectural grid + restrained animated ambient mesh */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 18, -10, 0],
          y: [0, -14, 10, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/15 blur-3xl dark:bg-violet-500/15"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -16, 12, 0],
          y: [0, 14, -10, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-400/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{identity.roleLine}</span>
            <span aria-hidden="true" className="text-[var(--border-subtle)]">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              {identity.location}
            </span>
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl leading-[1.08]">
            {identity.name}
            <span className="mt-2 block text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15]">
              Building{" "}
              <span className="accent-gradient-text">
                full-stack, AI-powered
              </span>{" "}
              products.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {identity.pitch}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="accent-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={identity.resumePath}
              download={identity.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
            >
              <FileDown className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            >
              <span>Contact</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="K Harshita on GitHub"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="K Harshita on LinkedIn"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${identity.email}`}
              aria-label={`Email ${identity.email}`}
              className="inline-flex h-10 min-w-0 max-w-full items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs sm:text-sm font-mono text-[var(--text-secondary)] transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
              <span className="truncate">{identity.email}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
