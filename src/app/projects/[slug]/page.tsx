import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NovaArchitectureDiagram } from "@/components/NovaArchitectureDiagram";
import { ProjectScreenshotSlot } from "@/components/ProjectScreenshotSlot";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      url: `${portfolioData.config.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = portfolioData.projects.findIndex(
    (p) => p.slug === slug
  );

  if (currentIndex === -1) {
    notFound();
  }

  const project = portfolioData.projects[currentIndex];
  const nextProject =
    portfolioData.projects[(currentIndex + 1) % portfolioData.projects.length];
  const hasAnyExternalLink = Boolean(project.githubUrl || project.demoUrl);

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.featured ? (
                <span className="accent-gradient-bg inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Featured Flagship
                </span>
              ) : null}
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                {project.date}
              </span>
              <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                {project.subtitle}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>

            {hasAnyExternalLink ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-violet-500/40"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-gradient-bg inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </header>

          {/* Screenshot slot */}
          <section aria-label="Project visual preview" className="mt-8">
            <ProjectScreenshotSlot
              src={project.screenshot}
              alt={project.screenshotAlt}
              title={project.title}
              subtitle={project.subtitle}
            />
          </section>

          {/* Architecture diagram for NOVA AI */}
          {project.caseStudy.hasArchitectureDiagram ? (
            <section aria-labelledby="architecture-heading" className="mt-10">
              <h2
                id="architecture-heading"
                className="mb-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]"
              >
                Architecture & Data Flow
              </h2>
              <NovaArchitectureDiagram />
            </section>
          ) : null}

          {/* Problem & What I built */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section
              aria-labelledby="problem-heading"
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
            >
              <h2
                id="problem-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400"
              >
                Problem
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section
              aria-labelledby="built-heading"
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
            >
              <h2
                id="built-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400"
              >
                What I Built
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.whatIBuilt}
              </p>
            </section>
          </div>

          {/* Tech Stack */}
          <section
            aria-labelledby="stack-heading"
            className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
          >
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <h2
                id="stack-heading"
                className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]"
              >
                Tech Stack
              </h2>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1.5 font-mono text-xs sm:text-sm text-[var(--text-primary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {/* Key Features */}
          <section
            aria-labelledby="features-heading"
            className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
          >
            <h2
              id="features-heading"
              className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]"
            >
              Key Features
            </h2>
            <ul className="mt-4 space-y-3">
              {project.caseStudy.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Links / Bottom Navigation */}
          <section
            aria-labelledby="links-heading"
            className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
          >
            <div>
              <h2
                id="links-heading"
                className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]"
              >
                Explore More
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                {hasAnyExternalLink
                  ? "Browse the code or continue to the next project."
                  : "Return to the portfolio or read the next project case study."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-violet-500/40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Projects</span>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-700 dark:text-violet-200 transition-colors hover:bg-violet-500/20"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
