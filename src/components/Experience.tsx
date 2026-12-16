import { Award, Briefcase, Flag, GraduationCap } from "lucide-react";
import { timeline } from "@/content/site";
import type { Experience as Job } from "@/lib/experience";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

const ICONS = { work: Briefcase, education: GraduationCap, service: Flag, cert: Award } as const;

type Item = { key: string; date: string; title: string; org: string; kind: keyof typeof ICONS; text: string };

/** Work entries come from Supabase (managed in /admin); the rest of the timeline is static in site.ts. */
export function Experience({ jobs }: { jobs: Job[] }) {
  const items: Item[] = [
    ...jobs.map((j) => ({
      key: `work-${j.id}`,
      date: j.date_label,
      title: j.title,
      org: j.org,
      kind: "work" as const,
      text: j.description,
    })),
    ...timeline
      .filter((t) => t.kind !== "work")
      .map((t) => ({ ...t, key: `${t.kind}-${t.title}` })),
  ];

  return (
    <Section id="experience" className="border-y border-border bg-surface/50">
      <SectionHeader index="02" label="experience" title="Experience & education" />
      <ol className="relative space-y-4">
        {items.map((item) => {
          const Icon = ICONS[item.kind];
          return (
            <li key={item.key} className="reveal panel grid gap-4 p-5 sm:grid-cols-[12rem_1fr] sm:gap-8 sm:p-6">
              <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                <span className="inline-flex size-9 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <Icon className="size-4" aria-hidden />
                </span>
                <p className="font-mono text-xs text-muted">{item.date}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-fg">{item.title}</h3>
                <p className="mt-0.5 text-sm text-accent">{item.org}</p>
                {item.text && <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">{item.text}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
