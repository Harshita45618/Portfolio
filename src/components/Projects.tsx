import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/MotionProvider";
import { NovaArchitectureDiagram } from "@/components/NovaArchitectureDiagram";
import { SectionHeading } from "@/components/SectionHeading";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

function ProjectActionButtons({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-1">
      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-700 dark:text-violet-200 transition-colors hover:bg-violet-500/20"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>

      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-violet-500/40"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>GitHub</span>
        </a>
      ) : null}

      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-cyan-500/40"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      ) : null}
    </div>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  const featured = projects.find((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          id="projects-heading"
          title="Projects built from model to interface."
          description="Full-stack AI applications, computer vision pipelines, and systems simulations. Open any project for the full architecture and engineering case study."
        />

        <div className="space-y-6">
          {featured ? (
            <FadeIn>
              <article
                id={featured.slug}
                className="group relative overflow-hidden rounded-3xl border border-violet-500/30 bg-[var(--bg-elevated)] p-6 sm:p-8 transition-all hover:border-cyan-500/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="accent-gradient-bg inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Featured Flagship
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {featured.date}
                  </span>
                </div>

                <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                        <Link
                          href={`/projects/${featured.slug}`}
                          className="hover:underline decoration-cyan-500/60 underline-offset-4"
                        >
                          {featured.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                        {featured.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {featured.summary}
                    </p>

                    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                      {featured.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <ProjectActionButtons project={featured} />
                  </div>

                  <div className="lg:col-span-7">
                    <NovaArchitectureDiagram compact />
                  </div>
                </div>
              </article>
            </FadeIn>
          ) : null}

          <div className="grid gap-6 md:grid-cols-2">
            {secondary.map((project, idx) => (
              <FadeIn key={project.slug} delay={0.06 * (idx + 1)}>
                <article
                  id={project.slug}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                        {project.subtitle}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-secondary)] shrink-0">
                        {project.date}
                      </span>
                    </div>

                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:underline decoration-cyan-500/60 underline-offset-4"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <ul
                      className="mt-4 flex flex-wrap gap-1.5"
                      aria-label="Technologies used"
                    >
                      {project.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <ProjectActionButtons project={project} />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
