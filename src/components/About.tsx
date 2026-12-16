import { about, person } from "@/content/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <Section id="about">
      <SectionHeader index="01" label="about" title="Who I am" />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-fg" : undefined}>
              {p}
            </p>
          ))}
        </div>

        <div className="reveal panel h-fit overflow-hidden">
          <div className="border-b border-border px-5 py-3 font-mono text-xs text-subtle">
            SELECT * FROM <span className="text-accent">profile</span>;
          </div>
          <dl className="divide-y divide-border">
            {about.details.map((d) => (
              <div key={d.key} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-subtle">{d.key}</dt>
                <dd>
                  <p className="font-medium text-fg">{d.label}</p>
                  <p className="text-sm text-muted">{d.sub}</p>
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-subtle">email</dt>
              <dd className="flex flex-wrap items-center gap-2">
                <a href={`mailto:${person.email}`} className="break-all font-medium text-fg hover:text-accent">
                  {person.email}
                </a>
                <CopyEmailButton email={person.email} />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
