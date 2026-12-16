"use client";

import { FolderOpen } from "lucide-react";
import { useMemo, useState, type CSSProperties } from "react";
import { FEATURED_IDS, FILTERS, filterKey, matchesFilter, type Filter, type Project } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f, projects.filter((p) => matchesFilter(p, f)).length])),
    [projects],
  );

  const { visible, featuredOnly } = useMemo(() => {
    const matching = projects.filter((p) => matchesFilter(p, filter));
    if (filter === "All" && !showAll) {
      const featured = FEATURED_IDS.map((id) => matching.find((p) => p.id === id)).filter(
        (p): p is Project => Boolean(p),
      );
      if (featured.length) return { visible: featured, featuredOnly: featured.length < projects.length };
    }
    return { visible: matching, featuredOnly: false };
  }, [projects, filter, showAll]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter projects by tool"
          className="flex max-w-full gap-1 overflow-x-auto rounded-lg border border-border bg-surface p-1"
        >
          {FILTERS.map((f) => {
            const active = f === filter;
            const key = filterKey(f);
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                style={key ? ({ "--tool": `var(--tool-${key})` } as CSSProperties) : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                  active ? "bg-surface-2 text-fg shadow-sm" : "text-muted hover:text-fg"
                }`}
              >
                {key && <span aria-hidden className="size-1.5 rounded-full bg-[var(--tool)]" />}
                {f}
                <span className="font-mono text-[11px] text-subtle">{counts[f]}</span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs text-subtle" aria-live="polite">
          showing {visible.length} of {counts[filter]}
          {featuredOnly && " · featured"}
        </p>
      </div>

      {visible.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-center gap-3 px-6 py-16 text-center text-muted">
          <FolderOpen className="size-8 text-subtle" aria-hidden />
          No projects in this category yet.
        </div>
      )}

      {featuredOnly && (
        <div className="mt-10 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="inline-flex h-11 items-center rounded-md border border-border-strong px-5 font-medium text-fg transition-colors hover:bg-surface-2"
          >
            Show all {projects.length} projects
          </button>
          <p className="text-sm text-subtle">Featured projects are shown first.</p>
        </div>
      )}
    </div>
  );
}
