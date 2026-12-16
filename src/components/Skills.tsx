import {
  Briefcase,
  ChartColumn,
  Code,
  Database,
  Globe,
  RefreshCw,
  Sheet,
  Sigma,
  Table,
  TrendingUp,
} from "lucide-react";
import { skillGroups, tools } from "@/content/site";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

const TOOL_ICONS = {
  chart: ChartColumn,
  database: Database,
  sheet: Sheet,
  trend: TrendingUp,
  sigma: Sigma,
  refresh: RefreshCw,
  table: Table,
  code: Code,
  briefcase: Briefcase,
  globe: Globe,
} as const;

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader index="03" label="skills" title="What I work with" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className="reveal panel p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-fg">{g.title}</h3>
              <span className="font-mono text-[11px] text-subtle">n={g.items.length}</span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded border border-border bg-surface-2 px-2 py-1 font-mono text-xs text-muted"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="reveal mt-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-wider text-subtle">Tools & software</p>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {tools.map((t) => {
            const Icon = TOOL_ICONS[t.icon];
            return (
              <li
                key={t.name}
                className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3 text-sm text-fg"
              >
                <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                {t.name}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
