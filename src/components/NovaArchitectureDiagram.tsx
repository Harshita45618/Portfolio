import { ArrowDown, ArrowRight, Cpu, FileText, Globe, Layers, Server } from "lucide-react";

const NODES = [
  {
    step: "01",
    label: "PDF Upload",
    sub: "Course & lecture docs",
    icon: FileText,
    accent: "text-violet-600 dark:text-violet-300 border-violet-500/30 bg-violet-500/10",
  },
  {
    step: "02",
    label: "PyMuPDF",
    sub: "Text extraction",
    icon: Layers,
    accent: "text-cyan-600 dark:text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
  },
  {
    step: "03",
    label: "FastAPI REST",
    sub: "Prompt orchestration",
    icon: Server,
    accent: "text-violet-600 dark:text-violet-300 border-violet-500/30 bg-violet-500/10",
  },
  {
    step: "04",
    label: "Groq LLM",
    sub: "Context-aware inference",
    icon: Cpu,
    accent: "text-cyan-600 dark:text-cyan-300 border-cyan-500/30 bg-cyan-500/10",
  },
  {
    step: "05",
    label: "Next.js UI",
    sub: "Notes, quizzes & plans",
    icon: Globe,
    accent: "text-emerald-600 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  },
];

export function NovaArchitectureDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label="NOVA AI architecture flow: PDF upload to PyMuPDF extraction, FastAPI REST backend, Groq LLM inference, and Next.js frontend UI"
      className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
          System Architecture Pipeline
        </span>
        <span className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
          RESTful API Flow
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-stretch gap-2.5 lg:gap-2">
        {NODES.map((node, index) => {
          const Icon = node.icon;
          const isLast = index === NODES.length - 1;
          return (
            <div
              key={node.label}
              className="flex flex-col lg:flex-row lg:items-center flex-1 min-w-0 gap-2"
            >
              <div className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${node.accent}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                    {node.step}
                  </span>
                </div>
                <div className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text-primary)] truncate">
                  {node.label}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                  {node.sub}
                </div>
              </div>

              {!isLast ? (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center text-[var(--text-secondary)] shrink-0 py-0.5 lg:py-0"
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
