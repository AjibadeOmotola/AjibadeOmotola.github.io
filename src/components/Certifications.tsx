import { BadgeCheck } from "lucide-react";
import { certifications } from "@/content/site";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

export function Certifications() {
  return (
    <Section id="certifications" className="border-t border-border">
      <SectionHeader index="05" label="credentials" title="Certifications" />
      <ul className="grid gap-4 md:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.name} className="reveal panel flex gap-4 p-5">
            <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
            <div>
              <p className="font-medium leading-snug text-fg">{c.name}</p>
              <p className="mt-1 font-mono text-xs text-muted">{c.issuer}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
