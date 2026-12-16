import { ArrowUpRight, Download, Eye } from "lucide-react";
import type { CSSProperties } from "react";
import { githubUrl, safeUrl, splitTools, toolMeta, viewerUrl, type Project } from "@/lib/projects";
import { GithubIcon } from "./BrandIcons";

export function ProjectCard({ project }: { project: Project }) {
  const tm = toolMeta(project.tools);
  const gh = safeUrl(githubUrl(project));
  const file = safeUrl(project.file_url);
  const view = viewerUrl(file);

  return (
    <article
      style={{ "--tool": `var(--tool-${tm.key})` } as CSSProperties}
      className="group panel relative flex flex-col overflow-hidden transition-colors hover:border-border-strong"
    >
      <div aria-hidden className="h-0.5 bg-[var(--tool)]" />
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--tool)]">
          <span className="size-1.5 rounded-full bg-[var(--tool)]" />
          {tm.label}
        </span>
        <span className="font-mono text-[11px] text-subtle">#{String(project.id).padStart(3, "0")}</span>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-3 pb-5">
        <h3 className="text-lg font-semibold leading-snug text-fg">{project.title}</h3>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {splitTools(project.tools).map((t) => (
            <li key={t} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {gh && (
            <a
              href={gh}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-2"
            >
              <GithubIcon className="size-3.5" />
              GitHub
              <ArrowUpRight className="size-3 text-subtle" aria-hidden />
            </a>
          )}
          {view && (
            <a
              href={view}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent-soft px-2.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-fg"
            >
              <Eye className="size-3.5" aria-hidden />
              Open file
            </a>
          )}
          {!view && file && (
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent-soft px-2.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-fg"
            >
              <Download className="size-3.5" aria-hidden />
              Download
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
