import { FileDown, Mail, MapPin } from "lucide-react";
import { person } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const links = [
    { icon: <LinkedinIcon className="size-4" />, label: "LinkedIn", value: "in/omotola-ajibade", href: person.linkedin },
    { icon: <GithubIcon className="size-4" />, label: "GitHub", value: person.githubHandle, href: person.github },
    { icon: <FileDown className="size-4" aria-hidden />, label: "CV", value: "Download PDF", href: person.cv, download: true },
  ];

  return (
    <Section id="contact" className="border-t border-border bg-surface/50">
      <SectionHeader index="06" label="contact" title="Let's work together" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
        <div className="reveal space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
            <span className="status-dot size-1.5 rounded-full" />
            actively looking · available immediately
          </p>
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m open to Data Analyst roles: full-time, contract, or remote. Whether you have a project, an
            opportunity, or just want to connect, reach out.
          </p>

          <div className="panel divide-y divide-border">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <a href={`mailto:${person.email}`} className="flex min-w-0 items-center gap-3 text-fg hover:text-accent">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden />
                <span className="truncate">{person.email}</span>
              </a>
              <CopyEmailButton email={person.email} />
            </div>
            <div className="flex items-center gap-3 px-5 py-4 text-fg">
              <MapPin className="size-4 text-accent" aria-hidden />
              {person.location} · open to remote
            </div>
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                className="flex items-center justify-between gap-3 px-5 py-4 text-fg transition-colors hover:bg-surface-2"
              >
                <span className="flex items-center gap-3">
                  <span className="text-accent">{l.icon}</span>
                  {l.label}
                </span>
                <span className="font-mono text-xs text-muted">{l.value}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
